#!/usr/bin/env node
// Replays four army + hero-move cases against a checkout that has the V3 move effects (PR #772) and
// reports what the troops did in each. It reads the engine; it changes nothing.
// Usage: node tools/v3-army-combat-cases.cjs /path/to/checkout
'use strict';
const path=require('node:path');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const {loadApp}=require(path.join(root,'tests/helpers/option-c-app-harness.cjs'));
const app=loadApp({root});
app.run(`
  // Record every call the resolver makes into the army layer, with company head-counts before and after.
  function caseFight(spec,foes,seed,armies,fieldIndex){
    const A=ocTeam('brawl',spec,'nba'),B=ocTeam('brawl',foes||{},'muppets');
    A.armyId=armies[0];B.armyId=armies[1];A.armyField=DA_ARMY_BATTLE.fields[fieldIndex];
    const calls=[],real=DA_ARMY_BATTLE.startBattle;
    DA_ARMY_BATTLE.startBattle=(...args)=>{
      const army=real(...args),strike=army.strike;
      const snap=()=>army.report().states.map(s=>Object.fromEntries(s.companies.map(c=>[c.id,c.units])));
      army.strike=(attacker,target,damage,domain,finisher,effect={})=>{
        const before=snap();
        const out=strike(attacker,target,damage,domain,finisher,effect);
        const after=snap();
        const lost=[0,1].map(side=>Object.fromEntries(Object.keys(before[side]).filter(id=>before[side][id]!==after[side][id]).map(id=>[id,before[side][id]-after[side][id]])));
        calls.push({attacker:attacker.id,aside:attacker.side,target:target.id,tside:target.side,position:target.position,damage,out,effect:{...effect},lost,
          guard:army.tactic()?.guard||0,role:army.report().states[target.side].companies.find(c=>c.id===target.id)?.role});
        return out;
      };
      return army;
    };
    let g;
    try{g=playGame('brawl',A,B,0,rngFrom(seed),true);}finally{DA_ARMY_BATTLE.startBattle=real;}
    const events=[];
    return {calls,states:g.combat.army.states,winner:g.winner,line:g.line,kos:g.combat.sides.map(s=>s.kos),
      fighters:g.combat.sides.map(s=>s.fighters.map(f=>({id:f.id,kos:f.kos,koBy:f.koBy,position:f.position,hp:f.hp})))};
  }
`);
const hasEffects=/MOVE_EFFECTS/.test(require('node:fs').readFileSync(path.join(root,'data/brawl-combat.js'),'utf8'));
if(!hasEffects){console.log('This checkout has no V3 move effects (PR #772); nothing to replay.');process.exit(0);}
const run=(spec,foes,seed,armies=['rebel-troopers','gungan-grand-army'],field=3)=>{
  // The resolver's trace is recorded separately so each army call can be matched to its hit.
  const res=app.run(`(()=>{
    const real=DA_BRAWL_COMBAT.resolveBrawlCombat;let events=null;
    DA_BRAWL_COMBAT.resolveBrawlCombat=(a,b,r,rng,o={})=>{const out=real(a,b,r,rng,o.probe?o:{...o,trace:true});if(!o.probe)events=out.events;return out;};
    try{const x=caseFight(${JSON.stringify(spec)},${JSON.stringify(foes)},${JSON.stringify(seed)},${JSON.stringify(armies)},${field});x.events=events;return JSON.stringify(x);}
    finally{DA_BRAWL_COMBAT.resolveBrawlCombat=real;}
  })()`);
  return JSON.parse(res);
};
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const report=[];
const say=(...x)=>report.push(x.join(' '));
function find(label,spec,foes,pick,armies,field){
  for(let seed=1;seed<=60;seed++){
    const r=run(spec,foes,'v3-case-'+label+'-'+seed,armies,field);
    const hit=pick(r);
    if(hit)return {seed:'v3-case-'+label+'-'+seed,r,hit};
  }
  return null;
}
// 1. Backline hit.
{
  const c=find('backline',{d2:['dc','Darkseid']},null,r=>{
    const e=(r.events||[]).find(e=>e.type==='hit'&&e.targeting==='backline'&&e.absorbed>0);
    if(!e)return null;
    const call=r.calls.find(k=>k.attacker===e.attacker&&k.target===e.target&&!k.effect.secondary&&k.out===e.incoming);
    return call?{e,call}:null;
  });
  say('## 1. Backline hit (Darkseid, Omega Beams)');
  if(!c)say('No backline hit found in 60 seeds.');
  else{
    const {e,call}=c.hit;
    say('Seed `'+c.seed+'`, round '+e.round+': '+e.attacker+' hits rear hero '+e.target+' ('+call.position+') for '+e.absorbed+'.');
    say('Target company troops lost in that call: **'+(call.lost[call.tside][call.target]||0)+'**; attacker-side troops lost (riposte): '+sum(call.lost[call.aside])+'; other companies touched: '+Object.keys(call.lost[call.tside]).filter(id=>id!==call.target).length+'.');
    const all=c.r.calls.filter(k=>(c.r.events||[]).some(e=>e.type==='hit'&&e.targeting==='backline'&&e.attacker===k.attacker&&e.target===k.target));
    const totals=all.map(k=>k.lost[k.tside][k.target]||0);
    say('Across all '+all.length+' army calls for backline targets in this fight, the target company lost troops in '+totals.filter(Boolean).length+' of them (total '+totals.reduce((a,b)=>a+b,0)+').');
  }
}
// 2. Splash.
{
  const c=find('splash',{d2:['muppets','Crazy Harry']},null,r=>{
    const ev=r.events||[];
    for(let i=0;i<ev.length;i++){
      const e=ev[i];
      if(e.type!=='hit'||e.targeting==='splash'||e.move!=='Detonation charges')continue;
      const follow=[];for(let j=i+1;j<ev.length&&ev[j].round===e.round&&ev[j].attacker===e.attacker&&ev[j].targeting==='splash';j++)follow.push(ev[j]);
      if(follow.filter(x=>x.type==='hit').length>=2)return {e,follow};
    }
    return null;
  });
  say('');say('## 2. Splash (Crazy Harry, Detonation charges)');
  if(!c)say('No splash with two landed secondary impacts found in 60 seeds.');
  else{
    const {e,follow}=c.hit;
    const targets=follow.map(x=>x.target);
    say('Seed `'+c.seed+'`, round '+e.round+': primary on '+e.target+', splash rolls on '+targets.join(', ')+'.');
    say('Each adjacent slot appears once: **'+(new Set(targets).size===targets.length)+'**.');
    const calls=c.r.calls.filter(k=>k.effect.secondary&&k.attacker===e.attacker&&targets.includes(k.target));
    const sample=follow.filter(x=>x.type==='hit').map(x=>{const k=calls.find(k=>k.target===x.target&&k.out===x.incoming);return x.target+': hero took '+x.absorbed+', company lost '+(k?k.lost[k.tside][k.target]||0:'?')+' troops, other companies touched '+(k?Object.keys(k.lost[k.tside]).filter(id=>id!==x.target).length:'?');});
    for(const s of sample)say('- '+s);
  }
}
// 3. Area.
{
  const c=find('area',{d2:['games','Bowser']},null,r=>{
    const ev=r.events||[];
    for(let i=0;i<ev.length;i++){
      const e=ev[i];
      if(e.move!=='Fire breath'||e.targeting==='area')continue;
      const group=[e];for(let j=i+1;j<ev.length&&ev[j].round===e.round&&ev[j].attacker===e.attacker&&ev[j].targeting==='area';j++)group.push(ev[j]);
      if(group.length>=2&&group.filter(x=>x.type==='hit').length>=2&&new Set(group.map(x=>x.type)).size>=1)return {group};
    }
    return null;
  },['rebel-troopers','spartans-300-film'],3);
  say('');say('## 3. Area (Bowser, Fire breath) against a warding phalanx');
  if(!c)say('No area attack with two landed impacts found in 60 seeds.');
  else{
    const {group}=c.hit;
    say('Seed `'+c.seed+'`, round '+group[0].round+': '+group.length+' impacts, each with its own roll: '+group.map(x=>x.target+' '+x.type+(x.type==='hit'?' raw '+x.raw+' prevented '+x.prevented+' took '+x.absorbed:'')).join('; ')+'.');
    for(const x of group.filter(x=>x.type==='hit')){
      const k=c.r.calls.find(k=>k.attacker===x.attacker&&k.target===x.target&&k.out===x.incoming&&!!k.effect.secondary===(x!==group[0]));
      say('- '+x.target+' ('+(x===group[0]?'primary':'secondary')+'): company lost '+(k?k.lost[k.tside][k.target]||0:'?')+' troops for '+x.incoming+' damage ('+(k?Math.floor(x.incoming/4):'?')+' = damage/4 with no company defence applied'+(x===group[0]?', plus the attacking company\'s own volley':'')+').');
    }
  }
}
// 4. Controlled hero.
{
  const c=find('control',{d2:['dc','Gorilla Grodd']},null,r=>{
    const e=(r.events||[]).find(e=>e.type==='hit'&&e.friendlyFire);
    if(!e)return null;
    const call=r.calls.find(k=>k.effect.redirected&&k.attacker===e.attacker&&k.target===e.target);
    return call?{e,call}:null;
  });
  say('');say('## 4. Controlled hero strikes a teammate (Gorilla Grodd)');
  if(!c)say('No friendly-fire hit found in 60 seeds.');
  else{
    const {e,call}=c.hit;
    say('Seed `'+c.seed+'`, round '+e.round+': '+e.attacker+' is turned on teammate '+e.target+' for '+e.absorbed+'.');
    say('Troops lost on the controlled side in that call: **'+sum(call.lost[call.tside])+'** (the army did not volley its own side: '+(sum(call.lost[call.tside])===0)+'); troops lost on the controller\'s side: '+sum(call.lost[1-call.tside])+'.');
    const ff=(c.r.events||[]).filter(e=>e.type==='hit'&&e.friendlyFire);
    const ffKo=ff.filter(e=>e.ko);
    say('Friendly-fire hits in this fight: '+ff.length+', knockouts among them: '+ffKo.length+'.');
    const all=[];
    for(let seed=1;seed<=60;seed++){const r=run({d2:['dc','Gorilla Grodd']},null,'v3-case-control-'+seed);for(const e of (r.events||[]))if(e.type==='hit'&&e.friendlyFire&&e.ko)all.push({seed,e,r});}
    if(all.length){
      const {seed,e,r}=all[0];
      const victimSide=r.fighters.findIndex(s=>s.some(f=>f.id===e.target));
      const killer=r.fighters[victimSide].find(f=>f.id===e.attacker);
      const transfer=r.states[victimSide].transfers.find(t=>t.from===e.target);
      say('Friendly-fire knockout: seed `v3-case-control-'+seed+'`, round '+e.round+', '+e.attacker+' knocks out teammate '+e.target+'. Troop transfer recorded: '+(transfer?transfer.units+' to '+(transfer.to||'independent'):'none')+'. The knockout is credited to the controlled hero ('+killer.kos+' KO on the sheet) and so to the victim\'s own side\'s total ('+r.kos[victimSide]+').');
    }else say('No friendly-fire knockout occurred in 60 seeds, so the transfer after one could not be observed.');
  }
}
// Commander guard under secondary impacts.
{
  let seen=null;
  for(const [label,spec] of [['area',{d2:['games','Bowser']}],['splash',{d2:['muppets','Crazy Harry']}]]){
    for(let seed=1;seed<=60&&!seen;seed++){
      const r=run(spec,null,'v3-case-'+label+'-'+seed);
      const k=r.calls.find(k=>k.role==='commander'&&k.guard>0&&(k.effect.secondary||k.effect.area));
      if(k)seen={label,seed,k};
    }
  }
  say('');say('## Commander guard under area or splash');
  say(seen?'Seed `v3-case-'+seen.label+'-'+seen.seed+'`: a '+(seen.k.effect.secondary?'secondary':'primary')+' impact aimed at the guarded Commander felled '+seen.k.guard+' guards and returned '+seen.k.out+' damage to him.':'No area or splash impact reached a guarded Commander in 120 fights.');
}
console.log(report.join('\n'));
