// Skyborne only takes characters who really fly (owner ruling 2026-12-28).
const test = require('node:test');
const assert = require('node:assert/strict');
const {loadApp} = require('./helpers/option-c-app-harness.cjs');
const app = loadApp();
const json = js => JSON.parse(app.run(`JSON.stringify(${js})`));

test('a saved CPU draft drops its pilots, gliders and gag flyers and is refilled with real flyers', () => {
  const got = json(`(() => {
    const stage = campaignStages && CAMPAIGN_EXTRA.find(s => s.rule === 'flight');
    const id = n => getCands('mashup').find(c => c.pool + ':' + c.n === n).id;
    const v = S.campaign = {...campaignDefault(), sport: 'brawl', status: 'draft', step: 1, seed: 'skyborne', roster: {}};
    v.stageOrder = campaignNewOrder('brawl');
    const flyers = campaignCandidates('flight'), slots = campaignSlots('brawl', 'flight');
    const old = ['toons:Goofy', 'mcu:Spider-Man', 'muppets:Big Bird', 'dc:Batman', 'mcu:Hawkeye'].map(id);
    v.snake = {step: 1, cpu: Object.fromEntries(slots.slice(0, 5).map((p, i) => [p.id, old[i]])), tactic: null};
    const mine = flyers.slice(0, slots.length);
    slots.forEach((p, i) => { v.roster[p.id] = mine[i]; });
    const rival = campaignSnakeOpponent(v, stage);
    return {old, ids: Object.values(v.snake.cpu), full: !!rival, size: slots.length,
      grounded: Object.entries(rival?.roster || {}).filter(([slot, c]) => !campaignCpuPickAllowed(c, 'flight', slots.find(p => p.id === slot), v)).map(([, c]) => c.n)};
  })()`);
  assert.equal(got.full, true);
  assert.equal(got.ids.length, got.size);
  assert.deepEqual(got.ids.filter(id => got.old.includes(id)), []);
  assert.deepEqual(got.grounded, []);
});

test('a form that gains flight still qualifies, and one that only keeps the pilot license does not', () => {
  const form = (id, name) => json(`(() => { const c = getCands('mashup').find(c => c.pool + ':' + c.n === ${JSON.stringify(id)});
    return campaignFormEligibility(c, campaignProjectForm(c, {name: ${JSON.stringify(name)}}), 'flight').allowed; })()`);
  assert.equal(form('dc:Batman', 'Dawnbreaker Batman'), true);
  assert.equal(form('mcu:Spider-Man', 'Cosmic Spider-Man (Captain Universe)'), true);
  assert.equal(form('dc:Batman', 'Red Death Batman'), false);
  assert.equal(form('games:Sonic the Hedgehog', 'Super Sonic'), true);
  assert.equal(form('games:Mario', 'Tanooki Mario'), true);
  assert.equal(form('games:Mario', 'Fire Mario'), false);
});

test('every listed exception names a real character or a form with a flight ruling', () => {
  assert.deepEqual(json(`[...CAMPAIGN_FLYERS, ...Object.keys(CAMPAIGN_NOT_FLYERS)].filter(k => !getCands('mashup').some(c => c.pool + ':' + c.n === k))`), []);
  assert.deepEqual(json(`[...CAMPAIGN_FLYER_FORMS].filter(k => CAMPAIGN_FORM_RESEARCH[k]?.flight?.decision !== 'yes')`), []);
});
