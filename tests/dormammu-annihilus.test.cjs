'use strict';
/* Dormammu and Annihilus (2027-01-01, research/option-c/batches/claude-mcu-20270101-dormammu-annihilus.json):
   both stand about where their stories put them, have team-mates, and have a figure, a height and a finisher of their own. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const finishers = require('../battle-viewer/finishers.js');
const { spec } = require('../battle-viewer/avatars.js');
const { describe } = require('../battle-viewer/record.js');

const app = loadApp(), D = 'Dormammu', A = 'Annihilus';
const json = code => JSON.parse(app.run(`JSON.stringify(${code})`));
const env = { characterAbilityTags: app.run('characterAbilityTags'), DA_BRAWL_COMBAT: app.run('DA_BRAWL_COMBAT'), DA_TIER_FILTER: app.run('DA_TIER_FILTER') };

test('Dormammu is a god that Odin can match and Strange can beat; Annihilus is a fair fight for Thor and the Thing', () => {
  const w = json(`(() => { const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), T = n => { const c = getCands('mcu').find(c => c.n === n); return { rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] }; };
    return [['${D}', 'Odin'], ['${D}', 'Doctor Strange'], ['${A}', 'Thor'], ['${A}', 'The Thing']].map(([x, y]) => { const a = T(x), b = T(y); let w = 0; for (let s = 0; s < 200; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(a, b, [80, 80], rngFrom('da|' + s)).winner === 0) w++; return w / 200; }); })()`);
  assert.ok(w[0] > .3 && w[0] < .7, String(w)); assert.ok(w[1] > .6 && w[1] < 1, String(w));
  for (const k of w.slice(2)) assert.ok(k > .3 && k < .75, String(w));
  const tier = n => json(`DA_TIER_FILTER.tierOf(getCands('mcu').find(c => c.n === '${n}'))`);
  assert.equal(tier(D), 'god'); assert.equal(tier(A), 'super');
});

test('Dormammu belongs with his zealots and sorcerers, Annihilus with the foes of the Fantastic Four', () => {
  const g = n => json(`getCands('mcu').find(c => c.n === ${JSON.stringify(n)}).g`);
  for (const n of [D, 'Kaecilius', 'Mordo']) assert.ok(g(n).includes('mcu:darkdim'), n);
  for (const n of [A, 'Doctor Doom', 'Mole Man', 'Galactus']) assert.ok(g(n).includes('mcu:fffoes'), n);
  assert.ok(g(D).includes('tag:sorcerers')); for (const n of [D, A]) assert.ok(g(n).includes('mcu:villains'), n);
});

test('each has a figure, a height and a finisher of its own', async () => {
  const look = n => spec(describe(env, app.run(`getCands('mcu').find(c => c.n === '${n}')`)));
  const d = look(D), a = look(A);
  assert.equal(d.face, 'flame'); assert.equal(d.hairStyle, 'none');
  assert.equal(a.face, 'mandibles'); assert.equal(a.back, 'batwings'); assert.ok(a.rod);
  const { metres } = await import('../battle-viewer/open/sizes.js');
  assert.equal(metres('mcu:dormammu'), 30); assert.equal(metres('mcu:annihilus'), 1.8);
  const rows = who => finishers.ROWS.filter(r => r.who === who).map(r => r.act);
  assert.deepEqual(rows('mcu:' + D), ['darkdimension', 'darkdimension']); assert.deepEqual(rows('mcu:' + A), ['annihilationwave']);
});
