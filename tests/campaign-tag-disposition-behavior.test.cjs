/* Behavioral check of the campaign tag dispositions against the PRODUCTION Campaign evaluator.
   Two independent oracles:
   1. EXPECTED below is hand-written from the cited research and does not read the ledger, so a wrong ledger
      entry and a wrong evaluator cannot cancel each other out.
   2. The sweep compares every ledger record (196 bases and 47 forms; the Invincible pool's 31 characters and the Emperor Mark form added 2026-12-17; the 100 founding Action Movies characters added in catch-up batch 7 on 2026-12-17, 16 tags each; the Black Order (Ebony Maw, Proxima Midnight, Corvus Glaive, Cull Obsidian) added 2026-12-16; the Anime pool's 12 characters and 12 forms added 2026-12-14; the Marvel top-45 batch of 6 characters and 1 form the Toons top-45 batch of 18 characters, and Wario plus the Action Movies seven added 2026-12-14; Knull and the King in All added 2026-12-12, catch-up batch 3 of 59 grandfathered Games characters and 17 forms added 2026-12-17, Ghost Rider and his King of Hell form added 2026-12-12, eight Ghost Rider forms of existing characters added 2026-12-12) with what the evaluator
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
  ['games:Blanka','electric',true],['games:Sakura Kasugano','women',true],['games:Sakura Kasugano','kids',true],
  ['mcu:Arishem the Judge','red',true],['mcu:Arishem the Judge','giants',true],['mcu:Arishem the Judge','psychic',true],
  ['mcu:Arishem the Judge','flight',true],
  ['mcu:Tiamut the Dreaming Celestial','red',false],['mcu:Tiamut the Dreaming Celestial','healing',true],
  ['starwars:Darth Plagueis','psychic',true],['starwars:Darth Plagueis','fire',false],
  // Anime pool (2026-12-14): Instant Transmission, Reverse Cursed Technique, Ichigo's age, Kamui, Saitama's leaps.
  // Invincible pool (2026-12-17): Viltrumite flight, Allen's telepathy, Eve's regeneration, Cecil's teleporter, Monster Girl's size, Robot is mortal.
  ['invincible:Omni-Man','flight',true],['invincible:Omni-Man','red',true],['invincible:Thragg','healing',false],['invincible:Allen the Alien','psychic',true],
  ['invincible:Atom Eve','healing',true],['invincible:Atom Eve','kids',true],['invincible:Cecil Stedman','teleport',true],['invincible:Cecil Stedman','mortal',true],
  ['invincible:Monster Girl','giants',true],['invincible:Monster Girl','kids',false],['invincible:Robot','mortal',true],['invincible:Aquarus','aquatic',true],
  // The Boys pool (2026-12-31): Homelander's flight, unpowered Butcher, Kimiko heals, The Deep's telepathy with fish, Marie heals.
  ['theboys:Homelander','flight',true],['theboys:Homelander','red',true],['theboys:Homelander','fire',false],['theboys:Homelander','mortal',false],
  ['theboys:Billy Butcher','mortal',true],['theboys:Billy Butcher','flight',false],['theboys:Kimiko','healing',true],['theboys:Kimiko','women',true],
  ['theboys:The Deep','aquatic',true],['theboys:The Deep','psychic',true],['theboys:Stormfront','electric',true],['theboys:Lamplighter','flight',false],
  ['theboys:Marie Moreau','healing',true],['theboys:Marie Moreau','red',false],['theboys:Ryan Butcher','kids',true],['theboys:Translucent','stealth',true],
  ['anime:Goku','teleport',true],['anime:Goku','magic',false],['anime:Satoru Gojo','healing',true],['anime:Satoru Gojo','teleport',true],
  ['anime:Ichigo Kurosaki','kids',true],['anime:Ichigo Kurosaki','magic',false],['anime:Tobi (Obito Uchiha)','teleport',true],
  ['anime:Saitama','flight',false],['anime:Saitama','mortal',false],['anime:Jinbe','aquatic',true],['anime:Doraemon','tech',true],
  // Spawn (2026-12-17)
  ['games:Spawn','flight',true],['games:Spawn','teleport',true],['games:Spawn','healing',true],['games:Spawn','red',true],['games:Spawn','mortal',false],['games:Spawn','ice',false],['games:Spawn','giants',false],
  // Thanos's Black Order (2026-12-16)
  // Space Racer (2027-01-02). He rides; he does not fly himself, so Skyborne turns him down.
  ["invincible:Space Racer","tech",true],["invincible:Space Racer","psychic",false],["invincible:Space Racer","flight",false],
  // The Fairly OddParents, Mermaid Man and Barnacle Boy, and seven more (2027-01-02).
  ["toons:Timmy Turner","kids",true],["toons:Cosmo","magic",true],["toons:Mermaid Man","aquatic",true],["games:Roy","fire",true],["mcu:Aldrich Killian","fire",false],
  // Ben Tennyson and his first ten aliens plus Alien X (2027-01-02).
  ["toons:Ben Tennyson","tech",true],["toons:Ben Tennyson","kids",true],["toons:Ben Tennyson","fire",false],["toons:Ben Tennyson","flight",false],
  // Dormammu and Annihilus (2027-01-01).
  ["mcu:Dormammu","magic",true],["mcu:Dormammu","red",true],["mcu:Dormammu","giants",true],["mcu:Dormammu","healing",true],["mcu:Dormammu","stealth",false],
  ["mcu:Annihilus","tech",true],["mcu:Annihilus","healing",true],["mcu:Annihilus","psychic",true],["mcu:Annihilus","magic",false],["mcu:Annihilus","giants",false],
  // The Dweller-in-Darkness and the Great Protector (2027-01-01).
  ["mcu:Dweller-in-Darkness","psychic",true],["mcu:Dweller-in-Darkness","magic",false],["mcu:Dweller-in-Darkness","healing",true],["mcu:Dweller-in-Darkness","giants",true],
  ["mcu:Great Protector","aquatic",true],["mcu:Great Protector","women",true],["mcu:Great Protector","fire",false],["mcu:Great Protector","red",false],
  ['mcu:Ebony Maw','psychic',true],['mcu:Ebony Maw','teleport',true],['mcu:Ebony Maw','magic',false],['mcu:Proxima Midnight','women',true],['mcu:Proxima Midnight','flight',false],['mcu:Corvus Glaive','stealth',true],['mcu:Corvus Glaive','healing',true],['mcu:Cull Obsidian','giants',false],['mcu:Cull Obsidian','mortal',false],
  // Marvel top-45 batch (2026-12-14)
  ['mcu:Venom','stealth',true],['mcu:Venom','flight',false],['mcu:Carnage','red',true],['mcu:Carnage','magic',true],['mcu:Red Hulk','fire',true],['mcu:Red Hulk','giants',false],
  // Toons top-45 batch (2026-12-14)
  ['toons:Twilight Sparkle','flight',true],['toons:Twilight Sparkle','teleport',true],['toons:Twilight Sparkle','women',true],['toons:Flame Princess','fire',true],['toons:Flame Princess','kids',true],
  ['toons:Ice King','ice',true],['toons:Light Fury','stealth',true],['toons:Dragon (Shrek)','giants',true],['toons:White Diamond','psychic',true],['toons:Lapis Lazuli','aquatic',true],
  ['toons:The Iron Giant','tech',true],['toons:Megamind','tech',true],['toons:Shere Khan','mortal',false],['toons:Pinkie Pie','teleport',false],
  // Wario and the Action Movies seven (2026-12-14)
  ['games:Wario','fire',true],['games:Wario','mortal',false],['actionmovies:Hellboy','red',true],['actionmovies:Hellboy','healing',true],['actionmovies:Pennywise','psychic',true],['actionmovies:Pennywise','women',false],
  ['actionmovies:RoboCop','tech',true],['actionmovies:RoboCop','flight',true],['actionmovies:Neytiri','giants',true],['actionmovies:Neytiri','women',true],['actionmovies:Snake Eyes','mortal',true],['actionmovies:Storm Shadow','stealth',true],
  ['mcu:Mephisto','teleport',true],['mcu:Mephisto','giants',true],['mcu:Colossus','giants',false],['mcu:Miles Morales','electric',true],['mcu:Miles Morales','kids',true],['mcu:Miles Morales','psychic',false],
];
const EXPECTED_FORM=[
  ['mcu:Venom','King in Black','flight',true],['mcu:Venom','King in Black','psychic',true],['mcu:Venom','King in Black','stealth',true],
  ['invincible:Invincible','Emperor Mark','kids',false],['invincible:Invincible','Emperor Mark','flight',true],['invincible:Invincible','Emperor Mark','red',false],
  ['theboys:Billy Butcher','Temp V Butcher','mortal',false],['theboys:Hughie Campbell','Temp V Hughie','teleport',true],['theboys:Emma Meyer','Giant Emma','giants',true],
  ['anime:Goku','Super Saiyan 4','red',true],['anime:Goku','Great Ape','giants',true],['anime:Goku','Great Ape','teleport',false],
  ['anime:Goku','Ultra Instinct','teleport',true],['anime:Ichigo Kurosaki','Vasto Lorde Ichigo','healing',true],
  ['anime:Tobi (Obito Uchiha)','Ten-Tails Jinchūriki Obito','flight',true],['anime:Tobi (Obito Uchiha)','Ten-Tails Jinchūriki Obito','teleport',false],
  ['games:Shao Kahn','General Shao','red',true],['games:Shao Kahn','General Shao','magic',true],
  ['games:Shao Kahn','General Shao','teleport',false],['games:Shao Kahn','General Shao','healing',false],
  ['games:Ken Masters','Violent Ken','fire',true],['games:Ken Masters','Violent Ken','red',true],
  ['games:Akuma','Oni Akuma','electric',true],['games:Akuma','Oni Akuma','fire',false],['games:Akuma','Oni Akuma','aquatic',false],
  ['games:Akuma','Shin Akuma','teleport',true],['games:Akuma','Shin Akuma','fire',true],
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
  // No character has an open question any more, so a stand-in note keeps this path covered.
  const real=run('window.DA_CAMPAIGN_DISPOSITIONS');
  let open;
  run('window.DA_CAMPAIGN_DISPOSITIONS=__notes',{__notes:{...real,'games:Goro':{...real['games:Goro'],red:['unresolved','What color is this fixture?']}}});
  try{open=base(get('games:Goro'),'red');}finally{run('window.DA_CAMPAIGN_DISPOSITIONS=__notes',{__notes:real});}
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

test('sweep: every ledger decision (196 bases x 16 tags, 47 forms x 16 tags, Invincible pool (31 bases, 1 form), Anime pool, the Marvel, Toons and mixed top-45 batches added 2026-12-14, the Black Order added 2026-12-16, Spawn and Anime batch 2A (12 Dragon Ball characters, 15 forms) added 2026-12-17, and catch-up batch 3 (59 Games characters, 17 forms) added 2026-12-17, the 100 founding Action Movies characters (catch-up 2026-12-17), and the 98 grandfathered Star Wars characters and 8 forms (catch-up 2026-12-17), and Genie Jafar added 2026-12-23) is what the evaluator does',()=>{
  const L=loadLedger().records;
  let bases=0,forms=0,cells=0;const grounded=new Set();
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
        // Skyborne only takes real flyers (owner ruling 2026-12-28); the ledger keeps the pilot, glide and mount facts.
        if(tag==='flight'&&want&&!r.allowed&&r.source==='not-a-flyer'){grounded.add(key);continue;}
        assert.equal(!!r.allowed,want,`${key} ${tag} (${side}): ledger says ${entry.decision}, evaluator ${r.allowed?'allows':'refuses'}: ${r.reason||''}`);
      }
      cells++;
    }
  }
  assert.equal([...grounded].filter(k=>!k.includes('|')).length,100);assert.equal([...grounded].filter(k=>k.includes('|')).length,31);
  assert.equal(bases,1524);assert.equal(forms,348);assert.equal(cells,1872*16);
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

// Owner rule 2026-12-12: every new character ships with a full Campaign eligibility audit, so the game never shows a
// new pick as "UNVERIFIED — evidence needed" on any of the 16 tag challenges (the Ghost Protocol stealth problem of
// PRs #782/#783). A 'missing-*' source is exactly what the reject screen labels unverified (data/campaign.js).
test('no required identity is ever shown as unverified: every reviewed tag gives a sourced verdict, base and form',()=>{
  const {evaluate}=require('../tools/campaign-tag-disposition-lib.cjs');
  const r=evaluate(game),L=loadLedger().records,openCells=new Set(r.open.map(o=>o.id+' '+o.tag));
  const bad=[];let checked=0;
  for(const key of [...r.fresh,...r.retro]){
    const rec=L[key];
    assert.ok(rec,key+': required identity has no disposition record');
    const [id,form]=key.split('|'),c=get(id);
    for(const tag of TAGS){
      if(openCells.has(key+' '+tag)){assert.ok(r.retro.has(key),key+' '+tag+': a new identity may not ship an open tag');continue;}
      for(const side of ['player','cpu']){
        const v=form?surged(c,form,RULE[tag],side):base(c,RULE[tag],side);
        if(String(v.source||'').startsWith('missing-'))bad.push(`${key} ${tag} (${side}): ${v.source}`);
        checked++;
      }
    }
  }
  assert.deepEqual(bad,[],'Campaign would show these picks as unverified');
  assert.ok(r.fresh.has('mcu:Ghost Rider (Johnny Blaze)')&&r.fresh.has('mcu:Ghost Rider (Johnny Blaze)|King of Hell'));
  assert.ok(checked>=(r.fresh.size*16*2));
});

test('Ghost Rider (Johnny Blaze): hand-checked Campaign verdicts for the base and the King of Hell form',()=>{
  const gr=get('mcu:Ghost Rider (Johnny Blaze)');
  const want={fire:true,magic:true,psychic:true,healing:true,giants:true,flight:false,teleport:true, // he rides, which is not flying (owner, 2026-12-28)
    red:true, // owner ruling 2026-12-12
    aquatic:false,ice:false,electric:false,tech:false,stealth:false,women:false,kids:false,mortal:false};
  for(const [tag,ok] of Object.entries(want))for(const side of ['player','cpu']){
    assert.equal(!!base(gr,RULE[tag],side).allowed,ok,'base '+tag+' '+side);
    assert.equal(!!surged(gr,'King of Hell',RULE[tag],side).allowed,ok,'King of Hell '+tag+' '+side);
  }
});

test('Ghost Rider forms of existing characters: hand-checked Campaign verdicts after a Variant Surge',()=>{
  // Written from research/option-c/batches/claude-mcu-20261212-ghost-rider-forms.json, not from the ledger.
  // Red is yes for every Ghost Rider form by extension of the owner ruling on Johnny Blaze (2026-12-12).
  const yes={
    'mcu:The Punisher|Cosmic Ghost Rider':['magic','psychic','fire','tech','healing','red'],
    'mcu:Phil Coulson|Ghost Rider (Phil Coulson)':['fire','teleport','red'],
    'mcu:Doctor Strange|Damnation Ghost Rider':['flight','magic','psychic','fire','teleport','healing','red'],
    'mcu:Captain Marvel|Damnation Ghost Rider':['flight','fire','teleport','healing','women','red'],
    'mcu:Black Panther|Damnation Ghost Rider':['fire','tech','healing','red'],
    'mcu:Hawkeye|Damnation Ghost Rider':['fire','tech','healing','red'],
    'mcu:Falcon|Damnation Ghost Rider':['flight','fire','tech','healing','red'],
    'mcu:Ghost Rider (Johnny Blaze)|Zombie Ghost Rider':['fire','healing','red']
  };
  for(const [key,tags] of Object.entries(yes)){
    const [id,form]=key.split('|'),c=get(id);
    for(const tag of TAGS)for(const side of ['player','cpu'])
      assert.equal(!!surged(c,form,RULE[tag],side).allowed,tags.includes(tag),key+' '+tag+' '+side);
  }
});

test('Genie Jafar: hand-checked Campaign verdicts after a Variant Surge',()=>{
  // Written from research/option-c/batches/claude-toons-20261223-genie-jafar.json, not from the ledger.
  const yes=['flight','magic','fire','stealth','giants','red'];
  const c=get('toons:Jafar');
  for(const tag of TAGS)for(const side of ['player','cpu'])
    assert.equal(!!surged(c,'Genie Jafar',RULE[tag],side).allowed,yes.includes(tag),'Genie Jafar '+tag+' '+side);
});
