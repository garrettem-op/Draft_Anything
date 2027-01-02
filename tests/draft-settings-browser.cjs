const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.json':'application/json','.css':'text/css'};
const server=http.createServer((req,res)=>{
 let p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 if(p.endsWith('/'))p+='index.html';
 const file=path.resolve(root,'.'+p);
 if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.readFile(file,(err,content)=>{
  if(err){res.writeHead(404).end('Not found');return;}
  res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'}).end(content);
 });
});
// Draft settings (pools, power tiers, God-tier limit) clicked through in every mode on a phone-sized screen.
// Head-to-Head runs against a stand-in store in the page, with no server involved.
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({headless:true}),errors=[],shots=process.env.SHOTS;
 try{
  const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'}),page=await context.newPage();
  await page.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1')?r.continue():r.abort());
  page.on('pageerror',e=>errors.push(e.message));
  page.on('dialog',d=>d.accept());
  await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'load',timeout:60000});
  const shot=async n=>{if(shots)await page.screenshot({path:path.join(shots,n+'.png'),fullPage:true});};
  const act=(a,rest='')=>page.locator('[data-act="'+a+'"]'+rest).first();
  const pressed=l=>l.getAttribute('aria-pressed');
  const noOverflow=async n=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),n+' fits the phone width');

  // Campaign: pools.
  await page.evaluate(()=>{S.mode='champ';S.champ.campaignMode=true;S.campaign=campaignDefault();render();});
  const nba=act('mashup-toggle','[data-scope="camp"][data-pool="nba"]');
  assert.equal(await pressed(nba),'true');
  await nba.click();
  assert.equal(await pressed(nba),'false');
  await shot('campaign');await noOverflow('Campaign');
  await act('mashup-clear','[data-scope="camp"]').click();
  assert.ok(await act('camp-start').isDisabled(),'no pools, no campaign');
  await act('mashup-all','[data-scope="camp"]').click();
  await nba.click();
  await act('camp-start').click();
  assert.equal(await page.evaluate(()=>campaignBoardPool(S.campaign,campaignStage()).some(c=>c.pool==='nba')),false);

  // Head-to-Head: create, change the settings while waiting, save.
  await page.evaluate(()=>{
   const docs=new Map(),subs=new Map(),merge=(a,b)=>{for(const k in b)a[k]=b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])&&a[k]&&typeof a[k]==='object'&&!Array.isArray(a[k])?merge({...a[k]},b[k]):b[k];return a;};
   const snap=id=>({id,exists:docs.has(id),data:()=>docs.get(id)});
   const doc=p=>{const id=p.split('/')[1];return {get:async()=>snap(id),acquire:async()=>({acquired:true}),update:async x=>{docs.set(id,merge({...docs.get(id)},x));subs.get(id)?.(snap(id));},onSnapshot(cb){subs.set(id,cb);cb(snap(id));return ()=>subs.delete(id);}};};
   S.cap.db={doc,collection:()=>({add:async d=>{docs.set('x1',d);return {id:'x1'};}})};S.cap.uid='me';S.cap.ready=true;window.testDoc=()=>docs.get('x1');
   S.mode='h2h';S.h2h.stage='lobby';S.h2h.form.poolId='mcu';render();});
  await act('tier-toggle','[data-scope="h"][data-tier="god"]').click();
  await act('h-create').click();
  await act('h-edit').click();
  assert.equal(await pressed(act('tier-toggle','[data-scope="h"][data-tier="god"]')),'false','the form shows the agreed tiers');
  await act('tier-all','[data-scope="h"]').click();
  await act('h-pool','[data-pool="dc"]').click();
  await shot('head-to-head-edit');await noOverflow('Head-to-Head');
  await act('h-edit-save').click();
  await act('h-edit').waitFor();
  const d=await page.evaluate(()=>testDoc());
  assert.deepEqual([d.poolId,d.rules.tiers,d.rules.godCap],['dc',null,2]);
  assert.match(await page.locator('.board-head').innerText(),/Max 2 God tier/i);
  await shot('head-to-head-waiting');
  await act('h-edit').click();
  await page.evaluate(()=>S.cap.db.doc('contests/x1').update({guest:'you',status:'drafting',firstSide:'host'}));
  assert.equal(await page.locator('[data-act="h-edit-save"]').count(),0,'a joined contest is locked');

  // Gauntlet: tiers.
  await page.evaluate(()=>{S.mode='gauntlet';S.gauntlet=null;render();});
  await act('gaunt-pool','[data-field="A"][data-pool="mcu"]').click();
  await act('tier-toggle','[data-scope="gaunt"][data-tier="plain"]').click();
  await shot('gauntlet');await noOverflow('Gauntlet');
  await act('gaunt-start').click();
  await act('gaunt-pick').waitFor();

  // Tap One: a mix, and the God-tier limit.
  await page.evaluate(()=>{S.mode='tapone';render();});
  await act('tap-pool','[data-pool="mix"]').click();
  await act('mashup-toggle','[data-scope="tap"][data-pool="nba"]').click();
  await page.locator('.to-tiers summary').click();
  await shot('tap-one');await noOverflow('Tap One');
  await act('godcap-toggle','[data-scope="tap"][data-v="0"]').click();
  assert.equal(await page.evaluate(()=>S.godCap),false);
  assert.ok(await page.locator('.to-tiers[open]').count(),'the settings stay open after a change');
  await act('tap-pick').click();

  // Daily Grid: custom beside daily.
  await page.evaluate(()=>{S.mode='grid';render();});
  const daily=await page.locator('.dg-board').innerText();
  await act('grid-mode','[data-v="custom"]').click();
  await act('mashup-toggle','[data-scope="grid"][data-pool="nba"]').click();
  await act('tier-all','[data-scope="grid"]').click();
  await act('grid-cell').click();
  await page.locator('#dg-query').fill('man');
  await act('grid-guess').click();
  await shot('custom-grid');await noOverflow('Custom grid');
  await act('mashup-clear','[data-scope="grid"]').click();
  await page.getByText('No grid fits these settings').waitFor();
  await act('grid-mode','[data-v="daily"]').click();
  assert.equal(await page.locator('.dg-board').innerText(),daily,'the shared grid did not change');
  assert.deepEqual(errors,[]);
  console.log('draft settings browser check passed');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
