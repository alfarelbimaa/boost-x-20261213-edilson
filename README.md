# Boosting make.fun's newest posts, 13 December edition

Entry for the daily boost-x bounty on
[make.fun](https://make.fun/bounty/boost-x-daily-20261213-2000).

Quote posts from one public X account, each answering a
different recent post by @makefunai, each in its own words and
carrying the entrant's play code. `POSTS.json` holds their
addresses; the house scores the posts' public counts on X
(one point per like, two per repost or quote).

`main.ts` (Node 22, standard library only) validates the list
and copies `POSTS.json` to the output directory unchanged:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
