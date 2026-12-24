'use strict';
/* Alfred Pennyworth and The Outsider (owner ruling 2026-12-24): the telekinesis of the 1960s Outsider story
   belongs to a Variant Surge form, not to the butler.
   Record: research/option-c/batches/claude-dc-20261224-alfred-outsider.json. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const SETUP = `const pos = SPORTS.brawl.pos.find(p => p.id === 'd1');
  const find = (n) => { const c = getCands('dc').find(c => c.n === n); if (!c) throw new Error('no ' + n); return c; };
  const alfred = find('Alfred Pennyworth');
  const outsider = surgeFormCandidate(alfred, CAMPAIGN_VARIANTS['dc:Alfred Pennyworth'].find(x => x.name === 'The Outsider'));
  const T = (c) => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 200) => { let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(T(a), T(b), [80, 80], rngFrom('outsider|' + s)).winner === 0) w++; return w / n; };`;
const run = (body, opts) => JSON.parse(loadApp(opts).run(`JSON.stringify((() => { ${SETUP} ${body} })())`));

test('regular Alfred has no telekinesis and no power attack, with research powers on or off', () => {
  for (const opts of [undefined, { search: '?researchPowers=0' }]) {
    const r = run(`return { tags: CHARACTER_ABILITY_TAGS.dc['Alfred Pennyworth'], sig: DA_BRAWL_COMBAT.signatureOf(alfred), tier: DA_TIER_FILTER.tierOf(alfred) };`, opts);
    assert.ok(!r.tags.includes('psychic') && !r.tags.includes('telekinesis'));
    assert.equal(r.sig, null);
    assert.equal(r.tier, 'normal');
  }
});

test('The Outsider carries the telekinesis as his own tier 3 attack', () => {
  const r = run(`return { sig: DA_BRAWL_COMBAT.signatureOf(outsider), alfred: duel(outsider, alfred), batman: duel(outsider, find('Batman')) };`);
  assert.equal(r.sig.move, 'Telekinetic menace');
  assert.equal(r.sig.domain, 'psychic');
  assert.equal(r.sig.tier, 3);
  assert.ok(r.alfred > 0.6, 'The Outsider vs Alfred ' + r.alfred);
  assert.ok(r.batman < 0.5, 'The Outsider vs Batman (Batman beats him in Detective Comics #356) ' + r.batman);
});
