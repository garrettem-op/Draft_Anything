/* God tier forms (owner request, 2026-12-29): a smaller bonus and one action a round in Version 2. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const probe = app => (list => JSON.parse(app.run(`(() => {
  const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), T = c => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const get = (pool, name, form) => { const c = getCands(pool).find(x => x.n === name);
    return form ? variantRoster({ sport: 'brawl', roster: { d1: c }, surge: [{ id: c.id, name: form }] }).d1 : c; };
  const foe = T(get('mcu', 'Galactus'));
  return JSON.stringify(${JSON.stringify(list)}.map(x => {
    const f = DA_BRAWL_COMBAT.resolveBrawlCombat(T(get(...x)), foe, [80, 80], rngFrom('gf')).sides[0].fighters[0];
    return { hp: f.apexHp, x: f.combatMultiplier, one: !!f.apexOneAction, attacks: f.attacks, rounds: f.roundsAlive };
  }));
})()`)));
const FORMS = [['anime', 'Jiren', 'Full Power Jiren'], ['anime', 'Vegeta', 'Super Saiyan 3'], ['mcu', 'Odin', 'Odin in Destroyer Armor'], ['mcu', 'Knull', 'King in All']];

test('a God tier form gets the smaller bonus and acts once a round', () => {
  const [jiren, vegeta] = probe(loadApp())(FORMS);
  assert.deepEqual([jiren.hp, jiren.x, jiren.one], [438, 2.275, true]);
  assert.deepEqual([vegeta.hp, vegeta.x, vegeta.one], [342, 1.975, true]);
  assert.ok(jiren.attacks <= jiren.rounds);
});

test('a form of a ranked god is never less than the god', () => {
  const [, , odin, knull] = probe(loadApp())(FORMS);
  assert.deepEqual([odin.hp, odin.x, odin.one], [570, 2.3, false]);
  assert.deepEqual([knull.hp, knull.x, knull.one], [730, 2.7, false]);
});

test('Version 1 keeps its own numbers', () => {
  const [jiren] = probe(loadApp({ search: '?researchPowers=0' }))(FORMS);
  assert.deepEqual([jiren.hp, jiren.x, jiren.one], [730, 2.7, false]);
});
