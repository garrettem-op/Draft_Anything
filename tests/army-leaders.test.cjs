// Every character who led or belongs with an army is rewarded for it as Commander (owner report, 2026-12-30:
// Éomer in command of the Riders of Rohan earned nothing).
const test=require('node:test');
const assert=require('node:assert/strict');
const {loadApp}=require('./helpers/option-c-app-harness.cjs');
const COMMAND=require('../army-beta/command.js');
const app=loadApp();
const relation=(army,id)=>app.run(`(()=>{const c=BUILTIN.filter(k=>k!=='mashup').flatMap(getCands).find(x=>x.id===${JSON.stringify(id)});return DA_ARMY_COMMAND.relation(armyCatalog.find(f=>f.id===${JSON.stringify(army)}),c).kind;})()`);

test('leaders and allies are real roster characters, each with a basis, listed once and never also a rival',()=>{
  const ids=new Set(JSON.parse(app.run(`JSON.stringify(BUILTIN.filter(k=>k!=='mashup').flatMap(getCands).map(c=>c.id))`)));
  const commanders=JSON.parse(app.run(`JSON.stringify(Object.fromEntries(armyCatalog.map(f=>[f.id,f.commanderId])))`));
  for(const army of new Set([...Object.keys(COMMAND.LEADERS),...Object.keys(COMMAND.ALLIES)])){
    assert.ok(army in commanders,army);
    const listed=[...(COMMAND.LEADERS[army]||[]),...(COMMAND.ALLIES[army]||[])];
    for(const r of listed){assert.ok(ids.has(r.id),army+' '+r.id);assert.ok(r.basis.length>20);assert.notEqual(r.id,commanders[army]);}
    const all=[...listed,...(COMMAND.RIVALS[army]||[])].map(r=>r.id);
    assert.equal(new Set(all).size,all.length,army+' lists someone twice');
  }
});
test('a leader, one of their own, a rival and a stranger each stand differently as Commander',()=>{
  assert.equal(relation('rohirrim','lotr:eomer'),'affinity');
  assert.equal(relation('rohirrim','lotr:theoden'),'affinity');
  assert.equal(relation('rohirrim','lotr:eowyn'),'kin');
  for(const id of ['helm-hammerhand','hera','frealaf-hildeson'])assert.equal(relation('rohirrim','lotr:'+id),'affinity',id);
  for(const id of ['olwyn','haleth','hama'])assert.equal(relation('rohirrim','lotr:'+id),'kin',id);
  for(const id of ['wulf','freca','general-targg','lord-thorne'])assert.equal(relation('rohirrim','lotr:'+id),'rival',id);
  assert.equal(relation('rohirrim','lotr:saruman'),'rival');
  assert.equal(relation('rohirrim','mcu:thor'),'neutral');
  assert.equal(relation('dora-milaje','mcu:black-panther'),'affinity');
  assert.equal(relation('dora-milaje','mcu:killmonger'),'rival');
  assert.equal(relation('host-of-valinor','lotr:morgoth-melkor'),'rival');
  const e=app.run('DA_ARMY_BATTLE.COMMAND_EDGE');
  assert.ok(e.affinity>e.kin&&e.kin>0&&e.rival<0);
});
test('the army screen shows the match before the army is tapped, and the fight applies it',()=>{
  const html=app.run(`(()=>{const c=id=>getCands('mashup').find(x=>x.id===id),r={d1:c('lotr:legolas'),cmd:c('lotr:eomer')};armyPreview='rohirrim';
    const h=armyChoices('army-select',null,[],'x',r.cmd,{roster:r,sport:'brawl',name:'T'});armyPreview=null;return h;})()`);
  const tile=html.split('<button type="button" class="v3-tile').find(x=>x.startsWith(' army-tile')&&x.includes('data-id="rohirrim"'));
  assert.match(tile,/data-relation="affinity"[\s\S]*Own commander[\s\S]*1 hero on their side/);
  assert.match(html,/Éomer is their own commander\. They fight harder under Éomer\. The Return of the King/);
  const cmd=JSON.parse(app.run(`(()=>{const pool=getCands('mashup'),out=[];
    for(const id of ['lotr:eomer','lotr:eowyn','mcu:thor']){const r=randomRosters('brawl',pool.filter(c=>c.pool!=='lotr'&&c.id!=='mcu:thor'),1,rngFrom('leaders'))[0];
      const A=teamScore('brawl',{...r,cmd:pool.find(c=>c.id===id)}),B=teamScore('brawl',r);A.armyId='rohirrim';B.armyId='zergling-brood';A.armyField=DA_ARMY_BATTLE.fields[0];
      const x=playGame('brawl',A,B,0,rngFrom('leaders:'+id),true).combat.army.command[0];out.push([x.affinity,x.kin,x.edge]);}
    return JSON.stringify(out);})()`));
  assert.deepEqual(cmd,[[true,false,0.15],[false,true,0.08],[false,false,0]]);
});
