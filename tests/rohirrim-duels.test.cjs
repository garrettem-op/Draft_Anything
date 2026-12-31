'use strict';
/* The War of the Rohirrim characters (added 2026-12-31, research/option-c/batches/claude-lotr-20261231-rohirrim.json):
   the documented fights come out the documented way, and Helm stands with the great Men of Middle-earth, not above them. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

test('documented results hold, and Helm is a peer of Éomer and Boromir', () => {
  const r = JSON.parse(loadApp().run(`JSON.stringify((() => {
    const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = n => getCands('lotr').find(c => c.n === n);
    const T = c => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
    const duel = (a, b, n = 200) => { let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(T(find(a)), T(find(b)), [80, 80], rngFrom('roh|' + s)).winner === 0) w++; return w / n; };
    return { wulf: duel('Héra', 'Wulf'), freca: duel('Helm Hammerhand', 'Freca'), thorne: duel('Héra', 'Lord Thorne'), wrot: duel('Helm Hammerhand', 'Wrot'), eomer: duel('Helm Hammerhand', 'Éomer'), boromir: duel('Helm Hammerhand', 'Boromir') };
  })())`));
  assert.ok(r.wulf >= .55 && r.wulf <= .8, 'Héra vs Wulf ' + r.wulf);
  for (const k of ['freca', 'thorne', 'wrot']) assert.ok(r[k] > .85, k + ' ' + r[k]);
  for (const k of ['eomer', 'boromir']) assert.ok(r[k] > .35 && r[k] < .65, k + ' ' + r[k]);
});

test('all twelve have a height, and the drawn figures stand in the same order', async () => {
  const { REAL } = await import('../battle-viewer/open/sizes.js'), looks = require('../battle-viewer/looks.js');
  const ids = 'shank olwyn hera lord-thorne hama general-targg frealaf-hildeson wulf freca wrot haleth helm-hammerhand'.split(' ').map(x => 'lotr:' + x);
  for (const id of ids) assert.ok(REAL[id] && looks[id].height, id);
  for (let i = 1; i < ids.length; i++) assert.ok(REAL[ids[i]] >= REAL[ids[i - 1]] && looks[ids[i]].height >= looks[ids[i - 1]].height, ids[i]);
});
