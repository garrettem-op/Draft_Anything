/* The name a form is shown under in battle (owner request, 2026-12-29). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const { FORM_NAMES, shownName } = require('../data/form-names.js');
const app = loadApp();

test('every row names a real form, and no two characters fight under one name', () => {
  const forms = new Set(app.run(`Object.entries(CAMPAIGN_VARIANTS).flatMap(([k, f]) => f.map(x => k + '|' + x.name))`));
  for (const key of Object.keys(FORM_NAMES)) assert.ok(forms.has(key), key);
  const shown = [...forms].map(k => { const [base, n] = k.split('|'), i = base.indexOf(':');
    return base.slice(0, i) + ':' + shownName({ pool: base.slice(0, i), variantBase: base.slice(i + 1), n }); });
  assert.deepEqual(shown.filter((n, i) => shown.indexOf(n) !== i), []);
});

test('the fight and the box score use the shown name; the form keeps its own key', () => {
  const r = JSON.parse(app.run(`(() => { const c = getCands('anime').find(x => x.n === 'Vegeta'), pos = SPORTS.brawl.pos.find(p => p.id === 'd1');
    const f = variantRoster({ sport: 'brawl', roster: { d1: c }, surge: [{ id: c.id, name: 'Super Saiyan' }] }).d1, T = x => ({ rating: 80, rows: [{ pos, cand: x, fit: 80 }] });
    return JSON.stringify([f.n, DA_BRAWL_COMBAT.resolveBrawlCombat(T(f), T(c), [80, 80], rngFrom('n')).sides.map(s => s.fighters[0].name)]); })()`));
  assert.deepEqual(r, ['Super Saiyan', ['Super Saiyan Vegeta', 'Vegeta']]);
});

test('a regular character and an unlisted form keep their names', () => {
  assert.equal(shownName({ pool: 'anime', n: 'Goku' }), 'Goku');
  assert.equal(shownName({ pool: 'mcu', variantBase: 'Hulk', n: 'World Breaker Hulk' }), 'World Breaker Hulk');
});
