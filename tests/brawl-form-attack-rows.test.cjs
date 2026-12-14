// A form with its own reviewed attack row ('pool:Base|Form') must fight with it; the base kit never leaks in.
const test=require('node:test');
const assert=require('node:assert/strict');
const api=require('../data/brawl-attack-profiles.js');
const form=(pool,base,n)=>({id:pool+':'+base,pool,n,variantBase:base,a:Array(12).fill(70)});
test('Horseman Death fights with its own Death Charge row',()=>{
  const p=api.brawlAbilityOf(form('mcu','Gambit','Horseman Death'));
  assert.equal(p.move,'Death Charge');assert.equal(p.tier,3);assert.equal(p.pierce,0.26);
});
test('every reviewed form row is reachable',()=>{
  for(const key of Object.keys(api.CORE).filter(k=>k.includes('|'))){
    const [id,n]=key.split('|'),[pool,...b]=id.split(':');
    const p=api.brawlAbilityOf(form(pool,b.join(':'),n));
    assert.ok(p&&p.move===api.CORE[key].move,key);
  }
});
test('a form without a row gets no attack and does not inherit the base move',()=>{
  assert.equal(api.brawlAbilityOf(form('mcu','Gambit','Some Unreviewed Form')),null);
});
