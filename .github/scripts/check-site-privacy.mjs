#!/usr/bin/env node
// check-site-privacy.mjs — fail the Pages deploy if the staged site leaks private data.
//
//   node .github/scripts/check-site-privacy.mjs [siteDir] [logPath]
//        defaults: _site  data/growth-log.jsonl
//
// Fails (exit 1) if the site directory contains:
//   - a file named growth-log.jsonl or tree.config.yml, or a harvester/ directory
//   - in any text file, the name of a private project (any growth-log event with
//     private:true), computed fresh from the log at deploy time (ADR-0010)

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative } from 'node:path';

const site = process.argv[2] || '_site';
const logPath = process.argv[3] || 'data/growth-log.jsonl';
if (!existsSync(site)) { console.error(`✗ site dir not found: ${site}`); process.exit(1); }
if (!existsSync(logPath)) { console.error(`✗ growth log not found: ${logPath}`); process.exit(1); }

const priv = new Set();
for (const line of readFileSync(logPath, 'utf8').split('\n')) {
  const l = line.trim();
  if (!l || l.startsWith('#')) continue;
  const e = JSON.parse(l);
  if (e.private && e.project) priv.add(e.project);
}

// Private repos the owner deliberately names on the site: hand-written milestone
// evidence in data/milestones.yml. An owner decision (2026-12-13), the only
// exception to ADR-0010's never-by-name rule, and it is FIELD-scoped: the name
// is allowed only inside a blossom's `evidence` / `note` in a tree.json. The
// same name anywhere else (eventMeta, ids, other files) still fails the gate.
// Add a name here only by the same explicit call.
const ALLOW = new Set(['flickr-to-instagram-automation', 'entity-map']);
const ALLOW_FIELDS = ['evidence', 'note'];

// blank the approved milestone fields before scanning, so nothing else is exempt
export function scrubAllowed(text) {
  let j;
  try { j = JSON.parse(text); } catch { return text; }
  if (!j || !Array.isArray(j.blossoms)) return text;
  for (const b of j.blossoms) for (const f of ALLOW_FIELDS) {
    if (typeof b[f] === 'string') for (const n of ALLOW) b[f] = b[f].split(n).join('');
  }
  return JSON.stringify(j);
}

const FORBIDDEN_FILES = new Set(['growth-log.jsonl', 'tree.config.yml']);
const BINARY = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico', '.pdf', '.webm', '.mp4', '.woff', '.woff2']);
const problems = [];
let scanned = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const rel = relative(site, p).split('\\').join('/');
    if (statSync(p).isDirectory()) {
      if (name === 'harvester') problems.push(`forbidden directory: ${rel}`);
      walk(p);
      continue;
    }
    if (FORBIDDEN_FILES.has(name)) problems.push(`forbidden file: ${rel}`);
    if (BINARY.has(extname(name).toLowerCase())) continue;
    const text = extname(name) === '.json' ? scrubAllowed(readFileSync(p, 'utf8')) : readFileSync(p, 'utf8');
    scanned++;
    for (const n of priv) if (text.includes(n)) problems.push(`private project name in ${rel}`);
  }
}
walk(site);

if (problems.length) {
  // never print the names themselves into a public CI log
  console.error(`✗ site privacy check FAILED (${problems.length}):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`✓ site privacy check passed: ${scanned} text files, ${priv.size} private names, no raw log/config`);
