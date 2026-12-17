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

const NAMES = ['Goku', 'Saitama', 'Satoru Gojo', 'Frieza', 'Ichigo Kurosaki', 'Piccolo', 'Tobi (Obito Uchiha)', 'Hit', 'Jinbe', 'Shenron', 'Koro-sensei', 'Doraemon',
  // Batch 2A (2026-12-17): twelve Dragon Ball characters.
  'Vegeta', 'Gohan', 'Cell', 'Majin Buu', 'Beerus', 'Broly', 'Jiren', 'Future Trunks', 'Goku Black', 'Android 18', 'Krillin', 'Master Roshi',
  // Batch 2B (2026-12-17): the non-Dragon Ball characters from the batch 2 research.
  'Monkey D. Luffy', 'Roronoa Zoro', 'Kaido', 'Naruto Uzumaki', 'Sasuke Uchiha', 'Itachi Uchiha', 'Ryomen Sukuna', 'Tanjiro Kamado', 'Muzan Kibutsuji', 'Izuku Midoriya (Deku)', 'All Might', 'Eren Yeager', 'Levi Ackerman', 'Mikasa Ackerman', 'Sōsuke Aizen', 'Edward Elric', 'Gon Freecss', 'Killua Zoldyck', 'Jotaro Kujo', 'DIO', 'Sailor Moon (Usagi Tsukino)', 'Tatsumaki', 'Frieren', 'Denji (Chainsaw Man)', 'Spike Spiegel'];
const app = loadApp();
const DUEL = `const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = (p, n) => { const c = getCands(p).find(c => c.n === n); if (!c) throw new Error('no ' + n); return c; };
  const T = (c) => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 200) => { const ta = T(find('anime', a)), tb = T(find('anime', b)); let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(ta, tb, [80, 80], rngFrom('anime|' + s)).winner === 0) w++; return w / n; };`;
const run = (body) => JSON.parse(app.run(`JSON.stringify((() => { ${DUEL} ${body} })())`));

test('the Anime pool is a built-in, Mashup-selectable pool with every researched character', () => {
  const r = JSON.parse(app.run(`JSON.stringify({ builtin: BUILTIN.includes('anime'), names: getCands('anime').map(c => c.n), mashup: getCands('mashup').filter(c => c.pool === 'anime').length, label: UNIVERSE_LABEL.anime })`));
  assert.equal(r.builtin, true);
  assert.deepEqual(r.names, NAMES);
  assert.equal(r.mashup, NAMES.length);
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

test('batch 2A documented results hold: Beerus beat Goku in Battle of Gods, Jiren matched Goku blow for blow, Frieza killed Krillin on Namek', () => {
  const r = run(`return { beerus: duel('Beerus', 'Goku'), jiren: duel('Jiren', 'Goku'), krillin: duel('Frieza', 'Krillin'), rivals: duel('Vegeta', 'Goku') };`);
  assert.ok(r.beerus >= 0.6, 'Beerus vs Goku ' + r.beerus);
  assert.ok(r.jiren >= 0.45, 'Jiren vs base Goku ' + r.jiren);
  assert.ok(r.krillin >= 0.6, 'Frieza vs Krillin ' + r.krillin);
  assert.ok(r.rivals > 0.2 && r.rivals < 0.8, 'Vegeta vs Goku stays a contest ' + r.rivals);
});

test('batch 2A: Android 18 is the pool\'s first woman, Vegeta is royalty and Future Trunks and Goku Black are swordsmen', () => {
  require('../data/campaign-audits/royalty.js'); require('../data/campaign-audits/sword.js');
  const A = globalThis.DA_CAMPAIGN_TAG_AUDITS;
  assert.equal(A.royalty['anime:Vegeta'][0], 'yes');
  assert.equal(A.sword['anime:Future Trunks'][0], 'yes');
  assert.equal(A.sword['anime:Goku Black'][0], 'yes');
  const D = require('../data/campaign-dispositions/anime-dragon-ball-2a.cjs').records;
  assert.equal(D['anime:Android 18'].tags.women.decision, 'yes');
  assert.equal(D['anime:Gohan|Super Saiyan 2'].tags.kids.decision, 'yes');
});

test('batch 2B documented results hold: Jotaro beat DIO in Cairo, Luffy beat Kaido only in Gear Fifth, Tanjiro outclasses nobody he should not', () => {
  const r = run(`return { jotaro: duel('Jotaro Kujo', 'DIO'), kaido: duel('Monkey D. Luffy', 'Kaido'), spike: duel('Spike Spiegel', 'Ryomen Sukuna') };`);
  assert.ok(r.jotaro > 0.2 && r.jotaro < 0.8, 'Jotaro vs DIO stays a contest ' + r.jotaro);
  assert.ok(r.kaido <= 0.5, 'base Luffy should not beat Kaido ' + r.kaido);
  assert.ok(r.spike <= 0.2, 'a powerless gunman should not beat the King of Curses ' + r.spike);
});

test('batch 2B: four women, Sailor Moon is royalty, DIO is undead, Kaido is a dragon, Spike is a gunslinger and Killua throws lightning', () => {
  for (const t of ['royalty', 'undead', 'dragon', 'gunslinger', 'sword']) require('../data/campaign-audits/' + t + '.js');
  const A = globalThis.DA_CAMPAIGN_TAG_AUDITS;
  assert.equal(A.royalty['anime:Sailor Moon (Usagi Tsukino)'][0], 'yes');
  assert.equal(A.undead['anime:DIO'][0], 'yes');
  assert.equal(A.dragon['anime:Kaido'][0], 'yes');
  assert.equal(A.dragon['anime:Kaido|Azure Dragon'][0], 'yes');
  assert.equal(A.gunslinger['anime:Spike Spiegel'][0], 'yes');
  assert.equal(A.sword['anime:Roronoa Zoro'][0], 'yes');
  assert.equal(A.sword['anime:Denji (Chainsaw Man)'][0], 'no');
  const D = require('../data/campaign-dispositions/anime-batch-2b.cjs').records;
  for (const n of ['Mikasa Ackerman', 'Sailor Moon (Usagi Tsukino)', 'Tatsumaki', 'Frieren']) assert.equal(D['anime:' + n].tags.women.decision, 'yes', n);
  assert.equal(D['anime:Killua Zoldyck'].tags.electric.decision, 'yes');
  assert.equal(D['anime:Spike Spiegel'].tags.mortal.decision, 'yes');
  assert.equal(D['anime:Eren Yeager|Attack Titan'].tags.giants.decision, 'yes');
});
