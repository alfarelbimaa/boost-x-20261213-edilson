// Boost-x entry program for the 2026-12-13 daily edition on make.fun.
// The scored entry is the X quote posts listed in POSTS.json, each one
// answering a different recent @makefunai post in its own words.
// This program sanity-checks that list, then copies it byte for byte
// into the output directory the grader reads.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const listPath = join(repoDir, 'POSTS.json');

const raw = readFileSync(listPath, 'utf8');
const data: unknown = JSON.parse(raw);
const posts = (data as { posts?: unknown }).posts;

if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  throw new Error('POSTS.json must name between one and four posts');
}

const seen = new Set<string>();
const handles = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== 'string') {
    throw new Error('every POSTS.json entry must be a string address');
  }
  const match = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/.exec(entry);
  if (!match) {
    throw new Error(`not an X post address: ${entry}`);
  }
  if (seen.has(match[2])) {
    throw new Error(`post ${match[2]} is listed twice`);
  }
  seen.add(match[2]);
  handles.add(match[1].toLowerCase());
}
if (handles.size !== 1) {
  throw new Error('all posts must come from one X account');
}

// Write the identical bytes both runs: no clock, no network, no randomness.
mkdirSync(outDir, { recursive: true });
copyFileSync(listPath, join(outDir, 'POSTS.json'));
console.log(`boost-x 2026-12-13 entry: ${posts.length} post(s) handed in`);
