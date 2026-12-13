const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const game=require('../tools/ability-audit-lib.cjs').loadGame(),ctx=game.ctx,root=path.join(__dirname,'..');
for(const f of ['data/brawl-exceptional-power.js','data/brawl-attack-profiles.js','data/brawl-combat.js','data/campaign-variant-expansion.js','data/variant-abilities.js','data/campaign-strategy.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const positions=[...Array.from({length:5},(_,i)=>({id:'p'+i})),{id:'bench',bench:true,side:true},{id:'cmd',coach:true,side:true}];
function rng(s){let n=2166136261;for(const x of String(s))n=Math.imul(n^x.charCodeAt(0),16777619);return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
const byId=new Map(game.roster.map(c=>[c.id,c]));
Object.assign(ctx,{SPORTS:{brawl:{pos:positions}},getCands:()=>game.roster,candById:(p,id)=>byId.get(id),fitIn:(sport,c)=>c.a.reduce((s,x)=>s+x,0)/c.a.length,teamScore:()=>({rating:0}),rngFrom:rng,saveCampaign:()=>{}});
const run=(expr,vars={})=>{Object.assign(ctx,vars);return vm.runInContext(expr,ctx);};
const fresh=(seed='board-A',extra={})=>({seed,sport:'brawl',step:0,stageOrder:[0],history:[],roster:{},status:'draft',rotatingBoard:true,...extra});
const stage=rule=>run('[...CAMPAIGN_STAGES,...CAMPAIGN_EXTRA].find(s=>s.rule===rule)',{rule});
const pool=(v,st)=>run('campaignBoardPool(v,st)',{v,st});
const ids=all=>Array.from(all,c=>c.id).sort();
test('classic unchanged; rotating boards are seeded, locked, and mixed',()=>{
 const st=stage('magic'),a=fresh(),b=fresh(),c=fresh('board-B');
 assert.equal(pool(fresh('board-A',{rotatingBoard:false}),st).length,game.roster.length);
 const first=pool(a,st);
 assert.ok(first.length<game.roster.length);
 assert.deepEqual(ids(first),ids(pool(b,st)));
 assert.notDeepEqual(ids(first),ids(pool(c,st)));
 const qualified=run('campaignBoardPool(v,st).filter(c=>campaignPickAllowed(c,st.rule,SPORTS.brawl.pos[0],"player",v)).length',{v:a,st});
 assert.ok(qualified>=2*positions.length&&qualified<first.length);
 const locked=JSON.stringify(a.board);
 a.snake=null;a.roster={};
 assert.deepEqual(ids(first),ids(pool(a,st)));
 assert.equal(JSON.stringify(a.board),locked);
 const excluded=game.roster.find(c=>!a.board.ids.includes(c.id));
 assert.match(run('campaignPlayerPickBlocked(candidate,v,st.rule)',{candidate:excluded,v:a,st}),/Not on/);
 a.step=1;assert.notDeepEqual(ids(first),ids(pool(a,st)));
});
test('every production challenge retains full pool or has disjoint legal base rosters',()=>{
 for(const st of run('[...CAMPAIGN_STAGES,...CAMPAIGN_EXTRA]')){
  const v=fresh('all-'+st.rule),board=pool(v,st);
  const witnesses=run('campaignBoardWitnesses(v,st,campaignBoardPool(v,st))',{v,st});
  if(!witnesses){assert.equal(board.length,game.roster.length,st.rule);continue;}
  const limit=run('campaignLimit(v.sport,st.rule)',{v,st});
  const teams=st.criteria?.encounters===2?3:2;
  assert.equal(witnesses.length,teams,st.rule);
  const picked=witnesses.flatMap(r=>Object.values(r).map(c=>c.id));
  assert.equal(picked.length,limit*teams,st.rule);
  assert.equal(new Set(picked).size,picked.length,st.rule);
  assert.ok(picked.every(id=>v.board.ids.includes(id)),st.rule);
 }
});
test('Single Use and Draft Board stay switchable until the first fight, also after the round-one draft was opened',()=>{
 const drafted=()=>fresh('toggle',{status:'setup',singleUse:true,rotatingBoard:true,roster:{p0:game.roster[0]},snake:{cpu:{p1:game.roster[1].id}},board:{step:0,ids:[game.roster[0].id]},attempts:{}});
 const v=drafted();
 assert.equal(run('campaignSettingsOpen(v)',{v}),true,'an opened draft does not lock the settings');
 assert.equal(run('campaignSetSingleUse(v,false)',{v}),true);assert.equal(v.singleUse,false);
 assert.deepEqual(Object.keys(v.roster),['p0'],'Single Use does not touch the draft');
 assert.equal(run('campaignSetBoard(v,false)',{v}),true);assert.equal(v.rotatingBoard,false);
 assert.deepEqual([Object.keys(v.roster).length,v.snake,v.board],[0,null,null],'a new board restarts the round-one draft');
 assert.equal(run('campaignSetBoard(v,false)',{v}),false,'no change, no reset');
 for(const locked of [{attempts:{0:1}},{history:[{ids:['x']}]},{step:1},{status:'draft'},{result:{win:false}},{defeat:{reason:'conceded'}}]){
  const w=Object.assign(drafted(),locked);
  assert.equal(run('campaignSetBoard(w,false)',{w}),false,JSON.stringify(locked));
  assert.equal(run('campaignSetSingleUse(w,false)',{w}),false,JSON.stringify(locked));
  assert.deepEqual([w.singleUse,w.rotatingBoard,Object.keys(w.roster).length],[true,true,1]);
 }
});
