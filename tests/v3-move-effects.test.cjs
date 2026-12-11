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
test('Grodd attacks psychically on control attempts and between cooldowns',()=>{
  const events=battle('dc','Gorilla Grodd',4);
  const casts=events.filter(e=>e.type==='control'&&e.by==='Gorilla Grodd');
  assert.ok(casts.length>=2);
  for(const [i,cast] of casts.entries()){
    if(i)assert.ok(cast.round-casts[i-1].round>=2);
    assert.ok(events.some(e=>e.round===cast.round&&e.attacker===cast.attacker&&e.move==='Psychic attack'));
  }
  assert.ok(events.some(e=>e.type==='hit'&&e.domain==='psychic'&&e.move==='Psychic attack'&&e.absorbed>0&&!casts.some(c=>c.round===e.round)));
});
test('a lone opponent takes psychic damage and is never selected for control',()=>{
  const events=app.run(`(()=>{
    const a=ocTeam('brawl',{tk1:['dc','Gorilla Grodd']});
    const b=ocTeam('brawl',{tk1:['dc','Superman']});
    return DA_BRAWL_COMBAT.resolveBrawlCombat(a,b,[80,80],rngFrom(4),{trace:true}).events;
  })()`);
  assert.ok(!events.some(e=>e.type==='control'));
  assert.ok(events.some(e=>e.move==='Psychic attack'&&e.domain==='psychic'&&e.absorbed>0));
});
test('Druig uses his researched control move and keeps a damaging base attack',()=>{
  const events=battle('mcu','Druig',4);
  const cast=events.find(e=>e.by==='Druig'&&e.type==='control');
  assert.ok(cast);
  assert.ok(events.some(e=>e.attacker===cast.attacker&&e.move==='Psychic attack'&&e.absorbed>0));
});
test('Hyper Knuckles triggers area impacts on his selected form',()=>{
  const events=app.run(`(()=>{
    const a=ocTeam('brawl',{tk1:['games','Knuckles','Hyper Knuckles']},'nba');
    const b=ocTeam('brawl',{},'muppets');
    return DA_BRAWL_COMBAT.resolveBrawlCombat(a,b,[80,80],rngFrom(7),{trace:true}).events;
  })()`);
  assert.ok(events.some(e=>e.targeting==='area'&&e.move==='Wall-Glitch Earthquake Shockwave'));
});
