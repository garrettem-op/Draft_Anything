// Color Wheel Campaign challenge (GMAN request 2026-12-17): each side drafts only its own main color.
// No AI calls or paid APIs.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const abilities=require('../data/character-abilities.js');

// A small Mashup: 12 per color for red/blue/green, 3 pink (too few for a 5-spot lineup x2).
function roster(){
  const colors={},cands=[];
  const add=(pool,n,color)=>{colors[pool+':'+n]=[color,'test basis'];cands.push({pool,n,id:pool+':'+n,a:Array(12).fill(80),t:'Test'});};
  for(const color of ['red','blue','green'])for(let i=0;i<12;i++)add('mcu',color+' hero '+i,color);
  for(let i=0;i<3;i++)add('toons','pink toon '+i,'pink');
  colors['mcu:red hero 0|Blue Form']=['blue','form changes look'];
  return {colors,cands};
}
function harness(campaign={}){
  const {colors,cands}=roster();
  const ctx=vm.createContext({
    window:{DA_CHARACTER_COLORS:colors},
    S:{campaign:{history:[],roster:{},step:0,status:'draft',sport:'basketball',seed:'seed-a',...campaign}},
    SPORTS:{basketball:{pos:Array.from({length:5},(_,i)=>({id:'p'+i}))}},
    KnowledgeEngine:{has:()=>false},
    characterAbilityTags:abilities.characterAbilityTags,
    CHARACTER_ABILITY_DISPUTES:abilities.CHARACTER_ABILITY_DISPUTES,
    muppetForceOf:()=>null,
    lsGet:()=>({}),lsSet:()=>{},
    getCands:()=>cands
  });
  vm.runInContext(read('data/new-pool-traits.js'),ctx,{filename:'data/new-pool-traits.js'});
  vm.runInContext(read('data/campaign.js'),ctx,{filename:'data/campaign.js'});
  const run=(code,vars={})=>{Object.assign(ctx,vars);return vm.runInContext(code,ctx);};
  return {ctx,cands,run};
}

test('Color Wheel keeps its saved position and is separate from Seeing Red',()=>{
  const h=harness();
  const extra=h.run('CAMPAIGN_EXTRA');
  // Saved campaigns refer to challenges by position, so later ones go after it.
  const wheel=extra[34];
  assert.equal(wheel.rule,'color-wheel');
  assert.deepEqual({...wheel.criteria},{colorWheel:true});
  const red=h.run("CAMPAIGN_STAGES.find(s=>s.rule==='red')");
  assert.equal(red.criteria.trait,'red','Seeing Red keeps its own trait rule');
});

test('the wheel holds only colors with two full lineups, and the CPU always gets a different color',()=>{
  for(const seed of ['a','b','c','d','e','f','g','h','i','j']){
    const h=harness({seed});
    const wheel=h.run('campaignColorWheel(S.campaign)');
    assert.deepEqual([...wheel.colors],['red','green','blue'],'pink has 3 characters, fewer than 2 x 5');
    assert.ok(wheel.colors.includes(wheel.player));
    assert.ok(wheel.colors.includes(wheel.cpu));
    assert.notEqual(wheel.player,wheel.cpu);
  }
});

test('the spin result is seeded by the stage: the same campaign and step never reroll',()=>{
  const h=harness({seed:'fixed'});
  const a=h.run('JSON.stringify(campaignColorWheel(S.campaign))');
  const b=h.run('JSON.stringify(campaignColorWheel(S.campaign))');
  assert.equal(a,b);
  const seen=new Set();
  for(let step=0;step<9;step++)seen.add(h.run('campaignColorWheel(S.campaign,'+step+').player'));
  assert.ok(seen.size>1,'different rounds can land on different colors');
});

test('each side may only draft its own color, coach included',()=>{
  const h=harness({seed:'sides'});
  const wheel=h.run('campaignColorWheel(S.campaign)');
  const pick=color=>h.cands.find(c=>c.n.startsWith(color+' '));
  const allowed=(c,side,pos=null)=>h.run('campaignAllowed(subject,"color-wheel",pos,side)',{subject:c,side,pos});
  assert.equal(allowed(pick(wheel.player),'player'),true);
  assert.equal(allowed(pick(wheel.cpu),'player'),false);
  assert.equal(allowed(pick(wheel.cpu),'cpu'),true);
  assert.equal(allowed(pick(wheel.player),'cpu'),false);
  assert.equal(allowed(pick(wheel.cpu),'player',{id:'coach',coach:true}),false,'no commander exception');
  const r=h.run('campaignEligibilityResult(subject,"color-wheel",null,"player")',{subject:pick(wheel.cpu)});
  assert.match(r.reason,new RegExp('Main color is '+wheel.cpu+'; your color is '+wheel.player));
});

test('a form with its own color record is judged by that color; others keep the base color',()=>{
  const h=harness();
  assert.equal(h.run("campaignCharacterColor({pool:'mcu',n:'red hero 0'},'Blue Form')"),'blue');
  assert.equal(h.run("campaignCharacterColor({pool:'mcu',n:'red hero 0'},'Other Form')"),'red');
  assert.equal(h.run("campaignCharacterColor({pool:'mcu',n:'nobody'})"),null);
});

test('with fewer than two viable colors there is no wheel and nobody qualifies',()=>{
  const h=harness();
  h.ctx.getCands=()=>h.cands.filter(c=>c.n.startsWith('red ')||c.n.startsWith('pink '));
  h.run('campaignWheelMemo.clear()');
  assert.equal(h.run('campaignColorWheel(S.campaign)'),null);
  const r=h.run('campaignEligibilityResult(subject,"color-wheel")',{subject:h.cands[0]});
  assert.equal(r.allowed,false);
});

test('spin state is saved and belongs to one step only',()=>{
  const h=harness();
  assert.equal(h.run('campaignWheelSpun(S.campaign)'),false);
  h.run('S.campaign.colorWheel={step:0}');
  assert.equal(h.run('campaignWheelSpun(S.campaign)'),true);
  h.run('S.campaign.step=1');
  assert.equal(h.run('campaignWheelSpun(S.campaign)'),false);
  assert.match(read('data/campaign.js'),/colorWheel:v\.colorWheel\|\|null/);
});

test('the real color data gives every color enough characters for a wheel',()=>{
  const g={};
  vm.runInNewContext(read('data/character-colors.js'),{window:g});
  const counts={};
  for(const [key,rec] of Object.entries(g.DA_CHARACTER_COLORS))if(!key.includes('|'))counts[rec[0]]=(counts[rec[0]]||0)+1;
  for(const color of ['red','orange','yellow','green','blue','purple','pink','brown','black','white','gray'])
    assert.ok(counts[color]>=2*16,color+' has only '+counts[color]);
});
