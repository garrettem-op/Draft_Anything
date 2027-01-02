/* Fight rule 15 (owner request 2026-12-27): healers and regenerating characters restore a little health every round.
 * Run with: node --test tests/steady-healing.test.cjs */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const HARNESS = `const all=[...new Map(getCands('mashup').map(c=>[c.id,c])).values()],S=DA_BRAWL_COMBAT.STEADY;
  const find=n=>{const c=all.find(x=>x.id===n)||all.find(x=>x.n===n);if(!c)throw new Error('no '+n);return c;};
  const SLOTS=['tk1','tk2','d1','d2','d3','bn','cmd'];
  const team=(...names)=>teamScore('brawl',Object.fromEntries(names.map((n,i)=>[SLOTS[i],n&&find(n)]).filter(x=>x[1])));
  const FOES=team('Conan','John Rambo','John Wick','Jason Bourne','Ellen Ripley');
  const fight=(a,b,seed)=>DA_BRAWL_COMBAT.resolveBrawlCombat(a,b,[a.rating,b.rating],rngFrom(seed),{trace:true});
  const trickles=r=>r.events.filter(e=>e.type==='trickle'&&e.side===0);`;
const app = loadApp();
const run = body => JSON.parse(app.run(`JSON.stringify((()=>{${HARNESS}${body}})())`));

test('a healer gives every wounded teammate a little health each round, but not itself', () => {
  const r = run(`const t=team('Conan','John Rambo','Madam Poppy Pomfrey','Jason Bourne','John Wick'),nurse=find('Madam Poppy Pomfrey').id;
    const x=fight(t,team('Blade','John Wick','Ellen Ripley','Jason Bourne','Neo'),'nurse'),max=Object.fromEntries(x.sides[0].fighters.map(f=>[f.id,f.maxHp]));
    return {S,nurse,max,list:trickles(x),mended:x.sides[0].fighters.find(f=>f.id===nurse).mended};`);
  assert.ok(r.list.length >= 2, 'more than one round of healing');
  assert.ok(r.list.every(e => e.round >= r.S.firstRound && e.by.includes('Madam Poppy Pomfrey')));
  assert.equal(new Set(r.list.map(e => e.round)).size, r.list.length, 'once a round');
  assert.ok(r.list.some(e => e.healed.length > 1), 'every wounded teammate, not only the worst off');
  let total = 0;
  for (const h of r.list.flatMap(e => e.healed)) {
    assert.notEqual(h.fighter, r.nurse); assert.ok(h.hp <= r.max[h.fighter]);
    assert.ok(h.amount <= Math.round(r.max[h.fighter] * r.S.heal)); total += h.amount;
  }
  assert.equal(r.mended, total, 'the report credits the healer with exactly what was healed');
});

test('a regenerating character recovers on its own; one whose healing takes hours does not', () => {
  const r = run(`const one=n=>{const x=fight(team(n),team('Blade'),'regen'),f=x.sides[0].fighters[0];return {n:trickles(x).length,by:trickles(x).flatMap(e=>e.by),got:f.regenerated,mended:f.mended}};
    return {wolverine:one('Wolverine'),deadpool:one('Deadpool'),conan:one('Conan'),cap:one('Captain America'),missing:Object.entries(DA_REGENERATION.WHO).flatMap(([p,l])=>l.filter(n=>{const [b,f]=n.split('|');return !getCands(p).some(c=>c.n===b)||f&&!CAMPAIGN_VARIANTS[p+':'+b].some(v=>v.name===f)})),
      form:DA_REGENERATION.has({pool:'mcu',n:'Some form',variantBase:'Wolverine'}),formOnly:[DA_REGENERATION.has({pool:'mcu',n:'Extremis Killian',variantBase:'Aldrich Killian'}),DA_REGENERATION.has({pool:'mcu',n:'Aldrich Killian'})]};`);
  for (const k of ['wolverine', 'deadpool']) { assert.ok(r[k].got > 0, k); assert.deepEqual(r[k].by, []); assert.equal(r[k].mended, 0); }
  assert.deepEqual(r.missing, [], 'every listed character is on the roster'); assert.equal(r.form, true, 'forms are included'); assert.deepEqual(r.formOnly, [true, false], 'a form can regenerate when the regular character does not');
  for (const k of ['conan', 'cap']) assert.deepEqual(r[k], { n: 0, by: [], got: 0, mended: 0 });
});

test('a healing Reinforcement trickles too, and a stack of healers is capped', () => {
  const r = run(`const bench=fight(team('Conan','John Rambo','John Wick','Jason Bourne','Ellen Ripley','Katara'),FOES,'bench');
    const names=['Wolverine','Katara','Elrond','Rey','Aerith Gainsborough'];
    const x=fight(team(...names),team('Omni-Man','Hulk','Thor','Superman','Wonder Woman'),'stack'),max=Object.fromEntries(x.sides[0].fighters.map(f=>[f.id,f.maxHp]));
    return {S,bench:trickles(bench).map(e=>e.by),healed:bench.sides[0].support.healed,share:trickles(x).flatMap(e=>e.healed.map(h=>(h.amount-.5)/max[h.fighter]))};`);
  assert.ok(r.bench.length && r.bench.every(by => by.join() === 'Katara') && r.healed > 0);
  assert.ok(r.share.length && r.share.every(s => s <= r.S.cap));
});

test('damage still outpaces healing: teams made only of healers and regenerators finish well inside the round limit', () => {
  const r = run(`const H=all.filter(c=>{const t=characterAbilityTags(c)||[];return t.includes('heals-others')||DA_REGENERATION.has(c)});
    let most=0;const rng=rngFrom('all-healers');for(let i=0;i<40;i++){const s=H.slice().sort(()=>rng()-.5),p=k=>s[k%s.length];
      const mk=o=>teamScore('brawl',Object.fromEntries(SLOTS.slice(0,5).map((k,j)=>[k,p(o+j)])));
      const a=mk(0),b=mk(5);most=Math.max(most,DA_BRAWL_COMBAT.resolveBrawlCombat(a,b,[a.rating,b.rating],rngFrom('h'+i)).rounds);}
    return {n:H.length,most};`);
  assert.ok(r.n >= 10); assert.ok(r.most <= 45, 'longest fight: ' + r.most);
});

test('with the Version 2 rules off nothing trickles', () => {
  const r = run(`DA_RESEARCH_MOVES.setEnabled(false);const x=fight(team('Wolverine','Katara','Conan'),FOES,'off');DA_RESEARCH_MOVES.setEnabled(true);
    return {n:x.events.filter(e=>e.type==='trickle').length,field:'mended' in x.sides[0].fighters[0]};`);
  assert.deepEqual(r, { n: 0, field: false });
});
