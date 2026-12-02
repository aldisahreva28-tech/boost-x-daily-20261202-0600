// Boost X entry for make.fun (Node 22, standard library only).
//
// The entry is the posts themselves: up to 4 posts of our own on X, each a
// quote of, or a direct reply to, a different one of make.fun's newest posts
// on x.com/makefunai, from one public account. This program only hands the
// list of those posts over: it reads POSTS.json from the repository root,
// checks it is a JSON object with a "posts" array of 1 to 4 addresses, and
// writes the very same bytes to the output directory. Nothing it writes is
// scored; the house reads POSTS.json from the repository and the posts, with
// their reposts, quotes and likes, from X.
//
// The pool this bounty answers is @makefunai's own posts from the floor post
// 2127530658725556464 (https://x.com/makefunai/status/2127530658725556464)
// on, plus any post @makefunai makes while entries are open. A post listed
// twice in POSTS.json is read once by the house, so this program leaves
// duplicates alone and only checks each address's shape.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(BOT_DIR, 'POSTS.json');
const targetPath = join(OUTPUT_DIR, 'POSTS.json');

const bytes = readFileSync(sourcePath);

let parsed;
try {
  parsed = JSON.parse(bytes.toString('utf8'));
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (!parsed || !Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('POSTS.json must hold a "posts" array of 1 to 4 addresses.');
  process.exit(1);
}

const STATUS_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
for (const address of parsed.posts) {
  if (typeof address !== 'string' || !STATUS_URL.test(address)) {
    console.error(`Not a post address: ${address}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(targetPath, bytes);
