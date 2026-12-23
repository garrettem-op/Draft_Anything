'use strict';
/* Regression duels for Jafar (re-rated 2026-12-23) and his Genie Jafar form (added 2026-12-23, owner ruling: tier 4).
   Records: research/option-c/batches/gemini-toons-20261113-125815-46.json (toons:Jafar) and
   research/option-c/batches/claude-toons-20261223-genie-jafar.json (toons:Jafar|Genie Jafar).
   Documented: the sorcerer wins his fight with Aladdin and loses only to a trick; he is second to Genie;
   as a lamp-bound genie he knocks the freed Genie unconscious (The Return of Jafar). */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const DUEL = `const pos = SPORTS.brawl.pos.find(p => p.id === 'd1');
  const find = (pool, n) => { const c = getCands(pool).find(c => c.n === n); if (!c) throw new Error('no ' + n); return c; };
  const form = (pool, n, f) => surgeFormCandidate(find(pool, n), (CAMPAIGN_VARIANTS[pool + ':' + n] || []).find(x => x.name === f));
  const T = (c) => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 200) => { let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(T(a), T(b), [80, 80], rngFrom('jafar|' + s)).winner === 0) w++; return w / n; };`;
const run = (body) => JSON.parse(loadApp().run(`JSON.stringify((() => { ${DUEL} ${body} })())`));

test('the sorcerer of the second wish beats Aladdin in a straight fight but stays below Genie', () => {
  const r = run(`const J = find('toons', 'Jafar'); return { aladdin: duel(J, find('toons', 'Aladdin')), genie: duel(J, find('toons', 'Genie')), elsa: duel(J, find('toons', 'Elsa')) };`);
  assert.ok(r.aladdin > 0.5 && r.aladdin < 0.85, 'Jafar vs Aladdin ' + r.aladdin);
  assert.ok(r.genie < 0.1, 'Jafar vs Genie ' + r.genie);
  assert.ok(r.elsa > 0.3 && r.elsa < 0.7, 'Jafar vs Elsa ' + r.elsa);
});

test('Jafar keeps his tier 3 research move and Super tier; his re-rated spellcraft is in the roster row', () => {
  const r = run(`const J = find('toons', 'Jafar'); return { a: J.a, tier: DA_TIER_FILTER.tierOf(J), sig: DA_BRAWL_COMBAT.signatureOf(J) };`);
  assert.deepEqual(r.a.slice(6, 9).concat(r.a[10]), [94, 90, 72, 72]);
  assert.equal(r.tier, 'super');
  assert.equal(r.sig.tier, 3);
});

test('Genie Jafar keeps his own tier 4 kit, is God tier, beats the freed Genie and still loses to Odin', () => {
  const { CORE } = require('../data/brawl-attack-profiles.js');
  assert.equal(CORE['toons:Jafar|Genie Jafar'].move, 'Cosmic genie sorcery');
  assert.equal(CORE['toons:Jafar|Genie Jafar'].tier, 4);
  assert.equal(CORE['toons:Jafar|Genie Jafar'].tier, CORE['toons:Genie'].tier, 'level with Genie (owner ruling 2026-12-23)');
  const r = run(`const GJ = form('toons', 'Jafar', 'Genie Jafar');
    return { tier: DA_TIER_FILTER.tierOf(GJ), genie: duel(GJ, find('toons', 'Genie')), odin: duel(GJ, find('mcu', 'Odin')), elsa: duel(GJ, form('toons', 'Elsa', 'Fifth Spirit Elsa')) };`);
  assert.equal(r.tier, 'god');
  assert.ok(r.genie > 0.5, 'Genie Jafar vs Genie ' + r.genie);
  assert.ok(r.odin < 0.1, 'Genie Jafar vs Odin ' + r.odin);
  assert.ok(r.elsa > 0.2 && r.elsa < 0.8, 'Genie Jafar vs Fifth Spirit Elsa ' + r.elsa);
});
