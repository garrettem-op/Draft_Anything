'use strict';
/* The Boys pool (added 2026-12-31 at GMAN's request, from the TV show and Gen V).
   The pool is wired into the game, every powered character has its own reviewed kit, every form keeps its own kit,
   and fights the show settled go the way it showed them. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const { CORE } = require('../data/brawl-attack-profiles.js');
const { VARIANT_ABILITY_PROFILES } = require('../data/variant-abilities.js');
const CATALOG = require('../data/campaign-variant-expansion.js');
const finishers = require('../battle-viewer/finishers.js');

const NAMES = ['Homelander', 'Billy Butcher', 'Hughie Campbell', 'Starlight', "Mother's Milk", 'Frenchie', 'Kimiko', 'A-Train', 'The Deep', 'Queen Maeve', 'Black Noir',
  'Black Noir II', 'Soldier Boy', 'Stormfront', 'Ryan Butcher', 'Victoria Neuman', 'Firecracker', 'Sister Sage', 'Lamplighter', 'Translucent', 'Crimson Countess',
  'Gunpowder', 'Mindstorm', 'Tek Knight', 'Oh Father', 'Bombsight', 'Marie Moreau', 'Jordan Li', 'Emma Meyer', 'Cate Dunlap', 'Sam Riordan', 'Golden Boy',
  'Andre Anderson', 'Cipher', 'Stan Edgar', 'Grace Mallory'];
const UNPOWERED = ['Billy Butcher', 'Hughie Campbell', "Mother's Milk", 'Sister Sage', 'Stan Edgar', 'Grace Mallory'];
const FORMS = { Homelander: ['V-One Homelander'], 'Billy Butcher': ['Temp V Butcher', 'Compound V Butcher'], 'Hughie Campbell': ['Temp V Hughie'], Kimiko: ['Irradiated Kimiko'], 'Emma Meyer': ['Giant Emma'] };
const app = loadApp();
const DUEL = `const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = n => { const c = getCands('theboys').find(c => c.n === n); if (!c) throw new Error('no ' + n); return c; };
  const T = c => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 200) => { const ta = T(find(a)), tb = T(find(b)); let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(ta, tb, [80, 80], rngFrom('boys|' + s)).winner === 0) w++; return w / n; };`;
const run = body => JSON.parse(app.run(`JSON.stringify((() => { ${DUEL} ${body} })())`));

test('The Boys is a built-in, Mashup-selectable pool with all 36 researched characters', () => {
  const r = run(`return { builtin: BUILTIN.includes('theboys'), names: getCands('theboys').map(c => c.n), mashup: getCands('mashup').filter(c => c.pool === 'theboys').length, label: UNIVERSE_LABEL.theboys };`);
  assert.equal(r.builtin, true);
  assert.deepEqual(r.names, NAMES);
  assert.equal(r.mashup, NAMES.length);
  assert.equal(r.label, 'The Boys');
});

test('everyone with a combat power has a kit; the ones without fight as people', () => {
  for (const n of NAMES) {
    const id = 'theboys:' + n;
    if (UNPOWERED.includes(n)) assert.equal(CORE[id], undefined, id);
    else assert.ok(CORE[id] && CORE[id].source && CORE[id].limit, id);
  }
});

test('every form keeps its own reviewed kit, never the regular one', () => {
  for (const [n, forms] of Object.entries(FORMS)) {
    assert.deepEqual(CATALOG['theboys:' + n].map(f => f.name), forms);
    for (const f of forms) { const key = `theboys:${n}|${f}`; assert.ok(CORE[key] && VARIANT_ABILITY_PROFILES[key], key); assert.notDeepEqual(CORE[key], CORE['theboys:' + n]); }
  }
});

test('everyone and every form has a finisher of their own', () => {
  const ids = NAMES.flatMap(n => ['theboys:' + n, ...(FORMS[n] || []).map(f => `theboys:${n}|${f}`)]), rows = finishers.ROWS.filter(r => ids.includes(r.who));
  assert.equal(new Set(rows.map(r => r.who)).size, 42);
  assert.equal(new Set(rows.map(r => r.title)).size, 42, 'no two share a title');
});

test('fights the show settled hold, and close ones stay close', () => {
  const r = run(`return { kimiko: duel('Kimiko', 'A-Train'), soldier: duel('Homelander', 'Soldier Boy'), ryan: duel('Homelander', 'Ryan Butcher'), hughie: duel('Homelander', 'Hughie Campbell'), noir: duel('Black Noir', 'Kimiko') };`);
  assert.ok(r.kimiko > .52, 'Kimiko vs A-Train ' + r.kimiko);
  assert.ok(r.soldier > .3 && r.soldier < .7, 'Homelander vs Soldier Boy stays a contest ' + r.soldier);
  assert.ok(r.ryan > .7, 'Homelander vs Ryan ' + r.ryan);
  assert.ok(r.hughie > .95, 'Homelander vs Hughie ' + r.hughie);
  assert.ok(r.noir > .52, 'Black Noir vs Kimiko ' + r.noir);
});

test('everyone has a height of their own, and only Giant Emma stands as a giant', async () => {
  const { REAL, metres } = await import('../battle-viewer/open/sizes.js');
  for (const n of NAMES) {
    const id = 'theboys:' + n.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    assert.ok(REAL[id] >= 1.4 && REAL[id] <= 2, id + ' ' + REAL[id]);
    for (const f of FORMS[n] || []) assert.equal(metres(id, {}, `theboys:${n}|${f}`), f === 'Giant Emma' ? 6 : REAL[id], f);
  }
});
