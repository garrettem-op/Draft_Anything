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

test('the real heights are on record, and the giants tower over everyone in the battle viewer', async () => {
  const { metres } = await import('../battle-viewer/open/sizes.js');
  for (const [id, m, form] of [['games:sun-wukong', 1.3], ['actionmovies:godzilla', 108.2], ['actionmovies:maturin', 300], ['anime:kurama', 100],
    ['games:sun-wukong', 300, 'games:Sun Wukong|Law of Heaven and Earth'], ['actionmovies:godzilla', 119.8, 'actionmovies:Godzilla|Thermonuclear Godzilla'], ['actionmovies:godzilla', 119.8, 'actionmovies:Godzilla|Evolved Godzilla']]) assert.equal(metres(id, null, form), m, form || id);
  const viewer = require('../battle-viewer/viewer.js'), env = app.run('({characterAbilityTags,DA_BRAWL_COMBAT,DA_TIER_FILTER})');
  const F = (pool, n, slot) => { const c = app.run(`getCands('${pool}').find(c => c.n === '${n}')`); return { id: c.id, name: n, role: 'hero', slot, maxHp: 100, endHp: 100, kos: 0, dmg: 0, pool, size: c.a[3], tags: env.characterAbilityTags(c) || [], image: '', look: describe(env, c) }; };
  const side = fighters => ({ name: 'x', commander: '', army: null, fighters });
  const tl = viewer.build({ version: 1, field: null, winner: 0, rounds: 1, line: '', armyStart: null, armyEnd: null, events: [], sides: [side([F('actionmovies', 'Godzilla', 'tk1'), F('actionmovies', 'Maturin', 'tk2'), F('anime', 'Kurama', 'd1')]), side([F('mcu', 'Hulk', 'tk1'), F('mcu', 'Iron Man', 'tk2')])] });
  const r = n => tl.fighters.find(f => f.name === n).r;
  for (const n of ['Godzilla', 'Maturin', 'Kurama']) { assert.ok(r(n) > r('Hulk') * 1.3, n + ' over Hulk'); assert.ok(r(n) > r('Iron Man') * 2, n + ' over a man'); }
});

test('every dragon is drawn as a dragon, the water ones as serpents, and Horsea and Seadra as seahorses', () => {
  const env = { characterAbilityTags: app.run('characterAbilityTags'), DA_BRAWL_COMBAT: app.run('DA_BRAWL_COMBAT'), DA_TIER_FILTER: app.run('DA_TIER_FILTER') };
  const look = id => { const [who, form] = id.split('|'), i = who.indexOf(':');
    const c = app.run(`(() => { const c = getCands(${JSON.stringify(who.slice(0, i))}).find(c => c.n === ${JSON.stringify(who.slice(i + 1))}); return ${form ? `{ ...c, n: ${JSON.stringify(form)}, variantBase: c.n }` : 'c'}; })()`);
    return spec(describe(env, c)); };
  for (const id of ['lotr:Smaug', 'lotr:Ancalagon the Black', 'lotr:Glaurung', 'games:Alduin', 'games:Spyro', 'games:Charizard', 'pokemon:Charizard', 'games:Charizard|Mega Charizard X', 'pokemon:Charizard|Mega Charizard X',
    'harrypotter:Hungarian Horntail', 'harrypotter:Norbert (Norberta)', 'toons:Light Fury', 'toons:Dragon (Shrek)', 'pokemon:Dragonite']) { const s = look(id); assert.equal(s.face, 'dragon', id); assert.ok(!s.serpent, id); }
  for (const id of ['anime:Shenron', 'toons:Mushu', 'pokemon:Dratini', 'pokemon:Dragonair', 'games:Zelda|Light Dragon Zelda', 'games:Ganondorf|Demon Dragon Ganondorf']) { const s = look(id); assert.equal(s.face, 'dragon', id); assert.ok(s.serpent, id); }
  for (const id of ['pokemon:Horsea', 'pokemon:Seadra']) assert.equal(look(id).face, 'seahorse', id);
  assert.equal(look('games:Zelda').serpent || 0, 0, 'the form does not change regular Zelda');
});

test('Ancalagon is the biggest dragon in both battle views, but not so big that he hides the fight', async () => {
  const { metres, stature } = await import('../battle-viewer/open/sizes.js'), him = 'lotr:ancalagon-the-black';
  const env = { characterAbilityTags: app.run('characterAbilityTags'), DA_BRAWL_COMBAT: app.run('DA_BRAWL_COMBAT'), DA_TIER_FILTER: app.run('DA_TIER_FILTER') };
  const look = (pool, n) => spec(describe(env, app.run(`getCands('${pool}').find(c => c.n === '${n}')`)));
  assert.ok(look('lotr', 'Ancalagon the Black').vast); assert.ok(!look('lotr', 'Smaug').vast); assert.ok(stature(metres(him), him) < 5);
  for (const id of ['lotr:smaug', 'lotr:glaurung', 'games:alduin', 'anime:shenron', 'harrypotter:hungarian-horntail', 'toons:dragon-shrek']) {
    assert.ok(metres(him) >= 10 * metres(id), id); assert.ok(stature(metres(him), him) > stature(metres(id), id), id); }
});
