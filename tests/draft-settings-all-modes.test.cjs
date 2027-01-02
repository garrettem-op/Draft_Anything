'use strict';
/* Draft settings in every mode (owner request 2027-01-02): talent pools, power tiers and the God-tier limit can be
   adjusted in Campaign, Head-to-Head, Gauntlet, Tap One and a custom Daily Grid, while the shared daily puzzle and
   stored Gauntlet votes stay the same for everybody. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const app = loadApp();
const run = code => JSON.parse(app.run(`JSON.stringify((() => { ${code} })())`));

test('Campaign drafts only from the chosen pools, for the board, the challenges and the Color Wheel', () => {
  const r = run(`
    S.campaign = campaignDefault(); const v = S.campaign, full = campaignTierPool(getCands('mashup')).length;
    v.stageOrder = [0]; const changed = campaignSetPools(v, ['dc', 'mcu']);
    const pools = list => [...new Set(list.map(c => c.pool))].sort();
    const out = { changed, redrawn: v.stageOrder, full, all: getCands('mashup').length, board: pools(campaignBoardPool(v, campaignStageById(0))),
      cands: pools(campaignCandidates(campaignStageById(0).rule)), valid: campaignSportValid('brawl') };
    v.rotatingBoard = true; out.rotating = pools(campaignBoardPool(v, campaignStageById(0)));
    campaignSetPools(v, []); out.none = [campaignTierPool(getCands('mashup')).length, campaignSportValid('brawl'), campaignNewOrder('brawl')];
    campaignSetPools(v, MASHUP_SOURCES); out.reset = v.pools;
    v.status = 'draft'; v.step = 1; out.locked = campaignSetPools(v, ['dc']);
    S.campaign = campaignDefault(); return out;`);
  assert.equal(r.full, r.all);
  assert.equal(r.changed, true);
  assert.equal(r.redrawn, null);
  for (const k of ['board', 'cands', 'rotating']) assert.deepEqual(r[k], ['dc', 'mcu'], k);
  assert.equal(r.valid, true);
  assert.deepEqual(r.none, [0, false, null]);
  assert.equal(r.reset, null, 'every pool on is stored as no filter, so old saves are unchanged');
  assert.equal(r.locked, false);
});

test('a Pokémon-only campaign keeps the Pokémon the Mashup lists under Video Games', () => {
  const r = run(`const list = campaignInPools(getCands('mashup'), ['pokemon']);
    return { got: list.length, want: getCands('pokemon').length, strays: list.filter(c => !getCands('pokemon').some(p => p.n === c.n)).length };`);
  assert.equal(r.got, r.want);
  assert.equal(r.strays, 0);
});

test('restarting a campaign keeps every chosen rule', () => {
  const r = run(`S.campaign = campaignDefault();
    Object.assign(S.campaign, { pools: ['dc', 'mcu', 'lotr'], tiers: DA_TIER_FILTER.normalize(['super', 'powered', 'hero', 'plain']), godCap: false, armies: false, singleUse: true });
    campaignReset(); const v = S.campaign, out = { pools: v.pools, tiers: v.tiers, godCap: v.godCap, armies: v.armies, singleUse: v.singleUse, stages: v.stageOrder.length };
    S.campaign = campaignDefault(); return out;`);
  assert.deepEqual({ ...r, pools: r.pools.sort(), tiers: r.tiers.sort() }, { pools: ['dc', 'lotr', 'mcu'], tiers: ['hero', 'plain', 'powered', 'super'],
    godCap: false, armies: false, singleUse: true, stages: 10 });
});

test('Head-to-Head: a contest loads back into the form unchanged, and both players can read its limits', () => {
  const r = run(`
    const was = [S.tiers, S.godCap, S.armies, { ...S.h2h.form }];
    S.tiers = DA_TIER_FILTER.normalize(['god', 'super']); S.godCap = true; S.armies = false;
    Object.assign(S.h2h.form, { sport: 'brawl', poolId: 'mashup:mcu,dc', timer: 30, order: 'alt', first: 'guest', style: 'hand', upsets: 'low' });
    const d = { sport: 'brawl', poolId: S.h2h.form.poolId, rules: contestRules(S.h2h.form) };
    S.tiers = DA_TIER_FILTER.normalize('all'); S.godCap = false; S.armies = true; S.h2h.form.poolId = 'nba'; S.h2h.form.sport = 'basketball';
    loadContestSettings(d);
    const out = { same: JSON.stringify(contestRules(S.h2h.form)) === JSON.stringify(d.rules), pool: S.h2h.form.poolId, summary: rulesSummary(d.rules),
      cleared: rulesSummary({ ...d.rules, tiers: null, godCap: null, armies: null }), open: contestCands({ poolId: 'mcu', rules: { tiers: null } }).length === getCands('mcu').length };
    [S.tiers, S.godCap, S.armies, S.h2h.form] = was; return out;`);
  assert.equal(r.same, true);
  assert.equal(r.pool, 'mashup:mcu,dc');
  assert.match(r.summary, /God tier \+ Super.* · Max 2 God tier · No armies/);
  assert.doesNotMatch(r.cleared, /tier|armies/i);
  assert.equal(r.open, true);
});

test('Gauntlet deals only the chosen tiers, but still names anybody already voted on', () => {
  const r = run(`
    const was = S.tiers; S.tiers = DA_TIER_FILTER.normalize(['super']);
    const g = Gauntlet.newState(); g.poolA = 'mcu'; g.poolB = 'dc'; const seen = new Set();
    for (let i = 0; i < 60; i++) { const p = Gauntlet.deal(g); for (const id of [p.left, p.right]) seen.add(DA_TIER_FILTER.tierOf(getCands(id.split(':')[0]).find(c => c.id === id))); }
    const html = Gauntlet.render(g); g.poolA = 'nba'; const none = Gauntlet.render(g);
    S.tiers = was; return { seen: [...seen], panel: html.includes('data-scope="gaunt"'), blocked: /gaunt-start" disabled/.test(none), open: /gaunt-start" disabled/.test(html) };`);
  assert.deepEqual(r, { seen: ['super'], panel: true, blocked: true, open: false });
});

test('Tap One: every listed pool can fill its rounds, mixes work, and a hand holds at most two God-tier characters', () => {
  const r = run(`
    const was = [S.tiers, S.godCap]; S.godCap = true;
    const out = { playable: TapOne.POOLS.filter(p => !TapOne.playable(p.id)).map(p => p.id), max: 0, off: 0 };
    const gods = run => Math.max(...run.rounds.map(x => x.hand.filter(id => DA_TIER_FILTER.isGod(getCands('mashup').find(c => c.id === id))).length));
    const t = TapOne.newState(); TapOne.setMix(t, ['mcu', 'dc', 'lotr']);
    out.pool = t.pool; out.from = [...new Set(t.run.rounds.flatMap(x => x.hand.map(id => id.split(':')[0])))].sort();
    S.tiers = DA_TIER_FILTER.normalize(['god', 'plain']);
    for (let i = 0; i < 40; i++) { TapOne.again(t); out.max = Math.max(out.max, gods(t.run)); }
    S.godCap = false; for (let i = 0; i < 40; i++) { TapOne.again(t); out.off = Math.max(out.off, gods(t.run)); }
    [S.tiers, S.godCap] = was; TapOne.setMix(t, ['nba']); out.tooFew = t.run; out.html = TapOne.render(t).includes('cannot deal');
    return out;`);
  assert.deepEqual(r.playable, []);
  assert.equal(r.pool, 'mashup:mcu,dc,lotr');
  assert.deepEqual(r.from, ['dc', 'lotr', 'mcu']);
  assert.equal(r.max, 2);
  assert.ok(r.off > 2);
  assert.equal(r.tooFew, null);
  assert.equal(r.html, true);
});

test('Daily Grid: the shared puzzle ignores the settings; the custom grid follows them and is always solvable', () => {
  const r = run(`
    const was = [S.tiers, S.godCap], before = JSON.stringify(DailyGrid.puzzle('2026-12-20')), bad = [];
    S.tiers = DA_TIER_FILTER.normalize(['god', 'super', 'powered']); S.godCap = true;
    const pools = ['mcu', 'dc', 'games', 'anime'];
    for (let i = 0; i < 25; i++) {
      const p = DailyGrid.buildCustom(pools);
      if (!p || !p.rows.every(x => pools.includes(x))) { bad.push('rows'); continue; }
      for (const row of p.rows) for (let c = 0; c < 3; c++)
        if (draftCands(row).filter(x => !DA_TIER_FILTER.isGod(x) && DailyGrid.evaluate({ ...p, rows: [row, row, row] }, c, x).ok).length < 3) bad.push(row + c);
    }
    const out = { bad, same: before === JSON.stringify(DailyGrid.puzzle('2026-12-20')), two: DailyGrid.buildCustom(['mcu', 'dc']) };
    const st = DailyGrid.newState(); DailyGrid.setCustomPools(st, ['mcu', 'dc', 'games']); DailyGrid.setCustom(st, true);
    const gods = getCands('mcu').filter(DA_TIER_FILTER.isGod).slice(0, 3);
    out.tries = gods.map((c, i) => { st.target = i; return DailyGrid.choose(st, c.id).accepted; });
    st.target = 5; out.offTier = DailyGrid.choose(st, getCands('mcu').find(c => DA_TIER_FILTER.groupOf(c) === 'plain').id).accepted;
    out.share = DailyGrid.shareText('custom').split('\\n')[0]; out.today = Object.keys(DailyGrid.recordFor(st.date).cells).length;
    [S.tiers, S.godCap] = was; return out;`);
  assert.deepEqual(r.bad, []);
  assert.equal(r.same, true);
  assert.equal(r.two, null);
  assert.deepEqual(r.tries, [true, true, false], 'the third God-tier answer is refused without using up the square');
  assert.equal(r.offTier, false);
  assert.equal(r.share, 'Draft Anything · Custom Grid');
  assert.equal(r.today, 0);
});
