'use strict';
/* Version 2 fight rules 6 and 7 of 2026-11-29 (docs/option-c/FIGHT_RULES.md): the body's own durability
   (read from the research record, not from Size or Strength), anticipation, and delivery. Both follow the
   research switch: off, the engine is Version 1's (tests/option-c-shadow.test.cjs proves that byte for byte). */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const DATA = require('../data/option-c/research-moves-data.js');
const RM = require('../data/option-c/research-moves.js');
const RP = require('../data/option-c/research-profile.js');
const builder = require('../tools/build-research-moves.cjs');
const pipe = require('../tools/v2-research-pipeline.cjs');
const BODIES = JSON.parse(fs.readFileSync(path.join(__dirname, '../research/option-c/bodies.json'), 'utf8'));
const RECORDS = new Map(); for (const { batch } of pipe.loadBatches()) for (const r of batch.characters || []) RECORDS.set(r.id, r);
const cand = (id) => { const [pool, rest] = [id.slice(0, id.indexOf(':')), id.slice(id.indexOf(':') + 1)]; const [base, form] = rest.split('|'); return form ? { pool, n: form, variantBase: base } : { pool, n: base }; };

test('the wording: durability is the body, never gear, cartoon physics or a negation', () => {
  assert.equal(RP.durabilityOf(['Kryptonian invulnerability']).grade, 'extreme');
  assert.equal(RP.durabilityOf(['Extremely high kinetic and thermal durability']).grade, 'extreme');
  assert.equal(RP.durabilityOf(['Super-soldier enhanced durability and rapid recovery']).grade, 'superhuman');
  assert.equal(RP.durabilityOf(['Regenerative healing factor']).grade, 'superhuman');
  assert.equal(RP.durabilityOf(['Legendary Dwarven constitution and poison resistance']).grade, 'hardy');
  assert.equal(RP.durabilityOf(['Thick hide (especially in bear form)']).grade, 'hardy');
  for (const not of ['Bulletproof cowl', 'Bulletproof/hazard-resistant suits in select stories', 'No superhuman durability; relies on marksmanship', 'limited invulnerability from the ring',
    'Cartoon invulnerability to physical trauma', 'Indestructible fabric suits', 'Invulnerable Olympian armor', 'Thick fur coat', 'Dwarven mail and helm', 'Energy shield generation'])
    assert.equal(RP.durabilityOf([not]), null, not + ' is not the body\'s durability');
  assert.ok(RP.evasionOf(['Exceptional evasion via movement prediction'], []));
  assert.ok(RP.evasionOf([], ['Precognitive body-reading counterattacks']));
  assert.ok(RP.evasionOf(['Spider-sense precognitive danger warning'], []));
  for (const not of ['Foresight and prophecy', 'Profound wisdom and foresight', 'Precognitive sensing of danger while asleep', 'radar sense for tracking (comic)'])
    assert.equal(RP.evasionOf([not], []), null, not + ' is not anticipation in a fight');
});

test('the reviewed file: every entry cites its own record, and the generated rows are in step', () => {
  for (const [id, d] of Object.entries(BODIES.durability)) {
    const r = RECORDS.get(id);
    assert.ok(r, id + ' has a record');
    assert.ok([...(r.defense.mechanisms || []), ...(r.offense.techniques || [])].includes(d.mechanism), id + ': cites the record');
    assert.ok(RP.DURABILITY_GRADES.includes(d.grade), id);
    const got = RM.researchCombatOf(cand(id)).durability;
    assert.ok(got && got.grade === d.grade && got.reviewed, id + ': the reviewed grade is what the engine reads');
  }
  for (const id of Object.keys(BODIES.noDurability)) { const c = RM.researchCombatOf(cand(id)); assert.ok(!c || !c.durability, id + ': removed'); }
  for (const [id, e] of Object.entries(BODIES.evasion)) assert.ok(RM.researchCombatOf(cand(id)).evasion.reviewed, id);
  assert.deepEqual(builder.build().combat.map((r) => JSON.stringify(r)), DATA.combat.map((r) => JSON.stringify(r)), 'generated combat rows are in step with the research');
  assert.deepEqual(builder.build().recorded, DATA.recorded);
  const grade = (id) => { const c = RM.researchCombatOf(cand(id)); return c && c.durability ? c.durability.grade : ''; };
  assert.equal(grade('mcu:Hulk'), 'extreme'); assert.equal(grade('mcu:Thanos'), 'extreme'); assert.equal(grade('dc:Superman'), 'extreme');
  assert.equal(grade('mcu:Captain America'), 'superhuman'); assert.equal(grade('mcu:Wolverine'), 'superhuman');
  assert.equal(grade('lotr:Gimli'), 'hardy'); assert.equal(grade('dc:Batman'), ''); assert.equal(grade('toons:Marge Simpson'), '');
  assert.ok(RM.researchRecordedOf(cand('lotr:Thranduil')), 'a researched character with nothing documented is still researched');
  assert.equal(RM.researchRecordedOf({ pool: 'nba', n: 'LeBron James' }), false);
  RM.setEnabled(false); assert.equal(RM.researchRecordedOf(cand('lotr:Thranduil')), false); RM.setEnabled(true);
});

const PAGE = (on) => `JSON.stringify((() => {
  DA_RESEARCH_MOVES.setEnabled(${on});
  const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = (s) => getCands(s.slice(0, s.indexOf(':'))).find(c => c.n === s.slice(s.indexOf(':') + 1));
  const T = c => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 300) => { const ta = T(find(a)), tb = T(find(b)); let w = 0, last; for (let s = 0; s < n; s++) { last = DA_BRAWL_COMBAT.resolveBrawlCombat(ta, tb, [80, 80], rngFrom('body|' + s)); if (last.winner === 0) w++; } return { win: w / n, a: last.sides[0].fighters[0], b: last.sides[1].fighters[0] }; };
  const out = {};
  for (const [k, a, b] of [['gimli', 'lotr:Gimli', 'lotr:Legolas'], ['cass', 'dc:Cassandra Cain', 'dc:Deathstroke'], ['cap', 'mcu:Captain America', 'mcu:Hulk'], ['wick', 'actionmovies:John Wick', 'mcu:Hulk'],
    ['thor', 'mcu:Hulk', 'mcu:Thor'], ['elf', 'lotr:Aragorn', 'lotr:Thranduil'], ['kal', 'dc:Batman', 'dc:Superman'], ['marge', 'toons:Marge Simpson', 'actionmovies:John Rambo']]) {
    const r = duel(a, b); out[k] = r.win; out[k + 'A'] = { tier: r.a.physicalTier, guard: r.a.guardTier, grade: r.a.durability, dodge: r.a.dodge }; out[k + 'B'] = { tier: r.b.physicalTier, guard: r.b.guardTier, grade: r.b.durability, dodge: r.b.dodge };
  }
  return out; })())`;

test('in the fight: the three matchups of 2026-11-29, and the body tiers behind them', () => {
  const r = JSON.parse(loadApp().run(PAGE(true)));
  assert.ok(r.gimli > 0.28 && r.gimli < 0.55, 'Gimli is a real match for Legolas: ' + r.gimli);
  assert.ok(r.cass > 0.3 && r.cass < 0.6, 'Cassandra Cain is a real match for Deathstroke: ' + r.cass);
  assert.ok(r.cap < 0.08, 'Captain America does not out-box the Hulk: ' + r.cap);
  assert.ok(r.wick < 0.03, 'a gunman does not beat the Hulk: ' + r.wick);
  assert.ok(r.thor > 0.3 && r.thor < 0.65, 'two extreme bodies still hurt each other: ' + r.thor);
  assert.ok(r.kal < 0.03, r.kal);
  assert.deepEqual(r.capB, { tier: 3, guard: 4, grade: 'extreme', dodge: 0 }, 'the Hulk guards above the scale');
  assert.equal(r.capA.tier, 2); assert.equal(r.capA.grade, 'superhuman');
  assert.equal(r.cassA.dodge, RM.DODGE, 'body-reading makes her harder to hit');
  assert.equal(r.elfB.tier, 2, 'an armoured Elf-king with template Strength 92 has no documented beyond-human durability');
  assert.equal(r.margeA.grade, '', 'household slapstick is not durability');
});

test('the rules follow the research switch', () => {
  const off = JSON.parse(loadApp().run(PAGE(false)));
  assert.equal(off.capB.guard, undefined, 'no rule-6 fields with the switch off');
  assert.equal(off.capB.tier, 3); assert.equal(off.elfB.tier, 3, 'Version 1 reads the body tier from Strength and Endurance');
});

/* ---- Combat profiles for every character (2026-11-29): reviewed proficiency, leadership domains, support ---- */
const TIERS = JSON.parse(fs.readFileSync(path.join(__dirname, '../research/option-c/power-tiers.json'), 'utf8'));
const LEAD = JSON.parse(fs.readFileSync(path.join(__dirname, '../research/option-c/leadership.json'), 'utf8'));
const TRANSFER = require('../data/brawl-combat-transfer.js');

test('proficiency has been reviewed pool by pool; every level cites the record, false readings are removed', () => {
  assert.ok(Object.keys(TIERS.proficiency).length >= 300, 'the review covers the fighters of every pool');
  assert.deepEqual(TIERS.proficiencyReviewedPools.slice().sort(), ['actionmovies', 'dc', 'games', 'harrypotter', 'lotr', 'mcu', 'muppets', 'pokemon', 'starwars', 'toons']);
  for (const [id, p] of Object.entries(TIERS.proficiency)) {
    assert.ok(RECORDS.get(id).offense.techniques.includes(p.technique), id + ': cites a technique in its own record');
    const got = RM.researchCombatOf(cand(id)).proficiency;
    assert.ok(got.level === p.level && got.reviewed, id);
  }
  for (const id of Object.keys(TIERS.noProficiency)) { const c = RM.researchCombatOf(cand(id)); assert.ok(!c || !c.proficiency, id + ': "Water Gun" is not marksmanship'); }
  const level = (id) => { const c = RM.researchCombatOf(cand(id)); return c && c.proficiency ? c.proficiency.level : ''; };
  assert.deepEqual(['lotr:Gimli', 'dc:Cassandra Cain', 'starwars:Yoda', 'actionmovies:John Wick', 'mcu:Black Widow'].map(level), Array(5).fill('master'));
  assert.equal(level('pokemon:Squirtle'), ''); assert.equal(level('toons:Bart Simpson'), ''); assert.equal(level('harrypotter:Alastor Moody'), 'expert');
  assert.equal(level('dc:Batman|Hellbat Armor Batman'), 'master', 'a form of the same person keeps the person\'s skill, citing its own record');
  assert.ok(RM.AIM.trained < RM.AIM.expert && RM.AIM.expert < RM.AIM.master && RM.PARRY.master <= 0.1 && RM.GAP.master <= 0.35);
});

test('feats pass: the characters left at the standard are tiered from feats now in their records', () => {
  const m = (id) => RM.researchMoveOf(cand(id));
  for (const [id, tier] of [['mcu:Sentry', 4], ['dc:Martian Manhunter', 3], ['dc:Martian Manhunter|Fernus the Burning', 4], ['starwars:Rey', 3], ['toons:Aang', 3], ['toons:Zuko', 3], ['pokemon:Mew', 3], ['games:Thrall', 3], ['mcu:Sersi', 3], ['mcu:Ikaris', 3], ['games:Liu Kang', 3]]) {
    const x = m(id); assert.ok(x && x.tier === tier && x.tierReviewed && x.basis.length > 20, id + ': tier ' + tier + ' with a basis from its record');
  }
  assert.equal(m('mcu:Sentry').domain, 'melee');
  for (const id of ['mcu:Black Widow', 'mcu:Star-Lord', 'games:Tracer']) assert.equal(m(id), null, id + ': a sidearm or stun gauntlet is an ordinary weapon, not a power');
});

test('leadership domains: reviewed, on the roster, and only the Commander\'s Leadership is scaled', () => {
  const ids = new Set(pipe.rosterIds());
  assert.ok(Object.keys(LEAD.domains).length >= 80);
  for (const [id, v] of Object.entries(LEAD.domains)) { assert.ok(ids.has(id), id); assert.ok(LEAD.shares[v.domain] > 0 && LEAD.shares[v.domain] < 1, id); assert.ok(v.reason.length >= 20, id); }
  assert.deepEqual(DATA.leadership, builder.build().leadership);
  assert.equal(RM.leadershipOf(cand('harrypotter:Seraphina Picquery')).domain, 'political');
  assert.equal(RM.leadershipOf(cand('actionmovies:Leonidas')), null, 'a battlefield commander keeps the full rating');
  const r = JSON.parse(loadApp().run(`JSON.stringify((() => {
    const cmd = SPORTS.brawl.pos.find(p => p.coach), d1 = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = (p, n) => getCands(p).find(c => c.n === n);
    const fit = (p, n, pos) => brawlRoleFit('brawl', find(p, n), pos);
    const on = { kermit: fit('muppets', 'Kermit the Frog', cmd), leonidas: fit('actionmovies', 'Leonidas', cmd), kermitD: fit('muppets', 'Kermit the Frog', d1), ldr: DA_COMBAT_TRANSFER.commandAttributes(find('muppets', 'Kermit the Frog'))[11], stored: find('muppets', 'Kermit the Frog').a[11] };
    DA_RESEARCH_MOVES.setEnabled(false);
    const off = { kermit: fit('muppets', 'Kermit the Frog', cmd), leonidas: fit('actionmovies', 'Leonidas', cmd), kermitD: fit('muppets', 'Kermit the Frog', d1) };
    return { on, off }; })())`));
  assert.ok(r.on.kermit < r.off.kermit - 1, 'a showrunner\'s Leadership counts in part for a battle Commander: ' + r.on.kermit + ' / ' + r.off.kermit);
  assert.equal(r.on.ldr, 50 + 0.5 * (r.on.stored - 50));
  assert.equal(r.on.leonidas, r.off.leonidas); assert.equal(r.on.kermitD, r.off.kermitD, 'no other slot reads the domain');
});

test('support: a reviewed healer on the bench tends the wounded; size is mass, not toughness, for sport ratings', () => {
  const r = JSON.parse(loadApp().run(`JSON.stringify((() => {
    const P = id => SPORTS.brawl.pos.find(p => p.id === id), bench = SPORTS.brawl.pos.find(p => p.bench), find = (p, n) => getCands(p).find(c => c.n === n);
    const row = (pos, c) => ({ pos, cand: c, fit: fitIn('brawl', c, pos) });
    const team = (medic) => ({ rating: 80, rows: [row(P('tk1'), find('actionmovies', 'Conan')), row(P('d1'), find('actionmovies', 'John Wick')), row(bench, medic)] });
    const foe = () => ({ rating: 80, rows: [row(P('tk1'), find('actionmovies', 'John Rambo')), row(P('d1'), find('actionmovies', 'Jason Bourne'))] });
    const run = (medic) => { let w = 0, healed = 0, support = null; for (let s = 0; s < 200; s++) { const x = DA_BRAWL_COMBAT.resolveBrawlCombat(team(medic), foe(), [80, 80], rngFrom('medic|' + s)); if (x.winner === 0) w++; if (x.sides[0].support) { support = x.sides[0].support; healed += x.sides[0].support.healed; } } return { win: w / 200, healed, support }; };
    const out = { healer: run(find('toons', 'Katara')), none: run(find('toons', 'Sokka')) };
    const tank = (p, n) => DA_BRAWL_COMBAT.resolveBrawlCombat({ rating: 80, rows: [row(P('tk1'), find(p, n))] }, { rating: 80, rows: [row(P('tk1'), find('actionmovies', 'Conan'))] }, [80, 80], rngFrom('t')).sides[0].fighters[0].maxHp;
    out.wiltOn = tank('nba', 'Wilt Chamberlain'); out.conanOn = tank('actionmovies', 'Conan');
    DA_RESEARCH_MOVES.setEnabled(false);
    out.wiltOff = tank('nba', 'Wilt Chamberlain'); out.conanOff = tank('actionmovies', 'Conan'); out.offSupport = DA_BRAWL_COMBAT.resolveBrawlCombat(team(find('toons', 'Katara')), foe(), [80, 80], rngFrom('x')).sides[0].support || null;
    return out; })())`));
  assert.ok(r.healer.support && r.healer.support.kind === 'healing' && r.healer.support.by === 'Katara' && r.healer.healed > 0);
  assert.equal(r.none.support, null); assert.ok(r.healer.win >= r.none.win, 'a healer helps: ' + r.healer.win + ' / ' + r.none.win);
  assert.equal(r.offSupport, null, 'no support rule with the switch off');
  assert.ok(r.wiltOn < r.wiltOff - 4 && r.conanOn >= r.conanOff, 'a 7-footer\'s Size counts in part toward taking blows: ' + r.wiltOn + ' / ' + r.wiltOff);
  assert.ok(TRANSFER.combatTransfer({ pool: 'nba', n: 'Wilt Chamberlain' }).toughness < 1 && TRANSFER.combatTransfer({ pool: 'actionmovies', n: 'Conan' }).toughness === 1);
});

test('every strong researched body has a reviewed durability reading (2026-12-19)', () => {
  // A researched base character rated Strength 90+ and Endurance 85+ must either document its durability or
  // carry a reviewed noDurability reason, so a template stat line never silently caps a strong body at tier 2
  // (or silently lets an ordinary one reach tier 3). Cartoons and Muppets keep their own resilience models.
  const gaps = JSON.parse(loadApp().run(`JSON.stringify((() => {
    const R = DA_RESEARCH_MOVES, i = CAMPAIGN_ATTR_INDEX, out = [];
    for (const pool of Object.keys(POOLS)) {
      if (pool === 'mashup' || pool === 'nba') continue;
      for (const c of getCands(pool)) {
        if (!R.researchRecordedOf(c) || c.a[i.str] < 90 || c.a[i.end] < 85) continue;
        if ((typeof toonForceOf === 'function' && toonForceOf(c)) || (typeof muppetForceOf === 'function' && muppetForceOf(c))) continue;
        const r = R.researchCombatOf(c);
        if (!(r && r.durability)) out.push(pool + ':' + c.n);
      }
    }
    return out;
  })())`));
  const unreviewed = gaps.filter((id) => !BODIES.noDurability[id]);
  assert.deepEqual(unreviewed, [], 'strong bodies with no reviewed reading');
  const grade = (id) => (RM.researchCombatOf(cand(id)) || {}).durability?.grade || null;
  assert.equal(grade('anime:Goku'), 'extreme');
  assert.equal(grade('anime:Saitama'), 'extreme');
  assert.equal(grade('mcu:Juggernaut'), 'extreme');
  assert.equal(grade('mcu:Arishem the Judge'), 'extreme');
  assert.equal(grade('mcu:Rogue'), 'superhuman');
  assert.equal(grade('games:Mewtwo'), 'superhuman');
  assert.equal(grade('pokemon:Mewtwo'), 'superhuman');
  assert.equal(grade('actionmovies:Jungle Hunter Predator'), 'hardy');
  assert.equal(grade('lotr:Elrond'), 'hardy');
  // Gear is not the body: Lex Luthor's warsuit and Darth Vader's suit stay armour.
  assert.equal(grade('dc:Lex Luthor'), null);
  assert.equal(grade('starwars:Darth Vader'), null);
});

test('a form keeps its base\'s body unless its own record or a review says otherwise (2026-12-19)', () => {
  const row = (id) => DATA.combat.find((r) => r[0] === id);
  // Green Scar Hulk's record documents no durability, so he takes the Hulk's extreme grade, marked inherited.
  assert.deepEqual(row('mcu:Hulk|Green Scar Hulk')[7].slice(0, 2), row('mcu:Hulk')[7].slice(0, 2));
  assert.equal(row('mcu:Hulk|Green Scar Hulk')[7][3], 'inherited');
  assert.equal(RM.researchCombatOf(cand('mcu:Hulk|Green Scar Hulk')).durability.grade, 'extreme');
  assert.equal(RM.researchCombatOf(cand('mcu:Hulk|Green Scar Hulk')).durability.inherited, true);
  // A form's own reading wins: Titan Hulk stays superhuman, Immortal Hulk keeps his own extreme wording.
  assert.equal(row('mcu:Hulk|Titan Hulk')[7][0], 'superhuman');
  assert.equal(row('mcu:Hulk|Titan Hulk')[7][3], undefined);
  assert.equal(row('mcu:Hulk|Immortal Hulk')[7][1], 'Indestructible skeletal structure');
  // A reviewed noDurability on the form stops it: Human Shrek is a man for the day.
  assert.ok(BODIES.noDurability['toons:Shrek|Human Shrek']);
  assert.ok(!(row('toons:Shrek|Human Shrek') || [])[7]);
  // Every inherited grade matches a base that has one, and the form is not marked removed.
  for (const r of DATA.combat.filter((x) => x[7] && x[7][3] === 'inherited')) {
    const base = row(r[0].slice(0, r[0].indexOf('|')));
    assert.ok(base && base[7] && base[7][0] === r[7][0] && base[7][1] === r[7][1], r[0] + ' matches its base');
    assert.ok(!BODIES.noDurability[r[0]], r[0] + ' is not removed by review');
  }
  // In the fight: the form now strikes and guards like the Hulk it grows out of.
  const out = JSON.parse(loadApp().run(`JSON.stringify((() => {
    const hulk = getCands('mcu').find((c) => c.n === 'Hulk');
    const scar = variantRoster({ sport: 'brawl', roster: { d1: hulk }, surge: [{ id: hulk.id, name: 'Green Scar Hulk' }] }).d1;
    const T = (c) => teamScore('brawl', { d1: c });
    const g = decisiveGame('brawl', T(scar), T(hulk), 0, rngFrom('scar'));
    let w = 0; for (let s = 0; s < 200; s++) if (decisiveGame('brawl', T(scar), T(hulk), 0, rngFrom('scar|' + s)).winner === 0) w++;
    return { guard: g.combat.sides[0].fighters[0].guardTier, durability: g.combat.sides[0].fighters[0].durability, share: w / 200 };
  })())`));
  assert.equal(out.durability, 'extreme');
  assert.equal(out.guard, 4);
  assert.ok(out.share > 0.3, 'Green Scar Hulk is no longer a pushover for the Hulk: ' + out.share);
});
