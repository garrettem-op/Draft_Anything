// Browser-level smoke test: navigation, modal scroll retention, drafting, results.
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
const server=http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname==='/'
   ?'/index.html':new URL(req.url,'http://localhost').pathname));
 if(!file.startsWith(root+path.sep)&&file!==root){res.writeHead(403).end();return;}
 fs.readFile(file,(err,content)=>{
  if(err){res.writeHead(404).end('Not found');return;}
  res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'}).end(content);
 });
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
 const errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 try{
  await page.goto('http://127.0.0.1:'+server.address().port,{waitUntil:'domcontentloaded',timeout:30000});
  // MuppetForce now affects all 101 roster Muppets as a MULTIPLIER of
  // their conventional position fit, plus a capped ensemble team benefit.
  // ToonForce uses the same individual model without the Muppet team aura.
  const forces=await page.evaluate(()=>{
    const muppets=getCands('muppets'),gonzo=muppets.find(c=>c.n==='Gonzo');
    const bugs=getCands('toons').find(c=>c.n==='Bugs Bunny');
    const jordan=getCands('nba').find(c=>c.n==='Michael Jordan');
    const position=SPORTS.basketball.pos.find(p=>p.id==='sf');
    const normal=fitFor(gonzo,position)+expertAdj('basketball',gonzo,position,fitFor(gonzo,position));
    const normalBugs=fitFor(bugs,position)+expertAdj('basketball',bugs,position,fitFor(bugs,position));
    const fit=fitIn('basketball',gonzo,position);
    const toonfit=fitIn('basketball',bugs,position);
    const baselineAttrs=gonzo.a.slice();
    const filled={};
    SPORTS.basketball.pos.forEach(p=>{
      filled[p.id]=getCands('nba').find(c=>c.n==='Michael Jordan');
    });
    filled.pg=gonzo;filled.sg=bugs;
    const result=teamScore('basketball',filled);
    const ref=result.playerScore*result.mult+result.syn.total+result.sig.lift+(result.variety?.pts||0);
    const baseline=teamScore('basketball',Object.fromEntries(
      Object.keys(filled).map(k=>[k,jordan])));
    const aiGonzo=fitAI('basketball',gonzo,position);
    const bobble=toonForceOf({pool:'toons',n:'Aang'});
    return {n:muppets.length,missing:muppets.filter(c=>!muppetForceOf(c)).map(c=>c.n),
      fit,normal,mult:muppetForceMultiplier(gonzo,'basketball',position),
      toonfit,normalBugs,tf:toonForceMultiplier(bugs,'basketball',position),
      aiGonzo,team:result.muppetTeam,total:result.rating,reconstructed:ref+result.muppetTeam.points,
      noMuppet:baseline.muppetTeam,notToonForce:bobble,unchanged:gonzo.a.every((a,i)=>a===baselineAttrs[i])};
  });
  assert.equal(forces.n,101);
  assert.deepEqual(forces.missing,[],'Every Muppet must have a rated force profile');
  assert.ok(Math.abs(forces.fit-Math.min(99,forces.normal*forces.mult))<1e-7,'Muppet force not multiplicative');
  assert.ok(Math.abs(forces.toonfit-Math.min(99,forces.normalBugs*forces.tf))<1e-7,'Toon force not multiplicative');
  assert.ok(forces.aiGonzo>forces.normal,'AI draft does not see Muppet multiplier');
  assert.ok(forces.team.points>0&&forces.team.percent<=22,'Mixed team not receiving capped Muppet camaraderie');
  assert.ok(Math.abs(forces.total-forces.reconstructed)<1e-7,'Final team rating is missing camaraderie');
  assert.equal(forces.noMuppet.points,0,'Non-Muppet roster received MuppetForce');
  assert.equal(forces.notToonForce,null,'ToonForce is not universal to every cartoon');
  assert.equal(forces.unchanged,true,'Force must not mutate traditional stats');
  const toonAudit=await page.evaluate(()=>{
    const bugs=getCands('toons').find(c=>c.n==='Bugs Bunny');
    const daffy=getCands('toons').find(c=>c.n==='Daffy Duck');
    const wile=getCands('toons').find(c=>c.n==='Wile E. Coyote');
    const teammates=getCands('muppets');
    const pos=SPORTS.brawl.pos.filter(p=>!p.coach&&!p.bench);
    const rank=getCands('mashup').map(c=>({
      id:c.id,pool:c.pool,name:c.n,rating:Math.max(...pos.map(p=>fitIn('brawl',c,p)))
    })).sort((a,b)=>b.rating-a.rating);
    const index=rank.findIndex(r=>r.id===bugs.id);
    // Who outranks Bugs, and why: exceptional (cosmic/apex) power, ToonForce, or neither.
    const exceptional=c=>pos.some(p=>brawlExceptionalPower(c,'brawl',p)>0);
    const byId=Object.fromEntries(getCands('mashup').map(c=>[c.id,c]));
    const outrankers=rank.slice(0,index).map(r=>({name:r.name,pool:r.pool,
      kind:exceptional(byId[r.id])?'exceptional':toonForceOf(byId[r.id])?'toonforce':'ordinary'}));
    // Seeded one-on-one Battle Royale matchups: the actual combat outcome, not a fit proxy.
    const duel=c=>({rating:100,rows:[{cand:c,pos:pos.find(p=>p.id==='d1'),w:0.22}],sig:{chaos:0,spark:[]},muppetTeam:{points:0}});
    const named=(pool,n)=>getCands(pool).find(c=>c.n===n);
    const winRate=opp=>{let w=0;for(let k=0;k<60;k++)
      if(playGame('brawl',duel(bugs),duel(opp),5,rngFrom('bugs-duel-'+opp.n+'-'+k),true).winner===0)w++;return w/60;};
    const matchups={};
    for(const [pool,n] of [['toons','Daffy Duck'],['toons','Wile E. Coyote'],['dc','Batman'],['mcu','Galactus'],['dc','Anti-Monitor']])
      matchups[n]=winRate(named(pool,n));
    const baseline=getCands('mashup').map(c=>({
      id:c.id,name:c.n,pool:c.pool,
      raw:Math.max(...pos.map(p=>fitIn('brawl',c,p)/characterForceMultiplier('brawl',c,p))),
      toon:toonForceOf(c)?.score||0,muppet:muppetForceOf(c)?.score||0
    }));
    const scenarios=[];
    for(const t of [.10,.14,.18,.22,.26,.30,.34,.38])
      for(const m of [.06,.10,.14,.18]){
        const ranking=baseline.map(c=>({...c,value:c.raw*(1+t*c.toon/99+m*c.muppet/99)}))
          .sort((a,b)=>b.value-a.value);
        const rankIdx=ranking.findIndex(x=>x.id===bugs.id);
        scenarios.push({toon:t,muppet:m,bugsRank:rankIdx+1,bugsRating:+ranking[rankIdx].value.toFixed(2),
          top5:ranking.slice(0,5).map(c=>c.name)});
      }

    const candidate=(c)=>({rating:100,rows:[{cand:c,pos:pos.find(p=>p.id==='d1'),w:0.22}],
      sig:{chaos:0,spark:[]},muppetTeam:{points:0}});
    const defender={rating:105,rows:[],sig:{chaos:0,spark:[]}};
    const ironMan=getCands('mcu').find(c=>c.n==='Iron Man');
    const armedDefender={...defender,rows:[{cand:ironMan,pos:{id:'d1'},w:0.22}]};
    const rocket=Array.from({length:30},(_,i)=>playGame('brawl',candidate(daffy),armedDefender,5,rngFrom('daffy-vs-iron-man-'+i),true))
      .find(g=>g.toonEvents?.some(e=>e.character==='Daffy Duck'&&e.facet==='resilience'));

    const triggered=Array.from({length:30},(_,i)=>playGame('brawl',candidate(daffy),defender,5,rngFrom('toon-vs-rocket-'+i),true))
      .find(g=>g.breakdown.toon?.[0]>0);
    const trace=triggered?.breakdown;
    const check=trace?trace.base[0]+trace.chaos[0]+trace.spark[0]+trace.toon[0]+trace.random[0]-trace.final[0]:null;
    const spaceJam=toonForceOf(bugs).dimensions.sports;
    const ensemble=SPORTS.brawl.pos.filter(p=>!p.bench&&!p.coach);
    const calc=n=>{const roster=Object.fromEntries(ensemble.map((p,i)=>[p.id,i<n?teammates[i]:getCands('nba')[0]]));return muppetForceTeamwork(roster,ensemble,90);};
    return {count:rank.length,rank:index+1,bugs:rank[index],outrankers,matchups,top25:rank.slice(0,25),rawTop15:baseline.slice().sort((a,b)=>b.raw-a.raw).slice(0,15),scenarios,
      physics:{bugs:toonForceMultiplier(bugs,'brawl',pos[0]),daffy:toonForceMultiplier(daffy,'brawl',pos[0]),
        wile:toonForceMultiplier(wile,'brawl',pos[0]),spaceJam},
      triggered:!!trace,traceCheck:check,toonMoment:trace?.toonEvents?.[0]||null,
      ironManRocket:rocket?.toonEvents?.find(e=>e.character==='Daffy Duck')||null,
      crew:[1,2,3,4,5].map(calc)};
  });
  console.log('TOON_RANK_AUDIT '+JSON.stringify(toonAudit));
  assert.ok(toonAudit.bugs.rating>100,'Bugs should have a meaningful battle reality-warping impact');
  // Bugs is elite but not the strongest. This used to be an absolute rank band (15th-22nd), which broke
  // whenever a legitimately stronger cosmic character joined the roster or ToonForce offense was recalibrated
  // (#654 stopped counting defensive ToonForce as strike damage). The invariants below test the intent instead.
  assert.ok(toonAudit.rank>10,'Bugs should not be among the very strongest characters in the roster');
  assert.deepEqual(toonAudit.outrankers.filter(o=>o.kind==='ordinary'),[],
    'Only cosmic/exceptional powers or ToonForce peers may outrank Bugs; no ordinary fighter should');
  assert.ok(toonAudit.rank<=Math.ceil(toonAudit.count*0.05),'Bugs should stay in the top 5% of the full roster');
  // Version 2's form on the day (docs/option-c/FIGHT_RULES.md, rule 5) lets Batman take some fights
  // from Bugs; "usually" is still the intent.
  for(const n of ['Daffy Duck','Wile E. Coyote','Batman'])
    assert.ok(toonAudit.matchups[n]>=0.70,'Bugs should usually beat '+n+' one-on-one: '+toonAudit.matchups[n]);
  for(const n of ['Galactus','Anti-Monitor'])
    assert.ok(toonAudit.matchups[n]<=0.10,'Cosmic beings should overwhelm Bugs one-on-one: '+n+' '+toonAudit.matchups[n]);
  assert.ok(toonAudit.triggered,'Daffy should sometimes survive/escape with a situational ToonForce event');
  assert.equal(toonAudit.ironManRocket?.facet,'resilience','A blast from Iron Man should trigger Daffy-style comic recovery when ToonForce activates');
  assert.ok(Math.abs(toonAudit.traceCheck)<1e-6,'The conditional gag must reconcile exactly with scoring');
  assert.ok(toonAudit.crew.every((r,i)=>i===0||r.percent>=toonAudit.crew[i-1].percent),
    'Additional Muppets should strengthen their team, not diminish ensemble impact');
  assert.ok(toonAudit.crew[4].percent<=22,'Ensemble cannot stack infinitely');
  // Daily Grid: exercise the actual mobile interface, answer validation, and local persistence.
  await page.locator('button[data-act="mode"][data-mode="grid"]').click();
  assert.equal(await page.locator('.dg-board button[data-act="grid-cell"]').count(),9,'Daily Grid does not render nine playable squares');
  const daily=await page.evaluate(()=>{
    const date=DailyGrid.today(),p=DailyGrid.puzzle(date);
    const column=p.cols[0],idx=AK.indexOf(column.key);
    const candidate=getCands(p.rows[0]).find(c=>c.a[idx]>=column.min);
    if(!candidate)throw Error('Impossible daily-grid intersection');
    return {date,id:candidate.id,name:candidate.n};
  });
  await page.locator('.dg-board button[data-i="0"]').click();
  await page.locator('#dg-query').fill(daily.name.slice(0,Math.min(5,daily.name.length)));
  await page.locator('.dg-result[data-cid="'+daily.id+'"]').click();
  assert.equal(await page.locator('.dg-board button[data-i="0"].dg-good').count(),1,'Eligible Daily Grid answer was rejected');
  const dailySaved=await page.evaluate(date=>JSON.parse(localStorage.getItem('da.daily-grid.v1.'+date)||'null'),daily.date);
  assert.equal(dailySaved.cells[0].id,daily.id,'Daily Grid did not save the pick');
  await page.locator('.dg-board button[data-i="1"]').click();
  await page.locator('#dg-query').fill(daily.name.slice(0,Math.min(5,daily.name.length)));
  await page.locator('.dg-result[data-cid="'+daily.id+'"]').click();
  assert.equal(await page.locator('.dg-board button[data-i="1"].dg-empty').count(),1,'A character was used twice');
  await page.locator('button[data-act="grid-close"]').click();
  await page.locator('button[data-act="grid-archive"]').click();
  assert.equal(await page.locator('.dg-archive').count(),1,'Archive failed to open');
  await page.locator('button[data-act="mode"][data-mode="champ"]').click();
  // The rating explanation reconciles with the exact simulation arithmetic.
  const engineCheck=await page.evaluate(()=>{
    const A={rating:105.3,sig:{chaos:0,spark:[]}},B={rating:106.9,sig:{chaos:0,spark:[]}};
    const result=playGame('brawl',A,B,7,rngFrom('breakdown-fixture'),true);
    const d=result.breakdown;
    const sum=i=>d.base[i]+d.chaos[i]+d.spark[i]+d.random[i];
    return {actual:d.final,reconstructed:[sum(0),sum(1)],margin:result.margin,who:result.winner};
  });
  assert.ok(engineCheck.actual.every((v,i)=>Math.abs(v-engineCheck.reconstructed[i])<1e-9),'Match explanation did not reconcile');
  assert.ok(Math.abs(Math.abs(engineCheck.actual[0]-engineCheck.actual[1])-engineCheck.margin)<1e-9,'Match margin inconsistent');
  assert.equal(engineCheck.actual[0]>engineCheck.actual[1]?0:1,engineCheck.who,'Trace indicates a different winner');
  // Verify that the same named coach can suit one roster but hurt another.
  const styles=await page.evaluate(()=>{
    const team=fast=>{
      const roster={};
      for(const p of SPORTS.basketball.pos){
        const attrs=Array(12).fill(80);
        for(const key of ['spd','acc','agi'])attrs[AK.indexOf(key)]=fast?98:24;
        roster[p.id]={id:'fixture:'+p.id,pool:'mcu',n:'Player '+p.id,a:attrs,g:[]};
      }
      roster.hc={id:'nba:coach-fixture',pool:'nba',n:"Mike D'Antoni",a:Array(12).fill(80),g:[]};
      return synergyOf('basketball',roster).style;
    };
    return {good:team(true),poor:team(false)};
  });
  assert.ok(styles.good.pts>0.15&&styles.good.match==='Good fit','Expected compatible roster to get a positive style fit');
  assert.ok(styles.poor.pts<-.15&&styles.poor.match==='Poor fit','Expected mismatched roster to be penalized');
  // The page holds forms the Node harness does not load, so the audited challenges are checked here too.
  assert.deepEqual(await page.evaluate(()=>CAMPAIGN_EXTRA.filter(s=>s.criteria.auditedTag&&!campaignAuditLive(s.criteria.auditedTag)).map(s=>s.rule)),[],'Every audited Campaign challenge must be live');
  await page.locator('button[data-act="c-kind"][data-v="campaign"]').click();
  await page.locator('button[data-act="camp-start"]').click();
  // A Color Wheel round opens on its wheel: spin, then draft (tests/campaign-color-wheel.test.cjs covers the rules).
  if(await page.locator('button[data-act="camp-spin"]').count()){
   await page.locator('button[data-act="camp-spin"]').click();
   await page.locator('button[data-act="camp-wheel-go"]').click();
  }
  const firstChallenge=await page.evaluate(()=>campaignStage().name);
  await page.getByRole('heading',{name:firstChallenge,exact:true}).waitFor();
  assert.equal(await page.locator('#camp-plist').count(),0,'A new Campaign must show its board before the picker');
  assert.equal(await page.evaluate(()=>window.scrollY),0,'The draft must open at the challenge rules');
  // Opening a candidate picker must preserve page scroll and must not enable a stale
  // fixed-viewport mode left over from other Championship drafts.
  const opening=await page.evaluate(()=>{
    const max=document.documentElement.scrollHeight-innerHeight;
    window.scrollTo(0,Math.min(220,Math.max(0,max)));
    const before=window.scrollY;
    const btn=document.querySelector('.field button[data-act="slot"]:not([disabled])');
    btn.click();
    return {before,after:window.scrollY,scrollable:max,locked:document.documentElement.classList.contains('draft-active')};
  });
  assert.equal(opening.locked,false,'Campaign inherited fixed draft layout from another mode');
  assert.ok(Math.abs(opening.after-opening.before)<2,'Opening the character picker jumped the page: '+JSON.stringify(opening));
  await page.locator('#camp-plist .cand').first().waitFor({timeout:10000});
  // Search must not replace the input or rows as each letter arrives.
  const search=page.locator('#camp-query');
  await page.evaluate(()=>{
    window.campTestInput=document.getElementById('camp-query');
    window.campTestRow=document.querySelector('#camp-plist .talent-entry');
  });
  // Color Wheel offers one color only, so Aang may not be there: then search for a non-MCU character who is.
  const offered=await page.locator('#camp-plist .talent-entry').evaluateAll(rows=>{
    const all=rows.map(r=>({name:r.querySelector('.who b').textContent.trim(),search:r.dataset.search,mcu:r.dataset.pools.split(' ').includes('mcu')}));
    const mcu=all.filter(r=>r.mcu);
    const ok=r=>!r.mcu&&!mcu.some(m=>m.search.includes(r.name.toLowerCase()));
    return {count:all.length,target:(all.find(r=>r.name==='Aang')||all.find(ok))?.name};
  });
  const wheel=await page.evaluate(()=>!!campaignStage().criteria?.colorWheel);
  assert.ok(offered.target,'No searchable character is offered');
  if(!wheel){
    assert.equal(offered.target,'Aang','Aang must be offered outside Color Wheel');
    assert.equal(offered.count,await page.evaluate(()=>getCands('mashup').length),'The picker must offer every candidate');
  }
  await search.pressSequentially(offered.target);
  assert.equal(await search.inputValue(),offered.target,'Campaign search lost keystrokes');
  assert.ok(await page.evaluate(()=>window.campTestInput===document.activeElement&&window.campTestRow===document.querySelector('#camp-plist .talent-entry')),'Search rebuilt the input or rows');
  assert.ok(await page.locator('#camp-plist .talent-entry:not([hidden]) .who b').allTextContents().then(names=>names.some(n=>n.trim()===offered.target)),'Search did not find '+offered.target);
  await search.fill('no-character-xyz-123');
  assert.equal(await page.locator('#camp-plist .talent-entry:not([hidden])').count(),0);
  assert.ok(await page.locator('.camp-no-matches').isVisible());
  await search.fill('');
  await page.locator('.camp-filter-toggle').click();
  await page.locator('[data-input="camp-pool"][value="mcu"]').check();
  const filtered=await page.locator('#camp-plist .talent-entry:not([hidden])').evaluateAll(rows=>({count:rows.length,allMCU:rows.every(r=>r.dataset.pools.split(' ').includes('mcu'))}));
  assert.ok(filtered.count>0&&filtered.allMCU,'Talent pool filter returned non-MCU characters');
  await search.fill(offered.target);
  assert.equal(await page.locator('#camp-plist .talent-entry:not([hidden])').count(),0,'Search and pool filter must intersect');
  await search.fill('');
  await page.locator('[data-act="camp-filter-clear"]').click();
  await page.locator('[data-act="camp-filter-done"]').click();
  assert.equal(await page.locator('.camp-filter').evaluate(el=>el.open),false);
  assert.equal(await page.locator('#camp-plist .talent-entry:not([hidden])').count(),offered.count,'Clear filters did not restore every candidate');

  const scroll=await page.evaluate(()=>{
   const el=document.getElementById('camp-plist');el.scrollTop=470;return el.scrollTop;
  });
  // Hero-select lobby: tapping a figure previews it (no pick yet); its information button is on the preview.
  const previewed=await page.evaluate(()=>{
   const list=document.getElementById('camp-plist'),rect=list.getBoundingClientRect();
   const visible=[...list.querySelectorAll('.talent-entry:not([hidden]) button.cand:not([disabled])')].find(btn=>{
    const r=btn.getBoundingClientRect();return r.top>=rect.top&&r.bottom<=rect.bottom;
   });
   if(!visible)throw Error('No visible character tile');
   visible.click();
   return {name:visible.querySelector('.who b').textContent.trim(),picked:Object.keys(S.campaign.roster).length};
  });
  assert.equal(previewed.picked,0,'A first tap must preview, not draft');
  assert.equal((await page.locator('.hero-preview .who b').textContent()).trim(),previewed.name);
  assert.equal(await page.locator('.hero-preview .hero-lock').count(),1);
  assert.equal(await page.locator('#camp-plist .cand.sel').count(),1);
  // No character numbers or attribute names in the picker.
  assert.doesNotMatch(await page.locator('.picker').innerText(),/\b\d{2}\s*\/\s*99\b|Physical resilience|Reflexes|rating/i);
  await page.locator('.hero-preview button[data-act="camp-info"]').click();
  await page.locator('.modal button[data-act="camp-info-close"]').click();
  const after=await page.evaluate(()=>document.getElementById('camp-plist').scrollTop);
  assert.ok(Math.abs(after-scroll)<4,'Info dialog changed talent list scroll position: '+scroll+' -> '+after);
  const rail=page.locator('[data-az-list="camp-plist"]');
  await rail.waitFor();
  const bounds=await rail.boundingBox();
  assert.ok(bounds&&bounds.width<40,'Vertical alphabetical rail is not visible or too wide');
  await page.mouse.move(bounds.x+bounds.width/2,bounds.y+6);
  await page.mouse.down();
  await page.mouse.move(bounds.x+bounds.width/2,bounds.y+bounds.height*12.5/26,{steps:15});
  await page.mouse.up();
  assert.equal(await rail.locator('.az-letter.active').textContent(),'M','A-Z drag did not jump to M');
  assert.ok(await page.evaluate(()=>document.getElementById('camp-plist').scrollTop)>scroll,'Alphabet jump did not advance the list');
  const tile=await page.locator('#camp-plist .talent-entry:not([hidden]) .cand').first().evaluate(el=>{const r=el.getBoundingClientRect(),f=el.querySelector('canvas.hero-fig');return {w:r.width,h:r.height,font:parseFloat(getComputedStyle(el.querySelector('.who b')).fontSize),figure:!!f};});
  assert.ok(tile.figure&&tile.w>=60&&tile.h>=80&&tile.font>=11,'Mobile character tiles are too small: '+JSON.stringify(tile));
  const columns=await page.locator('#camp-plist').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
  assert.ok(columns>=3,'The character grid should show several figures per row: '+columns);
  const previewFont=await page.locator('.hero-preview .who b').evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
  assert.ok(previewFont>=16,'Previewed character name is too small: '+previewFont);
  const intended=await page.evaluate(()=>{
   const stage=campaignStage();
   // A drafted character with a Variant Surge opens the surge dialog when its field slot is tapped,
   // so the picker-pinning checks below use an eligible character without one. The stage order is
   // random per run; this keeps the flow the same whichever challenge comes first.
   const eligible=getCands('mashup').find(c=>campaignAllowed(c,stage.rule)&&!variantOptions(c).length);
   if(!eligible)throw Error('No eligible character in '+stage.rule);
   return {id:eligible.id,name:eligible.n,slot:S.campaign.selected};
  });
  await search.fill(intended.name);
  const intendedButton=page.locator('#camp-plist .talent-entry:not([hidden]) button[data-act="camp-pick"]').filter({hasText:intended.name});
  const candidates=await intendedButton.all();
  let exact=null;
  for(const btn of candidates)if(await btn.getAttribute('data-cid')===intended.id){exact=btn;break;}
  assert.ok(exact,'Intended search result missing');
  await exact.click();
  assert.equal(await page.evaluate(slot=>S.campaign.roster[slot]?.id,intended.slot),undefined,'A tap previews; only Lock in drafts');
  assert.equal(await page.locator('.hero-preview .hero-lock').getAttribute('data-cid'),intended.id);
  await page.locator('.hero-preview .hero-lock').click();
  assert.equal(await page.evaluate(slot=>S.campaign.roster[slot]?.id,intended.slot),intended.id,'Lock in drafted the wrong character');
  const positionAfterPick=await page.evaluate(()=>window.scrollY);
  assert.ok(Math.abs(positionAfterPick-opening.before)<2,'Selecting a character reset the page position');
  // Selecting a filled field position pins its current character above the scrolling list.
  const chosen=await page.evaluate(()=>Object.values(S.campaign.roster)[0].n);
  // The lobby stays open after Lock in and moves to the next open slot; its team portraits switch slots.
  assert.equal(await page.locator('.picker.open.lobby').count(),1,'The lobby should stay open for the next pick');
  assert.notEqual(await page.evaluate(()=>S.campaign.selected),intended.slot,'Lock in should move on to the next open slot');
  await page.locator('.picker.lobby .lobby-team.mine .lobby-slot[data-slot="'+intended.slot+'"]').click();
  assert.equal((await page.locator('.picker-current .who b').textContent()).trim(),chosen);
  await page.evaluate(()=>{document.getElementById('camp-plist').scrollTop=850;});
  assert.equal((await page.locator('.picker-current .who b').textContent()).trim(),chosen);
  await page.locator('[data-act="camp-close"]').first().click();
  assert.equal(await page.getByRole('heading',{name:'Your lineup'}).count(),0,'Redundant lineup list is still visible');
  // Fill remaining roster slots with eligible characters, keeping one manual pick.
  await page.evaluate(()=>{
   const v=S.campaign,st=campaignStage(),taken=new Set(Object.values(v.roster).map(x=>x.id));
   const limit=campaignLimit(v.sport,st.rule);
   for(const slot of campaignSlots(v.sport,st.rule)){
    if(Object.keys(v.roster).length>=limit)break;
    if(v.roster[slot.id])continue;
    const candidate=getCands('mashup').find(x=>!taken.has(x.id)&&campaignAllowed(x,st.rule));
    if(!candidate)throw Error('Could not fill eligible campaign roster for '+st.rule);
    v.roster[slot.id]=candidate;taken.add(candidate.id);
   }
   render();
  });
  // Long-hold a character and move it to a different filled field spot.
  const slots=await page.locator('.field button[data-act="slot"].filled:not([disabled])').all();
  assert.ok(slots.length>=2,'Need at least two drafted characters for swapping');
  const from=await slots[0].getAttribute('data-slot'),to=await slots[1].getAttribute('data-slot');
  const beforeSwap=await page.evaluate(ids=>[S.campaign.roster[ids[0]].id,S.campaign.roster[ids[1]].id],[from,to]);
  await slots[0].scrollIntoViewIfNeeded();await slots[1].scrollIntoViewIfNeeded();
  const a=await slots[0].boundingBox(),b=await slots[1].boundingBox();
  await page.mouse.move(a.x+a.width/2,a.y+a.height/2);
  await page.mouse.down();
  await page.waitForTimeout(470);
  await page.mouse.move(b.x+b.width/2,b.y+b.height/2,{steps:10});
  await page.mouse.up();
  const afterSwap=await page.evaluate(ids=>[S.campaign.roster[ids[0]].id,S.campaign.roster[ids[1]].id],[from,to]);
  assert.deepEqual(afterSwap,[beforeSwap[1],beforeSwap[0]],'Long-press drag failed to swap the field positions');
  // Exercise actual touch input rather than relying only on mouse-pointer emulation.
  const cdp=await page.context().newCDPSession(page);
  const c=await page.locator('.field button[data-slot="'+to+'"]').boundingBox();
  const d=await page.locator('.field button[data-slot="'+from+'"]').boundingBox();
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:c.x+c.width/2,y:c.y+c.height/2}]});
  await page.waitForTimeout(490);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:d.x+d.width/2,y:d.y+d.height/2}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  const afterTouch=await page.evaluate(ids=>[S.campaign.roster[ids[0]].id,S.campaign.roster[ids[1]].id],[from,to]);
  assert.deepEqual(afterTouch,beforeSwap,'Touch hold-and-drag failed to restore original positions');

  // A rejected roster triggers a centered dialog and leaves the offending field
  // positions marked red until they are replaced, without jumping the page.
  const rejected=await page.evaluate(()=>{
    const v=S.campaign;
    v.stageOrder[0]=0; // No Powers Allowed: reliably test an eligibility restriction.
    const rule=campaignStage().rule;
    const used=new Set(Object.values(v.roster).map(c=>c.id));
    // A previously randomized short-handed stage may have drafted fewer slots.
    // Fill the full unrestricted stage before testing eligibility rejection.
    for(const p of campaignSlots(v.sport,rule)){
      if(v.roster[p.id])continue;
      const next=getCands('mashup').find(c=>campaignAllowed(c,rule)&&!used.has(c.id));
      if(!next)throw Error('Cannot complete rejection test roster');
      v.roster[p.id]=next;used.add(next.id);
    }
    const slot=campaignSlots(v.sport,rule)[0].id;
    const existing=new Set(Object.values(v.roster).map(c=>c.id));
    const bad=getCands('mashup').find(c=>!campaignAllowed(c,rule)&&!existing.has(c.id));
    if(!bad)throw Error('Could not select a failing candidate');
    v.roster[slot]=bad;
    v.selected=null;v.validation='';v.validationOpen=false;
    render();
    const max=document.documentElement.scrollHeight-window.innerHeight;
    window.scrollTo(0,Math.min(180,Math.max(0,max)));
    const before=window.scrollY;
    const invalid=[...campaignInvalidSlots()];
    document.querySelector('[data-act="camp-play"]').click();
    return {before,after:window.scrollY,invalid,slot,bad:bad.n};
  });
  assert.ok(rejected.invalid.includes(rejected.slot),'Intentionally ineligible character not detected');
  assert.ok(Math.abs(rejected.after-rejected.before)<2,'Submitting a rejected lineup jumped the page');
  const modal=page.locator('[role="alertdialog"][aria-modal="true"]');
  await modal.waitFor();
  assert.ok((await modal.textContent()).includes(rejected.bad),'Rejection dialog did not identify offending character');
  const dialogBox=await modal.boundingBox();
  assert.ok(Math.abs(dialogBox.y+dialogBox.height/2-844/2)<110,'Rejected lineup dialog is not centered');
  assert.equal(await page.locator('.field-wrap button.invalid').count(),rejected.invalid.length,'Not all ineligible positions marked red');
  assert.ok(await page.locator('.field-wrap button.invalid[data-slot="'+rejected.slot+'"]').count(),'Ineligible field slot not highlighted');
  // Clicking the message text is NOT a backdrop click.
  await modal.locator('#campaign-reject-description').click();
  assert.equal(await modal.count(),1,'Tap inside rejection modal dismissed it');
  await page.locator('button[data-act="camp-reject-close"]').click();
  assert.equal(await modal.count(),0,'Rejection dialog did not close');
  assert.ok(await page.locator('.field-wrap button.invalid').count(),'Red field indicators disappeared before correction');

  // A thematic rejection exposes the research appeal without revealing eligibility
  // before the player submits their lineup.
  const disputed=await page.evaluate(()=>{
    const v=S.campaign;
    v.stageOrder[0]=20; // The Medics, a theme with evidence-based qualification.
    const slot=campaignSlots(v.sport,campaignStage().rule)[0].id;
    const nonhealer=getCands('mashup').find(c=>c.n==='Sokka');
    if(!nonhealer)throw Error('Missing Sokka test fixture');
    v.roster[slot]=nonhealer;
    v.validation='The highlighted characters do not meet this challenge.';
    v.validationOpen=true;
    render();
    return {slot,candidate:nonhealer.id};
  });
  await page.locator('[role="alertdialog"] [data-act="camp-dispute-open"]').first().click();
  const disputeDialog=page.locator('[role="dialog"][aria-label="Challenge character eligibility"]');
  await disputeDialog.waitFor();
  assert.ok((await disputeDialog.textContent()).includes('AI Character Knowledge Engine'));
  // Reproduce the iPhone bug: a real pointer click into the textarea and source
  // field must neither dismiss nor re-render the dialog and steal input focus.
  const claim=page.locator('[data-input="camp-dispute-claim"]');
  const source=page.locator('[data-input="camp-dispute-source"]');
  await claim.click();
  assert.equal(await disputeDialog.count(),1,'Tapping inside the textarea closed the popup');
  assert.equal(await claim.evaluate(el=>document.activeElement===el),true,'The textarea did not receive focus');
  await page.keyboard.type('Sokka can treat battle wounds in this alternative storyline');
  assert.ok((await claim.inputValue()).includes('Sokka'));
  await source.click();
  assert.equal(await disputeDialog.count(),1,'Tapping inside the source field closed the popup');
  assert.equal(await source.evaluate(el=>document.activeElement===el),true,'The source field did not receive focus');
  await page.keyboard.type('https://example.org/character-feat');
  assert.equal(await source.inputValue(),'https://example.org/character-feat');
  assert.ok((await claim.inputValue()).includes('Sokka'),'Switching fields reset the written claim');
  await disputeDialog.locator('.field-label span').first().click();
  assert.equal(await disputeDialog.count(),1,'Clicking the form label dismissed the dialog');
  // Intercept the external research method to verify game state transitions locally.
  await page.evaluate(()=>{
    const previous=KnowledgeEngine.has.bind(KnowledgeEngine);
    KnowledgeEngine.challenge=async(c,tag)=>{
      KnowledgeEngine.has=(who,t)=>previous(who,t)||(who.pool===c.pool&&who.n===c.n&&t===tag);
      return {status:'accepted_provisional',dispute_id:'00000000-0000-4000-8000-000000000001',rationale:'Test verdict only',feat:'Test evidence',sources:['https://www.starwars.com']};
    };
  });
  await page.locator('[data-act="camp-dispute-submit"]').click();
  await page.locator('text=Accepted — eligible in this Campaign').first().waitFor();
  assert.ok((await page.locator('.knowledge-dialog').textContent()).includes('character is now eligible on this device'),'Appeal failed to communicate that the player can continue');
  await page.locator('.knowledge-dialog [data-act="camp-dispute-close"]').last().click();
  assert.equal(await page.locator('.field-wrap button.invalid[data-slot="'+disputed.slot+'"]').count(),0,'Successful provisional appeal should clear this particular invalid marker');
  assert.equal(await page.locator('button[data-act="camp-play"]').isEnabled(),true,'A valid lineup should remain submittable after the appeal');

  // Correct the roster using eligible selections only, with the same position.
  await page.evaluate(()=>{
    const v=S.campaign,st=campaignStage(),used=new Set();
    for(const slot of campaignSlots(v.sport,st.rule)){
      if(!v.roster[slot.id])continue;
      let chosen=v.roster[slot.id];
      if(!campaignAllowed(chosen,st.rule)||used.has(chosen.id)){
        chosen=getCands('mashup').find(c=>campaignAllowed(c,st.rule)&&!used.has(c.id));
        if(!chosen)throw Error('Insufficient valid options to correct roster');
        v.roster[slot.id]=chosen;
      }
      used.add(chosen.id);
    }
    v.validationOpen=false;
    if(campaignQualified())v.validation='';
    render();
  });
  assert.equal(await page.locator('.field-wrap button.invalid').count(),0,'Corrected lineup remains marked invalid');
  // Labels are unselectable, including during long-hold gestures.
  const textRules=await page.locator('.field-wrap .node .tag').first().evaluate(el=>({
    select:getComputedStyle(el).userSelect,webkit:getComputedStyle(el).webkitUserSelect
  }));
  assert.equal(textRules.select,'none','Field token labels can still be text selected');
  const selected=await page.locator('.field-wrap .node .tag').first().evaluate(el=>{
    const r=document.createRange();r.selectNodeContents(el);
    getSelection().removeAllRanges();getSelection().addRange(r);
    const ev=new Event('selectstart',{bubbles:true,cancelable:true});
    const allowed=el.dispatchEvent(ev);
    getSelection().removeAllRanges();
    return allowed;
  });
  assert.equal(selected,false,'Selecting field text was not prevented');
  await page.locator('button[data-act="camp-play"]').click();
  await page.locator('.da-result').first().waitFor({timeout:12000});
  assert.equal(await page.locator('.da-player-table').count(),1,'Match must have one roster/stat comparison');
  assert.equal(await page.locator('.da-detail-toggle[open]').count(),0,'Detailed stats should start collapsed');
  assert.ok(await page.locator('.da-totals .da-team-name').count()===2,'Missing side-by-side teams');
  assert.equal(await page.locator('text=Opponent box score').count(),0,'Old duplicate opponent report is still shown');
  await page.locator('.da-detail-toggle > summary').click();
  assert.equal(await page.locator('.da-detail-toggle[open]').count(),1,'View Detailed Stats did not open');
  assert.ok(await page.locator('.da-player-table .da-player').count()>1,'Missing player-by-player contributions');
  await page.locator('.da-inner-details > summary').click();
  assert.ok(await page.locator('text=Effective match rating').count(),'Match calculation hidden or missing');
  assert.ok(await page.locator('text=Match-day variation').count(),'Match variation detail missing');
  if(!await page.locator('.da-summary-toggle[open]').count())await page.locator('.da-summary-toggle > summary').click();
  assert.equal(await page.locator('.da-summary-toggle[open]').count(),1,'Read Summary did not open');
  assert.ok(await page.locator('.da-story').isVisible(),'Summary did not become visible');
  // Retrying an unchanged lineup keeps the opponent, tactics, Variant Surge rolls and ratings fixed;
  // since #659 each submission gets its own combat roll (campaignCombatSeed includes the attempt).
  const replay=await page.evaluate(()=>{
    const original=S.campaign.result;
    const snapshot=r=>({enemy:r.opponentNames,ratings:[r.ourRating,r.theirRating],tactics:r.tactics});
    const first=snapshot(original),attempt=S.campaign.attempts[S.campaign.step];
    S.campaign.status='draft';S.campaign.result=null;
    campaignPlay();
    return {first,again:snapshot(S.campaign.result),attempts:[attempt,S.campaign.attempts[S.campaign.step]],
      seeds:[campaignCombatSeed(S.campaign,0,attempt),campaignCombatSeed(S.campaign,0,attempt+1)]};
  });
  assert.deepEqual(replay.again,replay.first,'Retrying the unchanged team changed the opponent, tactics or ratings');
  assert.equal(replay.attempts[1],replay.attempts[0]+1,'A retry must count as a new attempt');
  assert.notEqual(replay.seeds[0],replay.seeds[1],'Each attempt must get its own combat roll');
  // The active campaign has a one-shot variant control, which locks its result
  // and survives a page reload. Use a known legal flight-themed roster.
  await page.evaluate(()=>{
    const v=S.campaign,flight=CAMPAIGN_STAGES.length,slots=campaignSlots(v.sport,'flight');
    v.step=0;v.stageOrder[0]=flight;v.seed='mobile-surge-fixture';v.opponents={};
    v.surge=null;v.status='draft';v.result=null;v.validation='';
    // This fixture lines Thor up beside Doctor Strange and Scarlet Witch (both God tier) and every Thor form is God
    // tier, so the God-tier limit would correctly take his surge away. The limit has its own tests; switch it off here.
    v.godCap=false;
    const thor=getCands('mashup').find(c=>c.pool==='mcu'&&c.n==='Thor');
    if(!thor||!campaignAllowed(thor,'flight'))throw Error('Thor should qualify as a flying character');
    const chosen=new Set([thor.id]);
    v.roster={};
    for(const [i,p] of slots.entries()){
      const c=i===0?thor:getCands('mashup').find(c=>!chosen.has(c.id)&&campaignAllowed(c,'flight'));
      if(!c)throw Error('Unable to fill flight variant test');
      chosen.add(c.id);v.roster[p.id]=c;
    }
    saveCampaign();render();
  });
  await page.locator('.field-wrap .variant-ready').filter({hasText:'Thor'}).first().click();
  const variantButton=page.locator('button[data-act="camp-variant"]');
  assert.equal(await variantButton.isEnabled(),true,'Variant button not enabled with Thor on legal roster');
  await variantButton.click();
  const variant=await page.evaluate(()=>{
    const v=S.campaign,active=campaignVariantForm(v),preview=campaignVariantRoster(v);
    return {surge:v.surge,active:!!active,changed:Object.values(preview).some(c=>c.n===variantSurgeRecords(v)[0]?.name)};
  });
  assert.ok(variant.surge&&variant.active&&variant.changed,'Variant generator did not transform an eligible character');
  assert.equal(await page.evaluate(()=>variantSurgeCandidates(S.campaign).some(c=>c.id===variantSurgeRecords(S.campaign)[0].id)),false,'Same character cannot roll twice');
  await page.locator('button[data-act="camp-surge-close"]').click();
  await page.reload({waitUntil:'domcontentloaded'});
  const persisted=await page.evaluate(()=>({surge:S.campaign.surge,stage:S.campaign.step}));
  assert.equal(JSON.stringify(persisted.surge),JSON.stringify(variant.surge),'Variant result did not persist on reload');
  assert.equal(persisted.stage,0);
  // Previously missing DC / Doom variants must be selectable in the actual
  // mobile UI, and the final Siege must simulate two bosses for one full team.
  await page.evaluate(()=>{
    const v=S.campaign;
    v.step=0;v.stageOrder[0]=CAMPAIGN_STAGES.length-1;
    v.seed='multiverse-siege-mobile-fixture';v.opponents={};
    v.history=[];v.status='draft';v.surge=null;v.variantTarget=null;v.result=null;
    // Start the finale's shared draft fresh. Otherwise the previous (randomly ordered) challenge's CPU
    // picks stay reserved and can collide with this fixture's roster, making the test order-dependent.
    v.snake=null;v.attempts={};v.defeat=null;v.selected=null;v.surgeDialog=null;v.surgeReveal=null;v.validation='';v.validationOpen=false;
    const rosterNames=[['dc','Batman'],['mcu','Doctor Doom'],['games','Mario'],['mcu','Thor'],
      ['lotr','Gandalf'],['dc','Superman'],['mcu','Ultron'],['toons','Bugs Bunny']];
    // Live candidate IDs are slugged. Research uses pool:display-name keys.
    const characters=rosterNames.map(([pool,name])=>getCands('mashup').find(c=>c.pool===pool&&c.n===name));
    if(characters.some(c=>!c))throw Error('Missing a Variant Surge mobile fixture');
    v.roster=Object.fromEntries(SPORTS[v.sport].pos.map((slot,i)=>[slot.id,characters[i]]));
    if(!campaignReady())throw Error('Three-universe final lineup is not ready');
    saveCampaign();render();
  });
  await page.locator('.field-wrap .variant-ready').filter({hasText:'Doctor Doom'}).first().click();
  assert.equal(await page.locator('button[data-act="camp-variant"]').isEnabled(),true,
    'Variant Surge should activate with Batman, Doom and other documented forms');
  const doomId=await page.evaluate(()=>getCands('mashup').find(c=>c.pool==='mcu'&&c.n==='Doctor Doom').id);
  await page.locator('button[data-act="camp-variant"]').click();
  const targeted=await page.evaluate(()=>variantSurgeRecords(S.campaign)[0]);
  assert.equal(targeted.id,doomId,'User-targeted Doom should receive the variant');
  await page.locator('button[data-act="camp-surge-close"]').click();
  await page.locator('button[data-act="camp-play"]').click();
  const finalInfo=await page.evaluate(()=>({
    win:S.campaign.result?.win,rounds:S.campaign.result?.finalRounds,
    status:S.campaign.status
  }));
  assert.equal(finalInfo.status,'results','Finale should enter result screen');
  assert.equal(finalInfo.rounds?.length,2,'Finale should simulate two different bosses');
  assert.equal(await page.getByText('Multiverse Siege · Two bosses').count(),1,
    'Two-boss results should render in the mobile Campaign UI');
  // The Dealt Hand choices each expose origin info without selecting a card.
  await page.locator('button[data-act="mode"][data-mode="deal"]').click();
  await page.locator('button[data-act="c-start"]').click();
  // The hand opens in the hero-select lobby: a tap previews a card and its origin info, without choosing it.
  await page.locator('.deal-lobby .deal-grid .cand').first().waitFor();
  assert.equal(await page.locator('.deal-lobby .deal-grid .cand').count(),3,'Dealt Hand should show three cards');
  const selectedBefore=await page.evaluate(()=>S.champ.handSel);
  await page.locator('.deal-lobby .deal-grid .cand').first().click();
  await page.locator('.deal-lobby .hero-preview [data-act="hand-info"]').waitFor();
  assert.equal(await page.evaluate(()=>S.champ.handSel),selectedBefore,'Previewing a card chose it');
  await page.locator('.deal-lobby .hero-preview [data-act="hand-info"]').click();
  await page.locator('.modal [data-act="hand-info-close"]').first().waitFor();
  assert.equal(await page.evaluate(()=>S.champ.handSel),selectedBefore,'Opening Info selected the hand card');
  await page.locator('.modal [data-act="hand-info-close"]').first().click();
  // Both single-player draft modes use the same mobile board interaction
  // as Campaign, including before a lineup is complete.
  for(const mode of ['deal','champ']){
    const slot=await page.evaluate(mode=>{
      S.mode=mode;const c=S.champ;
      c.campaignMode=false;c.stage='draft';c.sel=null;c.surge=null;
      c.surgeDialog=null;c.surgeReveal=null;
      const thor=getCands('mashup').find(c=>c.pool==='mcu'&&c.n==='Thor');
      const slot=SPORTS[c.sport].pos.find(p=>!p.coach).id;
      c.roster={[slot]:thor};
      if(mode==='deal'){c.handSel=c.hand[0].id;dealLobbyClosed=true;}
      render();return slot;
    },mode);
    const node=page.locator('.field-wrap .variant-ready[data-slot="'+slot+'"]');
    // The Championship draft now shows the hero-select screen while a slot is open; close it to reach the field.
    const closeLobby=page.locator('.picker.open.lobby .picker-head button[aria-label^="Close picker"]');
    if(await closeLobby.count())await closeLobby.click();
    await node.click();
    const dialog=page.getByRole('dialog',{name:'Variant Surge',exact:true});
    assert.match(await dialog.textContent(),/new form is a surprise/);
    assert.doesNotMatch(await dialog.textContent(),/Rune King Thor|%/);
    assert.equal(await dialog.getByText('Change character',{exact:true}).count(),mode==='champ'?1:0);
    await dialog.getByRole('button',{name:'Activate Surge'}).click();
    const reveal=page.getByRole('dialog',{name:'Variant Surge revealed'});
    const locked=await page.evaluate(()=>variantSurgeRecords(S.champ)[0]);
    assert.ok(locked?.name,'Solo surge must lock a form before full roster');
    assert.ok((await reveal.textContent()).includes(locked.name));
    assert.equal(await page.locator('.field-wrap .campaign-surge-shake[data-slot="'+slot+'"]').count(),1);
    await reveal.getByRole('button',{name:'Continue'}).click();
    assert.equal(await node.count(),0,'Spent character must not glow again');
  }
  // Full-roster regression for the reported Hellbat 79 vs Joker 510 outcome:
  // use the actual candidate catalog, variant transformations and scoring
  // pipeline, not manually supplied attributes from an isolated unit test.
  const combatAudit=await page.evaluate(()=>{
    const all=getCands('mashup');
    const pick=(pool,name)=>{
      const found=all.find(c=>c.pool===pool&&c.n===name);
      if(!found)throw Error('Missing reported battle character: '+pool+':'+name);
      return found;
    };
    const batman=pick('dc','Batman');
    const surged=variantRoster({
      sport:'brawl',roster:{d1:batman},
      surge:{id:batman.id,name:'Hellbat Armor Batman'}
    }).d1;
    if(surged.n!=='Hellbat Armor Batman'||!surged.variantAbilities)
      throw Error('Hellbat form transformation lost its reviewed abilities');
    const left={tk1:pick('mcu','Abomination'),tk2:pick('mcu','Adam Warlock'),
      d1:surged,d2:pick('dc','Joker'),d3:pick('dc','Lucifer Morningstar'),
      bn:pick('mcu','Captain Carter'),cmd:pick('mcu','Captain America')};
    const right={tk1:pick('dc','Ares (DC)'),tk2:pick('mcu','The Watcher'),
      d1:pick('dc','Death of the Endless'),d2:pick('mcu','Scarlet Witch'),d3:pick('dc','Darkseid'),
      bn:pick('dc','Wonder Woman'),cmd:pick('dc','Trigon')};
    const A=teamScore('brawl',left),B=teamScore('brawl',right);
    let h=0,j=0,d=0,hellWins=0,helPower=0,darkPower=0,underJoker=0,noAttacks=0,results=[];
    for(let i=0;i<250;i++){
      const g=playGame('brawl',A,B,8,rngFrom('hellbat-real-roster-'+i));
      const combat=g.combat;
      if(!combat)throw Error('Match bypassed the Battle Royale combat engine');
      const hel=combat.sides[0].fighters.find(f=>f.name==='Hellbat Armor Batman');
      const jok=combat.sides[0].fighters.find(f=>f.name==='Joker');
      const dark=combat.sides[1].fighters.find(f=>f.name==='Darkseid');
      if(!hel||!jok||!dark)throw Error('Battle report lost a character in the combat roster');
      if(hel.powerMove!=='Hellbat Counteroffensive'||(hel.attacks>0&&!hel.powerUses))
        throw Error('Hellbat profile/first-attack signature missing: '+JSON.stringify(hel));
      if(!dark.powerMove||(dark.attacks>0&&!dark.powerUses))
        throw Error('Darkseid profile/first-attack signature missing: '+JSON.stringify(dark));
      h+=hel.dmg;j+=jok.dmg;d+=dark.dmg;helPower+=hel.powerUses;darkPower+=dark.powerUses;hellWins+=combat.winner===0?1:0;
      if(hel.dmg<jok.dmg)underJoker++;
      if(!hel.attacks)noAttacks++;
      results.push({h:hel.dmg,j:jok.dmg,d:dark.dmg,hAttacks:hel.attacks,jAttacks:jok.attacks});
      if(i===0){
        const html=daComparison('brawl',A,B,combat.sides[0].kos,combat.sides[1].kos,
          'The Chungus','The Crossover','battle-audit',{combat});
        if(!html.includes('Why this DMG?')||!html.includes('Hellbat Counteroffensive'))
          throw Error('Live match report lacks fighter ability/damage explanation');
      }
    }
    if(!helPower||!darkPower)throw Error('Signature abilities never triggered across full-roster seeds');
    // Since #676, Lucifer Morningstar carries a reviewed rank-2 intrinsic cosmic power, so the full fixture
    // above no longer isolates the Apex question. Re-run it with Lucifer swapped for a heavy hitter who has
    // no intrinsic or Apex rank: the cosmic squad must still be able to beat a team led by an Apex form.
    const isolatedLeft={...left,d3:pick('dc','Black Adam')};
    if(window.DA_BRAWL_COMBAT.intrinsicPowerOf(isolatedLeft.d3,null))throw Error('Isolation fixture must not have intrinsic power');
    const isolatedA=teamScore('brawl',isolatedLeft);
    let isolatedWins=0;
    for(let i=0;i<250;i++)if(playGame('brawl',isolatedA,B,8,rngFrom('hellbat-real-roster-'+i)).combat.winner===0)isolatedWins++;
    return {avgHellbat:h/250,avgJoker:j/250,avgDarkseid:d/250,wins:hellWins,isolatedWins,helPower,darkPower,underJoker,noAttacks,results};
  });
  assert.equal(combatAudit.results.length,250);
  assert.ok(combatAudit.avgHellbat>combatAudit.avgJoker*1.3,
    'A source-backed god-tier suit should exceed baseline Joker damage on average');
  assert.ok(combatAudit.underJoker<125,
    'Joker must not outdamage Hellbat in most full-roster seeded battles');
  // Apex Hellbat is now intended to be decisive, so it may lead the damage
  // chart even against Darkseid. The opposing cosmic squad must still fight
  // back with documented signature techniques rather than an imposed ranking.
  assert.ok(combatAudit.avgDarkseid>0&&combatAudit.darkPower>0,
    'Darkseid must still execute damaging, documented cosmic attacks');
  assert.ok(combatAudit.isolatedWins<250,
    'a whole team of cosmic entities should retain a credible chance to defeat an Apex fighter');
  // #676: a rank-2 intrinsic cosmic entity is decisive. Direction only; the magnitude is a calibration question.
  assert.ok(combatAudit.wins>combatAudit.isolatedWins,
    'Adding a rank-2 intrinsic cosmic entity (Lucifer) should improve the Apex team\'s results');
  console.log('Actual roster (250 seeds): Hellbat',combatAudit.avgHellbat.toFixed(1),
    'Joker',combatAudit.avgJoker.toFixed(1),
    'Darkseid',combatAudit.avgDarkseid.toFixed(1),
    'Chungus wins',combatAudit.wins,'without Lucifer',combatAudit.isolatedWins,
    'Hellbat below Joker',combatAudit.underJoker,'Hellbat no attacks',combatAudit.noAttacks);
  // Option C shadow evaluator (Version 2): present in the real browser, OFF by
  // default, and unable to change a seeded result, the RNG stream or storage.
  const optionC=await page.evaluate(()=>{
    const OC=window.DA_OPTION_C;
    const team=(sport,pool,swap)=>{const r={},list=getCands(pool);SPORTS[sport].pos.forEach((p,i)=>r[p.id]=list[i]);
      if(swap)for(const [slot,pl,name] of swap)r[slot]=getCands(pl).find(c=>c.n===name);return teamScore(sport,r);};
    const A=team('brawl','dc',[['d1','toons','Bugs Bunny'],['bn','muppets','Kermit the Frog']]),B=team('brawl','mcu');
    const storageBefore=JSON.stringify(Object.keys(localStorage).sort());
    const run=()=>{const r=rngFrom('option-c-browser');const games=[];for(let k=0;k<30;k++)games.push(playGame('brawl',A,B,6,r,k%2===1));return JSON.stringify(games)+'|'+r();};
    const defaultOff=OC.shadow.enabled===false,off=run();
    OC.shadow.enable();const on=run();const report=OC.shadow.report();OC.shadow.disable();OC.shadow.clear();
    const frozen=JSON.stringify([A,B]);
    const a=OC.evaluateMatchup({sportKey:'brawl',teamA:A,teamB:B}),b=OC.evaluateMatchup({sportKey:'brawl',teamA:B,teamB:A});
    return {present:!!OC,version:OC.modelVersion,defaultOff,identical:off===on,recorded:report.games,errors:report.errors,
      unchanged:JSON.stringify([A,B])===frozen,sum:a.sides[0].probability+a.sides[1].probability,
      mirrored:a.sides[0].probability===b.sides[1].probability,status:a.status,
      reconciled:a.ledgerChecks.reconciliation.every(x=>x.ok)&&a.ledgerChecks.validation.ok,
      storageSame:JSON.stringify(Object.keys(localStorage).sort())===storageBefore};
  });
  assert.ok(optionC.present&&optionC.version==='option-c-shadow-v1','Option C evaluator must load in the browser');
  assert.ok(optionC.defaultOff,'Option C shadow mode must be OFF by default');
  assert.ok(optionC.identical,'Shadow mode changed seeded live results or the RNG stream');
  assert.equal(optionC.recorded,30,'Shadow mode should observe each live game when a developer enables it');
  assert.equal(optionC.errors,0);
  assert.ok(optionC.unchanged&&optionC.storageSame,'Shadow evaluation must not mutate teams or write storage');
  assert.ok(Math.abs(optionC.sum-1)<1e-12&&optionC.mirrored,'Option C probabilities must be complementary and side-symmetric');
  assert.ok(optionC.reconciled,'Option C effect ledger must reconcile to the Version 1 rating');
  console.log('Option C shadow evaluator: browser parity OK ('+optionC.recorded+' games observed, status '+optionC.status+').');
  // A completed-round fixture drives the same Next challenge button used after a win.
  await page.evaluate(()=>{
    S.mode='champ';
    S.champ.campaignMode=true;
    S.campaign={...campaignDefault(),status:'results',stageOrder:[0,1,2,3,4,5,6,7,8,9],
      result:{win:true,ourPoints:100,theirPoints:90,ids:['nba:fixture-player'],cpuIds:['nba:fixture-rival']}};
    render();
  });
  await page.getByRole('button',{name:'Next challenge',exact:true}).click();
  assert.equal(await page.evaluate(()=>S.campaign.step),1);
  const nextChallenge=await page.evaluate(()=>campaignStage().name);
  await page.getByRole('heading',{name:nextChallenge,exact:true}).waitFor();
  assert.equal(await page.locator('#camp-plist').count(),0,'Next challenge must show its board before the picker');
  await page.locator('.field button[data-act="slot"]:not([disabled])').first().click();
  await page.locator('#camp-plist .cand').first().waitFor();
  await page.getByRole('button',{name:'Done',exact:true}).click();
  assert.equal(await page.locator('#camp-plist').count(),0,'Done must return to the board even before the first pick');
  assert.equal(errors.length,0,'Browser JS errors: '+errors.join('; '));
  process.stdout.write('Browser gameplay smoke test passed: mobile campaign draft, A-Z, info scroll, simulated result.\\n');
 } finally {
  await browser.close(); await new Promise(resolve=>server.close(resolve));
 }
})().catch(error=>{console.error(error);process.exitCode=1;});
