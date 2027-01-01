'use strict';
/* The Dweller-in-Darkness and the Great Protector (2027-01-01, research/option-c/batches/claude-mcu-20270101-shang-chi.json):
   the film's results are possible, both belong to Shang-Chi's group, and each has a figure, a height and a finisher of its own. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const finishers = require('../battle-viewer/finishers.js');
const { spec } = require('../battle-viewer/avatars.js');
const { describe } = require('../battle-viewer/record.js');

const app = loadApp(), D = 'Dweller-in-Darkness', P = 'Great Protector';
const json = code => JSON.parse(app.run(`JSON.stringify(${code})`));
const env = { characterAbilityTags: app.run('characterAbilityTags'), DA_BRAWL_COMBAT: app.run('DA_BRAWL_COMBAT'), DA_TIER_FILTER: app.run('DA_TIER_FILTER') };

test('the Dweller has the better of the Protector and of Wenwu, but neither fight is a walkover', () => {
  const w = json(`(() => { const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), T = n => { const c = getCands('mcu').find(c => c.n === n); return { rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] }; };
    return ['${P}', 'Xu Wenwu'].map(n => { const a = T('${D}'), b = T(n); let w = 0; for (let s = 0; s < 300; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(a, b, [80, 80], rngFrom('tl|' + s)).winner === 0) w++; return w / 300; }); })()`);
  for (const k of w) assert.ok(k > .5 && k < .85, String(w));
});

test('both are in Shang-Chi\'s Circle, and only the Dweller is a villain', () => {
  const g = n => json(`getCands('mcu').find(c => c.n === ${JSON.stringify(n)}).g`);
  for (const n of [D, P, 'Shang-Chi', 'Katy']) assert.ok(g(n).includes('mcu:tenrings'), n);
  assert.ok(g(D).includes('mcu:villains')); assert.ok(!g(P).includes('mcu:villains'));
});

test('each has a figure, a height and a finisher of its own', async () => {
  const look = n => spec(describe(env, app.run(`getCands('mcu').find(c => c.n === '${n}')`)));
  const d = look(D), p = look(P);
  assert.equal(d.face, 'dragon'); assert.equal(d.back, 'wings'); assert.equal(d.tentacles, 9); assert.ok(d.arms4); assert.ok(!d.serpent);
  assert.equal(d.horns, 'prow', 'the film\'s head: one great horn and no eyes (owner, 2027-01-01)'); assert.ok(!d.eyes);
  assert.equal(p.face, 'dragon'); assert.ok(p.serpent); assert.notEqual(p.back, 'wings');
  const { metres } = await import('../battle-viewer/open/sizes.js');
  assert.equal(metres('mcu:dweller-in-darkness'), 80); assert.equal(metres('mcu:great-protector'), 40);
  for (const [who, act] of [['mcu:' + D, 'darkgate'], ['mcu:' + P, 'guardian']]) assert.deepEqual(finishers.ROWS.filter(r => r.who === who).map(r => r.act), [act]);
});
