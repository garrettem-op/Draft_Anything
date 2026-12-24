'use strict';
/* Owner ruling 2026-12-24 ("Off, and build forms where it fits"): powers from one story or a temporary identity
   live in a Variant Surge form. tests/one-story-powers.test.cjs checks that the regular characters stay without them.
   Records: research/option-c/batches/claude-{mcu,dc}-20261224-one-story-forms.json. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

// [pool, base, form, move, attack tier, tags the form brings]
const FORMS = [
  ['mcu', 'Hawkeye', 'Goliath (Clint Barton)', 'Giant-sized haymaker', 3, ['giants']],
  ['mcu', 'Ned Leeds', 'Hobgoblin (Ned Leeds)', "Jack-o'-lantern bomb run", 2, ['flight', 'electric', 'healing']],
  ['mcu', 'The Thing', 'Angrir, Breaker of Souls', 'Hammer of the Worthy', 3, ['magic']],
  ['mcu', 'The Punisher', 'Fist of the Beast', 'Flames of the Beast', 3, ['magic', 'fire', 'teleport', 'healing']],
  ['mcu', 'The Punisher', 'War Machine Armor (Frank Castle)', 'War Machine arsenal', 2, ['tech', 'flight', 'mortal']],
  ['mcu', 'Taserface', 'Overkill', 'Multi-mode arm cannon', 3, ['tech', 'fire', 'teleport']],
  ['mcu', 'Red Skull', 'Red Onslaught', 'World-wide wave of hatred', 4, ['psychic', 'giants']],
  ['mcu', 'Echo', 'Phoenix (Maya Lopez)', 'Cosmic Phoenix fire', 4, ['fire', 'flight', 'psychic']],
  ['dc', 'Commissioner James Gordon', 'Batman (Superheavy)', 'Rookie suit rocket launchers', 2, ['tech', 'stealth', 'mortal']],
];
const SETUP = `const pos = SPORTS.brawl.pos.find(p => p.id === 'd1');
  const base = (p, n) => { const c = getCands(p).find(c => c.n === n); if (!c) throw new Error('no ' + n); return c; };
  const form = (p, n, f) => surgeFormCandidate(base(p, n), CAMPAIGN_VARIANTS[p + ':' + n].find(x => x.name === f));
  const T = (c) => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 200) => { let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(T(a), T(b), [80, 80], rngFrom('forms|' + s)).winner === 0) w++; return w / n; };`;
const run = (body) => JSON.parse(loadApp().run(`JSON.stringify((() => { ${SETUP} ${body} })())`));

test('every form fights with its own reviewed attack and beats its regular self', () => {
  const r = run(`return ${JSON.stringify(FORMS)}.map(([p, n, f]) => { const c = form(p, n, f); return { sig: DA_BRAWL_COMBAT.signatureOf(c), win: duel(c, base(p, n)) }; });`);
  FORMS.forEach(([, , f, move, tier], i) => {
    assert.equal(r[i].sig.move, move, f);
    assert.equal(r[i].sig.tier, tier, f);
    assert.ok(r[i].win > 0.5, `${f} vs the regular character: ${r[i].win}`);
  });
});

test('every form carries the Campaign tags that left the regular character', () => {
  const { loadLedger } = require('../tools/campaign-tag-disposition-lib.cjs');
  const records = loadLedger().records;
  for (const [p, n, f, , , tags] of FORMS)
    for (const t of tags) assert.equal(records[`${p}:${n}|${f}`].tags[t].decision, 'yes', `${f} ${t}`);
});
