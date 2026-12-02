import {deploy, resolveCompanyEvent, validateRatings} from './core.mjs';

export const forceIds = ['spartans-300-film', 'imperial-stormtroopers', 'rebel-troopers', 'zergling-brood', 'dora-milaje'];
export const fields = [
  {name:'Thermopylae', frontage:8, range:0.15},
  {name:'Endor forest moon', frontage:16, range:0.45},
  {name:'Hoth', frontage:30, range:0.85},
  {name:'Wakanda', frontage:24, range:0.55},
  {name:'Aiur', frontage:36, range:0.35}
];

export function validateForce(force) {
  validateRatings(force.ratings);
  if (!forceIds.includes(force.id) || !Number.isSafeInteger(force.deployment.units) || force.deployment.units < 1 ||
      !force.continuity || !force.sources?.every(s => s.supports && new URL(s.url).protocol === 'https:') ||
      !force.sources?.length || ![force.equipment.penetration, force.equipment.resistance].every(n => Number.isInteger(n) && n >= 0 && n <= 3))
    throw new Error('Invalid army profile: ' + force.id);
  return force;
}

// Model opportunity per exchange. Formation frontage caps engagement only once.
export function opportunity(force, field) {
  const r = force.ratings;
  return (r.meleeOffense * (1-field.range) + r.rangedOffense * field.range) *
    (0.65 + r.mobility / 250) * Math.sqrt(Math.min(force.deployment.units / 5, field.frontage));
}
export function cpuPick(available, field, ownSupport, enemySupport) {
  const utility = (force, support) => opportunity(force, field) * support(force);
  const value = force => utility(force, ownSupport) - Math.max(0,...available.filter(f=>f!==force).map(f=>utility(f,enemySupport)));
  return [...available].sort((a,b)=>value(b)-value(a))[0];
}
export function startBattle(forces, teams, field, rng) {
  const rows = teams.map(t=>t.rows.filter(r=>!r.pos.coach && !r.pos.bench));
  let states = forces.map((f,i)=>deploy(f.deployment.units,rows[i].map(r=>r.cand.id)));
  const command = teams.map((team,i)=>{
    const leader = team.rows.find(r=>r.pos.coach);
    const affinity = leader.cand.id === forces[i].commanderId;
    return {name:leader.cand.n,fit:leader.fit,affinity};
  });
  function strike(attacker,target,damage,domain,finisher) {
    const side=attacker.side, other=1-side, force=forces[side], enemy=forces[other];
    const company=states[side].companies.find(c=>c.id===attacker.id);
    const defending=states[other].companies.find(c=>c.id===target.id);
    if(!company?.alive || !defending?.alive) throw new Error('Inactive army target');
    const ranged=rng()<field.range, r=force.ratings;
    const proficiency=ranged?r.rangedOffense:r.meleeOffense;
    const defense=ranged?enemy.ratings.rangedDefense:enemy.ratings.meleeDefense;
    const active=Math.min(company.units,field.frontage);
    const support=0.75+(command[side].fit+attacker.fit)/400+(command[side].affinity?0.08:0);
    const hits=active*(proficiency/100)*(1-defense/160)*support*(0.6+r.moraleResilience/250);
    const compatible=force.equipment.penetration>=enemy.equipment.resistance;
    const unitLoss=compatible ? Math.floor(hits+rng()) : 0;
    const area=['elemental','cosmic','reality'].includes(domain);
    const screen=!finisher && domain==='physical' && defending.units>0;
    const diverted=screen?Math.min(damage-1,defending.units*4,Math.floor(damage*0.20)):0;
    const losses=unitLoss+Math.floor((area?damage:diverted)/4);
    states[other]=resolveCompanyEvent(states[other],target.id,losses);
    // Companies reach an exposed hero only after the defending company's line falls.
    const exposed=defending.units===0 && !(target.shieldHp>0 || target.wardHp>0);
    const canHurt=force.equipment.penetration>=Math.max(1,target.guardTier) && !target.apexRank && !target.intrinsicRank;
    return damage-diverted+(exposed && canHurt ? Math.floor(hits):0);
  }
  function defeat(side,id) { states[side]=resolveCompanyEvent(states[side],id,0,true); }
  return {strike,defeat,report:()=>({states,command,field:field.name})};
}
