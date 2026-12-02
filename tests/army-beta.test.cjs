const test = require('node:test');
const assert = require('node:assert/strict');
const {loadApp} = require('./helpers/option-c-app-harness.cjs');

test('every ordered army matchup resolves on every battlefield with reproducible, conserved outcomes',async()=>{
  const {fields,forceIds,startBattle,validateForce,cpuPick}=await import('../army-beta/battle.mjs');
  const {verify}=await import('../army-beta/core.mjs');
  const app=loadApp();
  const teams=app.run("randomRosters('brawl',getCands('mcu'),2,rngFrom(247)).map(r=>teamScore('brawl',r))");
  const combat=app.sandbox.DA_BRAWL_COMBAT;
  const forces=forceIds.map(id=>validateForce(require('../army-beta/profiles/'+id+'.json')));
  for(const force of forces) assert.ok(app.run("BUILTIN.filter(k=>k!=='mashup').flatMap(getCands)").some(c=>c.id===force.commanderId));
  for(const field of fields) for(const a of forces) for(const b of forces){
    if(a===b)continue;
    assert.equal(cpuPick([b],field,()=>1,()=>1),b);
    function play(){
      const rng=app.call('rngFrom',521);
      const army=startBattle([a,b],teams,field,rng);
      const result=combat.resolveBrawlCombat(...teams,[80,80],rng,{army});
      assert.ok(result.rounds>=1 && result.rounds<=90);
      const report=army.report();
      for(const [side,state] of report.states.entries()){
        assert.ok(verify(state));
        for(const company of state.companies){
          const fighter=result.sides[side].fighters.find(f=>f.id===company.id);
          assert.ok(Number.isFinite(fighter.hp) && fighter.hp>=0);
          assert.equal(company.alive,fighter.hp>0);
        }
      }
      return [result.winner,result.rounds,report];
    }
    assert.deepEqual(play(),play());
  }
});
