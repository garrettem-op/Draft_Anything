'use strict';
/* Version 2 release gate (docs/V2_RELEASE_GATE.md). Mechanical checks that Version 2 still contains all of
   Version 1: every Version 1 game file is byte-identical to main unless its divergence is documented, every
   Version 1 test is present (and so runs in this suite), changed scripts carry a cache token, and the
   regression fixtures of the 2026-11-27 combat audit hold in the Version 2 engine. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const ROOT = path.join(__dirname, '..');
const V1 = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/v1-main-files.json'), 'utf8'));
const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, f))).digest('hex');

test('every Version 1 game file is identical to main, or its divergence is documented', () => {
  const differs = [];
  for (const [file, hash] of Object.entries(V1.files)) {
    assert.ok(fs.existsSync(path.join(ROOT, file)), 'Version 1 file missing from Version 2: ' + file);
    if (sha(file) !== hash) differs.push(file);
  }
  assert.deepEqual(differs.sort(), Object.keys(V1.diverged).sort(), 'files that differ from Version 1 main ' + V1.mainCommit.slice(0, 7) + ' must be exactly the documented ones');
  for (const [file, why] of Object.entries(V1.diverged)) assert.ok(why.length >= 30, file + ' needs a reason');
  assert.ok(Object.keys(V1.files).length >= 35);
});

test('every Version 1 test is present in Version 2', () => {
  for (const t of V1.tests) assert.ok(fs.existsSync(path.join(ROOT, t)), 'Version 1 test missing: ' + t);
  assert.ok(V1.tests.length >= 60);
});

test('scripts that differ from Version 1, and the Option C scripts, carry a cache token', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const srcs = [...html.matchAll(/<script src="([^"?]+)(?:\?v=([A-Za-z0-9._-]+))?"><\/script>/g)].map((m) => ({ src: m[1], v: m[2] || '' }));
  // Audit-only files (.cjs, never loaded by index.html) have no script tag and so no token to check.
  for (const file of Object.keys(V1.diverged)) if (file !== 'index.html' && !file.endsWith('.cjs')) assert.ok(srcs.find((s) => s.src === file).v, file + ' changed since Version 1 and needs a ?v= token');
  for (const s of srcs.filter((x) => x.src.startsWith('data/option-c/') || x.src === 'data/archetype-groups.js')) assert.ok(s.v, s.src + ' needs a ?v= token');
});

const PAGE = `JSON.stringify((() => {
  const find = (s) => { const c = getCands(s.slice(0, s.indexOf(':'))).find(c => c.n === s.slice(s.indexOf(':') + 1)); if (!c) throw new Error('no ' + s); return c; };
  const P = id => SPORTS.brawl.pos.find(p => p.id === id);
  const T = (c, pos) => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, slot = 'd1', n = 200) => { const ta = T(find(a), P(slot)), tb = T(find(b), P(slot)); let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(ta, tb, [80, 80], rngFrom('gate|' + s)).winner === 0) w++; return w / n; };
  const out = {};
  for (const [k, a, b, slot] of [['wick_curry', 'actionmovies:John Wick', 'nba:Stephen Curry'], ['hawkeye_allen', 'mcu:Hawkeye', 'nba:Ray Allen'], ['maximus_lebron', 'actionmovies:Maximus Decimus Meridius', 'nba:LeBron James'],
    ['leonidas_giannis', 'actionmovies:Leonidas', 'nba:Giannis Antetokounmpo'], ['mills_kobe', 'actionmovies:Bryan Mills', 'nba:Kobe Bryant'], ['conan_shaq', 'actionmovies:Conan', "nba:Shaquille O'Neal"],
    ['wanda_wick', 'mcu:Scarlet Witch', 'actionmovies:John Wick'], ['franklin_wick', 'mcu:Franklin Richards', 'actionmovies:John Wick'], ['jean_achilles', 'mcu:Jean Grey', 'actionmovies:Achilles'], ['elsa_wick', 'toons:Elsa', 'actionmovies:John Wick'],
    ['tom_marge', 'toons:Tom', 'toons:Marge Simpson', 'tk1'], ['marge_rambo', 'toons:Marge Simpson', 'actionmovies:John Rambo', 'tk1']]) out[k] = duel(a, b, slot || 'd1');
  // The battle that started the audit: The Children of Chungus (A) against The Mortals (B), in their reported slots.
  const A = { tk1: ['toons', 'Aladdin'], tk2: ['actionmovies', 'John Rambo'], d1: ['actionmovies', 'Maximus Decimus Meridius'], d2: ['actionmovies', 'John Wick'], d3: ['actionmovies', 'Achilles'], bn: ['actionmovies', 'Jason Bourne'], cmd: ['actionmovies', 'Leonidas'] };
  const B = { tk1: ['actionmovies', 'Conan'], tk2: ['toons', 'Marge Simpson'], d1: ['nba', 'Stephen Curry'], d2: ['actionmovies', 'Bryan Mills'], d3: ['mcu', 'Hawkeye'], bn: ['nba', 'Bill Russell'], cmd: ['actionmovies', 'Colonel Bagley'] };
  const battle = (a, b, n = 200) => { const ta = ocTeam('brawl', a, 'actionmovies'), tb = ocTeam('brawl', b, 'actionmovies'); let w = 0; const r = rngFrom('gate:battle'); for (let k = 0; k < n; k++) if (playGame('brawl', ta, tb, 2.5, r, false).winner === 0) w++; return w / n; };
  out.battle = battle(A, B);
  out.swapCurry = battle({ ...A, d1: B.d1 }, { ...B, d1: A.d1 });
  out.swapCommanders = battle({ ...A, cmd: B.cmd }, { ...B, cmd: A.cmd });
  out.swapTanks = battle({ ...A, tk2: B.tk2 }, { ...B, tk2: A.tk2 });
  return out; })())`;

test('the combat audit\'s regression fixtures hold in the Version 2 engine', () => {
  const r = JSON.parse(loadApp().run(PAGE));
  assert.ok(r.wick_curry > 0.9, 'a gunman beats a point guard: ' + r.wick_curry);
  assert.ok(r.hawkeye_allen > 0.6, 'an archer beats a shooter: ' + r.hawkeye_allen);
  assert.ok(r.maximus_lebron > 0.6 && r.leonidas_giannis > 0.6, 'a warrior beats an elite athlete: ' + r.maximus_lebron + ' / ' + r.leonidas_giannis);
  assert.ok(r.mills_kobe > 0.7 && r.conan_shaq > 0.85, r.mills_kobe + ' / ' + r.conan_shaq);
  assert.ok(r.wanda_wick > 0.9 && r.franklin_wick > 0.9, 'innate power needs no training: ' + r.wanda_wick + ' / ' + r.franklin_wick);
  assert.ok(r.jean_achilles > 0.5 && r.elsa_wick > 0.3, 'a reviewed power is never an ordinary fist fighter: ' + r.jean_achilles + ' / ' + r.elsa_wick);
  assert.ok(r.tom_marge > 0.9 && r.marge_rambo < 0.05, 'household slapstick is not tank durability: ' + r.tom_marge + ' / ' + r.marge_rambo);
  assert.ok(r.battle > 0.55, 'the warriors win the reported battle more often than not: ' + r.battle);
  assert.ok(r.swapCurry < r.battle - 0.1, 'trading Maximus for Curry costs the team: ' + r.swapCurry + ' / ' + r.battle);
  assert.ok(r.swapCommanders < r.battle - 0.1, 'trading Leonidas for Bagley costs the team: ' + r.swapCommanders + ' / ' + r.battle);
  assert.ok(r.swapTanks < r.battle - 0.1, 'trading Rambo for Marge costs the team: ' + r.swapTanks + ' / ' + r.battle);
});
