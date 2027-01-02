'use strict';
/* Armies on or off (owner request 2026-12-30). On by default; off means nobody in the game brings an army, in the
   season modes, Campaign and Head-to-Head, and nothing asks the player to pick one. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const app = loadApp();
const json = src => JSON.parse(app.run(`JSON.stringify((() => { ${src} })())`));
const ROSTER = `const full = n => randomRosters('brawl', getCands('mcu'), 1, rngFrom('armies-' + n))[0];`;

test('the switch shows for Battle Royale only, is on by default, and locks once a campaign is under way', () => {
  const r = json(`
    const on = S.armies, brawl = armySwitch('c', 'brawl'), hoops = armySwitch('c', 'basketball');
    const v = S.campaign = { ...campaignDefault(), sport: 'brawl' };
    const open = armySwitch('camp', 'brawl'), changed = campaignSetArmies(v, false), again = campaignSetArmies(v, false);
    saveCampaign(); const kept = loadCampaign().armies; campaignReset(); const afterRestart = S.campaign.armies;
    S.campaign.status = 'draft'; const locked = campaignSetArmies(S.campaign, true), lockedHTML = armySwitch('camp', 'brawl');
    return { on, brawl, hoops, open, changed, again, kept, afterRestart, locked, lockedHTML, fresh: campaignDefault().armies };
  `);
  assert.equal(r.on, true);
  assert.match(r.brawl, /data-act="armies-toggle"[^>]*data-v="1" aria-pressed="true"/);
  assert.equal(r.hoops, '');
  assert.doesNotMatch(r.open, /disabled/);
  assert.deepEqual([r.fresh, r.changed, r.again, r.kept, r.afterRestart, r.locked], [true, true, false, false, false, false]);
  assert.match(r.lockedHTML, /disabled/);
});

test('season modes: on asks for an army, off plays at once with no army on any team', () => {
  const r = json(`${ROSTER}
    const out = {};
    for (const mode of ['champ', 'deal']) for (const on of [true, false]) {
      S.mode = mode; S.armies = on; armySelection = null;
      Object.assign(S.champ, { sport: 'brawl', poolId: 'mcu', campaignMode: false, stage: 'draft', format: 'quick', opps: 3, ai: null, result: null, roster: full(1) });
      runChampionship();
      const teams = S.champ.result?.teams || [];
      out[mode + on] = { asked: armySelection?.kind || null, stage: S.champ.stage, teams: teams.length, armies: teams.filter(t => t.score.armyId).length };
    }
    S.armies = true; armySelection = null; S.mode = 'champ';
    return out;
  `);
  for (const mode of ['champ', 'deal']) {
    assert.equal(r[mode + 'true'].asked, 'season');
    assert.equal(r[mode + 'false'].asked, null);
    assert.equal(r[mode + 'false'].stage, 'results');
    assert.ok(r[mode + 'false'].teams > 1);
    assert.equal(r[mode + 'false'].armies, 0);
  }
});

test('Campaign: off skips the army screen, the item still rolls, and the fight has no armies', () => {
  const r = json(`${ROSTER}
    const start = on => { const v = S.campaign = { ...campaignDefault(), sport: 'brawl', teamName: 'Toggle', seed: 'armies-toggle', armies: on };
      v.stageOrder = campaignNewOrder('brawl'); v.status = 'draft'; armySelection = null; itemSelection = null;
      // The order is drawn at random, and some challenges (Short-Handed, two bosses) do not fit the full teams below. Always open with The Fast Lane.
      v.stageOrder = [0, ...v.stageOrder.filter(id => id !== 0)].slice(0, 9).concat(v.stageOrder.at(-1));
      const two = randomRosters('brawl', getCands('mcu'), 2, rngFrom('armies-camp')); v.roster = two[0];
      campaignReady = () => true; campaignQualified = () => true; campaignCheckExhaustion = () => false;
      campaignSnakeOpponent = () => ({ roster: two[1], tactic: CAMPAIGN_TACTICS?.[0] }); return v; };
    start(true); campaignPlay(); const asked = armySelection?.kind || null;
    const v = start(false); const teams = [], play = playGame;
    playGame = (...a) => { const g = play(...a); teams.push([a[1].armyId || null, a[2].armyId || null, !!g.combat.army, a[1].item?.id || null]); return g; };
    campaignPlay(); const skipped = armySelection, item = itemSelection;
    const benched = v.roster.cmd.id;
    itemPickSlot = 'cmd'; const cmdScreen = itemChoices('item-select', 'power-stone', v.roster, { armies: false });
    itemPickSlot = 'd1'; const heroScreen = itemChoices('item-select', 'power-stone', v.roster, { armies: false }); itemPickSlot = null;
    if (item) { itemSelection = null; campaignPlay(item.armyId, item.field, item.cpuId, { hero: null }); }
    playGame = play;
    return { asked, skipped, rolled: !!item, status: v.status, teams, cmdScreen, heroScreen, benched };
  `);
  assert.equal(r.asked, 'campaign');
  assert.equal(r.skipped, null);
  assert.equal(r.rolled, true);
  assert.equal(r.status, 'results');
  assert.ok(r.teams.length >= 1);
  for (const [a, b, army, item] of r.teams) { assert.equal(a, null); assert.equal(b, null); assert.equal(army, false); assert.ok(item); }
  // Without armies the Commander never fights, so the item screen will not take them.
  assert.match(r.cmdScreen, /stays on the bench/);
  assert.match(r.cmdScreen, /data-hero="[^"]+" disabled>Lock in/);
  assert.match(r.heroScreen, /data-hero="[^"]+" >Lock in/);
  assert.doesNotMatch(r.heroScreen, /On the Commander/);
});

test('the CPU never gives an item to its Commander when there are no armies', () => {
  const n = json(`${ROSTER}
    let bad = 0;
    for (let i = 0; i < 6; i++) { const mine = teamScore('brawl', full('cpu' + i)), foe = full('foe' + i), cmd = mine.rows.find(r => r.pos.coach).cand.id;
      for (const item of DA_ITEMS.CATALOG) if (DA_ITEMS.cpuEquip(item.id, mine.rows, foe, { army: false }).hero === cmd) bad++; }
    return bad;
  `);
  assert.equal(n, 0);
});

test('Head-to-Head: the host sets the rule, an armies-off room goes from abilities to items, old rooms keep armies', async () => {
  const play = async rules => {
    const host = loadApp(), guest = loadApp(), devices = { h: host, g: guest };
    const picks = JSON.parse(host.run(`(()=>{const pool=getCands('mcu'),picks=[];SPORTS.brawl.pos.forEach((p,i)=>{picks.push({s:'host',slot:p.id,cid:pool[i*2].id});picks.push({s:'guest',slot:p.id,cid:pool[i*2+1].id});});return JSON.stringify(picks);})()`));
    let d = { id: 'armies-room', code: 'ABCDE', sport: 'brawl', poolId: 'mcu', status: 'powers', host: 'h', guest: 'g', names: { host: 'Home', guest: 'Away' }, picks, surges: {}, powerReady: {}, rules };
    let release = () => {};
    const ref = { get: async () => ({ data: () => d }), update: async x => { d = { ...d, ...JSON.parse(JSON.stringify(x)) }; }, acquire: async () => ({ acquired: true, release }) };
    for (const [uid, a] of Object.entries(devices)) a.run(`(ref,uid,id)=>{S.cap.db={doc:()=>ref};S.cap.uid=uid;S.h2h.cid=id;}`)(ref, uid, d.id);
    const call = (uid, code, ...args) => { devices[uid].run(`d=>{S.h2h.contest=d;}`)(d); return devices[uid].run(code)(...args); };
    return { call, get d() { return d; }, picks };
  };
  const ready = /async function (\w+)\([^)]*\)\s*\{(?:(?!async function)[\s\S])*?powerReady:ready/.exec(require('node:fs').readFileSync(require('node:path').join(__dirname, '../index.html'), 'utf8'))[1];
  const old = await play({ upsets: 'off' });
  await old.call('h', `()=>${ready}()`); assert.equal(old.d.status, 'powers');
  await old.call('g', `()=>${ready}()`); assert.equal(old.d.status, 'armies');

  const off = await play({ upsets: 'off', armies: false });
  await off.call('h', `()=>${ready}()`); await off.call('g', `()=>${ready}()`);
  assert.equal(off.d.status, 'items');
  assert.ok(off.d.itemRolls.host && off.d.itemRolls.guest);
  assert.match(await off.call('h', `()=>renderRoom()`), /No armies/);
  await off.call('h', `h=>pickH2HItem(h)`, off.picks.find(p => p.s === 'host' && p.slot === 'd1').cid);
  await off.call('g', `()=>pickH2HItem(null)`);
  assert.equal(off.d.status, 'complete');
  assert.equal(off.d.armies, undefined);
  const one = await off.call('h', `()=>renderH2HResult(S.h2h.contest)`), two = await off.call('g', `()=>renderH2HResult(S.h2h.contest)`);
  const report = x => x.match(/<section class="panel item-report"[\s\S]*?<\/section>/)[0];
  assert.equal(report(one), report(two), 'both devices replay the same fight, items included');
  assert.doesNotMatch(one, /casualties/);

  // The room rule is only written for a Battle Royale with the switch off.
  const rules = async (on, sport) => { const a = loadApp(); let doc = null;
    a.run(`(db)=>{S.cap.db=db;S.cap.uid='h';openRoom=()=>{};S.armies=${on};S.h2h.form.sport='${sport}';S.h2h.form.poolId='mcu';}`)({ collection: () => ({ add: async x => { doc = x; return { id: 'x' }; } }) });
    await a.run(`()=>createContest()`)(); return doc.rules.armies; };
  assert.equal(await rules(true, 'brawl'), undefined);
  assert.equal(await rules(false, 'brawl'), false);
  assert.equal(await rules(false, 'basketball'), undefined);
});
