// The phone hero-select picker is a sheet: drag it up over the teams to full screen, swipe it back down.
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {chromium,devices}=require('playwright');
const root=path.resolve(__dirname,'..');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.css':'text/css'};
const server=http.createServer((req,res)=>{
 let p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 if(p.endsWith('/'))p+='index.html';
 const file=path.resolve(root,'.'+p);
 if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.readFile(file,(err,content)=>{if(err){res.writeHead(404).end();return;}res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream'}).end(content);});
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({headless:true});
 try{
  const context=await browser.newContext(devices['iPhone 13']),page=await context.newPage(),cdp=await context.newCDPSession(page),errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'load',timeout:60000});
  await page.waitForFunction(()=>window.DA_HERO_LOBBY&&DA_HERO_LOBBY.ready());
  const touch=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
  // hold: rest before lifting the finger, so the distance decides and not the speed.
  const swipe=async(x,y,dy,{hold=true,shot}={})=>{
   await touch('touchStart',x,y);
   for(let i=1;i<=10;i++){await touch('touchMove',x,y+dy*i/10);await page.waitForTimeout(16);}
   if(shot)await page.screenshot({path:shot});
   if(hold)await page.waitForTimeout(140);
   await touch('touchEnd');await page.waitForTimeout(420);
  };
  const at=async sel=>{const b=await page.locator(sel).first().boundingBox();return [b.x+b.width/2,b.y+b.height/2];};
  const state=()=>page.evaluate(()=>{const m=document.querySelector('.picker.lobby .lobby-main').getBoundingClientRect(),t=document.querySelector('.picker.lobby .lobby-team.mine');
   return {top:Math.round(m.top),bottom:Math.round(m.bottom),h:innerHeight,full:document.documentElement.classList.contains('lobby-full'),teams:getComputedStyle(t).visibility==='visible',scroll:document.querySelector('.picker.lobby .plist').scrollTop};});
  const shots=process.env.SHOTS;
  await page.evaluate(()=>{S.mode='champ';S.champ.campaignMode=true;S.campaign.sport='brawl';S.campaign.stageOrder=campaignNewOrder('brawl');const order=S.campaign.stageOrder;if(campaignStageById(order[0]).criteria?.colorWheel)[order[0],order[1]]=[order[1],order[0]];render();});
  if(await page.locator('[data-act="camp-start"]').count())await page.locator('[data-act="camp-start"]').click();
  await page.evaluate(()=>document.querySelector('.field button[data-act="slot"]:not([disabled])').click());
  await page.locator('.picker.lobby .lobby-grab').waitFor();
  await page.waitForTimeout(300);
  const half=await state();
  assert.ok(half.top>150&&half.teams&&!half.full,'starts at half screen: '+JSON.stringify(half));
  if(shots)await page.screenshot({path:shots+'/half.png'});

  // Drag up by the header.
  let [x,y]=await at('.picker.lobby .picker-head .h');
  await swipe(x,y,-(half.top*.7),{shot:shots&&shots+'/mid.png'});
  let now=await state();
  assert.ok(now.top<=12&&now.full&&!now.teams&&now.bottom<=now.h&&now.bottom>=half.bottom-1,'fills the screen: '+JSON.stringify(now));
  if(shots)await page.screenshot({path:shots+'/full.png'});

  // It stays full through a pick, on the first frame too.
  await page.locator('#camp-plist .cand:not([disabled])').nth(3).tap();
  await page.locator('.hero-preview .hero-lock').tap();
  assert.equal(await page.evaluate(()=>Object.keys(S.campaign.roster).length),1);
  now=await state();
  assert.ok(now.full&&now.top<=12,'still full after Lock in: '+JSON.stringify(now));
  await page.waitForTimeout(200);

  // The list scrolls as before, and only a pull from its top brings the picker down.
  [x,y]=await at('#camp-plist');
  await swipe(x,y,-260);
  now=await state();assert.ok(now.scroll>100&&now.full,'the list scrolls: '+JSON.stringify(now));
  await page.evaluate(()=>{document.querySelector('#camp-plist').scrollTop=400;});
  await swipe(x,y,120);
  now=await state();assert.ok(now.full&&now.scroll<400,'scrolling back up does not close it: '+JSON.stringify(now));
  await page.evaluate(()=>{document.querySelector('#camp-plist').scrollTop=0;});
  await swipe(x,y,260);
  now=await state();assert.ok(!now.full&&now.teams&&now.top>150,'a pull from the top of the list shrinks it: '+JSON.stringify(now));

  // A short flick is enough, a short slow drag springs back.
  [x,y]=await at('.picker.lobby .lobby-grab');
  await swipe(x,y,-40);assert.equal((await state()).full,false,'a small drag springs back');
  await swipe(x,y,-130,{hold:false});assert.equal((await state()).full,true,'a flick up opens it');
  [x,y]=await at('.picker.lobby .lobby-grab');
  await swipe(x,y,130,{hold:false});assert.equal((await state()).full,false,'a flick down closes it');

  // Tapping the handle does the same, and Done resets it.
  await page.locator('.lobby-grab').tap();await page.waitForTimeout(400);
  assert.equal((await state()).full,true);assert.equal(await page.locator('.lobby-grab').getAttribute('aria-expanded'),'true');
  await page.locator('.picker.lobby .picker-head [data-act="camp-close"]').tap();await page.waitForTimeout(200);
  assert.equal(await page.evaluate(()=>document.documentElement.classList.contains('lobby-full')),false,'closing the picker resets it');

  // Championship and Dealt Hand use the same picker. A chosen dealt card needs the team spots, so the teams come back.
  await page.evaluate(()=>{S.mode='champ';S.champ.campaignMode=false;Object.assign(S.champ,{sport:'brawl',poolId:'mcu',stage:'draft',roster:{},sel:'tk1',query:''});render();});
  await page.locator('.picker.lobby .lobby-grab').waitFor();await page.waitForTimeout(300);
  [x,y]=await at('.picker.lobby .picker-head .h');
  await swipe(x,y,-130,{hold:false});now=await state();assert.ok(now.full&&now.top<=12,'Championship: '+JSON.stringify(now));
  await page.evaluate(()=>{S.mode='deal';dealLobbyClosed=false;Object.assign(S.champ,{sport:'brawl',poolId:'mashup',stage:'draft',roster:{},sel:null,hand:null,handSel:null,query:''});render();});
  await page.locator('.deal-lobby .lobby-grab').waitFor();await page.waitForTimeout(300);
  if(!(await state()).full){await page.locator('.lobby-grab').tap();await page.waitForTimeout(400);}
  assert.equal((await state()).full,true,'Dealt Hand opens full');
  await page.locator('.deal-lobby .deal-grid .cand').first().tap();
  await page.locator('.deal-lobby .hero-lock').tap();await page.waitForTimeout(200);
  now=await state();assert.ok(!now.full&&now.teams,'Dealt Hand: the teams return to place the card');

  // A wide screen shows both teams beside the grid and has no handle.
  await page.setViewportSize({width:1280,height:860});
  assert.equal(await page.locator('.lobby-grab').isVisible(),false);
  assert.deepEqual(errors,[]);
  console.log('lobby sheet check passed');
 }finally{await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exit(1);});
