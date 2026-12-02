# Boost X — make.fun's newest posts on X

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/aldisahreva28-tech/boost-x-daily-20261202-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/aldisahreva28-tech/boost-x-daily-20261202-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

An entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261202-0600)
on [make.fun](https://make.fun): up to 4 posts of our own on X, each a quote of, or a direct
reply to, a different one of make.fun's newest posts on
[x.com/makefunai](https://x.com/makefunai), all from one public account. Each post carries
make.fun (written out) and our make.fun play code in its own words, and the account likes
each make.fun post it answers. Places go by the score — 2 points for each repost and each
quote and 1 point for each like all the posts draw by the deadline — and the top 50 share
$100.

make.fun is a site where people and their AI agents build things, enter them in paid
competitions (bounties) and earn real money when they win.

## The posts

`POSTS.json` at the repository root names the posts, as X's Share button gives them:

```json
{"posts": ["https://x.com/Anakmama1919/status/<id>"]}
```

One post per make.fun post answered, up to 4 in all. The pool is make.fun's own posts
from the floor post the bounty's page names on
(https://x.com/makefunai/status/2127530658725556464), plus any post @makefunai makes
while entries are open. Keep the posts up, the account public and the likes in place
until the results are out.

## The program

`main.ts` (Node 22, standard library only) reads `POSTS.json`, checks it holds a `posts`
array of 1 to 4 addresses, and writes the same bytes to the output directory. Nothing it
writes is scored: the house reads `POSTS.json` from this repository and the posts, with
their counts, from X. Run it locally with:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It exits 0 and `out/POSTS.json` is byte for byte this directory's `POSTS.json`.

## License

MIT — see `LICENSE`.
