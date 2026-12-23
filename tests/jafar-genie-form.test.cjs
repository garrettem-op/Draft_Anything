'use strict';
/* Jafar re-rated and Genie Jafar added (2026-12-23). Owner ruling: only Genie Jafar is tier 4; base Jafar stays tier 3.
   Research: research/option-c/batches/claude-toons-20261223-genie-jafar.json. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const r = JSON.parse(loadApp().run(`JSON.stringify((() => {
  const KEYS = ['spd','agi','str','siz','lep','end','tch','acc','ref','iq','clu','ldr'];
  const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = n => getCands('toons').find(c => c.n === n);
  const base = find('Jafar'), forms = DA_CAMPAIGN_VARIANT_EXPANSION['toons:Jafar'], f = forms[0];
  const genie = { ...base, n: f.name, variantBase: base.n, variantAbilities: DA_VARIANT_ABILITY_API.variantAbilityProfile(base, f), a: base.a.map((v, i) => Math.min(99, v + (f.changes[KEYS[i]] || 0))) };
  const T = c => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 200) => { const x = T(a), y = T(b); let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(x, y, [80, 80], rngFrom('jafar|' + s)).winner === 0) w++; return w / n; };
  const sig = c => { const m = DA_BRAWL_COMBAT.signatureOf(c); return [m.move, m.tier]; };
  return { forms: forms.map(x => x.name), sig: [sig(base), sig(genie)], tier: [DA_TIER_FILTER.tierOf(base), DA_TIER_FILTER.tierOf(genie)],
    fit: [fitIn('brawl', base, pos), fitIn('brawl', find('Maleficent'), pos)],
    duels: { genieVsBase: duel(genie, base), genieVsGenie: duel(genie, find('Genie')), baseVsGenie: duel(base, find('Genie')) } };
})())`));

test('owner ruling: base Jafar is tier 3, only Genie Jafar is tier 4', () => {
  assert.deepEqual(r.forms, ['Genie Jafar']);
  assert.deepEqual(r.sig, [['Dark magic blasts', 3], ['Lava-splitting genie magic', 4]]);
  assert.deepEqual(r.tier, ['super', 'god']);
});

test('base Jafar rates near, not above, Maleficent as a damage dealer', () => {
  assert.ok(r.fit[0] > 80 && r.fit[0] < r.fit[1], r.fit.join(' vs '));
});

test('the Genie outranks the sorcerer, and Genie Jafar overpowers both (The Return of Jafar)', () => {
  assert.ok(r.duels.baseVsGenie < 0.2, JSON.stringify(r.duels));
  assert.ok(r.duels.genieVsBase > 0.8, JSON.stringify(r.duels));
  assert.ok(r.duels.genieVsGenie > 0.5, JSON.stringify(r.duels));
});
