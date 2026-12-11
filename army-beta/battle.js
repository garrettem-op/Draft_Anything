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

// How each army fights (owner direction, 2026-12-11). A doctrine is a fighting style, not a rating: it
// changes how the army's troops trade with the enemy's troops and how well they cover their heroes.
// The numbers are game design values chosen to keep every style a modest edge; they are not research claims.
//   ward     share of troop losses a holding line turns aside (the line holds while it still fills the frontage)
//   riposte  troops the attackers lose per hit the defenders absorb in a melee exchange
//   screen   share of a physical blow on a hero that the troops take instead (20% without a doctrine)
//   flank    chance a strike comes from the flank: it hits harder and ignores the enemy's formation and ward
//   evade    share of troop losses avoided by staying dispersed
//   aim      multiplier on ranged fire
//   volley   multiplier on ranged fire and its price in a melee exchange
//   surround extra frontage the army can bring to bear, and its edge while it outnumbers the company it attacks
//   charge   multiplier on each company's first contact
//   walkers  armoured support that joins on open ground only (never in close quarters)
const DOCTRINES = Object.freeze({
  phalanx:   {id:'phalanx',   name:'Phalanx',          ward:0.30, riposte:0.22, screen:0.25, summary:'Holds a shield line: wards off enemy troops and cuts down those who strike it.'},
  bodyguard: {id:'bodyguard', name:'Bodyguards',       ward:0.12, riposte:0.14, screen:0.38, summary:'Each fighter shields one hero and punishes whoever gets close.'},
  guerrilla: {id:'guerrilla', name:'Flankers',         flank:0.40, flankGain:1.6, flankMiss:0.8, evade:0.12, summary:'Unpredictable: strikes from the flanks and never stands still.'},
  armour:    {id:'armour',    name:'Walker support',   aim:0.82, walkers:true, summary:'Poor aim, but armoured walkers join the line on open ground.'},
  swarm:     {id:'swarm',     name:'Swarm',            surround:1.5, summary:'Floods the field and overwhelms a smaller company.'},
  charge:    {id:'charge',    name:'Shock charge',     charge:1.8, after:0.95, summary:'Each company hits hardest on first contact.'},
  gunline:   {id:'gunline',   name:'Firing line',      volley:1.18, melee:0.85, summary:'Disciplined ranged volleys; weaker when the fight closes in.'},
});
const ARMY_DOCTRINE = Object.freeze({
  'spartans-300-film':'phalanx', 'achaeans':'phalanx', 'last-alliance':'phalanx', 'host-of-valinor':'phalanx',
  'dora-milaje':'bodyguard', 'crazy-88':'bodyguard',
  'rebel-troopers':'guerrilla', 'moria-orcs':'guerrilla',
  'imperial-stormtroopers':'armour', 'first-order':'armour', 'trade-federation-b1':'armour',
  'zergling-brood':'swarm', 'putty-patrol':'swarm', 'angband-host':'swarm', 'morgul-host':'swarm', 'ultron-sentries':'swarm',
  'rohirrim':'charge', 'pandoran-riders':'charge', 'protoss-zealots':'charge', 'xerxes-infantry':'charge',
  'raynors-raiders':'gunline', 'chitauri':'gunline', 'gungan-grand-army':'gunline',
});
// Armoured support by army: what joins on open ground. First Order troopers are trained shots; the rest are not.
const WALKERS = Object.freeze({
  'imperial-stormtroopers':{heavy:'AT-AT walker', light:'AT-ST walker'},
  'first-order':{heavy:'AT-M6 walker', light:'AT-ST walker', aim:1},
  'trade-federation-b1':{heavy:'AAT battle tank', light:'AAT battle tank'},
});
const doctrineOf = id => DOCTRINES[ARMY_DOCTRINE[id]] || null;
// Close-quarters ground (a narrow pass) has no room for walkers; very open ground brings the heavy ones.
function walkerFor(force, field) {
  const d=doctrineOf(force.id), kit=WALKERS[force.id];
  if(!d?.walkers || !kit || field.frontage<12) return null;
  const heavy=field.range>=0.8;
  return {name:heavy?kit.heavy:kit.light, heavy, every:2, kills:heavy?2:1};
}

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
  const doctrine=forces.map(f=>doctrineOf(f.id));
  const walker=forces.map(f=>walkerFor(f,field));
  const walkerShots=[0,0], owed=[0,0], charged=[new Set(),new Set()];
  // What the last strike looked like, for the battle viewer. It changes nothing.
  let lastTactic=null;
  function lose(side,id,units){
    if(units<=0)return 0;
    const c=current(id,side);
    if(!c?.alive)return 0;
    const actual=Math.min(c.units,units);
    if(id===troopIds[side])states[side]=loseIndependent(states[side],actual);
    else states[side]=resolveCompanyEvent(states[side],id,actual);
    return actual;
  }
  function strike(attacker,target,damage,domain,finisher) {
    const side=attacker.side, other=1-side, force=forces[side], enemy=forces[other];
    const company=current(attacker.id,side);
    const defending=current(target.id,other);
    if(!company?.alive || !defending?.alive) throw new Error('Inactive army target');
    const mine=doctrine[side], theirs=doctrine[other];
    const tactic={side,doctrine:mine?.id||null};
    const ranged=rng()<field.range, r=force.ratings;
    const proficiency=ranged?r.rangedOffense:r.meleeOffense;
    const defense=ranged?enemy.ratings.rangedDefense:enemy.ratings.meleeDefense;
    const reach=mine?.surround?Math.ceil(field.frontage*mine.surround):field.frontage;
    const active=Math.min(company.units,reach);
    const support=isTroops(attacker)?0.75:0.75+(command[side].fit+attacker.fit)/400+(command[side].affinity?0.08:0);
    const mobileContact=0.75+r.mobility/400;
    let hits=active*mobileContact*(proficiency/100)*(1-defense/160)*support*(0.6+r.moraleResilience/250);
    // The attackers' style.
    let flanking=false;
    if(mine?.flank){flanking=rng()<mine.flank;hits*=flanking?mine.flankGain:mine.flankMiss;if(flanking)tactic.flank=true;}
    if(mine?.aim&&ranged)hits*=WALKERS[force.id]?.aim??mine.aim;
    if(mine?.volley){hits*=ranged?mine.volley:mine.melee;if(ranged)tactic.volley=true;}
    if(mine?.surround&&company.units>defending.units&&defending.units>0)tactic.surround=true;
    if(mine?.charge){
      const first=!charged[side].has(attacker.id);
      charged[side].add(attacker.id);
      hits*=first?mine.charge:mine.after;
      if(first)tactic.charge=true;
    }
    const formation=!flanking && enemy.abilities?.some(a=>a.id==='shield_formation') &&
      defending.units>=field.frontage && force.equipment.penetration===1;
    const resistance=formation?enemy.equipment.resistance:enemy.equipment.bodyResistance;
    const compatible=force.equipment.penetration>=resistance;
    let unitLoss=compatible ? Math.floor(hits+rng()) : 0;
    // The defenders' style: a holding line wards off part of the blow, a dispersed force slips part of it.
    const lineHolds=defending.units>=Math.min(field.frontage,8);
    if(unitLoss&&theirs?.ward&&lineHolds&&!flanking&&!isTroops(target)){
      const warded=Math.floor(unitLoss*theirs.ward);
      if(warded){unitLoss-=warded;tactic.warded=warded;}
    }
    if(unitLoss&&theirs?.evade)unitLoss-=Math.floor(unitLoss*theirs.evade);
    // Armoured support fires on every second exchange while a quarter of the army still stands.
    const support2=walker[side];
    if(support2&&states[side].initial-states[side].casualties>=states[side].initial/4&&++walkerShots[side]%support2.every===0){
      unitLoss+=support2.kills;tactic.walker=support2.name;tactic.heavy=support2.heavy;
    }
    // Only explicitly registered area moves reach the company as well as its hero.
    const area=domain!=='physical' && ['Fire breath','Multiversal creation surge'].includes(attacker.ability?.move);
    const screen=!finisher && !attacker.powerStrike && domain==='physical' && defending.units>0;
    const diverted=screen?4*Math.min(defending.units,Math.floor(damage*(theirs?.screen||0.20)/4)):0;
    // A line that absorbs a melee blow cuts down some of those who struck it.
    let riposte=0;
    if(!ranged&&!flanking&&!isTroops(attacker)&&theirs?.riposte&&defending.units>0){
      // Part-kills carry over, so a narrow front still takes its toll over a few exchanges.
      owed[other]+=hits*theirs.riposte*enemy.ratings.meleeOffense/100;
      riposte=Math.floor(owed[other]);owed[other]-=riposte;
    }
    lastTactic=tactic;
    if(isTroops(target)){
      // Each casualty removes four HP. A soldier-only force has no separate hero health.
      const heroLoss=isTroops(attacker)?0:Math.max(1,Math.floor(damage/4));
      const actual=Math.min(defending.units,unitLoss+heroLoss);
      states[other]=loseIndependent(states[other],actual);
      return actual*4;
    }
    // The Commander's guard: while any of the troops drawn up around him still stand, every blow
    // aimed at him falls on them. He can be hurt only once the last of them is down.
    if(defending.role==='commander'&&defending.units>0){
      // A small elite force guards as well as a large levy: each guard soaks more when the army is few.
      const soak=Math.max(2,Math.min(14,480/states[other].initial));
      const fallen=Math.min(defending.units,Math.max(1,Math.floor((unitLoss*4+(isTroops(attacker)?0:damage))/soak)));
      states[other]=resolveCompanyEvent(states[other],target.id,fallen);
      tactic.guard=fallen;
      if(riposte){const back=lose(side,attacker.id,riposte);if(back)tactic.riposte=back;}
      return 0;
    }
    const losses=unitLoss+(isTroops(attacker)?0:Math.floor((area?damage:diverted)/4));
    states[other]=resolveCompanyEvent(states[other],target.id,losses);
    if(riposte){const back=lose(side,attacker.id,riposte);if(back)tactic.riposte=back;}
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
  return {strike,defeat,isTroops,tactic:()=>lastTactic,
    report:()=>({states,command,field:field.name,doctrines:doctrine.map(d=>d?.id||null),walkers:walker.map(w=>w?.name||null)})};
}

root.DA_ARMY_BATTLE={forceIds,fields,validateForce,opportunity,cpuPick,startBattle,doctrineOf,walkerFor,DOCTRINES};
})(globalThis);
