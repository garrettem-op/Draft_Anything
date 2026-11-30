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
