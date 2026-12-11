// V3 hero move effects (PR #772) against real armies: backline beams, area blasts and mind control.
const test=require('node:test');
const assert=require('node:assert/strict');
const {loadApp}=require('./helpers/option-c-app-harness.cjs');
const app=loadApp();
app.run(`
  function armyCase(spec,seed,armies,fieldIndex){
    const A=ocTeam('brawl',spec,'nba'),B=ocTeam('brawl',{},'muppets');
    A.armyId=armies[0];B.armyId=armies[1];A.armyField=DA_ARMY_BATTLE.fields[fieldIndex];
    const calls=[],real=DA_ARMY_BATTLE.startBattle,realRes=DA_BRAWL_COMBAT.resolveBrawlCombat;let events=null;
    DA_BRAWL_COMBAT.resolveBrawlCombat=(a,b,r,rng,o={})=>{const out=realRes(a,b,r,rng,o.probe?o:{...o,trace:true});if(!o.probe)events=out.events;return out;};
    DA_ARMY_BATTLE.startBattle=(...args)=>{
      const army=real(...args),strike=army.strike;
      const snap=()=>army.report().states.map(s=>Object.fromEntries(s.companies.map(c=>[c.id,c.units])));
      army.strike=(attacker,target,damage,domain,finisher,effect={})=>{
        const before=snap(),out=strike(attacker,target,damage,domain,finisher,effect),after=snap();
        const role=army.report().states[target.side].companies.find(c=>c.id===target.id)?.role;
        calls.push({effect:{...effect},damage,out,role,tside:target.side,target:target.id,lost:before[target.side][target.id]-after[target.side][target.id],units:before[target.side][target.id]});
        return out;
      };
      return army;
    };
    let g;
    try{g=playGame('brawl',A,B,0,rngFrom(seed),true);}finally{DA_ARMY_BATTLE.startBattle=real;DA_BRAWL_COMBAT.resolveBrawlCombat=realRes;}
    return JSON.stringify({calls,events,fighters:g.combat.sides.map(s=>s.fighters.map(f=>({id:f.id,name:f.name,kos:f.kos,koBy:f.koBy}))),kos:g.combat.sides.map(s=>s.kos)});
  }
`);
const run=(spec,seed,armies=['rebel-troopers','spartans-300-film'],field=3)=>JSON.parse(app.run(`armyCase(${JSON.stringify(spec)},${JSON.stringify(seed)},${JSON.stringify(armies)},${field})`));

test('a backline beam reaches the rear hero without costing that hero\'s troops',()=>{
  let seen=0;
  for(let n=1;n<=40;n++){
    const r=run({d2:['dc','Darkseid']},'v3-mech-backline-'+n);
    for(const c of r.calls)if(c.effect.backline&&c.role!=='commander'&&c.role!=='troops'){seen++;assert.equal(c.lost,0,'backline hit cost troops in seed '+n);assert.ok(c.out>=0);}
  }
  assert.ok(seen>0,'no backline hit reached an army hero');
});

test('an area blast still meets the troops\' defences: a holding phalanx wards part of the loss',()=>{
  let secondary=0,reduced=0;
  for(let n=1;n<=40&&secondary<5;n++){
    const r=run({d2:['games','Bowser']},'v3-mech-area-'+n,['rebel-troopers','spartans-300-film'],3);
    for(const c of r.calls)if(c.effect.secondary&&c.effect.area&&c.role!=='commander'&&c.role!=='troops'){
      secondary++;
      const raw=Math.floor(c.damage/4),warded=raw-Math.floor(raw*.30);
      if(c.units>=8){assert.equal(c.lost,Math.min(c.units,warded),'ward applies to an area loss');if(warded<raw)reduced++;}
    }
  }
  assert.ok(secondary>0,'no secondary area impact found');
  assert.ok(reduced>0,'the phalanx never warded an area loss');
});

test('a friendly-fire knockout is credited to the side that controls the hero',()=>{
  let checked=0;
  for(let n=1;n<=60&&!checked;n++){
    const r=run({d2:['dc','Gorilla Grodd']},'v3-mech-control-'+n,['rebel-troopers','spartans-300-film'],3);
    const ko=(r.events||[]).find(e=>e.type==='hit'&&e.friendlyFire&&e.ko);
    if(!ko)continue;
    checked++;
    const victimSide=r.fighters.findIndex(s=>s.some(f=>f.id===ko.target));
    const victim=r.fighters[victimSide].find(f=>f.id===ko.target);
    assert.equal(victim.koBy,ko.controller);
    const controller=r.fighters[1-victimSide].find(f=>f.name===ko.controller);
    assert.ok(controller&&controller.kos>=1,'the controller gets the knockout');
  }
  assert.ok(checked,'no friendly-fire knockout found');
});
