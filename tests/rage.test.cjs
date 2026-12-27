/* Rage (owner request 2026-12-27): the Hulk gets stronger as he is hurt, up to a cap.
 * Run with: node --test tests/rage.test.cjs */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const HARNESS = `const all=[...new Map(getCands('mashup').map(c=>[c.id,c])).values()],f=id=>all.find(c=>c.id===id);
  const hulk=f('mcu:hulk'),T=c=>teamScore('brawl',{d1:c});
  const trace=(a,b,seed)=>{const x=T(a),y=T(b);return DA_BRAWL_COMBAT.resolveBrawlCombat(x,y,[x.rating,y.rating],rngFrom(seed),{trace:true});};
  const wins=(a,b,n)=>{let w=0;for(let i=0;i<n;i++)w+=playGame('brawl',T(a),T(b),0,rngFrom('rage'+i),true).winner===0;return w/n;};`;
const run = (a, body) => JSON.parse(a.run(`JSON.stringify((()=>{${HARNESS}${body}})())`));
const app = loadApp();

test('stages rise as health falls, are capped, and scale the blow', () => {
  const r = run(app, `const R=DA_RAGE;return {at:[1,.75,.74,.5,.49,.25,.24,.01].map(x=>R.stageAt(x*100,100)),S:R.STAGES,
    strike:[R.strike(100,0,0),R.strike(100,3,0),R.strike(100,0,3),R.strike(0,3,0),R.strike(1,0,3)]};`);
  assert.deepEqual(r.at, [0, 0, 1, 1, 2, 2, 3, 3]);
  for (let i = 1; i < r.S.length; i++) assert.ok(r.S[i].hit > r.S[i - 1].hit && r.S[i].resist >= r.S[i - 1].resist);
  assert.deepEqual(r.strike, [100, 130, 85, 0, 1]);
});

test('only the Hulk and his forms have it', () => {
  const r = run(app, `const form=variantRoster({sport:'brawl',roster:{d1:hulk},surge:[{id:hulk.id,name:'World Breaker Hulk'}]}).d1;
    return {who:all.filter(DA_RAGE.has).map(c=>c.id),form:[form.n,DA_RAGE.has(form)]};`);
  assert.deepEqual(r.who, ['mcu:hulk']);
  assert.deepEqual(r.form, ['World Breaker Hulk', true]);
});

test('in a real fight his rage follows his health, never cools, and is reported', () => {
  const r = run(app, `return Array.from({length:12},(_,i)=>{const x=trace(hulk,f('mcu:thor'),'t'+i),h=x.sides[0].fighters[0];
    let low=1;const seen=[];for(const e of x.events){if(e.type==='hit'&&e.target===hulk.id&&e.hp>0)low=Math.min(low,e.hp/h.maxHp);if(e.type==='rage')seen.push([e.stage,DA_RAGE.stageAt(low,1),e.fighter]);}
    return {seen,end:h.rage,want:DA_RAGE.stageAt(low,1),thor:x.sides[1].fighters[0].rage??null};});`);
  assert.ok(r.some(x => x.end === 3));
  for (const x of r) {
    assert.equal(x.end, x.want);
    assert.equal(x.thor, null);
    x.seen.forEach(([s, w, id], i) => { assert.equal(s, w); assert.equal(id, 'mcu:hulk'); if (i) assert.ok(s > x.seen[i - 1][0]); });
  }
});

test('rage helps him but he can still be beaten', () => {
  const r = run(app, `const thor=f('mcu:thor'),thanos=f('mcu:thanos'),on=[wins(hulk,thor,200),wins(hulk,thanos,200)];
    const keep=DA_RAGE.WHO.splice(0),off=[wins(hulk,thor,200),wins(hulk,thanos,200)];DA_RAGE.WHO.push(...keep);return {on,off};`);
  assert.ok(r.on[0] > r.off[0] && r.on[1] > r.off[1], JSON.stringify(r));
  assert.ok(r.on[0] < 0.75 && r.on[1] < 0.55, JSON.stringify(r));
});

test('it is a Version 2 fight rule', () => {
  const r = run(loadApp({ search: '?researchPowers=0' }), `const x=trace(hulk,f('mcu:thor'),'v1');return {rage:x.events.filter(e=>e.type==='rage').length,field:'rage' in x.sides[0].fighters[0]};`);
  assert.deepEqual(r, { rage: 0, field: false });
});
