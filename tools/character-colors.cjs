#!/usr/bin/env node
'use strict';
/* Main color for every roster identity (owner request 2026-12-12: "Primary Color" for all characters).
 *
 *   node tools/character-colors.cjs           coverage and per-color counts; exit 1 on malformed or missing records
 *   node tools/character-colors.cjs --missing list identities with no color
 *   node tools/character-colors.cjs --red     compare main color red with the Seeing Red trait
 *
 * Record per identity ('pool:Name' or 'pool:Name|Form'): [color, basis] or [color, basis, https source].
 * The basis names the depiction and what carries the color (costume, fur, armor, team jersey).
 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { ROOT, loadGame } = require('./ability-audit-lib.cjs');
const { auditedIdentities } = require('./campaign-audited-challenges.cjs');

const FILE = path.join(ROOT, 'data', 'character-colors.js');
// The ten Pokédex color categories, plus orange, which the Pokédex folds into red or brown.
const COLORS = ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink', 'brown', 'black', 'white', 'gray'];

function loadColors() {
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(FILE, 'utf8'), ctx, { filename: FILE });
  return ctx.window.DA_CHARACTER_COLORS || {};
}

function check(colors, live) {
  const problems = [], counts = Object.fromEntries(COLORS.map(c => [c, 0]));
  for (const [id, rec] of Object.entries(colors)) {
    const at = id + ': ';
    if (!live.all.has(id)) problems.push(at + 'not a live roster identity or catalog form');
    if (!Array.isArray(rec)) { problems.push(at + 'record must be an array'); continue; }
    if (!COLORS.includes(rec[0])) problems.push(at + 'color must be one of ' + COLORS.join(', '));
    else counts[rec[0]]++;
    if (typeof rec[1] !== 'string' || rec[1].length < 8) problems.push(at + 'basis must name the depiction and what carries the color');
    if (rec[2] !== undefined && !/^https:\/\/\S+$/.test(rec[2])) problems.push(at + 'optional source must be https');
  }
  const missing = [...live.all].filter(id => !Object.hasOwn(colors, id)).sort();
  return { problems, counts, missing };
}

function run(argv) {
  const game = loadGame();
  const live = auditedIdentities(game);
  const colors = loadColors();
  const r = check(colors, live);
  if (argv.includes('--missing')) { console.log(r.missing.join('\n')); return 0; }
  if (argv.includes('--red')) {
    for (const c of game.roster) {
      const main = colors[c.id]?.[0];
      game.ctx.__c = c;
      const red = vm.runInContext('campaignTraitEvidence(__c,"red")?.allowed===true', game.ctx);
      if ((main === 'red') !== red) console.log((red ? 'Seeing Red yes, main color ' + main : 'main color red, Seeing Red no') + '\t' + c.id);
    }
    return 0;
  }
  console.log('Identities: ' + live.all.size + '  colored: ' + (live.all.size - r.missing.length) + '  missing: ' + r.missing.length);
  console.log(COLORS.map(c => c + ' ' + r.counts[c]).join(' · '));
  for (const p of r.problems) console.log('PROBLEM ' + p);
  for (const id of r.missing.slice(0, 20)) console.log('MISSING ' + id);
  return r.problems.length || r.missing.length ? 1 : 0;
}

if (require.main === module) process.exit(run(process.argv.slice(2)));
module.exports = { COLORS, loadColors, check, FILE };
