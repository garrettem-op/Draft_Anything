const test = require('node:test');
const assert = require('node:assert/strict');
const {loadApp} = require('./helpers/option-c-app-harness.cjs');
const app = loadApp();
function battle(pool, name, seed) {
  return app.run(`(() => {
    const a = ocTeam('brawl', {tk1: [${JSON.stringify(pool)}, ${JSON.stringify(name)}]}, 'nba');
    const b = ocTeam('brawl', {}, 'muppets');
    return DA_BRAWL_COMBAT.resolveBrawlCombat(a,b,[80,80],rngFrom(${seed}),{trace:true}).events;
  })()`);
}
for (const [pool,name,kind] of [
  ['games','Bowser','area'], ['muppets','Crazy Harry','splash'],
  ['pokemon','Zubat','confused'], ['mcu','Juggernaut','trample'], ['dc','Gorilla Grodd','controlled']
]) {
  test(name+' produces '+kind+' through the live roster and resolver', () => {
    let seen;
    for(let seed=1;seed<=24&&!seen;seed++){
      const trace=battle(pool,name,seed);
      seen=trace.find(e=>e.type==='hit'&&e.targeting===kind);
      if((kind==='controlled'||kind==='confused')&&seen){
        assert.equal(seen.friendlyFire,true);
        assert.notEqual(seen.attacker,seen.target);
        assert.equal(seen.controller,name);
      }
    }
    assert.ok(seen);
  });
}
test('Pomfrey restores actual health in an active slot',()=>{
  assert.ok(battle('harrypotter','Madam Poppy Pomfrey',1).some(e=>e.type==='heal'&&e.by==='Madam Poppy Pomfrey'&&e.amount>0));
});
