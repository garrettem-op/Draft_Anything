// The Battle Viewer inside the game: a Battle Royale result opens the animated battle by itself,
// it shows the same fight the result reports, it can be skipped and watched again, and other
// sports are left alone.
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
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 const errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 try{
  await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'load',timeout:60000});
  await page.waitForFunction(()=>window.DA_BATTLE_THEATER&&typeof playGame.original==='function',null,{timeout:60000});
  // A real quick championship, with armies, played through the game's own flow.
  await page.evaluate(()=>{
   S.mode='deal';
   Object.assign(S.champ,{sport:'brawl',poolId:'mcu',opps:3,format:'quick',stage:'draft',
    roster:randomRosters('brawl',getCands('mcu'),1,rngFrom(247))[0]});
   runChampionship();render();
  });
  await page.locator('[data-act="army-preview"]').first().click();
  await page.locator('[data-act="army-select"]').click();
  await page.locator('.da-results-screen').waitFor({state:'attached'});
  assert.equal(await page.locator('.da-results-screen').isVisible(),false);
  // The battle opens on its own and plays.
  await page.locator('.da-theater canvas').waitFor({timeout:10000});
  const shown=await page.evaluate(()=>{
   const sim=S.champ.result.sim,teams=S.champ.result.teams;
   const key=document.querySelector('[data-battle-watch]').dataset.battleWatch;
   const all=[...sim.games,...sim.rounds.flat()].filter(g=>g.a===0||g.b===0);
   // Every one of the player's fights kept its replay, none kept the raw trace, and each replay ends as the result says.
   const checks=all.map(g=>{const rep=DA_BATTLE_THEATER.replays.replayFor(g.combat,[teams[g.a].name,teams[g.b].name]);
    return !('events' in g.combat)&&!!rep&&rep.winner===g.combat.winner&&rep.events.length>5&&rep.sides[0].name===teams[g.a].name&&!!rep.armyStart;});
   return {key,games:all.length,ok:checks.every(Boolean),text:document.querySelector('.da-theater').textContent};
  });
  assert.ok(shown.games>=3&&shown.ok,'every player fight has a matching replay');
  assert.match(shown.text,/Skip to result/);
  // No attribute numbers or ability tags are part of the battle screen.
  assert.doesNotMatch(shown.text,/Strength|Agility|Leadership|rating|fit/i);
  // Skipping returns to the result, and the button plays it again.
  await page.click('.da-theater-bar [data-t="close"]');
  await page.locator('.da-theater.leaving').waitFor();
  await page.locator('.da-theater').waitFor({state:'detached',timeout:5000});
  // The report under the battle is the report as it was before the viewer: only the watch button is new.
  const same=await page.evaluate(()=>{
   // (Figure canvases are marked once painted; that marker is not report content.)
   const read=()=>document.querySelector('.da-results-screen').innerHTML.replace(/ data-(done|watch)="1"/g,'');
   const withButton=read(),button=DA_BATTLE_THEATER.button;
   DA_BATTLE_THEATER.button=()=>'';render();
   const plain=read();
   DA_BATTLE_THEATER.button=button;render();
   const stripped=withButton.replace(/<p class="da-battle-watch">.*?<\/p>/g,'');
   return {same:stripped===plain,buttons:(withButton.match(/da-battle-watch/g)||[]).length,length:plain.length,story:/Battle Story/i.test(plain)};
  });
  assert.ok(same.same&&same.buttons>=1&&same.length>2000,'the after-action report is unchanged apart from the watch button: '+JSON.stringify(same));
  await page.evaluate(()=>render());
  await page.waitForTimeout(300);
  assert.equal(await page.locator('.da-theater').count(),0,'a result already watched does not reopen on its own');
  await page.locator('[data-battle-watch]').first().click();
  await page.locator('.da-theater canvas').waitFor();
  const painted=await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
   const cv=document.querySelector('.da-theater canvas');done(cv.getContext('2d').getImageData(cv.width/2,cv.height/2,1,1).data[3]);}))));
  assert.equal(painted,255);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.da-theater').count(),0);
  // Choosing another match in the report plays that battle.
  const options=await page.locator('#report-match option').count();
  if(options>1){
   await page.selectOption('#report-match','0');
   await page.locator('.da-theater canvas').waitFor({timeout:10000});
   await page.click('.da-theater-bar [data-t="close"]');
   await page.locator('.da-theater').waitFor({state:'detached',timeout:5000});
  }
  // Left to play, the battle ends, fades out by itself and leaves the report on screen.
  await page.locator('[data-battle-watch]').first().click();
  await page.locator('.da-theater canvas').waitFor();
  assert.equal(await page.locator('.da-theater-turn:visible').count(),0,'no turn prompt on a wide screen');
  assert.equal(await page.locator('.da-theater.turned').count(),0);
  // Hit sounds have their own remembered switch.
  assert.equal(await page.textContent('.da-theater [data-t="sound"]'),'Sound on');
  await page.click('.da-theater [data-t="sound"]');
  assert.equal(await page.textContent('.da-theater [data-t="sound"]'),'Sound off');
  assert.equal(await page.evaluate(()=>localStorage.getItem('da-battle-sounds-muted')),'1');
  await page.click('.da-theater [data-t="sound"]');
  await page.click('.da-theater [data-speed="4"]');
  await page.evaluate(()=>{const r=document.querySelector('.da-theater input');r.value=990;r.dispatchEvent(new Event('input'));r.dispatchEvent(new Event('change'));});
  await page.locator('.da-theater.leaving').waitFor({timeout:15000});
  assert.equal(await page.locator('.da-results-screen').isVisible(),false);
  await page.locator('.da-theater').waitFor({state:'detached',timeout:5000});
  await page.locator('.da-results-screen').waitFor();
  // If the animation cannot initialize, the report stays usable.
  await page.locator('[data-battle-watch]').first().evaluate(button=>{
   const create=DA_BATTLE_VIEWER.create;
   try {
    DA_BATTLE_VIEWER.create=()=>{throw Error('Playback unavailable');};
    button.click();
   } finally {DA_BATTLE_VIEWER.create=create;}
  });
  assert.equal(await page.locator('.da-results-screen').isVisible(),true);
  assert.equal(await page.locator('.da-theater').count(),0);
  // Another sport never opens it.
  await page.evaluate(()=>{
   Object.assign(S.champ,{sport:'basketball',poolId:'nba',opps:3,format:'quick',stage:'draft',roster:randomRosters('basketball',getCands('nba'),1,rngFrom(3))[0]});
   runChampionship();render();
  });
  await page.locator('.da-results-screen').waitFor();
  await page.waitForTimeout(300);
  assert.equal(await page.locator('.da-theater').count(),0);
  assert.equal(await page.locator('[data-battle-watch]').count(),0);
  assert.deepEqual(errors,[]);
  // A phone held upright is asked to turn sideways first; the battle then plays laid out along the long side.
  const phone=await browser.newContext({...devices['iPhone 13']});
  const mobile=await phone.newPage();
  mobile.on('pageerror',error=>errors.push('phone: '+error.message));
  await mobile.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'load',timeout:60000});
  await mobile.waitForFunction(()=>window.DA_BATTLE_THEATER&&typeof playGame.original==='function',null,{timeout:60000});
  await mobile.evaluate(()=>{
   S.mode='deal';
   Object.assign(S.champ,{sport:'brawl',poolId:'mcu',opps:3,format:'quick',stage:'draft',roster:randomRosters('brawl',getCands('mcu'),1,rngFrom(247))[0]});
   runChampionship();render();
  });
  await mobile.locator('[data-act="army-preview"]').first().click();
  await mobile.locator('[data-act="army-select"]').click();
  await mobile.locator('.da-theater-turn').waitFor({timeout:10000});
  assert.match(await mobile.locator('.da-theater-turn').innerText(),/Turn your phone sideways/);
  await mobile.waitForTimeout(700);
  assert.equal(await mobile.locator('.da-theater-turn:visible').count(),1,'the battle waits while the phone is upright');
  await mobile.locator('.da-theater-turn [data-t="start"]').tap();
  await mobile.locator('.da-theater.turned').waitFor();
  assert.equal(await mobile.locator('.da-theater-turn:visible').count(),0);
  const box=await mobile.locator('.da-theater canvas').boundingBox(),view=mobile.viewportSize();
  assert.ok(box.height>box.width*1.5&&box.height>view.height*.8&&box.x>=-1&&box.x+box.width<=view.width+1,'the battle fills the long side of the upright phone: '+JSON.stringify(box));
  // Turning the phone gives the same battle the right way up, with no prompt.
  // (Headless Chromium cannot resize a full-screen window, so leave full screen first, as an iPhone never enters it.)
  await mobile.evaluate(()=>document.fullscreenElement?document.exitFullscreen():null);
  await mobile.setViewportSize({width:view.height,height:view.width});
  await mobile.waitForFunction(()=>!document.querySelector('.da-theater').classList.contains('turned'));
  const wide=await mobile.locator('.da-theater canvas').boundingBox();
  assert.ok(wide.width>wide.height*1.5&&wide.height>view.width*.75,'landscape fills the screen: '+JSON.stringify(wide));
  await mobile.locator('.da-theater-bar [data-t="close"]').tap();
  await mobile.locator('.da-theater').waitFor({state:'detached',timeout:5000});
  await mobile.setViewportSize(view);
  assert.equal(await mobile.locator('.da-results-screen').count(),1,'back on the report in portrait');
  // Starting upright and then turning the phone starts the battle without the button.
  await mobile.locator('[data-battle-watch]').first().tap();
  await mobile.locator('.da-theater-turn:visible').waitFor();
  await mobile.setViewportSize({width:view.height,height:view.width});
  await mobile.locator('.da-theater-turn').waitFor({state:'hidden',timeout:5000});
  await mobile.keyboard.press('Escape');
  assert.deepEqual(errors,[]);
  await phone.close();
  console.log('battle-viewer in-game check passed:',JSON.stringify({games:shown.games,matches:options}));
 }finally{await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exit(1);});
