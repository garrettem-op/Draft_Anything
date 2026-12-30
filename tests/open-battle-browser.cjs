// Open battle (beta) in the game: the button sits beside "Watch the battle", nothing 3D loads until it
// is tapped, the field shows the same fight and ends with the same winner, and closing gives the report back.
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
const SHOTS=process.env.SHOTS||'';
async function run(browser,label,context){
 const page=await (await browser.newContext(context)).newPage();
 const errors=[],asked=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('request',r=>{if(/battle-viewer\/open\//.test(r.url()))asked.push(r.url());});
 await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'load',timeout:60000});
 await page.waitForFunction(()=>window.DA_BATTLE_THEATER&&window.DA_OPEN_BATTLE,null,{timeout:60000});
 await page.evaluate(()=>{
  S.mode='deal';
  Object.assign(S.champ,{sport:'brawl',poolId:'mcu',opps:3,format:'quick',stage:'draft',roster:randomRosters('brawl',getCands('mcu'),1,rngFrom(247))[0]});
  runChampionship();render();
 });
 await page.locator('[data-act="army-preview"]').first().click();
 await page.locator('[data-act="army-select"]').click();
 await page.locator('.da-theater').waitFor({timeout:10000});
 await page.keyboard.press('Escape');
 await page.locator('.da-results-screen').waitFor();
 // The usual battle view still opens first; the beta is only a button, and costs nothing until tapped.
 const button=page.locator('[data-battle-open]').first();
 assert.equal(await button.innerText(),'Open battle (beta)');
 assert.equal(asked.length,0,'no 3D file is loaded before the button is tapped');
 await button.scrollIntoViewIfNeeded();
 if(SHOTS)await page.screenshot({path:`${SHOTS}/${label}-report.jpg`,type:'jpeg',quality:85});
 await button.click();
 await page.locator('iframe.da-open-battle').waitFor();
 assert.equal(await page.locator('.da-results-screen').isVisible(),false);
 const field=await (await page.locator('iframe.da-open-battle').elementHandle()).contentFrame();
 await field.waitForFunction(()=>globalThis.beta,null,{timeout:90000});
 const text=await field.evaluate(()=>document.body.innerText);
 assert.doesNotMatch(text,/Strength|Agility|Leadership|rating/i);
 await field.evaluate(()=>{beta.R.setAnimationLoop(null);beta.skip(34);beta.settle(40);beta.frame(1/30);});
 if(SHOTS)await page.screenshot({path:`${SHOTS}/${label}-battle.jpg`,type:'jpeg',quality:85});
 // Every support piece can be built and drawn, whichever armies this battle has.
 const built=await field.evaluate(async()=>{const {PIECES}=await import('./support.js'),S=beta.S,mine=S.support,C=beta.C;
  S.support=Object.entries(PIECES).map(([name,p],i)=>({p,name,i,team:i%2,x:C.x+i-7,z:C.z,px:C.x+i-7,pz:C.z,y:0,py:0,face:i,v:2,D:i,alt:p.alt||0,yaw:.2,act:-.1,aim:null,dug:.5,show:1,climb:0,roll:0,cd:1}));
  beta.pieces.cast(S,['#3fa2ff','#ff4b4b']);beta.pieces.draw(S,1,1/30,null);
  const bad=[];for(const f of beta.pieces.list)f.root.traverse(o=>{if(![...o.position,...o.quaternion].every(Number.isFinite))bad.push(f.u.name);});
  const n=beta.pieces.list.length;S.support=mine;beta.pieces.cast(S,['#3fa2ff','#ff4b4b']);beta.frame(1/30);return {n,bad,all:Object.keys(PIECES).length};});
 assert.equal(built.n,built.all);assert.deepEqual(built.bad,[]);
 // To the end: the winner and the knockouts are the ones in the report.
 const end=await field.evaluate(()=>{const S=beta.S;while(!S.over&&S.t<400)S.step(1/30);return {winner:S.winner,down:S.done.map(d=>d[0])};});
 const told=await page.evaluate(()=>{const b=DA_OPEN_BATTLE.current().battle,sim=S.champ.result.sim;
  return {winner:b.winner,down:b.kos.map(k=>k.v),games:[...sim.games,...sim.rounds.flat()].some(g=>g.combat&&g.combat.winner===b.winner)};});
 assert.equal(end.winner,told.winner);assert.deepEqual(end.down,told.down);assert.ok(told.games);
 await field.waitForFunction(()=>document.getElementById('end').classList.contains('on'),null,{timeout:10000});
 await field.evaluate(()=>beta.frame(1/30));
 if(SHOTS){await page.waitForTimeout(900);await page.screenshot({path:`${SHOTS}/${label}-end.jpg`,type:'jpeg',quality:85});}
 await field.evaluate(()=>{setTimeout(()=>document.getElementById('leave2').click(),0);});
 await page.locator('iframe.da-open-battle').waitFor({state:'detached',timeout:5000});
 assert.equal(await page.locator('.da-results-screen').isVisible(),true,'back on the report');
 // Escape works as well: the field has the keyboard as soon as it is open.
 await button.click();
 const again=await (await page.locator('iframe.da-open-battle').elementHandle()).contentFrame();
 await again.waitForFunction(()=>globalThis.beta,null,{timeout:90000});
 await page.keyboard.press('Escape');
 await page.locator('iframe.da-open-battle').waitFor({state:'detached',timeout:5000});
 assert.equal(await page.evaluate(()=>document.getElementById('app').inert),false);
 assert.deepEqual(errors,[]);
 console.log('open battle check passed:',label,JSON.stringify({knockouts:end.down.length,files:new Set(asked).size}));
}
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 try{
  await Promise.all([run(browser,'desktop',{viewport:{width:1280,height:800}}),run(browser,'phone',{viewport:{width:390,height:844},hasTouch:true,isMobile:true})]);
 }finally{await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exit(1);});
