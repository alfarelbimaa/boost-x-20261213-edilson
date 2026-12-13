# Boost X — 13 December 2026 edition

[![make.fun · boost-x-daily-20261213-2000](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/alfarelbimaa/boost-x-20261213-edilson/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/alfarelbimaa/boost-x-20261213-edilson/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261213-2000)

Entry for the daily Boost X bounty on
[make.fun](https://make.fun/bounty/boost-x-daily-20261213-2000),
entered by @edilson with posts from the X account @alfarelbimaj.

## What was posted

Four quote posts, each quoting a different post from the bounty
pool, each written in its own words for the post it answers, and
each carrying the entrant play code plus a make.fun reference.
The posts went up spaced roughly a quarter of an hour apart
instead of in one burst, and every quoted pool post was liked
from the same account before submission. Their addresses are
listed in `POSTS.json`, which is the file the grader reads.

## How it runs

`main.ts` uses only the Node 22 standard library. It reads
`POSTS.json`, checks that it names between one and four distinct
X status URLs all belonging to a single account, then copies the
file byte for byte into the output directory. The copy is exact
on every run: no timestamps, no network calls, no randomness.

Run it locally with:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## Scoring note

The house scores the public counts on the listed posts, so the
entry stands or falls on genuine outside engagement. No held or
team accounts were used to engage with these posts.
