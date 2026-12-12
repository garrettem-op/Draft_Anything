'use strict';
/* Regression duels for Knull (added 2026-12-12, research/option-c/batches/claude-mcu-20261212-knull.json).
   Documented one-on-one wins must stay wins, and his King in All form must keep its own reviewed kit. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const DUEL = `const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = (n) => { const c = getCands('mcu').find(c => c.n === n); if (!c) throw new Error('no ' + n); return c; };
  const T = (c) => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 200) => { const ta = T(find(a)), tb = T(find(b)); let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(ta, tb, [80, 80], rngFrom('knull|' + s)).winner === 0) w++; return w / n; };`;
const run = (body) => JSON.parse(loadApp().run(`JSON.stringify((() => { ${DUEL} ${body} })())`));

test('Knull wins his documented one-on-one results (Sentry, King in Black #1; Hela, Queen in Black)', () => {
  const r = run(`return { sentry: duel('Knull', 'Sentry'), hela: duel('Knull', 'Hela') };`);
  assert.ok(r.sentry >= 0.6, 'Knull vs Sentry ' + r.sentry);
  assert.ok(r.hela >= 0.6, 'Knull vs Hela ' + r.hela);
});

test('Knull is a Celestial-killer, not an automatic winner against the Celestials and Galactus', () => {
  const r = run(`return { arishem: duel('Knull', 'Arishem the Judge'), galactus: duel('Knull', 'Galactus') };`);
  for (const [k, v] of Object.entries(r)) assert.ok(v > 0.3 && v < 0.95, k + ' ' + v);
});

test('the King in All keeps its own reviewed form kit and carries no inherited base profile', () => {
  const { CORE } = require('../data/brawl-attack-profiles.js');
  const { VARIANT_ABILITY_PROFILES } = require('../data/variant-abilities.js');
  assert.equal(CORE['mcu:Knull'].tier, 5);
  assert.equal(CORE['mcu:Knull|King in All'].move, 'Union of light and darkness');
  assert.ok(VARIANT_ABILITY_PROFILES['mcu:Knull|King in All']);
});
