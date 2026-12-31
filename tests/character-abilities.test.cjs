const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const {CHARACTER_ABILITIES,characterAbilityEvidence,characterAbilityTags}=require('../data/character-abilities.js');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const campaign=fs.readFileSync(path.join(root,'data/campaign.js'),'utf8');
// Parse the actual pool data rather than a hand-built fixture to catch stale spellings.
function poolRoster() {
  const byPool={};
  for(const pool of ['nba','mcu','toons','muppets','games','pokemon','starwars']){
    const start=html.indexOf('POOLS.'+pool+' =');
    const entries=html.indexOf('entries: [',start);
    const end=html.indexOf('\n]};',entries);
    assert.ok(start>=0&&entries>=0&&end>entries,'Missing real pool '+pool);
    byPool[pool]=[...html.slice(entries,end).matchAll(/^\["([^"]+)"/gm)].map(x=>x[1]);
  }
  // PR #42 pools are registered by data/new-pool-core.js rather than inlined in index.html.
  const cx=vm.createContext({window:{}});
  for(const f of ['data/new-pool-core.js','data/pools-dc.js','data/pools-middle-earth.js','data/pools-harry-potter.js','data/pools-action-movies.js','data/pools-anime.js','data/pools-invincible.js','data/pools-theboys.js'])
    vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),cx,{filename:f});
  for(const [pool,def] of Object.entries(cx.window.DA_ADDED_POOLS))byPool[pool]=def.entries.map(e=>e[0]);
  return byPool;
}
const pools=poolRoster();
const list=Object.entries(pools).flatMap(([pool,names])=>names.map(n=>({pool,n,id:pool+':'+n,a:Array(12).fill(85)})));
const state={campaign:{history:[],roster:{},step:0,stageOrder:Array.from({length:10},(_,i)=>i),sport:'basketball'}};
const {campaignOfflineEvidence}=require('../data/campaign-eligibility.js');
const context={S:state,SPORTS:{basketball:{pos:[{id:'a'}]}},getCands:()=>list,lsGet:(_,v)=>v,lsSet:()=>{},characterAbilityEvidence,characterAbilityTags,campaignOfflineEvidence};
vm.runInNewContext(campaign+'\nthis.eligibilityTest={campaignAllowed,campaignInvalidSlots,THEME_RULES:typeof CAMPAIGN_TAGS!==\'undefined\'?Object.keys(CAMPAIGN_TAGS):CAMPAIGN_EXTRA.filter(s=>s.criteria?.acceptedTags?.length).map(s=>s.rule)};',context);
const {campaignAllowed,THEME_RULES}=context.eligibilityTest;
test('all documented power facts refer to exactly one character in the named universe',()=>{
  for(const [id,facts] of Object.entries(CHARACTER_ABILITIES)){
    const p=id.indexOf(':');assert.ok(p>0,'Missing universe in '+id);
    const pool=id.slice(0,p),name=id.slice(p+1);
    assert.equal(pools[pool]?.filter(n=>n===name).length,1,'Missing or ambiguous roster character '+id);
    assert.ok(facts.length,id+' has no facts');
    for(const entry of facts){
      assert.ok(THEME_RULES.includes(entry.tag),'Unknown challenge tag '+entry.tag+' for '+id);
      assert.ok(entry.feat?.length>=20,'Missing specific feat for '+id);
      assert.match(entry.source,/^https:\/\/[^\s]+/,'Missing source URL for '+id);
    }
  }
});
test('Mew Generation I TM30 Teleport is accepted by Blink and Miss',()=>{
  const mew=list.find(c=>c.id==='pokemon:Mew');
  assert.ok(mew,'Mew missing from Pokémon roster');
  assert.ok(characterAbilityEvidence(mew,'teleport'),'Missing researched move capability');
  assert.equal(campaignAllowed(mew,'teleport'),true);
});
test('all four challenged healer picks qualify, and more verified healers qualify',()=>{
  for(const id of ['toons:Katara','mcu:Ajak','starwars:Grogu','mcu:Abomination',
                   'starwars:Rey','starwars:Kylo Ren','starwars:IG-11']){
    const candidate=list.find(c=>c.id===id);
    assert.ok(candidate,id+' absent from the mashup pool');
    assert.ok(campaignAllowed(candidate,'healing'),id+' wrongly rejected by The Medics');
    assert.ok(characterAbilityEvidence(candidate,'healing')?.source,id+' missing evidence');
  }
});
test('Ghost Protocol allows Loki, The Watcher, and Violet based on documented concealment',()=>{
  for(const id of ['mcu:Loki','mcu:The Watcher','toons:Violet']){
    const candidate=list.find(c=>c.id===id);
    assert.ok(candidate,id+' absent from the mashup pool');
    assert.ok(campaignAllowed(candidate,'stealth'),id+' wrongly rejected by Ghost Protocol');
    assert.ok(characterAbilityEvidence(candidate,'stealth')?.source,id+' missing evidence');
  }
  const jessica=list.find(c=>c.id==='mcu:Jessica Jones');
  assert.ok(jessica,'Jessica Jones absent from the mashup pool');
  assert.equal(campaignAllowed(jessica,'stealth'),false,'Unrelated eligibility must not change');
});
test('Ghost Protocol submission does not mark Loki, The Watcher, or Violet invalid',()=>{
  // Ghost Protocol is CAMPAIGN_EXTRA[8], after the ten standard stages.
  state.campaign.stageOrder[0]=10+8;
  state.campaign.roster={
    lead:list.find(c=>c.id==='mcu:Loki'),
    coach:list.find(c=>c.id==='mcu:The Watcher'),
    defender:list.find(c=>c.id==='toons:Violet'),
  };
  assert.equal(context.eligibilityTest.campaignInvalidSlots().size,0);
});
test('Mind Games approves the three rejected psychic and telekinetic picks',()=>{
  const entries=[
    ['mcu:Cassandra Nova','telepathy-and-telekinesis'],
    ['starwars:Emperor Palpatine','force-telekinesis'],
    ['mcu:Invisible Woman','force-field-telekinesis'],
  ];
  for(const [id,kind] of entries){
    const candidate=list.find(c=>c.id===id);
    assert.ok(candidate,id+' absent from the game roster');
    assert.ok(campaignAllowed(candidate,'psychic'),id+' was incorrectly rejected by Mind Games');
    const evidence=characterAbilityEvidence(candidate,'psychic');
    assert.equal(evidence?.kind,kind,id+' missing its precise psychic-power category');
    assert.ok(evidence?.source?.startsWith('https://'),id+' missing traceable evidence');
  }
  // An ability recorded for one themed challenge must not grant unrelated powers.
  const sue=list.find(c=>c.id==='mcu:Invisible Woman');
  assert.equal(campaignAllowed(sue,'fire'),false);
  assert.equal(characterAbilityEvidence({pool:'toons',n:'Invisible Woman'},'psychic'),null);
});
test('Mind Games submission accepts all seven characters in the screenshot',()=>{
  const ids=['pokemon:Mewtwo','pokemon:Alakazam','mcu:Invisible Woman',
    'mcu:Cassandra Nova','mcu:Jean Grey','starwars:Emperor Palpatine','mcu:Professor X'];
  // Mind Games is extra index 2, after the ten standard stages.
  const prevOrder=state.campaign.stageOrder.slice(),prevRoster=state.campaign.roster;
  try{
    state.campaign.stageOrder[0]=10+2;
    state.campaign.roster=Object.fromEntries(ids.map((id,i)=>{
      const candidate=list.find(c=>c.id===id);
      assert.ok(candidate,id+' absent from the game roster');
      return ['slot'+i,candidate];
    }));
    assert.deepEqual([...context.eligibilityTest.campaignInvalidSlots()],[],
      'All seven Mind Games picks should be accepted by submission validation');
  }finally{
    state.campaign.stageOrder=prevOrder;
    state.campaign.roster=prevRoster;
  }
});
test('Mind Games does not blanket-approve non-psychic roster entries',()=>{
  for(const id of ['mcu:Kingpin','starwars:Han Solo','nba:Mike D\'Antoni']){
    const candidate=list.find(c=>c.id===id);
    assert.ok(candidate);
    assert.equal(campaignAllowed(candidate,'psychic'),false,id+' wrongly received psychic eligibility');
  }
});
test('healing does not blanket-approve unrelated candidates',()=>{
  for(const id of ['starwars:Han Solo','mcu:Kingpin','toons:Sokka']){
    const candidate=list.find(c=>c.id===id);
    if(candidate)assert.equal(campaignAllowed(candidate,'healing'),false,id+' should not be accepted');
  }
});
test('same-named characters in other universes do not inherit a power record',()=>{
  assert.equal(characterAbilityEvidence({pool:'nba',n:'Katara'},'healing'),null);
  assert.equal(characterAbilityEvidence({pool:'toons',n:'Grogu'},'healing'),null);
});
test('previous hand-verified eligibility is preserved',()=>{
  const hulk=list.find(c=>c.id==='mcu:Hulk');
  assert.ok(campaignAllowed(hulk,'healing'));
});
test('the four incorrectly rejected slots are no longer marked invalid',()=>{
  const found=['toons:Katara','mcu:Ajak','starwars:Grogu','mcu:Abomination'];
  // The Medics is CAMPAIGN_EXTRA[10], following ten standard stages.
  const medics=10+10;
  state.campaign.stageOrder[0]=medics;
  state.campaign.roster=Object.fromEntries(found.map((id,i)=>['slot'+i,list.find(c=>c.id===id)]));
  assert.equal(context.eligibilityTest.campaignInvalidSlots().size,0);
});
