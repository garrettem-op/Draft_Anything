// The Battle Viewer inside the game: a Battle Royale result opens the animated battle by itself,
// it shows the same fight the result reports, it can be skipped and watched again, and other
// sports are left alone.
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
  await page.locator('[data-act="army-select"]').first().click();
  await page.locator('.da-results-screen').waitFor();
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
  await page.click('.da-theater [data-t="close"]');
  assert.equal(await page.locator('.da-theater').count(),0);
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
   await page.click('.da-theater [data-t="close"]');
  }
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
  console.log('battle-viewer in-game check passed:',JSON.stringify({games:shown.games,matches:options}));
 }finally{await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exit(1);});
