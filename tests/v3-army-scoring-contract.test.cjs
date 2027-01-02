// The four tests army-beta/SCORING.md requires by name, run against the live army layer.
const test=require('node:test');
const assert=require('node:assert/strict');
const {loadApp}=require('./helpers/option-c-app-harness.cjs');
const app=loadApp();
const profile=id=>structuredClone(require('../army-beta/profiles/'+id+'.json'));
// Troops the first force's company kills in `n` exchanges of one hero strike each. The hero's blow is a
// power (no troops step in front of it) of 1 damage, so every casualty counted is the company's own work.
function casualties(attackers,defenders,{n=6,field=0}={}){
  return app.run(`((forces,n,field)=>{
    const teams=randomRosters('brawl',getCands('mcu'),2,rngFrom(931)).map(r=>teamScore('brawl',r));
    const army=DA_ARMY_BATTLE.startBattle(forces,teams,DA_ARMY_BATTLE.fields[field],()=>0.6);
    const fighter=i=>({id:teams[i].rows[0].cand.id,side:i,fit:99,guardTier:1});
    for(let i=0;i<n;i++)army.strike(fighter(0),fighter(1),1,'psychic',false);
    return army.report().states[1].casualties;
  })`)(JSON.parse(JSON.stringify([attackers,defenders])),n,field);
}
const set=(force,patch)=>{Object.assign(force.ratings,patch.ratings||{});Object.assign(force.equipment,patch.equipment||{});return force;};

test('high proficiency with an incompatible weapon cannot damage the target',()=>{
  const elite=set(profile('spartans-300-film'),{ratings:{meleeOffense:100,rangedOffense:100},equipment:{penetration:1}});
  const armoured=set(profile('imperial-stormtroopers'),{equipment:{resistance:2,bodyResistance:2}});
  assert.equal(casualties(elite,armoured),0);
  // The same troops with a weapon that does pierce it do damage: the rating was never the obstacle.
  assert.ok(casualties(set(elite,{equipment:{penetration:2}}),armoured)>0);
});
test('high defensive proficiency with an incompatible shield cannot confer immunity',()=>{
  const attackers=profile('imperial-stormtroopers');
  const defenders=set(profile('crazy-88'),{ratings:{meleeDefense:100,rangedDefense:100},equipment:{resistance:0,bodyResistance:0}});
  assert.ok(casualties(attackers,defenders)>0);
});
test('lower proficiency with a superior weapon can penetrate',()=>{
  const armoured=set(profile('imperial-stormtroopers'),{equipment:{resistance:2,bodyResistance:2}});
  const poor=set(profile('trade-federation-b1'),{ratings:{meleeOffense:25,rangedOffense:25},equipment:{penetration:3}});
  const fine=set(profile('spartans-300-film'),{ratings:{meleeOffense:100},equipment:{penetration:1}});
  assert.ok(casualties(poor,armoured,{n:12})>0);
  assert.equal(casualties(fine,armoured,{n:12}),0);
});
test('a conditional formation is not counted twice',()=>{
  // The Spartans' shield wall appears twice in the data: as the shield_formation ability on the profile and
  // as the Phalanx doctrine. Only the doctrine's ward reduces losses; the ability adds nothing on top of it.
  const attackers=profile('xerxes-infantry');
  const wall=profile('spartans-300-film');
  assert.ok(wall.abilities.some(a=>a.id==='shield_formation'));
  const bare=profile('spartans-300-film');bare.abilities=[];
  const withWall=casualties(attackers,wall),withoutAbility=casualties(attackers,bare);
  assert.equal(withWall,withoutAbility);
  // And the ward itself is applied: the same men without the Phalanx doctrine lose more. (Achaeans and
  // Rohirrim, because one soldier counts the same in both armies: WORTH in army-beta/battle.js.)
  const loose=profile('achaeans');loose.id='rohirrim';
  assert.ok(casualties(attackers,loose)>casualties(attackers,profile('achaeans')));
});
test('no rating can confer penetration: troop losses from a company volley are zero whenever penetration is below resistance, for every force pair',()=>{
  const bad=app.run(`(()=>{
    const teams=randomRosters('brawl',getCands('mcu'),2,rngFrom(931)).map(r=>teamScore('brawl',r));
    const out=[];
    for(const a of armyCatalog)for(const b of armyCatalog){
      if(a===b||a.equipment.penetration>=b.equipment.bodyResistance)continue;
      const army=DA_ARMY_BATTLE.startBattle([a,b],teams,DA_ARMY_BATTLE.fields[2],()=>0.6);
      const fighter=i=>({id:teams[i].rows[0].cand.id,side:i,fit:99,guardTier:1});
      const before=army.report().states[1].casualties;
      army.strike(fighter(0),fighter(1),1,'psychic',false);
      // Support pieces (walkers, tanks, beasts) are separate weapons and may still score.
      const support=DA_ARMY_BATTLE.supportFor(a,DA_ARMY_BATTLE.fields[2]);
      const lost=army.report().states[1].casualties-before;
      if(lost>(support?.kills||0))out.push([a.id,b.id,lost]);
    }
    return out;})()`);
  assert.deepEqual(JSON.parse(JSON.stringify(bad)),[]);
});
