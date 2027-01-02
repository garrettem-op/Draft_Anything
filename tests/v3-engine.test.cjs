/* V3 pilot (issue #725): the simulated clock, and moves that need something a fighter can lose and get back.
 * The pilot is not part of the game; the first test keeps it that way. Run with: node --test tests/v3-engine.test.cjs */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { PHASE, createClock, createDice } = require('../v3-engine/clock.js');
const { TUNING, resolve } = require('../v3-engine/engine.js');
const { KITS } = require('../v3-engine/kits.js');
const { loadCast } = require('../v3-engine/roster.cjs');

const { cast } = loadCast();
const harry = cast['harrypotter:Harry Potter'], hawkeye = cast['mcu:Hawkeye'], thor = cast['mcu:Thor'], hulk = cast['mcu:Hulk'], hela = cast['mcu:Hela'];
const many = (n, f) => Array.from({ length: n }, (_, i) => f('t' + i));
const wins = list => list.filter(r => r.winner === 0).length / list.length;
const open = { open: { [harry.id]: 'expelliarmus' } };

// A plain fixture fighter: always hits hard enough to matter, resists nothing.
const STATS = { maxHp: 100, attack: 100, defense: 0, accuracy: 99, strikeSpeed: 75, speed: 50, reflex: 0, agility: 0, focus: 50, will: 50, strength: 50, guardTier: 1, strikeTier: 1, speedClass: 0, parry: 0, guard: [], shield: 0, ordinary: false };
const BLOW = { id: 'blow', name: 'blow', kind: 'damage', needs: [], reach: 'ranged', domain: 'energy', power: 1, windup: 500, recover: 1000 };
const dummy = (id, stats = {}, moves = [BLOW], gear = {}) => ({ id, name: id, stats: { ...STATS, ...stats }, moves, gear });

test('the live game does not load the pilot', () => {
  for (const file of ['index.html', 'army-beta/index.html', 'battle-viewer/index.html']) {
    const full = path.join(__dirname, '..', file);
    if (fs.existsSync(full)) assert.doesNotMatch(fs.readFileSync(full, 'utf8'), /v3-engine/, file);
  }
});

test('the clock runs in time order, groups one instant by phase, and never goes back', () => {
  const c = createClock();
  c.schedule(50, PHASE.DECIDE, 'd'); c.schedule(50, PHASE.IMPACT, 'i1'); c.schedule(10, PHASE.DECIDE, 'early'); c.schedule(50, PHASE.IMPACT, 'i2');
  assert.deepEqual(c.nextBatch().events, ['early']);
  assert.deepEqual(c.nextBatch().events, ['i1', 'i2'], 'blows landing together are handed over together');
  assert.throws(() => c.schedule(40, PHASE.IMPACT, 'late'), /past/);
  assert.deepEqual(c.nextBatch().events, ['d']);
  assert.equal(c.nextBatch(), null);
  const dice = createDice('s'), rolls = many(5000, i => dice(i, 'hit'));
  assert.equal(dice('a', 1), createDice('s')('a', 1));
  assert.ok(Math.abs(rolls.reduce((a, b) => a + b) / rolls.length - 0.5) < 0.02 && rolls.every(x => x >= 0 && x < 1));
});

test('the same seed gives the same fight, and being listed first is no advantage', () => {
  for (const seed of many(60, s => s)) {
    const a = resolve([[harry], [hawkeye]], seed), b = resolve([[harry], [hawkeye]], seed), swapped = resolve([[hawkeye], [harry]], seed);
    assert.deepEqual(a, b);
    assert.equal(swapped.winner, a.winner === null ? null : 1 - a.winner);
    assert.equal(swapped.time, a.time);
  }
  const twin = { ...harry, id: 'twin', name: 'Twin' };
  const share = wins(many(3000, s => resolve([[harry], [twin]], s))) + many(3000, s => resolve([[harry], [twin]], s)).filter(r => r.winner === null).length / 6000;
  assert.ok(share > 0.46 && share < 0.54, 'a mirror match is even: ' + share);
});

test('Expelliarmus takes the bow: bow attacks stop, hands remain, and the bow can be recovered', () => {
  const fights = many(600, s => resolve([[harry], [hawkeye]], s));
  let fetched = 0, hands = 0;
  for (const r of fights) {
    for (const t of r.takes) assert.ok(['taken', 'held on'].includes(t.outcome));
    for (const t of r.takes.filter(x => x.outcome === 'taken')) {
      const until = t.back ?? Infinity;
      const during = r.log.filter(e => e.type === 'release' && e.by === hawkeye.id && e.at > t.at && e.at < until);
      assert.ok(during.every(e => e.move === 'hand-to-hand fighting'), 'no arrow leaves a bow he does not hold');
      hands += during.length;
      if (t.back !== null) { fetched++; assert.equal(t.how, 'fetched'); assert.ok(t.outFor >= TUNING.airborne + TUNING.pickUp, 'recovery costs time'); }
    }
  }
  const tries = fights.flatMap(r => r.takes), taken = tries.filter(t => t.outcome === 'taken').length / tries.length;
  assert.ok(taken > 0.4 && taken < 0.85, 'neither automatic nor hopeless: ' + taken);
  assert.ok(fetched > 50 && hands > 50, `both answers happen: ${fetched} recoveries, ${hands} hand-to-hand blows`);
  const without = wins(many(600, s => resolve([[harry], [hawkeye]], s, { without: ['expelliarmus'] })));
  assert.ok(wins(fights) > without + 0.05, 'the disarm is worth casting');
});

test('the same spell does not take Mjolnir, and Harry stops trying', () => {
  const fights = many(400, s => resolve([[harry], [thor]], s, open)), tries = fights.flatMap(r => r.takes);
  assert.ok(tries.length > 200);
  assert.ok(tries.every(t => t.outcome === 'resisted' && /worthy/.test(t.reason)));
  assert.ok(fights.every(r => r.takes.length <= 1), 'one resisted cast is enough to learn');
});

test('without its ward Mjolnir can be taken, but Thor calls it back', () => {
  const plain = { ...thor, gear: { mjolnir: { ...thor.gear.mjolnir, ward: 0 } } };
  const taken = many(400, s => resolve([[harry], [plain]], s, open)).flatMap(r => r.takes).filter(t => t.outcome === 'taken');
  assert.ok(taken.length > 50);
  for (const t of taken.filter(x => x.back !== null)) { assert.equal(t.how, 'called back'); assert.equal(t.outFor, thor.gear.mjolnir.recall); }
});

test('a documented exception beats the ward: Hela can destroy Mjolnir, and Thor fights on without it', () => {
  const broken = many(300, s => resolve([[hela], [thor]], s)).filter(r => r.takes.some(t => t.outcome === 'destroyed'));
  assert.ok(broken.length > 60 && broken.length < 295, 'possible, not certain: ' + broken.length);
  let after = 0;
  for (const r of broken) {
    const t = r.takes.find(x => x.outcome === 'destroyed');
    assert.equal(t.back, null);
    const later = r.log.filter(e => e.type === 'release' && e.by === thor.id && e.at > t.at);
    assert.ok(later.every(e => !/Mjolnir/.test(e.move)));
    after += later.length;
  }
  assert.ok(after > 50, 'his own lightning needs no hammer');
});

test('a fighter who holds nothing has nothing to lose', () => {
  for (const r of many(100, s => resolve([[harry], [hulk]], s, open))) assert.equal(r.takes.length, 0);
});

test('a lost bow stays lost after Harry falls', () => {
  const frail = { ...harry, stats: { ...harry.stats, maxHp: 60, shield: 0 } }, ally = dummy('ally', { maxHp: 900, attack: 40 });
  const cases = many(600, s => resolve([[frail, ally], [hawkeye]], s, open)).filter(r => r.takes.some(t => t.outcome === 'taken' && t.casterDownFirst));
  assert.ok(cases.length > 5, String(cases.length));
});

test('blows that land at the same instant both count, and the fallen start nothing new', () => {
  const kill = { ...BLOW, power: 5 }, even = { accuracy: 99, reflex: 0 };
  // These blows have no flight time, so a double knockout here means both landed in the same millisecond.
  const both = many(4000, s => resolve([[dummy('a', even, [kill])], [dummy('b', even, [kill])]], s)).filter(r => r.end === 'double knockout');
  assert.ok(both.length > 0, 'a double knockout can happen');
  for (const r of both) { assert.equal(r.winner, null); assert.ok(r.actors.every(a => a.hp === 0)); }
  for (const r of many(300, s => resolve([[dummy('a', even, [kill])], [dummy('b', even, [kill])]], s))) {
    for (const d of r.log.filter(e => e.type === 'down')) assert.ok(!r.log.some(e => ['start', 'release', 'fetch'].includes(e.type) && e.by === d.target && e.id > d.id), 'the fallen start nothing new');
  }
});

test('an attack already in the air lands after its owner falls', () => {
  const slow = { ...BLOW, id: 'slow', name: 'slow shot', power: 5, windup: 10, flight: 5 }, fast = { ...BLOW, id: 'fast', name: 'fast shot', power: 5, windup: 600 };
  const r = many(40, s => resolve([[dummy('archer', {}, [slow])], [dummy('duelist', {}, [fast])]], s)).find(x => x.log.some(e => e.afterDown));
  assert.ok(r);
  assert.equal(r.end, 'double knockout');
});

test('a suppressed system comes back on time, a longer hold wins, and holds never add up', () => {
  const jam = { id: 'jam', name: 'jam', kind: 'suppress', affects: ['system'], needs: [], reach: 'ranged', domain: 'magic', tier: 3, windup: 100, recover: 400, cooldown: 1500, lasts: 3000 };
  const suit = dummy('suit', { maxHp: 2000 }, [{ ...BLOW, id: 'beam', name: 'beam', needs: ['reactor'], power: 1.5 }, { ...BLOW, power: 0.2 }], { reactor: { name: 'the reactor', kind: 'system' } });
  const jammer = dummy('jammer', { maxHp: 2000, attack: 40 }, [BLOW, jam]);
  let seen = 0;
  for (const r of many(40, s => resolve([[jammer], [suit]], s))) {
    let until = 0;
    for (const e of r.log) {
      if (e.type === 'suppressed') { seen++; until = Math.max(until, e.at + 3000); }
      if (e.type === 'release' && e.move === 'beam') assert.ok(e.at >= until, 'the beam waits for the reactor');
      if (e.type === 'back') assert.equal(e.at, until);
    }
  }
  assert.ok(seen > 40);
});

test('haste acts sooner, and only while the fighter has what it needs', () => {
  const flash = cast['dc:The Flash (Barry Allen)'];
  const seeds = many(300, s => s), on = seeds.map(s => resolve([[flash], [thor]], s)), off = seeds.map(s => resolve([[flash], [thor]], s, { without: ['haste'] }));
  const first = r => r.log.find(e => e.type === 'release' && e.by === flash.id).at;
  on.forEach((r, i) => assert.ok(first(r) < first(off[i]), 'sooner in every fight'));
  assert.ok(wins(on) > wins(off) + 0.05);
  const pace = list => list.reduce((n, r) => n + r.actors[0].swings / (r.actors[0].downAt ?? r.time), 0);
  assert.ok(pace(on) / pace(off) < 1.35, 'sooner, not twice as often');
  // Cut off from the Speed Force he has neither his speed attacks nor his haste.
  const cut = { id: 'cut', name: 'cut', kind: 'suppress', affects: ['body'], needs: [], reach: 'ranged', domain: 'magic', tier: 3, windup: 50, recover: 400, cooldown: 60000, lasts: 60000 };
  let seen = 0;
  for (const r of many(60, s => resolve([[flash], [dummy('severer', { maxHp: 900, attack: 30, reflex: 99 }, [BLOW, cut])]], s, { open: { severer: 'cut' } }))) {
    const gone = r.log.find(e => e.type === 'suppressed');
    if (!gone) continue;
    for (const e of r.log.filter(x => x.type === 'start' && x.by === flash.id && x.at > gone.at && x.at < gone.at + 60000)) {
      seen++;
      assert.equal(e.move, 'bare hands');
      const kit = flash.moves.find(m => m.id === 'fists');
      assert.equal(e.windup, Math.round(kit.windup * (TUNING.execBase - TUNING.execPerSkill * flash.stats.strikeSpeed)), 'no haste');
    }
  }
  assert.ok(seen > 50);
});

test('trample carries a knockout into one living fighter behind, never past what was left over', () => {
  const jugg = cast['mcu:Juggernaut'], back = x => ({ ...x, back: true }), sides = [[jugg, back(cast['harrypotter:Draco Malfoy'])], [harry, back(hawkeye)]];
  const fights = many(500, s => resolve(sides, s));
  let spills = 0;
  for (const r of fights) for (const e of r.log.filter(x => x.type === 'trample')) {
    spills++;
    const blow = r.log[e.cause], down = r.log.find(x => x.type === 'down' && x.cause === blow.id);
    assert.ok(down && down.id < e.id && e.at === blow.at, 'only a knockout carries on, at that same moment');
    assert.equal(e.target, hawkeye.id);
    assert.equal(blow.move, 'Unstoppable charge');
    assert.ok(e.damage > 0 && e.damage < blow.damage);
  }
  assert.ok(spills > 80, String(spills));
  assert.ok(wins(fights) > wins(many(500, s => resolve(sides, s, { without: ['trample'] }))) + 0.03);
  for (const r of many(60, s => resolve([[jugg], [harry]], s))) assert.ok(!r.log.some(e => e.type === 'trample'), 'nobody behind, nothing to trample');
  // One charge reaches one more fighter, however much is left over.
  const giant = dummy('giant', { attack: 1000 }, [BLOW, { ...BLOW, id: 'run', name: 'run', reach: 'melee', power: 2, trample: true, cooldown: 5000 }]);
  const row = ['x', 'y', 'z'].map((id, i) => ({ ...dummy(id), back: i > 0 }));
  for (const r of many(60, s => resolve([[giant], row], s, { open: { giant: 'run' } }))) for (const d of r.log.filter(e => e.type === 'down')) assert.ok(r.log.filter(e => e.type === 'trample' && e.cause === d.cause).length <= 1);
});

test('the front rank is met before the rear', () => {
  for (const r of many(80, s => resolve([[harry], [{ ...hawkeye, back: true }, hulk]], s))) assert.equal(r.log.find(e => e.type === 'start' && e.by === harry.id).target, hulk.id);
});

test('nobody is locked out for good, and a fight that goes nowhere is decided on health', () => {
  for (const r of many(200, s => resolve([[harry], [cast['harrypotter:Draco Malfoy']]], s))) assert.ok(r.time < TUNING.cap);
  const wall = dummy('wall', { maxHp: 1e6 }), rock = dummy('rock', { maxHp: 1e6, attack: 50 });
  const r = resolve([[wall], [rock]], 'long');
  assert.equal(r.end, 'time');
  assert.equal(r.time, TUNING.cap);
  assert.equal(r.winner, 0, 'the side with more of its health left');
});

test('a company of troops runs on the same clock, and its blows weaken as it is worn down', () => {
  // A fixture only. Whether troops should threaten heroes is the owner's open question.
  const company = { ...dummy('company', { maxHp: 600, attack: 80 }, [{ ...BLOW, name: 'volley' }]), troops: 30 };
  const early = [], late = [];
  for (const r of many(200, s => resolve([[company], [dummy('hero', { maxHp: 900, attack: 90 })]], s))) {
    const volleys = r.log.filter(e => e.type === 'hit' && e.by === 'company').map(e => e.damage);
    if (volleys.length > 3) { early.push(volleys[0]); late.push(volleys.at(-1)); }
  }
  const mean = x => x.reduce((a, b) => a + b) / x.length;
  assert.ok(early.length > 50 && mean(late) < mean(early) * 0.7);
});

test('every report entry points at a recorded event, and every kit names a fallback and its sources', () => {
  for (const r of many(50, s => resolve([[harry], [hawkeye]], s))) {
    r.log.forEach((e, i) => { assert.equal(e.id, i); if (e.cause !== undefined) assert.ok(e.cause < i, e.type); });
    for (const a of r.actors) assert.equal(a.dealt, r.log.filter(e => ['hit', 'trample'].includes(e.type) && e.by === a.id).reduce((n, e) => n + e.damage, 0));
    assert.ok(r.story.every(x => x.text && !/undefined|NaN/.test(x.text)));
  }
  for (const [id, kit] of Object.entries(KITS)) {
    assert.ok(kit.moves.some(m => m.kind === 'damage' && !m.needs.length), id);
    for (const g of Object.values(kit.gear)) { assert.match(g.source, /^https:/); if (g.ward) assert.ok(g.wardBasis); for (const b of g.brokenBy || []) assert.ok(b.basis && /^https:/.test(b.source)); }
  }
});
