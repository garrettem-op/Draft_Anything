'use strict';
/* Variant Surge odds follow the power tiers chosen at setup (owner request, 2027-01-02): with only God tier in play a
   God tier form is certain, with every tier in play the normal odds stand, and in between the chance climbs. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const app = loadApp(), json = code => JSON.parse(app.run(`JSON.stringify(${code})`));
const withTiers = (tiers, code) => { app.run(`DA_TIER_FILTER.setActive(${JSON.stringify(tiers)})`); try { return json(code); } finally { app.run("DA_TIER_FILTER.setActive('all')"); } };
// Chance that a surge ends in a form of the given tier, for every character that can reach one.
const chances = tier => `Object.fromEntries(getCands('mashup').map(c=>{const o=variantOdds(c);return [c.pool+':'+c.n,o.reduce((n,e)=>n+(DA_TIER_FILTER.tierOf(surgeFormCandidate(c,e.form))==='${tier}'?e.percent:0),0)*variantSurgeSuccessChance(c,o)/100,o.reduce((n,e)=>n+e.percent,0)];}).filter(r=>r[1]>0).map(r=>{if(Math.abs(r[2]-100)>1e-6)throw Error(r[0]);return r.slice(0,2)}))`;
const STEPS = [['god', 'super', 'powered', 'hero', 'plain'], ['god', 'super', 'powered'], ['god', 'super'], ['god']];

test('God tier forms: certain in a God tier only game, and never less likely as lower tiers are switched off', () => {
  const rows = STEPS.map(t => withTiers(t, chances('god')));
  assert.ok(Object.keys(rows[3]).length >= 80);
  for (const [who, p] of Object.entries(rows[3])) assert.ok(Math.abs(p - 100) < 1e-6, who + ' ' + p);
  for (const who of Object.keys(rows[0])) for (let i = 1; i < 4; i++) assert.ok(rows[i][who] >= rows[i - 1][who] - 1.01, who + ' ' + rows.map(r => r[who]));
  assert.deepEqual(rows.map(r => Math.round(r['mcu:Knull'])), [20, 29, 56, 100]);
  assert.deepEqual(rows.map(r => Math.round(r['toons:Ben Tennyson'])), [20, 29, 56, 100]);
});

test('the same holds one tier down, and a tier setting that changes nothing below a form leaves its odds alone', () => {
  for (const tier of ['super', 'powered']) for (const [who, p] of Object.entries(withTiers([tier], chances(tier)))) assert.ok(Math.abs(p - 100) < 1e-6, who + ' ' + p);
  // Heroes without powers and No powers count as one step, so leaving one of them on keeps the normal odds.
  for (const keep of ['hero', 'plain']) assert.equal(withTiers(['god', 'super', 'powered', keep], chances('god'))['mcu:Knull'], 20);
  const all = json(`variantSurgeSuccessChance(getCands('mcu').find(c=>c.n==='Knull'))`);
  assert.equal(all, 20);
});

test('the God-tier limit steps aside when God tier is the only tier, and only then', () => {
  const code = `(()=>{const g=getCands('mcu').filter(c=>DA_TIER_FILTER.isGod(c)).slice(0,3);return [DA_TIER_FILTER.capBlocks(g[2],{a:g[0],b:g[1]},'c',true),DA_TIER_FILTER.capOn(),DA_TIER_FILTER.capFilter(g,{a:g[0],b:g[1]},'c',true).length]})()`;
  assert.deepEqual(withTiers(['god'], code), [false, true, 3].map((v, i) => i === 1 ? false : v));
  assert.equal(withTiers(['god', 'super'], code)[0], true); assert.equal(json(code)[0], true);
  assert.equal(json(`campaignUsableCount(getCands('mcu').filter(DA_TIER_FILTER.isGod),{godCap:true,tiers:['god']})`) > 4, true);
  assert.equal(json(`campaignUsableCount(getCands('mcu').filter(DA_TIER_FILTER.isGod),{godCap:true,tiers:['god','super']})`), 4);
});
