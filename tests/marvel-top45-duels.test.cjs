'use strict';
/* Regression duels for the Marvel batch of the top-45 adds (2026-12-14, research/option-c/batches/claude-mcu-20261214-top45.json):
   Venom (+ King in Black), Carnage, Red Hulk, Mephisto, Colossus and Miles Morales. Each check follows a documented result. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const DUEL = `const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = (n) => { const c = getCands('mcu').find(c => c.n === n); if (!c) throw new Error('no ' + n); return c; };
  const T = (c) => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 200) => { const ta = T(find(a)), tb = T(find(b)); let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(ta, tb, [80, 80], rngFrom('marvel45|' + s)).winner === 0) w++; return w / n; };`;
const PAIRS = [['Carnage', 'Spider-Man'], ['Red Hulk', 'Abomination'], ['Miles Morales', 'MJ'], ['Miles Morales', 'Spider-Man'], ['Colossus', 'Wolverine'], ['Knull', 'Venom'], ['Mephisto', 'Doctor Strange']];
const r = JSON.parse(loadApp().run(`JSON.stringify((() => { ${DUEL} return Object.fromEntries(${JSON.stringify(PAIRS)}.map(([a, b]) => [a + '|' + b, duel(a, b)])); })())`));

test('documented results hold: Carnage out-fights Spider-Man, Red Hulk beats the Abomination he killed', () => {
  assert.ok(r['Carnage|Spider-Man'] > 0.5, 'Carnage vs Spider-Man ' + r['Carnage|Spider-Man']);
  assert.ok(r['Red Hulk|Abomination'] > 0.5, 'Red Hulk vs Abomination ' + r['Red Hulk|Abomination']);
});

test('Miles Morales beats an ordinary human but does not out-class Peter Parker', () => {
  assert.ok(r['Miles Morales|MJ'] > 0.9, 'Miles vs MJ ' + r['Miles Morales|MJ']);
  assert.ok(r['Miles Morales|Spider-Man'] < 0.6, 'Miles vs Spider-Man ' + r['Miles Morales|Spider-Man']);
});

test('close fights stay close: Colossus vs Wolverine and Mephisto vs Doctor Strange', () => {
  assert.ok(r['Colossus|Wolverine'] > 0.25 && r['Colossus|Wolverine'] < 0.75, 'Colossus vs Wolverine ' + r['Colossus|Wolverine']);
  assert.ok(r['Mephisto|Doctor Strange'] > 0.25 && r['Mephisto|Doctor Strange'] < 0.75, 'Mephisto vs Doctor Strange ' + r['Mephisto|Doctor Strange']);
});

test('base Venom loses to Knull; only the King in Black form carries the cosmic kit that killed him', () => {
  assert.ok(r['Knull|Venom'] > 0.8, 'Knull vs Venom ' + r['Knull|Venom']);
  const { CORE } = require('../data/brawl-attack-profiles.js');
  assert.ok(CORE['mcu:Venom|King in Black'].tier > CORE['mcu:Venom'].tier);
  assert.equal(CORE['mcu:Venom|King in Black'].domain, 'cosmic');
});
