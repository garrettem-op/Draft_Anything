/* Fight rule 14 (owner request 2026-12-27): teammates who share a bond hit harder and take less damage.
 * Run with: node --test tests/fight-chemistry.test.cjs */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const HARNESS = `const all=[...new Map(getCands('mashup').map(c=>[c.id,c])).values()],C=DA_FIGHT_CHEMISTRY,S=C.SETTINGS;
  const find=n=>{const c=all.find(x=>x.id===n)||all.find(x=>x.n===n);if(!c)throw new Error('no '+n);return c;};
  const SLOTS=['tk1','tk2','d1','d2','d3','bn','cmd'];
  const team=(...names)=>teamScore('brawl',Object.fromEntries(names.map((n,i)=>[SLOTS[i],n&&find(n)]).filter(x=>x[1])));
  const MK=['Goro','Jax','Scorpion','Sub-Zero','Liu Kang'],STARS=['Sephiroth','Cloud Strife','Illidan Stormrage','Bayonetta','Master Chief'];
  const fight=(a,b,seed)=>playGame('brawl',a,b,0,rngFrom(seed),true);`;
const run = (a, body) => JSON.parse(a.run(`JSON.stringify((()=>{${HARNESS}${body}})())`));
const app = loadApp();

test('the bonus grows with the number of fighters who share the bond, and tight beats broad', () => {
  const r = run(app, `const c=team(...MK).fightChem,edge=n=>team(...MK.slice(0,n)).fightChem.edges['games:goro']?.edge||0;
    return {top:C.activeBonds(c),steps:[1,2,3,4,5].map(edge),S,sorted:S.share.every((x,i,l)=>!i||x>=l[i-1])};`);
  assert.equal(r.top.length, 1, 'five of a kind use one bond, not a stack');
  assert.equal(r.top[0].name, 'Mortal Kombat');
  assert.equal(r.top[0].edge, r.S.tight);
  assert.equal(r.steps[0], 0);
  for (let i = 1; i < 5; i++) assert.ok(r.steps[i] > r.steps[i - 1], 'more members, more bonus');
  assert.ok(r.S.tight > r.S.broad && r.sorted);
});

test('heroes and villains bond across universes; support staff, observers, colors and the NBA do not', () => {
  const r = run(app, `const ids=n=>C.bondsOf(find(n),GROUPS,groupSizes()).map(b=>b.id);
    const v=team('Darth Vader','Lord Voldemort','Sauron','Thanos','Albert Wesker').fightChem;
    return {v:C.activeBonds(v),alfred:ids('Alfred Pennyworth'),yoda:ids('Yoda'),woo:ids('Jimmy Woo'),jordan:ids('Michael Jordan'),
      color:all.some(c=>C.bondsOf(c,GROUPS,groupSizes()).some(b=>b.id.startsWith('tag:')&&b.id!=='tag:sorcerers')),
      nba:all.filter(c=>c.pool==='nba').some(c=>C.bondsOf(c,GROUPS,groupSizes()).some(b=>b.id.startsWith('role:'))),broad:S.broad};`);
  assert.equal(r.v[0].name, 'All Villains');
  assert.equal(r.v[0].count, 5);
  assert.equal(r.v[0].edge, r.broad);
  for (const x of [r.alfred, r.woo]) assert.ok(!x.some(id => /^role:(hero|villain|antihero)$/.test(id)));
  assert.ok(r.yoda.includes('role:hero'), 'a guide who fights as a hero shares the Heroes bond');
  assert.equal(r.color, false);
  assert.equal(r.nba, false);
});

test('only the five fighters count; a Reinforcement shares the bond it belongs to and the Commander never does', () => {
  const r = run(app, `const four=team(...MK.slice(0,4),null,'Liu Kang','Shao Kahn').fightChem,out=team(...MK,'Jimmy Woo').fightChem;
    return {n:four.bonds[0].count,rein:four.edges['games:liu-kang'],cmd:four.edges[find('Shao Kahn').id]||null,outsider:out.edges[find('Jimmy Woo').id]||null};`);
  assert.equal(r.n, 4);
  assert.equal(r.rein.name, 'Mortal Kombat');
  assert.equal(r.cmd, null);
  assert.equal(r.outsider, null);
});

test('chemistry changes real fights in the bonded team\'s favor, and the same seed replays the same fight', () => {
  const r = run(app, `const wins=on=>{let w=0;for(let i=0;i<120;i++){const a=team(...MK),b=team(...STARS);if(!on){delete a.fightChem;delete b.fightChem;}w+=fight(a,b,'chem'+i).winner===0;}return w/120;};
    const a=team(...MK),b=team(...STARS);
    return {off:wins(false),on:wins(true),same:JSON.stringify(fight(a,b,'x'))===JSON.stringify(fight(a,b,'x')),
      strike:[C.strike(100,{edge:.25},null),C.strike(100,null,{edge:.25}),C.strike(100,null,null),C.strike(0,{edge:.25},null)]};`);
  assert.ok(r.on >= r.off + 0.1, `${r.off} to ${r.on}`);
  assert.equal(r.same, true);
  assert.deepEqual(r.strike, [125, 75, 100, 0]);
});

test('the line-up, results and battle report name the bond', () => {
  const r = run(app, `const a=team(...MK),b=team(...STARS);
    return {chips:linkChips(a),lobby:lobbyTeamHTML('brawl',Object.fromEntries(MK.map((n,i)=>[SLOTS[i],find(n)])),{})};`);
  assert.match(r.chips, /Mortal Kombat ×5: hit 25% harder, take 25% less/);
  assert.match(r.lobby, /lobby-bonds.*Mortal Kombat ×5/s);
});

test('rule 14 is a Version 2 fight rule for Battle Royale only', () => {
  assert.equal(run(loadApp({ search: '?researchPowers=0' }), `return team(...MK).fightChem??null;`), null);
  assert.equal(run(app, `return teamScore('basketball',randomRosters('basketball',getCands('games'),2,rngFrom('b'))[0]).fightChem??null;`), null);
});
