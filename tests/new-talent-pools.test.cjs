const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');

const root=path.resolve(__dirname,'..');
const read=(file)=>fs.readFileSync(path.join(root,file),'utf8');
const newly=['dc','lotr','harrypotter'];
const old=['nba','mcu','toons','muppets','games','pokemon','starwars'];
const modules=[
  'data/new-pool-core.js',
  'data/pools-dc.js','data/pools-middle-earth.js','data/pools-harry-potter.js','data/pools-action-movies.js','data/pools-anime.js','data/pools-invincible.js','data/pools-theboys.js',
  'data/new-pool-traits.js','data/new-pool-powers.js',
  'data/pool-lore-dc.js','data/pool-lore-middle-earth.js','data/pool-lore-harry-potter.js','data/pool-lore-anime.js','data/pool-lore-invincible.js','data/pool-lore-theboys.js'
];

function harness(){
  let paid=0;
  const cx=vm.createContext({
    window:{}, S:{custom:{},campaign:{step:0,stageOrder:[10,1,2,3,4,5,6,7,8,9],
      history:[],sport:'brawl',roster:{},status:'draft'}},
    SPORTS:{brawl:{pos:[
      ...Array.from({length:6},(_,i)=>({id:'fighter'+i,coach:false})),
      {id:'commander',coach:true}
    ]}},
    KnowledgeEngine:{has:()=>false,challenge:()=>{paid++;throw Error('Paid AI research was called')}},
    muppetForceOf:()=>null,MUPPET_FORCE_RULE:{campaignMinimum:65},
    lsGet:()=>({}),lsSet:()=>{}
  });
  for(const module of modules)vm.runInContext(read(module),cx,{filename:module});
  const html=read('index.html');
  const block=(start,end)=>{
    const a=html.indexOf(start);const b=html.indexOf(end,a);
    assert.ok(a>=0&&b>a,'missing app segment '+start);
    return html.slice(a,b);
  };
  vm.runInContext('const POOLS=Object.assign({},window.DA_ADDED_POOLS);',cx);
  for(const id of old){
    const start=html.indexOf('POOLS.'+id+' =');
    const end=html.indexOf('};',start);
    assert.ok(start>=0&&end>start,'pool missing '+id);
    vm.runInContext(html.slice(start,end+2),cx);
  }
  vm.runInContext("POOLS.mashup={id:'mashup',name:'All-Star Mashup',entries:[]};",cx);
  vm.runInContext('const GROUPS={};const SYN_MEMBERS={};const SIGS={};const BOOM_SET={};',cx);
  vm.runInContext(block('function registerCustomLinks(', '// Returns { total, links:'),cx);
  vm.runInContext(block('function clampAttr(','function initials('),cx);
  vm.runInContext(block('function mashupOnly(', 'function poolFaces('),cx);
  for(const file of ['data/character-abilities.js','data/campaign-eligibility.js','data/campaign.js'])
    vm.runInContext(read(file),cx,{filename:file});
  const evaluate=(expr)=>vm.runInContext(expr,cx);
  const candidate=(pool,name)=>{
    const c=evaluate('getCands('+JSON.stringify(pool)+')').find(x=>x.n===name);
    assert.ok(c,pool+':'+name+' must be in roster');
    return c;
  };
  const allowed=(pool,name,rule,pos=null)=>{
    cx.subject=candidate(pool,name);cx.subjectRule=rule;cx.subjectPos=pos;
    return evaluate('campaignAllowed(subject,subjectRule,subjectPos)');
  };
  return {cx,evaluate,candidate,allowed,paid:()=>paid,html};
}

test('new pools are seeded, have 64+ entries, and use all twelve attribute slots',()=>{
  const h=harness();
  assert.equal(h.evaluate("getCands('dc').length"),105);
  assert.equal(h.evaluate("getCands('lotr').length"),128);
  assert.equal(h.evaluate("getCands('harrypotter').length"),106);
  for(const pool of newly){
    const roster=h.evaluate('getCands('+JSON.stringify(pool)+')');
    assert.ok(roster.length>=64,pool+' must work for two 32-person hockey teams');
    assert.equal(new Set(roster.map(c=>c.id)).size,roster.length,pool+' unique slugs');
    for(const c of roster){
      assert.equal(c.pool,pool);
      assert.equal(c.a.length,12,pool+':'+c.n);
      assert.ok(c.a.every(x=>Number.isInteger(x)&&x>=1&&x<=99),pool+':'+c.n);
      assert.ok(c.t&&typeof c.t==='string');
      assert.ok(Array.isArray(c.taxonomy));
      assert.ok(typeof c.archetype==='string');
    }
  }
});

test('the new pools participate in the picker and Mashup without deleting past pools',()=>{
  const h=harness();
  const builtin=h.evaluate('BUILTIN');
  for(const pool of [...old,...newly,'mashup'])assert.ok(builtin.includes(pool),pool);
  const mashup=h.evaluate("getCands('mashup')");
  assert.equal(mashup.length,1523); // includes all seven new fighters, no name collisions
  for(const pool of [...old,...newly])assert.ok(mashup.some(c=>c.pool===pool),pool);
  for(const pool of newly){
    const candidates=h.evaluate('getCands('+JSON.stringify(pool)+')');
    assert.ok(candidates.every(c=>mashup.some(m=>m.id===c.id)),pool);
  }
});

test('seeded Middle-earth includes early ages and supernatural mythic figures',()=>{
  const h=harness();
  for(const name of ['Frodo Baggins','Gandalf','Morgoth (Melkor)','Ungoliant',
    'Fëanor','Fingolfin','Finrod Felagund','Lúthien Tinúviel','Eärendil',
    'Sauron','Ar-Pharazôn','Glaurung','Ancalagon the Black','Gwaihir',
    'Manwë','Varda (Elbereth)','Melian','Arien']){
    h.candidate('lotr',name);
  }
  assert.equal(h.evaluate("getCands('lotr').filter(c=>c.taxonomy.includes('First Age')).length")>20,true);
});

test('new pool Campaign eligibility includes powers, gender, youth and powerless characters',()=>{
  const h=harness();
  const positive=[
    ['dc','Superman','flight'],['dc','Batman','tech'],
    ['dc','Batman','mortal'],['dc','Wonder Woman','women'],
    ['dc','The Flash (Barry Allen)','red'],['dc','Robin (Damian Wayne)','kids'],
    ['lotr','Gandalf','magic'],['lotr','Smaug','flight'],
    ['lotr','Galadriel','women'],
    ['lotr','Frodo Baggins','mortal'],['lotr','Gwaihir','flight'],
    ['harrypotter','Harry Potter','magic'],['harrypotter','Harry Potter','flight'],
    ['harrypotter','Hermione Granger','kids'],['harrypotter','Bellatrix Lestrange','magic'],
    ['harrypotter','Jacob Kowalski','mortal'],['harrypotter','Fawkes','healing']
  ];
  const negative=[
    ['lotr','Glaurung','flight'], // Wingless dragon
    ['dc','Batman','flight'],
    ['harrypotter','Jacob Kowalski','magic'],
    ['harrypotter','Argus Filch','magic'],
    ['lotr','Gandalf','mortal'],
    ['dc','Bane','mortal'],
    ['dc','Black Canary','mortal']
  ];
  for(const [p,n,r] of positive)assert.equal(h.allowed(p,n,r),true,p+':'+n+' '+r);
  for(const [p,n,r] of negative)assert.equal(h.allowed(p,n,r),false,p+':'+n+' '+r);
  assert.equal(h.paid(),0);
});

test('all new pool characters can be evaluated against twelve offline power themes',()=>{
  const h=harness();
  const rules=['flight','magic','psychic','aquatic','fire','ice','electric','tech',
    'stealth','teleport','healing','giants'];
  let checks=0;
  for(const pool of newly){
    for(const c of h.evaluate('getCands('+JSON.stringify(pool)+')')){
      h.cx.subject=c;
      for(const rule of rules){
        h.cx.subjectRule=rule;
        assert.equal(typeof h.evaluate('campaignAllowed(subject,subjectRule)'),'boolean',pool+':'+c.n+' '+rule);
        checks++;
      }
    }
  }
  assert.equal(checks,339*12);
  assert.equal(h.paid(),0);
});

test('separate Claude-owned lore maps replace card descriptions without altering identities or stats',()=>{
  const h=harness();
  const baseline=h.candidate('dc','Superman');
  h.cx.window.DA_POOL_LORE.dc.Superman={
    short:'Kryptonian flying guardian whose compassion guides his cosmic strength',
    biography:'Detailed original prose here',powers:['Flight','Heat vision'],
    feats:[],limitations:[],sources:['https://www.dc.com/characters/superman']
  };
  h.cx.poolUnderTest=h.evaluate("POOLS.dc");
  const fresh=h.evaluate('poolCandidates(poolUnderTest)').find(c=>c.n==='Superman');
  assert.match(fresh.t,/Kryptonian flying guardian/);
  assert.equal(fresh.id,baseline.id);
  assert.equal(fresh.a.join(','),baseline.a.join(','));
  assert.equal(h.cx.window.DA_ADDED_POOLS.dc.entries[0][2], 'Kryptonian protector with flight and heat vision');
  assert.equal(h.paid(),0);
});

test('new pool identity and power metadata never references absent roster characters',()=>{
  const h=harness();
  const windows=h.cx.window;
  for(const tags of [windows.DA_NEW_POOL_TRAITS,windows.DA_NEW_POOL_POWERS]){
    for(const [rule,byPool] of Object.entries(tags)){
      for(const [pool,ids] of Object.entries(byPool)){
        const names=new Set(h.evaluate('getCands('+JSON.stringify(pool)+')').map(x=>x.n));
        for(const id of ids)assert.ok(names.has(id),rule+':'+pool+':'+id);
      }
    }
  }
});

test('distinct pool emblems, color palettes, and script imports are configured',()=>{
  const html=read('index.html');
  for(const script of modules){
    assert.equal(require('./lib/html-scripts.cjs').scriptTags(html,script).length,1,script);
  }
  for(const pool of newly){
    assert.ok(html.includes('tc-pool-'+pool),pool+' trading card emblem');
    assert.ok(html.includes('data-pool="'+pool+'"'),pool+' card art');
  }
  assert.match(html,/dc: \['#2157A5'/);
  assert.match(html,/lotr: \['#3C6540'/);
  assert.match(html,/harrypotter: \['#604A7C'/);
});

test('Commanders may qualify through concrete team support, without personal challenge powers',()=>{
  const h=harness();
  const evidence=[
    ['starwars','Jar Jar Binks','aquatic','Gungan Aquatic Mobilization'],
    ['lotr','Gandalf','flight','Alliance of the Great Eagles'],
    ['harrypotter','Madam Hooch','flight','Hogwarts Flight Instructor']
  ];
  for(const [pool,name,rule,label] of evidence){
    const c=h.candidate(pool,name);
    h.cx.subject=c;h.cx.subjectRule=rule;
    const source=h.evaluate("campaignCommanderSpecialty(subject,subjectRule,{coach:true})");
    assert.equal(source.label,label);
    assert.equal(h.allowed(pool,name,rule,{coach:true}),true,pool+':'+name+' should command '+rule);
    assert.equal(h.evaluate("campaignCommanderSpecialty(subject,subjectRule,{coach:false})"),null);
  }
  assert.equal(h.allowed('lotr','Gandalf','flight',{coach:false}),false,
    'Gandalf can coordinate Great Eagles but must not be granted personal flight');
  // Owner ruling 2026-11-09: Skyborne is pilots and flyers; a broom flyer qualifies personally.
  assert.equal(h.allowed('harrypotter','Madam Hooch','flight',{coach:false}),true,
    'Madam Hooch personally flies a broom (seeded flight tag)');
  assert.equal(h.allowed('starwars','Jar Jar Binks','aquatic',{coach:false}),true,
    'Jar Jar also personally qualifies via amphibious Gungan species evidence');
  assert.equal(h.allowed('starwars','Jar Jar Binks','flight',{coach:true}),false,
    'A Gungan general is not automatically an aerial commander');
  assert.equal(h.paid(),0);
});


test('every roster member is evaluated by all 46 Campaign challenges with explainable outcomes',()=>{
  const h=harness();
  const report=h.evaluate(`(()=>{
    const characters=getCands('mashup');
    const stages=[...CAMPAIGN_STAGES,...CAMPAIGN_EXTRA];
    const errors=[];
    const coverage={};
    for(const stage of stages)coverage[stage.rule]={eligible:0,rejected:0};
    for(const character of characters){
      for(const stage of stages){
        const evaluation=campaignEligibilityResult(character,stage.rule);
        const allowed=campaignAllowed(character,stage.rule);
        if(typeof evaluation.allowed!=='boolean'||!evaluation.reason||allowed!==evaluation.allowed)
          errors.push(character.pool+':'+character.n+' / '+stage.rule);
        coverage[stage.rule][allowed?'eligible':'rejected']++;
      }
    }
    return {count:characters.length,ruleCount:stages.length,errors,coverage};
  })()`);
  assert.equal(report.count,1523);
  assert.equal(report.ruleCount,46);
  assert.deepEqual([...report.errors],[],'Every rule and character must produce one consistent explanation');
  for(const [rule,counts] of Object.entries(report.coverage))
    assert.equal(counts.eligible+counts.rejected,1523,rule+' missed characters');
  assert.equal(h.paid(),0,'Full audit must not initiate paid AI research');
});

test('Here Be Dragons is fully audited, live, and qualifies only its audited dragons',()=>{
  const h=harness();
  h.evaluate(read('data/campaign-audits/dragon.js'));
  const r=h.evaluate(`(()=>{
    const ok=getCands('mashup').filter(c=>campaignAllowed(c,'dragon')).map(c=>c.pool+':'+c.n).sort();
    const stage=CAMPAIGN_STAGES.length+CAMPAIGN_EXTRA.findIndex(s=>s.rule==='dragon');
    return {ok,missing:campaignAuditMissing('dragon'),live:campaignAuditLive('dragon'),inRotation:campaignEligibleStageIds('brawl').includes(stage),limit:campaignLimit('brawl','dragon')};
  })()`);
  assert.deepEqual([...r.missing],[]);
  assert.equal(r.live,true);
  assert.equal(r.inRotation,true);
  assert.ok(r.ok.length>=2*r.limit,r.ok.length+' dragons for a limit of '+r.limit);
  for(const id of ['lotr:Smaug','games:Spyro','toons:Mushu','toons:Maleficent','games:Dovahkiin','pokemon:Dragonite','harrypotter:Norbert (Norberta)'])
    assert.ok(r.ok.includes(id),id);
  for(const id of ['toons:Po','games:Bowser','pokemon:Gyarados','lotr:Bilbo Baggins','harrypotter:Charlie Weasley'])
    assert.ok(!r.ok.includes(id),id);
  assert.equal(h.paid(),0);
});

test('The Swordsmen is fully audited, live, and keeps knives, claws and spears out',()=>{
  const h=harness();
  h.evaluate(read('data/campaign-audits/sword.js'));
  const r=h.evaluate(`(()=>{
    const ok=getCands('mashup').filter(c=>campaignAllowed(c,'sword')).map(c=>c.pool+':'+c.n);
    const stage=CAMPAIGN_STAGES.length+CAMPAIGN_EXTRA.findIndex(s=>s.rule==='sword');
    return {ok,live:campaignAuditLive('sword'),inRotation:campaignEligibleStageIds('brawl').includes(stage)};
  })()`);
  assert.equal(r.live,true);
  assert.equal(r.inRotation,true);
  for(const id of ['lotr:Aragorn','starwars:Darth Vader','games:Link','toons:Mulan','dc:Wonder Woman','actionmovies:Maximus Decimus Meridius'])
    assert.ok(r.ok.includes(id),id);
  for(const id of ['mcu:Wolverine','mcu:Elektra','lotr:Legolas','toons:Raphael','games:Sonic the Hedgehog','dc:Aquaman'])
    assert.ok(!r.ok.includes(id),id);
});

test('Bullseye is fully audited, live, and keeps thrown weapons and bowless arrows out',()=>{
  const h=harness();
  h.evaluate(read('data/campaign-audits/archer.js'));
  const r=h.evaluate(`(()=>{
    const ok=getCands('mashup').filter(c=>campaignAllowed(c,'archer')).map(c=>c.pool+':'+c.n);
    const stage=CAMPAIGN_STAGES.length+CAMPAIGN_EXTRA.findIndex(s=>s.rule==='archer');
    return {ok,missing:campaignAuditMissing('archer'),live:campaignAuditLive('archer'),inRotation:campaignEligibleStageIds('brawl').includes(stage),limit:campaignLimit('brawl','archer')};
  })()`);
  assert.deepEqual([...r.missing],[]);
  assert.equal(r.live,true);
  assert.equal(r.inRotation,true);
  assert.ok(r.ok.length>=2*r.limit,r.ok.length+' archers for a limit of '+r.limit);
  for(const id of ['mcu:Hawkeye','lotr:Legolas','dc:Green Arrow','games:Link','actionmovies:Neytiri','starwars:Chewbacca','mcu:Yondu'])
    assert.ok(r.ok.includes(id),id);
  for(const id of ['mcu:Bullseye','toons:Sokka','lotr:Aragorn','dc:Batman'])
    assert.ok(!r.ok.includes(id),id);
  assert.equal(h.paid(),0);
});

test('Quick Draw is fully audited, live, and keeps mounted and built-in guns out',()=>{
  const h=harness();
  h.evaluate(read('data/campaign-audits/gunslinger.js'));
  const r=h.evaluate(`(()=>{
    const ok=getCands('mashup').filter(c=>campaignAllowed(c,'gunslinger')).map(c=>c.pool+':'+c.n);
    const stage=CAMPAIGN_STAGES.length+CAMPAIGN_EXTRA.findIndex(s=>s.rule==='gunslinger');
    return {ok,missing:campaignAuditMissing('gunslinger'),live:campaignAuditLive('gunslinger'),inRotation:campaignEligibleStageIds('brawl').includes(stage),limit:campaignLimit('brawl','gunslinger')};
  })()`);
  assert.deepEqual([...r.missing],[]);
  assert.equal(r.live,true);
  assert.equal(r.inRotation,true);
  assert.ok(r.ok.length>=2*r.limit,r.ok.length+' gunslingers for a limit of '+r.limit);
  for(const id of ['starwars:Han Solo','mcu:The Punisher','dc:Deadshot','toons:Yosemite Sam','games:Master Chief','actionmovies:John Wick'])
    assert.ok(r.ok.includes(id),id);
  for(const id of ['mcu:War Machine','games:Samus Aran','games:Mega Man','dc:Batman','dc:Cyborg'])
    assert.ok(!r.ok.includes(id),id);
  assert.equal(h.paid(),0);
});

test('Dojo Masters is fully audited, live, and keeps untrained brawlers out',()=>{
  const h=harness();
  h.evaluate(read('data/campaign-audits/martial-arts.js'));
  const r=h.evaluate(`(()=>{
    const ok=getCands('mashup').filter(c=>campaignAllowed(c,'martial-arts')).map(c=>c.pool+':'+c.n);
    const stage=CAMPAIGN_STAGES.length+CAMPAIGN_EXTRA.findIndex(s=>s.rule==='martial-arts');
    return {ok,missing:campaignAuditMissing('martial-arts'),live:campaignAuditLive('martial-arts'),inRotation:campaignEligibleStageIds('brawl').includes(stage),limit:campaignLimit('brawl','martial-arts')};
  })()`);
  assert.deepEqual([...r.missing],[]);
  assert.equal(r.live,true);
  assert.equal(r.inRotation,true);
  assert.ok(r.ok.length>=2*r.limit,r.ok.length+' martial artists for a limit of '+r.limit);
  for(const id of ['mcu:Shang-Chi','dc:Batman','toons:Po','games:Ryu','games:Chun-Li','actionmovies:John Wick'])
    assert.ok(r.ok.includes(id),id);
  for(const id of ['mcu:Hulk','mcu:Luke Cage','toons:Shrek','games:Blanka','games:Mario'])
    assert.ok(!r.ok.includes(id),id);
  assert.equal(h.paid(),0);
});

test('Shifting Shapes is fully audited, live, and keeps single fixed transformations out',()=>{
  const h=harness();
  h.evaluate(read('data/campaign-audits/shapeshifter.js'));
  const r=h.evaluate(`(()=>{
    const ok=getCands('mashup').filter(c=>campaignAllowed(c,'shapeshifter')).map(c=>c.pool+':'+c.n);
    const stage=CAMPAIGN_STAGES.length+CAMPAIGN_EXTRA.findIndex(s=>s.rule==='shapeshifter');
    return {ok,missing:campaignAuditMissing('shapeshifter'),live:campaignAuditLive('shapeshifter'),inRotation:campaignEligibleStageIds('brawl').includes(stage),limit:campaignLimit('brawl','shapeshifter')};
  })()`);
  assert.deepEqual([...r.missing],[]);
  assert.equal(r.live,true);
  assert.equal(r.inRotation,true);
  assert.ok(r.ok.length>=2*r.limit,r.ok.length+' shapeshifters for a limit of '+r.limit);
  for(const id of ['mcu:Mystique','mcu:Loki','dc:Martian Manhunter','dc:Beast Boy','toons:Genie','pokemon:Ditto'])
    assert.ok(r.ok.includes(id),id);
  for(const id of ['mcu:Hulk','mcu:Ant-Man','harrypotter:Minerva McGonagall','lotr:Beorn','toons:Optimus Prime'])
    assert.ok(!r.ok.includes(id),id);
  assert.equal(h.paid(),0);
});

test('Royal Court is fully audited, live, and keeps nicknames and nobility out',()=>{
  const h=harness();
  h.evaluate(read('data/campaign-audits/royalty.js'));
  const r=h.evaluate(`(()=>{
    const ok=getCands('mashup').filter(c=>campaignAllowed(c,'royalty')).map(c=>c.pool+':'+c.n);
    const stage=CAMPAIGN_STAGES.length+CAMPAIGN_EXTRA.findIndex(s=>s.rule==='royalty');
    return {ok,missing:campaignAuditMissing('royalty'),live:campaignAuditLive('royalty'),inRotation:campaignEligibleStageIds('brawl').includes(stage),limit:campaignLimit('brawl','royalty')};
  })()`);
  assert.deepEqual([...r.missing],[]);
  assert.equal(r.live,true);
  assert.equal(r.inRotation,true);
  assert.ok(r.ok.length>=2*r.limit,r.ok.length+' royals for a limit of '+r.limit);
  for(const id of ['mcu:Black Panther','dc:Aquaman','lotr:Aragorn','toons:Simba','starwars:Leia Organa','starwars:Bo-Katan Kryze','starwars:Darth Maul','games:Princess Peach'])
    assert.ok(r.ok.includes(id),id);
  for(const id of ['mcu:Kingpin','mcu:Ghost Rider (Johnny Blaze)','pokemon:Nidoking','starwars:Count Dooku','lotr:Denethor II'])
    assert.ok(!r.ok.includes(id),id);
  assert.equal(h.paid(),0);
});

test('Graveyard Shift is fully audited, live, and keeps the living out',()=>{
  const h=harness();
  h.evaluate(read('data/campaign-audits/undead.js'));
  const r=h.evaluate(`(()=>{
    const ok=getCands('mashup').filter(c=>campaignAllowed(c,'undead')).map(c=>c.pool+':'+c.n);
    const stage=CAMPAIGN_STAGES.length+CAMPAIGN_EXTRA.findIndex(s=>s.rule==='undead');
    return {ok,missing:campaignAuditMissing('undead'),live:campaignAuditLive('undead'),inRotation:campaignEligibleStageIds('brawl').includes(stage),limit:campaignLimit('brawl','undead')};
  })()`);
  assert.deepEqual([...r.missing],[]);
  assert.equal(r.live,true);
  assert.equal(r.inRotation,true);
  assert.ok(r.ok.length>=2*r.limit,r.ok.length+' undead for a limit of '+r.limit);
  for(const id of ['dc:Solomon Grundy','lotr:Witch-king of Angmar','games:Scorpion','pokemon:Gengar','harrypotter:Nearly Headless Nick','starwars:Yoda'])
    assert.ok(r.ok.includes(id),id);
  for(const id of ['mcu:Ghost Rider (Johnny Blaze)','mcu:Hela','harrypotter:Dementor','lotr:Sauron','starwars:Obi-Wan Kenobi'])
    assert.ok(!r.ok.includes(id),id);
  assert.equal(h.paid(),0);
});

test('Earthshakers is fully audited, live, and keeps diggers and ground pounds out',()=>{
  const h=harness();
  h.evaluate(read('data/campaign-audits/earth.js'));
  const r=h.evaluate(`(()=>{
    const ok=getCands('mashup').filter(c=>campaignAllowed(c,'earth')).map(c=>c.pool+':'+c.n);
    const stage=CAMPAIGN_STAGES.length+CAMPAIGN_EXTRA.findIndex(s=>s.rule==='earth');
    return {ok,missing:campaignAuditMissing('earth'),live:campaignAuditLive('earth'),inRotation:campaignEligibleStageIds('brawl').includes(stage),limit:campaignLimit('brawl','earth')};
  })()`);
  assert.deepEqual([...r.missing],[]);
  assert.equal(r.live,true);
  assert.equal(r.inRotation,true);
  assert.ok(r.ok.length>=2*r.limit,r.ok.length+' earthshakers for a limit of '+r.limit);
  for(const id of ['mcu:The Thing','toons:Toph Beifong','pokemon:Onix','pokemon:Golem','mcu:Korg','toons:Captain Planet'])
    assert.ok(r.ok.includes(id),id);
  for(const id of ['mcu:Hulk','games:Reinhardt','games:Knuckles','toons:Katara','mcu:Mole Man'])
    assert.ok(!r.ok.includes(id),id);
  assert.equal(h.paid(),0);
});

test('Animal Instincts is fully audited, live, and keeps animal codenames out',()=>{
  const h=harness();
  h.evaluate(read('data/campaign-audits/animal.js'));
  const r=h.evaluate(`(()=>{
    const ok=getCands('mashup').filter(c=>campaignAllowed(c,'animal')).map(c=>c.pool+':'+c.n);
    const stage=CAMPAIGN_STAGES.length+CAMPAIGN_EXTRA.findIndex(s=>s.rule==='animal');
    return {ok,missing:campaignAuditMissing('animal'),live:campaignAuditLive('animal'),inRotation:campaignEligibleStageIds('brawl').includes(stage),limit:campaignLimit('brawl','animal')};
  })()`);
  assert.deepEqual([...r.missing],[]);
  assert.equal(r.live,true);
  assert.equal(r.inRotation,true);
  assert.ok(r.ok.length>=2*r.limit,r.ok.length+' animals for a limit of '+r.limit);
  for(const id of ['mcu:Rocket','toons:Bugs Bunny','muppets:Kermit the Frog','pokemon:Bulbasaur','games:Sonic the Hedgehog','lotr:Smaug'])
    assert.ok(r.ok.includes(id),id);
  for(const id of ['mcu:Black Panther','dc:Batman','dc:Catwoman','mcu:Spider-Man','muppets:Animal'])
    assert.ok(!r.ok.includes(id),id);
  assert.equal(h.paid(),0);
});

test('The Shorties is fully audited, live, and keeps shrinkers and near misses out',()=>{
  const h=harness();
  h.evaluate(read('data/campaign-audits/shorties.js'));
  const r=h.evaluate(`(()=>{
    const ok=getCands('mashup').filter(c=>campaignAllowed(c,'shorties')).map(c=>c.pool+':'+c.n);
    const stage=CAMPAIGN_STAGES.length+CAMPAIGN_EXTRA.findIndex(s=>s.rule==='shorties');
    return {ok,missing:campaignAuditMissing('shorties'),live:campaignAuditLive('shorties'),inRotation:campaignEligibleStageIds('brawl').includes(stage),limit:campaignLimit('brawl','shorties')};
  })()`);
  assert.deepEqual([...r.missing],[]);
  assert.equal(r.live,true);
  assert.equal(r.inRotation,true);
  assert.ok(r.ok.length>=2*r.limit,r.ok.length+' shorties for a limit of '+r.limit);
  for(const id of ['starwars:Yoda','mcu:Rocket','lotr:Gimli','toons:Plankton','games:Mario','harrypotter:Dobby','anime:Krillin','mcu:Wolverine','starwars:Leia Organa','anime:Frieza','dc:Penguin'])
    assert.ok(r.ok.includes(id),id);
  for(const id of ['mcu:Ant-Man','dc:The Atom (Ray Palmer)','dc:Robin (Damian Wayne)','anime:Vegeta','games:Luigi'])
    assert.ok(!r.ok.includes(id),id);
  assert.equal(h.paid(),0);
});
