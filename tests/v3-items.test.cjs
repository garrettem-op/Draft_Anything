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
  // The Infinity Ray is Space Racer's own gun; the owner asked for it as an item (2027-01-02).
  assert.deepEqual(ITEMS.get('infinity-ray').users,['Space Racer']);
  assert.ok(!ITEMS.legalPool([[{id:'invincible:space-racer',n:'Space Racer'}],[]]).some(i=>i.id==='infinity-ray'));
  assert.equal(ITEMS.CATALOG.length,38);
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
test('seeded fight: Mulan with the Power Stone turns a loss into a win, and the report says how',()=>{
  const seed='v3-item-flip-22'; // re-picked 2027-01-02: Ben Tennyson and then the Fairly OddParents batch joined the pool, so the seeded draft dealt other teams; 2026-12-30: breakthrough troops and new army sizes changed the old seed's fight (before: 2026-12-27, fight chemistry)
  const base=app.run(`(${fight})(${JSON.stringify(seed)},[null,null])`);
  const hero='toons:mulan';
  assert.ok(base.ids[0].includes(hero));
  const equipped=app.run(`(${fight})(${JSON.stringify(seed)},[{id:'power-stone',hero:${JSON.stringify(hero)}},null])`);
  assert.equal(base.winner,1);
  assert.equal(equipped.winner,0);
  const r=equipped.items[0];
  assert.equal(r.heroName,'Mulan');
  assert.equal(r.universe,'Marvel');
  // On a Damage dealer the stone is single use: one blow, and nothing after it.
  assert.ok(r.fought&&r.added>0&&r.triggers===1&&r.firstRound>=1);
  assert.equal(r.role,'damage');
  assert.equal(r.duration,'single');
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
test('each effect family fires in a real fight, in the job its position gives it, and stays within its limits',()=>{
  const seed='v3-item-families';
  const base=app.run(`(${fight})(${JSON.stringify(seed)},[null,null])`);
  const tank=base.ids[0][0],dps=base.ids[0][2];
  const run=(id,hero)=>app.run(`(${fight})(${JSON.stringify(seed)},[{id:${JSON.stringify(id)},hero:${JSON.stringify(hero)}},null])`).items[0];
  assert.equal(run('mithril-coat',tank).role,'tank');
  assert.ok(run('mithril-coat',tank).prevented>0);
  const space=run('space-stone',dps);
  assert.ok(space.role==='damage'&&space.added>0&&space.triggers===1,'the Space Stone is one blow on a Damage dealer');
  const star=run('super-star',tank);
  assert.ok(star.prevented>0&&star.lastRound<=3);
  assert.ok(run('helmet-of-fate',tank).prevented>0&&run('helmet-of-fate',dps).added>0);
  const felix=run('felix-felicis',tank);
  assert.ok(felix.prevented>0&&felix.lastRound<=6);
  assert.ok(run('darksaber',dps).added>0);
  const ring=run('one-ring',tank);
  assert.ok(ring.prevented>0&&ring.cost>0);
  // Kryptonite does nothing unless a Kryptonian is across the field, in either job.
  for(const hero of [tank,dps]){const k=run('kryptonite',hero);assert.equal(k.added+k.prevented,0);}
});
test('the Time Stone rescues once, a late Reinforcement still gets its six rounds, and a Commander\'s luck goes to the army',()=>{
  let saved=null;
  for(let i=0;i<12&&!saved;i++){
    const seed='v3-item-save-'+i,base=app.run(`(${fight})(${JSON.stringify(seed)},[null,null])`);
    for(const hero of base.ids[0].slice(0,5)){
      const r=app.run(`(${fight})(${JSON.stringify(seed)},[{id:'time-stone',hero:${JSON.stringify(hero)}},null])`).items[0];
      if(r.saved>0){saved=r;break;}
    }
  }
  assert.ok(saved,'a seeded fight in which the Time Stone rewinds a knockout');
  assert.equal(saved.timeline.filter(t=>t.effect==='save').length,1);
  const withFelix=slot=>`(seed=>{const [A,B]=randomRosters('brawl',getCands('toons'),2,rngFrom(seed)).map(x=>teamScore('brawl',x));
      A.armyId='rebel-troopers';B.armyId='gungan-grand-army';A.armyField=DA_ARMY_BATTLE.fields[1];
      A.item={id:'felix-felicis',hero:A.rows.find(r=>r.pos.${slot}).cand.id};
      return playGame('brawl',A,B,0,rngFrom(seed+':fight'),true).combat.items[0];})`;
  // The Reinforcement enters late; Felix Felicis still gives its six rounds from that moment.
  let late=null;
  for(let i=0;i<20&&!late;i++){
    const r=app.run(withFelix('bench'))('v3-item-late-'+i);
    if(r.fought&&r.triggers>0&&r.firstRound>2)late=r;
  }
  assert.ok(late,'a late Reinforcement still gets the luck');
  assert.ok(late.lastRound-late.firstRound<6);
  // In the Commander's hands the luck belongs to the army: the enemy's first three attacks on it cost it nothing.
  const lucky=app.run(withFelix('coach'))('v3-item-late-0');
  assert.equal(lucky.role,'commander');
  assert.equal(lucky.army.uses,3);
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
  const hero=base.ids[0][0],dps=base.ids[0][2],foe=base.ids[1][0],foeDps=base.ids[1][2];
  const run=(id,on=hero)=>app.run(`(${fight})(${JSON.stringify(seed)},[{id:${JSON.stringify(id)},hero:${JSON.stringify(on)}},null])`).items[0];
  assert.ok(run('super-mushroom').healed>0,'the Super Mushroom adds health on entry');
  assert.ok(run('evenstar').healed>0,'the Evenstar mends its bearer');
  for(const id of ['mjolnir','lightsaber','green-lantern-ring','infinity-gauntlet','pandoras-box'])assert.ok(run(id,dps).added>0,id);
  // On a Tank the same items guard instead.
  for(const id of ['mjolnir','green-lantern-ring','infinity-gauntlet'])assert.ok(run(id).prevented>0,id+' on a tank');
  assert.ok(run('aku-aku-mask').prevented>0);
  // The Poison Mushroom is used on the other team, and only on the other team.
  const poison=run('poison-mushroom',foe);
  assert.equal(poison.void,'');
  assert.equal(poison.onEnemy,true);
  assert.equal(poison.heroId,foe);
  assert.ok(poison.sapped>0,'an enemy tank shrinks');
  const light=run('poison-mushroom',foeDps);
  assert.ok(light.sapped>0&&light.prevented>0,'an enemy damage dealer shrinks and hits more lightly');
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
  // The test hero has no signature power and no powers at all, so the wand adds little and the spinach a lot.
  assert.equal(unit.wandSig,114);
  assert.deepEqual([...unit.spinach],[100,190,190,190,190,100]);
  assert.deepEqual([...unit.stun],[60,100]);
  assert.equal(unit.sunder,80);
  assert.deepEqual([...unit.trophy],[120,132]);
  assert.deepEqual([...unit.tempo],[104,116,128]);
  assert.equal(unit.recoil,960);
});
// ---- Owner design of 2026-12-11: durations, a job per position, best users by kind, Commander items and the army.
test('every item has a duration and a job for a Tank, a Damage dealer and the Commander, and best users are kinds of hero',()=>{
  const U=require('../data/item-users.js');
  for(const item of ITEMS.CATALOG){
    const d=ITEMS.describe(item);
    assert.ok(d.durationText&&d.tank&&d.damage&&d.commander&&d.against,item.id);
    const rule=ITEMS.ROLE_RULES[item.id];
    for(const b of [...(rule.best||[]),...(rule.less||[])])assert.ok(U.BUCKETS[b],item.id+' names an unknown kind of hero: '+b);
    // The Commander's job never changes the heroes' fight unless it says so: an army effect or a last-stand effect.
    assert.equal(ITEMS.roleOf({id:'cmd',coach:true}),'commander');
  }
  assert.deepEqual(['single','role','cost','permanent','charges'].filter(k=>!ITEMS.CATALOG.some(i=>ITEMS.ROLE_RULES[i.id].duration===k)),[]);
  for(const id of ['power-stone','space-stone','mind-stone','reality-stone','time-stone','soul-stone','pandoras-box','super-star'])assert.equal(ITEMS.ROLE_RULES[id].duration,'single',id);
  // No bucket is a list of characters: the few named exceptions are documented blade wielders with no technique text.
  assert.ok(Object.values(U.SUPPLEMENT).flat().length<=8);
  for(const id of Object.values(U.SUPPLEMENT).flat())assert.ok(byId.has(id),id);
});
test('who holds it matters: a blade wielder uses a lightsaber better than Luigi, and beskar does far more for Bugs Bunny than for the Hulk',()=>{
  const out=app.run(`(()=>{
    const c=id=>candById('mashup',id),dps={id:'d1'},tank={id:'tk1',tank:true};
    const job=(item,pos,id)=>{const j=DA_ITEMS.jobFor(DA_ITEMS.get(item),pos,c(id));return {fit:j.fit,bucket:j.bucket,effect:j.effect,text:j.text};};
    const blow=(item,id)=>{const A={id,side:0,hp:1000,maxHp:1000,name:id},B={id:'b',side:1,hp:1000,maxHp:1000,name:'b'};
      const gear=DA_ITEMS.attach([{item:{id:item,hero:id},rows:[{pos:dps,cand:c(id)}]},{rows:[{pos:dps,cand:{id:'b',n:'B'}}]}],[[A],[B]],()=>{});
      return gear.strike(A,B,100,{round:1,signature:false,domain:'physical',finisher:''});};
    const guard=(item,id)=>{const A={id,side:0,hp:1000,maxHp:1000,name:id,tank:true},B={id:'b',side:1,hp:1000,maxHp:1000,name:'b'};
      const gear=DA_ITEMS.attach([{item:{id:item,hero:id},rows:[{pos:tank,cand:c(id)}]},{rows:[{pos:dps,cand:{id:'b',n:'B'}}]}],[[A],[B]],()=>{});
      return ['tech','physical','magic'].map(domain=>gear.strike(B,A,100,{round:1,signature:false,domain,finisher:''}));};
    return {hector:job('lightsaber',dps,'actionmovies:hector'),luigi:job('lightsaber',dps,'games:luigi'),hectorBlow:blow('lightsaber','actionmovies:hector'),luigiBlow:blow('lightsaber','games:luigi'),
      hulk:job('beskar-armor',tank,'mcu:hulk'),bugs:job('beskar-armor',tank,'toons:bugs-bunny'),hulkGuard:guard('beskar-armor','mcu:hulk'),bugsGuard:guard('beskar-armor','toons:bugs-bunny'),
      buckets:['actionmovies:hector','games:luigi','mcu:hulk','toons:bugs-bunny'].map(id=>DA_ITEM_USERS.bucketsOf(c(id)))};})()`);
  assert.equal(out.hector.fit,'best');
  assert.equal(out.hector.bucket,'blade');
  assert.equal(out.luigi.fit,'');
  assert.ok(out.hectorBlow>out.luigiBlow&&out.luigiBlow>100,`Hector ${out.hectorBlow} vs Luigi ${out.luigiBlow}`);
  assert.equal(out.hulk.fit,'less');
  assert.equal(out.bugs.fit,'');
  // Blaster fire, an ordinary blow, a spell: beskar stops the first two for Bugs Bunny and barely matters for the Hulk; magic goes through.
  assert.ok(out.bugsGuard[0]<=60&&out.bugsGuard[1]<=60&&out.bugsGuard[2]===100,JSON.stringify(out.bugsGuard));
  assert.ok(out.hulkGuard[0]>=80&&out.hulkGuard[0]<100,JSON.stringify(out.hulkGuard));
  assert.ok(out.buckets[0].includes('blade')&&!out.buckets[1].includes('blade')&&out.buckets[2].includes('armoured')&&out.buckets[3].includes('unarmoured'));
});
test('"no powers of their own" never covers a hero the power tier filter or speed marks as powered (Makkari)',()=>{
  const out=JSON.parse(app.run(`(()=>{const U=DA_ITEM_USERS,T=DA_TIER_FILTER;U.reset();
    const all=getCands('mashup'),c=id=>all.find(x=>x.id===id);
    return JSON.stringify({wrong:all.filter(x=>U.inBucket(x,'powerless')&&(T.tierOf(x)!=='normal'||U.inBucket(x,'speedster'))).map(x=>x.id),
      makkari:U.bucketsOf(c('mcu:makkari')),cyclops:U.inBucket(c('mcu:cyclops'),'powerless'),
      count:all.filter(x=>U.inBucket(x,'powerless')).length});})()`));
  assert.deepEqual(out.wrong,[]);
  assert.ok(!out.makkari.includes('powerless')&&out.makkari.includes('speedster'),JSON.stringify(out.makkari));
  assert.equal(out.cyclops,false);
  assert.ok(out.count>300,String(out.count));
});
test('the same item does a different job by position: the Green Lantern ring shields both tanks on a Tank and strikes on a Damage dealer',()=>{
  const out=app.run(`(()=>{
    const mk=(id,side,tank)=>({id,side,hp:1000,maxHp:1000,name:id,tank:!!tank});
    const setup=(item,pos)=>{const A=mk('a',0,pos.tank),T=mk('t',0,true),D=mk('d',0,false),B=mk('b',1);
      const says=[];
      const gear=DA_ITEMS.attach([{item:{id:item,hero:'a'},rows:[{pos,cand:{id:'a',n:'A'}},{pos:{id:'tk2',tank:true},cand:{id:'t',n:'T'}},{pos:{id:'d2'},cand:{id:'d',n:'D'}}]},{rows:[{pos:{id:'d1'},cand:{id:'b',n:'B'}}]}],[[A,T,D],[B]],e=>says.push(e.say||e.effect));
      const hit=(f,t,n=100,ctx={})=>gear.strike(f,t,n,{round:1,signature:false,domain:'physical',finisher:'',...ctx});
      return {A,T,D,B,gear,hit,says};};
    const tank=setup('green-lantern-ring',{id:'tk1',tank:true}),dps=setup('green-lantern-ring',{id:'d1'});
    const stone=setup('power-stone',{id:'d1'}),mask=setup('aku-aku-mask',{id:'tk1',tank:true}),time=setup('time-stone',{id:'tk1',tank:true});
    time.T.hp=0;time.gear.settle(time.B,time.T,100,{round:1});const first=time.T.hp;time.T.hp=0;time.gear.settle(time.B,time.T,100,{round:2});
    return {
      onTank:{self:tank.hit(tank.B,tank.A),otherTank:tank.hit(tank.B,tank.T),damageDealer:tank.hit(tank.B,tank.D),own:tank.hit(tank.A,tank.B),says:tank.says,role:tank.gear.report()[0].role},
      onDps:{teammate:dps.hit(dps.B,dps.T),blows:[dps.hit(dps.A,dps.B),dps.hit(dps.A,dps.B)],role:dps.gear.report()[0].role},
      stone:[1,2,3].map(()=>stone.hit(stone.A,stone.B,100,{signature:true,domain:'cosmic'})),
      mask:[mask.hit(mask.B,mask.A),mask.hit(mask.B,mask.T),mask.hit(mask.B,mask.T),mask.hit(mask.B,mask.A)],
      time:[first,time.T.hp]};})()`);
  assert.equal(out.onTank.role,'tank');
  assert.ok(out.onTank.self<100&&out.onTank.otherTank<100,'both tanks are covered');
  assert.equal(out.onTank.damageDealer,100,'a damage dealer is not under the shield');
  assert.equal(out.onTank.own,100,'on a Tank the ring does not strike');
  assert.ok(out.onTank.says.includes('covers a teammate'));
  assert.equal(out.onDps.role,'damage');
  assert.equal(out.onDps.teammate,100);
  assert.ok(out.onDps.blows[1]>100,'on a Damage dealer every second strike carries a construct');
  // Single use means once: the Power Stone's one great blow, three mask charges, one rewind.
  assert.ok(out.stone[0]>=180&&out.stone[1]===100&&out.stone[2]===100,JSON.stringify(out.stone));
  assert.deepEqual([...out.mask],[1,1,1,100]);
  assert.ok(out.time[0]>0&&out.time[1]===0,'the other tank is rewound once and only once');
});
test('an item in the Commander\'s hands changes the army: the Silmarils hallow it, the herb favours the Dora Milaje, and the heroes\' fight is left alone',()=>{
  const out=app.run(`(()=>{
    const team=(item,armies)=>{const cmd={pos:{id:'cmd',coach:true},cand:{id:'c',n:'C'}};
      const teams=[{item:item?{id:item,hero:'c'}:null,rows:[cmd]},{rows:[{pos:{id:'cmd',coach:true},cand:{id:'e',n:'E'}}]}];
      const m=DA_ITEMS.armyEffects(teams,armies);return m?{mine:{attack:m[0].attack,defense:m[0].defense,ranged:m[0].ranged,opening:m[0].opening,storm:!!m[0].storm},theirs:{edge:m[1].edge,feared:!!m[1].feared,unsupported:m[1].unsupported,undoctrined:m[1].undoctrined,snapped:m[1].snapped}}:null;};
    const battle=(item,seed)=>{const [A,B]=randomRosters('brawl',getCands('toons'),2,rngFrom(seed)).map(x=>teamScore('brawl',x));
      A.armyId='dora-milaje';B.armyId='xerxes-infantry';A.armyField=DA_ARMY_BATTLE.fields[0];
      if(item)A.item={id:item,hero:A.rows.find(r=>r.pos.coach).cand.id};
      const g=playGame('brawl',A,B,0,rngFrom(seed+':fight'),true);
      return {item:g.combat.items?.[0]||null,states:g.combat.army.states.map(s=>[s.casualties,s.initial])};};
    let plain=[0,0],holy=[0,0],record=null;
    for(let i=0;i<12;i++){const a=battle(null,'v3-army-item-'+i),b=battle('silmaril','v3-army-item-'+i);
      plain[0]+=a.states[0][0];plain[1]+=a.states[1][0];holy[0]+=b.states[0][0];holy[1]+=b.states[1][0];record=b.item;}
    return {none:team(null,['dora-milaje','spartans-300-film']),noArmyJob:team('lightsaber',['dora-milaje','spartans-300-film']),
      silmaril:team('silmaril',['spartans-300-film','achaeans']),gryffindor:team('sword-of-gryffindor',['spartans-300-film','achaeans']),
      herbDora:team('heart-shaped-herb',['dora-milaje','achaeans']),herbOther:team('heart-shaped-herb',['spartans-300-film','achaeans']),
      stingOrcs:team('sting',['rohirrim','moria-orcs']),stingMen:team('sting',['rohirrim','achaeans']),
      pym:team('pym-particles',['rohirrim','achaeans']),palantir:team('palantir',['rohirrim','achaeans']),gauntlet:team('infinity-gauntlet',['rohirrim','achaeans']),
      plain,holy,record};})()`);
  assert.equal(out.none,null);
  assert.equal(out.noArmyJob,null,'a lightsaber does nothing for an army');
  for(const id of ['gryffindor','herbOther','stingMen'])assert.ok(out.silmaril.mine.attack>out[id].mine.attack,'the Silmarils are the biggest army boost');
  assert.ok(out.silmaril.mine.defense>out.gryffindor.mine.defense&&out.gryffindor.mine.defense>0);
  assert.ok(out.herbDora.mine.attack>out.herbOther.mine.attack*3&&out.herbDora.mine.defense>0&&out.herbOther.mine.defense===0);
  assert.ok(out.stingOrcs.mine.attack>out.stingMen.mine.attack*3);
  assert.ok(out.pym.theirs.unsupported&&out.palantir.theirs.undoctrined&&out.gauntlet.theirs.snapped===.5);
  // Silmaril-powered Dora Milaje: over twelve seeded battles the same few guards cut down more of the enemy.
  assert.ok(out.holy[1]>out.plain[1],JSON.stringify([out.plain,out.holy]));
  assert.equal(out.record.role,'commander');
  assert.ok(out.record.army.added>0);
  const html=app.run(`r=>itemReportHTML({items:[r]},['Us','Them'])`)(out.record);
  assert.match(html,/\(Commander\)/);
  assert.match(html,/With the army: \d+ more enemy troops down/);
});
test('the CPU gives an item to the hero and position that use it best',()=>{
  const out=app.run(`(()=>{
    const c=id=>candById('mashup',id);
    const rows=[{pos:{id:'tk1',tank:true},cand:c('games:luigi'),fit:80},{pos:{id:'d1'},cand:c('actionmovies:hector'),fit:60},{pos:{id:'d2'},cand:c('toons:bugs-bunny'),fit:70},
      {pos:{id:'bn',bench:true},cand:c('mcu:hulk'),fit:99},{pos:{id:'cmd',coach:true},cand:c('lotr:aragorn'),fit:90}];
    const foes=[c('mcu:thor')];
    const pick=(id,o)=>DA_ITEMS.cpuEquip(id,rows,foes,o).hero;
    return {saber:pick('lightsaber',{army:true}),mask:pick('aku-aku-mask',{army:true}),silmarilArmy:pick('silmaril',{army:true}),silmarilNone:pick('silmaril',{}),krypt:pick('kryptonite',{army:true})};})()`);
  assert.equal(out.saber,'actionmovies:hector','the blade wielder gets the lightsaber');
  assert.equal(out.mask,'games:luigi','a shield goes to the front');
  assert.equal(out.silmarilArmy,'lotr:aragorn','with an army on the field the Silmarils go to the Commander');
  assert.notEqual(out.silmarilNone,'lotr:aragorn');
  assert.equal(out.krypt,null,'no Kryptonian across the field: declined');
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
