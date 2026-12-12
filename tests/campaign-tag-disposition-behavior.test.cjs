/* Behavioral check of the campaign tag dispositions against the PRODUCTION Campaign evaluator.
   Two independent oracles:
   1. EXPECTED below is hand-written from the cited research and does not read the ledger, so a wrong ledger
      entry and a wrong evaluator cannot cancel each other out.
   2. The sweep compares every ledger record (39 bases and 12 forms, 16 tags each; Knull and the King in All added 2026-12-12) with what the evaluator
      actually decides, for a base pick and for the form after a Variant Surge, on the player and CPU paths.
   Only fit, team scoring and persistence are stubbed. No network. */
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {loadGame}=require('../tools/ability-audit-lib.cjs');
const {loadLedger,TAGS}=require('../tools/campaign-tag-disposition-lib.cjs');

const ROOT=path.join(__dirname,'..');
const game=loadGame(),ctx=game.ctx;
for(const f of ['data/brawl-exceptional-power.js','data/brawl-attack-profiles.js','data/brawl-combat.js',
  'data/campaign-variant-expansion.js','data/variant-abilities.js','data/campaign-strategy.js'])
  vm.runInContext(fs.readFileSync(path.join(ROOT,f),'utf8'),ctx,{filename:f});
const byId=new Map(game.roster.map(c=>[c.id,c]));
const run=(expr,vars={})=>{Object.assign(ctx,vars);return vm.runInContext(expr,ctx);};
function seeded(s){let n=2166136261;for(const x of String(s))n=Math.imul(n^x.charCodeAt(0),16777619);
  return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
const STARTERS=Array.from({length:5},(_,i)=>({id:'p'+i}));
Object.assign(ctx,{
  SPORTS:{brawl:{pos:[...STARTERS,{id:'bn',bench:true,side:true},{id:'cmd',coach:true,side:true}]}},
  fitIn:(sport,c)=>c.a.reduce((s,x)=>s+x,0)/c.a.length,
  teamScore:()=>({rating:0}),rngFrom:seeded,saveCampaign:()=>{},
  candById:(pool,id)=>byId.get(id),getCands:()=>game.roster
});
const pos=STARTERS[0];
const fresh=()=>({seed:'dispositions',sport:'brawl',step:0,stageOrder:[0],history:[],roster:{},surge:[],status:'draft',opponents:{},});
const RULE={women:'women',red:'red',kids:'kids',mortal:'mortal',flight:'flight',magic:'magic',psychic:'psychic',aquatic:'aquatic',
  fire:'fire',ice:'ice',electric:'electric',tech:'tech',stealth:'stealth',teleport:'teleport',healing:'healing',giants:'giants'};
const get=id=>{const c=byId.get(id);if(!c)throw Error('Missing live character '+id);return c;};
const base=(c,rule,side='player')=>run('campaignEligibilityResult(__c,__r,__p,__s,__v)',{__c:c,__r:rule,__p:pos,__s:side,__v:fresh()});
const surged=(c,name,rule,side='player')=>run('campaignActivePickResult(__c,__r,__p,__s,__v)',
  {__c:c,__r:rule,__p:pos,__s:side,__v:{...fresh(),surge:[{id:c.id,name}]}});

// Hand-written expectations. true = the pick must be allowed, false = it must be refused. Each line is a
// ruling that came from a specific cited page recorded in data/campaign-dispositions; the value is typed here
// on purpose and is NOT derived from the ledger.
const EXPECTED_BASE=[
  ['games:Shao Kahn','red',true],['games:Shao Kahn','magic',true],['games:Shao Kahn','teleport',true],
  ['games:Shao Kahn','flight',false],['games:Shao Kahn','giants',false],
  ['games:Ken Masters','fire',true],['games:Ken Masters','red',true],['games:Ken Masters','healing',false],
  ['games:Akuma','teleport',true],['games:Akuma','aquatic',true],['games:Akuma','flight',false],
  ['games:Cammy','tech',true],['games:Cammy','stealth',true],['games:Cammy','women',true],['games:Cammy','flight',false],
  ['games:Zangief','red',true],['games:Zangief','mortal',true],['games:Zangief','giants',false],
  ['games:Dhalsim','flight',true],['games:Dhalsim','fire',true],['games:Dhalsim','aquatic',false],
  ['games:Blanka','electric',true],['games:Sakura Kasugano','women',true],['games:Sakura Kasugano','kids',false],
  ['mcu:Arishem the Judge','red',true],['mcu:Arishem the Judge','giants',true],['mcu:Arishem the Judge','psychic',true],
  ['mcu:Arishem the Judge','flight',false],
  ['mcu:Tiamut the Dreaming Celestial','red',false],['mcu:Tiamut the Dreaming Celestial','healing',true],
  ['starwars:Darth Plagueis','psychic',true],['starwars:Darth Plagueis','fire',false],
];
const EXPECTED_FORM=[
  ['games:Shao Kahn','General Shao','red',true],['games:Shao Kahn','General Shao','magic',true],
  ['games:Shao Kahn','General Shao','teleport',false],['games:Shao Kahn','General Shao','healing',false],
  ['games:Ken Masters','Violent Ken','fire',true],['games:Ken Masters','Violent Ken','red',false],
  ['games:Akuma','Oni Akuma','electric',true],['games:Akuma','Oni Akuma','fire',false],['games:Akuma','Oni Akuma','aquatic',false],
  ['games:Akuma','Shin Akuma','teleport',true],['games:Akuma','Shin Akuma','fire',false],
  ['games:Kitana','Kitana Kahn','red',true],['games:Kitana','Kitana Kahn','flight',false],
  ['games:Cammy','Killer Bee','stealth',true],['games:Cammy','Killer Bee','tech',false],
];

test('hand-written base rulings match the production evaluator on the player and CPU paths',()=>{
  for(const [id,tag,want] of EXPECTED_BASE){
    for(const side of ['player','cpu']){
      const r=base(get(id),RULE[tag],side);
      assert.equal(!!r.allowed,want,`${id} ${tag} (${side}): ${r.reason||''}`);
    }
  }
});

test('hand-written form rulings match the evaluator after a Variant Surge, and a held or refused form explains why',()=>{
  for(const [id,form,tag,want] of EXPECTED_FORM){
    const r=surged(get(id),form,RULE[tag]);
    assert.equal(!!r.allowed,want,`${id} ${form} ${tag}: ${r.reason||''}`);
    if(!want)assert.ok(String(r.reason||'').length>20,`${id} ${form} ${tag}: a refusal must say why`);
  }
});

test('the reviewed explanation is what players see for a refused or open tag',()=>{
  const open=base(get('games:Akuma'),'flight');
  assert.equal(open.allowed,false);
  assert.match(open.reason,/Open research question:/);
  const no=base(get('games:Cammy'),'flight');
  assert.equal(no.allowed,false);
  assert.match(no.reason,/Reviewed:/);
  assert.equal(no.source,'reviewed-disposition');
});

test('Shao Kahn and active-form General Shao both qualify for Seeing Red (owner ruling, PR #756)',()=>{
  const shao=get('games:Shao Kahn');
  assert.equal(base(shao,'red').allowed,true);
  assert.equal(surged(shao,'General Shao','red').allowed,true);
  assert.equal(surged(shao,'General Shao','red','cpu').allowed,true);
});

test('sweep: every ledger decision (39 bases x 16 tags, 12 forms x 16 tags) is what the evaluator does',()=>{
  const L=loadLedger().records;
  let bases=0,forms=0,cells=0;
  for(const [key,rec] of Object.entries(L)){
    const [id,form]=key.split('|');
    const c=get(id);
    form?forms++:bases++;
    for(const tag of TAGS){
      const entry=rec.tags[tag];
      assert.ok(entry,`${key} ${tag}: no disposition`);
      const want=entry.decision==='yes';
      for(const side of ['player','cpu']){
        const r=form?surged(c,form,RULE[tag],side):base(c,RULE[tag],side);
        assert.equal(!!r.allowed,want,`${key} ${tag} (${side}): ledger says ${entry.decision}, evaluator ${r.allowed?'allows':'refuses'}: ${r.reason||''}`);
      }
      cells++;
    }
  }
  assert.equal(bases,39);assert.equal(forms,12);assert.equal(cells,51*16);
});

test('Ghost Protocol: Black Panther and all three of his forms qualify for stealth (Sambisa ambush, Civil War)',()=>{
  const panther=get('mcu:Black Panther');
  for(const side of ['player','cpu']){
    assert.equal(base(panther,'stealth',side).allowed,true,'Black Panther '+side);
    for(const form of ["Intergalactic Emperor T'Challa",'Black Panther with Infinity Gauntlet','King of the Dead Black Panther']){
      const r=surged(panther,form,'stealth',side);
      assert.equal(r.allowed,true,form+' '+side+': '+(r.reason||''));
    }
  }
});
