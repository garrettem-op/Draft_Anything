'use strict';
/* Power tier filter (setup option for every drafting mode, owner request 2026-12-14): players switch power tiers
   off across their selected pools, e.g. no god-tier characters. Proves the tiers come from the battle engine's own
   signature attacks, that switched-off tiers are never offered in Championship, Dealt Hand, Head-to-Head, Campaign
   or Tap One, that god-level forms are not reachable by power surge, and that the shared modes stay unfiltered. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const app = loadApp();
const run = app.run;
const NO_GOD = JSON.stringify(['super', 'powered', 'normal']);
const tierOf = (pool, name) => run(`DA_TIER_FILTER.tierOf(ocCand(${JSON.stringify(pool)},${JSON.stringify(name)}))`);

test('tiers are read from the battle engine: intrinsic cosmic rank and tier 4+ are god tier', () => {
  assert.equal(tierOf('mcu', 'Galactus'), 'god');
  assert.equal(tierOf('mcu', 'Odin'), 'god');
  assert.equal(tierOf('mcu', 'Thanos'), 'god');
  assert.equal(tierOf('starwars', 'The Father'), 'god');
  assert.equal(tierOf('mcu', 'Thor'), 'super');
  assert.equal(tierOf('mcu', 'Iron Man'), 'powered');
  assert.equal(tierOf('nba', 'Michael Jordan'), 'normal');
});

test('Wolverine is labelled Super by owner ruling (2026-12-22) while his attack tier stays 2', () => {
  const r = JSON.parse(run(`JSON.stringify((() => {
    const c = ocCand('mcu', 'Wolverine'), out = {};
    const read = x => [DA_TIER_FILTER.tierOf(x), DA_BRAWL_COMBAT.signatureOf(x).tier];
    out.base = read(c);
    for (const name of ['Old Man Logan', 'Weapon X Wolverine', 'Hellverine (Logan)', 'Phoenix Wolverine'])
      out[name] = read(variantRoster({ sport: 'brawl', roster: { d1: c }, surge: [{ id: c.id, name }] }).d1);
    const offered = tiers => draftCands('mcu', tiers).some(x => x.n === 'Wolverine');
    out.offered = [offered(['super']), offered(['powered'])];
    return out;
  })())`));
  assert.deepEqual(r, { base: ['super', 2], 'Old Man Logan': ['super', 2], 'Weapon X Wolverine': ['super', 2],
    'Hellverine (Logan)': ['super', 3], 'Phoenix Wolverine': ['god', 4], offered: [true, false] });
});

test('characters with real powers but no engine signature are not filed under No powers (owner report 2026-12-15)', () => {
  for (const [pool, name] of [['mcu', 'Spider-Man'], ['mcu', 'Groot'], ['mcu', 'Deadpool'], ['mcu', 'Heimdall'], ['mcu', 'Captain America'],
    ['dc', 'Plastic Man'], ['dc', 'Beast Boy'], ['toons', 'Mr. Incredible'], ['pokemon', 'Magikarp'], ['rangers', 'Red Ranger']])
    assert.equal(tierOf(pool, name), 'powered', name);
  for (const [pool, name] of [['dc', 'Batman'], ['mcu', 'Black Widow'], ['mcu', 'Hawkeye'], ['muppets', 'Animal'], ['starwars', 'Han Solo'],
    ['mcu', 'Ayo'], ['mcu', 'Darcy Lewis'], ['mcu', 'Erik Selvig'], ['mcu', 'Happy Hogan'], ['mcu', 'Mole Man'], ['mcu', 'Okoye'], ['mcu', 'The Punisher'], ['mcu', 'Yelena Belova'], ['mcu', 'Zemo'], ['dc', 'Nightwing'], ['dc', 'Red Robin (Tim Drake)'], ['dc', 'Red Hood'],
    ['dc', 'Batwoman'], ['dc', 'Commissioner James Gordon']])
    assert.equal(tierOf(pool, name), 'normal', name);
});

test('heroes without powers are their own group, apart from No powers (owner ruling 2027-01-01)', () => {
  const groupOf = (pool, name) => run(`DA_TIER_FILTER.groupOf(ocCand(${JSON.stringify(pool)},${JSON.stringify(name)}))`);
  for (const [pool, name] of [['dc', 'Batman'], ['dc', 'Nightwing'], ['mcu', 'Hawkeye'], ['mcu', 'Black Widow'], ['lotr', 'Aragorn'], ['starwars', 'Han Solo'], ['games', 'Lara Croft']])
    assert.equal(groupOf(pool, name), 'hero', name);
  for (const [pool, name] of [['dc', 'Alfred Pennyworth'], ['mcu', 'Aunt May'], ['mcu', 'Kingpin'], ['dc', 'Two-Face'], ['nba', 'Michael Jordan'], ['toons', 'Homer Simpson'], ['muppets', 'Kermit the Frog']])
    assert.equal(groupOf(pool, name), 'plain', name);
  assert.equal(groupOf('mcu', 'Iron Man'), 'powered');
  const r = JSON.parse(run(`JSON.stringify((() => {
    const F = DA_TIER_FILTER, stale = [], clash = [];
    for (const [pool, names] of Object.entries(F.UNPOWERED_HEROES)) for (const n of names) {
      const c = getCands(pool).find(x => x.n === n);
      if (!c) stale.push(pool + ':' + n); else if (F.groupOf(c) !== 'hero') clash.push(pool + ':' + n);
    }
    for (const [pool, names] of Object.entries(F.UNPOWERED_HERO_FORMS)) for (const key of names) {
      const [base, form] = key.split('|'), b = getCands(pool).find(x => x.n === base);
      const f = b && (CAMPAIGN_VARIANTS[pool + ':' + base] || []).find(x => x.name === form);
      if (!f) stale.push(pool + ':' + key); else if (F.groupOf(surgeFormCandidate(b, f)) !== 'hero') clash.push(pool + ':' + key);
    }
    const names = tiers => draftCands('dc', tiers).map(c => c.n), bat = getCands('dc').find(c => c.n === 'Batman');
    const forms = tiers => F.filterForms(bat, CAMPAIGN_VARIANTS['dc:Batman'], tiers).map(f => f.name);
    return { stale, clash, heroes: names(['hero']), plain: names(['plain']), old: names(['normal']).length,
      saved: F.normalize(['super', 'powered', 'normal']), heroForms: forms(['hero']), plainForms: forms(['plain']) };
  })())`));
  assert.deepEqual(r.stale, [], 'every listed hero is on the roster');
  assert.deepEqual(r.clash, [], 'a listed hero the engine now gives a power should leave the list');
  assert.ok(r.heroes.includes('Batman') && !r.plain.includes('Batman') && r.plain.includes('Alfred Pennyworth'));
  assert.equal(r.old, r.heroes.length + r.plain.length);
  assert.deepEqual(r.saved, ['super', 'powered', 'hero', 'plain'], 'settings saved before the split keep both halves');
  assert.ok(r.heroForms.includes('Kingdom Come Batman') && !r.heroForms.includes('The Batman Who Laughs'));
  assert.ok(r.plainForms.includes('The Batman Who Laughs'));
});

test('Iron Man passes No Powers Allowed without losing his armored body in battle', () => {
  const r = JSON.parse(run(`JSON.stringify((() => {
    const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = (p, n) => getCands(p).find(c => c.n === n);
    const team = c => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
    const body = n => DA_BRAWL_COMBAT.resolveBrawlCombat(team(find('mcu', n)), team(find('mcu', 'Hulk')), [80, 80], rngFrom('armor'), { trace: true })
      .sides[0].fighters[0].ordinaryBody;
    return { allowed: !!campaignTraitAllowed(find('mcu', 'Iron Man'), 'mortal'), ironMan: !!body('Iron Man'), blackWidow: !!body('Black Widow') };
  })())`));
  assert.deepEqual(r, { allowed: true, ironMan: false, blackWidow: true });
});

test('every built-in character has exactly one tier and every tier is populated', () => {
  const counts = JSON.parse(run(`JSON.stringify((() => { const n = {}; for (const c of getCands('mashup')) { const t = DA_TIER_FILTER.tierOf(c); n[t] = (n[t] || 0) + 1; } return n; })())`));
  assert.deepEqual(Object.keys(counts).sort(), ['god', 'normal', 'powered', 'super']);
  for (const [t, n] of Object.entries(counts)) assert.ok(n >= 20, t + ' has ' + n);
});

test('switching god tier off removes every god-tier character from what can be offered', () => {
  const r = JSON.parse(run(`JSON.stringify((() => {
    const all = getCands('mashup'), some = draftCands('mashup', ${NO_GOD});
    return { all: all.length, some: some.length, gods: some.filter(c => DA_TIER_FILTER.tierOf(c) === 'god').map(c => c.n),
      galactus: some.some(c => c.n === 'Galactus'), thor: some.some(c => c.n === 'Thor'), same: draftCands('mashup', 'all') === all };
  })())`));
  assert.deepEqual(r.gods, []);
  assert.equal(r.galactus, false);
  assert.equal(r.thor, true);
  assert.ok(r.some < r.all && r.some > r.all * 0.8);
  assert.equal(r.same, true, 'with every tier on the pool is passed through untouched');
});

test('Championship and Dealt Hand draw only from allowed tiers, the CPU included', () => {
  const r = JSON.parse(run(`JSON.stringify((() => {
    S.tiers = DA_TIER_FILTER.normalize(${NO_GOD});
    S.champ.poolId = 'mcu'; S.champ.sport = 'basketball'; resetDraft();
    const avail = availCands().filter(c => DA_TIER_FILTER.tierOf(c) === 'god').length;
    const lim = champLimits();
    const rng = rngFrom('tiers');
    const remaining = draftCands('mcu');
    const cpu = aiDraft('basketball', remaining, 3, rng).flatMap(r => Object.values(r)).filter(c => DA_TIER_FILTER.tierOf(c) === 'god').length;
    S.tiers = DA_TIER_FILTER.normalize('all');
    return { avail, cpu, n: lim.n, full: getCands('mcu').length };
  })())`));
  assert.equal(r.avail, 0);
  assert.equal(r.cpu, 0);
  assert.ok(r.n < r.full);
});

test('Head-to-Head uses the room rule, never the guest\'s own setting', () => {
  const r = JSON.parse(run(`JSON.stringify((() => {
    S.tiers = DA_TIER_FILTER.normalize(['normal']);
    const open = contestCands({ poolId: 'mcu', rules: { style: 'draft' } }).length;
    const ruled = contestCands({ poolId: 'mcu', rules: { style: 'draft', tiers: ${NO_GOD} } });
    S.tiers = DA_TIER_FILTER.normalize('all');
    return { open, full: getCands('mcu').length, gods: ruled.filter(c => DA_TIER_FILTER.tierOf(c) === 'god').length };
  })())`));
  assert.equal(r.open, r.full, 'an old or unfiltered room offers the whole pool');
  assert.equal(r.gods, 0);
});

test('Campaign keeps its own locked setting and filters its board and challenge eligibility', () => {
  const r = JSON.parse(run(`JSON.stringify((() => {
    const v = S.campaign; const was = v.tiers;
    v.tiers = DA_TIER_FILTER.normalize(${NO_GOD});
    const board = campaignBoardPool(v, campaignStageById(0)).filter(c => DA_TIER_FILTER.tierOf(c) === 'god').length;
    const cands = campaignCandidates(campaignStageById(0).rule).filter(c => DA_TIER_FILTER.tierOf(c) === 'god').length;
    v.tiers = was;
    return { board, cands, setting: campaignTierSetting(['god','super','powered','normal']) };
  })())`));
  assert.equal(r.board, 0);
  assert.equal(r.cands, 0);
  assert.equal(r.setting, null, 'every tier on is stored as no filter, so old saves are unchanged');
});

test('god-level forms cannot be reached by power surge when god tier is off', () => {
  const r = JSON.parse(run(`JSON.stringify((() => {
    const thor = ocCand('mcu', 'Thor');
    const all = variantOptions(thor).map(f => f.name);
    DA_TIER_FILTER.setActive(${NO_GOD});
    const some = variantOptions(thor).map(f => f.name);
    DA_TIER_FILTER.setActive('all');
    return { all, some };
  })())`));
  assert.ok(r.all.includes('King Thor'));
  assert.ok(!r.some.includes('King Thor'));
  assert.ok(r.some.length < r.all.length);
});

test('toggling never leaves zero tiers, and the panel shows plain labels only', () => {
  const r = JSON.parse(run(`JSON.stringify({
    one: DA_TIER_FILTER.toggle(['god'], 'god'), off: DA_TIER_FILTER.toggle('all', 'god'),
    html: DA_TIER_FILTER.panelHTML({ tiers: ['super','powered','normal'], scope: 'c' }) })`));
  assert.deepEqual(r.one, ['god']);
  assert.deepEqual(r.off, ['super', 'powered', 'hero', 'plain']);
  for (const label of ['God tier', 'Super tier', 'Powered', 'Heroes without powers', 'No powers']) assert.ok(r.html.includes(label), label);
  assert.ok(!/tier [0-9]/i.test(r.html), 'no tier numbers are shown to players');
});

test('setup screens of Championship, Dealt Hand and Head-to-Head show the panel', () => {
  const html = run(`poolPicker('mcu', 'c-pool', 'basketball') + poolPicker('mcu', 'h-pool', 'basketball')`);
  assert.equal((html.match(/data-act="tier-toggle" data-scope="c"/g) || []).length, 5);
  assert.equal((html.match(/data-act="tier-toggle" data-scope="h"/g) || []).length, 5);
});

test('The Underdogs bars Super and God-tier characters whatever their average (owner ruling 2026-12-24)', () => {
  const r = JSON.parse(run(`JSON.stringify((() => {
    const all = getCands('mashup'), avg = c => c.a.reduce((x, y) => x + y, 0) / c.a.length;
    const low = all.filter(c => avg(c) <= 73), strong = low.filter(c => ['super', 'god'].includes(DA_TIER_FILTER.tierOf(c)));
    const hulk = ocCand('mcu', 'Hulk'), result = campaignEligibilityResult(hulk, 'underdog');
    const named = ['The Thing', 'Abomination', 'Juggernaut', 'Professor X'].map(n => campaignAllowed(ocCand('mcu', n), 'underdog'));
    return { hulkAverage: avg(hulk), source: result.source, reason: result.reason, named, strong: strong.length,
      strongAllowed: strong.filter(c => campaignAllowed(c, 'underdog')).length,
      othersBlocked: low.filter(c => !strong.includes(c) && !campaignAllowed(c, 'underdog')).length,
      cpu: campaignAllowed(hulk, 'underdog', null, 'cpu'),
      sports: Object.keys(SPORTS).filter(s => !campaignEligibleStageIds(s).some(i => [...CAMPAIGN_STAGES, ...CAMPAIGN_EXTRA][i]?.rule === 'underdog')) };
  })())`));
  assert.ok(r.hulkAverage <= 73, 'Hulk passes the average alone, so the tier check is what stops him');
  assert.equal(r.source, 'power-tier');
  assert.match(r.reason, /Super/);
  assert.deepEqual(r.named, [false, false, false, false]);
  assert.ok(r.strong > 0);
  assert.equal(r.strongAllowed, 0);
  assert.equal(r.othersBlocked, 0, 'Powered and No-powers characters keep the 73 average rule only');
  assert.equal(r.cpu, false);
  assert.deepEqual(r.sports, [], 'the challenge is still offered in every sport');
});
