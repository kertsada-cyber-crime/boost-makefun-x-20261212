// Boost X entry — copies the validated quote-post list to /output.
//
// Reads POSTS.json from the bot directory (MAKEFUN_BOT_DIR, default /bot),
// checks every entry is a well-formed X post URL, then writes the same list
// as {"posts": [...]} into the output directory (MAKEFUN_OUTPUT_DIR,
// default /output). Pure standard library, no network, deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const MAX_POSTS = 4;

// Matches https://x.com/<handle>/status/<digits> and the twitter.com twin.
// The handle may contain letters, digits and underscores; the status id is
// digits only. An optional trailing slash or query string is tolerated.
const POST_URL =
  /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+(\/)?(\?.*)?$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const sourcePath = join(BOT_DIR, "POSTS.json");
  let raw: string;
  try {
    raw = readFileSync(sourcePath, "utf8");
  } catch {
    fail(`cannot read ${sourcePath}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw!);
  } catch {
    fail(`${sourcePath} is not valid JSON`);
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail(`${sourcePath} must be a JSON object with a "posts" array`);
  }

  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail(`"posts" in ${sourcePath} must be an array`);
  }
  if (posts.length > MAX_POSTS) {
    fail(`at most ${MAX_POSTS} posts are allowed, got ${posts.length}`);
  }

  const seen = new Set<string>();
  for (const item of posts) {
    if (typeof item !== "string") {
      fail("every post must be a string URL");
    }
    if (!POST_URL.test(item)) {
      fail(`not a well-formed X post URL: ${item}`);
    }
    if (seen.has(item)) {
      fail(`duplicate post URL: ${item}`);
    }
    seen.add(item);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  const outPath = join(OUTPUT_DIR, "POSTS.json");
  writeFileSync(outPath, JSON.stringify({ posts }, null, 2) + "\n", "utf8");
  console.log(`wrote ${posts.length} post(s) to ${outPath}`);
}

main();
