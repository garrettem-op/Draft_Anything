#!/usr/bin/env node
'use strict';
/* Character acceptance check ("add a character" protocol, docs/ADDING_A_CHARACTER.md).
 *
 * A character is accepted only when its own research is complete AND every variant it has is
 * fully researched (including its attack profile) and shipped in the same change. Having variants is not required; but if the
 * Variant Surge catalog lists forms for a character, each form needs the same completeness.
 * Characters that already had gaps when this check landed are grandfathered in
 * docs/character-completeness-baseline.json; anything not in that file must be complete.
 *
 *   node tools/character-completeness.cjs            report
 *   node tools/character-completeness.cjs --write    regenerate the baseline (only ever shrink it)
 * No network, no paid AI.
 */
const fs = require('node:fs');
const path = require('node:path');
const { audit } = require('./v2-research-pipeline.cjs');
const { loadGame, RESEARCH_EXTRA_POOL_IDS } = require('./ability-audit-lib.cjs');
const { CAMPAIGN_VARIANTS } = require('../data/campaign-strategy.js');
const FORM_RESEARCH = require('../data/variant-form-research.js');
const { FORM_RULES } = require('./variant-eligibility-coverage.cjs');
const ATTACK = require('../data/brawl-attack-profiles.js');
const MOVES = require('../data/option-c/research-moves-data.js');
const TIERS = require('../research/option-c/power-tiers.json');

/* Attack profile: the character was read for how it fights. Accounted for = an individual profile (V1 atlas),
   a research move, a combat extra, or a recorded "read, nothing documented" review. NBA players use the
   combat-transfer record instead and are exempt. */
const PROFILED = new Set([...Object.keys(ATTACK.CORE), ...MOVES.rows.map(r => r[0]), ...MOVES.recorded,
  ...MOVES.combat.map(r => r[0]), ...Object.keys(TIERS.noMove || {})]);
const hasAttackProfile = id => id.startsWith('nba:') || PROFILED.has(id);

const ROOT = path.resolve(__dirname, '..');
const BASELINE = path.join(ROOT, 'docs/character-completeness-baseline.json');
const isText = s => typeof s === 'string' && s.trim().length > 0;

function gaps() {
  const game = loadGame({ extraPools: RESEARCH_EXTRA_POOL_IDS });
  const a = audit();
  const out = new Map();           // base id -> list of gap strings
  const add = (id, g) => (out.get(id) || out.set(id, []).get(id)).push(g);
  for (const c of game.roster) {
    if (!Array.isArray(c.a) || c.a.length !== 12 || c.a.some(v => !Number.isInteger(v) || v < 0 || v > 99)) add(c.id, 'attributes: need 12 whole numbers 0-99');
    if (!isText(c.t)) add(c.id, 'roster blurb missing');
    if (!a.records.has(c.id)) add(c.id, 'research record missing');
    if (!hasAttackProfile(c.id)) add(c.id, 'attack profile: no individual profile, research move or recorded review');
  }
  const live = new Set(game.roster.map(c => c.id));
  for (const [base, forms] of Object.entries(CAMPAIGN_VARIANTS)) {
    if (!live.has(base)) { add(base, 'variant catalog entry for a character not in the roster'); continue; }
    for (const f of forms) {
      const key = base + '|' + f.name, rec = FORM_RESEARCH[key] || {};
      if (!isText(f.origin) || !isText(f.continuity)) add(base, key + ': origin/continuity missing');
      if (!f.changes || !Object.keys(f.changes).length) add(base, key + ': no attribute changes');
      if (!a.records.has(key)) add(base, key + ': form research record missing');
      if (!hasAttackProfile(key)) add(base, key + ': attack profile missing');
      if (!Object.entries(rec).some(([t, d]) => FORM_RULES.includes(t) && (d.decision === 'yes' || d.decision === 'no'))) add(base, key + ': no reviewed eligibility decision');
    }
  }
  return out;
}

function baseline() { return fs.existsSync(BASELINE) ? JSON.parse(fs.readFileSync(BASELINE, 'utf8')).grandfathered : []; }

if (require.main === module) {
  const g = gaps();
  if (process.argv.includes('--write')) {
    const ids = [...g.keys()].sort();
    fs.writeFileSync(BASELINE, JSON.stringify({ note: 'Characters that were incomplete when the acceptance check landed. Remove an id once it is complete; never add one.', grandfathered: ids }, null, 1) + '\n');
    console.log('Baseline written: ' + ids.length + ' grandfathered characters');
  } else {
    const old = new Set(baseline());
    const fresh = [...g.keys()].filter(id => !old.has(id));
    console.log('Incomplete characters: ' + g.size + ' (grandfathered ' + old.size + ', new ' + fresh.length + ')');
    for (const id of fresh) console.log('NEW ' + id + '\n  - ' + g.get(id).join('\n  - '));
    if (fresh.length) process.exitCode = 1;
  }
}
module.exports = { gaps, baseline };
