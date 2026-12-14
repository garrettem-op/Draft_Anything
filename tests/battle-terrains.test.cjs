// Ten more battlefields (owner request, 2026-12-12): close quarters to wide open, under water and in the sky.
// Armies fight in kit suited to the ground, and that kit shows in the battle viewer and changes the fight.
const test=require('node:test');
const assert=require('node:assert/strict');
const {loadApp}=require('./helpers/option-c-app-harness.cjs');
const {record}=require('../battle-viewer/record.js');
const viewer=require('../battle-viewer/viewer.js');
const app=loadApp();
const B=app.run('DA_ARMY_BATTLE');
const plain=v=>JSON.parse(JSON.stringify(v));
const force=id=>app.run(`armyCatalog.find(f=>f.id===${JSON.stringify(id)})`);
const field=name=>B.fields.find(f=>f.name===name);
const NEW=['Starship corridor','Haunted crypt','Dojo','Throne room','Deep jungle','Colosseum','Atlantis','Dragon’s volcano','Open ocean','Open sky'];

test('ten new battlefields join the original five, from a one-lane corridor to the open sky',()=>{
  assert.equal(B.fields.length,15);
  assert.deepEqual(plain(B.fields.slice(0,5).map(f=>f.name)),['Thermopylae','Endor forest moon','Hoth','Wakanda','Aiur'],'old fields keep their places');
  for(const name of NEW){
    const f=field(name);
    assert.ok(f,name);
    assert.ok(['land','water','air'].includes(f.medium),name);
    assert.ok(f.frontage>0&&f.range>=0&&f.range<=1,name);
  }
  assert.equal(Math.min(...B.fields.map(f=>f.frontage)),4,'the corridor is the tightest ground');
  assert.equal(Math.max(...B.fields.map(f=>f.frontage)),48,'the sky is the widest');
  assert.deepEqual(plain(B.fields.filter(f=>f.medium==='water').map(f=>f.name)),['Atlantis','Open ocean']);
  assert.deepEqual(plain(B.fields.filter(f=>f.medium==='air').map(f=>f.name)),['Open sky']);
});

test('Campaign challenges with their own ground are always fought there',()=>{
  assert.deepEqual(plain(B.fieldsFor('aquatic').map(f=>f.name)),['Atlantis','Open ocean']);
  assert.deepEqual(plain(B.fieldsFor('flight').map(f=>f.name)),['Open sky']);
  assert.deepEqual(plain(B.fieldsFor('undead').map(f=>f.name)),['Haunted crypt']);
  assert.deepEqual(plain(B.fieldsFor('dragon').map(f=>f.name)),['Dragon’s volcano']);
  assert.equal(B.fieldsFor('fast').length,0);
  const picks=JSON.parse(app.run(`JSON.stringify([...Array(40)].map((_,i)=>{
    const sea=campaignArmyField(CAMPAIGN_EXTRA.find(s=>s.rule==='aquatic'),rngFrom('sea'+i)).name;
    const sky=campaignArmyField(CAMPAIGN_EXTRA.find(s=>s.rule==='flight'),rngFrom('sky'+i)).name;
    const any=campaignArmyField(CAMPAIGN_STAGES[0],rngFrom('any'+i)).name;
    return [sea,sky,any];}))`));
  assert.ok(picks.every(([sea])=>['Atlantis','Open ocean'].includes(sea)));
  assert.ok(new Set(picks.map(p=>p[0])).size===2,'Under the Sea uses both the city and the open ocean');
  assert.ok(picks.every(([,sky])=>sky==='Open sky'));
  assert.ok(new Set(picks.map(p=>p[2])).size>5,'other challenges still draw from every ground');
});

test('every army brings kit for water and sky: natives, sealed suits, scuba gear, jetpacks, glider wings',()=>{
  const kit=(id,name)=>B.kitFor(force(id),field(name));
  for(const f of app.run('armyCatalog')){
    assert.equal(B.kitFor(f,field('Thermopylae')),null);
    assert.equal(B.kitFor(f,field('Dojo')),null);
    assert.ok(B.kitFor(f,field('Atlantis')).name,f.id);
    assert.ok(B.kitFor(f,field('Open sky')).name,f.id);
  }
  assert.equal(kit('gungan-grand-army','Atlantis').id,'native');
  assert.equal(kit('spartans-300-film','Open ocean').name,'Scuba gear');
  assert.equal(kit('ultron-sentries','Atlantis').id,'sealed');
  assert.equal(kit('pandoran-riders','Open sky').id,'native');
  assert.equal(kit('imperial-stormtroopers','Open sky').name,'Jetpacks');
  assert.equal(kit('rohirrim','Open sky').name,'Glider wings');
  // Natives fight best in their element, gear costs the most, and guns suffer most under water.
  const w=B.KITS.water,a=B.KITS.air;
  assert.ok(w.native.hit>w.sealed.hit&&w.sealed.hit>w.scuba.hit);
  assert.ok(a.native.hit>a.jetpack.hit&&a.jetpack.hit>a.glider.hit);
  assert.ok(w.scuba.ranged<a.glider.ranged);
});

test('no walkers, tanks or beasts under water or in the sky, and none in the corridor',()=>{
  const sup=(id,name)=>B.supportFor(force(id),field(name));
  for(const name of ['Atlantis','Open ocean','Open sky','Starship corridor','Haunted crypt','Dojo'])
    for(const id of ['imperial-stormtroopers','first-order','trade-federation-b1','raynors-raiders','dora-milaje'])
      assert.equal(sup(id,name),null,id+' on '+name);
  for(const name of ['Atlantis','Open ocean','Open sky','Starship corridor'])assert.equal(sup('morgul-host',name),null,'trolls on '+name);
  assert.equal(sup('morgul-host','Haunted crypt').name,'Mordor trolls');
  assert.equal(sup('gungan-grand-army','Atlantis').name,'Shield generator','Gungan cities sit under shields');
  assert.equal(sup('chitauri','Open sky').name,'Chitauri chariot');
  assert.equal(sup('host-of-valinor','Open sky').name,'Great Eagles');
  assert.equal(sup('imperial-stormtroopers','Dragon’s volcano').name,'AT-ST walker');
  // The army picker tells the player what kit their army fights in.
  const notes=app.run(`armyNotes(armyCatalog.find(f=>f.id==='spartans-300-film'),DA_ARMY_BATTLE.fields.find(f=>f.name==='Atlantis'),null)`);
  assert.ok(notes.some(n=>/^Scuba gear\./.test(n)),notes.join(' | '));
});

test('kit changes how the troops trade: in their element an army comes out ahead, in borrowed gear behind',()=>{
  // Each fight's score is (enemy troops left) - (own troops left), as shares of each army: lower is better.
  // The same heroes and dice fight on the same ground twice, once as it is and once with the water or sky taken away.
  app.run(`
    function kitTrade(a,b,name,dry,n){
      let sum=0;const f=DA_ARMY_BATTLE.fields.find(x=>x.name===name),ground=dry?{...f,medium:'land'}:f;
      for(let i=0;i<n;i++){
        const t=randomRosters('brawl',getCands('mashup'),2,rngFrom('kit-'+i)).map(r=>teamScore('brawl',r));
        t[0].armyId=a;t[1].armyId=b;t[0].armyField=ground;
        const s=playGame('brawl',t[0],t[1],7,rngFrom('kit-game-'+i)).combat.army.states;
        sum+=(s[1].initial-s[1].casualties)/s[1].initial-(s[0].initial-s[0].casualties)/s[0].initial;
      }
      return sum/n;
    }`);
  // 240 seeded fights (was 60): adding the Anime pool reshuffled the random rosters and 60 fights left the sky kit
  // within noise for the Pandoran riders (0.078 vs 0.066); 240 measures the effect itself.
  const N=240,trade=(a,b,name,dry)=>app.run(`kitTrade('${a}','${b}','${name}',${dry},${N})`);
  for(const [a,b,name,better] of [['gungan-grand-army','spartans-300-film','Atlantis',true],['pandoran-riders','rohirrim','Open sky',true],['spartans-300-film','zergling-brood','Open ocean',false]]){
    const wet=trade(a,b,name,false),dry=trade(a,b,name,true);
    assert.ok(better?wet<dry:wet>dry,a+' vs '+b+' on '+name+': '+wet.toFixed(3)+' with kit, '+dry.toFixed(3)+' without');
  }
});

test('the battle viewer draws every new ground and dresses the soldiers in their kit',()=>{
  const env=app.run('({playGame,teamScore,rngFrom,armyCatalog,DA_ARMY_BATTLE,DA_BRAWL_COMBAT,characterAbilityTags,characterImage})');
  const rosters=seed=>app.run(`randomRosters('brawl',getCands('mashup'),2,rngFrom(${seed}))`);
  const ctx=()=>new Proxy({},{get:(t,k)=>k in t?t[k]:(k==='createLinearGradient'||k==='createRadialGradient'?()=>({addColorStop(){}}):k==='measureText'?()=>({width:10}):()=>{}),set:(t,k,v)=>{t[k]=v;return true;}});
  for(const [name,armies,kits] of [['Atlantis',['gungan-grand-army','spartans-300-film'],['native','scuba']],['Open sky',['pandoran-riders','imperial-stormtroopers'],['native','jetpack']],['Starship corridor',['first-order','rebel-troopers'],[null,null]]]){
    const replay=record(env,{rosters:rosters(5),armyIds:armies,fieldName:name,seed:41});
    assert.equal(replay.field.name,name);
    assert.equal(replay.field.medium,field(name).medium);
    assert.deepEqual(plain(replay.sides.map(s=>s.army.kit&&s.army.kit.id)),kits);
    const tl=viewer.build(replay);
    assert.deepEqual(plain(tl.armies.map(a=>a.kit&&a.kit.id)),kits);
  }
  // Every ground has its own drawing and none of them throws; draw each over a recording canvas.
  const replay=record(env,{rosters:rosters(6),armyIds:['chitauri','achaeans'],fieldName:'Open ocean',seed:9});
  assert.equal(viewer.build(replay).armies[0].kit.id,'sealed');
  const drawn=new Set();
  for(const f of B.fields){
    const calls=[];const c=ctx();c.fillRect=(...a)=>calls.push(a);c.fill=()=>calls.push(1);c.stroke=()=>calls.push(2);
    const rep={...replay,field:{name:f.name,frontage:f.frontage,range:f.range,medium:f.medium||'land'}};
    const fake={ownerDocument:{createElement:()=>({width:0,height:0,getContext:()=>c}),defaultView:{devicePixelRatio:1,performance:{now:()=>0},requestAnimationFrame:()=>0,cancelAnimationFrame(){},Image:function(){}}},getContext:()=>c,clientWidth:800};
    const player=viewer.create(fake,rep);
    player.seek(player.duration/2);
    drawn.add(calls.length);
    player.destroy();
  }
  assert.ok(drawn.size>=10,'grounds draw differently');
});
