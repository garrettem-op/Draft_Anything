// Campaign highlights (data/campaign-highlights.js): what the log counts and what the screens say.
const test = require('node:test'), assert = require('node:assert/strict');
const H = require('../data/campaign-highlights.js');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const get = (v, key) => H.highlights(v).find(x => x.key === key);

function finished(extra = {}) {
  const v = { sport: 'brawl', step: 0, attempts: {}, history: [] };
  H.ensure(v);
  const fight = (win, o = {}) => H.fight(v, { win, cleared: win, rival: 'The Rival', us: win ? 7 : 2, them: win ? 3 : 7, rating: 100, rounds: 8, army: 'Spartans', team: [['mcu:hulk', '']], scored: [['mcu:hulk', 'Hulk', 500, '']], ...o });
  for (let i = 0; i < 10; i++) {
    v.step = i;
    if (i === 4) { H.edit(v); H.edit(v); fight(false, { rounds: 21, army: 'Rohirrim', rival: 'The Wall' }); }
    if (i === 6) { H.edit(v); fight(true, { rating: 130.44, us: 7, them: 6, team: [['mcu:thor', 'King Thor']], scored: [['mcu:thor', 'King Thor', 900, 'King Thor'], ['mcu:hulk', 'Hulk', 10, '']] }); }
    else fight(true);
    v.attempts[i] = i === 4 ? 2 : 1;
    v.history.push({ name: 'Round ' + (i + 1), score: i === 6 ? '7–6' : '7–3' });
  }
  v.step = 10;
  return Object.assign(v, extra);
}

test('the highlights add up to what happened', () => {
  const v = finished();
  assert.equal(get(v, 'best-team').value, '130.4 rating');
  assert.deepEqual(get(v, 'best-team').team, [['mcu:thor', 'King Thor']]);
  assert.equal(get(v, 'top-scorer').value, 'Hulk');
  assert.match(get(v, 'top-scorer').text, /^5,010 damage/);
  assert.equal(get(v, 'narrowest').value, '7–6');
  assert.match(get(v, 'narrowest').text, /Round 7/);
  assert.equal(get(v, 'army').value, 'Spartans');
  assert.match(get(v, 'army').text, /10 battles and won every one/);
  assert.equal(get(v, 'longest').value, '21 rounds');
  assert.match(get(v, 'longest').text, /went down to The Wall/);
  assert.equal(get(v, 'edits').value, '0.3 per win');
  assert.match(get(v, 'edits').text, /3 changes in all.*Round 5: 2 edits/);
  assert.equal(get(v, 'toughest').value, 'Round 5');
  assert.equal(get(v, 'first-try').value, '9 of 10');
  assert.equal(get(v, 'surges'), undefined, 'nothing is said about surges that were not used');
  assert.ok(H.highlights(v).every(h => h.note === ''));
});

test('a Campaign begun before the log says which challenges it counted', () => {
  const v = { sport: 'brawl', step: 3, attempts: { 0: 1, 1: 1, 2: 1, 3: 2 }, history: Array.from({ length: 3 }, (_, i) => ({ name: 'R' + i, score: '7–5' })) };
  assert.equal(H.ensure(v).from, 4, 'the challenge under way was only partly seen');
  H.edit(v); v.history.push({ name: 'R3', score: '7–4' }); v.step = 4;
  H.edit(v); v.history.push({ name: 'R4', score: '7–4' }); v.step = 5;
  assert.equal(get(v, 'edits').value, '1.0 per win');
  assert.match(get(v, 'edits').note, /from challenge 5 on/);
  assert.equal(get(v, 'narrowest').note, '', 'scores were always saved');
  const old = { sport: 'soccer', step: 10, attempts: {}, history: Array.from({ length: 10 }, (_, i) => ({ name: 'R' + i, score: '2–1' })) };
  assert.deepEqual(H.highlights(old).map(h => h.key), ['narrowest', 'first-try'], 'a Campaign finished earlier only tells what it saved');
});

test('time counts while playing, not while away', () => {
  const v = { step: 0, attempts: {} };
  H.pause(); H.clock(v, true, 1000); H.clock(v, true, 61000);
  assert.equal(v.stats.ms, 60000);
  H.clock(v, true, 61000 + 3 * 3600000);
  assert.equal(v.stats.ms, 60000 + H.IDLE, 'a long silence counts as the idle limit');
  const before = v.stats.ms;
  H.pause(); H.clock(v, true, 9e8); H.clock(v, false, 9e8 + 1000);
  assert.equal(v.stats.ms, before);
});

test('the selection varies, opens with the best team and leaves the rest for "view more"', () => {
  const list = H.highlights(finished()), seen = new Set();
  for (let seed = 1; seed < 30; seed++) {
    const { first, more } = H.pick(list, seed);
    assert.equal(first.length, 4); assert.equal(first[0].key, 'best-team');
    assert.deepEqual([...first, ...more].map(x => x.key).sort(), list.map(x => x.key).sort());
    seen.add(first.map(x => x.key).join());
  }
  assert.ok(seen.size > 8);
});

test('a real Campaign fight is logged and changes nothing about the result', () => {
  const play = off => JSON.parse(loadApp().run(`JSON.stringify((()=>{
    ${off ? 'window.DA_CAMPAIGN_STATS=undefined;DA_CAMPAIGN_STATS=undefined;' : ''}
    S.mode='champ';S.champ.campaignMode=true;S.campaign={...campaignDefault(),sport:'basketball',seed:'fixed'};const v=S.campaign;
    v.stageOrder=CAMPAIGN_STAGES.map((_,i)=>i);v.status='draft';const st=campaignStage();campaignSnakeOpponent(v,st);
    for(const p of campaignSlots(v.sport,st.rule)){const taken=new Set(Object.values(v.roster).map(c=>c.id));
      const c=campaignBoardPool(v,st).find(c=>!taken.has(c.id)&&!campaignPlayerPickBlocked(c,v,st.rule)&&campaignPickAllowed(c,st.rule,p,'player',v));if(c){v.roster[p.id]=c;campaignSnakeOpponent(v,st);}}
    campaignPlay();return {result:v.result,stats:v.stats||null,ids:Object.values(v.roster).map(c=>c.id)};})())`));
  const on = play(false), off = play(true);
  assert.ok(on.result, 'the fight did not resolve');
  assert.deepEqual(on.result, off.result);
  const [f] = on.stats.fights;
  assert.equal(f.win, on.result.win); assert.equal(f.us, on.result.ourPoints); assert.equal(f.them, on.result.theirPoints);
  assert.deepEqual(f.team.map(x => x[0]), on.ids);
  assert.equal(f.scored.reduce((n, r) => n + r[2], 0), on.result.ourPoints, 'the scorers must add up to the score');
});
