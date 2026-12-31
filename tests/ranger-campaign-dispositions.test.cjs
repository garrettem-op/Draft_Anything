const test = require('node:test');
const assert = require('node:assert/strict');
const {loadApp} = require('./helpers/option-c-app-harness.cjs');
const {TAGS, validateRecord} = require('../tools/campaign-tag-disposition-lib.cjs');
const {records} = require('../data/ranger-campaign-dispositions.cjs');

const app = loadApp();
const names = JSON.parse(app.run(`JSON.stringify(getCands('rangers').flatMap(c =>
  ['rangers:' + c.n, ...variantOptions(c).map(f => 'rangers:' + c.n + '|' + f.name)]))`));

test('every Ranger mantle, wearer form, villain and mentor has a valid sourced ruling on all 16 Campaign tags', () => {
  assert.equal(names.length, 147);
  assert.deepEqual(Object.keys(records).sort(), [...names].sort());
  const roster = {all: new Set(names)};
  for (const id of names) assert.deepEqual(validateRecord(id, records[id], roster), [], id);
});

test('the Campaign answers match the Ranger rulings', () => {
  const got = JSON.parse(app.run(`JSON.stringify(Object.fromEntries(getCands('rangers').flatMap(c => {
    const tags = ${JSON.stringify(TAGS)};
    return [
      ['rangers:' + c.n, tags.map(t => campaignAllowed(c, t))],
      ...variantOptions(c).map(f => ['rangers:' + c.n + '|' + f.name,
        tags.map(t => campaignFormEligibility(c, campaignProjectForm(c, f), t).allowed)])
    ];
  })))`));
  // Skyborne only takes real flyers (owner ruling 2026-12-28), so Rangers who only fly an aircraft or a bike stay out.
  const pilots = names.filter(id => records[id].tags.flight.decision === 'yes' && !got[id][TAGS.indexOf('flight')]);
  assert.deepEqual(pilots.map(id => id.split('|')[1].split(' · ')[0]).sort(), ['Carter Grayson', 'Ethan James', 'Hunter Bradley',
    'Kai Chen', 'Kendrix Morgan', 'Leo Corbett', 'Maya', 'Ronny Robinson', 'Scott Truman', 'Will Aton']);
  for (const id of names) TAGS.forEach((tag, i) => {
    if (tag === 'flight' && pilots.includes(id)) return;
    assert.equal(got[id][i], records[id].tags[tag].decision === 'yes', id + ' ' + tag);
  });
});

// Hand-written from the cited pages, so a wrong ledger cannot pass by agreeing with itself.
test('known Ranger powers are ruled as the show has them', () => {
  const is = (part, tag) => {
    const hits = names.filter(id => id.includes(part));
    assert.ok(hits.length, part);
    return hits.map(id => records[id].tags[tag].decision);
  };
  for (const [part, tag, want] of [
    ['Andros · In Space · ', 'psychic', 'yes'], ['Taylor Earheart', 'flight', 'yes'], ['Rose Ortiz', 'stealth', 'yes'],
    ['Udonna', 'ice', 'yes'], ['Kevin · Samurai', 'healing', 'yes'], ['Trent Fernandez-Mercer', 'teleport', 'yes'],
    ['Tori Hanson', 'aquatic', 'yes'], ['Leo Corbett', 'fire', 'yes'], ['Chip Thorn', 'electric', 'yes'],
    ['Koda', 'ice', 'no'], ['Max Cooper', 'aquatic', 'no'], ['Dana Mitchell', 'healing', 'no'], ['Karone', 'magic', 'no'],
    ['Eric Myers', 'ice', 'no'], ['Tommy Oliver · Dino Thunder', 'kids', 'no']
  ]) assert.ok(is(part, tag).every(d => d === want), part + ' ' + tag);
});
