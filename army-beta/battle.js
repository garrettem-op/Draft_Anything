(function(root){
const {deploy,resolveCompanyEvent,loseIndependent,validateRatings}=root.DA_ARMY_CORE;

const forceIds = ['spartans-300-film', 'imperial-stormtroopers', 'rebel-troopers', 'zergling-brood', 'dora-milaje', 'gungan-grand-army', 'trade-federation-b1', 'achaeans', 'last-alliance', 'pandoran-riders', 'crazy-88', 'rohirrim', 'morgul-host', 'moria-orcs', 'first-order', 'xerxes-infantry', 'chitauri', 'ultron-sentries', 'protoss-zealots', 'raynors-raiders', 'putty-patrol', 'angband-host', 'host-of-valinor'];
const fields = [
  {name:'Thermopylae', frontage:8, range:0.15},
  {name:'Endor forest moon', frontage:16, range:0.45},
  {name:'Hoth', frontage:30, range:0.85},
  {name:'Wakanda', frontage:24, range:0.55},
  {name:'Aiur', frontage:36, range:0.35}
];

function validateForce(force) {
  validateRatings(force.ratings);
  if (!forceIds.includes(force.id) || !Number.isSafeInteger(force.deployment.units) || force.deployment.units < 1 ||
      !force.continuity || !force.sources?.every(s => s.supports && new URL(s.url).protocol === 'https:') ||
      !force.sources?.length || ![force.equipment.penetration, force.equipment.resistance].every(n => Number.isInteger(n) && n >= 0 && n <= 3))
    throw new Error('Invalid army profile: ' + force.id);
  const evidence = new Set(force.sources.map(source=>source.id));
  for (const key of Object.keys(force.ratings)) {
    if (!force.ratingRationale?.[key] || !force.ratingSources?.[key]?.length ||
        !force.ratingSources[key].every(id=>evidence.has(id))) throw new Error('Missing rating evidence: '+key);
  }
  if ((force.commanderId !== null && !force.commanderId) || typeof force.equipment.airTargets!=='boolean' ||
      !Number.isInteger(force.equipment.bodyResistance) || force.equipment.bodyResistance<0 ||
      force.equipment.bodyResistance>force.equipment.resistance) throw new Error('Invalid equipment or commander');
  return force;
}

// Model opportunity per exchange. Formation frontage caps engagement only once.
function opportunity(force, field) {
  const r = force.ratings;
  return (r.meleeOffense * (1-field.range) + r.rangedOffense * field.range) *
    (0.65 + r.mobility / 250) * Math.sqrt(Math.min(force.deployment.units / 5, field.frontage));
}
function cpuPick(available, field, ownSupport, enemySupport) {
  const utility = (force, support) => opportunity(force, field) * support(force);
  const value = force => utility(force, ownSupport) - Math.max(0,...available.filter(f=>f!==force).map(f=>utility(f,enemySupport)));
  return [...available].sort((a,b)=>value(b)-value(a))[0];
}
function startBattle(forces, teams, field, rng) {
  const rows = teams.map(t=>t.rows.filter(r=>r.cand&&!r.pos.coach && !r.pos.bench));
  const reserves=teams.map(t=>[t.rows.find(r=>r.pos.bench),t.rows.find(r=>r.pos.coach)]);
  let states = forces.map((f,i)=>deploy(f.deployment.units,rows[i].map(r=>r.cand.id),...reserves[i].map(r=>r?.cand?.id)));
  const troopIds=forces.map((f,i)=>'army-resistance:'+i+':'+f.id);
  const troopRow=side=>{
    const r=forces[side].ratings;
    const attrs=[r.mobility,r.mobility,Math.max(r.meleeOffense,r.rangedOffense),50,20,r.moraleResilience,50,Math.max(r.meleeOffense,r.rangedOffense),r.meleeDefense,50,r.moraleResilience,50];
    return {cand:{id:troopIds[side],n:forces[side].name+' survivors',pool:'army',a:attrs},pos:{id:'d2'},fit:Math.max(r.meleeOffense,r.rangedOffense)};
  };
  function isTroops(f){return f.id===troopIds[f.side];}
  function current(id,side){
    if(id===troopIds[side])return {alive:states[side].phase==='independent',units:states[side].independent};
    return states[side].companies.find(c=>c.id===id);
  }
  const command = teams.map((team,i)=>{
    const leader = team.rows.find(r=>r.pos.coach&&r.cand);
    const affinity = leader?.cand.id === forces[i].commanderId;
    return {name:leader?.cand.n||"No commander",fit:leader?.fit||0,style:team.syn?.style?.label || null,affinity};
  });
  const heroTags = teams.map(team=>new Map(team.rows.filter(row=>row.cand).map(row=>[row.cand.id,
    globalThis.characterAbilityTags?.(row.cand) || []])));
  function strike(attacker,target,damage,domain,finisher) {
    const side=attacker.side, other=1-side, force=forces[side], enemy=forces[other];
    const company=current(attacker.id,side);
    const defending=current(target.id,other);
    if(!company?.alive || !defending?.alive) throw new Error('Inactive army target');
    const ranged=rng()<field.range, r=force.ratings;
    const proficiency=ranged?r.rangedOffense:r.meleeOffense;
    const defense=ranged?enemy.ratings.rangedDefense:enemy.ratings.meleeDefense;
    const active=Math.min(company.units,field.frontage);
    const support=isTroops(attacker)?0.75:0.75+(command[side].fit+attacker.fit)/400+(command[side].affinity?0.08:0);
    const mobileContact=0.75+r.mobility/400;
    const hits=active*mobileContact*(proficiency/100)*(1-defense/160)*support*(0.6+r.moraleResilience/250);
    const formation=enemy.abilities?.some(a=>a.id==='shield_formation') &&
      defending.units>=field.frontage && force.equipment.penetration===1;
    const resistance=formation?enemy.equipment.resistance:enemy.equipment.bodyResistance;
    const compatible=force.equipment.penetration>=resistance;
    const unitLoss=compatible ? Math.floor(hits+rng()) : 0;
    // Only explicitly registered area moves reach the company as well as its hero.
    const area=domain!=='physical' && ['Fire breath','Multiversal creation surge'].includes(attacker.ability?.move);
    const screen=!finisher && !attacker.powerStrike && domain==='physical' && defending.units>0;
    const diverted=screen?4*Math.min(defending.units,Math.floor(damage*0.20/4)):0;
    if(isTroops(target)){
      // Each casualty removes four HP. A soldier-only force has no separate hero health.
      const heroLoss=isTroops(attacker)?0:Math.max(1,Math.floor(damage/4));
      const actual=Math.min(defending.units,unitLoss+heroLoss);
      states[other]=loseIndependent(states[other],actual);
      return actual*4;
    }
    const losses=unitLoss+(isTroops(attacker)?0:Math.floor((area?damage:diverted)/4));
    states[other]=resolveCompanyEvent(states[other],target.id,losses);
    // Companies reach an exposed hero only after the defending company's line falls.
    const exposed=defending.units===0 && !(target.shieldHp>0 || target.wardHp>0);
    const canHurt=force.equipment.penetration>=Math.max(1,target.guardTier) && !target.apexRank && !target.intrinsicRank;
    const tags=heroTags[other].get(target.id)||[];
    const airborne=ranged && tags.some(tag=>['natural-flight','powered-flight','self-flight'].includes(tag));
    const engagement=airborne?r.antiAir/100:target.armorHp>0?r.antiArmor/100:1;
    const canReach=!airborne || force.equipment.airTargets;
    return (isTroops(attacker)?0:damage-diverted)+(exposed && canHurt && canReach ? Math.floor(hits*engagement):0);
  }
  function defeat(side,id) {
    if(id===troopIds[side])return null;
    const before=states[side];
    states[side]=resolveCompanyEvent(before,id,0,true);
    const after=states[side];
    const transfer=after.transfers[after.transfers.length-1];
    const entered=after.companies.find(c=>c.active&&!before.companies.find(b=>b.id===c.id).active);
    if(entered){
      // The Reinforcement fights from the fallen hero's own slot; the Commander makes his stand in the centre.
      const stepsIn=entered.role==='reinforcement';
      const row=reserves[side][stepsIn?0:1];
      const fallen=rows[side].find(r=>r.cand.id===id);
      const pos=stepsIn&&fallen?{...fallen.pos}:{id:'d2'};
      const fit=typeof globalThis.fitIn==='function'?globalThis.fitIn('brawl',row.cand,stepsIn&&fallen?pos:{...rows[side][0].pos}):row.fit;
      return {row:{...row,pos,fit},role:entered.role,firstStrike:stepsIn,transfer};
    }
    if(after.phase==='independent'&&before.phase!=='independent')return {row:troopRow(side),hp:after.independent*4,troops:true,transfer};
    return {transfer};
  }
  return {strike,defeat,isTroops,report:()=>({states,command,field:field.name})};
}

root.DA_ARMY_BATTLE={forceIds,fields,validateForce,opportunity,cpuPick,startBattle};
})(globalThis);
