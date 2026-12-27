/* Open battle (beta): the 3D field may stage a battle any way it likes, but the knockouts, who dealt
 * them, their order and the winner are the engine's. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const { record, flip } = require('../battle-viewer/record.js');
const avatars = require('../battle-viewer/avatars.js');
const looks = require('../battle-viewer/attack-looks.js');
const { fromReplay } = require('../battle-viewer/open-battle.js');

const app = loadApp();
const env = app.run('({playGame,teamScore,rngFrom,armyCatalog,DA_ARMY_BATTLE,DA_BRAWL_COMBAT,characterAbilityTags,characterImage})');
const armies = env.armyCatalog.map(f => f.id);
const rosters = (seed, pool = 'mashup') => app.run(`randomRosters('brawl',getCands('${pool}'),2,rngFrom(${seed}))`);
const field = import('../battle-viewer/open/sim.js');

// Plays the open field to its end, without drawing.
async function playOut(shown, seed) {
  const { createBattle } = await field;
  const cast = Object.fromEntries(shown.cast.map(c => [c.id, { name: c.n, basic: c.b, moves: c.m }]));
  const S = createBattle({ cast, battles: [shown.battle] }, 0, seed, () => {}, { per: 8 });
  while (!S.over && S.t < 400) S.step(1 / 30);
  return S;
}
async function holds(replay, label) {
  const shown = fromReplay(replay, avatars, looks);
  assert.ok(shown, label + ': can be shown');
  // Everyone the result lists as down falls, once, and nobody else does.
  const down = replay.sides.flatMap((s, side) => s.fighters.filter(f => f.look && !(f.endHp > 0)).map(f => side + '/' + f.id)).sort();
  assert.equal(shown.battle.kos.map(k => k.v).sort().join(), down.join(), label + ': the fallen');
  const S = await playOut(shown, 77);
  assert.ok(S.over, label + ': ends');
  assert.equal(S.winner, replay.winner, label + ': winner');
  assert.equal(S.done.map(d => d[0]).join(), shown.battle.kos.map(k => k.v).join(), label + ': order of the knockouts');
  shown.battle.kos.forEach((k, i) => { if (k.k) assert.equal(S.done[i][1], k.k, label + ': who dealt knockout ' + (i + 1)); });
  assert.ok(S.units.every(u => Number.isFinite(u.x) && Number.isFinite(u.z)), label + ': positions');
  return shown;
}

test('an open battle ends exactly as the engine said, with or without armies, from either bench', async () => {
  for (let s = 1; s <= 12; s++) {
    const a = armies[s % armies.length], b = armies[(s * 7 + 3) % armies.length];
    const replay = record(env, { rosters: rosters(s), armyIds: s % 4 ? [a, b] : null, seed: s * 13 });
    await holds(s % 2 ? replay : flip(replay), 'draft ' + s);
  }
});

test('both teams may field the same people, and NBA players are welcome', async () => {
  const r = rosters(5);
  await holds(record(env, { rosters: [r[0], r[0]], armyIds: [armies[0], armies[0]], seed: 9 }), 'mirror match');
  await holds(record(env, { rosters: rosters(6, 'nba'), armyIds: [armies[1], armies[2]], seed: 9 }), 'NBA');
});

test('surged forms, items and every character pool work too', async () => {
  const items = app.run("DA_ITEMS.CATALOG.map(i=>({id:i.id,enemy:i.target==='enemy'}))");
  let forms = 0, used = 0;
  for (let s = 1; s <= 10; s++) {
    const r = app.run(`randomRosters('brawl',getCands('mashup'),2,rngFrom(${s + 60})).map((r,i)=>cpuVariantRoster('brawl',r,${s}*10+i))`);
    const item = items[(s * 11) % items.length], hero = Object.values(r[item.enemy ? 1 : 0]).find(c => c && c.id).id;
    const banned = app.run(`DA_ITEMS.illegal({id:${JSON.stringify(item.id)}},null,${JSON.stringify(r)})`);
    const replay = record(env, { rosters: r, armyIds: s % 3 ? [armies[s], armies[s + 5]] : null, seed: s, items: banned ? null : [{ id: item.id, hero }, null] });
    const shown = await holds(replay, 'forms and items ' + s);
    forms += shown.cast.filter(c => c.who.includes('|')).length;
    used += replay.events.some(e => e.type === 'item') ? 1 : 0;
    for (const c of shown.cast) if (c.who.includes('|')) assert.equal(c.base, '', 'a form has its own look');
  }
  assert.ok(forms > 5 && used > 3, `covered ${forms} forms and ${used} battles with items`);
});

test('no ratings are handed to the open field', () => {
  const shown = fromReplay(record(env, { rosters: rosters(2), armyIds: [armies[0], armies[1]], seed: 3 }), avatars, looks);
  for (const c of shown.cast) assert.equal(Object.keys(c).sort().join(), 'b,base,id,m,n,s,who');
  assert.doesNotMatch(JSON.stringify(shown), /"(a|maxHp|endHp|dmg|tags|taxonomy|god)":/);
});

test('a replay without a winner is not shown', () => {
  const replay = record(env, { rosters: rosters(2), armyIds: null, seed: 3 });
  assert.equal(fromReplay({ ...replay, winner: null }, avatars, looks), null);
  assert.equal(fromReplay(null, avatars, looks), null);
});

test('every army in the game has figures and a way of fighting on the open field', async () => {
  const { ARMY } = await field;
  const dressed = fs.readFileSync(path.join(__dirname, '../battle-viewer/open/wardrobe.js'), 'utf8');
  for (const id of armies) {
    assert.ok(ARMY[id], id + ' fights');
    assert.match(dressed, new RegExp(`['\\n ]${id}'?:\\[\\{`), id + ' is dressed');
  }
});
