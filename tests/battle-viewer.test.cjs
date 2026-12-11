/* Battle Viewer prototype: the recorder must only listen. These tests hold it to the real engine. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const { record } = require('../battle-viewer/record.js');
const viewer = require('../battle-viewer/viewer.js');

const app = loadApp();
const env = app.run('({playGame,teamScore,rngFrom,armyCatalog,DA_ARMY_BATTLE,DA_BRAWL_COMBAT,characterAbilityTags,characterImage})');
const armies = env.armyCatalog.map(f => f.id);
const rosters = seed => app.run(`randomRosters('brawl',getCands('mashup'),2,rngFrom(${seed}))`);
const cases = [];
for (let s = 1; s <= 24; s++) {
  const a = armies[s % armies.length], b = armies[(s * 7 + 3) % armies.length];
  cases.push({ s, armyIds: s % 4 && a !== b ? [a, b] : null });
}

test('a recorded battle is the same battle playGame plays for that seed', () => {
  for (const { s, armyIds } of cases) {
    const replay = record(env, { rosters: rosters(s), armyIds, seed: s * 13 });
    const plain = app.run(`(()=>{const t=randomRosters('brawl',getCands('mashup'),2,rngFrom(${s})).map(r=>teamScore('brawl',r));
      ${armyIds ? `t[0].armyId='${armyIds[0]}';t[1].armyId='${armyIds[1]}';` : ''}
      const g=playGame('brawl',t[0],t[1],7,rngFrom(${s * 13}));
      return JSON.stringify({winner:g.winner,rounds:g.combat.rounds,line:g.combat.line,
        fighters:g.combat.sides.map(x=>x.fighters.map(f=>[f.id,f.hp,f.maxHp,f.dmg,f.kos])),
        army:g.combat.army?g.combat.army.states.map(x=>[x.casualties,x.independent,x.phase]):null,events:g.combat.events===undefined});})()`);
    const mine = JSON.stringify({ winner: replay.winner, rounds: replay.rounds, line: replay.line,
      fighters: replay.sides.map(x => x.fighters.map(f => [f.id, f.endHp, f.maxHp, f.dmg, f.kos])),
      army: replay.armyEnd ? replay.armyEnd.map(x => [x.casualties, x.independent, x.phase]) : null, events: true });
    assert.equal(mine, plain, 'seed ' + s);
  }
});

test('recording leaves the engine entry points exactly as it found them, even when a battle fails', () => {
  const resolve = env.DA_BRAWL_COMBAT.resolveBrawlCombat, start = env.DA_ARMY_BATTLE.startBattle;
  record(env, { rosters: rosters(3), armyIds: [armies[0], armies[1]], seed: 5 });
  assert.equal(env.DA_BRAWL_COMBAT.resolveBrawlCombat, resolve);
  assert.equal(env.DA_ARMY_BATTLE.startBattle, start);
  assert.throws(() => record(env, { rosters: [{}, {}], seed: 5 }));
  assert.throws(() => record(env, { rosters: rosters(3), armyIds: ['no-such-army', armies[1]], seed: 5 }));
  assert.equal(env.DA_BRAWL_COMBAT.resolveBrawlCombat, resolve);
  assert.equal(env.DA_ARMY_BATTLE.startBattle, start);
});

test('every strike carries the troop counts the army module held after it, and troops are conserved', () => {
  for (const { s, armyIds } of cases.filter(c => c.armyIds)) {
    const replay = record(env, { rosters: rosters(s), armyIds, seed: s * 13 });
    const total = side => Object.values(replay.armyStart[side].units).reduce((a, b) => a + b, 0) + replay.armyStart[side].independent;
    const hits = replay.events.filter(e => e.type === 'hit');
    assert.ok(hits.length && hits.every(e => e.army), 'seed ' + s);
    for (const side of [0, 1]) {
      let before = 0;
      for (const e of hits) {
        const snap = e.army[side];
        assert.equal(Object.values(snap.units).reduce((a, b) => a + b, 0) + snap.independent + snap.casualties, total(side));
        assert.ok(snap.casualties >= before); before = snap.casualties;
      }
      if (!replay.truncated) assert.deepEqual(hits[hits.length - 1].army[side], replay.armyEnd[side]);
    }
  }
});

test('the playback timeline ends where the engine ended', () => {
  for (const { s, armyIds } of cases) {
    const replay = record(env, { rosters: rosters(s), armyIds, seed: s * 13 });
    if (replay.truncated) continue;
    const tl = viewer.build(replay);
    assert.ok(tl.duration > viewer.INTRO && Number.isFinite(tl.duration));
    for (const f of tl.fighters) {
      assert.equal(viewer.hpAt(f, tl.duration), f.endHp, f.name + ' seed ' + s);
      assert.equal(f.koT < Infinity, f.endHp === 0, f.name + ' seed ' + s);
      assert.ok(f.enterT <= tl.tEnd && f.koT > f.enterT);
      for (const e of f.hitsTaken.concat(f.attacks)) assert.ok(e.t >= f.enterT, f.name + ' acts only after entering, seed ' + s);
      // A reserve steps in only once everyone already on its side is down.
      if (f.role !== 'hero') for (const g of tl.fighters) if (g.side === f.side && g !== f && g.enterT < f.enterT) assert.ok(g.koT <= f.enterT + 1, f.name + ' seed ' + s);
      if (f.role !== 'hero') assert.ok(f.enterT >= viewer.INTRO, 'reserves enter during the fight');
    }
    let previous = 0;
    for (const e of tl.events) { assert.ok(e.t >= previous); previous = e.t; }
    if (tl.armies) for (const army of tl.armies) {
      const end = replay.armyEnd[army.side];
      assert.equal(army.unitsAt(tl.duration), army.total - end.casualties);
      const expected = Object.values(end.units).reduce((a, u) => a + Math.ceil(u / army.scale), 0) + Math.ceil(end.independent / army.scale);
      assert.equal(army.dots.filter(d => d.dieT === Infinity).length, expected, 'soldiers left standing, seed ' + s);
    }
  }
});
