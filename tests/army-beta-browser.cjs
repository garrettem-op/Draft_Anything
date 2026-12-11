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
        await page.locator('[data-act="army-select"]').click();
        const result=await page.evaluate(()=>({
          stage:S.champ.stage,
          army:S.champ.result?.teams[0].score.armyId,
          games:S.champ.result?.sim.games.map(g=>g.combat?.army?.forces)
        }));
        assert.equal(result.stage,'results');
        assert.ok(result.army&&result.games.every(g=>g.length===2));
        await page.locator('.da-results-screen').waitFor();
      } finally {await browser.close();}
    }
  } finally {server.kill();}
}
run().catch(error=>{console.error(error);process.exitCode=1;});
