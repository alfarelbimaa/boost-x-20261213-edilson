// Boost X daily entry, 2026-12-13 edition on make.fun.
// The scored deliverable is the set of X quote posts named in
// POSTS.json: four posts from @alfarelbimaj, each quoting a
// different pool post, published spaced out rather than in a burst.
// This program validates that list and hands an identical copy to
// the output directory the grader reads. It is deterministic:
// no clock, no network, no randomness, standard library only.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const MIN_POSTS = 1;
const MAX_POSTS = 4;
const STATUS_URL = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const listPath = join(botDir, "POSTS.json");

function readPostList(path: string): string[] {
  const parsed: unknown = JSON.parse(readFileSync(path, "utf8"));
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error("POSTS.json must contain a posts array");
  }
  return posts.map((entry) => {
    if (typeof entry !== "string") {
      throw new Error("every POSTS.json entry must be a string URL");
    }
    return entry;
  });
}

function checkPosts(posts: string[]): void {
  if (posts.length < MIN_POSTS || posts.length > MAX_POSTS) {
    throw new Error(
      `POSTS.json must name ${MIN_POSTS}-${MAX_POSTS} posts, got ${posts.length}`,
    );
  }
  const ids = new Set<string>();
  const handles = new Set<string>();
  for (const post of posts) {
    const match = STATUS_URL.exec(post);
    if (!match) {
      throw new Error(`not an X status URL: ${post}`);
    }
    const [, handle, id] = match;
    if (ids.has(id)) {
      throw new Error(`status ${id} is listed more than once`);
    }
    ids.add(id);
    handles.add(handle.toLowerCase());
  }
  if (handles.size !== 1) {
    throw new Error("all listed posts must come from a single X account");
  }
}

const posts = readPostList(listPath);
checkPosts(posts);

// Hand the grader the exact bytes that were validated above, so
// what gets scored is precisely what passed the local checks.
mkdirSync(outputDir, { recursive: true });
copyFileSync(listPath, join(outputDir, "POSTS.json"));
for (const [index, post] of posts.entries()) {
  console.log(`  post ${index + 1}: ${post}`);
}
console.log(
  `boost-x 2026-12-13: handed in ${posts.length} quote post(s)`,
);
