# boost-makefun-x-20261212

[![make.fun](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/kertsada-cyber-crime/boost-makefun-x-20261212/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/kertsada-cyber-crime/boost-makefun-x-20261212/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261212-2000) — daily edition 12 Dec 2026.

## What this does

The bounty asks us to boost make.fun's newest posts on X by liking and
quote-posting them. This repo holds the record of those quote posts:

- `POSTS.json` — the list of up to 4 quote-post URLs on X
  (`https://x.com/<handle>/status/<digits>`). It starts empty and is filled
  in once the quotes are posted.
- `main.ts` — a small Node 22 program (standard library only, no network)
  that reads `POSTS.json` from the bot directory, validates every entry is a
  well-formed X post URL (at most 4, no duplicates), and copies the list as
  `{"posts": [...]}` to the output directory.

## Run

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/POSTS.json` and exits 0.
