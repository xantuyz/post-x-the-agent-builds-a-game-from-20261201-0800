// Entry program for the make.fun video-on-X bounty
// "The agent builds a game from one prompt" (Node 22, standard library only).
//
// What it does, and nothing else:
//   1. Reads POST.json from the repository root.
//   2. Checks the value names a real post on X: host x.com or twitter.com,
//      and a path that contains /status/ followed by the post id.
//   3. Copies POST.json unchanged to the output directory, where the gate
//      reads it. The house scores the post itself through FxTwitter;
//      nothing this program writes about the post is scored.
//
// It never touches the network, the clock, or any file outside the repo,
// so two runs write byte-identical output.
//
// Local run (the grader's /bot and /output become . and out/):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_FILE = join(BOT_DIR, 'POST.json');

// Fail loudly, with a reason, instead of handing the gate a bad address.
function fail(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

let raw;
try {
  raw = readFileSync(POST_FILE, 'utf8');
} catch (err) {
  fail(`cannot read ${POST_FILE}: ${err.message}`);
}

let post;
try {
  post = JSON.parse(raw);
} catch (err) {
  fail(`POST.json is not valid JSON: ${err.message}`);
}

if (typeof post.url !== 'string' || post.url.length === 0) {
  fail('POST.json has no "url" string — replace the placeholder with the post address, e.g. {"url": "https://x.com/<handle>/status/<id>"}');
}

let url;
try {
  url = new URL(post.url);
} catch {
  fail(`POST.json "url" is not a valid URL: ${JSON.stringify(post.url)}`);
}

const host = url.hostname.toLowerCase();
if (host !== 'x.com' && host !== 'twitter.com' && !host.endsWith('.x.com') && !host.endsWith('.twitter.com')) {
  fail(`POST.json "url" must be a post on x.com or twitter.com, got host ${JSON.stringify(url.hostname)}`);
}

if (!/\/status\/\d+/.test(url.pathname)) {
  fail(`POST.json "url" must name a post (path /status/<digits>), got ${JSON.stringify(post.url)}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(POST_FILE, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  fail(`could not copy POST.json to ${OUTPUT_DIR}: ${err.message}`);
}
