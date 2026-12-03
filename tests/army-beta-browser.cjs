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
        await page.goto('http://127.0.0.1:'+port+'/?armyBeta=1',{waitUntil:'domcontentloaded'});
        await page.locator('[data-act="army-open"]').click();
        let previous;
        for(let match=0;match<2;match++){
          for(let slot=0;slot<7;slot++) await page.locator('[data-act="army-pick"]').first().click();
          const options=await page.locator('[data-act="army-pick"]').count();
          assert.ok([4,5].includes(options));
          if(previous)assert.notEqual(options,previous);
          previous=options;
          await page.locator('[data-act="army-pick"]').first().click();
          await page.locator('[data-act="army-restart"]').waitFor();
          assert.match(await page.locator('main').innerText(),/Victory|Defeat|Unresolved battle/);
          assert.equal(await page.locator('main li').filter({hasText:/\(reinforcement\)/}).count(),2);
          assert.equal(await page.locator('main li').filter({hasText:/\(commander\)/}).count(),2);
          await page.locator('[data-act="army-restart"]').click();
        }
      } finally {await browser.close();}
    }
  } finally {server.kill();}
}
run().catch(error=>{console.error(error);process.exitCode=1;});
