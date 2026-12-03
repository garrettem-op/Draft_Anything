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
  for(const force of forces.filter(f=>f.commanderId !== null)) assert.ok(app.run("BUILTIN.filter(k=>k!=='mashup').flatMap(getCands)").some(c=>c.id===force.commanderId));
  let independentBattles=0;
  for(const field of fields) for(const a of forces) for(const b of forces){
    if(a===b)continue;
    assert.equal(cpuPick([b],field,()=>1,()=>1),b);
    function play(){
      const rng=app.call('rngFrom',521);
      const army=startBattle([a,b],teams,field,rng);
      const result=combat.resolveBrawlCombat(...teams,[80,80],rng,{army});
      assert.ok(result.rounds>=1 && result.rounds<=600);
      const report=army.report();
      for(const [side,state] of report.states.entries()){
        assert.ok(verify(state));
        for(const company of state.companies){
          const fighter=result.sides[side].fighters.find(f=>f.id===company.id);
          if(!fighter){assert.ok(company.alive&&!company.active);continue;}
          assert.ok(Number.isFinite(fighter.hp) && fighter.hp>=0);
          assert.equal(company.alive,fighter.hp>0);
        }
      }
      if(result.sides.some(s=>s.fighters.some(f=>f.id.startsWith("army-resistance:"))))independentBattles++;
      if(result.winner!==null){
        const loser=report.states[1-result.winner];
        assert.equal(loser.phase,'eliminated');
        assert.equal(loser.casualties,loser.initial);
        assert.equal(loser.companies.filter(c=>c.alive).length,0);
      }
      return [result.winner,result.rounds,report];
    }
    assert.deepEqual(play(),play());
  }
  assert.ok(independentBattles>0,"fixture must exercise independent resistance");
});

test('gear compatibility and finite shield coverage bound an elite force', async()=>{
  const {startBattle,fields}=await import('../army-beta/battle.mjs');
  const app=loadApp();
  const teams=app.run("randomRosters('brawl',getCands('mcu'),2,rngFrom(931)).map(r=>teamScore('brawl',r))");
  const sp=require('../army-beta/profiles/spartans-300-film.json');
  const imp=require('../army-beta/profiles/imperial-stormtroopers.json');
  function exchange(forces){
    const army=startBattle(forces,teams,fields[0],()=>0.6);
    const fighter=i=>({id:teams[i].rows[0].cand.id,side:i,fit:99,guardTier:1});
    const left=fighter(0),right=fighter(1);
    const damage=army.strike(left,right,80,'psychic',false);
    return {state:army.report().states[1],damage};
  }
  assert.equal(exchange([sp,imp]).state.casualties,0);
  assert.ok(exchange([imp,sp]).state.casualties>0);
  assert.equal(exchange([imp,sp]).damage,80);
});
