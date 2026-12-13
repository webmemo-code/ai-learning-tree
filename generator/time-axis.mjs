#!/usr/bin/env node
// time-axis.mjs — the time-axis landing page's attribution, moved out of the page.
//
//   node generator/time-axis.mjs [--log <path>] [--out <path>]
//
// buildTimeAxis(events, config) is a pure, deterministic function of the growth
// log: no clock, no randomness, no I/O. It produces data/time-axis.json, the
// second generator output next to tree.json (docs/03 §4). The page
// prototypes/time-axis/ renders it and never sees the raw log.
//
// Privacy (ADR-0010, docs/03 §6): the output carries month-resolution buckets
// only — no event ids, no timestamps finer than YYYY-MM. Public repos appear by
// name; private repos (any event private:true) collapse into one {count, commits}
// aggregate. The TOPICS / AUTHORED tables below name repos and live HERE, in the
// generator, so the served site never contains them.
//
// The logic is a verbatim port of what the page did at ingest time; the
// accumulation order is the log order so float sums are bit-identical.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

/* SECTORS — the page's nine drawn sectors, in its az-sorted order (copy 15 ..
   coding 335). PROTOTYPE-LOCAL: automate.agents is not in taxonomy.mjs, whose
   append-only index is the tree renderer's aSector. The page asserts that this
   list matches its own SECTORS, so the two cannot silently drift. */
export const SECTORS = [
  'create.copy', 'create.images', 'create.video', 'create.3d',
  'automate.workflows', 'automate.agents',
  'distribute.seo', 'distribute.geo',
  'build.pro-code',
];
export const QUADS = ['create', 'automate', 'distribute', 'build'];

/* TOPICS — captured 2026-08-01 with
     gh api repos/webmemo-code/<name> --jq '.topics|join(",")'
   for all repos in the growth log. Baked in so the output never depends on a
   live API call. Only these six came back non-empty. */
export const TOPIC_CAPTURED = '2026-08-01';
export const TOPICS = {
  'entity-map': ['json-ld', 'ontology', 'schema', 'taxonomy'],
  'flickr-to-instagram-automation': [
    'content-automation', 'devops', 'flickr-api', 'flickr-integration', 'flickr-photos',
    'generative-ai', 'github-actions', 'gpt-4-api', 'gpt-4-vision', 'gpt-4o-mini',
    'instagram-api', 'instagram-automation', 'openai-api', 'scheduler', 'vision-api',
    'workflow-automation'],
  'wp-rm-tm-translation': ['deepl', 'translation', 'wordpress', 'wordpress-api'],
  'ai-periodic-cube': ['3d', '3d-visualization', 'ai', 'ai-assessment', 'ai-visualization',
    'ai-visualizer', 'self-assessment'],
  'obsidian-ai': ['obsidian', 'pkm'],
  'google-knowledge-graph-retriever': ['firestore', 'google-cloud', 'google-knowledge-graph',
    'python3', 'terraform'],
};

/* TOPIC_MAP — topic -> sector. Candidate lines for tree.config.yml's topic-map.
   Note: several topics name one idea (flickr-api, flickr-integration, ...), so
   topic SHARE over-weights whatever the author was verbose about. */
export const TOPIC_MAP = {
  'flickr-photos': 'create.images', 'gpt-4-vision': 'create.images', 'vision-api': 'create.images',
  'workflow-automation': 'automate.workflows', 'scheduler': 'automate.workflows',
  'content-automation': 'automate.workflows', 'github-actions': 'automate.workflows',
  'devops': 'automate.workflows', 'flickr-api': 'automate.workflows',
  'flickr-integration': 'automate.workflows', 'instagram-api': 'automate.workflows',
  'instagram-automation': 'automate.workflows', 'terraform': 'automate.workflows',
  'obsidian': 'automate.workflows', 'pkm': 'automate.workflows',
  'gpt-4-api': 'automate.agents', 'openai-api': 'automate.agents',
  'gpt-4o-mini': 'automate.agents', 'generative-ai': 'automate.agents', 'ai': 'automate.agents',
  'json-ld': 'distribute.geo', 'ontology': 'distribute.geo', 'schema': 'distribute.geo',
  'taxonomy': 'distribute.geo',
  'google-knowledge-graph': 'distribute.seo',
  'deepl': 'create.copy', 'translation': 'create.copy', 'wordpress': 'create.copy',
  'wordpress-api': 'create.copy',
  '3d': 'create.3d', '3d-visualization': 'create.3d', 'ai-visualization': 'create.3d',
  'ai-visualizer': 'create.3d',
  'ai-assessment': 'build.pro-code', 'self-assessment': 'build.pro-code',
  'firestore': 'build.pro-code', 'google-cloud': 'build.pro-code', 'python3': 'build.pro-code',
};

/* AUTHORED — hand-written multi-weights for repos with no topics. ASSERTIONS,
   badged 'authored' on the page so each can be argued with. The most
   consequential row is lightroom-metadata-translator (188 commits). */
export const AUTHORED = {
  'lightroom-metadata-translator':             { 'create.images': 0.5, 'automate.agents': 0.3, 'automate.workflows': 0.2 },
  'flickr-lightroom-publisher':                { 'create.images': 0.4, 'automate.workflows': 0.6 },
  'ai-learning-tree':                          { 'build.pro-code': 0.5, 'create.3d': 0.3, 'automate.agents': 0.2 },
  'ai-knowledge-base-visualizer':              { 'build.pro-code': 0.4, 'create.3d': 0.4, 'distribute.geo': 0.2 },
  'ai-skills-assessment-wordpress':            { 'build.pro-code': 0.6, 'create.copy': 0.4 },
  'claude-memory-template':                    { 'build.pro-code': 0.5, 'automate.agents': 0.5 },
  'claude-code-global-config':                 { 'automate.agents': 0.6, 'build.pro-code': 0.4 },
  'claude-flow':                               { 'automate.agents': 0.7, 'build.pro-code': 0.3 },
  'cryptoprice360':                            { 'create.3d': 0.7, 'build.pro-code': 0.3 },
  'texture-generator':                         { 'create.images': 0.8, 'build.pro-code': 0.2 },
  'programmatic-video':                        { 'create.video': 0.7, 'automate.workflows': 0.3 },
  'markdown-wp-rm-post-publisher':             { 'create.copy': 0.6, 'automate.workflows': 0.4 },
  'markdown-wp-wm-linkedin-article-publisher': { 'create.copy': 0.6, 'automate.workflows': 0.4 },
  'android-app-seerenbachfaelle':              { 'build.pro-code': 0.6, 'automate.workflows': 0.4 },
  'batch-rename-files-powershell-script':      { 'automate.workflows': 1.0 },
  'my-ai-learning-journey':                    { 'automate.workflows': 0.5, 'create.copy': 0.5 },
  'vrml-converter-viewer':                     { 'create.3d': 0.8, 'build.pro-code': 0.2 },
  'github-intro-skill':                        { 'build.pro-code': 0.7, 'create.copy': 0.3 },
  'copywriting-style-guide':                   { 'create.copy': 1.0 },
};

/* The ruleset — three steps, first match wins: topic shares, then authored
   weights, then 100% to the event's single sector (today's behaviour). */
export function deriveWeights(project, singleSector, tables = {}) {
  const topics = tables.topics || TOPICS, topicMap = tables.topicMap || TOPIC_MAP;
  const authored = tables.authored || AUTHORED;
  const tp = topics[project];
  if (tp && tp.length) {
    const hits = new Map();
    for (const t of tp) {
      const s = topicMap[t];
      if (s) hits.set(s, (hits.get(s) || 0) + 1);
    }
    if (hits.size) {
      let tot = 0; for (const v of hits.values()) tot += v;
      const w = {};
      for (const [k, v] of hits) w[k] = v / tot;
      return { w, badge: 'topics' };
    }
  }
  if (authored[project]) return { w: { ...authored[project] }, badge: 'authored' };
  return { w: { [singleSector]: 1 }, badge: 'single' };
}

const monthKey = (ts) => ts.slice(0, 7);
function addMonth(key) {
  let [y, m] = key.split('-').map(Number);
  m += 1; if (m > 12) { m = 1; y += 1; }
  return y + '-' + String(m).padStart(2, '0');
}

/* Gini across sectors: 0 = perfectly even, 1 = one sector owns everything. */
export function gini(vals) {
  const v = [...vals].sort((a, b) => a - b);
  const n = v.length, s = v.reduce((a, b) => a + b, 0);
  if (s <= 0) return 0;
  let cum = 0;
  for (let i = 0; i < n; i++) cum += (i + 1) * v[i];
  return (2 * cum) / (n * s) - (n + 1) / n;
}

/**
 * Build the time-axis aggregate from growth-log events (in log order).
 * @param {object[]} events growth-log events
 * @param {object} [config] optional { topics, topicMap, authored } overrides (tests)
 * @returns {object} the data/time-axis.json document
 */
export function buildTimeAxis(events, config = {}) {
  if (!events.length) throw new Error('time-axis: growth log is empty');
  const SI = new Map(SECTORS.map((s, i) => [s, i]));
  const QI = new Map(QUADS.map((q, i) => [q, i]));
  const SEC2QUAD = SECTORS.map((s) => QI.get(s.split('.')[0]));
  const nS = SECTORS.length, nQ = QUADS.length;

  // months span every event kind (a month with only a PR is still 'present')
  const seenMonths = new Set(events.map((e) => monthKey(e.ts)));
  const sortedSeen = [...seenMonths].sort();
  const MONTHS = [];
  for (let k = sortedSeen[0]; ; k = addMonth(k)) {
    MONTHS.push(k);
    if (k === sortedSeen[sortedSeen.length - 1]) break;
  }
  const MI = new Map(MONTHS.map((k, i) => [k, i]));
  const rows = MONTHS.map((key) => ({
    key, present: seenMonths.has(key), commits: 0,
    A: new Array(nS).fill(0), B: new Array(nS).fill(0),
    C: new Array(nS).fill(0), Cs: new Array(nS).fill(0),
    Q: new Array(nQ).fill(0), Qs: new Array(nQ).fill(0),
    totals: { A: 0, B: 0, C: 0, Q: 0 },
  }));

  // a project is private if ANY of its events (any kind) is private
  const privateProjects = new Set();
  for (const e of events) if (e.private) privateProjects.add(e.project || '(unknown)');

  const repoInfo = new Map();     // project -> { w, badge, commits }, first-seen order
  let totalCommits = 0;
  const base = new Array(nS).fill(0);
  for (const e of events) {
    if (e.kind !== 'commit') continue;                 // size is COMMITS ONLY
    const r = rows[MI.get(monthKey(e.ts))];
    const project = e.project || '(unknown)';
    let info = repoInfo.get(project);
    if (!info) {
      const d = deriveWeights(project, e.sector, config);
      info = { w: d.w, badge: d.badge, commits: 0 };
      repoInfo.set(project, info);
    }
    info.commits++;
    totalCommits++;
    r.commits++;
    const bsi = SI.get(e.sector);                      // today's single-sector baseline
    if (bsi !== undefined) base[bsi]++;

    let primary = null, pw = -1;
    for (const [sid, w] of Object.entries(info.w)) {
      const si = SI.get(sid);
      if (si === undefined) continue;                  // sector not drawn here (no-code etc.)
      r.A[si] += w; r.totals.A += w;
      r.B[si] += 1; r.totals.B += 1;
      r.Q[SEC2QUAD[si]] += w; r.totals.Q += w;
      if (w > pw) { pw = w; primary = si; }
    }
    if (primary !== null) {
      r.C[primary] += 1; r.totals.C += 1;
      for (const [sid, w] of Object.entries(info.w)) {
        const si = SI.get(sid);
        if (si === undefined || si === primary || w <= 0) continue;
        r.Cs[si] += 1;
        r.Qs[SEC2QUAD[si]] += 1;
      }
    }
  }

  const tot = { A: new Array(nS).fill(0), B: new Array(nS).fill(0), C: new Array(nS).fill(0),
    Cs: new Array(nS).fill(0), Q: new Array(nQ).fill(0), Qs: new Array(nQ).fill(0) };
  for (const r of rows) {
    for (let i = 0; i < nS; i++) { tot.A[i] += r.A[i]; tot.B[i] += r.B[i]; tot.C[i] += r.C[i]; tot.Cs[i] += r.Cs[i]; }
    for (let i = 0; i < nQ; i++) { tot.Q[i] += r.Q[i]; tot.Qs[i] += r.Qs[i]; }
  }

  // badge rollup over ALL repos (private included, as counts only)
  const badgeCommits = { topics: 0, authored: 0, single: 0 };
  const badgeRepos = { topics: 0, authored: 0, single: 0 };
  for (const info of repoInfo.values()) { badgeCommits[info.badge] += info.commits; badgeRepos[info.badge]++; }

  const repos = [];
  const priv = { count: 0, commits: 0 };
  for (const [name, info] of repoInfo) {
    if (privateProjects.has(name)) { priv.count++; priv.commits += info.commits; continue; }
    repos.push({ name, commits: info.commits, badge: info.badge, weights: info.w });
  }
  // commits desc; ties keep first-seen order (Array#sort is stable)
  repos.sort((a, b) => b.commits - a.commits);

  return {
    schema: 1,
    sectors: SECTORS,
    quadrants: QUADS,
    topicCaptured: TOPIC_CAPTURED,
    months: rows,
    totalCommits,
    base,
    totals: tot,
    gini: { base: gini(base), A: gini(tot.A), B: gini(tot.B), C: gini(tot.C), AC: gini(tot.A), Q: gini(tot.Q) },
    badges: { commits: badgeCommits, repos: badgeRepos },
    repos,
    privateRepos: priv,
  };
}

/** Serialize: fixed construction order, 2-space JSON, trailing newline. */
export const serializeTimeAxis = (doc) => JSON.stringify(doc, null, 2) + '\n';

export function readLog(path) {
  if (!existsSync(path)) throw new Error(`growth log not found: ${path}`);
  return readFileSync(path, 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l, i) => {
      try { return JSON.parse(l); } catch (e) { throw new Error(`bad JSON on line ${i + 1}: ${e.message}`); }
    });
}

/** Read the log, write the aggregate. Shared by this CLI and build.mjs. */
export function writeTimeAxis(logPath, outPath) {
  const doc = buildTimeAxis(readLog(logPath));
  writeFileSync(outPath, serializeTimeAxis(doc));
  return doc;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const arg = (flag, def) => {
    const i = process.argv.indexOf(flag);
    return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : def;
  };
  const outPath = resolve(arg('--out', resolve(repoRoot, 'data/time-axis.json')));
  const doc = writeTimeAxis(resolve(arg('--log', resolve(repoRoot, 'data/growth-log.jsonl'))), outPath);
  console.log(`built ${outPath}  months=${doc.months.length} commits=${doc.totalCommits} ` +
    `public repos=${doc.repos.length} private=${doc.privateRepos.count}`);
}
