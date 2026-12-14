'use strict';
/* Regression duels for the Toons batch of the top-45 adds (2026-12-14, research/option-c/batches/claude-toons-20261214-top45-*.json).
   Each check follows a documented result or keeps a close fight close. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const DUEL = `const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = (n) => { const c = getCands('toons').find(c => c.n === n); if (!c) throw new Error('no ' + n); return c; };
  const T = (c) => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 200) => { const ta = T(find(a)), tb = T(find(b)); let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(ta, tb, [80, 80], rngFrom('toons45|' + s)).winner === 0) w++; return w / n; };`;
const PAIRS = [['White Diamond', 'Amethyst'], ['White Diamond', 'Pink Diamond'], ['Lapis Lazuli', 'Amethyst'], ['The Iron Giant', 'Megamind'], ['Dragon (Shrek)', 'Donkey'], ['Shere Khan', 'Baloo'], ['Twilight Sparkle', 'Pinkie Pie'], ['Flame Princess', 'Ice King'], ['Captain Planet', 'Megamind'], ['Manny (Ice Age)', 'Shere Khan']];
const r = JSON.parse(loadApp().run(`JSON.stringify((() => { ${DUEL} return Object.fromEntries(${JSON.stringify(PAIRS)}.map(([a, b]) => [a + '|' + b, duel(a, b)])); })())`));
const at = (k) => r[k] + ' (' + k + ')';

test('Diamond hierarchy: White Diamond out-ranks a Crystal Gem and her sister; Lapis beats Amethyst', () => {
  assert.ok(r['White Diamond|Amethyst'] > 0.9, at('White Diamond|Amethyst'));
  assert.ok(r['White Diamond|Pink Diamond'] > 0.5, at('White Diamond|Pink Diamond'));
  assert.ok(r['Lapis Lazuli|Amethyst'] > 0.5, at('Lapis Lazuli|Amethyst'));
});

test('giants and dragons beat ordinary opponents', () => {
  assert.ok(r['The Iron Giant|Megamind'] > 0.8, at('The Iron Giant|Megamind'));
  assert.ok(r['Dragon (Shrek)|Donkey'] > 0.8, at('Dragon (Shrek)|Donkey'));
  assert.ok(r['Shere Khan|Baloo'] > 0.7, at('Shere Khan|Baloo'));
  assert.ok(r['Captain Planet|Megamind'] > 0.8, at('Captain Planet|Megamind'));
});

test('documented edges: Twilight beats Pinkie, Flame Princess burns Ice King', () => {
  assert.ok(r['Twilight Sparkle|Pinkie Pie'] > 0.5, at('Twilight Sparkle|Pinkie Pie'));
  assert.ok(r['Flame Princess|Ice King'] > 0.6, at('Flame Princess|Ice King'));
});

test('close fight stays close: Manny vs Shere Khan', () => {
  const v = r['Manny (Ice Age)|Shere Khan'];
  assert.ok(v > 0.25 && v < 0.75, at('Manny (Ice Age)|Shere Khan'));
});
