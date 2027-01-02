/* Battle Viewer prototype: the recorder must only listen. These tests hold it to the real engine. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const { record } = require('../battle-viewer/record.js');
const viewer = require('../battle-viewer/viewer.js');
const effects = require('../battle-viewer/effects.js');
const avatars = require('../battle-viewer/avatars.js');
const { describe } = require('../battle-viewer/record.js');
const { strictCanvas } = require('./helpers/strict-canvas.cjs');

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
      fighters: replay.sides.map(x => x.fighters.filter(f => !f.waiting).map(f => [f.id, f.endHp, f.maxHp, f.dmg, f.kos])),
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
    for (const side of [0, 1]) {
      // The Reinforcement and the Commander are always on the field, fighting or not.
      const roles = tl.fighters.filter(f => f.side === side).map(f => f.role);
      assert.equal(roles.filter(r => r === 'reinforcement').length, 1, 'seed ' + s);
      assert.equal(roles.filter(r => r === 'commander').length, 1, 'seed ' + s);
    }
    for (const f of tl.fighters) {
      if (f.role !== 'troops') assert.equal(f.showT, 0, f.name + ' is on the field from the start');
      if (f.waiting) {
        // A reserve that never had to fight stands behind the five and takes no part.
        assert.equal(f.enterT, Infinity); assert.equal(f.attacks.length + f.hitsTaken.length, 0);
        assert.ok(f.role === 'reinforcement' || f.role === 'commander');
        assert.ok(f.side ? f.home.x > tl.fighters.find(g => g.side === f.side && g.slot === 'd2').home.x : f.home.x < tl.fighters.find(g => g.side === f.side && g.slot === 'd2').home.x);
        continue;
      }
      assert.equal(viewer.hpAt(f, tl.duration), f.endHp, f.name + ' seed ' + s);
      assert.equal(f.koT < Infinity, f.endHp === 0, f.name + ' seed ' + s);
      assert.ok(f.enterT <= tl.tEnd && f.koT > f.enterT);
      for (const e of f.hitsTaken.concat(f.attacks)) assert.ok(e.t >= f.enterT, f.name + ' acts only after entering, seed ' + s);
      const mates = tl.fighters.filter(g => g.side === f.side && g !== f && !g.waiting && g.enterT < f.enterT);
      // The Reinforcement steps in as soon as one hero on its side is down, from that hero's slot.
      if (f.role === 'reinforcement') {
        assert.ok(mates.some(g => g.koT <= f.enterT + 1), f.name + ' seed ' + s);
        assert.ok(!mates.some(g => g.koT < f.enterT - 8), f.name + ' enters right after the first fall, seed ' + s);
        assert.ok(['tk1', 'tk2', 'd1', 'd2', 'd3'].includes(f.slot) && f.rear, f.name + ' seed ' + s);
      }
      // The Commander and leaderless troops stand only once everyone in front of them is down.
      if (f.role === 'commander' || f.role === 'troops') for (const g of mates) assert.ok(g.koT <= f.enterT + 1, f.name + ' seed ' + s);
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

test('special moves get an animation that fits what the engine says they are', () => {
  const look = (move, domain, by = {}) => effects.styleOf({ type: 'hit', sig: true, move, domain, seed: 1, by: { id: 'x', role: 'hero', ...by } }).style;
  const expected = [
    ['God of Thunder lightning strike', 'energy', 'lightning'], ['Force lightning', 'energy', 'lightning'], ['Heat vision', 'energy', 'eyebeam'],
    ['Omega Beams', 'cosmic', 'eyebeam'], ['Repulsor blast', 'energy', 'beam'], ['Lightsaber combat', 'energy', 'saber'], ['Flamethrower', 'elemental', 'flame'],
    ['Ice Beam', 'elemental', 'ice'], ['Hydro Pump', 'elemental', 'water'], ['Earthquake', 'elemental', 'quake'], ['Canary Cry sonic blast', 'energy', 'sonic'],
    ['Stunning Spells', 'magic', 'spell'], ['Wand casting', 'magic', 'spell'], ['Mystic arts', 'magic', 'rune'], ['Telekinesis', 'psychic', 'grip'],
    ['Hypnosis', 'control', 'mind'], ['Controls ants', 'control', 'swarm'], ['Infinity Stone annihilation', 'cosmic', 'cosmic'],
    ['Fifth-dimensional revision', 'reality', 'reality'], ['Feral claw slashing', 'melee', 'claw'], ['Spin Dash', 'melee', 'spin'],
    ['Fear toxin gas dispersal', 'control', 'toxin'], ['RYNO missile barrage', 'tech', 'missile'], ['Vine Whip', 'elemental', 'whip'],
  ];
  for (const [move, domain, style] of expected) assert.equal(look(move, domain), style, move);
  // A physical move never turns into a projectile because of a word in its name.
  assert.equal(effects.LUNGE.has(look('Gamma-powered strikes and shockwaves', 'melee')), true);
  assert.equal(look('Fire punch', 'physical'), 'smash');
  // Standard attacks vary with the attacker, and troops always fire a volley.
  const plain = by => effects.styleOf({ type: 'hit', sig: false, move: 'Standard attack', domain: 'physical', seed: 4, by }).style;
  assert.equal(plain({ role: 'hero', giant: true }), 'stomp');
  assert.equal(plain({ role: 'hero', flyer: true }), 'swoop');
  assert.equal(plain({ role: 'troops' }), 'volley');
  assert.ok(new Set([1, 2, 3, 4, 5, 6, 7, 8].map(seed => effects.styleOf({ type: 'hit', sig: false, seed, by: { role: 'hero' } }).style)).size > 1);
});

test('every attack in a recorded battle resolves to a known animation', () => {
  const known = new Set(Object.keys(effects.COLOR));
  const seen = new Set();
  for (const { s, armyIds } of cases) {
    const tl = viewer.build(record(env, { rosters: rosters(s), armyIds, seed: s * 13 }));
    for (const e of tl.events) if (e.A && e.T) { assert.ok(known.has(e.style) && e.color && e.impact, e.move + ' -> ' + e.style); seen.add(e.style); }
  }
  assert.ok(seen.size >= 10, 'a spread of animations appears across ordinary battles: ' + [...seen].join(','));
});

test('every roster character gets a drawable stand-in figure, and famous ones look the part', () => {
  const game = app.run('({characterAbilityTags,kitFor,jerseyNum})');
  const all = app.run(`[...new Map(BUILTIN.filter(k=>k!=='mashup').flatMap(getCands).map(c=>[c.id,c])).values()]`);
  assert.ok(all.length > 1000);
  // A canvas stand-in that accepts any call, so draw() runs end to end in Node.
  const ctx = new Proxy({}, { get: (t, k) => k in t ? t[k] : (() => ({ addColorStop() {} })), set: (t, k, v) => { t[k] = v; return true; } });
  const hexish = v => typeof v === 'string' && /^(#[0-9a-f]{6}|rgb\()/i.test(v);
  for (const c of all) {
    const s = avatars.spec(describe(game, c));
    assert.ok(['human', 'creature', 'robot'].includes(s.species), c.id);
    assert.ok(hexish(s.skin) && hexish(s.outfit), c.id + ' colours');
    assert.ok(s.bulk > .5 && s.bulk < 2 && s.height > .5 && s.height < 1.5, c.id + ' proportions');
    avatars.draw(ctx, s, 0, 0, 100); avatars.draw(ctx, s, 0, 0, 40, { bust: true });
    for (const name of ['guard', 'sidekick', 'tuck']) avatars.draw(ctx, s, 0, 0, 100, { pose: { ...require('../battle-viewer/moves.js').POSES[name], rot: .3, turn: .25 } });
  }
  const look = id => avatars.spec(describe(game, all.find(c => c.id === id)));
  const hulk = look('mcu:hulk'), yoda = look('starwars:yoda'), jordan = look('nba:michael-jordan');
  assert.equal(hulk.skin, '#5fae3e'); assert.ok(hulk.bulk > 1.4); assert.equal(hulk.face, 'angry');
  assert.ok(yoda.height < .8); assert.equal(yoda.prop, 'saber');
  assert.ok(jordan.number !== '' && jordan.prop === 'ball');
  const forms = app.run('CAMPAIGN_VARIANTS'), formed = who => { const [base, form] = who.split('|'); return (forms[base] || []).some(f => f.name === form); };
  // By id, or by name where two characters share one id (the Nidorans).
  const named = new Set(app.run(`BUILTIN.filter(k=>k!=='mashup').flatMap(getCands).map(c=>c.pool+':'+c.n)`));
  for (const id of Object.keys(avatars.LOOKS)) assert.ok(id.includes('|') ? formed(id) : all.some(c => c.id === id) || named.has(id), id + ' is a hand-written look for a character that is not on the roster');
  // A form can look unlike its base (Full Power Jiren: bigger, bare-chested, in a red aura); its base keeps its own look.
  const jiren = all.find(c => c.id === 'anime:jiren'), full = avatars.spec(describe(game, { ...jiren, n: 'Full Power Jiren', variantBase: 'Jiren' })), calm = look('anime:jiren');
  assert.equal(full.aura, 'fury'); assert.equal(full.bare, 1); assert.ok(full.bulk > calm.bulk && full.height > calm.height);
  assert.ok(!calm.aura && !calm.bare);
  // Hand-written figures: helmets for the helmeted, a metal face plate where the character wears one, the right colours.
  const doom = look('mcu:doctor-doom'), mando = look('starwars:the-mandalorian'), raph = look('toons:raphael');
  assert.equal(doom.headgear, 'hood'); assert.equal(doom.face, 'metalmask'); assert.equal(doom.outfit, '#2f6b3a');
  assert.equal(mando.headgear, 'helmet'); assert.equal(mando.visorShape, 'T');
  assert.equal(raph.face, 'domino'); assert.equal(raph.mask, '#c9282d'); assert.equal(raph.shell, 1);
  // Jafar (owner note 2026-12-23): tall jewelled turban, cobra staff and a curled chin beard, not a beret and a face mask.
  const jafar = look('toons:jafar');
  assert.equal(jafar.headgear, 'vizier'); assert.equal(jafar.prop, 'cobra'); assert.equal(jafar.face, 'schemer');
  assert.ok(jafar.drape && jafar.shoulders && jafar.lapels && jafar.robe);
  const pair = look('games:ice-climbers'), mate = avatars.mateOf(pair);
  assert.match(pair.twin, /^#[0-9a-f]{6}$/i, 'the partner has a real colour, which the 3D figure needs');
  assert.deepEqual([mate.outfit, mate.helm, mate.sleeves, mate.twin], [pair.twin, pair.twin, pair.twin, null], 'a pair is two people, not four');
  assert.ok(Object.keys(avatars.LOOKS).length > 800);
  // Chest marks are plain shapes of our own drawing (a simple spider at most), never a copied logo.
  for (const c of all) assert.ok([null, undefined, 'circle', 'diamond', 'stripe', 'spider'].includes(avatars.spec(describe(game, c)).emblem), c.id);
  // The same character always gets the same figure.
  assert.deepEqual(look('dc:aquaman'), look('dc:aquaman'));
});

test('blows are staged from the engine events: holds, ground marks and thrown knockouts, inside the field', () => {
  let knockouts = 0, marks = 0;
  for (const { s, armyIds } of cases) {
    const tl = viewer.build(record(env, { rosters: rosters(s), armyIds, seed: s * 13 }));
    const landed = new Set(tl.events.filter(e => e.type === 'hit').map(e => e.ti));
    let last = 0;
    for (const [at, seconds] of tl.holds) {
      // The picture stops when a blow lands, and once as a finisher's title comes up.
      const opening = tl.duels.some(D => D.fin && D.fin.freeze === at);
      assert.ok(at >= last && (opening || landed.has(tl.events.find(e => Math.abs(e.ti + .02 - at) < 1e-9).ti))); assert.ok(seconds > 0 && seconds < (opening ? .5 : .2)); last = at;
    }
    for (const m of tl.marks) { assert.ok(['scorch', 'ice', 'crack', 'shells'].includes(m.kind) && Number.isFinite(m.x + m.y + m.t)); marks++; }
    for (const f of tl.fighters) {
      if (f.koT === Infinity) { assert.equal(f.throwBy, undefined); continue; }
      if (!f.throwBy) continue;
      knockouts++;
      assert.ok(Number.isFinite(f.throwBy.x + f.throwBy.y));
    }
  }
  assert.ok(knockouts > 20 && marks > 20);
});

test('close-up fights are staging only: one blow at a time lands, and it is the one the engine reported', () => {
  const moves = require('../battle-viewer/moves.js');
  let fights = 0; const ways = new Set();
  for (const { s, armyIds } of cases) {
    const tl = viewer.build(record(env, { rosters: rosters(s), armyIds, seed: s * 13 }));
    const kos = tl.events.filter(e => e.ko && e.A && e.T);
    for (const e of kos) { assert.ok(tl.duels.some(D => D.e === e), 'seed ' + s + ': every knockout gets a close-up, whatever caused it'); ways.add(e.shot ? 'as it is' : e.lunge ? 'exchange' : 'shot'); }
    assert.ok(tl.duels.length <= Math.max(7, kos.length));
    tl.duels.forEach((D, i) => {
      fights++;
      assert.ok(D.e.type !== 'miss' && D.e.ti === D.ti && D.t0 < D.ti && D.ti < D.end, 'the exchange ends on the reported blow');
      assert.ok(D.att === D.e.A && D.def === D.e.T && (D.solo || D.att.side !== D.def.side || D.e.friendlyFire));
      if (i) assert.ok(D.t0 >= tl.duels[i - 1].end, 'one exchange at a time');
      // Nothing else is thrown while the camera is close in, and no health changes before the deciding blow.
      for (const e of tl.events) if (e.A && e !== D.e) assert.ok(e.t + e.d <= D.t0 || e.t >= D.end, 'seed ' + s + ' event ' + e.i);
      for (const f of tl.fighters) assert.ok(!f.hp.some(h => h[0] > D.t0 && h[0] < D.ti), f.name);
      for (const q of D.contacts) assert.ok(q.t > D.t0 && q.t < D.ti);
      if (D.solo) return;
      for (const track of [D.A, D.B]) for (let j = 0; j < track.length; j++) {
        assert.ok(!j || track[j].t > track[j - 1].t);
        for (const limb of ['af', 'ab', 'lf', 'lb']) assert.ok(track[j].p[limb].every(Number.isFinite));
      }
      // Both walk back to where they stood: no jump when the exchange is over.
      const a = viewer.posAt(tl, D.att, D.end - .001), b = viewer.posAt(tl, D.att, D.end + .001);
      assert.ok(Math.hypot(a.x - b.x, a.y - b.y) < 3, 'seed ' + s);
      if (D.e.ko) { const p = viewer.posAt(tl, D.def, D.ti - .001), q = viewer.posAt(tl, D.def, D.ti + .001); assert.ok(Math.hypot(p.x - q.x, p.y - q.y) < 6, 'a knocked-out fighter falls from where the exchange was'); }
    });
  }
  assert.ok(fights > 10 && ways.has('exchange') && ways.has('shot'), [...ways].join());
  for (const m of Object.values(moves.MOVES)) for (const name of [m.wind, m.hit, ...m.defence]) assert.ok(moves.POSES[name], name);
});

test('every blow has a sound, on time, and every sound can be made', () => {
  const sounds = require('../battle-viewer/sounds.js');
  assert.equal(sounds.create(undefined), null);
  assert.equal(sounds.create({}), null, 'a browser without Web Audio stays silent');
  const kinds = new Set();
  for (const { s, armyIds } of cases) {
    const tl = viewer.build(record(env, { rosters: rosters(s), armyIds, seed: s * 13 }));
    let last = 0;
    for (const q of tl.cues) {
      assert.ok(q.t >= last && q.t <= tl.duration); last = q.t; kinds.add(q.kind);
      const layers = sounds.recipe(q);
      assert.ok(layers.length && layers.every(l => l.from > 0 && l.to > 0 && l.dur > 0 && l.gain > 0 && l.attack < l.dur), q.kind + ' ' + q.style);
    }
    for (const e of tl.events) if (e.A && e.T) assert.ok(tl.cues.some(q => q.t === e.ti && q.seed === e.i), 'no sound for event ' + e.i);
  }
  assert.deepEqual([...kinds].sort(), ['block', 'cast', 'fall', 'hit', 'ko', 'miss']);
});

test('words inside other words do not pick the animation', () => {
  const look = move => effects.styleOf({ type: 'hit', sig: true, move, domain: 'tech', seed: 1, by: { id: 'x', role: 'hero' } }).style;
  assert.equal(look('Sword slash'), 'blade'); assert.equal(look('Whip lash'), 'whip');
  assert.equal(look('Rocket barrage'), 'missile'); assert.equal(look('Rock throw'), 'quake');
});

test('army styles reach the replay: each side names its style, and staged tactics are ones the engine reported', () => {
  const flipRep = require('../battle-viewer/record.js').flip;
  let staged = 0;
  for (const [a, b, fieldName] of [['spartans-300-film', 'zergling-brood', 'Thermopylae'], ['imperial-stormtroopers', 'rebel-troopers', 'Hoth'], ['dora-milaje', 'rohirrim', 'Wakanda'], ['imperial-stormtroopers', 'raynors-raiders', 'Thermopylae']]) {
    const replay = record(env, { rosters: rosters(4), armyIds: [a, b], fieldName, seed: 77 });
    replay.sides.forEach((side, i) => {
      assert.ok(side.army.style && side.army.style.name && side.army.style.summary, 'style missing for ' + side.army.id);
      assert.equal(side.army.style.id, env.DA_ARMY_BATTLE.doctrineOf(side.army.id).id);
    });
    if (a === 'imperial-stormtroopers' && fieldName === 'Hoth') assert.equal(replay.sides[0].army.walker, 'AT-AT walker');
    if (a === 'spartans-300-film') assert.equal(replay.sides[0].army.walker, null);
    const withTactic = replay.events.filter(e => e.tactic);
    assert.ok(withTactic.every(e => e.type === 'hit' && e.tactic.side === e.side));
    const tl = viewer.build(replay);
    assert.ok(tl.tactics.length <= withTactic.length);
    for (const f of tl.tactics) {
      assert.ok(f.kinds.length && f.label && Number.isFinite(f.from.cx) && Number.isFinite(f.to.cx), JSON.stringify(f.kinds));
      if (f.kinds.includes('walker')) assert.ok(replay.sides[f.side].army.walker || replay.sides[f.side].army.support);
      if (f.kinds.includes('shielded')) assert.ok(replay.sides[1 - f.side].army.support);
      if (f.kinds.includes('flank')) assert.equal(replay.sides[f.side].army.style.id, 'guerrilla');
      if (f.kinds.includes('warded') || f.kinds.includes('guarded') || f.kinds.includes('riposte')) assert.ok(['phalanx', 'bodyguard'].includes(replay.sides[1 - f.side].army.style.id));
    }
    staged += tl.tactics.length;
    // Seen from the other bench, a tactic still belongs to the army that used it.
    const other = flipRep(replay), back = other.events.filter(e => e.tactic);
    assert.ok(back.every(e => e.tactic.side === e.side));
    assert.equal(other.sides[1].army.style.id, replay.sides[0].army.style.id);
    // Every soldier has a finite place to stand in its formation at any moment.
    for (const army of tl.armies) for (const d of army.dots) for (const seg of d.segs) assert.ok(Number.isFinite(seg.x) && Number.isFinite(seg.y));
  }
  assert.ok(staged > 20, 'tactics staged: ' + staged);
});

test('support pieces: each has its own drawing, moves without jumps, and strikes only when the engine says so', () => {
  const art = require('../battle-viewer/support-art.js'), supplied = env.DA_ARMY_BATTLE.SUPPORT, seen = new Set();
  const named = Object.values(supplied).flat().map(s => s.name);
  assert.ok(named.length >= 15);
  for (const name of named) assert.ok(art.PIECES[name], name + ' has no drawing of its own in support-art.js');
  const fields = ['Hoth', 'Colosseum', 'Atlantis', 'Open sky', 'Wakanda'];
  Object.keys(supplied).forEach((id, i) => fields.forEach((field, j) => {
    const foe = armies[(i * 5 + j) % armies.length], pair = foe === id ? armies[(i * 5 + j + 1) % armies.length] : foe;
    const replay = record(env, { rosters: rosters(i + 1), armyIds: j % 2 ? [pair, id] : [id, pair], seed: i * 31 + j, fieldName: field });
    const tl = viewer.build(replay), { ctx, state } = strictCanvas();
    const struck = tl.tactics.filter(f => f.kinds.includes('walker') && replay.sides[f.side].army.support);
    assert.deepEqual(tl.strikes.map(k => k.f).sort((a, b) => a.t - b.t), struck.slice().sort((a, b) => a.t - b.t), id + ' on ' + field);
    for (const side of [0, 1]) {
      const units = tl.supports[side]; assert.equal(units.length > 0, !!replay.sides[side].army.support);
      for (const u of units) {
        seen.add(u.piece.art); let last = null;
        for (let t = 0; t <= tl.tEnd; t += .05) {
          const s = art.state(u, t, units.field, units.shift);
          assert.ok([s.x, s.y, s.alt].every(Number.isFinite), u.piece.art + ' at ' + t);
          if (last && s.show && last.show) assert.ok(Math.hypot(s.x - last.x, s.y - last.y) < 90, `${u.piece.art} jumps at ${t.toFixed(2)}: ${id} on ${field}, ${Math.round(last.x)},${Math.round(last.y)} to ${Math.round(s.x)},${Math.round(s.y)} ${JSON.stringify(u.runs.filter(r => Math.abs(r.ti - t) < 4))}`);
          last = s;
          art.draw(ctx, u, { ...s, dug: 1 }, t, { main: '#2f80ed', dark: '#123', light: '#9cf' }); assert.equal(state.depth, 0);
        }
      }
    }
    // Thrown soldiers are ones the engine counted out in a support exchange.
    for (const side of [0, 1]) for (const d of tl.armies[side].dots) if (d.flung) assert.ok(tl.strikes.some(k => k.side !== side && k.t === d.dieT));
  }));
  assert.ok(seen.size >= 13, 'pieces seen: ' + [...seen]);
});

test('Version 3 items reach the battle: each item floats by its holder, every effect has an animation cue, and mushrooms change size', () => {
  const art = require('../battle-viewer/item-art.js');
  const catalog = app.run('DA_ITEMS.CATALOG.map(i=>({id:i.id,enemy:i.target===\'enemy\'}))');
  // every item has its own drawing: no two share both a shape and a colour
  const looks = new Set();
  for (const item of catalog) {
    const look = art.LOOK[item.id];
    assert.ok(look && art.SHAPE[look[0]] && art.FRAME[look[0]], item.id + ' has a drawing');
    assert.ok(!looks.has(look.join()), item.id + ' looks like no other item'); looks.add(look.join());
    assert.match(art.svg(item.id), /^<svg xmlns/);
  }
  const seen = new Set();
  let grew = 0, shrank = 0;
  catalog.forEach((item, n) => {
    // Skip seeds where a drafted hero already carries the item (e.g. Frodo with the One Ring): roster adds reshuffle the seeds.
    const other = catalog[(n + 11) % catalog.length];
    let seed = n + 40, r = rosters(seed);
    const taken = rr => [item, other].some(it => app.run(`DA_ITEMS.illegal({id:${JSON.stringify(it.id)}},null,${JSON.stringify(rr)})`));
    while (taken(r)) r = rosters(seed += 1000);
    const hero = (side, it) => Object.values(r[it.enemy ? 1 - side : side]).find(c => c && c.id).id;
    const replay = record(env, { rosters: r, seed: n * 7 + 1, items: [{ id: item.id, hero: hero(0, item) }, { id: other.id, hero: hero(1, other) }] });
    const tl = viewer.build(replay);
    const mine = tl.events.filter(e => e.type === 'item' && e.item === item.id);
    const equip = mine.find(e => e.effect === 'equip');
    assert.ok(equip && equip.X, item.id + ' is shown being equipped');
    const holder = equip.X, slot = item.enemy ? holder.curse : holder.item;
    assert.equal(slot && slot.id, item.id, item.id + ' floats by ' + holder.name);
    assert.equal(holder.side, item.enemy ? 1 : 0);
    assert.deepEqual(slot.look, art.LOOK[item.id]);
    assert.equal(slot.uses.length, mine.length - 1, 'the floating item pulses on every use ' + item.id + ' ' + JSON.stringify(mine.map(e => [e.effect, e.X && e.X.name, e.side, e.onEnemy])) + ' holder ' + holder.name);
    for (const e of mine) {
      seen.add(e.twist || e.effect);
      if (e.first) assert.ok(viewer.describe(tl, e), item.id + ' ' + e.effect + ' is captioned the first time');
      if (['strike', 'stun', 'sunder', 'lifesteal'].includes(e.effect)) assert.ok(e.Y && e.Y.side !== e.X.side, item.id + ' ' + e.effect + ' is aimed at an opponent');
    }
    // the first time an effect shows it gets its own beat; repeats ride on the blow they belong to
    const firsts = new Set();
    for (const e of mine) { const k = e.say || e.twist || e.effect; assert.equal(!!e.first, !firsts.has(k)); firsts.add(k); }
    if (mine.some(e => e.effect === 'vigor')) { assert.ok(holder.scales.at(-1)[1] > 1.1); grew++; }
    if (mine.some(e => e.effect === 'sap')) { assert.ok(holder.scales.at(-1)[1] < .9); shrank++; }
    assert.ok(tl.duration < 140, 'items do not stretch the battle');
  });
  assert.ok(grew >= 2 && shrank >= 1, 'Super Mushroom and the serum grow their holder, the Poison Mushroom shrinks its target');
  for (const kind of ['equip', 'strike', 'ward', 'armor', 'evade', 'drain', 'vigor', 'sap']) assert.ok(seen.has(kind), kind + ' was animated in these fights');
});

const roster = app.run(`[...new Map(BUILTIN.filter(k=>k!=='mashup').flatMap(getCands).map(c=>[c.id,c])).values()]`);
const looksEnv = app.run('({characterAbilityTags,kitFor,jerseyNum})');

test('every figure on the roster draws in a real browser context, glow included', () => {
  const { ctx, state } = strictCanvas();
  for (const c of roster) {
    const s = avatars.spec(describe(looksEnv, c));
    assert.ok(!s.aura || avatars.AURA[s.aura], c.id + ' has an unknown glow: ' + s.aura);
    avatars.draw(ctx, s, 0, 0, 100); avatars.draw(ctx, s, 0, 0, 40, { bust: true });
    for (const name of ['guard', 'sidekick', 'tuck']) avatars.draw(ctx, s, 0, 0, 100, { pose: { ...require('../battle-viewer/moves.js').POSES[name], rot: .3, turn: .25 } });
    assert.equal(state.depth, 0, c.id);
  }
  for (const id of Object.keys(avatars.LOOKS)) { const glow = /(?:^| )aura=(\S+)/.exec(avatars.LOOKS[id]) || [0, avatars.LOOKS[id].aura]; assert.ok(!glow[1] || avatars.AURA[glow[1]], id + ' has an unknown glow: ' + glow[1]); }
});

test('battles draw from start to end with nothing missing', () => {
  for (const { s, armyIds } of cases) {
    const { canvas, state } = strictCanvas();
    const player = viewer.create(canvas, record(env, { rosters: rosters(s), armyIds, seed: s * 13 }));
    for (let t = 0; t <= player.duration; t += .11) { player.seek(t); assert.equal(state.depth, 0); }
    assert.deepEqual(player.problems, [], 'seed ' + s);
  }
});

test('one broken drawing does not stop the battle', () => {
  const { canvas, ctx, state } = strictCanvas();
  const player = viewer.create(canvas, record(env, { rosters: rosters(3), armyIds: null, seed: 5 }));
  const drawn = [], warn = console.warn; ctx.fillText = s => drawn.push(s); console.warn = () => {};
  // Two moments with the whole field in view: a close-up shows only the two who are in it.
  const quiet = []; for (let t = viewer.INTRO + 1; quiet.length < 2; t += .5) if (!player.timeline.duels.some(D => t > D.t0 - .6 && t < D.end + .6)) quiet.push(t);
  // Somebody who is not attacking at the moments looked at: an attack is drawn from its attacker's figure, and would be reported too.
  const busy = f => player.timeline.events.some(e => (e.A === f || e.T === f) && quiet.some(t => t >= e.t - .5 && t <= e.t + e.d + 1.5));
  const broken = player.timeline.fighters.find(f => !busy(f)), rest = player.timeline.fighters.filter(f => f !== broken); let left = 0;
  // Fails after opening several layers, the way a bad colour did.
  Object.defineProperty(broken, 'figure', { get() { ctx.save(); ctx.save(); left++; throw new SyntaxError('bad colour'); } });
  try { for (const t of quiet) player.seek(t); } finally { console.warn = warn; }
  assert.ok(left >= 2); assert.equal(state.depth, 0, 'the canvas is put back as it was');
  assert.equal(player.problems.length, 1, 'reported once');
  for (const f of rest.filter(f => f.role !== 'troops')) assert.ok(drawn.includes(f.name), f.name + ' is still drawn');
  assert.ok(drawn.some(s => /^ROUND/.test(s)), 'and so is the scoreboard');
});
