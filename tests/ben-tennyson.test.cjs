'use strict';
/* Ben Tennyson (2027-01-02, research/option-c/batches/claude-toons-20270102-ben10.json): one character whose aliens are his
   forms. Every form is its own figure, height and finisher, and Alien X stands at the top of them. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const finishers = require('../battle-viewer/finishers.js');
const acts = require('../battle-viewer/finisher-acts.js');

const app = loadApp(), BEN = 'toons:Ben Tennyson';
const json = code => JSON.parse(app.run(`JSON.stringify(${code})`));
const ALIENS = ['Heatblast', 'Wildmutt', 'Diamondhead', 'XLR8', 'Grey Matter', 'Four Arms', 'Stinkfly', 'Ripjaws', 'Upgrade', 'Ghostfreak', 'Alien X'];

test('Ben has the original ten aliens and Alien X as forms, and only Alien X is God tier', () => {
  const forms = json(`CAMPAIGN_VARIANTS['${BEN}']`).map(f => f.name); assert.deepEqual([...forms].sort(), [...ALIENS].sort());
  const tier = n => json(`(() => { const c = getCands('toons').find(c => c.n === 'Ben Tennyson'), f = CAMPAIGN_VARIANTS['${BEN}'].find(f => f.name === '${n}'); return DA_TIER_FILTER.tierOf({ ...c, n: f.name, variantBase: c.n, variantAbilities: DA_VARIANT_ABILITY_API.variantAbilityProfile(c, f) }); })()`);
  assert.deepEqual(ALIENS.filter(n => tier(n) === 'god'), ['Alien X']);
});

test('every alien has a height and a finisher nobody else uses', async () => {
  const { metres } = await import('../battle-viewer/open/sizes.js');
  assert.equal(metres('toons:ben-tennyson'), 1.42);
  for (const who of [BEN, ...ALIENS.map(n => BEN + '|' + n)]) {
    const rows = finishers.ROWS.filter(r => r.who === who); assert.equal(rows.length, 1, who);
    assert.ok(acts.ACTS[rows[0].act], who); assert.equal(finishers.ROWS.filter(r => r.act === rows[0].act).length, 1, rows[0].act);
  }
});
