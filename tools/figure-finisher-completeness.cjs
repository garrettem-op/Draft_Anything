#!/usr/bin/env node
'use strict';
/*
 * Owner rule 2027-01-02: every character and form added to the game gets an original figure design and a finisher made
 * for it. Here that means a line of its own in battle-viewer/looks.js, and a line in battle-viewer/finishers.js whose
 * animation (battle-viewer/finisher-acts.js) nobody else uses. Whether the design is good and original is for the
 * person reviewing the pictures; this only finds the ones that are missing.
 * Identities that lacked either when the rule was made are listed in docs/figure-finisher-baseline.json, which may only shrink. NBA is exempt.
 *   node tools/figure-finisher-completeness.cjs            exit 1 if anybody new lacks a figure or a finisher
 *   node tools/figure-finisher-completeness.cjs --write    drop finished identities from the baseline (never adds one)
 */
const fs = require('node:fs'), path = require('node:path');
const ROOT = path.resolve(__dirname, '..'), FILE = path.join(ROOT, 'docs/figure-finisher-baseline.json');
const slug = n => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function gaps({ ids, looks, rows, slugs }) {
  const users = new Map(), out = new Map();
  for (const r of rows) { if (!users.has(r.act)) users.set(r.act, new Set()); users.get(r.act).add(r.who); }
  for (const who of ids) {
    const miss = [], i = who.indexOf(':');
    if (!looks[who.includes('|') ? who : who.slice(0, i + 1) + ((slugs && slugs[who]) || slug(who.slice(i + 1)))]) miss.push('figure');
    if (!rows.some(r => r.who === who && users.get(r.act).size === 1)) miss.push('finisher');
    if (miss.length) out.set(who, miss);
  }
  return out;
}
function load() {
  const app = require(path.join(ROOT, 'tests/helpers/option-c-app-harness.cjs')).loadApp();
  const { ids, slugs } = JSON.parse(app.run(`JSON.stringify((()=>{const ids=[],slugs={};for(const p of new Set(getCands('mashup').map(c=>c.pool)))if(p!=='nba')for(const c of getCands(p)){const k=p+':'+c.n;ids.push(k);if(c.id)slugs[k]=String(c.id).replace(/^[^:]*:/,'');for(const f of CAMPAIGN_VARIANTS[k]||[])ids.push(k+'|'+f.name);}return {ids:[...new Set(ids)],slugs};})())`));
  return { ids, slugs, looks: require(path.join(ROOT, 'battle-viewer/looks.js')), rows: require(path.join(ROOT, 'battle-viewer/finishers.js')).ROWS };
}
const baseline = () => JSON.parse(fs.readFileSync(FILE, 'utf8')).waiting;
// What is missing now and was not already missing when the rule was made.
function fresh(found, old) { return [...found].map(([who, miss]) => [who, miss.filter(m => !(old[who] || []).includes(m))]).filter(([, miss]) => miss.length); }

if (require.main === module) {
  const found = gaps(load()), first = !fs.existsSync(FILE), old = first ? null : baseline();
  if (process.argv.includes('--write')) {
    const waiting = {}; for (const [who, miss] of [...found].sort(([a], [b]) => a < b ? -1 : 1)) { const keep = first ? miss : miss.filter(m => (old[who] || []).includes(m)); if (keep.length) waiting[who] = keep; }
    fs.writeFileSync(FILE, JSON.stringify({ note: 'Identities without their own figure line or their own finisher animation on 2027-01-02, when both became required. Remove entries as they are done; never add one.', waiting }, null, 0).replace(/\],"/g, '],\n"') + '\n');
    console.log('Baseline written: ' + Object.keys(waiting).length);
  } else {
    const bad = fresh(found, old || {}); console.log('Waiting from before the rule: ' + Object.keys(old || {}).length + ', new without a figure or finisher: ' + bad.length);
    for (const [who, miss] of bad) console.log('  NEW ' + who + ': needs its own ' + miss.join(' and '));
    process.exitCode = bad.length ? 1 : 0;
  }
}
module.exports = { gaps, fresh, baseline, load };
