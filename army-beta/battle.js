(function(root){
const {deploy,resolveCompanyEvent,loseIndependent,validateRatings}=root.DA_ARMY_CORE;

const forceIds = ['spartans-300-film', 'imperial-stormtroopers', 'rebel-troopers', 'zergling-brood', 'dora-milaje', 'gungan-grand-army', 'trade-federation-b1', 'achaeans', 'last-alliance', 'pandoran-riders', 'crazy-88', 'rohirrim', 'morgul-host', 'moria-orcs', 'first-order', 'xerxes-infantry', 'chitauri', 'ultron-sentries', 'protoss-zealots', 'raynors-raiders', 'putty-patrol', 'angband-host', 'host-of-valinor'];
const fields = [
  {name:'Thermopylae', frontage:8, range:0.15, space:'close'},
  {name:'Endor forest moon', frontage:16, range:1, space:'medium'},
  {name:'Hoth', frontage:30, range:1, space:'open'},
  {name:'Wakanda', frontage:24, range:0.85, space:'open'},
  {name:'Aiur', frontage:36, range:0.35, space:'medium'},
  // Ten more grounds (owner request, 2026-12-12), from close quarters to wide open. `medium` is where the
  // fight happens: on land, under water or in the sky. `challenges` names the Campaign challenges (by rule)
  // that are always fought there. Frontage and range are game design values, not research claims.
  {name:'Starship corridor', frontage:4,  range:0.20, medium:'land',  space:'close',  challenges:['tech']},
  {name:'Haunted crypt',     frontage:6,  range:0.10, medium:'land',  space:'close',  challenges:['undead']},
  {name:'Dojo',              frontage:8,  range:0.05, medium:'land',  space:'close',  challenges:['martial-arts']},
  {name:'Throne room',       frontage:12, range:0.20, medium:'land',  space:'close',  challenges:['royalty']},
  {name:'Deep jungle',       frontage:14, range:0.15, medium:'land',  space:'medium', challenges:['animal']},
  {name:'Colosseum',         frontage:16, range:0.10, medium:'land',  space:'medium', challenges:['sword']},
  {name:'Atlantis',          frontage:20, range:0.30, medium:'water', space:'medium', challenges:['aquatic']},
  {name:'Dragon\u2019s volcano', frontage:24, range:0.45, medium:'land', space:'open', challenges:['dragon','fire','earth']},
  {name:'Open ocean',        frontage:40, range:0.55, medium:'water', space:'open',   challenges:['aquatic']},
  {name:'Open sky',          frontage:48, range:0.85, medium:'air',   space:'open',   challenges:['flight']}
];
const fieldsFor = rule => rule ? fields.filter(f=>f.challenges?.includes(rule)) : [];

// What each army wears to fight under water or in the sky (owner direction, 2026-12-12: armies must bring
// units who can fight there, e.g. scuba gear). Every army can fight on every ground, but how well depends on
// its kit. The kit shows on the soldiers in the battle viewer. Game design values, not research claims.
//   hit     multiplier on the army's blows
//   ranged  extra multiplier on ranged fire (bullets and arrows are weak under water)
//   evade   share of troop losses avoided by moving freely in their own element
// The same `hit` also scales how well the troops screen their heroes: swimmers in scuba gear cannot
// throw themselves in front of a blow the way natives can.
const KITS = Object.freeze({
  water: {
    native: {id:'native', name:'Native swimmers', hit:1.2,  ranged:1,    evade:0.15, summary:'At home under water: they swim faster and hit harder than anyone in gear.'},
    sealed: {id:'sealed', name:'Sealed suits',    hit:0.9,  ranged:0.80, summary:'Fight in sealed suits or machine bodies: steady, but their guns lose punch under water.'},
    scuba:  {id:'scuba',  name:'Scuba gear',      hit:0.7,  ranged:0.60, summary:'Fight in scuba gear: slower blows, and their ranged weapons barely work under water.'},
  },
  air: {
    native:  {id:'native',  name:'Born flyers',  hit:1.2,  ranged:1,    evade:0.15, summary:'They fly on their own or on mounts: at home in the open sky.'},
    jetpack: {id:'jetpack', name:'Jetpacks',     hit:0.88, ranged:0.95, summary:'Fly on jetpacks: quick, but less steady than real flyers.'},
    glider:  {id:'glider',  name:'Glider wings', hit:0.65, ranged:0.85, summary:'Fight on glider wings: they can stay up, but fight clumsily in the air.'},
  },
});
// Armies not listed wear scuba gear under water and glider wings in the sky.
const ARMY_KIT = Object.freeze({
  water: {'gungan-grand-army':'native',
          'trade-federation-b1':'sealed', 'ultron-sentries':'sealed', 'chitauri':'sealed', 'protoss-zealots':'sealed',
          'raynors-raiders':'sealed', 'putty-patrol':'sealed', 'zergling-brood':'sealed'},
  air:   {'pandoran-riders':'native', 'chitauri':'native', 'ultron-sentries':'native',
          'imperial-stormtroopers':'jetpack', 'first-order':'jetpack', 'rebel-troopers':'jetpack', 'trade-federation-b1':'jetpack',
          'raynors-raiders':'jetpack', 'protoss-zealots':'jetpack'},
});
// The kit an army fights in on this ground, or null on land.
function kitFor(force, field) {
  const medium=field?.medium;
  if(!KITS[medium])return null;
  const tier=ARMY_KIT[medium][force.id]||(medium==='water'?'scuba':'glider');
  return {...KITS[medium][tier],medium};
}
// Which support can work there: no walkers, tanks or beasts under water or in the sky.
const MEDIUM_SUPPORT = Object.freeze({water:['shield','burst'], air:['air']});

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
const DOCTRINES = Object.freeze({
  phalanx:   {id:'phalanx',   name:'Phalanx',          ward:0.30, riposte:0.22, screen:0.25, summary:'Holds a shield line: wards off enemy troops and cuts down those who strike it.'},
  bodyguard: {id:'bodyguard', name:'Bodyguards',       ward:0.12, riposte:0.14, screen:0.38, summary:'Each fighter shields one hero and punishes whoever gets close.'},
  guerrilla: {id:'guerrilla', name:'Flankers',         flank:0.40, flankGain:1.6, flankMiss:0.8, evade:0.12, summary:'Unpredictable: strikes from the flanks and never stands still.'},
  armour:    {id:'armour',    name:'Walker support',   aim:0.82, summary:'Poor aim, but armoured walkers join the line on open ground.'},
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
// Support that joins an army where its source has it. kind picks how it is drawn (walker, tank, air,
// beast, burst, shield); `heavy` is a bigger machine or beast; minFrontage / maxFrontage say what ground
// it needs (a narrow pass has no room for machines, a cave has none for a rampaging troll to miss).
// Every piece but a shield adds `kills` troop casualties to the army's blow every `every`th exchange
// while a quarter of the army still stands. Armies not listed here have none.
const SUPPORT = Object.freeze({
  'imperial-stormtroopers':[{kind:'walker',heavy:true,name:'AT-AT walker',minFrontage:12,minRange:0.8,every:2,kills:2,basis:'Hoth: AT-ATs lead the assault'},
                            {kind:'walker',name:'AT-ST walker',minFrontage:12,every:2,kills:1,basis:'Endor: AT-STs patrol the forest'}],
  'first-order':[{kind:'walker',heavy:true,name:'AT-M6 walker',minFrontage:12,minRange:0.8,every:2,kills:2,basis:'Crait: AT-M6 heavy walkers'},
                 {kind:'walker',name:'AT-ST walker',minFrontage:12,every:2,kills:1,basis:'Sequel-era AT-STs'}],
  'trade-federation-b1':[{kind:'tank',heavy:true,name:'AAT battle tank',minFrontage:12,every:2,kills:2,basis:'Naboo: AATs roll with the B1s'}],
  'chitauri':[{kind:'air',name:'Chitauri chariot',minFrontage:12,every:3,kills:1,basis:'New York: chariots strafe the streets'}],
  'gungan-grand-army':[{kind:'shield',name:'Shield generator',minFrontage:16,ward:0.25,basis:'Naboo: the great energy shield'}],
  'zergling-brood':[{kind:'burst',name:'Baneling',every:3,kills:3,basis:'Zerg: banelings burst among infantry'}],
  'protoss-zealots':[{kind:'walker',name:'Dragoon',minFrontage:12,every:3,kills:1,basis:'Protoss: dragoons back the zealots'}],
  'raynors-raiders':[{kind:'tank',heavy:true,name:'Siege tank',minFrontage:16,every:3,kills:2,basis:'Terran: siege tanks hold the line'}],
  'rebel-troopers':[{kind:'air',name:'Snowspeeder',minFrontage:24,every:3,kills:1,basis:'Hoth: snowspeeders harass the walkers'}],
  'host-of-valinor':[{kind:'air',heavy:true,name:'Great Eagles',minFrontage:24,every:3,kills:2,basis:'War of Wrath: the eagles of Manwe fly with the host'}],
  'angband-host':[{kind:'beast',name:'Wolf pack',minFrontage:12,every:3,kills:1,basis:'Silmarillion: wolves of Angband run with the orcs'}],
  'morgul-host':[{kind:'beast',heavy:true,name:'Mordor trolls',minFrontage:6,every:4,kills:2,basis:'Siege of Gondor: trolls with the host'}],
  'moria-orcs':[{kind:'beast',heavy:true,name:'Cave troll',maxFrontage:16,every:3,kills:2,basis:'Moria: the cave troll in the tomb chamber'}],
  'dora-milaje':[{kind:'beast',heavy:true,name:'War rhinos',minFrontage:16,every:3,kills:2,basis:'Wakanda: the border tribe rides rhinos'}],
});
const doctrineOf = id => DOCTRINES[ARMY_DOCTRINE[id]] || null;
// What a commander is worth to the troops: any of their own leaders lifts them, one of their own people who
// never led them (kin) lifts them about half as much, and a researched rival holds them back as much as a leader
// lifts (army-beta/command.js). Game values, not research claims.
//   rivalScreen  troops led by their enemy do not throw themselves in front of his heroes: the share of
//                a blow they take for a hero is multiplied by this. Measured in docs/V3_ARMY_MATCHUP_AUDIT.md.
const COMMAND_EDGE = Object.freeze({affinity:0.15, kin:0.08, rival:-0.15, rivalScreen:0.5});
// Troops against heroes (owner approval, 2026-12-30): soldiers who get past a hero's own company wear that
// hero down and can finish them. All game values, tuned with tools/army-balance.cjs.
//   damage   health a hero loses per telling blow from a soldier who broke through
//   cap      the most of a hero's full health one exchange can take
//   tier     share of that damage by power tier (data/power-tier-filter.js): God tier heroes are immune
//   gap      multiplier for each step the troops' weapon falls short of the hero's body
//   flank    share of a flanking company that gets past the line whatever stands in the way
// What makes one army better than another on the day (its headcount is set so that nothing else does):
//   lead     how much a Commander's fit above or below `par` moves the troops, up to `leadMax` either way
//   comrade  lift for each hero on the team from the army's own side of its story, up to `comradeMax`
//   bond     share of the team's average fight-chemistry edge that the troops feel too
const TROOPS = {damage:8, cap:0.2, tier:{normal:1, powered:1, super:0.5, god:0}, gap:0.6, flank:0.5,
  lead:0.6, par:70, leadMax:0.2, comrade:0.05, comradeMax:0.15, bond:0.6};
// What one soldier counts for. Headcounts are set so that every army is about as strong as any other
// (owner direction, 2026-12-30), so this is 1 unless an army's number is part of its name: those keep
// their number and each soldier is worth more or less instead. Set by tools/army-balance.cjs.
const WORTH = {'spartans-300-film':0.44, 'crazy-88':1.95};
// The support an army brings to a battlefield, or null. The heaviest piece the ground allows is chosen.
function supportFor(force, field) {
  const medium=MEDIUM_SUPPORT[field.medium];
  const ok=u=>(u.minFrontage??0)<=field.frontage && (u.maxFrontage??Infinity)>=field.frontage && (u.minRange??0)<=field.range &&
    (!medium||medium.includes(u.kind));
  const pick=(SUPPORT[force.id]||[]).find(ok);
  return pick?{...pick}:null;
}
const walkerFor = supportFor;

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
    (0.65 + r.mobility / 250) * Math.sqrt(Math.min(force.deployment.units / 5, field.frontage)) * (kitFor(force, field)?.hit ?? 1);
}
function cpuPick(available, field, ownSupport, enemySupport) {
  // Headcounts already make the armies equal overall, so the question is which one this ground suits best.
  const suits = force => opportunity(force, field) / (fields.reduce((sum, f) => sum + opportunity(force, f), 0) / fields.length);
  const utility = (force, support) => suits(force) * support(force);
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
  // Everything about the team that lifts or lowers its army, as one multiplier on what the troops do and withstand.
  const muster=teams.map((team,i)=>{
    const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n)), T=TROOPS;
    const leader=team.rows.find(r=>r.pos.coach&&r.cand);
    const lead=leader?clamp((leader.fit-T.par)/100*T.lead,-T.leadMax,T.leadMax):-T.leadMax;
    const comrades=[...rows[i],reserves[i][0]].filter(r=>r?.cand&&root.DA_ARMY_COMMAND?.comrade?.(forces[i],r.cand));
    const edges=rows[i].map(r=>team.fightChem?.edges?.[r.cand.id]?.edge||0);
    const bond=T.bond*edges.reduce((a,b)=>a+b,0)/Math.max(1,edges.length);
    return {lead,comrades:comrades.map(r=>r.cand.id),comrade:Math.min(T.comradeMax,T.comrade*comrades.length),bond};
  });
  const vigor=side=>(WORTH[forces[side].id]??1)*Math.max(0.4,1+muster[side].lead+muster[side].comrade+muster[side].bond+command[side].edge);
  const tierOf=new Map(teams.flatMap(team=>team.rows.filter(r=>r.cand).map(r=>[r.cand.id,root.DA_TIER_FILTER?.tierOf?.(r.cand)||'normal'])));
  // What the troops did to enemy heroes, for the report.
  const toll=[0,0].map(()=>({damage:0,finished:0}));
  function isTroops(f){return f.id===troopIds[f.side];}
  function current(id,side){
    if(id===troopIds[side])return {alive:states[side].phase==='independent',units:states[side].independent};
    return states[side].companies.find(c=>c.id===id);
  }
  const command = teams.map((team,i)=>{
    const leader = team.rows.find(r=>r.pos.coach&&r.cand);
    const relation = root.DA_ARMY_COMMAND?.relation(forces[i],leader?.cand)||
      {kind:leader&&leader.cand.id===forces[i].commanderId?'affinity':'neutral',basis:''};
    return {name:leader?.cand.n||"No commander",fit:leader?.fit||0,style:team.syn?.style?.label || null,affinity:relation.kind==='affinity',
      rival:relation.kind==='rival',kin:relation.kind==='kin',basis:relation.basis,edge:COMMAND_EDGE[relation.kind]||0};
  });
  const heroTags = teams.map(team=>new Map(team.rows.filter(row=>row.cand).map(row=>[row.cand.id,
    globalThis.characterAbilityTags?.(row.cand) || []])));
  const doctrine=forces.map((f,i)=>{
    const d=doctrineOf(f.id);
    return command[i].rival?{...(d||{}),screen:(d?.screen||0.20)*COMMAND_EDGE.rivalScreen}:d;
  });
  const walker=forces.map(f=>supportFor(f,field));
  const kits=forces.map(f=>kitFor(f,field));
  const walkerShots=[0,0], owed=[0,0], charged=[new Set(),new Set()];
  // V3: an item in the Commander's hands changes the army he leads (data/items.js, armyEffects).
  // Without one, `gear` is null and nothing below differs from a battle with no items.
  const gear=root.DA_ITEMS?.armyEffects?.(teams,forces.map(f=>f.id))||null;
  const itemCharged=[new Set(),new Set()], stormCount=[0,0], keptOwed=[0,0];
  if(gear)gear.forEach((g,i)=>{
    command[i].edge+=g.edge;
    if(g.unsupported&&walker[i]){walker[i]=null;g.by.uses++;}
    if(g.undoctrined&&doctrine[i]){doctrine[i]=null;g.by.uses++;}
    if(g.snapped){
      let gone=0;
      for(const c of states[i].companies.filter(c=>c.active&&c.alive)){const n=Math.floor(c.units*g.snapped);if(n){states[i]=resolveCompanyEvent(states[i],c.id,n);gone+=n;}}
      g.snapBy.added+=gone;g.snapBy.uses++;
    }
  });
  // What the last strike looked like, for the battle viewer. It changes nothing.
  let lastTactic=null;
  let pending=0;
  function lose(side,id,units){
    if(units<=0)return 0;
    const c=current(id,side);
    if(!c?.alive)return 0;
    const actual=Math.min(c.units,units);
    if(id===troopIds[side])states[side]=loseIndependent(states[side],actual);
    else states[side]=resolveCompanyEvent(states[side],id,actual);
    return actual;
  }
  function strike(attacker,target,damage,domain,finisher,effect={}) {
    const side=attacker.side, other=target.side, force=forces[side], enemy=forces[other];
    pending=0;
    const company=current(attacker.id,side);
    const defending=current(target.id,other);
    // The surviving troops can be wiped out by army-side losses (walker fire, a guard's soak) while their
    // fighter still shows hit points; a blow on them then just finishes the fighter instead of crashing the match.
    if(company?.alive && isTroops(target) && !defending?.alive) return Math.max(1,target.hp|0);
    if(!company?.alive || !defending?.alive) throw new Error('Inactive army target');
    // Additional impacts, friendly fire and beams that reach past the front line are hero strikes, not fresh
    // company volleys: the target's own troops are not engaged by a backline hit.
    if(effect.secondary||effect.redirected||effect.backline&&!isTroops(target)){
      lastTactic={side};
      if(defending.role==='commander'&&defending.units>0){
        const soak=Math.max(2,Math.min(14,480/states[other].initial));
        lastTactic.guard=lose(other,target.id,Math.max(1,Math.floor(damage/soak)));
        return 0;
      }
      if(isTroops(target))return 4*lose(other,target.id,Math.floor(damage/4));
      if(effect.area){
        // An area blast reaches the company, but its defences still count: a holding line wards part of it
        // (unless flanked), a dispersed force slips part, and a Commander's item steadies the rest.
        const theirs=doctrine[other],theirs2=gear?.[other];
        let loss=Math.floor(damage/4);
        if(loss&&theirs?.ward&&defending.units>=Math.min(field.frontage,8))loss-=Math.floor(loss*theirs.ward);
        if(loss&&theirs?.evade)loss-=Math.floor(loss*theirs.evade);
        if(loss&&theirs2?.defense>0)loss-=Math.floor(loss*Math.min(.6,theirs2.defense));
        lose(other,target.id,loss);
      }
      return damage;
    }
    const mine=doctrine[side], theirs=doctrine[other];
    const tactic={side,doctrine:mine?.id||null};
    const ranged=rng()<field.range, r=force.ratings;
    const proficiency=ranged?r.rangedOffense:r.meleeOffense;
    const defense=ranged?enemy.ratings.rangedDefense:enemy.ratings.meleeDefense;
    const reach=mine?.surround?Math.ceil(field.frontage*mine.surround):field.frontage;
    const active=Math.min(company.units,reach);
    const support=isTroops(attacker)?0.75:0.925+attacker.fit/400;
    const mobileContact=0.75+r.mobility/400;
    let hits=active*mobileContact*(proficiency/100)*(1-defense/160)*support*(0.6+r.moraleResilience/250)*vigor(side);
    // The attackers' style.
    let flanking=false;
    if(mine?.flank){flanking=rng()<mine.flank;hits*=flanking?mine.flankGain:mine.flankMiss;if(flanking)tactic.flank=true;}
    // Under water or in the sky, the army's kit decides how well it fights there.
    const kit=kits[side];
    if(kit){hits*=kit.hit*(ranged?kit.ranged:1);tactic.kit=kit.id;}
    // First Order troopers are trained shots, unlike the Empire's.
    if(mine?.aim&&ranged)hits*=force.id==='first-order'?1:mine.aim;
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
    const roll=rng();
    let unitLoss=compatible ? Math.floor(hits+roll) : 0;
    const mine2=gear?.[side], theirs2=gear?.[other];
    let spared=false, itemGain=1;
    if(gear){
      itemGain=1+mine2.attack;
      if(mine2.feared?.left>0)itemGain*=1-mine2.feared.share;
    }
    if(gear&&compatible){
      // The attackers' item: a steady edge, a harder first charge. Then any fear an enemy item put on them.
      let gain=1+mine2.attack;
      if(mine2.charge>1&&!itemCharged[side].has(attacker.id)){itemCharged[side].add(attacker.id);gain*=mine2.charge;mine2.stats.uses++;tactic.itemCharge=true;}
      const boosted=Math.floor(hits*gain+roll);
      if(mine2.stats)mine2.stats.added+=boosted-unitLoss;
      unitLoss=boosted;
      if(mine2.feared&&mine2.feared.left>0){
        mine2.feared.left--;
        const held=Math.floor(hits*gain*(1-mine2.feared.share)+roll);
        mine2.feared.stats.prevented+=unitLoss-held;mine2.feared.stats.uses++;unitLoss=held;tactic.feared=true;
      }
    }
    // The defenders' style: a holding line wards off part of the blow, a dispersed force slips part of it.
    const lineHolds=defending.units>=Math.min(field.frontage,8);
    if(unitLoss&&theirs?.ward&&lineHolds&&!flanking&&!isTroops(target)){
      const warded=Math.floor(unitLoss*theirs.ward);
      if(warded){unitLoss-=warded;tactic.warded=warded;}
    }
    if(unitLoss&&!isTroops(target))unitLoss=Math.round(unitLoss/vigor(other));
    if(unitLoss&&theirs?.evade)unitLoss-=Math.floor(unitLoss*theirs.evade);
    if(unitLoss&&kits[other]?.evade)unitLoss-=Math.floor(unitLoss*kits[other].evade);
    // The defenders' item: troops kept standing, more of them under ranged fire, and an untouchable opening.
    if(gear){
      if(theirs2.opening>0){theirs2.opening--;theirs2.stats.prevented+=unitLoss;theirs2.stats.uses++;unitLoss=0;spared=true;tactic.spared=true;}
      const cut=Math.min(.6,theirs2.defense+(ranged?theirs2.ranged:0));
      // Part-saves carry over, so a small edge still keeps troops standing over a few exchanges.
      if(unitLoss&&cut>0){keptOwed[other]+=unitLoss*cut;const kept=Math.min(unitLoss,Math.floor(keptOwed[other]));keptOwed[other]-=kept;unitLoss-=kept;theirs2.stats.prevented+=kept;}
      if(mine2.storm&&++stormCount[side]%mine2.storm.every===0&&!spared){unitLoss+=mine2.storm.n;mine2.storm.stats.added+=mine2.storm.n;mine2.storm.stats.uses++;tactic.storm=true;}
    }
    // Armoured support fires on every second exchange while a quarter of the army still stands.
    const support2=walker[side];
    if(support2?.kills&&states[side].initial-states[side].casualties>=states[side].initial/4&&++walkerShots[side]%support2.every===0){
      unitLoss+=support2.kills;tactic.walker=support2.name;tactic.heavy=!!support2.heavy;tactic.supportKind=support2.kind;
    }
    // A shield generator turns aside part of the enemy's ranged fire on the troops it covers.
    const cover=walker[other];
    if(unitLoss&&cover?.ward&&ranged&&!isTroops(target)){
      const turned=Math.floor(unitLoss*cover.ward);
      if(turned){unitLoss-=turned;tactic.shielded=turned;tactic.supportKind='shield';tactic.shieldName=cover.name;}
    }
    // Only explicitly registered area moves reach the company as well as its hero.
    const area=effect.area||domain!=='physical' && ['Fire breath','Multiversal creation surge'].includes(attacker.ability?.move);
    const screen=!finisher && !attacker.powerStrike && domain==='physical' && defending.units>0;
    // An army made steadier by its Commander's item also screens its heroes better.
    const diverted=screen?4*Math.min(defending.units,Math.floor(damage*Math.min(.6,(theirs?.screen||0.20)*(1+(theirs2?.defense||0))*(kits[other]?.hit??1))/4)):0;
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
    const losses=unitLoss+(isTroops(attacker)||spared?0:Math.floor((area?damage:diverted)/4));
    states[other]=resolveCompanyEvent(states[other],target.id,losses);
    if(riposte){const back=lose(side,attacker.id,riposte);if(back)tactic.riposte=back;}
    if(!spared)pending=breakthrough({hits:hits*itemGain,active,standing:defending.units,flanking,ranged,force,target,other,guard:theirs2});
    return isTroops(attacker)?0:damage-diverted;
  }
  // The engine adds the soldiers' damage once the hero's own blow is settled, so a hero's item, bond or rage
  // never multiplies what his troops do. Returns the health they take now and keeps the tally for the report.
  function press(side,target,heroBlow){
    const through=pending;pending=0;
    if(!through)return 0;
    const dealt=Math.max(0,Math.min(through,target.hp-heroBlow));
    if(!dealt)return 0;
    toll[side].damage+=dealt;
    if(heroBlow+dealt>=target.hp)toll[side].finished++;
    lastTactic.through=dealt;
    return dealt;
  }
  // Health a hero loses to the enemy soldiers his own company no longer holds back.
  function breakthrough({hits,active,standing,flanking,ranged,force,target,other,guard}){
    const T=TROOPS, share=T.tier[tierOf.get(target.id)]??1;
    if(!share||target.apexRank||target.intrinsicRank||target.shieldHp>0||target.wardHp>0||active<=0)return 0;
    const past=Math.max(active-standing,flanking?active*T.flank:0)/active;
    if(past<=0)return 0;
    const flies=(heroTags[other].get(target.id)||[]).some(tag=>['natural-flight','powered-flight','self-flight'].includes(tag));
    if(flies&&!force.equipment.airTargets)return 0;
    const r=force.ratings;
    const engagement=flies&&ranged?r.antiAir/100:target.armorHp>0?r.antiArmor/100:1;
    const weapon=T.gap**Math.max(0,(target.guardTier||1)-force.equipment.penetration);
    const held=1-Math.min(.6,(guard?.defense||0)+(ranged?guard?.ranged||0:0));
    return Math.floor(Math.min(hits*past*T.damage*share*engagement*weapon*held/vigor(other),T.cap*(target.maxHp||Infinity)));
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
  return {strike,press,defeat,isTroops,tactic:()=>lastTactic,
    report:()=>({states,command,muster,toll,field:field.name,medium:field.medium||'land',kits:kits.map(k=>k?{id:k.id,name:k.name,medium:k.medium}:null),doctrines:doctrine.map(d=>d?.id||null),walkers:walker.map(w=>w?.name||null),supports:walker.map(w=>w?{name:w.name,kind:w.kind,heavy:!!w.heavy,basis:w.basis}:null)})};
}

root.DA_ARMY_BATTLE={COMMAND_EDGE,TROOPS,WORTH,forceIds,fields,fieldsFor,kitFor,KITS,ARMY_KIT,validateForce,opportunity,cpuPick,startBattle,doctrineOf,walkerFor,supportFor,SUPPORT,DOCTRINES};
})(globalThis);
