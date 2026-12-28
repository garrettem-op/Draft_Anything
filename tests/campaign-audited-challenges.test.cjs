// Audited Campaign challenges (Swordsmen, Dragons, ...): gating and record semantics. No AI calls.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const tool=require('../tools/campaign-audited-challenges.cjs');

const make=(pool,n)=>({pool,n,id:pool+':'+n,a:Array(12).fill(80),t:'One-line roster description'});
function harness(audits,roster,variants){
  const ctx=vm.createContext({
    window:{DA_CAMPAIGN_TAG_AUDITS:audits},
    S:{campaign:{history:[],roster:{},step:0,status:'draft',sport:'basketball'}},
    SPORTS:{basketball:{pos:Array.from({length:5},(_,i)=>({id:'p'+i}))}},
    KnowledgeEngine:{has:()=>true},
    characterAbilityTags:()=>['sword','dragon'],
    CHARACTER_ABILITY_DISPUTES:[],
    muppetForceOf:()=>null,MUPPET_FORCE_RULE:{campaignMinimum:65},
    lsGet:()=>({}),lsSet:()=>{},
    getCands:()=>roster
  });
  if(variants)ctx.CAMPAIGN_VARIANTS_SRC=variants;
  vm.runInContext(read('data/campaign.js')+'\n'+(variants?'var CAMPAIGN_VARIANTS=CAMPAIGN_VARIANTS_SRC;':'')+
    '\nthis.api={CAMPAIGN_STAGES,CAMPAIGN_EXTRA,campaignEligibilityResult,campaignEligibleStageIds,campaignAuditLive,campaignAuditMissing,campaignFormEligibility,campaignStageById};',ctx);
  return ctx.api;
}
const roster=Array.from({length:12},(_,i)=>make('games','Hero '+i));
const yes=['yes','Fights with a sword in a documented scene (test fixture).','https://example.org/feat'];

test('eleven audited challenges are defined, appended after the existing ones, with unique rules',()=>{
  const api=harness({},roster);
  const audited=api.CAMPAIGN_EXTRA.filter(s=>s.criteria?.auditedTag);
  assert.deepEqual([...audited.map(s=>s.rule)],tool.AUDITED_TAGS);
  assert.ok(audited.every(s=>s.criteria.auditedTag===s.rule&&s.blurb&&s.rival&&s.name));
  // Appending keeps saved stage indices stable.
  assert.equal(api.CAMPAIGN_EXTRA.findIndex(s=>s.rule==='sword'),24);
  assert.equal(api.campaignStageById(api.CAMPAIGN_STAGES.length+24).rule,'sword');
});

test('an audited challenge stays out of the rotation until every live identity has a record',()=>{
  const partial=Object.fromEntries(roster.slice(1).map(c=>[c.id,yes]));
  let api=harness({sword:partial},roster);
  assert.equal(api.campaignAuditLive('sword'),false);
  assert.deepEqual([...api.campaignAuditMissing('sword')],['games:Hero 0']);
  const swordId=api.CAMPAIGN_STAGES.length+24;
  assert.ok(!api.campaignEligibleStageIds('basketball').includes(swordId));
  api=harness({sword:{...partial,'games:Hero 0':['no','Fights bare-handed; never carries a blade.']}},roster);
  assert.equal(api.campaignAuditLive('sword'),true);
  assert.ok(api.campaignEligibleStageIds('basketball').includes(swordId));
  assert.ok(!api.campaignEligibleStageIds('basketball').includes(swordId+1),'dragon has no audit yet');
});

test('catalog forms must be audited before the challenge goes live',()=>{
  const all=Object.fromEntries(roster.map(c=>[c.id,yes]));
  let api=harness({sword:all},roster,{'games:Hero 0':[{name:'Dark Hero'}]});
  assert.deepEqual([...api.campaignAuditMissing('sword')],['games:Hero 0|Dark Hero']);
  api=harness({sword:{...all,'games:Hero 0|Dark Hero':['no','This form drops the sword for claws.']}},roster,{'games:Hero 0':[{name:'Dark Hero'}]});
  assert.equal(api.campaignAuditLive('sword'),true);
  const base=roster[0],active={...base,n:'Dark Hero',variantBase:true};
  const r=api.campaignFormEligibility(base,active,'sword');
  assert.equal(r.allowed,false);
  assert.match(r.reason,/claws/);
});

test('Power Rangers forms follow their base record and do not hold a challenge back',()=>{
  const ranger=make('rangers','Red Ranger'),list=[...roster,ranger];
  const all=Object.fromEntries(list.map(c=>[c.id,yes]));
  const api=harness({sword:all},list,{'rangers:Red Ranger':[{name:'Aurico · Alien Rangers · Red Aquitar Ranger'}]});
  assert.deepEqual([...api.campaignAuditMissing('sword')],[]);
  assert.equal(api.campaignAuditLive('sword'),true);
});

test('only audit records qualify: no legacy tags, appeals or missing data',()=>{
  const api=harness({dragon:{'games:Hero 1':['yes','Is a dragon in its own canon (test fixture record).','https://example.org/d'],'games:Hero 2':['no','A human knight who only fights dragons.']}},roster);
  const r=c=>api.campaignEligibilityResult(c,'dragon');
  assert.equal(r(roster[1]).allowed,true);
  assert.equal(r(roster[1]).source,'campaign-audit');
  assert.equal(r(roster[2]).allowed,false);
  assert.match(r(roster[2]).reason,/^Reviewed: A human knight/);
  // characterAbilityTags and KnowledgeEngine both say yes in this harness; neither counts.
  assert.equal(r(roster[0]).allowed,false);
  assert.equal(r(roster[0]).source,'missing-audit');
});

test('committed audit records are well formed and name live identities',()=>{
  const {loadGame}=require('../tools/ability-audit-lib.cjs');
  const live=tool.auditedIdentities(loadGame());
  assert.ok(live.extra.some(id=>id.startsWith('actionmovies:'))&&live.extra.some(id=>id.startsWith('rangers:')),'Mashup-only pools are audited too');
  const {problems}=tool.check(tool.loadAudits(),live);
  assert.deepEqual(problems,[]);
});

test('record checker rejects weak noes, unsourced yeses and unknown identities',()=>{
  const live={all:new Set(['games:A','games:B','games:C'])};
  const {problems}=tool.check({sword:{
    'games:A':['yes','Short.'],
    'games:B':['no','Sword use is not documented anywhere.'],
    'games:Z':['no','A pacifist monk who never carries weapons.']
  }},live);
  assert.ok(problems.some(p=>/games:A: yes needs a feat/.test(p)));
  assert.ok(problems.some(p=>/games:A: yes needs an https source/.test(p)));
  assert.ok(problems.some(p=>/games:B: no must give a reason/.test(p)));
  assert.ok(problems.some(p=>/games:Z: not a live roster identity/.test(p)));
});

test('index.html loads every audit file before campaign.js',()=>{
  const html=read('index.html');
  const at=html.indexOf('src="data/campaign.js');
  for(const tag of tool.AUDITED_TAGS){
    const i=html.indexOf('src="data/campaign-audits/'+tag+'.js');
    assert.ok(i>0&&i<at,tag);
  }
});
