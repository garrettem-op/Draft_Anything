// Version 3 items in the real page: a Campaign Battle Royale shows the army picker with the Commander
// notes, then the item roll, the equip choice survives a reload, and the result and the in-game battle
// both show the item. Set V3_SHOTS=/some/dir to keep screenshots.
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {chromium,devices}=require('playwright');
const root=path.resolve(__dirname,'..');
const shots=process.env.V3_SHOTS||'';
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
const setup=()=>{
 S.mode='champ';S.champ.campaignMode=true;
 const pool=getCands('mashup'),by=id=>pool.find(c=>c.id===id);
 const v=S.campaign={...campaignDefault(),sport:'brawl',status:'draft',step:9,stageOrder:[0,1,2,3,4,5,6,7,8,9],seed:'v3-item-browser-c',teamName:'The Long Shots'};
 const want=['toons:spongebob-squarepants','lotr:samwise-gamgee','starwars:han-solo','harrypotter:neville-longbottom','games:luigi','mcu:hawkeye','actionmovies:xerxes'];
 SPORTS.brawl.pos.forEach((p,i)=>{v.roster[p.id]=by(want[p.coach?6:i]);});
 saveCampaign();campaignPlay();render();
};
async function flow(browser,name,context){
 const page=await browser.newPage(context);
 const errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 const shot=async label=>{if(shots){await page.waitForTimeout(500);await page.screenshot({path:path.join(shots,'v3-'+label+'-'+name+'.png'),fullPage:false});}};
 await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'load',timeout:60000});
 await page.waitForFunction(()=>window.DA_ITEMS&&window.DA_BATTLE_THEATER&&typeof campaignPlay==='function',null,{timeout:60000});
 await page.evaluate(setup);
 // The army picker says how each army stands with the drafted Commander.
 // It uses the hero-select layout: full screen, team down the side, tap to preview, Lock in.
 await page.locator('.picker.open.lobby.v3-lobby').waitFor();
 assert.equal(await page.locator('.v3-lobby .lobby-team.mine .lobby-slot.filled').count(),7);
 assert.equal(await page.locator('[data-act="army-select"]').count(),0);
 await page.locator('.army-tile[data-relation="affinity"]').first().click();
 assert.match(await page.locator('.v3-lobby .lobby-main').textContent(),/their own commander/);
 await page.locator('.army-tile[data-relation="rival"]').first().click();
 assert.match(await page.locator('.v3-lobby .lobby-main').textContent(),/They fight worse under Xerxes/);
 await shot('1-army-picker');
 const pickArmy=async()=>{await page.locator('[data-act="army-preview"][data-id="rebel-troopers"]').click();await page.locator('[data-act="army-select"][data-id="rebel-troopers"]').click();};
 await pickArmy();
 // The item roll: one item, its effect and limits, every drafted hero, a decline, no reroll.
 const card=page.locator('.item-roll');
 await card.waitFor();
 const first=await card.locator('.v3-preview .who b').textContent();
 assert.equal(await page.locator('.v3-lobby [data-act="item-slot"]:not([disabled])').count(),7);
 assert.equal(await page.locator('.item-decline').count(),1);
 assert.ok(await page.locator('.hero-lock').isDisabled(),'Lock in waits for a hero');
 // The card says how long the item lasts and what it does in each position, before any hero is chosen.
 assert.equal(await card.locator('.item-jobs p').count(),3);
 assert.match(await card.locator('.item-jobs').textContent(),/On a Tank:.*On a Damage dealer:.*On the Commander:/s);
 assert.equal(await card.locator('.item-jobs p.on').count(),0);
 assert.match(await card.locator('.v3-preview .who small').first().textContent(),/Single use|whole battle|charges/);
 assert.match(await card.textContent(),/Most effective against: \S/);
 assert.match(await card.textContent(),/game rule, not a claim about canon/);
 assert.equal(await page.locator('button',{hasText:/reroll/i}).count(),0);
 await shot('2-item-roll');
 // Reload before deciding: the same item comes back.
 await page.reload({waitUntil:'load'});
 await page.waitForFunction(()=>window.DA_ITEMS&&typeof campaignPlay==='function');
 await page.evaluate(()=>{S.mode='champ';S.champ.campaignMode=true;S.campaign=loadCampaign();campaignPlay();render();});
 await pickArmy();
 await card.waitFor();
 assert.equal(await card.locator('.v3-preview .who b').textContent(),first);
 // Equip it on SpongeBob, a hero from another universe than the item or not: every hero is offered.
 await page.locator('.v3-lobby [data-act="item-slot"]',{hasText:'SpongeBob'}).click();
 assert.match(await card.textContent(),/Goes to SpongeBob SquarePants/);
 // The job for the slot SpongeBob holds is the one highlighted, and it is the text beside the item.
 assert.equal(await card.locator('.item-jobs p.on').count(),1);
 const onJob=(await card.locator('.item-jobs p.on').textContent()).replace(/^[^:]+:\s*/,'');
 assert.equal((await card.locator('.v3-preview .item-job').textContent()).trim(),onJob.trim());
 // Players never see numbers for a hero: the fit line, when there is one, is words only.
 assert.doesNotMatch(await card.locator('.v3-preview').textContent(),/\d+%|x\d|\d\.\d/);
 // The Commander's slot shows the army job.
 const cmdSlot=page.locator('.v3-lobby [data-act="item-slot"]',{hasText:'Xerxes'});
 await cmdSlot.click();
 assert.match(await card.locator('.item-jobs p.on').textContent(),/^On the Commander:/);
 await shot('2c-item-commander');
 await page.locator('.v3-lobby [data-act="item-slot"]',{hasText:'SpongeBob'}).click();
 await shot('2b-item-hero-chosen');
 const result=await page.locator('.hero-lock[data-act="item-select"][data-hero="toons:spongebob-squarepants"]').evaluate(button=>{
  button.click();
  const heading=document.querySelector('.da-results-screen .result-hero .big');
  return {status:S.campaign.status,hidden:heading&&getComputedStyle(heading).visibility==='hidden',
    replay:DA_BATTLE_THEATER.isOpen()};
 });
 assert.deepEqual(result,{status:'results',hidden:true,replay:true},'Campaign must cover the outcome before painting');
 // The in-game battle opens and plays the fight with the item in it.
 const theater=page.locator('.da-theater canvas');
 await theater.waitFor({state:'attached',timeout:10000});
 // On an upright phone the battle waits behind a "turn your phone" prompt; start it from there.
 const start=page.locator('.da-theater-turn:visible [data-t="start"]');
 await page.waitForTimeout(700);
 if(await start.count())await start.click();
 // Play far enough for the opening and the first exchanges, where the item is announced.
 await page.waitForTimeout(7000);
 await shot('3-battle');
 await page.evaluate(()=>document.fullscreenElement?document.exitFullscreen():null);
 await page.locator('.da-theater-bar [data-t="close"]').click({force:true});
 await page.locator('.da-theater').waitFor({state:'detached',timeout:8000});
 await page.locator('.da-results-screen .result-hero .big').waitFor();
 const report=page.locator('.item-report').first();
 await report.waitFor({state:'attached'});
 // The two-fight finale folds each fight's report away; open the first.
 await page.evaluate(()=>{for(let fold=document.querySelector('.item-report').closest('details');fold;fold=fold.parentElement.closest('details'))fold.open=true;}); // the item report sits in the report's Full breakdown fold
 await report.waitFor();
 const text=await report.textContent();
 assert.ok(text.includes(first),'the report names the item');
 assert.match(text,/SpongeBob SquarePants/);
 assert.match(text,/It came into play \d+ times?, first in round \d+|It never came into play|never entered the fight/);
 await report.scrollIntoViewIfNeeded();
 await shot('4-report');
 const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('da.campaign.v1')));
 assert.equal(Object.values(stored.itemRolls)[0].decision.hero,'toons:spongebob-squarepants');
 assert.ok(stored.result.report.includes('item-report'),'the saved result keeps the item report');
 assert.deepEqual(errors,[]);
 await page.close();
 return {item:first,report:text.slice(0,260)};
}
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({headless:true});
 try{
  const desktop=await flow(browser,'desktop',{viewport:{width:1280,height:800}});
  const phone=await flow(browser,'phone',devices['iPhone 13']);
  assert.equal(phone.item,desktop.item,'same seed, same roll on every device');
  console.log('v3 items browser check passed: '+JSON.stringify(desktop));
 }finally{await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
