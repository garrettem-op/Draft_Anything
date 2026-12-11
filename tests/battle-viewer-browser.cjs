// Browser-level check of the Battle Viewer prototype: the page loads the real game in the
// background, records a designed army battle, and plays it to the end without page errors.
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.json':'application/json'};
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
const battle='#t0=mcu:hulk,lotr:treebeard,mcu:iron-man,dc:superman,mcu:thor,starwars:yoda,actionmovies:leonidas'+
 '&t1=dc:darkseid,starwars:chewbacca,starwars:darth-vader,mcu:scarlet-witch,dc:the-flash-barry-allen,lotr:gandalf,actionmovies:xerxes'+
 '&n0=Heroes&n1=Conquerors&a0=spartans-300-film&a1=zergling-brood&f=Thermopylae&s=42';
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 const errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 try{
  await page.goto('http://127.0.0.1:'+server.address().port+'/battle-viewer/'+battle,{waitUntil:'load',timeout:60000});
  await page.waitForFunction(()=>window.DA_BATTLE_PLAYER,{timeout:60000});
  const first=await page.evaluate(()=>{
   const r=DA_BATTLE_REPLAY,p=DA_BATTLE_PLAYER;
   return {field:r.field.name,names:r.sides.map(s=>s.name),armies:r.sides.map(s=>s.army.id),winner:r.winner,rounds:r.rounds,
    events:r.events.length,playing:p.playing,duration:p.duration,fighters:r.sides.map(s=>s.fighters.filter(f=>f.role==='hero').length)};
  });
  assert.equal(first.field,'Thermopylae');
  assert.deepEqual(first.names,['Heroes','Conquerors']);
  assert.deepEqual(first.armies,['spartans-300-film','zergling-brood']);
  assert.deepEqual(first.fighters,[5,5]);
  assert.ok(first.playing&&first.events>10&&first.duration>10);
  // The link alone reproduces the battle.
  await page.reload({waitUntil:'load'});
  await page.waitForFunction(()=>window.DA_BATTLE_PLAYER,{timeout:60000});
  const again=await page.evaluate(()=>({winner:DA_BATTLE_REPLAY.winner,rounds:DA_BATTLE_REPLAY.rounds,events:DA_BATTLE_REPLAY.events.length}));
  assert.deepEqual(again,{winner:first.winner,rounds:first.rounds,events:first.events});
  // Every moment of the battle draws: step through it, then let it run out at 4x.
  const drawn=await page.evaluate(()=>{
   const p=DA_BATTLE_PLAYER,cv=document.getElementById('cv');p.pause();
   let painted=0;
   for(let i=0;i<=60;i++){p.seek(p.duration*i/60);const d=cv.getContext('2d').getImageData(cv.width/2,cv.height/2,1,1).data;if(d[3]===255)painted++;}
   p.seek(p.duration-1.5);p.setSpeed(4);p.play();
   return painted;
  });
  assert.equal(drawn,61);
  await page.waitForFunction(()=>!DA_BATTLE_PLAYER.playing&&DA_BATTLE_PLAYER.time>=DA_BATTLE_PLAYER.duration,{timeout:15000});
  assert.equal(await page.textContent('#play'),'Replay');
  // Back in the draft lobby: every slot shows a stand-in figure, and a pick made by
  // searching, selecting a tile and locking in is the fighter the next battle uses.
  await page.click('#back');
  assert.equal(await page.isVisible('#lobby'),true);
  assert.equal(await page.locator('button.slot canvas').count(),14);
  await page.click('#slot0d1');
  await page.fill('#search','wolverine');
  await page.waitForFunction(()=>document.querySelectorAll('#grid .tile').length>0&&document.querySelectorAll('#grid .tile').length<20);
  await page.locator('#grid .tile').first().click();
  assert.match(await page.textContent('#preview'),/Wolverine/);
  await page.click('#lock');
  assert.match(await page.textContent('#slot0d1'),/Wolverine/);
  // A plain 5-on-5 with no armies also plays.
  await page.selectOption('#army0','');await page.selectOption('#army1','');
  await page.click('#fight');
  await page.waitForFunction(()=>!document.getElementById('battle').hidden);
  assert.equal(await page.evaluate(()=>DA_BATTLE_REPLAY.field===null&&DA_BATTLE_REPLAY.armyStart===null&&DA_BATTLE_REPLAY.winner!==null&&
   DA_BATTLE_REPLAY.sides[0].fighters.some(f=>/Wolverine/.test(f.name)&&f.look&&f.look.id)),true);
  // A link that leaves a slot empty says which one, instead of starting a battle.
  await page.goto('http://127.0.0.1:'+server.address().port+'/battle-viewer/'+battle.replace('mcu:hulk','nobody:in-particular'),{waitUntil:'load',timeout:60000});
  await page.reload({waitUntil:'load'});
  await page.waitForFunction(()=>/still needs a tank/.test(document.getElementById('status').textContent),null,{timeout:60000});
  assert.deepEqual(errors,[]);
  console.log('battle-viewer browser check passed:',JSON.stringify(first));
 }finally{await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exit(1);});
