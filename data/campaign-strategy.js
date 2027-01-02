/* Draft Anything: Campaign encounter strategy and one-shot alternate forms.
   Every encounter is locked to a campaign seed + stage, never to the player's
   chosen lineup. Opponents stay fixed; each submitted attempt has fresh combat RNG.
   Variant Surge locks one weighted documented form per eligible character
   per stage; replacing that character does not refund the roll. */
// The form-specific power catalog is independent from Claude's base-character audit.
const VARIANT_ABILITIES_API=(typeof window!=='undefined'&&window.DA_VARIANT_ABILITY_API)||
  (typeof require==='function'?require('./variant-abilities.js'):null);
const CAMPAIGN_ATTR_INDEX=Object.freeze({spd:0,agi:1,str:2,siz:3,lep:4,end:5,tch:6,acc:7,ref:8,iq:9,clu:10,ldr:11});
const CAMPAIGN_TACTICS=Object.freeze({
  blitz:{name:'Explosive tempo',description:'Strikes before defenders can establish control',threat:'spd',counter:'iq',counterLabel:'Anticipation and game IQ'},
  assault:{name:'Overwhelming force',description:'Relies on physical pressure and close-range power',threat:'str',counter:'agi',counterLabel:'Agility and evasive movement'},
  control:{name:'Mental control',description:'Dominates positioning and decisions',threat:'iq',counter:'clu',counterLabel:'Composure and clutch resistance'},
  fortress:{name:'Attrition defense',description:'Absorbs attacks and wins a drawn-out fight',threat:'end',counter:'tch',counterLabel:'Technique and precision execution'},
  misdirection:{name:'Deceptive maneuvers',description:'Exploits gaps and confusion',threat:'agi',counter:'ref',counterLabel:'Reflexes and awareness'},
  precision:{name:'Precision strikes',description:'Targets weak spots with calculated attacks',threat:'acc',counter:'end',counterLabel:'Endurance and resilience'}
});
const CAMPAIGN_RULE_TACTICS=Object.freeze({
  fast:['blitz','misdirection','precision'],women:['control','fortress','precision'],
  red:['assault','blitz','fortress'],kids:['fortress','control','assault'],
  mortal:['assault','precision','control'],brain:['control','precision','misdirection'],
  strong:['assault','fortress','blitz'],underdog:['fortress','assault','precision'],
  short:['assault','blitz','control'],final:['control','fortress','assault'],
  flight:['blitz','precision','misdirection'],magic:['control','misdirection','precision'],
  psychic:['control','precision','misdirection'],aquatic:['fortress','misdirection','assault'],
  fire:['assault','blitz','precision'],ice:['fortress','control','precision'],
  electric:['blitz','precision','assault'],tech:['precision','fortress','control'],
  stealth:['misdirection','blitz','control'],teleport:['misdirection','blitz','precision'],
  healing:['fortress','control','assault'],giants:['assault','fortress','precision']
});
// These are named fictional forms, not new independently draftable characters.
// A form temporarily boosts a subset of its base character's existing stats.
// Some forms cross from the film incarnation into comic continuity by design.
const BASE_CAMPAIGN_VARIANTS=Object.freeze({
  'mcu:Thor':[
    {name:'Rune King Thor',changes:{iq:14,tch:12,clu:9,ldr:7},ratingBonus:3,origin:'Marvel Comics · Rune King Thor',continuity:"Marvel Comics Earth-616, Thor vol. 2 #80-85 (2004): Thor sacrifices an eye at Yggdrasil to learn the runes and ends the Ragnarok cycle"},
    {name:'King Thor',changes:{str:8,end:9,iq:10,ldr:12},origin:'Marvel Comics · King Thor',continuity:"Marvel Comics Earth-14412, far-future All-Father Thor: Thor: God of Thunder #1-11 and #19-25 (2012-2014) and King Thor #1-4 (2019-2020)"}
  ],
  'mcu:Jean Grey':[
    {name:'White Phoenix of the Crown',changes:{iq:12,tch:13,ref:12,clu:12},ratingBonus:3.5,origin:'Marvel Comics · White Phoenix',continuity:"Marvel Comics Earth-616, Jean Grey fully one with the Phoenix Force: New X-Men #154 (2004, Here Comes Tomorrow) and X-Men: Phoenix - Endsong #5 (2005)"},
    {name:'Dark Phoenix',changes:{str:10,tch:13,clu:-5,spd:8},origin:'Marvel Comics · Dark Phoenix',continuity:"Marvel Comics Earth-616, The Dark Phoenix Saga, Uncanny X-Men #134-137 (1980); the Fox film Dark Phoenix (2019) is outside this pool's research scope"}
  ],
  'mcu:Scarlet Witch':[
    {name:'House of M Scarlet Witch',changes:{tch:14,iq:12,ref:11,clu:5},ratingBonus:3,origin:'Marvel Comics · House of M',continuity:"Marvel Comics Earth-616, House of M #1-8 (2005): Wanda's chaos magic rewrites reality into Earth-58163, then 'No more mutants' (#7)"},
    {name:'Darkhold Scarlet Witch',changes:{tch:11,str:9,clu:-5,iq:8},origin:'Marvel Studios · Multiverse of Madness',continuity:"Marvel Cinematic Universe, WandaVision (2021) episode 9 post-credits and Doctor Strange in the Multiverse of Madness (2022)"}
  ],
  'mcu:Hulk':[
    {name:'World Breaker Hulk',changes:{str:13,end:13,siz:8,clu:-8},ratingBonus:2,origin:'Marvel Comics · World Breaker',continuity:"Marvel Comics Earth-616, World War Hulk #1-5 (2007), after Planet Hulk (Incredible Hulk vol. 3 #92-105)"},
    {name:'Immortal Hulk',changes:{end:14,str:10,ref:7},origin:'Marvel Comics · Immortal Hulk',continuity:"Marvel Comics Earth-616, The Immortal Hulk #0-50 (2018-2021): the Devil Hulk persona returning from death through the Green Door"}
  ],
  'mcu:Iron Man':[
    {name:'Bleeding Edge Iron Man',changes:{tch:12,ref:10,agi:9,iq:8},origin:'Marvel Comics · Bleeding Edge armor',continuity:"Marvel Comics Earth-616, Bleeding Edge armor (Model 37) stored in Tony's body, introduced in Invincible Iron Man #25 (2010)"}
  ],
  'mcu:Loki':[
    {name:'God of Stories Loki',changes:{iq:13,tch:12,ref:10,clu:9},ratingBonus:2.5,origin:'Marvel Comics · God of Stories',continuity:"Marvel Cinematic Universe, Loki season 2 episode 6 'Glorious Purpose' (2023); the title echoes Loki: Agent of Asgard #17 (2015) in Marvel Comics"}
  ],
  'mcu:Doctor Strange':[
    {name:'Black Priest Doctor Strange',changes:{tch:13,iq:11,ref:8},origin:'Marvel Comics · Black Priests',continuity:"Marvel Comics Earth-616, New Avengers vol. 3 #29-33 (2015): Strange leads the Black Priests during the Incursions"}
  ],
  'mcu:Captain America':[
    {name:'Worthy Captain America',changes:{str:12,end:8,tch:10,ldr:7},origin:'Marvel Studios · Avengers: Endgame',continuity:"Marvel Cinematic Universe, Avengers: Endgame (2019), Battle of Earth; comics parallel in Thor #390 (1988) and Fear Itself #7 (2011)"}
  ],
  'games:Sonic the Hedgehog':[
    {name:'Super Sonic',changes:{spd:12,agi:10,ref:11,end:10},origin:'Sonic · Chaos Emerald transformation',continuity:'Sega; Sonic the Hedgehog 2 (1992) onward, Sonic games and Archie/IDW comics'}
  ],
  'games:Shadow the Hedgehog':[
    {name:'Super Shadow',changes:{spd:11,agi:9,ref:10,tch:8},origin:'Sonic · Super transformation',continuity:'Sega; Sonic Adventure 2 (2001) onward and Sonic the Hedgehog (2006)'}
  ],
  'games:Mario':[
    {name:'Fire Mario',changes:{tch:10,acc:12,ref:8},origin:'Super Mario · Fire Flower',continuity:'Nintendo; Super Mario Bros. (1985) onward'},
    {name:'Cat Mario',changes:{agi:12,lep:11,ref:9},origin:'Super Mario 3D World · Super Bell',continuity:'Nintendo; Super Mario 3D World (2013) and Bowser\'s Fury (2021)'}
  ],
  'games:Link':[
    {name:'Fierce Deity Link',changes:{str:12,tch:12,ref:11,clu:9},origin:"The Legend of Zelda · Majora's Mask",continuity:"Nintendo; Majora's Mask (2000), the Fierce Deity's Mask"}
  ],
  'games:Bowser':[
    {name:'Fury Bowser',changes:{str:12,siz:13,end:10,clu:-6},origin:"Super Mario 3D World + Bowser's Fury",continuity:"Super Mario 3D World + Bowser's Fury (2021)"}
  ],
  'games:Charizard':[
    {name:'Mega Charizard X',changes:{str:13,tch:8,end:8},origin:'Pokémon · Mega Evolution',continuity:"Pokémon X and Y (2013) onward, Mega Evolution"},
    {name:'Mega Charizard Y',changes:{acc:13,tch:11,spd:6,agi:8},origin:'Pokémon · Mega Evolution',continuity:"Pokémon X and Y (2013) onward, Mega Evolution"}
  ],
  'games:Mewtwo':[
    {name:'Mega Mewtwo X',changes:{str:13,tch:11,end:7,siz:8},origin:'Pokémon · Mega Evolution',continuity:'Pokémon X and Y (2013), Mewtwonite X'},
    {name:'Mega Mewtwo Y',changes:{tch:13,spd:11,iq:9,end:-10},origin:'Pokémon · Mega Evolution',continuity:'Pokémon X and Y (2013), Mewtwonite Y'}
  ]
});
// The large form catalog lives in its own evidence-labelled data module. Keep
// the original variants and append additional forms for the same characters.
// Node tests can require the module; the browser loads it before this script.
const EXTRA_CAMPAIGN_VARIANTS=(typeof window!=='undefined'&&window.DA_CAMPAIGN_VARIANT_EXPANSION)||
  (typeof require==='function'?require('./campaign-variant-expansion.js'):{});
const CAMPAIGN_VARIANTS=Object.freeze(Object.fromEntries(
  [...new Set([...Object.keys(BASE_CAMPAIGN_VARIANTS),...Object.keys(EXTRA_CAMPAIGN_VARIANTS)])]
    .map(key=>[key,Object.freeze([
      ...(BASE_CAMPAIGN_VARIANTS[key]||[]),
      ...(EXTRA_CAMPAIGN_VARIANTS[key]||[])
    ])])
));
function campaignStageSeed(v,step=v.step){
  return String(v.seed||'legacy-campaign')+'|'+v.sport+'|'+step+'|'+(v.stageOrder?.[step]??step);
}
// Campaign rotation uses base-legal, disjoint roster witnesses; no lucky Surge assumed.
function campaignBoardWitnesses(v,stage,all){
  const sides=stage.criteria?.encounters===2||campaignCriteria(stage.rule)?.encounters===2?['cpu','cpu','player']:['cpu','player'];
  const used=new Set(),rosters=[];
  for(const side of sides){
    const roster=campaignCanFill(v.sport,stage.rule,all,side,v,used,{}, {baseOnly:true,witness:true});
    if(!roster)return null;
    for(const c of Object.values(roster))used.add(c.id);
    rosters.push(roster);
  }
  return rosters;
}
function campaignBoardPool(v,stage){
  const full=typeof campaignTierPool==='function'?campaignTierPool(getCands('mashup'),v):getCands('mashup');
  if(!v.rotatingBoard)return full;
  if(v.board?.step===v.step&&Array.isArray(v.board.ids)){
    const ids=new Set(v.board.ids);
    return full.filter(c=>ids.has(c.id));
  }
  const all=[...new Map(full.map(c=>[c.id,c])).values()].sort((a,b)=>a.id.localeCompare(b.id));
  const rng=rngFrom(campaignStageSeed(v)+':rotating-board:v1');
  for(let i=all.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[all[i],all[j]]=[all[j],all[i]];}
  const slots=campaignSlots(v.sport,stage.rule);
  const encounters=stage.criteria?.encounters||campaignCriteria(stage.rule)?.encounters||1;
  const target=Math.max(30,2*(encounters+1)*campaignLimit(v.sport,stage.rule));
  const eligible=[],other=[];
  for(const c of all){
    (slots.some(p=>campaignPickAllowed(c,stage.rule,p,'player',v)||campaignPickAllowed(c,stage.rule,p,'cpu',v))?eligible:other).push(c);
  }
  const chosen=new Map();
  const add=c=>chosen.set(c.id,c);
  eligible.slice(0,target).forEach(add);
  other.slice(0,Math.max(0,100-chosen.size)).forEach(add);
  for(const c of all){if(chosen.size>=100)break;add(c);}
  let board=[...chosen.values()];
  // Conservative sequential flow: if the sample cannot certify all teams, add
  // disjoint legal witnesses from the full pool; if that fails, retain full pool.
  if(!campaignBoardWitnesses(v,stage,board)){
    const witnesses=campaignBoardWitnesses(v,stage,all);
    if(witnesses){for(const roster of witnesses)Object.values(roster).forEach(add);board=[...chosen.values()];}
    else board=all;
  }
  v.board={step:v.step,ids:board.map(c=>c.id)};
  saveCampaign();
  return full.filter(c=>chosen.has(c.id)||board===all);
}
// Stable encounter seeds, with independent combat rolls per submission.
function campaignCombatSeed(v,index=0,attempt=v.attempts?.[v.step]||0){
  return campaignStageSeed(v)+':match:'+attempt+':boss-'+index;
}
// Exactly the same slot-aware eligibility and campaign history as the player.
const CAMPAIGN_OPPONENT_RULE_VERSION=2;
function campaignOpponentPool(rule,all,pos=null,side='player',v=S.campaign){
  return all.filter(c=>campaignPickAllowed(c,rule,pos,side,v));
}
// Role-aware, seeded drafting. Normal slots share the same eligibility;
// the commander may also qualify through a documented specialty. Fill
// starters first so a specialist/support pick cannot consume a required starter.
function campaignDraftLegalRoster(sport,rule,all,rng,jitter=0,side='player',v=S.campaign){
  const slots=campaignSlots(sport,rule),limit=campaignLimit(sport,rule);
  const minimum=campaignCriteria(rule)?.minDistinctPools||0;
  const active=p=>!p.coach&&!p.bench&&!p.side;
  const ranked=slots.map(p=>({p,choices:campaignOpponentPool(rule,all,p,side,v)
    .map(c=>({c,value:fitIn(sport,c,p)+(rng()-0.5)*jitter}))
    .sort((a,b)=>b.value-a.value||a.c.id.localeCompare(b.c.id))}));
  const priority=p=>active(p)?2:p.coach?0:1;
  ranked.sort((a,b)=>priority(b.p)-priority(a.p)||
    (b.choices[0]?.value??-Infinity)-(a.choices[0]?.value??-Infinity));
  const roster={},used=new Set(),pools=new Set();
  const cap=typeof DA_TIER_FILTER!=='undefined'&&v?.godCap!==false; // God-tier limit
  for(const {p,choices} of ranked){
    if(used.size===limit)break;
    const needPool=pools.size<minimum;
    const pick=choices.find(({c})=>!used.has(c.id)&&(!needPool||!pools.has(c.pool))&&!(cap&&DA_TIER_FILTER.capBlocks(c,roster,p.id,true)));
    if(!pick)continue;
    roster[p.id]=pick.c;
    used.add(pick.c.id);
    pools.add(pick.c.pool);
  }
  return campaignRosterLegal(sport,rule,roster,side,v)?roster:null;
}
function campaignChallengeCeiling(sport,rule){
  const roster=campaignDraftLegalRoster(sport,rule,getCands('mashup'),()=>0.5);
  return roster?teamScore(sport,roster).rating:0;
}
function campaignBuildOpponent(v,stage,excludedIds=new Set(),side='player'){
  const rng=rngFrom(campaignStageSeed(v)+':opponent');
  // Later stages reduce drafting noise instead of granting raw rating bonuses.
  const jitter=18-15*Math.max(0,Math.min(9,v.step))/9;
  const roster=campaignDraftLegalRoster(v.sport,stage.rule,campaignBoardPool(v,stage).filter(c=>!excludedIds.has(c.id)),rng,jitter,side,side==='cpu'?v:S.campaign);
  if(!roster)return null;
  const strategies=CAMPAIGN_RULE_TACTICS[stage.rule]||['assault','control','blitz'];
  const tactic=strategies[Math.floor(rng()*strategies.length)]||strategies[0];
  return {roster:Object.fromEntries(Object.entries(roster).map(([slot,c])=>[slot,c.id])),
    tactic,ruleVersion:CAMPAIGN_OPPONENT_RULE_VERSION,rule:stage.rule};
}
function campaignHydrateOpponent(o){
  return Object.fromEntries(Object.entries(o?.roster||{}).map(([slot,id])=>[slot,candById('mashup',id)]));
}
function campaignLockedOpponent(v,stage){
  if(!v.opponents||typeof v.opponents!=='object')v.opponents={};
  let o=v.opponents[v.step],roster=campaignHydrateOpponent(o);
  // Color Wheel is the one challenge whose rule differs by side: the CPU drafts its own color.
  const side=campaignCriteria(stage.rule)?.colorWheel?'cpu':'player';
  // Migrate old saved opponents in place; preserve seed, current picks and wins.
  if(o?.ruleVersion!==CAMPAIGN_OPPONENT_RULE_VERSION||o.rule!==stage.rule||
     !CAMPAIGN_TACTICS[o.tactic]||!campaignRosterLegal(v.sport,stage.rule,roster,side,v)){
    o=campaignBuildOpponent(v,stage,new Set(),side);
    if(!o)return null;
    v.opponents[v.step]=o;
    saveCampaign();
    roster=campaignHydrateOpponent(o);
  }
  return {roster,score:teamScore(v.sport,roster),tactic:o.tactic};
}
// Both independent finale opponents must meet the same alliance and history rules.
function campaignFinalBossOpponent(v,stage,firstBoss,playerIds=null){
  const alt={...v,seed:String(v.seed||'legacy-campaign')+'|second-siege-boss'};
  if(!firstBoss?.roster)return null;
  // Surge variants retain their original candidate ID. Exclude all roles.
  const excludedIds=new Set([...Object.values(firstBoss.roster).map(c=>c.id),...(playerIds||[])]);
  const side=playerIds?'cpu':'player';
  const generated=campaignBuildOpponent(alt,stage,excludedIds,side);
  if(!generated)return null;
  const roster=campaignHydrateOpponent(generated);
  if(!campaignRosterLegal(v.sport,stage.rule,roster,side,side==='cpu'?v:S.campaign)||Object.values(roster).some(c=>excludedIds.has(c.id)))return null;
  const possible=CAMPAIGN_RULE_TACTICS[stage.rule]||['assault','control','blitz'];
  const tactic=generated.tactic===firstBoss?.tactic
    ?(possible.find(s=>s!==firstBoss.tactic)||'precision'):generated.tactic;
  return {roster,score:teamScore(v.sport,roster),tactic};
}
// Snake sequence is ABBAABBA…; alternate first pick by challenge.
function campaignSnakeOrder(limit,cpuFirst=false){
  return Array.from({length:2*limit},(_,i)=>((Math.floor((i+1)/2)%2===0)!==cpuFirst?'player':'cpu'));
}
function campaignSnakeCpuDue(limit,playerPicks,cpuFirst=false){
  let humans=0,cpus=0;
  for(const side of campaignSnakeOrder(limit,cpuFirst)){
    if(side==='player'){if(humans===playerPicks)break;humans++;}
    else cpus++;
  }
  return cpus;
}
function campaignSnakeOpponent(v,stage){
  const slots=campaignSlots(v.sport,stage.rule),limit=campaignLimit(v.sport,stage.rule);
  if(v.snake?.step!==v.step)v.snake={step:v.step,cpu:{},tactic:null};
  const draft=v.snake,playerIds=new Set(Object.values(v.roster||{}).map(c=>c.id));
  const all=campaignBoardPool(v,stage),candidates=new Map(all.map(c=>[c.id,c]));
  const positions=new Map(slots.map(p=>[p.id,p]));
  // Active-form rules (data/campaign.js). The CPU decides from eligibility and the published surge
  // odds only; a surge is rolled when it commits to a pick, and a failed roll burns that character
  // for this round, exactly as a failed roll does for the player. It never previews roll outcomes.
  const forms=typeof campaignCpuCanAttempt==='function';
  const canAttempt=(c,p)=>forms?campaignCpuCanAttempt(c,stage.rule,p,v):campaignPickAllowed(c,stage.rule,p,'cpu',v);
  const valid=(c,p)=>forms?campaignCpuPickAllowed(c,stage.rule,p,v):campaignPickAllowed(c,stage.rule,p,'cpu',v);
  const chance=new Map();
  const odds=(c,p)=>{
    if(!forms||campaignPickAllowed(c,stage.rule,p,'cpu',v))return 1;
    const key=c.id+'|'+p.id;
    if(!chance.has(key))chance.set(key,campaignFormQualifyChance(c,stage.rule,p,'cpu',v));
    return chance.get(key);
  };
  if(forms){draft.failed||={};draft.forms||={};}
  // Migrate an unfinished/legacy draft without deleting the user's picks.
  for(const [slot,id] of Object.entries(draft.cpu)){
    if(playerIds.has(id)||!positions.has(slot)||!valid(candidates.get(id),positions.get(slot)))delete draft.cpu[slot];
  }
  const due=campaignSnakeCpuDue(limit,Math.min(limit,playerIds.size),v.step%2===1);
  let dirty=false;
  const minimum=campaignCriteria(stage.rule)?.minDistinctPools||0;
  const jitter=18-15*Math.max(0,Math.min(9,v.step))/9;
  while(Object.keys(draft.cpu).length<due){
    const used=new Set([...playerIds,...Object.values(draft.cpu),...Object.keys(draft.failed||{})]);
    const pools=new Set(Object.values(draft.cpu).map(id=>candidates.get(id)?.pool));
    const rng=rngFrom(campaignStageSeed(v)+':snake:'+Object.keys(draft.cpu).length+(Object.keys(draft.failed||{}).length?':'+Object.keys(draft.failed).length:''));
    const remaining=slots.filter(p=>!draft.cpu[p.id]);
    const priority=p=>!p.coach&&!p.bench&&!p.side?2:p.coach?0:1;
    // God-tier limit: the CPU's lineup as fielded so far (successful surges count by their form)
    const cap=typeof DA_TIER_FILTER!=='undefined'&&v.godCap!==false;
    const cpuLineup=cap?Object.fromEntries(Object.entries(campaignHydrateOpponent({roster:draft.cpu})).map(([slot,c])=>[slot,draft.forms?.[c?.id]&&typeof campaignProjectForm==='function'?campaignProjectForm(c,{name:draft.forms[c.id]}):c])):null;
    const options=remaining.map(p=>{
      const legal=all.filter(c=>!used.has(c.id)&&canAttempt(c,p)&&
        (pools.size>=minimum||!pools.has(c.pool))&&!(cap&&DA_TIER_FILTER.capBlocks(c,cpuLineup,p.id,true)));
      // A gamble on a base-ineligible character is valued by its chance of rolling a qualifying form.
      const ranked=legal.map(c=>({c,value:(fitIn(v.sport,c,p)+(rng()-.5)*jitter)*odds(c,p)})).sort((a,b)=>b.value-a.value||a.c.id.localeCompare(b.c.id));
      return {p,ranked};
    }).filter(x=>x.ranked.length).sort((a,b)=>priority(b.p)-priority(a.p)||a.ranked.length-b.ranked.length||b.ranked[0].value-a.ranked[0].value);
    if(!options.length)break;
    const best=options[0],pick=best.ranked[0].c;
    dirty=true;
    // Commit, then roll. A failed attempt stands: the character is spent and the CPU picks again.
    if(forms&&!campaignPickAllowed(pick,stage.rule,best.p,'cpu',v)&&!campaignCpuCommitSurge(pick,stage.rule,best.p,v))continue;
    draft.cpu[best.p.id]=pick.id;
  }
  if(!draft.tactic){
    const choices=CAMPAIGN_RULE_TACTICS[stage.rule]||['assault','control','blitz'];
    draft.tactic=choices[Math.floor(rngFrom(campaignStageSeed(v)+':tactic')()*choices.length)]||choices[0];dirty=true;
  }
  if(dirty)saveCampaign();
  const roster=campaignHydrateOpponent({roster:draft.cpu});
  if(Object.keys(roster).length!==limit||!(forms?campaignRosterReady(v.sport,stage.rule,roster)&&Object.entries(roster).every(([slot,c])=>valid(c,positions.get(slot))):campaignRosterLegal(v.sport,stage.rule,roster,'cpu',v))||Object.values(roster).some(c=>playerIds.has(c.id)))return null;
  return {roster,score:teamScore(v.sport,roster),tactic:draft.tactic};
}
function campaignSnakeSecond(v,stage,first){
  const unavailable=new Set([...Object.values(v.roster).map(c=>c.id),...Object.values(first.roster).map(c=>c.id)]);
  let second=v.snake?.second,roster=campaignHydrateOpponent(second);
  if(!second||!campaignRosterLegal(v.sport,stage.rule,roster,'cpu',v)||Object.values(roster).some(c=>unavailable.has(c.id))){
    const generated=campaignFinalBossOpponent(v,stage,first,new Set(Object.values(v.roster).map(c=>c.id)));
    if(!generated)return null;
    second={roster:Object.fromEntries(Object.entries(generated.roster).map(([slot,c])=>[slot,c.id])),tactic:generated.tactic};
    v.snake.second=second;saveCampaign();return generated;
  }
  return {roster,score:teamScore(v.sport,roster),tactic:second.tactic};
}
function campaignActiveAverage(sport,roster,attr){
  const ix=CAMPAIGN_ATTR_INDEX[attr];
  const players=(SPORTS[sport]?.pos||[]).filter(p=>!p.coach&&!p.bench&&roster[p.id]);
  return players.length?players.reduce((sum,p)=>sum+(Number(roster[p.id].a?.[ix])||0),0)/players.length:0;
}
function campaignTeamVariety(sport,roster){
  const focus=['spd','str','tch','iq','ref','acc'];
  const positions=(SPORTS[sport]?.pos||[]).filter(p=>!p.coach&&!p.bench&&roster[p.id]);
  const types=new Set(positions.map(p=>focus.reduce((best,k)=>roster[p.id].a[CAMPAIGN_ATTR_INDEX[k]]>roster[p.id].a[CAMPAIGN_ATTR_INDEX[best]]?k:best,focus[0])));
  return Math.min(1.5,Math.max(0,types.size-1)*0.4);
}
function campaignTacticalMatch(sport,yourRoster,rivalRoster,tacticKey){
  const tactic=CAMPAIGN_TACTICS[tacticKey]||CAMPAIGN_TACTICS.assault;
  const threat=campaignActiveAverage(sport,rivalRoster,tactic.threat);
  const defense=campaignActiveAverage(sport,yourRoster,tactic.counter);
  // Interactions can outmatter a small raw rating edge; neither side receives
  // an unlimited bonus simply for stacking maximum-rating characters.
  const counter=Math.max(-2.5,Math.min(3.8,(defense-threat+8)*0.2));
  const pressure=Math.max(0,Math.min(2.0,(threat-defense)*0.095));
  const variety=campaignTeamVariety(sport,yourRoster);
  const rivalVariety=campaignTeamVariety(sport,rivalRoster);
  return {label:tactic.name,weakness:tactic.counterLabel,description:tactic.description,
    counterPoints:+counter.toFixed(2),pressurePoints:+pressure.toFixed(2),
    varietyPoints:+variety.toFixed(2),rivalVarietyPoints:+rivalVariety.toFixed(2),
    yourPoints:+(counter+variety).toFixed(2),rivalPoints:+(pressure+rivalVariety).toFixed(2)};
}
// Shared character-power engine. Draft formats determine availability; effects are universal.
// lineup (optional): the lineup the character stands in, as fielded. Under the God-tier limit, God-tier forms
// are not available to a character whose lineup already holds the limit without them.
function variantOptions(candidate,lineup=null){
  const forms=candidate?CAMPAIGN_VARIANTS[candidate.pool+':'+(candidate.variantBase||candidate.n)]||[]:[];
  if(typeof DA_TIER_FILTER==='undefined')return forms;
  // Forms in a power tier switched off at setup are not available (data/power-tier-filter.js; the page sets the active tiers).
  const allowed=DA_TIER_FILTER.filterForms(candidate,forms);
  return lineup?DA_TIER_FILTER.capForms(candidate,allowed,lineup):allowed;
}
// Legacy single records remain readable; new saves retain every spent identity.
function variantSurgeRecords(v){
  const raw=Array.isArray(v?.surge)?v.surge:v?.surge?[v.surge]:[];
  const seen=new Set();
  return raw.filter(x=>x&&typeof x.id==='string'&&typeof x.name==='string'&&!seen.has(x.id)&&seen.add(x.id));
}
function variantSurgeCandidates(v){
  const spent=new Set(variantSurgeRecords(v).map(x=>x.id)),lineup=variantRoster(v);
  return SPORTS[v.sport].pos.filter(p=>!p.coach&&v.roster[p.id]&&!spent.has(v.roster[p.id].id)&&variantOptions(v.roster[p.id],lineup).length)
    .map(p=>v.roster[p.id]);
}
const VARIANT_ODDS_TABLE=[
  [],[100],[75,25],[55,35,10],[45,30,20,5],[35,30,20,12,3],
  [30,25,20,15,8,2],[28,24,19,14,9,5,1],[25,22,18,14,10,6,4,1]
];
// Owner request 2027-01-02 (GMAN): "all strongest forms in the game should have better odds. Like 20%".
// The strongest form still available comes up in at least this percentage of surges, for every character;
// one that already had better odds keeps them. The other forms give up their share in proportion.
// Near-equal strongest forms (see variantOdds) share it, so "a strongest form" has the 20% between them.
const STRONGEST_FORM_MIN=20;
// Owner request 2027-01-02 (GMAN): surge odds follow the power tiers chosen at setup. "If we are playing only god
// tier characters, anyone with a god tier variant should surge to it 100% of the time."
// A form is a long shot because it towers over the field. The fewer of the tiers below it are in play, the less it
// does: with all of them on the normal odds stand, with none of them on it is certain, and in between the chance
// climbs along a square curve (a God tier form at 20% goes 20, 29, 56, 100 as the tiers below it are switched off).
const SURGE_TIERS=['god','super','powered','normal'];
function surgeTierPressure(tier){
  if(typeof DA_TIER_FILTER==='undefined')return 0;
  const on=DA_TIER_FILTER.getActive();
  if(DA_TIER_FILTER.isAll(on))return 0;
  // Heroes without powers and No powers are one step here: both stand at the same height under everybody else.
  const inPlay=t=>t==='normal'?on.includes('hero')||on.includes('plain'):on.includes(t);
  if(SURGE_TIERS.every(t=>t===tier||!inPlay(t)))return 1;
  const below=SURGE_TIERS.slice(SURGE_TIERS.indexOf(tier)+1);
  return below.length?(below.filter(t=>!inPlay(t)).length/below.length)**2:0;
}
const surgeTierScaled=(percent,tier)=>percent+(100-percent)*surgeTierPressure(tier);
// Owner settings from the editing hub (docs/EDITING_HUB.md), one line per character, keyed
// 'pool:Name'. `pick` replaces the computed Variant Surge pick chances (percent per form name;
// renormalized over the forms still allowed in the lineup). `lands` replaces the single-form
// success chance for a form when it is the only one left. Anything not listed keeps the rule.
const VARIANT_ODDS_OVERRIDES={
};
function variantOddsOverride(base){
  if(!base)return null;
  return VARIANT_ODDS_OVERRIDES[(base.pool||'')+':'+(base.variantBase||base.n)]||null;
}
// A gameplay estimate, not a new canonical power audit. Explicit reviewed
// surgePower overrides can refine the ranking without editing the odds engine.
function variantPowerEstimate(base,form){
  if(Number.isFinite(form.surgePower))return form.surgePower;
  const delta=Object.entries(form.changes||{}).reduce((sum,[k,d])=>{
    const a=base.a[CAMPAIGN_ATTR_INDEX[k]];
    return Number.isFinite(a)?sum+Math.max(1,Math.min(99,a+d))-a:sum;
  },0);
  const ability=VARIANT_ABILITIES_API?.variantAbilityProfile(base,form);
  // Reuse the reviewed combat engine's Apex classification (including flagship
  // tier-4 forms such as Hellbat), rather than ranking solely by stat deltas.
  const combatApi=(typeof window!=='undefined'&&window.DA_BRAWL_COMBAT)||
    (typeof require==='function'?require('./brawl-combat.js'):null);
  const apex=ability?combatApi?.apexRankOf?.({...base,n:form.name,variantAbilities:ability},ability)||0:0;
  return delta/12+(Number(form.ratingBonus)||0)+(ability?Math.max(0,ability.tier-2)*2.5:0)+apex*8;
}
function variantOdds(base,lineup=null){
  const ranked=variantOptions(base,lineup).map(form=>({form,power:variantPowerEstimate(base,form)}))
    .sort((a,b)=>a.power-b.power||a.form.name.localeCompare(b.form.name));
  const n=ranked.length;
  if(!n)return [];
  const fallback=ranked.map((_,i)=>Math.exp(-3.2*i/Math.max(1,n-1)));
  const total=fallback.reduce((a,b)=>a+b,0);
  const weights=VARIANT_ODDS_TABLE[n]?.slice()||fallback.map(x=>100*x/total);
  // Near-equal forms share probability; do not invent large differences for ties.
  let strongest=0;
  for(let i=0;i<n;){
    let j=i+1;
    strongest=i;
    while(j<n&&ranked[j].power-ranked[i].power<=0.5)j++;
    const mean=weights.slice(i,j).reduce((a,b)=>a+b,0)/(j-i);
    for(let k=i;k<j;k++)weights[k]=mean;
    i=j;
  }
  // Move a group of forms to a share of the roll; the rest give up theirs in proportion.
  const raise=(inGroup,to)=>{
    const has=weights.reduce((n,w,i)=>n+(inGroup(i)?w:0),0);
    if(has<to&&has>0&&has<100-1e-9)for(let i=0;i<n;i++)weights[i]*=inGroup(i)?to/has:(100-to)/(100-has);
  };
  const isStrongest=i=>i>=strongest;
  raise(isStrongest,STRONGEST_FORM_MIN);
  if(n>1&&typeof DA_TIER_FILTER!=='undefined'&&!DA_TIER_FILTER.isAll(DA_TIER_FILTER.getActive())){
    // The highest power tier this character can reach, as a group.
    const tiers=ranked.map(e=>DA_TIER_FILTER.tierOf(surgeFormCandidate(base,e.form)));
    const top=SURGE_TIERS.find(t=>tiers.includes(t));
    raise(i=>tiers[i]===top,surgeTierScaled(weights.reduce((sum,w,i)=>sum+(tiers[i]===top?w:0),0),top));
    raise(isStrongest,STRONGEST_FORM_MIN);
  }
  const pick=variantOddsOverride(base)?.pick;
  if(pick&&n>1&&ranked.every(e=>Number.isFinite(pick[e.form.name]))){
    const sum=ranked.reduce((a,e)=>a+Math.max(0,pick[e.form.name]),0);
    if(sum>0)ranked.forEach((e,i)=>{weights[i]=100*Math.max(0,pick[e.form.name])/sum;});
  }
  return ranked.map((entry,i)=>({...entry,percent:weights[i],
    classification:entry.power<-.5?'Depowered':entry.power<=.5?'Lateral':entry.power<4?'Enhanced':entry.power<9?'Ascended':'God-tier'}));
}
// Owner request 2026-12-17 (GMAN): a character with exactly one surge form (after the power tier
// filter) no longer gets it every time. One rule for every character:
//  1. The form's power tier (data/power-tier-filter.js, the battle engine's own tiers) picks a
//     percentage range: the higher the tier, the lower the range.
//  2. Inside that range, the form's strength is ranked against every character and form in the
//     same tier (Battle Royale fit, the engine's strength measure); the stronger it ranks, the
//     closer the chance sits to the bottom of the range.
// Multi-form characters already risk a weaker form, so they always transform. A lone form that
// is not an upgrade (variantPowerEstimate <= 0.5: Lateral or Depowered) always lands, because a
// fizzle there would be a free escape from a downgrade.
// Ranges are [weakest in tier, strongest in tier], in percent. A lone form is also its character's strongest,
// so it never lands less often than STRONGEST_FORM_MIN (this lifts the strongest God tier forms, 10-19% before).
const SINGLE_FORM_SURGE_RANGES=Object.freeze({god:[30,10],super:[55,30],powered:[80,55],normal:[95,80]});
let SURGE_TIER_LADDER=null;
function surgeStrength(c){
  const pos=(SPORTS.brawl?.pos||[]).filter(p=>!p.coach&&!p.bench);
  return pos.length?Math.max(...pos.map(p=>fitIn('brawl',c,p))):0;
}
function surgeFormCandidate(base,form){return variantRoster({roster:{x:base},surge:[{id:base.id,name:form.name}]}).x;}
// Every identity in the full roster (all Mashup pools, every form), sorted by strength per tier.
// Built once; independent of the player's pool and tier settings so odds never shift between modes.
function surgeTierLadder(){
  if(SURGE_TIER_LADDER)return SURGE_TIER_LADDER;
  const ladder={god:[],super:[],powered:[],normal:[]};
  const forms=c=>CAMPAIGN_VARIANTS[c.pool+':'+(c.variantBase||c.n)]||[];
  for(const c of getCands('mashup')){
    ladder[DA_TIER_FILTER.tierOf(c)]?.push(surgeStrength(c));
    for(const f of forms(c)){const a=surgeFormCandidate(c,f);ladder[DA_TIER_FILTER.tierOf(a)]?.push(surgeStrength(a));}
  }
  for(const k in ladder)ladder[k].sort((a,b)=>a-b);
  return SURGE_TIER_LADDER=ladder;
}
// Rank (0 = weakest, 1 = strongest) of a strength among the tier, ties sharing the middle.
function surgeTierRank(list,strength){
  if(!list.length)return 0.5;
  let below=0,equal=0;
  for(const x of list){if(x<strength-1e-9)below++;else if(Math.abs(x-strength)<=1e-9)equal++;}
  return Math.max(0,Math.min(1,(below+equal/2)/list.length));
}
function singleFormSurgeDetail(base,entry){
  const lands=variantOddsOverride(base)?.lands?.[entry.form.name];
  if(Number.isFinite(lands))return {chance:Math.max(0,Math.min(100,Math.round(lands))),tier:null,rank:null,reason:'owner setting'};
  if(!(entry.power>0.5))return {chance:100,tier:null,rank:null,reason:'not an upgrade'};
  if(typeof DA_TIER_FILTER==='undefined'||typeof fitIn!=='function'||typeof getCands!=='function'||!SPORTS.brawl)
    return {chance:100,tier:null,rank:null,reason:'engine unavailable'};
  const form=surgeFormCandidate(base,entry.form);
  const tier=DA_TIER_FILTER.tierOf(form),range=SINGLE_FORM_SURGE_RANGES[tier]||SINGLE_FORM_SURGE_RANGES.normal;
  const rank=surgeTierRank(surgeTierLadder()[tier]||[],surgeStrength(form));
  const normal=Math.max(STRONGEST_FORM_MIN,Math.round(range[0]-rank*(range[0]-range[1])));
  return {chance:Math.round(surgeTierScaled(normal,tier)),tier,rank,reason:'tier range'};
}
function variantSurgeSuccessChance(base,odds=variantOdds(base)){
  if(odds.length!==1)return odds.length?100:0;
  return singleFormSurgeDetail(base,odds[0]).chance;
}
function useVariantSurge(v,targetId=null,seed='shared-variant'){
  if(v.status&&v.status!=='draft')return null;
  const options=variantSurgeCandidates(v);
  if(!options.length)return null;
  const rng=rngFrom(seed+':variant-target');
  const target=targetId?options.find(c=>c.id===targetId):options[Math.floor(rng()*options.length)];
  if(!target)return null;
  const odds=variantOdds(target,variantRoster(v));
  // Separate seeded stream, so multi-form rolls are unchanged by the fizzle check.
  if(rngFrom(seed+':variant-fizzle:'+target.id)()*100>=variantSurgeSuccessChance(target,odds)){
    // A fizzle spends the character's surge and leaves the base form in play.
    const record={id:target.id,name:target.n,fizzled:true};
    v.surge=[...variantSurgeRecords(v),record];
    return record;
  }
  const roll=rngFrom(seed+':variant-form:'+target.id)()*100;
  let sum=0;
  const chosen=odds.find(entry=>(sum+=entry.percent)>roll)||odds[odds.length-1];
  if(!chosen)return null;
  const record={id:target.id,name:chosen.form.name};
  v.surge=[...variantSurgeRecords(v),record];
  return record;
}
function variantForms(v){
  const byId=new Map(Object.values(v.roster).filter(Boolean).map(c=>[c.id,c]));
  return variantSurgeRecords(v).flatMap(record=>{
    if(record.fizzled)return [];
    const base=byId.get(record.id),form=base&&variantOptions(base).find(f=>f.name===record.name);
    return form?[{base,form}]:[];
  });
}
function variantForm(v){return variantForms(v)[0]||null;}
function variantRoster(v){
  const transforms=new Map(variantForms(v).map(x=>[x.base.id,x]));
  if(!transforms.size)return v.roster;
  const roster={...v.roster};
  for(const [slot,c] of Object.entries(roster)){
    const transform=transforms.get(c?.id);
    if(!transform)continue;
    const attrs=c.a.slice();
    for(const [k,delta] of Object.entries(transform.form.changes)){
      const i=CAMPAIGN_ATTR_INDEX[k];
      if(i!==undefined)attrs[i]=Math.max(1,Math.min(99,attrs[i]+delta));
    }
    const abilities=VARIANT_ABILITIES_API?.variantAbilityProfile(c,transform.form)||null;
    roster[slot]={...c,n:transform.form.name,a:attrs,variantBase:c.n,
      sig:abilities?{name:abilities.move,kind:abilities.kind}:c.sig,
      variantAbilities:abilities,
      variantRatingBonus:Math.max(0,Math.min(5,Number(transform.form.ratingBonus)||0))};
  }
  return roster;
}
// CPU can make the same risk/reward choice, with independent reproducible odds.
// A CPU surges when it gains on average, and always when the character was only offered for the form: in a God tier only
// game Hulk is there to become a God tier Hulk (DA_TIER_FILTER.allows), whatever the form does to the ratings.
function surgeWorthTaking(c,odds=variantOdds(c)){
  if(!odds.length)return false;
  if(typeof DA_TIER_FILTER!=='undefined'&&DA_TIER_FILTER.godOnly()&&!DA_TIER_FILTER.isGod(c))return true;
  return odds.reduce((n,x)=>n+x.power*x.percent/100,0)>0;
}
function cpuVariantRoster(sport,roster,seed){
  const v={sport,roster,surge:null,status:'draft'};
  for(const c of variantSurgeCandidates(v)){
    const odds=variantOdds(c,variantRoster(v));
    if(surgeWorthTaking(c,odds))useVariantSurge(v,c.id,seed);
  }
  return variantRoster(v);
}
// Historical Campaign entrypoints are adapters over the same power engine.
function campaignVariantOptions(c){return variantOptions(c);}
function campaignSurgeCandidates(v){return variantSurgeCandidates(v);}
function campaignUseVariantSurge(v,targetId=null){return useVariantSurge(v,targetId,campaignStageSeed(v));}
function campaignVariantForm(v){return variantForm(v);}
function campaignVariantRoster(v){return variantRoster(v);}
if(typeof module!=='undefined'&&module.exports){
  module.exports={CAMPAIGN_TACTICS,CAMPAIGN_VARIANTS,campaignStageSeed,campaignCombatSeed,campaignOpponentPool,campaignBuildOpponent,
    campaignChallengeCeiling,campaignFinalBossOpponent,campaignActiveAverage,campaignTeamVariety,campaignTacticalMatch,campaignVariantOptions,
    campaignUseVariantSurge,campaignVariantForm,campaignVariantRoster,variantOptions,variantOdds,variantSurgeSuccessChance,singleFormSurgeDetail,SINGLE_FORM_SURGE_RANGES,VARIANT_ODDS_OVERRIDES,variantSurgeRecords,variantSurgeCandidates,useVariantSurge,variantForm,variantForms,variantRoster,cpuVariantRoster};
}
