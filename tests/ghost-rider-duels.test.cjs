'use strict';
/* Regression duels for Ghost Rider (Johnny Blaze) (added 2026-12-12, research/option-c/batches/claude-mcu-20261212-ghost-rider.json).
   His documented results are a loss to the World War Hulk-era Hulk and a stand-off with Galactus; the King of Hell
   form keeps its own reviewed kit. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const GR = 'Ghost Rider (Johnny Blaze)';
const DUEL = `const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = (n) => { const c = getCands('mcu').find(c => c.n === n); if (!c) throw new Error('no ' + n); return c; };
  const T = (c) => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 200) => { const ta = T(find(a)), tb = T(find(b)); let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(ta, tb, [80, 80], rngFrom('ghost-rider|' + s)).winner === 0) w++; return w / n; };`;
const run = (body) => JSON.parse(loadApp().run(`JSON.stringify((() => { ${DUEL} ${body} })())`));

test('Ghost Rider is a real threat but not an automatic winner against the Hulk or Galactus', () => {
  const r = run(`return { hulk: duel(${JSON.stringify(GR)}, 'Hulk'), galactus: duel(${JSON.stringify(GR)}, 'Galactus'), mj: duel(${JSON.stringify(GR)}, 'MJ') };`);
  assert.ok(r.hulk < 0.75, 'Ghost Rider vs Hulk ' + r.hulk);
  assert.ok(r.galactus < 0.6, 'Ghost Rider vs Galactus ' + r.galactus);
  assert.ok(r.mj > 0.9, 'Ghost Rider vs an ordinary human ' + r.mj);
});

test('the King of Hell keeps its own reviewed form kit and carries no inherited base profile', () => {
  const { CORE } = require('../data/brawl-attack-profiles.js');
  assert.equal(CORE['mcu:' + GR].move, 'Hellfire and the Penance Stare');
  assert.equal(CORE['mcu:' + GR + '|King of Hell'].move, 'Damnation Stare');
  assert.ok(CORE['mcu:' + GR + '|King of Hell'].tier > CORE['mcu:' + GR].tier);
});
