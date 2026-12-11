// Version 3 equippable items: catalog, pool rules, real-fight effects, Campaign and Head-to-Head persistence.
const test=require('node:test');
const assert=require('node:assert/strict');
const {loadApp}=require('./helpers/option-c-app-harness.cjs');
const ITEMS=require('../data/items.js');
const app=loadApp();
const roster=JSON.parse(app.run(`JSON.stringify(getCands('mashup').map(c=>({id:c.id,n:c.n,forms:(variantOptions(c)||[]).map(f=>f.name)})))`));
const byId=new Map(roster.map(c=>[c.id,c]));

test('catalog is complete, sourced and spans several universes; signature gear is kept out',()=>{
  assert.ok(ITEMS.validateCatalog());
  assert.ok(ITEMS.CATALOG.length>=20);
  assert.ok(new Set(ITEMS.CATALOG.map(i=>i.universe)).size>=8);
  for(const kind of ['weapon','armor','accessory','relic','artifact'])assert.ok(ITEMS.CATALOG.some(i=>i.kind===kind),kind);
  assert.ok(!ITEMS.CATALOG.some(i=>/lasso|master sword|stormbreaker/i.test(i.name+i.id)));
  // Mjolnir and the assembled Gauntlet were excluded at first and added by the owner later the same day.
  assert.ok(ITEMS.get('mjolnir')&&ITEMS.get('infinity-gauntlet')&&!ITEMS.EXCLUDED.some(x=>/mjolnir|gauntlet/i.test(x.name)));
  assert.ok(ITEMS.EXCLUDED.some(x=>x.name==='Lasso of Truth'));
  assert.equal(ITEMS.CATALOG.length,37);
  assert.equal(ITEMS.CATALOG.filter(i=>i.id.endsWith('-stone')).length,6);
});
test('every reservation and matchup id names a real roster entry and form',()=>{
  for(const entry of ITEMS.INTRINSIC){
    const c=byId.get(entry.id);
    assert.ok(c,entry.id);
    if(entry.form)assert.ok(c.n===entry.form||c.forms.includes(entry.form),entry.id+' form '+entry.form);
  }
  for(const id of ITEMS.get('kryptonite').effect.strike.versus)assert.ok(byId.has(id),id);
});
test('a drafted form that already carries an artifact reserves it, including stones inside a Gauntlet',()=>{
  const ids=pool=>pool.map(i=>i.id);
  assert.ok(!ids(ITEMS.legalPool([[{id:'mcu:vision',n:'Vision'}],[]])).includes('mind-stone'));
  assert.ok(ids(ITEMS.legalPool([[{id:'mcu:thanos',n:'Thanos'}],[]])).includes('power-stone'));
  const gauntlet=ids(ITEMS.legalPool([[],[{id:'mcu:thanos',n:'Infinity Gauntlet Thanos'}]]));
  assert.ok(!gauntlet.some(id=>id.endsWith('-stone')));
  assert.ok(gauntlet.includes('one-ring'));
  assert.ok(!ids(ITEMS.legalPool([[{id:'lotr:frodo-baggins',n:'Frodo Baggins'}],[]])).includes('one-ring'));
  assert.ok(ids(ITEMS.legalPool([[{id:'lotr:gollum-smeagol',n:'Sméagol (Before the Ring)'}],[]])).includes('one-ring'));
  assert.ok(!ids(ITEMS.legalPool([[{id:'harrypotter:lord-voldemort',n:'Voldemort with Elder Wand'}],[]])).includes('elder-wand'));
  // A composite in the pool is blocked by a part already rolled, and blocks its parts.
  const whole={id:'gauntlet-test',artifacts:['infinity-gauntlet'],weight:1};
  const catalog=[...ITEMS.CATALOG,whole];
  assert.ok(!ids(ITEMS.legalPool([[],[]],['power-stone'],catalog)).includes('gauntlet-test'));
  assert.ok(!ids(ITEMS.legalPool([[],[]],[whole],catalog)).some(id=>id.endsWith('-stone')));
});
test('one roll per side: seeded, repeatable, never the same artifact on both sides, deterministic when the pool runs out',()=>{
  const rosters=[[{id:'mcu:vision',n:'Vision'}],[{id:'lotr:frodo-baggins',n:'Frodo Baggins'}]];
  const seen=new Set();
  for(let i=0;i<1500;i++){
    const [a,b]=ITEMS.rollFight('fight-'+i,rosters);
    assert.deepEqual(ITEMS.rollFight('fight-'+i,rosters),[a,b]);
    assert.notEqual(a,b);
    assert.ok(a!=='mind-stone'&&b!=='mind-stone'&&a!=='one-ring'&&b!=='one-ring');
    // Vision's stone is on the field, so the Gauntlet that contains it cannot be rolled either.
    assert.ok(a!=='infinity-gauntlet'&&b!=='infinity-gauntlet');
    seen.add(a);seen.add(b);
  }
  assert.equal(seen.size,ITEMS.CATALOG.length-3);
  // A roll that was already revealed is kept; only the open side is rolled.
  assert.equal(ITEMS.rollFight('fight-1',rosters,{fixed:['sting',undefined]})[0],'sting');
  assert.notEqual(ITEMS.rollFight('fight-1',rosters,{fixed:['sting',undefined]})[1],'sting');
  const one=[ITEMS.get('darksaber')];
  for(let i=0;i<20;i++){
    const rolls=ITEMS.rollFight('thin-'+i,[[],[]],{catalog:one});
    assert.deepEqual([...rolls].sort(),['darksaber',null].sort());
    assert.deepEqual(ITEMS.rollFight('thin-'+i,[[],[]],{catalog:one}),rolls);
  }
  assert.deepEqual(ITEMS.rollFight('empty',[[],[]],{catalog:[]}),[null,null]);
});

const fight=`(seed,items,pool='toons',armies=['rebel-troopers','gungan-grand-army'])=>{
  const [A,B]=randomRosters('brawl',getCands(pool),2,rngFrom(seed)).map(x=>teamScore('brawl',x));
  A.armyId=armies[0];B.armyId=armies[1];A.armyField=DA_ARMY_BATTLE.fields[1];
  if(items[0])A.item=items[0];if(items[1])B.item=items[1];
  const g=playGame('brawl',A,B,0,rngFrom(seed+':fight'),true);
  return {winner:g.winner,line:g.line,items:g.combat.items||null,rounds:g.combat.rounds,
    ids:[A,B].map(t=>t.rows.map(r=>r.cand.id)),names:[A,B].map(t=>t.rows.map(r=>r.cand.n)),
    moves:g.combat.sides.map(s=>s.fighters.map(f=>[f.id,f.powerMove,f.item||''])),army:g.combat.army.states.map(s=>s.casualties)};
}`;
test('seeded fight: SpongeBob with the Power Stone turns a loss into a win, and the report says how',()=>{
  const seed='v3-item-flip-24';
  const base=app.run(`(${fight})(${JSON.stringify(seed)},[null,null])`);
  const hero='toons:spongebob-squarepants';
  assert.ok(base.ids[0].includes(hero));
  const equipped=app.run(`(${fight})(${JSON.stringify(seed)},[{id:'power-stone',hero:${JSON.stringify(hero)}},null])`);
  assert.equal(base.winner,1);
  assert.equal(equipped.winner,0);
  const r=equipped.items[0];
  assert.equal(r.heroName,'SpongeBob SquarePants');
  assert.equal(r.universe,'Marvel');
  assert.ok(r.fought&&r.added>0&&r.cost>0&&r.triggers>0&&r.firstRound>=1&&r.lastRound>=r.firstRound);
  // Native kit preserved: the hero's own signature move is unchanged by the item.
  const move=x=>x.moves[0].find(m=>m[0]===hero);
  assert.equal(move(equipped)[1],move(base)[1]);
  assert.equal(move(equipped)[2],'power-stone');
  // Same seed, same decision: the same fight every time (replay).
  assert.deepEqual(app.run(`(${fight})(${JSON.stringify(seed)},[{id:'power-stone',hero:${JSON.stringify(hero)}},null])`),equipped);
});
test('declining changes nothing in the fight and is reported',()=>{
  const seed='v3-item-decline';
  const base=app.run(`(${fight})(${JSON.stringify(seed)},[null,null])`);
  const declined=app.run(`(${fight})(${JSON.stringify(seed)},[{id:'elder-wand',hero:null},{id:null,hero:null}])`);
  assert.deepEqual({...declined,items:null,moves:null},{...base,items:null,moves:null});
  assert.equal(declined.items[0].declined,true);
  assert.equal(declined.items[0].fought,false);
  assert.equal(declined.items[1].exhausted,true);
});
test('the resolver itself refuses a duplicate artifact, a reserved artifact and a hero from the other team',()=>{
  const seed='v3-item-illegal';
  const base=app.run(`(${fight})(${JSON.stringify(seed)},[null,null],'mcu')`);
  const [a,b]=base.ids;
  const dup=app.run(`(${fight})(${JSON.stringify(seed)},[{id:'darksaber',hero:${JSON.stringify(a[0])}},{id:'darksaber',hero:${JSON.stringify(b[0])}}],'mcu')`);
  assert.equal(dup.items[0].void,'');
  assert.equal(dup.items[1].void,'already in this fight');
  const stolen=app.run(`(${fight})(${JSON.stringify(seed)},[{id:'sting',hero:${JSON.stringify(b[0])}},null],'mcu')`);
  assert.equal(stolen.items[0].void,'hero is not on this team');
  assert.equal(stolen.winner,base.winner);
  assert.equal(ITEMS.illegal({id:'mind-stone',hero:'mcu:vision'},[{id:'mcu:vision',n:'Vision'}],[[{id:'mcu:vision',n:'Vision'}],[]]),'already carried by a drafted hero');
});
test('each effect family fires in a real fight and stays within its limits',()=>{
  const seed='v3-item-families';
  const base=app.run(`(${fight})(${JSON.stringify(seed)},[null,null])`);
  const hero=base.ids[0][0];
  const run=id=>app.run(`(${fight})(${JSON.stringify(seed)},[{id:${JSON.stringify(id)},hero:${JSON.stringify(hero)}},null])`).items[0];
  assert.ok(run('mithril-coat').prevented>0);
  assert.ok(run('space-stone').prevented>0);
  assert.ok(run('super-star').prevented>0);
  assert.ok(run('super-star').lastRound<=3);
  assert.ok(run('soul-stone').healed>0);
  const helmet=run('helmet-of-fate');
  assert.ok(helmet.prevented>0&&helmet.added>0);
  const felix=run('felix-felicis');
  assert.ok(felix.prevented>0&&felix.lastRound<=6);
  assert.ok(run('darksaber').added>0);
  const ring=run('one-ring');
  assert.ok(ring.prevented>0&&ring.cost>0);
  // Kryptonite does nothing unless a Kryptonian is across the field.
  assert.equal(run('kryptonite').added,0);
});
test('the Time Stone rescues its holder once, and round limits count from the round a late hero enters',()=>{
  let saved=null;
  for(let i=0;i<12&&!saved;i++){
    const seed='v3-item-save-'+i,base=app.run(`(${fight})(${JSON.stringify(seed)},[null,null])`);
    for(const hero of base.ids[0].slice(0,5)){
      const r=app.run(`(${fight})(${JSON.stringify(seed)},[{id:'time-stone',hero:${JSON.stringify(hero)}},null])`).items[0];
      if(r.saved>0){saved=r;break;}
    }
  }
  assert.ok(saved,'a seeded fight in which the Time Stone holder is knocked out');
  assert.equal(saved.timeline.filter(t=>t.effect==='save').length,1);
  // The Commander is the last to enter; Felix Felicis still gives its six rounds from that moment.
  let late=null;
  for(let i=0;i<12&&!late;i++){
    const seed='v3-item-late-'+i;
    const r=app.run(`(seed=>{const [A,B]=randomRosters('brawl',getCands('toons'),2,rngFrom(seed)).map(x=>teamScore('brawl',x));
      A.armyId='rebel-troopers';B.armyId='gungan-grand-army';A.armyField=DA_ARMY_BATTLE.fields[1];
      A.item={id:'felix-felicis',hero:A.rows.find(r=>r.pos.coach).cand.id};
      return playGame('brawl',A,B,0,rngFrom(seed+':fight'),true).combat.items[0];})`)(seed);
    if(r.fought&&r.prevented>0)late=r;
  }
  assert.ok(late,'a late Commander still gets the luck');
  assert.ok(late.firstRound>6&&late.lastRound-late.firstRound<6);
});
test('a two-fight finale reserves the second rival\'s own gear when the item is rolled',()=>{
  const frodo=roster.find(c=>c.n==='Frodo Baggins');
  assert.ok(frodo);
  for(let i=0;i<300;i++){
    const [mine]=ITEMS.rollFight('finale-'+i,[[],[]],{reserve:[[frodo]]});
    assert.notEqual(mine,'one-ring');
  }
  assert.ok(Array.from({length:300},(_,i)=>ITEMS.rollFight('finale-'+i,[[],[]])[0]).includes('one-ring'));
});
test('the CPU avoids an army whose researched rival is its own Commander',()=>{
  const out=app.run(`(()=>{let rival=0,total=0;
    for(const [force,list] of Object.entries(DA_ARMY_COMMAND.RIVALS))for(const {id} of list){
      const cand=candById('mashup',id);if(!cand)continue;
      for(const field of DA_ARMY_BATTLE.fields){total++;
        const picked=armyCpu({rows:[{pos:{coach:true},cand}]},field);
        if(DA_ARMY_COMMAND.relation(armyCatalog.find(f=>f.id===picked),id).kind==='rival')rival++;}}
    return {rival,total};})()`);
  assert.ok(out.total>50);
  assert.equal(out.rival,0);
});
test('second batch: the Gauntlet and its stones never meet, owners reserve their gear, and the new effects act in real fights',()=>{
  // No fight ever holds the Gauntlet and a loose stone, and a drafted Thor keeps Mjolnir out of the pool.
  let gauntlets=0;
  for(let i=0;i<3000;i++){
    const rolls=ITEMS.rollFight('batch2-'+i,[[],[]]);
    if(rolls.includes('infinity-gauntlet')){gauntlets++;assert.ok(!rolls.some(id=>id&&id.endsWith('-stone')));}
    assert.ok(!ITEMS.rollFight('batch2-'+i,[[{id:'mcu:thor',n:'Thor'}],[{id:'lotr:saruman',n:'Saruman'}]]).some(id=>id==='mjolnir'||id==='palantir'));
  }
  assert.ok(gauntlets>0,'the Gauntlet can be rolled');
  const seed='v3-item-families';
  const base=app.run(`(${fight})(${JSON.stringify(seed)},[null,null])`);
  const hero=base.ids[0][0],foe=base.ids[1][0];
  const run=(id,on=hero)=>app.run(`(${fight})(${JSON.stringify(seed)},[{id:${JSON.stringify(id)},hero:${JSON.stringify(on)}},null])`).items[0];
  assert.ok(run('super-mushroom').healed>0,'the Super Mushroom adds health on entry');
  assert.ok(run('evenstar').healed>0,'the Evenstar mends its bearer');
  for(const id of ['mjolnir','lightsaber','green-lantern-ring','infinity-gauntlet','pandoras-box'])assert.ok(run(id).added>0,id);
  assert.ok(run('aku-aku-mask').prevented>0);
  // The Poison Mushroom is used on the other team, and only on the other team.
  const poison=run('poison-mushroom',foe);
  assert.equal(poison.void,'');
  assert.equal(poison.onEnemy,true);
  assert.equal(poison.heroId,foe);
  assert.ok(poison.sapped>0&&poison.prevented>0);
  assert.equal(run('poison-mushroom',hero).void,'that hero is not on the other team');
  const html=app.run(`r=>itemReportHTML({items:[r]},['Us','Them'])`)(poison);
  assert.match(html,/<b>Us<\/b> used Poison Mushroom on /);
});
test('every item has its own kind of effect: no two share the same rule shape, and the signature twists act in real fights',()=>{
  const shape=i=>JSON.stringify(Object.entries(i.effect).map(([k,v])=>[k,Object.keys(v).sort().join(),v.on||'',(v.against||[]).join(),!!v.versus]).sort());
  const seen=new Map();
  for(const i of ITEMS.CATALOG){assert.ok(!seen.has(shape(i)),i.id+' has the same rule shape as '+seen.get(shape(i)));seen.set(shape(i),i.id);}
  assert.equal(new Set(ITEMS.CATALOG.map(i=>i.effectText)).size,ITEMS.CATALOG.length);
  const seed='v3-item-families';
  const base=app.run(`(${fight})(${JSON.stringify(seed)},[null,null])`);
  const kinds=id=>{const out=new Set();for(const hero of base.ids[0].slice(0,5))for(const t of app.run(`(${fight})(${JSON.stringify(seed)},[{id:${JSON.stringify(id)},hero:${JSON.stringify(hero)}},null])`).items[0].timeline)out.add(t.effect);return out;};
  assert.ok(kinds('mjolnir').has('stun'),'Mjolnir stuns');
  assert.ok(kinds('green-destiny').has('sunder'),'Green Destiny sunders');
  assert.ok(kinds('energy-sword').has('strike'),'the energy sword lunges');
  assert.ok(kinds('sword-of-gryffindor').has('strike'));
  // Engine-level checks of the rules that depend on the moment.
  const unit=app.run(`(()=>{
    const mk=(id,side,hp=1000)=>({id,side,hp,maxHp:1000,name:id});
    const run=(itemId,script)=>{const A=mk('a',0),B=mk('b',1),C=mk('c',1);
      const teams=[{item:{id:itemId,hero:'a'},rows:[{cand:{id:'a',n:'A'}}]},{rows:[{cand:{id:'b',n:'B'}},{cand:{id:'c',n:'C'}}]}];
      const gear=DA_ITEMS.attach(teams,[[A],[B,C]],()=>{});return script(gear,A,B,C);};
    const hit=(gear,f,t,n,ctx={})=>gear.strike(f,t,n,{round:1,signature:false,domain:'physical',finisher:'',...ctx});
    return {
      ramp:run('sword-of-gryffindor',(g,A,B)=>[1,2,3,4,5,6,7,8].map(()=>hit(g,A,B,100))),
      lunge:run('energy-sword',(g,A,B,C)=>[hit(g,A,B,100),hit(g,A,B,100),hit(g,A,C,100),hit(g,A,C,100)]),
      wandPlain:run('elder-wand',(g,A,B)=>hit(g,A,B,100)),
      wandSig:run('elder-wand',(g,A,B)=>hit(g,A,B,100,{signature:true,domain:'magic'})),
      spinach:run('spinach',(g,A,B)=>{const out=[hit(g,A,B,100)];A.hp=400;for(let i=0;i<5;i++)out.push(hit(g,A,B,100));return out;}),
      stun:run('mjolnir',(g,A,B)=>{hit(g,A,B,100);hit(g,A,B,100);return [hit(g,B,A,100),hit(g,B,A,100)];}),
      sunder:run('green-destiny',(g,A,B)=>{for(let i=0;i<9;i++)hit(g,A,B,100);return hit(g,B,A,100);}),
      trophy:run('darksaber',(g,A,B,C)=>{const first=hit(g,A,B,100);B.hp=0;g.settle(A,B,100,{round:1});return [first,hit(g,A,C,100)];}),
      tempo:run('chaos-emerald',(g,A,B)=>[hit(g,A,B,100,{round:1}),hit(g,A,B,100,{round:5}),hit(g,A,B,100,{round:20})]),
      recoil:run('noisy-cricket',(g,A,B)=>{for(let i=0;i<4;i++)hit(g,A,B,100);return A.hp;}),
    };})()`);
  assert.deepEqual([...unit.ramp],[108,112,116,120,124,128,132,132]);
  assert.deepEqual([...unit.lunge],[155,110,155,110]);
  assert.equal(unit.wandPlain,100);
  assert.equal(unit.wandSig,135);
  assert.deepEqual([...unit.spinach],[100,160,160,160,160,100]);
  assert.deepEqual([...unit.stun],[60,100]);
  assert.equal(unit.sunder,80);
  assert.deepEqual([...unit.trophy],[120,132]);
  assert.deepEqual([...unit.tempo],[104,116,128]);
  assert.equal(unit.recoil,960);
});
test('CPU plays by the same rules: one legal item, on its own drafted hero, or a reasoned decline',()=>{
  const checked=app.run(`(()=>{
    const out=[];
    for(let i=0;i<60;i++){
      const seed='v3-cpu-'+i;
      const [A,B]=randomRosters('brawl',getCands('mashup'),2,rngFrom(seed)).map(x=>teamScore('brawl',x));
      const rosters=[A,B].map(t=>t.rows.map(r=>r.cand));
      const [mine,cpu]=DA_ITEMS.rollFight(seed,rosters);
      const d=DA_ITEMS.cpuEquip(cpu,B.rows,rosters[0]);
      out.push({cpu,d,own:B.rows.filter(r=>!r.pos.coach&&!r.pos.bench).some(r=>r.cand.id===d.hero),foe:DA_ITEMS.get(cpu)?.target==='enemy',onFoe:rosters[0].some(c=>c.id===d.hero),why:DA_ITEMS.illegal(d,DA_ITEMS.get(cpu)?.target==='enemy'?rosters[0]:rosters[1],rosters,[mine]),mine});
    }
    return out;})()`);
  for(const x of checked){
    assert.equal(x.d.id,x.cpu);
    assert.equal(x.why,'');
    assert.notEqual(x.cpu,x.mine);
    if(x.d.hero===null)assert.equal(x.cpu,'kryptonite');else if(x.foe)assert.ok(x.onFoe,'an item for the other team goes on one of their heroes');else assert.ok(x.own);
  }
  assert.ok(checked.some(x=>x.d.hero));
});
test('Campaign: the roll is saved when revealed and survives reload, backing out and a roster change; the decision reaches the report',()=>{
  const a=loadApp();
  const result=a.run(`(()=>{
    const v=S.campaign={...campaignDefault(),sport:'brawl',status:'draft',step:0,stageOrder:[8],seed:'v3-item-campaign',teamName:'Item test'};
    const candidates=getCands('mashup');
    v.roster={tk1:candidates[0],tk2:candidates[1],d1:candidates[2]};
    campaignPlay();
    const army=armySelection;armySelection=null;
    campaignPlay(armyCatalog[0].id,army.field,army.cpuId);
    const first=itemSelection?.roll,stage=v.status;
    const saved=JSON.parse(localStorage.getItem('da.campaign.v1')).itemRolls;
    // Leave, reload from storage, change the roster and come back: still the same item.
    itemSelection=null;
    S.campaign=loadCampaign();
    const w=S.campaign;
    w.stageOrder=[8]; // the one-stage fixture order is not a saved shape; everything else comes from storage
    w.roster={tk1:candidates[0],tk2:candidates[1],d1:candidates[3]};
    campaignPlay();const army2=armySelection;armySelection=null;
    campaignPlay(armyCatalog[0].id,army2.field,army2.cpuId);
    const second=itemSelection?.roll;
    const screen=itemChoices('item-select',second,campaignVariantRoster(w));
    const pending=itemSelection;itemSelection=null;
    campaignPlay(pending.armyId,pending.field,pending.cpuId,{hero:candidates[0].id});
    return {first,second,stage,saved,screen,phase:w.status,report:w.result?.report||'',hero:candidates[0].n,name:DA_ITEMS.get(first).name,stored:w.itemRolls};
  })()`);
  assert.ok(result.first);
  assert.equal(result.stage,'draft');
  assert.equal(result.second,result.first);
  assert.equal(Object.values(result.saved)[0].mine,result.first);
  assert.match(result.screen,/Decline the item/);
  assert.match(result.screen,/No rerolls/);
  assert.doesNotMatch(result.screen,/reroll<\/button>/i);
  assert.equal(result.phase,'results');
  assert.match(result.report,/class="panel item-report"/);
  assert.ok(result.report.includes(result.name)&&result.report.includes(result.hero));
  assert.equal(Object.values(result.stored)[0].decision.hero.length>0,true);
});
test('Campaign: an item for the other team is picked from the rival\'s heroes and reported that way',()=>{
  const a=loadApp();
  const out=a.run(`(()=>{
    const v=S.campaign={...campaignDefault(),sport:'brawl',status:'draft',step:0,stageOrder:[8,0,1,2,3,4,5,6,7,9],seed:'v3-poison-campaign',teamName:'Poison test'};
    const c=getCands('mashup');v.roster={tk1:c[0],tk2:c[1],d1:c[2]};
    campaignPlay();const army=armySelection;armySelection=null;
    v.itemRolls={'0:1':{mine:'poison-mushroom',cpu:'sting'}};
    campaignPlay(armyCatalog[0].id,army.field,army.cpuId);
    const sel=itemSelection,rivalIds=Object.values(sel.rival||{}).map(x=>x.id);
    itemPickSlot=Object.keys(sel.rival)[0];
    const screen=itemChoices('item-select',sel.roll,campaignVariantRoster(v),{name:'x',theirs:sel.rival,theirName:sel.rivalName});
    itemSelection=null;itemPickSlot=null;
    campaignPlay(sel.armyId,sel.field,sel.cpuId,{hero:rivalIds[0]});
    return {rival:rivalIds[0],own:c[0].id,screen,decision:v.itemRolls['0:1'].decision.hero,report:v.result?.report||''};
  })()`);
  assert.match(out.screen,/lobby-team theirs[\s\S]*data-act="item-slot"/,'the other team\'s heroes are the ones to tap');
  assert.ok(out.screen.includes('data-act="item-select" data-hero="'+out.rival+'"'));
  assert.doesNotMatch(out.screen,/lobby-team mine[\s\S]*?data-act="item-slot"[\s\S]*lobby-main/);
  assert.equal(out.decision,out.rival);
  assert.match(out.report,/used Poison Mushroom on /);
});
test('Campaign: restarting before the first fight does not give a new roll',()=>{
  const a=loadApp();
  const out=a.run(`(()=>{
    const order=[8,0,1,2,3,4,5,6,7,9];
    const reveal=()=>{const v=S.campaign;v.status='draft';v.stageOrder=order;const c=getCands('mashup');v.roster={tk1:c[0],tk2:c[1],d1:c[2]};
      campaignPlay();const army=armySelection;armySelection=null;if(!army)return 'no-army';
      campaignPlay(armyCatalog[0].id,army.field,army.cpuId);const roll=itemSelection?.roll;itemSelection=null;return roll;};
    S.campaign={...campaignDefault(),sport:'brawl',teamName:'Restart test'};const rolls=[reveal()];
    for(let i=0;i<4;i++){campaignReset();if(i===2)S.campaign=loadCampaign();rolls.push(reveal());}
    return rolls;})()`);
  assert.ok(out[0]&&out[0]!=='no-army');
  assert.deepEqual([...out],Array(5).fill(out[0]));
});
test('Head-to-Head: rolls are stored with the contest, simultaneous decisions from two devices both land, and a retry cannot change one',async()=>{
  // Two separate page instances (two devices) sharing one contest document behind an exclusive lease.
  const host=loadApp(),guest=loadApp();
  const picks=JSON.parse(host.run(`(()=>{const pool=getCands('mcu'),picks=[];SPORTS.brawl.pos.forEach((p,i)=>{picks.push({s:'host',slot:p.id,cid:pool[i*2].id});picks.push({s:'guest',slot:p.id,cid:pool[i*2+1].id});});return JSON.stringify(picks);})()`));
  let d={id:'v3-item-room',sport:'brawl',poolId:'mcu',status:'armies',host:'h',guest:'g',picks,rules:{upsets:'off'}};
  let held=false,updates=0,contended=0;
  const ref={get:async()=>({data:()=>d}),update:async delta=>{updates++;d={...d,...JSON.parse(JSON.stringify(delta))};held=false;},
    acquire:async()=>{if(held)contended++;while(held)await new Promise(r=>setImmediate(r));held=true;return {acquired:true};}};
  const devices={h:host,g:guest};
  for(const [uid,app] of Object.entries(devices))app.run(`(ref,uid,id)=>{S.cap.db={doc:()=>ref};S.cap.uid=uid;S.h2h.cid=id;}`)(ref,uid,d.id);
  const call=async(uid,code,...args)=>{const app=devices[uid];app.run(`d=>{S.h2h.contest=d;}`)(d);const r=await app.run(code)(...args);held=false;return r;};
  const first=host.run(`armyFirstSide('v3-item-room')`),second=first==='host'?'guest':'host';
  const armies=JSON.parse(host.run(`JSON.stringify(armyCatalog.slice(0,2).map(f=>f.id))`));
  await call(d[first],`id=>pickH2HArmy(id)`,armies[0]);
  await call(d[second],`id=>pickH2HArmy(id)`,armies[1]);
  assert.equal(d.status,'items');
  const rolls={...d.itemRolls};
  assert.ok(rolls.host&&rolls.guest&&rolls.host!==rolls.guest);
  // Each device computes the same rolls on its own.
  for(const app of [host,guest])assert.deepEqual(JSON.parse(app.run(`d=>JSON.stringify(h2hItemRolls(d))`)(d)),rolls);
  const screen=await call('h',`()=>renderRoom()`);
  assert.match(screen,/Decline the item/);
  const hostHero=picks.find(p=>p.s==='host'&&p.slot==='tk1').cid,guestHero=picks.find(p=>p.s==='guest'&&p.slot==='d1').cid;
  // A hero from the other team is refused while the decision is still open.
  const before=updates;
  await call('h',`h=>pickH2HItem(h)`,picks.find(p=>p.s==='guest'&&p.slot==='tk1').cid);
  assert.equal(updates,before);
  assert.equal(d.items?.host,undefined);
  // A copy of the game that does not know the rolled item can still carry on without it.
  assert.match(host.run(`()=>itemChoices('h-item-pick','not-in-this-catalog',{})`)(),/Play without the item/);
  // Both players decide at the same moment.
  for(const app of [host,guest])app.run(`d=>{S.h2h.contest=d;}`)(d);
  await Promise.all([host.run(`h=>pickH2HItem(h)`)(hostHero),guest.run(`()=>pickH2HItem(null)`)()]);
  held=false;
  assert.ok(contended>=1,'the two decisions really overlapped');
  const after=JSON.parse(JSON.stringify(d.items));
  assert.deepEqual(after,{host:{id:rolls.host,hero:hostHero},guest:{id:rolls.guest,hero:null}});
  assert.equal(d.status,'complete');
  // Retries, a changed mind, a hero from the other team: nothing moves.
  const count=updates;
  await call('h',`()=>pickH2HItem(null)`);
  await call('g',`h=>pickH2HItem(h)`,guestHero);
  await call('g',`h=>pickH2HItem(h)`,hostHero);
  assert.equal(updates,count);
  assert.deepEqual(JSON.parse(JSON.stringify(d.items)),after);
  // Replay: every render re-runs the fight from the stored decisions and gets the same report on both devices.
  const one=await call('h',`()=>renderH2HResult(S.h2h.contest)`),two=await call('h',`()=>renderH2HResult(S.h2h.contest)`);
  const theirs=await call('g',`()=>renderH2HResult(S.h2h.contest)`);
  assert.equal(one,two);
  const report=x=>x.match(/<section class="panel item-report"[\s\S]*?<\/section>/)[0];
  assert.equal(report(one),report(theirs));
  assert.ok(report(one).includes(JSON.parse(host.run(`id=>JSON.stringify(DA_ITEMS.get(id).name)`)(rolls.host))));
  assert.match(report(one),/declined it/);
  // A stored item id swapped for a stronger one is ignored: the replay uses the item that was rolled.
  const honest=one,other=ITEMS.CATALOG.find(i=>i.id!==rolls.host&&i.id!==rolls.guest).id;
  d={...d,items:{...d.items,host:{id:other,hero:hostHero}},itemRolls:{...d.itemRolls,host:other}};
  assert.equal(await call('g',`()=>renderH2HResult(S.h2h.contest)`),theirs);
  assert.equal(await call('h',`()=>renderH2HResult(S.h2h.contest)`),honest);
});
