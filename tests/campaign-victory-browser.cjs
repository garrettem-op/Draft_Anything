// Browser test: winning the tenth challenge and tapping "Claim championship" opens the celebration.
const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),shots=process.env.SHOTS;
const server=http.createServer((q,s)=>{const p=decodeURIComponent(new URL(q.url,'http://x').pathname),f=path.join(root,p==='/'?'index.html':p);
 fs.readFile(f,(e,b)=>e?s.writeHead(404).end():s.writeHead(200,{'content-type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':'application/octet-stream'}).end(b));});
// Puts the Campaign on its last result screen; `step` 9 is the Multiverse Siege.
const lastResult=(page,step)=>page.evaluate(step=>{
  S.mode='champ';S.champ.campaignMode=true;S.campaign=campaignDefault();const v=S.campaign,pool=getCands('mashup');
  const named=['Iron Man','Darth Vader','Bugs Bunny','Hulk','Batman','Gandalf','Spider-Man'].map(n=>pool.find(c=>c.n===n)).filter(Boolean);
  v.sport='brawl';v.teamName='The <b>Challengers</b>';v.stageOrder=campaignNewOrder('brawl');v.step=step;v.status='results';
  v.history=Array.from({length:step},(_,i)=>({name:'Challenge '+(i+1),ids:[],score:'9–5',report:''}));
  v.stageUsage={player:[],cpu:[]};
  v.result={win:true,ids:named.map(c=>c.id),ourPoints:9,theirPoints:4,report:'',reportVersion:2};
  render();return named.length;
},step);
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({headless:true}),url='http://127.0.0.1:'+server.address().port;
 try{
  for(const [name,viewport,reducedMotion] of [['desktop',{width:1280,height:800},'no-preference'],['phone',{width:390,height:844},'no-preference'],['phone-sideways',{width:740,height:360},'no-preference'],['calm',{width:390,height:844},'reduce']]){
   const page=await browser.newPage({viewport,reducedMotion}),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   // Count the sounds really scheduled.
   await page.addInitScript(()=>{window.heard=0;for(const k of ['OscillatorNode','AudioBufferSourceNode']){const P=window[k].prototype,s=P.start;P.start=function(...a){window.heard++;return s.apply(this,a);};}});
   await page.goto(url,{waitUntil:'domcontentloaded'});
   assert.ok(await lastResult(page,3)>=5);
   await page.locator('[data-act="camp-next"]').click();
   assert.equal(await page.locator('.da-victory').count(),0,'An ordinary challenge win must not open the championship celebration');
   await lastResult(page,9);
   await page.getByRole('button',{name:'Claim championship'}).click();
   const card=page.getByRole('dialog',{name:'Campaign Champion!'});
   await card.waitFor();
   assert.match(await card.innerText(),/The <b>Challengers<\/b>/,'The team name must be shown as typed');
   assert.ok(await page.evaluate(()=>window.heard)>50,'No sound was scheduled');
   await page.waitForTimeout(2600);
   const seen=await page.evaluate(()=>{const lit=cv=>{const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i])n++;return n;};
     const box=document.querySelector('.da-victory-card').getBoundingClientRect(),b=document.querySelector('[data-vic="close"]').getBoundingClientRect();
     return {sky:lit(document.querySelector('.da-victory canvas.sky')),team:lit(document.querySelector('.da-victory canvas.team')),inside:box.left>=0&&box.right<=innerWidth&&box.top>=0&&box.bottom<=innerHeight,button:b.bottom<=innerHeight&&b.top>=0};});
   assert.ok(seen.sky>500,name+': no confetti or fireworks');assert.ok(seen.team>500,name+': the winning team is missing');
   assert.ok(seen.inside&&seen.button,name+': the pop-up does not fit the screen');
   if(shots)await page.screenshot({path:path.join(shots,name+'.png')});
   // The sound switch is remembered.
   await card.getByRole('button',{name:'Sound on'}).click();
   assert.equal(await page.evaluate(()=>localStorage.getItem('da-victory-muted')),'1');
   await card.getByRole('button',{name:'Sound off'}).click();
   await page.keyboard.press('Escape');
   assert.equal(await page.locator('.da-victory').count(),0);
   assert.equal(await page.evaluate(()=>document.getElementById('app').inert),false,'The page underneath must work again');
   await page.getByRole('button',{name:'Celebrate again'}).click();
   await card.getByRole('button',{name:'See your ten victories'}).click();
   assert.ok(await page.getByText('Review ten victories').isVisible());
   assert.deepEqual(errors,[]);
   await page.close();
  }
  console.log('Campaign victory celebration: passed');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
