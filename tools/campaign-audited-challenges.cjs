#!/usr/bin/env node
'use strict';
/* Audited Campaign challenges (sword, dragon, ...): coverage and record checks.
 *
 *   node tools/campaign-audited-challenges.cjs            coverage per tag; exit 1 on any malformed record
 *   node tools/campaign-audited-challenges.cjs --missing sword   list identities still lacking a sword record
 *
 * A challenge joins the rotation only when every live identity (bases and catalog forms) has
 * ['yes', feat naming its depiction, https source] or ['no', reason]. Missing records just keep it
 * gated; malformed records fail. Standards: docs/campaign-audited-challenges.md.
 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { ROOT, loadGame } = require('./ability-audit-lib.cjs');
const { liveIdentities } = require('./campaign-tag-disposition-lib.cjs');

const DIR = path.join(ROOT, 'data', 'campaign-audits');
// Same order as the audited stages in data/campaign.js.
const AUDITED_TAGS = ['sword', 'dragon', 'archer', 'gunslinger', 'martial-arts', 'shapeshifter', 'royalty', 'undead', 'earth', 'animal', 'shorties'];
// A "no" must give a reason about the character, not about the research.
const WEAK_NO = /\b(?:not (?:listed|documented|known|found|recorded)|unknown|no (?:evidence|record|source)s?|unclear|unverified)\b/i;

function loadAudits() {
  const ctx = vm.createContext({ window: {} });
  for (const tag of AUDITED_TAGS) {
    const file = path.join(DIR, tag + '.js');
    if (fs.existsSync(file)) vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file });
  }
  return ctx.window.DA_CAMPAIGN_TAG_AUDITS || {};
}

// liveIdentities() follows loadGame(), which leaves out the Action Movies and Power Rangers
// pools; the browser Mashup includes both, so their bases are audited too. Ranger forms
// (mantles) are not in CAMPAIGN_VARIANTS and follow their base's record.
function auditedIdentities(game) {
  const live = liveIdentities(game);
  const ctx = vm.createContext({ window: {} });
  for (const f of ['data/new-pool-core.js', 'data/pools-action-movies.js', 'data/ranger-mantles.js'])
    vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  const added = ctx.window.DA_ADDED_POOLS || {};
  const extra = [];
  for (const pool of ['actionmovies', 'rangers']) for (const e of (added[pool]?.entries || [])) extra.push(pool + ':' + e[0]);
  return { ...live, extra, all: new Set([...live.all, ...extra]) };
}

function check(audits, live) {
  const problems = [], coverage = {};
  for (const tag of Object.keys(audits)) if (!AUDITED_TAGS.includes(tag)) problems.push('unknown audited tag ' + tag);
  for (const tag of AUDITED_TAGS) {
    const recs = audits[tag] || {};
    let yes = 0, no = 0;
    for (const [id, rec] of Object.entries(recs)) {
      const at = tag + ' ' + id + ': ';
      if (!live.all.has(id)) problems.push(at + 'not a live roster identity or catalog form');
      if (!Array.isArray(rec)) { problems.push(at + 'record must be an array'); continue; }
      if (rec[0] === 'yes') {
        yes++;
        if (typeof rec[1] !== 'string' || rec[1].length < 30) problems.push(at + 'yes needs a feat of at least 30 characters naming the depiction');
        if (typeof rec[2] !== 'string' || !/^https:\/\/\S+$/.test(rec[2])) problems.push(at + 'yes needs an https source');
      } else if (rec[0] === 'no') {
        no++;
        if (typeof rec[1] !== 'string' || rec[1].length < 15) problems.push(at + 'no needs a reason of at least 15 characters');
        else if (WEAK_NO.test(rec[1])) problems.push(at + 'no must give a reason about the character, not missing research');
        if (rec[2] !== undefined && !/^https:\/\/\S+$/.test(rec[2])) problems.push(at + 'optional source must be https');
      } else problems.push(at + 'decision must be yes or no');
    }
    const missing = [...live.all].filter(id => !Object.hasOwn(recs, id) || !Array.isArray(recs[id])).sort();
    coverage[tag] = { yes, no, missing };
  }
  return { problems, coverage };
}

function run(argv) {
  const game = loadGame();
  const live = auditedIdentities(game);
  const { problems, coverage } = check(loadAudits(), live);
  const mi = argv.indexOf('--missing');
  if (mi >= 0) { console.log((coverage[argv[mi + 1]]?.missing || []).join('\n')); return 0; }
  console.log('Live identities: ' + live.all.size);
  for (const tag of AUDITED_TAGS) {
    const c = coverage[tag];
    console.log(tag.padEnd(13) + ' yes ' + String(c.yes).padStart(4) + '  no ' + String(c.no).padStart(4) + '  missing ' + String(c.missing.length).padStart(4) + (c.missing.length ? '  (gated)' : '  (complete)'));
  }
  for (const p of problems) console.log('PROBLEM ' + p);
  return problems.length ? 1 : 0;
}

if (require.main === module) process.exit(run(process.argv.slice(2)));
module.exports = { AUDITED_TAGS, loadAudits, check, auditedIdentities, DIR };
