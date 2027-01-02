'use strict';
/* God-tier limit (owner request 2026-12-17): at most two God-tier characters in one lineup, from any universe, for
   the player and every CPU or human opponent. On by default with a setup switch to turn it off; it does nothing when
   God tier itself is switched off. Proves the limit holds in Championship (both rival styles), Dealt Hand,
   Perfect Season's cross-league rivals, Head-to-Head (room rule, dealt hands, auto picks) and Campaign (player and
   CPU), that power surges cannot push a lineup past it, and that switching it off restores the old behaviour. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const app = loadApp();
const run = app.run;
const json = src => JSON.parse(run(`JSON.stringify((() => { ${src} })())`));
const GODS = `const godsOf = r => Object.values(r || {}).filter(c => DA_TIER_FILTER.isGod(c)).length;`;

test('the limit is two, on by default, stored per device, and counts God tier only', () => {
  const r = json(`
    const F = DA_TIER_FILTER, store = {};
    const mem = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = v; } };
    const fresh = F.loadCap(mem); F.saveCap(mem, false); const off = F.loadCap(mem); F.saveCap(mem, true);
    const gal = ocCand('mcu', 'Galactus'), odin = ocCand('mcu', 'Odin'), thanos = ocCand('mcu', 'Thanos'), thor = ocCand('mcu', 'Thor');
    const two = { a: gal, b: odin };
    return { cap: F.GOD_CAP, fresh, off, back: F.loadCap(mem), gods: F.godCount({ a: gal, b: odin, c: thor }),
      third: F.capBlocks(thanos, two), thirdOff: F.capBlocks(thanos, two, null, false), notGod: F.capBlocks(thor, two),
      replace: F.capBlocks(thanos, two, 'a'), again: F.capBlocks(gal, two), filtered: F.capFilter([thanos, thor], two).map(c => c.n) };
  `);
  assert.equal(r.cap, 2);
  assert.equal(r.fresh, true, 'on when the player never touched it');
  assert.equal(r.off, false);
  assert.equal(r.back, true);
  assert.equal(r.gods, 2, 'Thor is Super tier and does not count');
  assert.equal(r.third, true, 'a third God-tier character is blocked');
  assert.equal(r.thirdOff, false, 'switched off, nothing is blocked');
  assert.equal(r.notGod, false);
  assert.equal(r.replace, false, 'replacing one of the two God-tier members is fine');
  assert.equal(r.again, false, 'a member already in the lineup does not count against itself');
  assert.deepEqual(r.filtered, ['Thor']);
});

test('every CPU drafter keeps each rival lineup at two God-tier characters or fewer', () => {
  const r = json(`${GODS}
    const F = DA_TIER_FILTER, pool = getCands('mashup'), max = rs => Math.max(...rs.map(godsOf));
    const out = {};
    for (const on of [true, false]) {
      F.setCap(on);
      out[on ? 'on' : 'off'] = {
        stack: max(aiStackDraft('brawl', pool, 3)),
        even: max(aiDraft('brawl', pool, 4, rngFrom('even'))),
        hand: max(aiHandDraft('brawl', pool, 4, rngFrom('hand'), 40)),
        random: max(randomRosters('brawl', pool.filter(c => F.isGod(c)).concat(pool.slice(0, 40)), 3, rngFrom('rand'))),
      };
    }
    F.setCap(true);
    return out;
  `);
  for (const [k, n] of Object.entries(r.on)) assert.ok(n <= 2, k + ' fielded ' + n + ' God-tier characters');
  assert.ok(r.off.stack > 2 && r.off.random > 2, 'without the limit the CPU stacks God-tier characters, so the test bites');
});

test('CPU rosters under the limit still fill every position', () => {
  const r = json(`
    DA_TIER_FILTER.setCap(true);
    const sp = SPORTS.brawl, pool = getCands('mashup');
    const full = rs => rs.every(x => sp.pos.every(p => x[p.id]));
    return { stack: full(aiStackDraft('brawl', pool, 3)), even: full(aiDraft('brawl', pool, 4, rngFrom('x'))),
      hand: full(aiHandDraft('brawl', pool, 4, rngFrom('y'), 3)) };
  `);
  assert.deepEqual(r, { stack: true, even: true, hand: true });
});

test('Championship picker: God-tier cards stay visible but cannot be picked past the limit', () => {
  const r = json(`
    DA_TIER_FILTER.setCap(true);
    const gal = ocCand('mcu', 'Galactus'), odin = ocCand('mcu', 'Odin'), thanos = ocCand('mcu', 'Thanos');
    const sp = SPORTS.basketball, [p1, p2, p3] = sp.pos.map(p => p.id);
    const html = plistHTML({ sportKey: 'basketball', poolId: 'mcu', sel: p3, roster: { [p1]: gal, [p2]: odin }, taken: new Map(), query: 'Thanos', pickAct: 'c-pick' });
    const swap = plistHTML({ sportKey: 'basketball', poolId: 'mcu', sel: p2, roster: { [p1]: gal, [p2]: odin }, taken: new Map(), query: 'Thanos', pickAct: 'c-pick' });
    return { html, swap };
  `);
  assert.match(r.html, /disabled/);
  assert.match(r.html, /Max 2 God tier/);
  assert.doesNotMatch(r.swap, /Max 2 God tier/, 'replacing a God-tier member is allowed');
});

test('Dealt Hand never deals a God-tier card to a lineup at the limit, player or CPU', () => {
  const r = json(`${GODS}
    DA_TIER_FILTER.setCap(true);
    S.mode = 'deal'; S.tiers = DA_TIER_FILTER.normalize('all');
    const c = S.champ; c.poolId = 'mcu'; c.sport = 'basketball'; resetDraft();
    const gods = draftCands('mcu').filter(x => DA_TIER_FILTER.isGod(x));
    const sp = SPORTS.basketball; c.roster = { [sp.pos[0].id]: gods[0], [sp.pos[1].id]: gods[1] };
    ensureSharedDeck();
    // stack the deck with God-tier cards on top
    const rest = gods.slice(2).map(x => x.id);
    c.deck = c.deck.filter(id => !rest.includes(id)).concat(rest);
    const hands = []; for (let i = 0; i < 4; i++) { const h = drawSharedHand(c.roster); hands.push(h); discardDeckHand(c, h.map(x => x.id)); }
    const setAside = rest.filter(id => c.discard.includes(id)).length;
    c.discard = c.discard.filter(id => !rest.includes(id)); c.deck = c.deck.filter(id => !rest.includes(id)).concat(rest);
    const free = drawSharedHand({});
    S.mode = 'champ'; resetDraft();
    return { dealt: hands.flat().filter(x => DA_TIER_FILTER.isGod(x)).length, size: hands.map(h => h.length), freeGods: free.filter(x => DA_TIER_FILTER.isGod(x)).length, setAside };
  `);
  assert.equal(r.dealt, 0);
  assert.deepEqual(r.size, [3, 3, 3, 3]);
  assert.ok(r.setAside > 0, 'skipped God-tier cards go to the discard pile, not out of the game');
  assert.ok(r.freeGods > 0, 'a lineup below the limit is still dealt God-tier cards');
});

test('Head-to-Head: the host setting becomes a room rule, enforced on dealt hands and auto picks', () => {
  const r = json(`
    const F = DA_TIER_FILTER, sp = SPORTS.basketball;
    const gods = getCands('mcu').filter(x => F.isGod(x));
    const picks = [{ s: 'host', slot: sp.pos[0].id, cid: gods[0].id }, { s: 'guest', slot: sp.pos[0].id, cid: gods[5].id },
      { s: 'guest', slot: sp.pos[1].id, cid: gods[6].id }, { s: 'host', slot: sp.pos[1].id, cid: gods[1].id }];
    const room = cap => ({ code: 'ABCD', sport: 'basketball', poolId: 'mcu', firstSide: 'host', picks,
      rules: { style: 'hand', order: 'snake', ...(cap ? { godCap: 2 } : {}) } });
    // pick 4 in a snake belongs to the host, who holds two God-tier characters
    const side = sideForPick(4, room(true));
    let handGods = 0, openGods = 0;
    for (let k = 0; k < 1; k++) {
      handGods += h2hDealtHand(room(true), 4).filter(x => F.isGod(x)).length;
    }
    const auto = autoChoice({ ...room(true), rules: { ...room(true).rules, style: 'draft' } }, 'host');
    S.mode = 'h2h'; S.h2h.stage = 'room';
    S.h2h.contest = room(false); const oldRoom = activeGodCap();
    S.h2h.contest = room(true); const newRoom = activeGodCap();
    S.h2h.stage = 'setup'; S.mode = 'champ';
    return { side, handGods, autoGod: F.isGod(candById('mcu', auto.cid)), oldRoom, newRoom,
      blocked: F.capBlocks(gods[3], rosterOf(room(true), 'host'), null, true) };
  `);
  assert.equal(r.side, 'host');
  assert.equal(r.handGods, 0);
  assert.equal(r.autoGod, false);
  assert.equal(r.oldRoom, false, 'rooms made before the limit existed stay unlimited');
  assert.equal(r.newRoom, true);
  assert.equal(r.blocked, true);
  const src = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(src, /godCap: DA_TIER_FILTER\.GOD_CAP/, 'new rooms record the rule');
  assert.match(src, /throw \{code:'god_cap'\}/, 'the shared pick check refuses a third God-tier pick');
});

test('Campaign: on by default, locked with the rules, and enforced for the player and the CPU', () => {
  const r = json(`${GODS}
    const v = campaignDefault(), F = DA_TIER_FILTER;
    const gods = getCands('mashup').filter(x => F.isGod(x));
    const sp = SPORTS[v.sport];
    v.roster = { [sp.pos[0].id]: gods[0], [sp.pos[1].id]: gods[1] }; v.selected = sp.pos[2].id;
    const reason = campaignGodCapBlocks(gods[2], v);
    const legacy = loadCampaign().godCap;
    const st = campaignStageById(0);
    const cpu = campaignDraftLegalRoster(v.sport, st.rule, getCands('mashup'), () => 0.5, 0, 'cpu', { ...v, roster: {} });
    const cpuOff = campaignDraftLegalRoster(v.sport, st.rule, getCands('mashup'), () => 0.5, 0, 'cpu', { ...v, roster: {}, godCap: false });
    v.stageOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    const set = campaignSetGodCap(v, false);
    return { def: campaignDefault().godCap, legacy, reason, cpu: godsOf(cpu), cpuOff: godsOf(cpuOff), set, after: v.godCap, cleared: Object.keys(v.roster).length, order: v.stageOrder };
  `);
  assert.equal(r.def, true);
  assert.equal(r.legacy, true);
  assert.equal(r.reason, true);
  assert.ok(r.cpu <= 2, 'CPU fielded ' + r.cpu);
  assert.ok(r.cpuOff >= r.cpu);
  assert.equal(r.set, true);
  assert.equal(r.after, false);
  assert.equal(r.cleared, 0, 'changing the rule restarts the round-one draft');
  assert.equal(r.order, null, 'and redraws the challenges, since the limit decides which can fill two lineups');
});

test('the switch sits under the power tiers (next to the Campaign Draft Board) and hides when God tier is off', () => {
  const r = json(`
    const F = DA_TIER_FILTER;
    return {
      on: F.panelHTML({ tiers: 'all', scope: 'camp', cap: true }),
      off: F.panelHTML({ tiers: ['super', 'powered', 'normal'], scope: 'c', cap: true }),
      tap: F.panelHTML({ tiers: 'all', scope: 'tap' }),
      camp: renderCampaignSetup(),
    };
  `);
  assert.match(r.on, /God-tier limit/);
  assert.match(r.on, /data-act="godcap-toggle" data-scope="camp" data-v="1" aria-pressed="true"/);
  assert.doesNotMatch(r.off, /God-tier limit/, 'irrelevant with God tier switched off');
  assert.doesNotMatch(r.tap, /God-tier limit/, 'Tap One has no lineups');
  assert.ok(r.camp.indexOf('Draft Board') < r.camp.indexOf('God-tier limit'), 'Campaign shows it right after the Draft Board rule');
});

test('power surges cannot take a lineup past the limit', () => {
  const r = json(`
    const F = DA_TIER_FILTER; F.setCap(true);
    const thor = ocCand('mcu', 'Thor'), gal = ocCand('mcu', 'Galactus'), odin = ocCand('mcu', 'Odin');
    const free = variantOptions(thor, { a: thor, b: gal }).map(f => f.name);
    const full = variantOptions(thor, { a: thor, b: gal, c: odin }).map(f => f.name);
    F.setCap(false); const off = variantOptions(thor, { a: thor, b: gal, c: odin }).map(f => f.name); F.setCap(true);
    const sp = SPORTS.brawl;
    const v = { sport: 'brawl', roster: { [sp.pos[0].id]: thor, [sp.pos[1].id]: gal, [sp.pos[2].id]: odin }, surge: null, status: 'draft' };
    const rolls = new Set(); for (let i = 0; i < 40; i++) { const w = { ...v, surge: null }; const s = useVariantSurge(w, thor.id, 'cap-' + i); if (s) rolls.add(s.name); }
    return { free, full, off, rolls: [...rolls] };
  `);
  assert.ok(r.free.includes('King Thor'), 'with room under the limit the God-tier form is in the roll');
  assert.ok(!r.full.includes('King Thor'));
  assert.ok(r.off.includes('King Thor'));
  assert.ok(!r.rolls.includes('King Thor'), 'rolled ' + r.rolls.join(', '));
});

test('modes without lineups never apply the lineup limit (Tap One and the custom grid use draftGodCap)', () => {
  const r = json(`
    const out = {};
    for (const m of ['grid', 'gauntlet', 'tapone', 'champ']) { S.mode = m; out[m] = activeGodCap(); }
    S.mode = 'champ'; return out;
  `);
  assert.deepEqual(r, { grid: false, gauntlet: false, tapone: false, champ: true });
});
