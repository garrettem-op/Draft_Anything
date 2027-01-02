// Troops against heroes and what makes an army stronger on the day (owner direction, 2026-12-30).
const test=require('node:test');
const assert=require('node:assert/strict');
const {loadApp}=require('./helpers/option-c-app-harness.cjs');
const app=loadApp();
app.run(`
  // One blow by side 0's first hero on side 1's first hero, with the defending company cut to \`standing\` first.
  // Returns the health the soldiers take on top of a 1-point power blow. Same dice every time.
  function pressCase(o={}){
    // The characters a case puts in by hand stay out of the draw, so nobody is on the field twice.
    const cast=['Alfred Pennyworth','Manwë','Han Solo'],pool=getCands('mashup').filter(c=>!cast.includes(c.name||c.n)),teams=randomRosters('brawl',pool,2,rngFrom(4)).map(r=>teamScore('brawl',r));
    const force=id=>structuredClone(armyCatalog.find(f=>f.id===id));
    teams.forEach(t=>{t.rows.find(r=>r.pos.coach).fit=70;t.fightChem={edges:{},bonds:[]};});
    const target=teams[1].rows.find(r=>r.cand&&!r.pos.coach&&!r.pos.bench);
    if(o.target)target.cand=ocCand(...o.target);
    if(o.lead)teams[0].rows.find(r=>r.pos.coach).fit=o.lead;
    if(o.mate)teams[0].rows.find(r=>r.pos.id==='d3').cand=ocCand(...o.mate);
    if(o.bond)for(const r of teams[0].rows)if(r.cand)teams[0].fightChem.edges[r.cand.id]={edge:o.bond};
    const army=DA_ARMY_BATTLE.startBattle([force(o.army||'rebel-troopers'),force('putty-patrol')],teams,DA_ARMY_BATTLE.fields[2],()=>0.6);
    const a={id:teams[0].rows.find(r=>r.cand).cand.id,side:0,fit:80,guardTier:1},hero={id:target.cand.id,side:1,fit:80,guardTier:o.guard||1,hp:o.hp||400,maxHp:400};
    // Everyone but \`standing\` soldiers of the target's company is gone (a blast that reaches the company).
    const units=()=>army.report().states[1].companies.find(c=>c.id===hero.id).units;
    const cut=units()-(o.standing||0);
    if(cut>0)army.strike(a,hero,cut*4,'physical',false,{secondary:true,area:true});
    army.strike(a,hero,1,'psychic',false);
    return {taken:army.press(0,hero,1),units:units(),toll:army.report().toll[0]};
  }
`);
const press=o=>JSON.parse(app.run('JSON.stringify(pressCase('+JSON.stringify(o||{})+'))'));
const NORMAL=['dc','Alfred Pennyworth'],GOD=['lotr','Manwë'];
const tier=ref=>app.run(`DA_TIER_FILTER.tierOf(ocCand(${JSON.stringify(ref[0])},${JSON.stringify(ref[1])}))`);

test('soldiers who break through wear a hero down and can finish them',()=>{
  assert.equal(tier(NORMAL),'normal');
  const open=press({target:NORMAL});
  assert.ok(open.taken>0);
  assert.equal(open.toll.damage,open.taken);
  assert.ok(open.taken<=400*app.run('DA_ARMY_BATTLE.TROOPS.cap'),'one exchange is capped');
  const last=press({target:NORMAL,hp:2});
  assert.equal(last.taken,1,'never more than the health that is left');
  assert.equal(last.toll.finished,1);
});
test('a hero whose own company still holds the line is safe from a front attack',()=>{
  assert.equal(press({target:NORMAL,standing:999,army:'last-alliance'}).taken,0);
});
test('Super heroes take less and God tier heroes are immune',()=>{
  const share=app.run('DA_ARMY_BATTLE.TROOPS.tier');
  assert.ok(share.super>0&&share.super<share.powered);
  assert.equal(tier(GOD),'god');
  assert.equal(press({target:GOD}).taken,0);
  // The share is read by tier alone: the same hero with a Super share loses less.
  const full=press({target:NORMAL}).taken;
  app.run('DA_ARMY_BATTLE.TROOPS.tier.normal=DA_ARMY_BATTLE.TROOPS.tier.super');
  try{assert.ok(press({target:NORMAL}).taken<full);}finally{app.run('DA_ARMY_BATTLE.TROOPS.tier.normal=1');}
});
test('a tougher body than the troops\' weapon can pierce costs them, but does not stop them',()=>{
  const soft=press({target:NORMAL,guard:1}).taken,hard=press({target:NORMAL,guard:4}).taken;
  assert.ok(hard<soft&&hard>0,soft+' then '+hard);
});
test('the Commander, comrades and a bonded team each make the army stronger',()=>{
  // A weak weapon keeps every case under the cap.
  const base={target:NORMAL,guard:4},plain=press(base).taken;
  assert.ok(press({...base,lead:95}).taken>plain,'a strong leader');
  assert.ok(press({...base,lead:40}).taken<plain,'a weak leader');
  assert.ok(press({...base,mate:['starwars','Han Solo']}).taken>plain,'a comrade');
  assert.ok(press({...base,bond:.25}).taken>plain,'a bonded team');
});
test('every comrade named is on the roster and no rival is a comrade',()=>{
  const bad=JSON.parse(app.run(`JSON.stringify((()=>{const all=getCands('mashup'),ids=new Set(all.map(c=>c.id)),groups=new Set(all.flatMap(c=>c.g||[])),out=[];
    for(const [army,s] of Object.entries(DA_ARMY_COMMAND.COMRADES)){const f=armyCatalog.find(x=>x.id===army);if(!f)out.push(army);
      for(const i of s.ids||[])if(!ids.has(i))out.push(i);for(const g of s.groups||[])if(!groups.has(g))out.push(g);
      for(const c of all)if(DA_ARMY_COMMAND.comrade(f,c)&&DA_ARMY_COMMAND.relation(f,c.id).kind==='rival')out.push(army+' '+c.id);
      if(!all.some(c=>DA_ARMY_COMMAND.comrade(f,c)))out.push(army+' has nobody');}
    return out;})())`));
  assert.deepEqual(bad,[]);
});
test('armies with a number in their name keep it, and the catalog matches the profiles',()=>{
  const units=JSON.parse(app.run('JSON.stringify(Object.fromEntries(armyCatalog.map(f=>[f.id,f.deployment.units])))'));
  assert.equal(units['crazy-88'],88);
  assert.equal(units['spartans-300-film'],300);
  for(const [id,n] of Object.entries(units))assert.equal(require('../army-beta/profiles/'+id+'.json').deployment.units,n,id);
});
