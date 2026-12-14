// The three Campaign screens in every draft mode: the hero-select lobby (with the opposing team),
// the dark draft board, and the animated battle after a Battle Royale. Championship, Dealt Hand and
// Head-to-Head (open picks and dealt hands; the contest is set up locally, no server involved).
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {chromium,devices}=require('playwright');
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
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({headless:true});
 const errors=[];
 try{
  for(const [name,options] of [['phone',devices['iPhone 13']],['desktop',{viewport:{width:1280,height:800}}]]){
   const context=await browser.newContext(options),page=await context.newPage();
   page.on('pageerror',error=>errors.push(name+': '+error.message));
   await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'load',timeout:60000});
   await page.waitForFunction(()=>window.DA_HERO_LOBBY&&DA_HERO_LOBBY.ready()&&window.DA_BATTLE_THEATER,null,{timeout:60000});
   const dark=()=>page.evaluate(()=>document.documentElement.classList.contains('lobby-page'));

   // Championship: lobby picker and the dark board.
   await page.evaluate(()=>{S.mode='champ';S.champ.campaignMode=false;champLobbyClosed=false;Object.assign(S.champ,{sport:'brawl',poolId:'mcu',stage:'draft',roster:{},sel:'tk1',query:''});render();});
   await page.locator('.picker.open.lobby .hero-grid .cand').first().waitFor();
   assert.ok(await dark(),name+': Championship draft board wears the lobby colours');

   // Dealt Hand: the hand in the lobby with a rival opposite, and the dark board.
   await page.evaluate(()=>{S.mode='deal';dealLobbyClosed=false;Object.assign(S.champ,{sport:'brawl',poolId:'mashup',stage:'draft',roster:{},sel:null,hand:null,handSel:null,query:''});render();});
   await page.locator('.deal-lobby .deal-grid .cand').first().waitFor();
   assert.equal(await page.locator('.deal-lobby .lobby-team.theirs').count(),1,name+': Dealt Hand shows a rival team');
   assert.ok(await dark(),name+': Dealt Hand draft board wears the lobby colours');

   // Head-to-Head, open picks: the lobby with the opponent column and the pick clock inside it.
   await page.evaluate(()=>{S.cap.uid='me1';S.mode='h2h';S.h2h.stage='room';
    S.h2h.contest={id:'t1',code:'TEST',sport:'brawl',poolId:'mcu',poolName:'MCU',host:'me1',guest:'u2',names:{host:'Home',guest:'Away'},firstSide:'host',
     rules:{style:'free',order:'snake',ratings:'hidden',timer:60},picks:[],status:'drafting',deadline:Date.now()+600000};S.h2h.sel='tk1';render();});
   await page.locator('.picker.open.lobby .hero-grid .cand').first().waitFor();
   assert.equal(await page.locator('.picker.open.lobby .lobby-team.theirs').count(),1,name+': Head-to-Head lobby shows the opponent');
   assert.equal(await page.locator('#clock-time').count(),1,name+': one pick clock');
   assert.equal(await page.locator('.picker.open.lobby #clock-time').count(),1,name+': the pick clock is inside the lobby');
   assert.ok(await dark(),name+': Head-to-Head draft board wears the lobby colours');

   // Head-to-Head, dealt hands: the same Dealt Hand lobby; Lock in then an open spot makes the pick.
   const picked=await page.evaluate(()=>{
    const c=getCands('mcu');
    S.h2h.contest={...S.h2h.contest,id:'t2',rules:{style:'hand',order:'snake',ratings:'hidden',timer:60},
     picks:[{s:'host',slot:'tk1',cid:c[5].id},{s:'guest',slot:'d1',cid:c[9].id},{s:'guest',slot:'tk1',cid:c[12].id}]};
    S.h2h.sel=null;S.h2h.handPick=null;render();
    return h2hDealtHand(S.h2h.contest,3).map(x=>x.id);});
   await page.locator('.deal-lobby .deal-grid .cand').first().waitFor();
   assert.equal(await page.locator('.deal-lobby .deal-grid .cand').count(),3,name+': three dealt cards');
   assert.equal(await page.locator('.deal-lobby #clock-time').count(),1,name+': the clock sits in the dealt-hand lobby');
   await page.locator('.deal-lobby .deal-grid .cand').first().click();
   await page.locator('.deal-lobby .hero-lock').click();
   assert.ok(picked.includes(await page.evaluate(()=>S.h2h.handPick)),name+': Lock in chooses a dealt card');
   assert.ok(await page.locator('.deal-lobby .lobby-team.mine .lobby-slot.target').count()>=1,name+': open spots are offered');

   // Championship (Perfect Season): a Battle Royale result opens the animated battle by itself.
   if(name==='desktop'){
    await page.evaluate(()=>{S.mode='champ';S.champ.campaignMode=false;
     Object.assign(S.champ,{sport:'brawl',poolId:'mcu',format:'quick',stage:'draft',roster:randomRosters('brawl',getCands('mcu'),1,rngFrom(91))[0]});
     runChampionship();render();});
    await page.locator('[data-act="army-preview"]').first().click();
    await page.locator('[data-act="army-select"]').click();
    await page.locator('.da-theater canvas').waitFor({timeout:15000});
    assert.equal(await page.evaluate(()=>!!S.champ.result?.cross),true,'the Championship season was played');
   }
   await context.close();
  }
  assert.deepEqual(errors,[]);
  console.log('all-modes check passed');
 } finally { await browser.close(); server.close(); }
})().catch(error=>{console.error(error);process.exit(1);});
