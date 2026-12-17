'use strict';
/* Regression duels for Spawn (Al Simmons, Image Comics) in the Video Games pool (2026-12-17,
   research/option-c/batches/claude-games-20261217-spawn.json). Owner placement: top of Super tier,
   above Scorpion and Sub-Zero; the tier itself is derived from the battle engine. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const DUEL = `const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = (n) => { const i = n.indexOf(':'), c = getCands(n.slice(0, i)).find(c => c.n === n.slice(i + 1)); if (!c) throw new Error('no ' + n); return c; };
  const T = (c) => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 200) => { const ta = T(find(a)), tb = T(find(b)); let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(ta, tb, [80, 80], rngFrom('spawn|' + s)).winner === 0) w++; return w / n; };`;
const PAIRS = [['games:Spawn', 'games:Scorpion'], ['games:Spawn', 'games:Sub-Zero'], ['games:Spawn', 'games:Wario']];
const r = JSON.parse(loadApp().run(`JSON.stringify((() => { ${DUEL} return { duels: Object.fromEntries(${JSON.stringify(PAIRS)}.map(([a, b]) => [a + '|' + b, duel(a, b)])), tier: DA_TIER_FILTER.tierOf(find('games:Spawn')), formTier: (() => { const b = find('games:Spawn'), form = { name: 'Angel Form (Armageddon)' }; return DA_TIER_FILTER.tierOf({ ...b, n: form.name, variantBase: b.n, variantAbilities: VARIANT_ABILITIES_API.variantAbilityProfile(b, form) }); })() }; })())`));
const at = (k) => r.duels[k] + ' (' + k + ')';

test('Spawn is classified Super tier, and his Armageddon Angel Form God tier, by the battle engine', () => {
  assert.equal(r.tier, 'super');
  assert.equal(r.formTier, 'god');
});

test('Spawn beats the Mortal Kombat ninjas and an ordinary brawler', () => {
  assert.ok(r.duels['games:Spawn|games:Scorpion'] > 0.55, at('games:Spawn|games:Scorpion'));
  assert.ok(r.duels['games:Spawn|games:Sub-Zero'] > 0.6, at('games:Spawn|games:Sub-Zero'));
  assert.ok(r.duels['games:Spawn|games:Wario'] > 0.8, at('games:Spawn|games:Wario'));
});
