const assert = require('node:assert/strict');
const {spawn} = require('node:child_process');
const {chromium,webkit,devices} = require('playwright');

async function run() {
  const server = spawn('python3',['-u','-m','http.server','0','--bind','127.0.0.1'],{cwd:require('node:path').join(__dirname,'..'),stdio:['ignore','pipe','ignore']});
  try {
    const [address] = await require('node:events').once(server.stdout,'data');
    const port = address.toString().match(/port (\d+)/)[1];
    for (const engine of [chromium,webkit]) {
      const browser = await engine.launch();
      try {
        const page = await browser.newPage(devices['iPhone 13']);
        await page.goto('http://127.0.0.1:'+port,{waitUntil:'domcontentloaded'});
        assert.equal(await page.locator('[data-act="army-open"]').count(),0);
        await page.evaluate(()=>{
          S.mode='deal';
          Object.assign(S.champ,{sport:'brawl',poolId:'mcu',opps:3,format:'quick',stage:'draft',
            roster:randomRosters('brawl',getCands('mcu'),1,rngFrom(247))[0]});
          runChampionship();render();
        });
        assert.equal(await page.locator('[data-act="army-preview"]').count(),23);
        await page.locator('[data-act="army-preview"]').first().click();
        const firstRender=await page.locator('[data-act="army-select"]').evaluate(button=>{
          button.click();
          const report=document.querySelector('.da-results-screen');
          return {covered:report&&getComputedStyle(report).visibility==='hidden',
            inert:document.getElementById('app').inert, theater:DA_BATTLE_THEATER.isOpen()};
        });
        assert.deepEqual(firstRender,{covered:true,inert:true,theater:true},
          'The first result render must hide the report and open the battle in the same turn');
        const result=await page.evaluate(()=>({
          stage:S.champ.stage,
          army:S.champ.result?.teams[0].score.armyId,
          games:S.champ.result?.sim.games.map(g=>g.combat?.army?.forces)
        }));
        assert.equal(result.stage,'results');
        assert.ok(result.army&&result.games.every(g=>g.length===2));
        const report=page.locator('.da-results-screen');
        const turn=page.locator('.da-theater-turn');
        await turn.waitFor();
        assert.equal(await report.isVisible(),false,'The rotation prompt must not reveal the result');
        await turn.locator('[data-t="close"]').click();
        await page.locator('.da-theater.leaving').waitFor();
        assert.equal(await report.isVisible(),false,'The result must stay hidden during the fade');
        await page.locator('.da-theater').waitFor({state:'detached'});
        await report.waitFor();
        assert.equal(await page.locator('#app').evaluate(app=>app.inert),false);
      } finally {await browser.close();}
    }
  } finally {server.kill();}
}
run().catch(error=>{console.error(error);process.exitCode=1;});
