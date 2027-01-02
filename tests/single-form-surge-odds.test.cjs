// Owner request 2026-12-17: a character with only one Variant Surge form can fizzle. The form's power
// tier sets a range, and its strength rank inside that tier sets the odds within it.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {loadApp}=require('./helpers/option-c-app-harness.cjs');
const root=path.join(__dirname,'..');
const campaign=fs.readFileSync(path.join(root,'data/campaign.js'),'utf8');

const app=loadApp();
const find=(pool,name)=>{app.sandbox.q=[pool,name];return app.run("getCands('mashup').find(c=>c.pool===q[0]&&c.n===q[1])");};
const single=app.run(`getCands('mashup').map(c=>({c,o:variantOdds(c)})).filter(x=>x.o.length===1)
  .map(({c,o})=>({id:c.id,cls:o[0].classification,pct:variantSurgeSuccessChance(c),...singleFormSurgeDetail(c,o[0])}))`);
const RANGES=app.run('SINGLE_FORM_SURGE_RANGES');

test('tier ranges step down as the tier goes up, with no overlap',()=>{
  assert.deepEqual(JSON.parse(JSON.stringify(RANGES)),{god:[30,10],super:[55,30],powered:[80,55],normal:[95,80]});
  const order=['normal','powered','super','god'];
  for(let i=1;i<order.length;i++)assert.ok(RANGES[order[i]][0]<=RANGES[order[i-1]][1],order[i]);
});

test('every single-form character: odds sit in its form tier range, and stronger in tier never means better odds',()=>{
  assert.ok(single.length>=90,'the roster has ~100 single-form characters');
  for(const r of single){
    assert.equal(r.pct,r.chance,r.id);
    if(r.cls==='Lateral'||r.cls==='Depowered'){assert.equal(r.chance,100,r.id);continue;}
    const [hi,lo]=RANGES[r.tier];
    assert.ok(r.chance<=hi&&r.chance>=lo,r.id+' '+r.chance+' outside '+r.tier);
  }
  for(const tier of Object.keys(RANGES)){
    const rows=single.filter(r=>r.tier===tier).sort((a,b)=>a.rank-b.rank);
    for(let i=1;i<rows.length;i++)assert.ok(rows[i].chance<=rows[i-1].chance,rows[i].id);
  }
});

test('Silver Surfer Black unlocks at its God-tier odds, and a fizzle keeps the Silver Surfer',()=>{
  const ss=find('mcu','Silver Surfer');
  app.sandbox.ss=ss;
  const pct=app.run('variantSurgeSuccessChance(ss)');
  assert.equal(app.run('singleFormSurgeDetail(ss,variantOdds(ss)[0]).tier'),'god');
  assert.ok(pct>=10&&pct<=30,'God-tier range, got '+pct);
  let landed=0;const N=2000;
  for(let i=0;i<N;i++){
    app.sandbox.seed='seed-'+i;
    const r=app.run("(()=>{const v={sport:'basketball',roster:{pg:ss},surge:null};const rec=useVariantSurge(v,ss.id,seed);return {rec,active:variantRoster(v).pg.n,again:useVariantSurge(v,ss.id,seed),left:variantSurgeCandidates(v).length};})()");
    assert.ok(r.rec,'a surge is always spent');
    assert.equal(r.again,null,'one charge, even after a fizzle');
    assert.equal(r.left,0);
    if(r.rec.fizzled){assert.equal(r.active,'Silver Surfer');assert.equal(r.rec.name,'Silver Surfer');}
    else{landed++;assert.equal(r.active,'Silver Surfer Black');}
  }
  assert.ok(Math.abs(landed/N-pct/100)<0.03,'observed '+landed/N+' vs '+pct);
});

test('multi-form characters never fizzle and keep their old rolls',()=>{
  app.sandbox.multi=app.run("getCands('mashup').filter(c=>variantOdds(c).length>1).slice(0,25)");
  const r=app.run(`multi.map(c=>{const out=[];for(let i=0;i<40;i++){const v={sport:'basketball',roster:{pg:c},surge:null};const rec=useVariantSurge(v,c.id,'m'+i);out.push(!!rec.fizzled);}return {c:c.id,pct:variantSurgeSuccessChance(c),any:out.some(Boolean)};})`);
  for(const x of r){assert.equal(x.pct,100,x.c);assert.equal(x.any,false,x.c);}
});

test('Campaign qualify chance counts a fizzle as the base character',()=>{
  const ss=find('mcu','Silver Surfer');
  app.sandbox.ss=ss;
  // Stub eligibility so only the odds arithmetic is under test: legal when transformed, base as given.
  const chance=baseOk=>app.run(`(()=>{const real=campaignFormEligibility;try{
    campaignFormEligibility=(c,active)=>({allowed:active.variantBase?true:${baseOk}});
    return campaignFormQualifyChance(ss,'x',{id:'pg'},'player',{});}finally{campaignFormEligibility=real;}})()`);
  const pct=app.run('variantSurgeSuccessChance(ss)')/100;
  assert.ok(Math.abs(chance(false)-pct)<1e-9,'only the unlock qualifies an illegal base');
  assert.equal(chance(true),1,'a fizzle on a legal base still leaves a legal pick');
});

test('fizzle reveal tells the player plainly and the record never transforms the roster',()=>{
  const ctx={esc:s=>String(s),candById:()=>null,globalThis:{}};
  vm.runInNewContext(campaign.slice(campaign.indexOf('function renderBoardSurgeDialog('),campaign.indexOf('function renderCampaignSurgeDialog('))+';this.r=renderBoardSurgeDialog;',ctx);
  const html=ctx.r({reveal:{slot:'pg',id:'mcu:silver-surfer',base:'Silver Surfer',name:'Silver Surfer',fizzled:true},scope:'draft',closeAct:'x',confirmAct:'y'});
  assert.match(html,/Surge fizzled!/);assert.match(html,/Silver Surfer/);assert.doesNotMatch(html,/has transformed/);
  const ss=find('mcu','Silver Surfer');app.sandbox.ss=ss;
  assert.equal(app.run("variantRoster({roster:{pg:ss},surge:[{id:ss.id,name:'Silver Surfer Black',fizzled:true}]}).pg.n"),'Silver Surfer');
});

test('the strongest form comes up in at least 20% of surges for everyone, and odds still add up to 100',()=>{
  const rows=JSON.parse(app.run(`JSON.stringify(getCands('mashup').map(c=>({id:c.pool+':'+c.n,o:variantOdds(c).map(e=>({name:e.form.name,power:e.power,percent:e.percent})),lands:variantSurgeSuccessChance(c)})).filter(x=>x.o.length))`));
  assert.ok(rows.length>=200);
  for(const {id,o,lands} of rows){
    assert.ok(Math.abs(o.reduce((n,e)=>n+e.percent,0)-100)<1e-6,id);
    if(o.length===1){assert.ok(lands>=20,id+' '+lands);continue;}
    // Near-equal strongest forms share their chance, so they are counted together.
    let i=o.length-1;while(i>0&&o[i].power-o[i-1].power<=.5&&Math.abs(o[i].percent-o[i-1].percent)<1e-9)i--;
    assert.ok(o.slice(i).reduce((n,e)=>n+e.percent,0)>=20-1e-6,id);
  }
  const of=id=>Object.fromEntries(rows.find(r=>r.id===id).o.map(e=>[e.name,+e.percent.toFixed(1)]));
  assert.equal(of('toons:Ben Tennyson')['Alien X'],20);assert.equal(of('mcu:Hulk')['World Breaker Hulk'],20);
});
