'use strict';
/* Anime pool (added 2026-12-14 at GMAN's request; research in research/option-c/batches/claude-anime-20261214-*.json).
   The pool is wired into the game, every character has its own reviewed kit, documented results hold in the arena,
   and every form keeps its own kit rather than inheriting the base profile. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const { CORE } = require('../data/brawl-attack-profiles.js');
const { VARIANT_ABILITY_PROFILES } = require('../data/variant-abilities.js');
const CATALOG = require('../data/campaign-variant-expansion.js');
const TIERS = require('../research/option-c/power-tiers.json');

const NAMES = ['Goku', 'Saitama', 'Satoru Gojo', 'Frieza', 'Ichigo Kurosaki', 'Piccolo', 'Tobi (Obito Uchiha)', 'Hit', 'Jinbe', 'Shenron', 'Koro-sensei', 'Doraemon'];
const app = loadApp();
const DUEL = `const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = (p, n) => { const c = getCands(p).find(c => c.n === n); if (!c) throw new Error('no ' + n); return c; };
  const T = (c) => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 200) => { const ta = T(find('anime', a)), tb = T(find('anime', b)); let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(ta, tb, [80, 80], rngFrom('anime|' + s)).winner === 0) w++; return w / n; };`;
const run = (body) => JSON.parse(app.run(`JSON.stringify((() => { ${DUEL} ${body} })())`));

test('the Anime pool is a built-in, Mashup-selectable pool with all twelve researched characters', () => {
  const r = JSON.parse(app.run(`JSON.stringify({ builtin: BUILTIN.includes('anime'), names: getCands('anime').map(c => c.n), mashup: getCands('mashup').filter(c => c.pool === 'anime').length, label: UNIVERSE_LABEL.anime })`));
  assert.equal(r.builtin, true);
  assert.deepEqual(r.names, NAMES);
  assert.equal(r.mashup, 12);
  assert.equal(r.label, 'Anime');
});

test('every Anime character has its own kit or a recorded no-attack review, and Shenron never fights', () => {
  for (const n of NAMES) {
    const id = 'anime:' + n;
    assert.ok(CORE[id] || TIERS.noMove[id], id);
  }
  assert.equal(CORE['anime:Shenron'], undefined);
  assert.match(TIERS.noMove['anime:Shenron'], /never fights/);
});

test('each form keeps its own reviewed kit, never the base profile', () => {
  for (const [id, forms] of Object.entries(CATALOG)) {
    if (!id.startsWith('anime:')) continue;
    for (const f of forms) {
      const key = id + '|' + f.name;
      assert.ok(CORE[key], key + ' attack profile');
      assert.notEqual(CORE[key].move, CORE[id].move, key + ' has its own move');
      assert.ok(VARIANT_ABILITY_PROFILES[key], key + ' variant kit');
    }
  }
  assert.equal(CORE['anime:Goku|Ultra Instinct'].tier, 5);
});

test('documented results hold: Hit beat Frieza (Dragon Ball Super ep. 37) and Goku outclasses his old rival Piccolo', () => {
  const r = run(`return { hit: duel('Hit', 'Frieza'), goku: duel('Goku', 'Piccolo'), rivals: duel('Goku', 'Frieza') };`);
  assert.ok(r.hit >= 0.6, 'Hit vs Frieza ' + r.hit);
  assert.ok(r.goku > 0.5, 'Goku vs Piccolo ' + r.goku);
  assert.ok(r.rivals > 0.3 && r.rivals < 0.8, 'Goku vs Frieza stays a contest ' + r.rivals);
});
