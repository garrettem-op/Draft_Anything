'use strict';
/* The twelve characters and three forms added on 2027-01-02 (research/option-c/batches/claude-*-20270102-chin.json). */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const finishers = require('../battle-viewer/finishers.js');
const acts = require('../battle-viewer/finisher-acts.js');
const looks = require('../battle-viewer/looks.js');

const app = loadApp();
const json = code => JSON.parse(app.run(`JSON.stringify(${code})`));
const WHO = { 'toons:Timmy Turner': 'Cleft the Boy Chin Wonder', 'toons:Cosmo': 0, 'toons:Wanda': 0, 'toons:The Crimson Chin': 0, 'toons:Mermaid Man': 0,
  'toons:Barnacle Boy': 'Barnacle Man', 'games:Ice Climbers': 0, 'games:Roy': 0, 'games:Slippy Toad': 0, 'games:Peppy Hare': 0, 'starwars:Dash Rendar': 0,
  'mcu:Aldrich Killian': 'Extremis Killian' };
const IDS = Object.entries(WHO).flatMap(([b, f]) => f ? [b, b + '|' + f] : [b]);

test('all twelve are on the roster with exactly the forms they should have', () => {
  for (const [id, form] of Object.entries(WHO)) {
    const i = id.indexOf(':');
    assert.equal(json(`getCands('${id.slice(0, i)}').filter(c => c.n === ${JSON.stringify(id.slice(i + 1))}).length`), 1, id);
    assert.deepEqual(json(`(CAMPAIGN_VARIANTS['${id}'] || []).map(f => f.name)`), form ? [form] : [], id);
  }
});

test('each has a height, a figure and a finisher of its own, and a line nobody else says', async () => {
  const { metres } = await import('../battle-viewer/open/sizes.js');
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  for (const who of IDS) {
    const base = who.split('|')[0], i = base.indexOf(':');
    const m = metres(base.slice(0, i) + ':' + slug(base.slice(i + 1))); assert.ok(m > 0.2 && m < 2.5, who + ': ' + m);
    const rows = finishers.ROWS.filter(r => r.who === who); assert.equal(rows.length, 1, who);
    assert.ok(acts.ACTS[rows[0].act], who + ': ' + rows[0].act); assert.equal(finishers.ROWS.filter(r => r.act === rows[0].act).length, 1, rows[0].act + ' belongs to ' + who);
    const key = who.includes('|') ? who : base.slice(0, i) + ':' + slug(base.slice(i + 1)); assert.ok(looks[key], who + ' has no figure');
  }
  const say = who => JSON.stringify(finishers.ROWS.find(r => r.who === who)).match(/"say":"((?:[^"\\]|\\.)*)"/)?.[1];
  assert.equal(new Set(IDS.map(say)).size, IDS.length); assert.ok(IDS.every(say));
});
