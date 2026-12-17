#!/usr/bin/env node
'use strict';
/* Where every draftable character is from (owner request 2026-12-17), shown on the character info card.
 *
 *   node tools/character-sources.cjs           coverage; exit 1 on malformed, stale or missing records
 *   node tools/character-sources.cjs --missing list base identities with no record
 *
 * Record per base identity ('pool:Name'): [from, description] or [from, description, https source].
 * Forms are not drafted on their own, so they show their base's record.
 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { ROOT, loadGame } = require('./ability-audit-lib.cjs');
const { auditedIdentities } = require('./campaign-audited-challenges.cjs');

const FILE = path.join(ROOT, 'data', 'character-sources.js');

function loadSources() {
  const ctx = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(FILE, 'utf8'), ctx, { filename: FILE });
  return ctx.window.DA_CHARACTER_SOURCES || {};
}

// The draftable characters: every live base, including Action Movies and Power Rangers.
function draftable(game = loadGame()) {
  const live = auditedIdentities(game);
  return new Set([...live.bases, ...live.extra]);
}

function check(sources, bases) {
  const problems = [];
  for (const [id, rec] of Object.entries(sources)) {
    const at = id + ': ';
    if (!bases.has(id)) problems.push(at + 'not a live draftable character');
    if (!Array.isArray(rec)) { problems.push(at + 'record must be an array'); continue; }
    const [from, about, url] = rec;
    if (typeof from !== 'string' || from.trim().length < 4) problems.push(at + 'from must name the work');
    // Fictional characters name the work with its year; NBA records name a career span.
    else if (!/\b(1[89]\d\d|20\d\d)\b/.test(from)) problems.push(at + 'from must carry a year: ' + from);
    if (typeof about !== 'string' || about.trim().length < 30) problems.push(at + 'description must be at least 30 characters');
    else if (about.length > 320) problems.push(at + 'description must stay under 320 characters');
    if (url !== undefined && !/^https:\/\/\S+$/.test(url)) problems.push(at + 'optional source must be https');
  }
  const missing = [...bases].filter(id => !Object.hasOwn(sources, id)).sort();
  return { problems, missing };
}

function run(argv) {
  const bases = draftable();
  const sources = loadSources();
  const r = check(sources, bases);
  if (argv.includes('--missing')) { console.log(r.missing.join('\n')); return 0; }
  console.log('Draftable characters: ' + bases.size + '  with a source: ' + (bases.size - r.missing.length) + '  missing: ' + r.missing.length);
  for (const p of r.problems) console.log('PROBLEM ' + p);
  for (const m of r.missing) console.log('MISSING ' + m);
  return r.problems.length || r.missing.length ? 1 : 0;
}

if (require.main === module) process.exitCode = run(process.argv.slice(2));
module.exports = { loadSources, draftable, check, FILE };
