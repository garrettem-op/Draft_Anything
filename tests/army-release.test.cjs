const test=require('node:test');
const assert=require('node:assert/strict');
const {loadApp}=require('./helpers/option-c-app-harness.cjs');
test('army catalog matches canonical profiles and championship retains army in every fight',()=>{
 const app=loadApp();
 const catalog=app.run('armyCatalog');
 for(const f of catalog) assert.equal(JSON.stringify(f),JSON.stringify(require('../army-beta/profiles/'+f.id+'.json')));
 const result=app.run(`(()=>{
  const rng=rngFrom('army-season-fixture');
  const teams=randomRosters('brawl',getCands('mcu'),4,rng).map((roster,i)=>({name:'team '+i,roster,score:teamScore('brawl',roster)}));
  assignSeasonArmies(teams,armyCatalog[0].id,rng);
  const sim=simSeason('brawl',teams,rng);
  return {armies:teams.map(t=>armyCatalog.find(f=>f.id===t.score.armyId).name),games:[...sim.games,...sim.rounds.flatMap(round=>round.flatMap(g=>g.games.map(match=>({...match,a:g.a,b:g.b}))))].map(g=>({a:g.a,b:g.b,forces:g.combat.army.forces,loser:g.combat.army.states[1-g.combat.winner]}))};
 })()`);
 for(const g of result.games){
  assert.equal(g.forces[0],result.armies[g.a]);assert.equal(g.forces[1],result.armies[g.b]);
  assert.equal(g.loser.casualties,g.loser.initial);
 }
});
test('short-handed campaign forces do not invent a commander or reinforcement',()=>{
 const app=loadApp();
 const result=app.run(`(()=>{
 const r=rngFrom('short-army'),teams=randomRosters('brawl',getCands('mcu'),2,r).map(roster=>teamScore('brawl',{d1:roster.d1,d2:roster.d2}));
 teams[0].armyId=armyCatalog[0].id;teams[1].armyId=armyCatalog[1].id;
 return playGame('brawl',...teams,0,r,true).combat.army.states;
 })()`);
 assert.ok(result.every(s=>s.companies.length===2&&s.companies.every(c=>c.role==='hero')));
});
test('Campaign short-handed draft reveals battlefield then applies both armies',()=>{
 const app=loadApp();
 const result=app.run(`(()=>{
  const v=S.campaign={...campaignDefault(),sport:'brawl',status:'draft',step:0,stageOrder:[8],seed:'army-campaign',teamName:'Army test'};
  const candidates=getCands('mashup');
  v.roster={tk1:candidates[0],tk2:candidates[1],d1:candidates[2]};
  campaignPlay();
  if(!armySelection)return {phase:v.status,ready:campaignReady(),qualified:campaignQualified()};
  const selection=armySelection;armySelection=null;
  campaignPlay(armyCatalog[0].id,selection.field,selection.cpuId);
  // Version 3: the item roll follows the army pick; declining it plays the fight.
  const item=itemSelection;itemSelection=null;
  if(item)campaignPlay(item.armyId,item.field,item.cpuId,{hero:null});
  return {phase:v.status,report:v.result?.report};
 })()`);
 assert.equal(result.phase,'results');
 assert.match(result.report,/casualties/);
});
test('H2H army stage locks exclusive picks under the existing room lease',async()=>{
 const app=loadApp();
 const result=await app.run(`(async()=>{
  let d={id:'army-room',sport:'brawl',status:'powers',host:'h',guest:'g',powerReady:{host:true}};
  const ref={get:async()=>({data:()=>d}),update:async delta=>{d={...d,...delta}},acquire:async()=>({acquired:true})};
  S.cap.db={doc:()=>ref};S.cap.uid='g';S.h2h.cid=d.id;S.h2h.contest=d;
  await lockH2HAbilities();
  const stage=d.status;S.h2h.contest=d;
  const first=armyFirstSide(d.id),second=first==='host'?'guest':'host';
  S.cap.uid=d[second];await pickH2HArmy(armyCatalog[0].id);
  const blocked=!d.armies;
  S.cap.uid=d[first];await pickH2HArmy(armyCatalog[0].id);
  S.h2h.contest=d;S.cap.uid=d[second];await pickH2HArmy(armyCatalog[0].id);
  const duplicateBlocked=!d.armies[second];
  await pickH2HArmy(armyCatalog[1].id);
  return {stage,blocked,duplicateBlocked,complete:d.status,armies:d.armies};
 })()`);
 assert.equal(result.stage,'armies');assert.ok(result.blocked&&result.duplicateBlocked);
 assert.equal(result.complete,'items'); /* Version 3: the item step follows the armies (tests/v3-items.test.cjs) */assert.notEqual(result.armies.host,result.armies.guest);
});
