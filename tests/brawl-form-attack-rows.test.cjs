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

test('the seven roster additions draft in Mashup and use distinct move effects after a surge',()=>{
  const {loadApp}=require('./helpers/option-c-app-harness.cjs');
  const plan=[
    ['mcu','Blade','piercing',[['Switchblade','disrupt'],['Varnae-Possessed Blade','channelled'],['Blade Knight','piercing']]],
    ['actionmovies','Connor MacLeod','piercing',[['Dark Quickening','impact'],['Winner of the Prize','focused'],['Sorcerer’s Quickening','disrupt']]],
    ['mcu','Vulcan','disrupt',[['Kid Vulcan','focused']]],
    ['mcu','Surtur','area',[['Eternal Flame Surtur','area']]],
    ['dc','Kilowog','splash',[['Dark Lantern','impact']]],
    ['mcu','Gladiator (Marvel)','backline',[['Captain Universe Gladiator','trample']]],
    ['mcu','Wonder Man','impact',[['Pure Ionic Wonder Man','focused'],['Zombie Wonder Man','trample']]]
  ];
  const app=loadApp();
  app.sandbox.plan=plan;
  const results=JSON.parse(app.run(`JSON.stringify(plan.map(([pool,name,,forms])=>{
    const c=ocCand(pool,name);
    const move=c=>DA_BRAWL_COMBAT.moveEffect(c,DA_BRAWL_ABILITY_API.brawlAbilityOf(c));
    const odds=variantOdds(c);
    return {
      draftable:getCands('mashup').some(row=>row.id===c.id),
      guide:!!DA_CHARACTER_GUIDES[pool][name],
      effect:move(c),
      totalOdds:odds.reduce((sum,row)=>sum+row.percent,0),
      forms:forms.map(([name])=>{
        const form=odds.find(row=>row.form.name===name)?.form;
        return form ? move(campaignProjectForm(c,form)) : null;
      })
    };
  }))`));
  for(const [i,[,name,effect,forms]] of plan.entries()){
    const result=results[i];
    assert.equal(result.draftable,true,name);
    assert.equal(result.guide,true,name);
    assert.equal(result.effect,effect,name);
    assert.ok(Math.abs(result.totalOdds-100)<1e-8,name);
    assert.deepEqual(result.forms,forms.map(([,effect])=>effect),name);
  }
});
