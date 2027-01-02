/* Battle Viewer: signature finishers (battle-viewer/finishers.js and finisher-acts.js) stay true to the roster,
   draw without a hitch, and only ever stage the knockout the engine reported. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const { strictCanvas } = require('./helpers/strict-canvas.cjs');
const { describe } = require('../battle-viewer/record.js');
const finishers = require('../battle-viewer/finishers.js');
const acts = require('../battle-viewer/finisher-acts.js');
const viewer = require('../battle-viewer/viewer.js');

const app = loadApp();
const env = app.run('({characterAbilityTags,DA_BRAWL_COMBAT,DA_TIER_FILTER})');
const everyone = app.run(`(()=>{const m={};for(const pool of [...new Set(getCands('mashup').map(c=>c.pool)),'nba'])for(const c of getCands(pool)){const k=c.pool+':'+c.n;m[k]=c;
  for(const f of CAMPAIGN_VARIANTS[k]||[])m[k+'|'+f.name]={...c,n:f.name,variantBase:c.n,variantAbilities:DA_VARIANT_ABILITY_API.variantAbilityProfile(c,f)};}return m;})()`);
const names = new Set(Object.values(everyone).map(c => c.n));
const rowsOf = who => finishers.ROWS.filter(r => r.who === who);

const fighter = (who, id, slot) => { const c = everyone[who]; assert.ok(c, who); return { id, name: c.n, role: 'hero', slot, maxHp: 100, endHp: 0, kos: 0, dmg: 0, powerMove: '', pool: c.pool, size: c.a[3], tags: env.characterAbilityTags(c) || [], image: '', look: describe(env, c) }; };
// One knockout, by the fighter on the left (side 0) or on the right (side 1).
function battle(attacker, target, { side = 0, more = {} } = {}) {
  const teams = [{ name: 'A', commander: '', army: null, fighters: [fighter(attacker, 'a', 'd1')] }, { name: 'B', commander: '', army: null, fighters: [fighter(target, 't', 'd2')] }];
  return { version: 1, field: null, winner: side, rounds: 1, line: '', armyStart: null, armyEnd: null, sides: side ? teams.reverse() : teams,
    events: [{ round: 1, type: 'hit', side, attacker: 'a', target: 't', move: 'Standard attack', domain: 'physical', incoming: 150, absorbed: 100, hp: 0, ko: true, ...more }] };
}
const pick = (who, foe = 'mcu:Captain America', turn = 0) => { const f = fighter(foe, 't', 'd2'); return finishers.pick(who, { who: foe, n: f.name, god: f.look.god }, turn); };

test('every finisher belongs to a real character, and uses an animation, options and opponents that exist', () => {
  const seen = new Set();
  assert.ok(finishers.ROWS.length >= 480);
  for (const r of finishers.ROWS) {
    const act = acts.ACTS[r.act], key = [r.who, r.foes, r.title, r.act].join('|');
    assert.ok(everyone[r.who], r.who + ' is not on the roster'); assert.ok(act, r.who + ': ' + r.act); assert.ok(r.title && r.title.length <= 34, r.who + ' needs a short title');
    assert.ok(!seen.has(key), key + ' is there twice'); seen.add(key);
    for (const foe of r.foes || []) assert.ok(foe === 'god' || names.has(foe), r.who + ': nobody is called ' + foe);
    const text = [act.draw, act.dur, act.ko, act.hits].map(String).join();
    for (const o of Object.keys(r.opts)) assert.ok(acts.COMMON.includes(o) || new RegExp('\\bp\\.' + o + '\\b').test(text), `${r.who}: ${r.act} does not know "${o}"`);
    assert.ok(!r.opts.drift || acts.DRIFT[r.opts.drift], r.who + ': nothing drifts like ' + r.opts.drift); assert.ok(!r.opts.end || acts.POSES[r.opts.end], r.who + ': no pose ' + r.opts.end); assert.ok(!r.opts.pace || r.opts.pace >= .7 && r.opts.pace <= 1.5, r.who + ': pace');
    for (const o of ['pose', 'wind']) assert.ok(!r.opts[o] || acts.POSES[r.opts[o]], r.who + ': no pose ' + r.opts[o]);
    if (['swarm', 'clonk', 'disarm', 'hurl', 'critter', 'patronus', 'horn'].includes(r.act) && r.opts.kind) assert.ok(text.includes("'" + r.opts.kind + "'"), `${r.who}: ${r.act} cannot draw ${r.opts.kind}`);
    assert.ok(!r.opts.obj || acts.OBJ[r.opts.obj] || acts.DROP[r.opts.obj], r.who + ': ' + r.opts.obj); assert.ok(!r.opts.ride || acts.RIDE[r.opts.ride], r.who + ': ' + r.opts.ride);
  }
});

test('every finisher draws from start to end, from either side, with nothing missing', () => {
  finishers.ROWS.forEach((r, i) => {
    const { canvas, state } = strictCanvas(), original = finishers.pick, warn = console.warn;
    const foe = r.foes ? Object.keys(everyone).find(k => r.foes.includes(everyone[k].n)) || 'mcu:Galactus' : i % 5 ? 'mcu:Captain America' : 'mcu:Hulk';
    finishers.pick = () => r; console.warn = () => {};
    try {
      const player = viewer.create(canvas, battle(r.who, foe, { side: i % 2 })), D = player.timeline.duels[0];
      assert.equal(D.fin && D.fin.act, r.act, r.who);
      for (let k = 0, t = D.t0 + (i % 7) * .02; t <= D.end + .1; t += .17, k++) { player.seek(t); assert.equal(state.depth, 0, r.who); }
      assert.deepEqual(player.problems, [], r.who + ' ' + r.act + (r.foes ? ' > ' + foe : ''));
    } finally { finishers.pick = original; console.warn = warn; }
  });
});

test('a finisher stages the reported knockout and nothing else', () => {
  for (const side of [0, 1]) for (const who of ['starwars:Darth Vader', 'dc:Batman', 'dc:Superman', 'games:Master Chief', 'mcu:Loki|God of Stories Loki']) {
    const tl = viewer.build(battle(who, 'mcu:Hulk', { side })), D = tl.duels[0], e = D.e, victim = tl.fighters.find(f => f.name === 'Hulk');
    assert.ok(D.fin && D.t0 < D.ti && D.ti < D.end && e.ti === D.ti, who);
    assert.equal(victim.koT, e.ti, who + ': falls when the engine says so'); assert.ok(!victim.hp.some(h => h[0] < e.ti && h[1] < 1), who + ': no health is lost before it');
    assert.ok(tl.fighters.every(f => f === victim || f.koT === Infinity), who); assert.equal(tl.cues.filter(q => q.kind === 'ko').length, 1, who + ' is heard once');
  }
  const same = () => JSON.stringify(viewer.build(battle('games:Sonic the Hedgehog', 'mcu:Hulk')).duels[0].fin); assert.equal(same(), same(), 'a replay shows the same one again');
  assert.ok(!viewer.build(battle('starwars:Darth Vader', 'mcu:Hulk', { more: { ko: false, hp: 40, absorbed: 60, incoming: 60 } })).duels.some(D => D.fin), 'only a knockout earns one');
  assert.ok(!viewer.build(battle('starwars:Darth Vader', 'mcu:Hulk', { more: { friendlyFire: true } })).duels.some(D => D.fin), 'never on an ally');
});

test('the finishers the owner designed are the ones that play', () => {
  const own = { 'starwars:Darth Vader': 'choke', 'starwars:Obi-Wan Kenobi': 'highground', 'starwars:Luke Skywalker': 'mercy', 'mcu:Doctor Strange': 'portal', 'mcu:Captain America': 'allday', 'mcu:Thanos|Infinity Gauntlet Thanos': 'dust',
    'dc:Batman': 'smokebomb', 'dc:Superman': 'orbit', 'games:Pikachu': 'zap', 'games:Link': 'linkbomb', 'games:Master Chief': 'bxr', 'games:Ryu': 'beam', 'mcu:Iron Man': 'airstrike', 'actionmovies:Neo': 'leanback', 'mcu:Spider-Man': 'webswing',
    'mcu:Wolverine': 'claws', 'mcu:Black Panther': 'claws', 'mcu:Thor': 'mjolnir', 'lotr:Gandalf': 'pit', 'starwars:Darth Maul': 'sabermill', 'mcu:Deadpool': 'fourthwall', 'lotr:Gollum (Sméagol)': 'leaper', 'games:Sonic the Hedgehog': 'spindash',
    'actionmovies:Achilles': 'champion', 'actionmovies:Jason Bourne': 'flurry', 'actionmovies:White Witch (Jadis)': 'icestatue', 'toons:Elsa': 'icecage' };
  for (const [who, act] of Object.entries(own)) assert.equal(pick(who, who === 'mcu:Captain America' ? 'mcu:Hulk' : undefined).act, act, who);
  // Bargaining is for those who cannot be beaten: Dormammu, every Celestial, anybody in the God tier.
  for (const foe of ['mcu:Galactus', ...Object.keys(everyone).filter(k => finishers.CELESTIALS.includes(everyone[k].n))]) assert.equal(pick('mcu:Doctor Strange', foe).act, 'timeloop', foe);
  assert.equal(finishers.pick('mcu:Doctor Strange', { who: 'mcu:Dormammu', n: 'Dormammu', god: false }, 0).act, 'timeloop', 'and Dormammu, once he is on the roster');
  assert.equal(new Set([0, 1].map(turn => JSON.stringify(pick('games:Sonic the Hedgehog', undefined, turn).opts))).size, 2, 'Sonic has two, taking turns');
});

test('reality warpers have at least twenty different ways to end it', () => {
  const kinds = 'nomore rewrite glassworld antimatter whim snowglobe dreamfall wings atoms transmute upsidedown paper otherselves ages switchoff blackhole eraser puppet kaleidoscope chess bubbles dust'.split(' '), uses = {};
  for (const k of kinds) { assert.ok(acts.ACTS[k], k); uses[k] = finishers.ROWS.filter(r => r.act === k).length; assert.ok(uses[k] > 0, k + ' is used'); }
  const named = ['dc:Anti-Monitor', 'dc:Perpetua', 'dc:Death of the Endless', 'dc:Dream of the Endless', 'mcu:Scarlet Witch|Darkhold Scarlet Witch', 'mcu:Scarlet Witch|House of M Scarlet Witch', 'mcu:Loki|God of Stories Loki', 'dc:Mister Mxyzptlk', 'dc:Lucifer Morningstar', 'dc:Doctor Manhattan', 'dc:Joker|Emperor Joker', 'mcu:Franklin Richards'];
  const got = named.map(who => pick(who).act); assert.ok(got.every(a => kinds.includes(a)), got.join()); assert.equal(new Set(got).size, named.length, 'no two of these share one: ' + got.join());
  for (const k of kinds) if (k !== 'dust') assert.ok(uses[k] <= 4, k + ' is getting repetitive');
});

test('nobody borrows somebody else\'s words', () => {
  for (const [name, a] of Object.entries(acts.ACTS)) assert.ok(!/p\.say \|\| ['"]/.test(String(a.draw)), name + ' has a quote of its own that would leak to everybody who uses it');
  const own = (who, foe) => pick(who, foe).opts;
  for (const r of finishers.ROWS) if (/avada/i.test(r.opts.say || '')) assert.ok(r.who.startsWith('harrypotter:'), r.who + ' is no Death Eater');
  assert.match(own('harrypotter:Bellatrix Lestrange').after, /^I killed \$foe! I killed \$foe!$/); assert.equal(pick('mcu:Ziran the Tester').opts.say, 'You have failed the test.');
  // Pools that have been gone through: everybody speaks (unless the owner asked for silence), and no two say the same unless the line says it is shared.
  const said = new Map();
  for (const r of finishers.ROWS) if (!r.foes && r.opts.say && !r.opts.shared) { const q = [r.opts.say, r.opts.after].join(' ').toLowerCase(), b = r.who.split('|')[0]; if (!said.has(q)) said.set(q, new Set()); said.get(q).add(b); }
  const DONE = [...new Set(Object.keys(everyone).map(k => k.split(':')[0]))];
  for (const who of Object.keys(everyone)) if (DONE.includes(who.split(':')[0])) assert.ok(pick(who).opts.say || pick(who).opts.silent, who + ' has nothing to say');
  for (const [q, s] of said) { const l = [...s].filter(w => DONE.includes(w.split(':')[0])); if (l.length) assert.equal(s.size, 1, q + ': ' + [...s].join(', ')); }
});

test('the extras any finisher can have change the look and nothing else', () => {
  const plain = acts.plan('beam', {}), fast = acts.plan('beam', { pace: 1.25 }); assert.ok(Math.abs(fast.ko * 1.25 - plain.ko) < 1e-9 && Math.abs(fast.dur * 1.25 - plain.dur) < 1e-9);
  for (const [name, d] of Object.entries(acts.DRIFT)) assert.ok(d.col.length && typeof d.draw === 'function' && [1, 0, -1].includes(d.way), name);
});
