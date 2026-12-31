'use strict';
/* Sun Wukong, Godzilla, Maturin and Kurama (2026-12-31, research/option-c/batches/claude-*-20261231-beasts.json):
   documented results hold, the groups link, and each of them and each form has a finisher drawn for it. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const finishers = require('../battle-viewer/finishers.js');
const { spec } = require('../battle-viewer/avatars.js');
const { describe } = require('../battle-viewer/record.js');

const app = loadApp();
const duels = JSON.parse(app.run(`JSON.stringify((() => { const pos = SPORTS.brawl.pos.find(p => p.id === 'd1');
  const find = id => { const i = id.indexOf(':'), c = getCands(id.slice(0, i)).find(c => c.n === id.slice(i + 1)); if (!c) throw new Error('no ' + id); return c; };
  const T = c => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 200) => { const ta = T(find(a)), tb = T(find(b)); let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(ta, tb, [80, 80], rngFrom('beasts|' + s)).winner === 0) w++; return w / n; };
  return { it: duel('actionmovies:Maturin', 'actionmovies:Pennywise'), queen: duel('actionmovies:Godzilla', 'actionmovies:Xenomorph Queen'), obito: duel('anime:Tobi (Obito Uchiha)', 'anime:Kurama'), mario: duel('games:Sun Wukong', 'games:Mario') }; })())`));

test('documented results hold: the Turtle beat It, Obito brought the Nine-Tails under control', () => {
  assert.ok(duels.it > 0.8, 'Maturin v Pennywise ' + duels.it);
  assert.ok(duels.obito > 0.5, 'Tobi v Kurama ' + duels.obito);
  assert.ok(duels.queen > 0.6, 'Godzilla v Xenomorph Queen ' + duels.queen);
  assert.ok(duels.mario > 0.7, 'Wukong v Mario ' + duels.mario);
});

test('they share chemistry groups with the characters they belong with', () => {
  const groups = id => app.run(`(() => { const c = getCands(${JSON.stringify(id.split(':')[0])}).find(c => c.n === ${JSON.stringify(id.slice(id.indexOf(':') + 1))}); return JSON.stringify(c.g); })()`);
  const share = (a, b) => JSON.parse(groups(a)).filter(g => JSON.parse(groups(b)).includes(g));
  assert.ok(share('actionmovies:Godzilla', 'actionmovies:Xenomorph Queen').length, 'Movie Monsters');
  assert.ok(share('actionmovies:Maturin', 'actionmovies:Pennywise').length, "Stephen King's It");
  assert.ok(share('anime:Kurama', 'anime:Tobi (Obito Uchiha)').length, 'Naruto');
  assert.ok(share('games:Sun Wukong', 'games:Donkey Kong').length, 'Apes');
});

test('every one of them, forms included, has a finisher of their own and the parts that make the figure', () => {
  for (const [who, act] of [['games:Sun Wukong', 'monkeyking'], ['games:Sun Wukong|Law of Heaven and Earth', 'monkeyking'], ['actionmovies:Godzilla', 'atomic'], ['actionmovies:Godzilla|Thermonuclear Godzilla', 'atomic'],
    ['actionmovies:Godzilla|Evolved Godzilla', 'atomic'], ['actionmovies:Maturin', 'fallingstar'], ['anime:Kurama', 'beastbomb']]) {
    const own = finishers.ROWS.filter(r => r.who === who); assert.equal(own.length, 1, who); assert.equal(own[0].act, act, who);
  }
  const env = app.run('({characterAbilityTags,DA_BRAWL_COMBAT,DA_TIER_FILTER})'), look = (pool, n) => spec(describe(env, app.run(`getCands('${pool}').find(c => c.n === '${n}')`)));
  assert.equal(look('anime', 'Kurama').tails, 9); assert.ok(look('actionmovies', 'Godzilla').dorsal); assert.equal(look('actionmovies', 'Maturin').shell, 2); assert.equal(look('games', 'Sun Wukong').prop, 'staff');
});
