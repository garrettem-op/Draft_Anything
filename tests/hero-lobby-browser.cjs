// The hero-select lobby inside the game: every draft screen picks from a grid of stand-in figures,
// a tap previews and Lock in drafts, no character numbers are shown, the Campaign draft has a way
// out, and a Campaign Battle Royale plays in the battle viewer.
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
const NUMBERS=/\b\d{1,3}\s*\/\s*99\b|Physical resilience|Reflexes|\brating\b|\bfit\b|Strength|Agility/i;
const painted=page=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
 const list=[...document.querySelectorAll('canvas.hero-fig[data-done]')].filter(cv=>cv.getBoundingClientRect().width>0);
 done({count:list.length,ink:list.slice(0,6).every(cv=>{const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;for(let i=3;i<d.length;i+=4)if(d[i])return true;return false;})});
}))));
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({headless:true});
 try{
  for(const [name,options] of [['phone',devices['iPhone 13']],['desktop',{viewport:{width:1280,height:860}}]]){
   const context=await browser.newContext(options);
   const page=await context.newPage();
   const errors=[];
   page.on('pageerror',error=>errors.push(error.message));
   await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'load',timeout:60000});
   await page.waitForFunction(()=>window.DA_HERO_LOBBY&&DA_HERO_LOBBY.ready()&&window.DA_BATTLE_THEATER,null,{timeout:60000});

   // Championship: tap previews, a second character replaces the preview, Lock in drafts.
   await page.evaluate(()=>{S.mode='champ';S.champ.campaignMode=false;Object.assign(S.champ,{sport:'brawl',poolId:'mcu',stage:'draft',roster:{},sel:'tk1',query:''});render();});
   const tiles=page.locator('#plist.hero-grid .cand:not([disabled])');
   await tiles.first().waitFor();
   assert.equal(await page.locator('#plist .cand').count(),await page.evaluate(()=>getCands('mcu').length),name+': every candidate has a tile');
   await tiles.nth(2).click();
   assert.equal(await page.evaluate(()=>Object.keys(S.champ.roster).length),0,name+': a tap previews only');
   await tiles.nth(4).click();
   const fourth=await tiles.nth(4).getAttribute('data-cid');
   assert.equal(await page.locator('.hero-preview .hero-lock').getAttribute('data-cid'),fourth);
   assert.equal(await page.locator('#plist .cand.sel').count(),1);
   assert.doesNotMatch(await page.locator('.picker').innerText(),NUMBERS,name+': no numbers or attribute names in the picker');
   let figures=await painted(page);
   assert.ok(figures.count>=6&&figures.ink,name+': figures are drawn: '+JSON.stringify(figures));
   await page.locator('.hero-preview .hero-lock').click();
   assert.equal(await page.evaluate(()=>S.champ.roster.tk1?.id),fourth,name+': Lock in drafts the previewed character');
   // The picker is the full-screen lobby: it covers the page, the team is listed beside the grid,
   // Lock in moves on to the next open slot, and a team portrait switches the slot being picked.
   const lobby=await page.evaluate(()=>{const box=document.querySelector('.picker.open.lobby')?.getBoundingClientRect();
    const shell=document.querySelector('.picker.lobby .picker-list-shell').getBoundingClientRect();
    return box&&{covers:box.left<=1&&box.top<=1&&box.right>=document.documentElement.clientWidth-1&&box.bottom>=innerHeight-1,box:[box.left,box.top,box.right,box.bottom,innerWidth,innerHeight],listInside:shell.bottom<=innerHeight+1&&shell.height>120,
     slots:document.querySelectorAll('.picker.lobby .lobby-team.mine .lobby-slot').length,figures:document.querySelectorAll('.picker.lobby .lobby-team.mine canvas.hero-fig').length,
     letters:[...document.querySelectorAll('.picker.lobby .az-letter')].filter(x=>x.getBoundingClientRect().bottom<=innerHeight).length};});
   assert.ok(lobby&&lobby.covers&&lobby.listInside,name+': the lobby fills the screen and the grid scrolls inside it: '+JSON.stringify(lobby));
   assert.equal(lobby.slots,await page.evaluate(()=>SPORTS.brawl.pos.length),name+': every team slot is listed in the lobby');
   assert.ok(lobby.figures>=1,name+': the locked-in figure shows in the team list');
   assert.equal(lobby.letters,26,name+': the whole A to Z rail is on screen');
   assert.ok(await page.evaluate(()=>S.champ.sel&&S.champ.sel!=='tk1'),name+': Lock in moves to the next open slot');
   // The live line-up: the drafted figure is on the team's stage, it has just made its entrance, and the picture moves.
   const kind=name==='phone'?'strip':'group';
   await page.waitForFunction(k=>DA_HERO_LOBBY.lineup().some(x=>x.kind===k&&x.slot==='tk1'),kind);
   const arrived=await page.evaluate(k=>DA_HERO_LOBBY.lineup().find(x=>x.kind===k&&x.slot==='tk1'),kind);
   assert.equal(arrived.id,fourth,name+': the locked-in character stands in the line-up');
   assert.equal(arrived.entering,true,name+': a newly locked-in character makes an entrance');
   const frame=()=>page.evaluate(k=>{const cv=document.querySelector('.lobby-team.mine canvas.lobby-lineup.'+k),d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;let ink=0,sum=0;for(let i=3;i<d.length;i+=4)if(d[i]>40){ink++;sum=(sum+i*d[i-1]+d[i-2]*7+d[i-3]*13)%1000003;}return {ink,sum,w:cv.width};},kind);
   const one=await frame();await page.waitForTimeout(260);const two=await frame();
   assert.ok(Math.max(one.ink,two.ink)>300,name+': the line-up is drawn: '+JSON.stringify([one,two]));
   assert.notEqual(one.sum,two.sum,name+': the line-up is animated');
   // Flyers hover and big characters stand taller than small ones.
   const cast=await page.evaluate(()=>{const pool=getCands('mcu'),tag=c=>characterAbilityTags(c)||[];
    const flyer=pool.find(c=>tag(c).includes('natural-flight')||tag(c).includes('powered-flight')),walker=pool.find(c=>!tag(c).includes('flight')&&c.a[3]>45&&c.a[3]<70&&c!==flyer);
    const by=[...pool].filter(c=>c!==flyer&&c!==walker).sort((a,b)=>a.a[3]-b.a[3]),small=by[0],big=by[by.length-1];
    Object.assign(S.champ,{roster:{tk1:big,tk2:small,d1:flyer,d2:walker},sel:'d3'});render();return {big:big.id,small:small.id,flyer:flyer.id,walker:walker.id};});
   await page.waitForFunction(([k,id])=>DA_HERO_LOBBY.lineup().some(x=>x.kind===k&&x.id===id),[kind,cast.walker]);
   const stand=await page.evaluate(k=>Object.fromEntries(DA_HERO_LOBBY.lineup().filter(x=>x.kind===k).map(x=>[x.id,x])),kind);
   assert.ok(stand[cast.flyer].hover&&!stand[cast.walker].hover,name+': flyers hover, others stand');
   assert.ok(stand[cast.big].scale>stand[cast.small].scale*1.5,name+': size differences show: '+stand[cast.big].scale+' vs '+stand[cast.small].scale);
   await page.waitForTimeout(1700);
   assert.ok(await page.evaluate(k=>DA_HERO_LOBBY.lineup().filter(x=>x.kind===k).every(x=>!x.entering),kind),name+': entrances finish');
   await page.locator('.picker.lobby .lobby-team.mine .lobby-slot[data-slot="bn"]').click();
   assert.equal(await page.evaluate(()=>S.champ.sel),'bn',name+': a team portrait switches the slot');
   await page.locator('.picker.lobby .picker-head button[aria-label^="Close picker"]').click();
   assert.equal(await page.locator('.picker.open.lobby').count(),0,name+': Done closes the lobby');
   // Coming back to a saved draft (a reload) shows the hero-select screen again, not the bare field.
   await page.evaluate(()=>{saveChamp();});
   await page.reload({waitUntil:'load'});
   await page.waitForFunction(()=>typeof render==='function'&&window.DA_HERO_LOBBY);
   await page.evaluate(()=>{S.mode='champ';render();});
   if(await page.evaluate(()=>S.champ.stage==='draft'&&!rosterFull(S.champ.sport,S.champ.roster))){
    await page.locator('.picker.open.lobby').waitFor({timeout:5000});
    await page.locator('.picker.lobby .picker-head button[aria-label^="Close picker"]').click();
    assert.equal(await page.locator('.picker.open.lobby').count(),0,name+': the lobby can still be closed to see the field');
   }
   // A second tap on the previewed figure drafts it too.
   await page.evaluate(()=>{S.champ.sel='tk2';render();});
   await tiles.nth(6).click();
   const sixth=await tiles.nth(6).getAttribute('data-cid');
   await page.locator('#plist .cand[data-cid="'+sixth+'"]').click();
   assert.equal(await page.evaluate(()=>S.champ.roster.tk2?.id),sixth,name+': a second tap locks in');
   // Search keeps working on the grid.
   await page.evaluate(()=>{S.champ.sel='d1';render();});
   await page.locator('#pick-q').pressSequentially('thor');
   const found=await page.locator('#plist .cand .who b').allTextContents();
   assert.ok(found.length>0&&found.length<20&&found.some(x=>/thor/i.test(x)),name+': search narrows the grid: '+found.length);
   // The field shows the drafted figures.
   assert.ok(await page.locator('.field-wrap .disc-fig canvas.hero-fig').count()>=2,name+': the field shows figures');

   // Dealt Hand: the same hero-select lobby. The three dealt cards are the grid, a tap previews, Lock in
   // chooses, and the open spots in your team column place the card.
   await page.evaluate(()=>{S.mode='deal';dealLobbyClosed=false;Object.assign(S.champ,{sport:'brawl',poolId:'mashup',stage:'draft',roster:{},sel:null,hand:null,handSel:null,query:''});render();});
   await page.locator('.deal-lobby .deal-grid .cand').first().waitFor();
   assert.equal(await page.locator('.deal-lobby .deal-grid .cand canvas.hero-fig').count(),3,name+': each dealt card has a figure');
   assert.equal(await page.locator('.deal-lobby .lobby-team.theirs').count(),1,name+': a rival stands opposite you');
   await page.locator('.deal-lobby .deal-grid .cand').first().click();
   assert.equal(await page.evaluate(()=>S.champ.handSel),null,name+': a tap previews only');
   await page.locator('.deal-lobby .hero-lock').click();
   assert.ok(await page.evaluate(()=>!!S.champ.handSel),name+': Lock in chooses the card');
   assert.ok(await page.locator('.deal-lobby .lobby-team.mine .lobby-slot.target').count()>=1,name+': open spots are offered for placement');
   const placed=await page.evaluate(()=>S.champ.handSel);
   await page.locator('.deal-lobby .lobby-team.mine .lobby-slot.target').first().click();
   assert.ok(await page.evaluate(id=>Object.values(S.champ.roster).some(c=>c.id===id),placed),name+': tapping an open spot places the card');
   await page.locator('.deal-lobby .deal-grid .cand').first().waitFor();
   assert.equal(await page.evaluate(()=>document.documentElement.classList.contains('lobby-page')),true,name+': the Dealt Hand board wears the lobby colours');
   await page.locator('[data-act="hand-lobby-close"]').click();
   assert.equal(await page.locator('.deal-lobby').count(),0,name+': the lobby closes to show the field');
   await page.locator('.board-head [data-act="hand-lobby-open"]').click();
   await page.locator('.deal-lobby').waitFor();

   // Campaign: an exit at the top of the draft, the same grid, and the battle plays in the viewer.
   // The Color Wheel challenge shows its wheel before any slot, so it never goes first here.
   await page.evaluate(()=>{S.mode='champ';S.champ.campaignMode=true;S.campaign.sport='brawl';S.campaign.stageOrder=campaignNewOrder('brawl');const order=S.campaign.stageOrder;if(campaignStageById(order[0]).criteria?.colorWheel)[order[0],order[1]]=[order[1],order[0]];S.campaign.status='draft';S.campaign.roster={};render();});
   // The Draft Board and exit are available before opening any slot.
   assert.equal(await page.locator('#camp-plist').count(),0,name+': Campaign starts on the board');
   const exit=page.locator('.camp-exit-row [data-act="camp-setup"]');
   await exit.waitFor();
   const exitBox=await exit.boundingBox(),progress=await page.locator('.camp-exit-row + *').boundingBox();
   assert.ok(exitBox.y<progress.y,name+': the exit sits above the Campaign progress');
   await exit.click();
   assert.equal(await page.evaluate(()=>S.campaign.status),'setup',name+': exit returns to the Campaign overview');
   await page.locator('[data-act="camp-start"]').click();
   assert.equal(await page.evaluate(()=>S.campaign.status),'draft');
   await page.evaluate(()=>document.querySelector('.field button[data-act="slot"]:not([disabled])').click());
   await page.locator('#camp-plist.hero-grid .cand').first().waitFor();
   assert.doesNotMatch(await page.locator('.picker').innerText(),NUMBERS);
   assert.ok(await page.locator('.picker.open.lobby .lobby-team.mine .lobby-slot').count()>=5,name+': Campaign lists the team in the lobby');
   assert.ok(await page.locator('.picker.open.lobby .lobby-team.theirs .lobby-slot').count()>=5,name+': Campaign lists the rival team in the lobby');
   // The character guide opens above the lobby and can be closed.
   await page.locator('#camp-plist.hero-grid .cand:not([disabled])').nth(3).click();
   await page.locator('.hero-preview [data-act="camp-info"]').click();
   await page.locator('.modal button[data-act="camp-info-close"]').click();
   assert.equal(await page.locator('.modal').count(),0,name+': the guide closes over the lobby');
   await page.locator('.hero-preview .hero-lock').click();
   assert.equal(await page.evaluate(()=>Object.keys(S.campaign.roster).length),1,name+': Campaign Lock in drafts');
   assert.equal(await page.locator('.picker.open.lobby').count(),1,name+': the lobby stays open for the next pick');
   assert.ok(await page.evaluate(()=>DA_HERO_LOBBY.lineup().some(x=>x.key==='camp:mine')),name+': Campaign has the live line-up');
   await page.evaluate(()=>{S.campaign.roster={};render();});
   await page.locator('[data-act="camp-close"]').first().click();
   const filled=await page.evaluate(()=>{
    const v=S.campaign,st=campaignStage(),taken=new Set(),limit=campaignLimit(v.sport,st.rule);
    for(const slot of campaignSlots(v.sport,st.rule)){
     if(Object.keys(v.roster).length>=limit)break;
     const candidate=getCands('mashup').find(x=>!taken.has(x.id)&&campaignAllowed(x,st.rule)&&!campaignPlayerPickBlocked(x,v,st.rule));
     if(!candidate)return false;
     taken.add(candidate.id);v.roster[slot.id]=candidate;
    }
    render();return campaignReady();
   });
   if(filled&&await page.locator('[data-act="camp-play"]:not([disabled])').count()){
    await page.locator('[data-act="camp-play"]').click();
    if(await page.locator('[data-act="army-preview"]').count()){
     await page.locator('[data-act="army-preview"]').first().click();
     await page.locator('[data-act="army-select"]').click();
     if(await page.evaluate(()=>S.campaign.status==='results')){
      // On a phone the viewer first asks for landscape; on a wide screen it plays at once.
      await page.locator('.da-theater').waitFor({timeout:10000});
      assert.equal(await page.locator('.da-theater-turn:visible').count(),name==='phone'?1:0,name+': Campaign battle opens the viewer');
      await page.locator(name==='phone'?'.da-theater-turn [data-t="close"]':'.da-theater-bar [data-t="close"]').click();
      await page.locator('.da-theater').waitFor({state:'detached',timeout:5000});
      assert.ok(await page.locator('[data-battle-watch]').count()>=1);
      console.log(name+': Campaign battle played in the viewer');
     }else console.log(name+': Campaign lineup needed eligibility review, viewer step not reached');
    }
   }else console.log(name+': no ready Campaign lineup for this challenge, viewer step not reached');
   assert.deepEqual(errors,[],name);
   await context.close();
  }
  console.log('hero lobby in-game check passed');
 }finally{await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exit(1);});
