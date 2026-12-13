#!/usr/bin/env node
// test-time-axis.mjs — data/time-axis.json is deterministic, private, and conserves commits.
//
//   node generator/test-time-axis.mjs
//
// Three checks over the real data/growth-log.jsonl (skips if absent) plus a tiny
// inline fixture that always runs:
//   (a) determinism  — two builds are byte-identical, and match the committed
//                      data/time-axis.json when there is one
//   (b) privacy      — the output contains no private project name and no event id
//   (c) conservation — sum of model A over all months x sectors equals the commit
//                      weight that lands in drawn sectors, recomputed independently

import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { buildTimeAxis, serializeTimeAxis, readLog, deriveWeights, SECTORS } from './time-axis.mjs';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let failed = false;
const fail = (msg) => { console.error(`✗ ${msg}`); failed = true; };
const ok = (msg) => console.log(`✓ ${msg}`);

function check(label, events, committedPath) {
  // (a) determinism
  const a = serializeTimeAxis(buildTimeAxis(events));
  const b = serializeTimeAxis(buildTimeAxis(events.map((e) => ({ ...e }))));
  if (a !== b) fail(`${label}: two builds differ`);
  else ok(`${label}: determinism (${a.length} bytes, byte-identical)`);
  if (committedPath && existsSync(committedPath)) {
    if (readFileSync(committedPath, 'utf8') !== a) fail(`${label}: ${committedPath} is stale — run node generator/build.mjs`);
    else ok(`${label}: committed time-axis.json matches a fresh build`);
  }

  // (b) privacy — no private name, no event id, nothing finer than a month
  const priv = new Set(events.filter((e) => e.private).map((e) => e.project || '(unknown)'));
  const leakedNames = [...priv].filter((n) => a.includes(JSON.stringify(n).slice(1, -1)));
  const leakedIds = events.map((e) => e.id).filter((id) => id && a.includes(id));
  if (leakedNames.length) fail(`${label}: private names in output: ${leakedNames.length}`);
  if (leakedIds.length) fail(`${label}: event ids in output: ${leakedIds.length}`);
  if (/\d{4}-\d{2}-\d{2}T/.test(a)) fail(`${label}: timestamp finer than a month in output`);
  if (!leakedNames.length && !leakedIds.length) ok(`${label}: privacy (${priv.size} private projects, ${events.length} ids checked)`);

  // (c) conservation — independent recomputation of model A's grand total
  const doc = JSON.parse(a);
  const drawn = new Set(SECTORS);
  let expected = 0;
  for (const e of events) {
    if (e.kind !== 'commit') continue;
    const { w } = deriveWeights(e.project || '(unknown)', e.sector);
    for (const [s, v] of Object.entries(w)) if (drawn.has(s)) expected += v;
  }
  const got = doc.months.reduce((t, r) => t + r.A.reduce((x, y) => x + y, 0), 0);
  if (Math.abs(got - expected) > 1e-6) fail(`${label}: conservation — sum(A)=${got} expected ${expected}`);
  else ok(`${label}: conservation (sum A = ${got.toFixed(3)})`);
  const commits = events.filter((e) => e.kind === 'commit').length;
  if (doc.totalCommits !== commits) fail(`${label}: totalCommits ${doc.totalCommits} != ${commits}`);
  const repoCommits = doc.repos.reduce((t, r) => t + r.commits, 0) + doc.privateRepos.commits;
  if (repoCommits !== commits) fail(`${label}: repo table commits ${repoCommits} != ${commits}`);
}

// fixture — always runs; one private repo whose only private event is a PR
const fixture = [
  { id: 'gh:aaa1', ts: '2025-01-03T10:00:00Z', kind: 'commit', sector: 'create.copy', project: 'pub-one', private: false },
  { id: 'gh:aaa2', ts: '2025-03-04T10:00:00Z', kind: 'commit', sector: 'build.pro-code', project: 'secret-thing', private: false },
  { id: 'gh:aaa3', ts: '2025-03-05T10:00:00Z', kind: 'pr', sector: 'build.pro-code', project: 'secret-thing', private: true },
  { id: 'gh:aaa4', ts: '2025-03-06T10:00:00Z', kind: 'commit', sector: 'create.images', project: 'lightroom-metadata-translator', private: true },
];
check('fixture', fixture, null);
{
  const doc = buildTimeAxis(fixture);
  if (doc.months.map((m) => m.key).join() !== '2025-01,2025-02,2025-03') fail('fixture: month span');
  if (doc.months[1].present) fail('fixture: empty month marked present');
  if (doc.privateRepos.count !== 2 || doc.repos.length !== 1) fail('fixture: private collapse (any-event rule)');
}

const logPath = resolve(repoRoot, 'data/growth-log.jsonl');
if (existsSync(logPath)) check('live', readLog(logPath), resolve(repoRoot, 'data/time-axis.json'));
else console.log('⚠ live: no data/growth-log.jsonl — skipping');

if (failed) process.exit(1);
console.log('time-axis tests passed');
