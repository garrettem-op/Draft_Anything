/* Battle Royale combat resolution.
 * Simulated exchanges are GAMEPLAY values, not canonical damage measurements.
 * v2 adds typed signature attacks, bounded resistances, Hellbat metabolic wear
 * and explainable per-fighter aggregates. Optional full trace is for debugging.
 */
(function(root) {
  'use strict';
  const KEYS=['spd','agi','str','siz','lep','end','tch','acc','ref','iq','clu','ldr'];
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  // Fights read skill ratings through the combat-transfer record: physical gifts count in
  // full, sporting skill only as far as it carries into a fight (data/brawl-combat-transfer.js).
  const transferApi=(root&&root.DA_COMBAT_TRANSFER)||
    (typeof module!=='undefined'&&module.exports?require('./brawl-combat-transfer.js'):null);
  const combatAttrs=c=>transferApi?.combatAttributes?.(c)||c?.a||[];
  const attr=(row,key)=>Number(combatAttrs(row.cand)[KEYS.indexOf(key)])||50;
  const active=score=>(score?.rows||[]).filter(r=>r.cand&&!r.pos.coach&&!r.pos.bench);
  const abilityApi=(root&&root.DA_BRAWL_ABILITY_API)||
    (typeof module!=='undefined'&&module.exports?require('./brawl-attack-profiles.js'):null);
  // Version 2: a character with no individual V1 combat profile may fight with a move from its research
  // record (data/option-c/research-moves.js, docs/option-c/RESEARCH_POWERS.md). Looked up at call time, so a
  // page without those files (Version 1) fights exactly as before. Precedence: an individual V1 profile
  // or reviewed form, then the researched move, then V1's generic derived attack (#691) as the floor.
  const researchFor=c=>{const api=root&&root.DA_RESEARCH_MOVES;return api&&typeof api.researchMoveOf==='function'?api.researchMoveOf(c):null;};
  const abilityFor=c=>{
    const own=abilityApi?.brawlAbilityOf?.(c)||null;
    if(own&&!own.derived)return own;
    return researchFor(c)||own;
  };
  const shieldFor=c=>abilityApi?.brawlShieldOf?.(c)||null;
  // Version 2: guards, weaknesses, a power barrier and fighting proficiency from the research record
  // (data/option-c/research-moves.js researchCombatOf). Null on a page without it, so V1 is unchanged.
  const researchCombatFor=c=>{const api=root&&root.DA_RESEARCH_MOVES;return api&&typeof api.researchCombatOf==='function'?api.researchCombatOf(c):null;};
  const researchRecordedFor=c=>{const api=root&&root.DA_RESEARCH_MOVES;return !!(api&&typeof api.researchRecordedOf==='function'&&api.researchRecordedOf(c));};
  const fateApi=()=>root&&root.DA_RESEARCH_MOVES&&typeof root.DA_RESEARCH_MOVES.duelOf==='function'?root.DA_RESEARCH_MOVES:null;
  const unionOf=(a,b)=>[...new Set([...(a||[]),...(b||[])])];
  // Version 2 fight rules (2026-11-27, docs/option-c/FIGHT_RULES.md) follow the research switch:
  // with ?researchPowers=0 every one of them is off and the engine is Version 1's.
  const fightRulesOn=()=>{const api=root&&root.DA_RESEARCH_MOVES;return !!(api&&typeof api.enabled==='function'&&api.enabled());};
  const researchIdFor=c=>{const api=root&&root.DA_RESEARCH_MOVES;return api&&typeof api.researchIdOf==='function'?api.researchIdOf(c):'';};
  const isMachine=c=>{
    const index=typeof CHARACTER_ABILITY_TAGS!=='undefined'?CHARACTER_ABILITY_TAGS:root&&root.CHARACTER_ABILITY_TAGS;
    const tags=c&&index&&index[c.pool]&&index[c.pool][c.variantBase||c.n];
    return Array.isArray(tags)&&tags.includes('robot-or-ai');
  };
  // Fight rule 8 (2026-11-29): support from the Reinforcement. A Reinforcement with the reviewed
  // 'heals-others' ability tag tends the side's most wounded fighter between exchanges.
  const hasReviewedTag=(c,tag)=>{
    const index=typeof CHARACTER_ABILITY_TAGS!=='undefined'?CHARACTER_ABILITY_TAGS:root&&root.CHARACTER_ABILITY_TAGS;
    const tags=c&&index&&index[c.pool]&&index[c.pool][c.variantBase||c.n];
    return Array.isArray(tags)&&tags.includes(tag);
  };
  const MEDIC_FIRST_ROUND=4,MEDIC_EVERY=4,MEDIC_SHARE=.08;
  // Fight rule 8 (extended 2026-11-30): what a Reinforcement does for the side, from reviewed evidence only.
  // One kind per Reinforcement, in this order: healing (the 'heals-others' tag, or field medicine in the
  // record's support), shielding (a documented power barrier), extraction ('teleports-others' or 'portals'),
  // control ('mind-control'), a telepathic link ('telepathy'), analysis ('inventor' with Game IQ 90, or
  // coordination in the record's support). None of them uses dice.
  const SUPPORT=Object.freeze({shieldEvery:4,shieldFirst:2,shieldPool:30,shieldCap:60,extractShare:.15,
    controlFirst:3,controlEvery:4,linkHit:.03,analysis:1.05});
  const supportApi=()=>{const api=root&&root.DA_RESEARCH_MOVES;return api&&typeof api.researchSupportOf==='function'?api:null;};
  function supportOf(c){
    if(!c)return null;
    const text=(supportApi()?.researchSupportOf(c)||[]).join(' ');
    if(hasReviewedTag(c,'heals-others')||/\b(medic\w*|medicine|sutur\w*|surger\w*|heal\w*)\b/i.test(text))return 'healing';
    const sh=shieldFor(c)||researchCombatFor(c)?.shield||null;
    // A cast barrier (telekinetic, magical, the Force, a Lantern construct) can cover an ally; a suit's or armour's
    // energy shield is personal.
    if(sh&&['telekinetic','magical','force'].includes(sh.kind)&&!/\b(suit|armou?r|generator|belt|gauntlet|harness|device)\b/i.test(String(sh.feat||'')))return 'shielding';
    if(hasReviewedTag(c,'teleports-others')||hasReviewedTag(c,'portals'))return 'extraction';
    if(hasReviewedTag(c,'mind-control'))return 'control';
    if(hasReviewedTag(c,'telepathy'))return 'link';
    const iq=Number(combatAttrs(c)[KEYS.indexOf('iq')])||0;
    if((hasReviewedTag(c,'inventor')&&iq>=90)||/\b(coordinat\w*|operations|intelligence|oracle)\b/i.test(text))return 'analysis';
    return null;
  }
  // A power that takes the opponent out of the fight instead of wounding (mind control, enchanted
  // sleep, petrification, a killing gaze). The chance per landed use follows the reviewed tier and the
  // two wills; a matching guard, a high-order ward, a combat rank or an equal power of the same type
  // each cut it, and a machine has no mind to take.
  function overcomeChance(f,target,p,proven=false){
    if(target.machine&&p.domain!=='magic')return 0;
    let chance=clamp(.30+.20*(p.tier-3)+.006*(f.will-target.will),.05,.85);
    if(target.guard.includes(p.domain))chance*=.35;
    if(target.weakTo.includes(p.domain))chance=Math.min(.9,chance*1.3);
    // A power the records show working on this exact opponent (fight rule 10) is not cut by its ward or rank.
    if(target.wardHp>0&&!proven)chance*=.5;
    if(combatRank(target)&&!proven)chance*=.15;
    const tp=target.ability;
    if(tp&&tp.domain===p.domain&&tp.tier>=p.tier)chance*=.5;
    return chance;
  }
  // Rare, reviewed transformations must feel qualitatively different from a
  // mild stat boost. Tier-5 forms and feat-reviewed flagship forms are Apex;
  // other reviewed tier-4 forms are Empowered. Baseline characters and
  // unreviewed variants do not silently inherit this power.
  const FLAGSHIP_FORMS=new Set([
    'dc:Hellbat Armor Batman',
    'mcu:World Breaker Hulk','mcu:Titan Hulk','mcu:Immortal Hulk',
    'mcu:Dark Phoenix','mcu:Phoenix Force Jean Grey',
    'mcu:Cosmic Spider-Man (Captain Universe)','mcu:The Void (Sentry)',
    'mcu:Death Seed Sentry','mcu:Herald of Thunder Thor',
    'mcu:King Thor','mcu:King Thanos','mcu:Silver Surfer Black',
    'dc:Parallax Hal Jordan','dc:White Lantern Hal Jordan',
    'dc:Red Death Batman','games:Super Sonic',
    'games:Super Shadow','games:Dreamy Bowser',
    'games:Fierce Deity Link','games:Safer Sephiroth',
    'games:The Lich King','toons:Spinach-Powered Popeye','games:Fury Bowser'
  ]);
  function apexRankOf(c,ability){
    if(!c?.variantAbilities||!ability)return 0;
    if(ability.tier>=5||FLAGSHIP_FORMS.has(String(c.pool)+':'+String(c.n)))return 2;
    return ability.tier>=4?1:0;
  }

  // Power classification is independent of selected-form action/HP bonuses.
  // The V1 typed atlas exposes one active signature domain; do not infer
  // additional cosmic capabilities from a name, stat score, or Apex label.
  const HIGH_ORDER_DOMAINS=new Set(['cosmic','magic','reality','time','elemental']);
  function highOrderPower(p){
    return !!p&&p.tier>=4&&HIGH_ORDER_DOMAINS.has(p.domain);
  }
  // Reviewed exact identities: intrinsic power is not a transformation.
  // Numeric values are bounded editorial arena calibration, not canonical feats.
  // Require a reviewed high-order kit and never inherit from a base identity.
  const INTRINSIC_POWER=Object.freeze({
    'dc:Perpetua': [2,900,2.9],
    'dc:Anti-Monitor': [2,800,2.75],
    'dc:Mister Mxyzptlk': [2,730,2.7],
    'dc:Lucifer Morningstar': [2,730,2.7],
    'dc:Doctor Manhattan': [2,730,2.7],
    'dc:The Spectre': [2,730,2.7],
    'dc:Trigon': [2,730,2.7],
    'mcu:Franklin Richards': [2,730,2.7],
    'mcu:Galactus': [2,730,2.7],
    "mcu:Arishem the Judge": [2,730,2.7],
    "mcu:Tiamut the Dreaming Celestial": [1,570,2.3],
    "mcu:Eson the Searcher": [1,570,2.3],
    "mcu:Exitar the Exterminator": [2,730,2.7],
    "mcu:Nezarr the Calculator": [1,570,2.3],
    "mcu:Ziran the Tester": [1,570,2.3],
    'mcu:Odin': [1,570,2.3],
    'mcu:The Watcher': [1,570,2.3],
    // Owner ruling 2026-11-27: rank 1, not 2. Cosmic standing above Dream, but no fighting feats.
    'dc:Death of the Endless': [1,570,2.3],
    'lotr:Morgoth (Melkor)': [1,570,2.3]
  });
  function intrinsicPowerOf(c,ability){
    if(!c||c.variantBase||c.variantAbilities||!highOrderPower(ability))return null;
    const rec=INTRINSIC_POWER[String(c.pool)+':'+String(c.n)];
    return rec&&ability.tier>=rec[0]+3?{rank:rec[0],hp:rec[1],multiplier:rec[2]}:null;
  }
  const combatRank=f=>Math.max(f.apexRank||0,f.intrinsicRank||0);
  // An intrinsic-rank fighter (not an Apex form) facing a high-order supernatural fighter without a rank.
  // Against an unranked high-order peer, only a quarter of a rank's bonus HP counts (owner choice,
  // 2026-11-27: reduce rank HP against near-peers). Editorial calibration: a tier-5 entity should be
  // generally favored over a tier-4 cosmic being, not certain to win. Applied as extra incoming damage
  // from those attackers, so conventional fighters and ranked or Apex opponents still face the full HP.
  const PEER_RANK_HP_DISCOUNT=0.75;
  const unrankedHighOrderPeer=(f,o)=>!!f?.intrinsicRank&&!f.apexRank&&highOrderPower(f.ability)&&
    highOrderPower(o?.ability)&&!combatRank(o);
  function powerInteraction(attacker,target,signature){
    const a=highOrderPower(attacker.ability),b=highOrderPower(target.ability);
    // Comparable supernatural kits resolve through ordinary typed guards,
    // weaknesses, pierce and existing power-tier scaling, not form status.
    const peerSignature=!!signature&&a&&b;
    let counterMultiplier=1;
    if(signature&&a&&target.apexRank&&!b){
      // Preserve the established cosmic counter against conventional forms.
      // Already-enhanced attacks need a smaller multiplier to avoid stacking
      // the entire baseline counter on top of the existing 2.3/2.7x attack.
      counterMultiplier=combatRank(attacker)?1.25+.25*(attacker.ability.tier-4):3+(attacker.ability.tier-4);
    }
    const baselineGuard=attacker.apexRank&&!a&&!target.apexRank&&b&&
      ['cosmic','magic','reality'].includes(target.ability.domain) ? .50 : 0;
    // Intrinsic rank (#676) gives cosmic entities parity with Apex forms. Against a high-order
    // supernatural peer that has no rank, the typed kits (tier, pierce, guards) decide: the rank's
    // attack multiplier does not stack on top of a tier advantage the kit already encodes.
    const peerScale=unrankedHighOrderPeer(attacker,target)?1/(attacker.combatMultiplier||1):1;
    const rankHp=Number(target?.intrinsicHp)||0,maxHp=Number(target?.maxHp)||0;
    const hpScale=unrankedHighOrderPeer(target,attacker)&&rankHp>0&&maxHp>PEER_RANK_HP_DISCOUNT*rankHp
      ?maxHp/(maxHp-PEER_RANK_HP_DISCOUNT*rankHp):1;
    return {counterMultiplier,baselineGuard,peerSignature,peerScale,hpScale};
  }

  // Strength and demonstrable offensive technique matter; speed alone is
  // not striking power. Reviewed powers provide an alternative to muscle.
  // An ordinary human body ('No Powers Allowed' trait) has to land its strength on a resisting
  // opponent, so strength counts only alongside fighting skill. A beyond-human body, or a
  // reviewed power, is itself the weapon and needs no formal training.
  const hasOrdinaryBody=c=>typeof campaignTraitAllowed==='function'&&!!campaignTraitAllowed(c,'mortal');
  function offensiveCredibility(c){
    const ca=combatAttrs(c);
    const a=k=>Number(ca[KEYS.indexOf(k)])||50;
    const p=abilityFor(c);
    const skill=.60*a('tch')+.40*a('acc');
    const force=hasOrdinaryBody(c)?.45*a('str')+.55*skill:a('str');
    return clamp(Math.max(force,skill,p?45+11*p.tier:0)/85,.45,1);
  }
  // Speed and raw power are both ways of fighting only to the extent they can be delivered.
  function speedDpsFit(c,fit){
    return fit*(.68+.32*offensiveCredibility(c));
  }
  // Explicit arena tactics are editorial gameplay interpretations, not
  // canonical numeric feats. Forms must be listed independently of base kits.
  const TACTICS=Object.freeze({
    'dc:Darkseid':{signature:'backline'},
    'dc:Infinite Frontier Darkseid':{signature:'backline'},
    'toons:Marvin the Martian':{signature:'random'},
    'dc:Joker':{signature:'lowestHp'},
    'dc:Murder Machine Batman':{mark:true},
    'dc:Doomsday':{shortRange:true,taunt:true},
    'lotr:Tulkas':{shortRange:true},
    'dc:Wonder Woman':{intercept:true},
    'dc:Hellbat Armor Batman':{intercept:true},
    'mcu:Abomination':{shortRange:true}
  });
  const tacticsFor=c=>TACTICS[String(c.pool)+':'+String(c.n)]||{};
  // Exact selected form + active move. Magnitudes are arena tuning values.
  const MOVE_EFFECTS=new Map([
    ["dc:Superman|Kingdom Come Superman|Precision heat vision","backline"],
    ["dc:Batman|Red Death Batman|Red Death Speed Blitz","haste"],
    ["dc:Black Canary|Canary Cry sonic blast","area"],
    ["dc:Supergirl (Kara Zor-El)|Heat vision","backline"],
    ["dc:Power Girl|Heat Vision","backline"],
    ["dc:General Zod|Heat vision","backline"],
    ["dc:Jon Kent|Heat vision beams","backline"],
    ["dc:Anti-Monitor|Antimatter wave","area"],
    ["dc:Perpetua|Multiversal creation surge","area"],
    ["lotr:Smaug|Torrents of dragon-fire","area"],
    ["lotr:Glaurung|Torrential fire-breath","area"],
    ["lotr:Ancalagon the Black|Devastating dragon-fire","area"],
    ["lotr:Ossë|Summoning violent tempests and massive…","area"],
    ["harrypotter:Norbert (Norberta)|Fire breath","area"],
    ["toons:Uncle Iroh|Explosive concussive fire blasts","splash"],
    ["games:Bowser|Giga Bowser|Colossal fire breath","area"],
    ["games:Bowser|Dry Bowser|Blue fire breath","area"],
    ["games:Spyro|Fire breath","area"],
    ["games:Alduin|Fire Breath shout","area"],
    ["dc:The Flash (Barry Allen)|Future Flash (Barry Allen)|Lethal Speed Force lightning strikes","haste"],
    ["dc:Reverse-Flash (Eobard Thawne)|Negative Speed Force lightning","haste"],
    ["dc:Krypto|Super-bark shockwaves","area"],
    ["harrypotter:Credence Barebone|Obscurus destructive energy wave","area"],
    ["harrypotter:Obscurus|Destructive energy shockwaves","area"],
    ["mcu:Hulk|World Breaker Hulk|World Breaker Shockwave","area"],
    ["mcu:Hulk|Green Scar Hulk|Calculated shockwave stomps","area"],
    ["mcu:Makkari|Sonic boom shockwaves","area"],
    ["mcu:Druig|Mass mind control","control"],
    ["games:Knuckles|Hyper Knuckles|Wall-Glitch Earthquake Shockwave","area"],
    ["games:Dante|Sin Devil Trigger Dante|Demonic shockwaves","area"],
    ['dc:The Flash (Barry Allen)|Speed Force lightning throws','haste'],
    ['dc:The Flash (Wally West)|Kinetic energy theft','haste'],
    ['dc:Zoom (Hunter Zolomon)|Time-dilation punches','haste'],
    ['dc:Darkseid|Omega Beams','backline'],
    ['games:Bowser|Fire breath','area'],
    ['mcu:Xu Wenwu|Ten Rings energy shockwaves','area'],
    ['muppets:Crazy Harry|Detonation charges','splash'],
    ['harrypotter:Seamus Finnigan|Pyrotechnics and explosive charms','splash'],
    ['mcu:Juggernaut|Unstoppable charge','trample'],
    ['dc:Gorilla Grodd|Mind control and telepathic domination','control'],
    ['pokemon:Zubat|Confuse Ray','confusion'],
    ['mcu:Cassandra Nova|Mind control and persuasion','control'],
    ['harrypotter:Madam Poppy Pomfrey|Spellcasting','heal']
  ]);
  function moveEffect(c,ability){
    const identity=c.variantBase?c.variantBase+'|'+c.n:c.n;
    return MOVE_EFFECTS.get(c.pool+':'+identity+'|'+ability?.move);
  }
  // Adjacent slots in the five-position formation, including across the two ranks.
  const NEIGHBOURS={tk1:['tk2','d1','d2'],tk2:['tk1','d2','d3'],
    d1:['tk1','d2'],d2:['tk1','tk2','d1','d3'],d3:['tk2','d2']};
  const LEFT_ORDER=['tk1','tk2','d1','d2','d3'];
  const RIGHT_ORDER=['tk2','tk1','d3','d2','d1'];
  const LANE_SLOTS=new Set(LEFT_ORDER);
  function laneTarget(attacker,targets){
    const priority=attacker.position==='tk2'||attacker.position==='d3'?RIGHT_ORDER:LEFT_ORDER;
    return priority.map(pos=>targets.find(t=>t.position===pos)).find(Boolean)||targets[0];
  }
  function formationTarget(attacker,targets,rng,mode='lane',forced=null){
    const living=targets.filter(t=>t.hp>0);
    if(!living.length)return null;
    if(forced&&living.includes(forced))return forced;
    if(mode==='random')return living[Math.floor(rng()*living.length)]||living[0];
    if(mode==='lowestHp')return living.slice().sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp||String(a.id).localeCompare(String(b.id)))[0];
    if(mode==='backline'){
      const rear=living.filter(t=>!t.tank);
      if(rear.length)return laneTarget(attacker,rear);
    }
    return laneTarget(attacker,living);
  }
  function rangeBlocked(attacker,allies){
    return !!attacker.tactics.shortRange&&!attacker.tank&&allies.some(t=>t.tank&&t.hp>0);
  }
  function formationOverrides(fighters,round){
    const marks=new Map(),taunts=new Map(),intercepted=new Set();
    for(let side=0;side<2;side++){
      const own=fighters[side].filter(f=>f.hp>0).sort(byIdentity);
      const enemy=fighters[1-side].filter(f=>f.hp>0);
      // One-round windows every three rounds; no permanent hard lock.
      if((round-1)%3===0){
        const taunter=own.find(f=>f.tactics.taunt&&f.tank);
        if(taunter)taunts.set(side,taunter);
        const marker=own.find(f=>f.tactics.mark);
        if(marker){
          const ally=own.filter(f=>f!==marker).sort((a,b)=>b.attack-a.attack||byIdentity(a,b))[0];
          const target=enemy.find(f=>f.position===marker.position);
          if(ally&&target)marks.set(ally,target);
        }
      }
    }
    return {marks,taunts,intercepted};
  }
  function fighter(row,side) {
    const tank=!!row.pos.tank;
    const a=k=>attr(row,k);
    const storedFit=clamp(Number(row.fit)||50,1,165);
    // A documented weapon or fighting technique carries the blow: it sets a floor under raw strength.
    const research=researchCombatFor(row.cand);
    const proficiency=research?.proficiency||null;
    // Version 2 (2026-11-27): between signature uses a power user strikes with a lesser use of the power,
    // not with bare hands, so a non-physical signature sets a floor under Strength by its tier
    // (65/75/85/95/99). Physical-delivery signatures (melee, tech, toxin) still strike with the body.
    const strikePower=abilityFor(row.cand);
    // (Fight rule 6: a tier-1 research move is a minor gadget or trainee's trick. It is used on its cadence,
    // but it does not replace how its owner fights between uses.)
    const minorGadget=fightRulesOn()&&strikePower&&strikePower.origin==='research'&&strikePower.tier<=1;
    const powerStrike=strikePower&&!minorGadget&&!['melee','toxin','tech','physical'].includes(strikePower.domain)?Math.min(99,55+10*strikePower.tier):0;
    // Version 2 fight rules: a reviewed melee signature is tied to a feat, so like a power it carries the
    // blow between signature uses (the same floor by tier), and for a beyond-human body it stands for
    // strength above the 1-99 scale (8 points per tier above the standard). Landing a blow is fighting
    // skill, not ball skill: documented proficiency or a reviewed melee signature sets a floor under Accuracy.
    const rulesOn=fightRulesOn();
    // Reviewed means an individual profile or a research move with a reviewed tier, never the generic attack.
    const meleeSig=rulesOn&&strikePower&&strikePower.domain==='melee'&&!strikePower.derived&&(strikePower.origin!=='research'||strikePower.tierReviewed)?strikePower:null;
    const meleeStrike=meleeSig?Math.min(99,55+10*meleeSig.tier):0;
    // Version 2 fight rule 6 (2026-11-29): the body. Durability is the body's own toughness, read from the
    // research record (hardy 1, superhuman 2, extreme 3), not from Size or Strength. For a researched
    // character a beyond-human body tier needs documented durability; cartoons and Muppets keep their own
    // resilience models, and an unresearched character keeps the Version 1 reading.
    let toon=null,muppet=null;
    if(typeof toonForceOf==='function')toon=toonForceOf(row.cand);
    if(typeof muppetForceOf==='function')muppet=muppetForceOf(row.cand);
    const ordinaryBody=hasOrdinaryBody(row.cand);
    const formulaTier=a('str')>=90&&a('end')>=85&&!ordinaryBody?3:a('str')>=75&&a('end')>=70?2:1;
    const bodyRule=rulesOn&&!toon&&!muppet&&researchRecordedFor(row.cand);
    const durability=bodyRule?research?.durability||null:null;
    const dur=durability?durability.rank:0;
    const physicalTier=!bodyRule?formulaTier:dur===3?3:dur===2?Math.max(2,formulaTier):Math.min(2,formulaTier);
    const beyondHuman=bodyRule?physicalTier===3&&a('str')>=90:a('str')>=90&&a('end')>=85&&!ordinaryBody;
    const overflow=meleeSig&&beyondHuman?8*Math.max(0,meleeSig.tier-2):0;
    // Fight rule 4 (2026-11-30): skill and strength combine. A documented weapon or technique carries the blow
    // for a lighter fighter; a strong one also puts part of the strength above an average build behind it.
    const skilledStr=proficiency?proficiency.strike+(rulesOn?STRENGTH_BEHIND_SKILL*Math.max(0,a('str')-AVERAGE_BUILD):0):0;
    // Cartoon physics is a power too: a profiled cartoon's gags land and arrive by that power, scaled by how
    // much of the profile is combat-relevant (the same gate as its resilience). Rules 3, 4 and 7 gave skill
    // and powers these floors; without one, cartoon physics fell behind them.
    const toonGate=toon?(Number.isFinite(toon.combatGate)?toon.combatGate:1):0;
    const toonSkill=rulesOn&&toon?.dimensions?Math.round(60+35*toonGate*((Number(toon.dimensions.comedy)||0)+(Number(toon.dimensions.body)||0))/198):0;
    const aim=rulesOn?Math.max(proficiency?proficiency.aim||0:0,meleeSig?Math.min(97,72+6*meleeSig.tier):0,toonSkill):0;
    // The same gags carry the blow (an anvil does not need a strong arm), as a weapon does for a trained fighter.
    const strikeStr=Math.max(a('str'),skilledStr,powerStrike,meleeStrike,TOON_STRIKE*toonSkill)+overflow;
    const acc=Math.max(a('acc'),aim);
    // A tough body takes blows like a bigger one: documented durability sets a floor under Size here.
    // Size is mass, not toughness: where a character's ratings were earned outside combat (the
    // combat-transfer record), Size above an average build counts only in part toward taking blows.
    const toughShare=rulesOn?Number(transferApi?.combatTransfer?.(row.cand)?.toughness??1):1;
    const mass=toughShare<1&&a('siz')>AVERAGE_BUILD?AVERAGE_BUILD+toughShare*(a('siz')-AVERAGE_BUILD):a('siz');
    const frame=dur?Math.max(mass,65+10*dur):mass;
    // The role fit was scored with the stored Accuracy; give it the same floor through this slot's own weight.
    const weights=row.pos&&(row.pos.w||row.pos.weights)||null;
    const weightSum=weights?Object.values(weights).reduce((s,v)=>s+(Number(v)||0),0):0;
    // The same goes for Size where the slot's own weights read it as toughness (the Tank slots).
    const fit=clamp(storedFit+(weightSum&&weights.acc?(acc-a('acc'))*weights.acc/weightSum:0)
      +(weightSum&&weights.siz&&row.pos.tank?(frame-a('siz'))*weights.siz/weightSum:0),1,165);
    // Fight rule 7 (2026-11-29): delivery. How fast a blow arrives is weapon or power skill, not footspeed:
    // documented proficiency, a reviewed melee signature or a power sets the same floor under the speed and
    // reflexes that go into striking power, and under the Speed that decides who acts first and whether the
    // blow outpaces its target. Evasion (being hit) still reads the stored Agility and Reflexes.
    const deliver=rulesOn?Math.max(aim,powerStrike):0;
    const dSpd=Math.max(a('spd'),deliver),dRef=Math.max(a('ref'),deliver);
    const power=.44*strikeStr+.18*acc+.16*dSpd+.12*dRef+.10*a('iq');
    const armor=.34*a('end')+.21*frame+.23*a('str')+.13*a('ref')+.09*a('agi');
    // Rating/fit already account for signature team support, selected variants,
    // ToonForce/MuppetForce and registered exceptional-power bonuses.
    const attack=9+.31*power+.32*fit+.10*dSpd;
    const c=row.cand;
    const ability=abilityFor(c);
    const apexRank=apexRankOf(c,ability);
    const apexHp=apexRank===2?730:apexRank?570:0;
    const intrinsic=intrinsicPowerOf(c,ability);
    const intrinsicRank=intrinsic?.rank||0;
    const intrinsicHp=intrinsic?.hp||0;
    const combatMultiplier=Math.max(intrinsic?.multiplier||1,apexRank===2?2.7:apexRank?2.3:1);
    // High-order magic/reality/cosmic entities bring limited protective power
    // even when their human/child physical stats are unexceptional. This is a
    // depleted gameplay ward, not an assertion of literal invulnerability.
    // Version 2 (2026-11-27): tier-4+ psychic power (Omega-level telekinesis or telepathy) is as
    // high-order as tier-4 elemental power, so it brings the same finite ward and damage floor.
    const wardHp=ability&&ability.tier>=4&&
      ['reality','cosmic','magic','elemental','psychic'].includes(ability.domain)
      ?Math.round(26*ability.tier):0;
    const armorHp=ability?.armorHp||0;
    // Worn armour named in the research record turns a share of physical blows where no individual kit does.
    const armorPhysicalGuard=ability?.armorPhysicalGuard||0;
    const wornArmor=rulesOn&&research?.armor?research.armor.guard:0;
    // A documented power shield: a separate, depleting barrier (see brawlShieldOf).
    // An individual V1 shield entry wins; otherwise the barrier named in the research record.
    const shield=shieldFor(c)||research?.shield||null;
    const maxHp=Math.round(130+1.30*a('end')+.62*a('str')+
      .58*frame+.24*fit+(tank?64:0)+wardHp+Math.max(apexHp,intrinsicHp)+armorHp+.62*overflow);
    // A physical combat tier is distinct from magic/reality technique tiers.
    // This reduces conventional blows against opponents with established
    // extreme bodies without accidentally ranking all cosmic spells as fists.
    // Tier 3 is an extreme, beyond-human body. A character the game classifies as having an
    // ordinary human body ('No Powers Allowed' trait) tops out at tier 2 however strong they
    // are for a human: an athlete's or warrior's 95 Strength is not invulnerable physiology.
    // (Version 2 reads the body tier from documented durability: see fight rule 6 above.)
    // An extreme body guards one tier above the scale; a body that is both extreme (or strong above the
    // scale) and super-strong also strikes there, so such bodies can still hurt each other.
    const guardTier=dur===3?4:physicalTier;
    const strikeTier=physicalTier+(bodyRule&&physicalTier===3&&a('str')>=90&&(dur===3||overflow>0)?1:0);
    // Anticipation named in the record: a fighter who reads the blow before it lands is harder to hit.
    const dodge=rulesOn&&research?.evasion?research.evasion.dodge:0;
    // Do not translate tank resilience / defensive ToonForce fit into strike
    // damage. Speed remains useful in initiative, accuracy and evasion.
    const credibility=offensiveCredibility(c);
    const attackFit=toon?Math.min(fit,99*credibility):fit;
    const strike=toon?9+.31*power+.32*attackFit+.10*dSpd*credibility:attack;
    const offenseScale=toon?.dimensions?(.65+.35*credibility):1;
    return {
      id:c.id,name:c.n,position:row.pos.id,side,tank,
      shield,shieldHp:shield?shield.pool:0,shieldAbsorbed:0,
      guard:unionOf(ability?.guard,research?.guard),weakTo:unionOf(ability?.weakTo,research?.weakTo),proficiency,powerStrike,
      prophecy:rulesOn?fateApi()?.prophecyOf(c)||null:null,protection:rulesOn?fateApi()?.protectionOf(c)||null:null,
      women:rulesOn&&typeof campaignTraitAllowed==='function'&&!!campaignTraitAllowed(c,'women'),archetype:c.archetype||'',
      ability,effect:rulesOn?moveEffect(c,ability):null,tactics:tacticsFor(c),physicalTier,guardTier,strikeTier,dodge,durability,ordinaryBody,wardHp,apexRank,apexHp,armorHp,armorPhysicalGuard,intrinsicRank,intrinsicHp,combatMultiplier,
      attack:strike*offenseScale*combatMultiplier,armor,fit,maxHp,hp:maxHp,credibility,attackFit,
      accuracy:acc,focus:a('iq'),speed:a('spd'),strikeSpeed:dSpd,reflex:a('ref'),agility:a('agi'),
      will:.5*a('iq')+.5*a('clu'),machine:rulesOn&&isMachine(c),researchId:rulesOn?researchIdFor(c):'',
      counters:rulesOn&&research?.counters?research.counters:[],parry:rulesOn&&proficiency?proficiency.parry||0:0,
      gapSkill:rulesOn&&proficiency?proficiency.gap||0:0,wornArmor,meleeSigTier:meleeSig?meleeSig.tier:0,aim,overflow,finishers:0,rulesOn,
      toon,muppet,skillDomain:transferApi?.combatTransfer?.(c)?.domain||'combat',
      dmg:0,abs:0,mit:0,overkill:0,kos:0,attacks:0,hits:0,
      powerUses:0,powerDmg:0,wear:0,roundsAlive:0,receivedHits:0,koRound:0,
      rangeSkips:0,intercepts:0,redirected:0,hitChanceSum:0,koBy:'',
      targets:Object.create(null)
    };
  }
  function defense(f) {
    const t=f.toon?.dimensions;
    const m=f.muppet?.dimensions;
    // Scaled by how much of the profile's cartoon physics is combat-relevant (toonForceCombatGate).
    const gate=Number.isFinite(f.toon?.combatGate)?f.toon.combatGate:1;
    const toonBlock=t?gate*Math.min(20,5+13*(Number(t.resilience)||0)/99+2*(Number(t.body)||0)/99):0;
    const muppetBlock=m?Math.min(8,3+5*(Number(m.resilience)||0)/99):0;
    return 6+.18*f.armor+.052*f.fit+toonBlock+muppetBlock;
  }
  // Identity ordering decouples seeded initiative and target draws from
  // equivalent roster slots. Position still determines tank status.
  const byIdentity=(a,b)=>String(a.id).localeCompare(String(b.id));
  function pickTarget(targets,rng) {
    // Tanks reliably draw more attacks, but don't monopolize targets.
    const weights=targets.map(f=>f.tank?2.2:1);
    const sum=weights.reduce((a,b)=>a+b,0);
    let roll=rng()*sum;
    for(let i=0;i<targets.length;i++){roll-=weights[i];if(roll<0)return targets[i];}
    return targets[targets.length-1];
  }
  // A fixed private stream for the form probes (mulberry32), so the game's own dice are untouched.
  const FORM_PROBE_SEEDS=[0x2545f491,0x6c8e9cf5];
  const probeRng=seed=>{let t=seed>>>0;return()=>{t=(t+0x6d2b79f5)>>>0;let x=Math.imul(t^(t>>>15),1|t);x^=x+Math.imul(x^(x>>>7),61|x);return((x^(x>>>14))>>>0)/4294967296;};};
  // Log spread of an even fight's form draw, and the probe margin at which it fades to none.
  // Calibrated in docs/option-c/FIGHT_RULES.md.
  const FORM_SPREAD=.6,FORM_FADE=.6;
  // Fight rule 6: what an extreme body turns of a lesser body's blow, beyond the ordinary step per tier.
  const GAP_EXTREME=0,GAP_CAP_EXTREME=.45;
  const AVERAGE_BUILD=70,STRENGTH_BEHIND_SKILL=.4,PROPHECY_DOUBT=.75,TOON_STRIKE=.9;
  const formSpread=()=>FORM_SPREAD,formFade=()=>FORM_FADE;
  function resolveBrawlCombat(A,B,effectiveRatings,rng,options={}) {
    const teams=[A,B];
    const fighters=teams.map((t,i)=>active(t).map(row=>fighter(row,i)));
    // Only the actual five-position board (including short-handed subsets)
    // has lane geometry. Custom/legacy fixtures retain weighted targeting.
    const formation=fighters.every(team=>team.every(f=>LANE_SLOTS.has(f.position)));
    if(!fighters[0].length||!fighters[1].length)
      throw new Error('Battle Royale requires fighters on both teams');
    if(typeof rng!=='function')throw new Error('Battle Royale requires a seeded RNG');
    // Version 2: form on the day (docs/option-c/FIGHT_RULES.md, rule 5). Each fighter's damage for this
    // fight is scaled once by a draw centred on 1, so near-equals split their fights and upsets happen.
    // The size of the swing follows how close the fight is: two private probe fights with no form, on
    // their own fixed random stream (never the game's), measure the margin; a mismatch gets almost none.
    // Drawn only while the research switch is on.
    if(!options.probe&&fighters.some(team=>team.some(f=>f.rulesOn))){
      let margin=0;
      for(const seed of FORM_PROBE_SEEDS){
        const r=resolveBrawlCombat(A,B,effectiveRatings,probeRng(seed),{probe:true});
        margin+=r.probeMargin/FORM_PROBE_SEEDS.length;
      }
      // Full swing for an even fight, none once one side would finish with 60% more of its health left.
      const closeness=clamp(1-Math.abs(margin)/formFade(),0,1);
      const spread=formSpread()*closeness;
      for(const team of fighters)for(const f of team){
        const z=(rng()+rng()+rng()-1.5)*2;
        f.form=Math.exp(spread*z);
        f.formSpread=spread;
      }
    }
    const support=teams.map((t,i)=>{
      const base=Number(t.rating)||70;
      const effective=Number(effectiveRatings?.[i]);
      const delta=Number.isFinite(effective)?effective-base:0;
      const teamSupport=clamp(base/80,.78,1.24);
      return clamp(teamSupport*(1+.018*delta),.70,1.35);
    });
    // Event log is opt-in to avoid retaining hundreds of events per game in seasons.
    const events=options.trace?[]:null;
    // Keep only consequential, real exchanges for the story. Full debug traces
    // remain opt-in, and season storage is bounded independently of fight length.
    const storyFirst=[null,null],storyBig=[null,null],storyPower=[null,null],storyKOs=[];
    let storyGuard=null,storySeq=0;
    const names=fighters.map(team=>new Map(team.map(f=>[f.id,f.name])));
    const log=event=>{
      if(events&&events.length<1500)events.push(event);
      if(event.type!=='hit')return;
      const {side,round,move,domain,incoming,absorbed,prevented,hp,ko,targeting}=event;
      const beat={seq:storySeq++,round,side,attacker:names[side].get(event.attacker),
        target:names[event.friendlyFire?side:1-side].get(event.target),move,domain,incoming,absorbed,prevented,hp,ko,targeting};
      if(!storyFirst[side])storyFirst[side]=beat;
      if(!storyBig[side]||incoming>storyBig[side].incoming)storyBig[side]=beat;
      if(move!=='Standard attack'&&(!storyPower[side]||incoming>storyPower[side].incoming))storyPower[side]=beat;
      if(targeting==='intercept'&&!storyGuard)storyGuard=beat;
      if(ko)storyKOs.push(beat);
    };
    // Rule 8: the healer on each side's bench, if the reviewed index names one. No dice are used.
    const supports=teams.map(t=>{
      if(!fightRulesOn())return null;
      const row=(t?.rows||[]).find(r=>r.cand&&r.pos&&r.pos.bench);
      const kind=row?supportOf(row.cand):null;
      return kind?{kind,name:row.cand.n,will:.5*(Number(combatAttrs(row.cand)[KEYS.indexOf('iq')])||50)+.5*(Number(combatAttrs(row.cand)[KEYS.indexOf('clu')])||50),healed:0,shielded:0,extracted:'',held:0,uses:0}:null;
    });
    const medics=supports.map(x=>x&&x.kind==='healing'?x:null);
    const supportActive=[true,true];
    // Army battles: the Reinforcement steps into the first fallen hero's place in the same round and
    // cannot be attacked until it has taken its first turn. Leaderless units fall back to the Commander.
    let roundActions=null;
    function armyDefeat(f){
      if(!options.army)return;
      const next=options.army.defeat(f.side,f.id);
      if(!next)return;
      if(next.transfer&&next.transfer.units>0&&next.transfer.to&&!next.row)
        log({round,type:'fall-back',side:f.side,from:f.id,to:next.transfer.to,units:next.transfer.units});
      if(!next.row)return;
      supportActive[f.side]=false;
      const entrant=fighter(next.row,f.side);
      if(next.troops){
        entrant.hp=entrant.maxHp=next.hp;
        entrant.ability=null; entrant.wardHp=0; entrant.shield=null; entrant.shieldHp=0;
      }
      fighters[f.side].push(entrant);
      names[f.side].set(entrant.id,entrant.name);
      if(next.firstStrike){
        entrant.entering=true;
        if(roundActions)roundActions.push({f:entrant,initiative:-1,entry:true});
        log({round,type:'reinforce',side:f.side,fighter:entrant.id,replaces:f.id,position:entrant.position,units:next.transfer?next.transfer.units:0});
      }else log({round,type:'last-stand',side:f.side,fighter:entrant.id});
    }
    let round=0,attacks=0;
    const limit=options.army?600:90;
    for(round=1;round<=limit;round++) {
      if(round>=MEDIC_FIRST_ROUND&&(round-MEDIC_FIRST_ROUND)%MEDIC_EVERY===0)for(let side=0;side<2;side++){
        const medic=medics[side];
        if(!medic||!supportActive[side])continue;
        const hurt=fighters[side].filter(f=>f.hp>0&&f.hp<f.maxHp).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp||byIdentity(a,b))[0];
        if(!hurt)continue;
        const amount=Math.min(hurt.maxHp-hurt.hp,Math.max(1,Math.round(hurt.maxHp*MEDIC_SHARE)));
        hurt.hp+=amount;hurt.healed=(hurt.healed||0)+amount;medic.healed+=amount;medic.uses++;
        log({round,type:'heal',side,fighter:hurt.id,by:medic.name,amount,hp:hurt.hp});
      }
      for(let side=0;side<2;side++){
        const sup=supports[side];
        if(!sup||!supportActive[side])continue;
        if(sup.kind==='shielding'&&round>=SUPPORT.shieldFirst&&(round-SUPPORT.shieldFirst)%SUPPORT.shieldEvery===0){
          const ally=fighters[side].filter(f=>f.hp>0&&f.shieldHp<SUPPORT.shieldCap).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp||byIdentity(a,b))[0];
          if(ally){
            const add=Math.min(SUPPORT.shieldPool,SUPPORT.shieldCap-ally.shieldHp);
            if(!ally.shield)ally.shield={kind:'ally barrier',pool:0,share:.6,blocks:'all',source:'',origin:'support'};
            ally.shieldHp+=add;sup.shielded+=add;sup.uses++;
            log({round,type:'shield',side,fighter:ally.id,by:sup.name,amount:add});
          }
        }
        if(sup.kind==='control'&&round>=SUPPORT.controlFirst&&(round-SUPPORT.controlFirst)%SUPPORT.controlEvery===0){
          // The most dangerous enemy loses its next action, unless it has no mind to take, guards its mind,
          // or holds a combat rank (Mantis held Thanos in Infinity War; nobody holds Galactus).
          const foe=fighters[1-side].filter(f=>f.hp>0&&!f.machine&&!f.guard.includes('psychic')&&!combatRank(f))
            .sort((a,b)=>b.attack-a.attack||byIdentity(a,b))[0];
          if(foe){foe.heldRound=round;sup.held++;sup.uses++;log({round,type:'held',side,fighter:foe.id,by:sup.name});}
        }
      }
      const alive=fighters.flatMap(team=>team.filter(f=>f.hp>0).sort(byIdentity));
      for(const f of alive){
        f.roundsAlive++;
        // Metabolic drain is distinct from opponent damage and cannot finish
        // an opponent or award a fabricated KO on its own.
        const p=f.ability;
        if(p?.wearStart&&round>=p.wearStart&&f.hp>1){
          const amount=Math.min(f.hp-1,Math.max(1,Math.round(f.maxHp*p.wearRate)));
          f.hp-=amount;
          f.wear+=amount;
          log({round,type:'wear',fighter:f.id,side:f.side,amount,hp:f.hp});
        }
      }
      const ordered=alive.map(f=>({
        f,initiative:(f.effect==='haste'?12:0)+.57*f.strikeSpeed+.43*f.reflex+18*rng()
      })).sort((a,b)=>b.initiative-a.initiative);
      const fatigue=round>17?1+Math.min(3,(round-17)*.13):1;
      const overrides=formation?formationOverrides(fighters,round):null;
      // The second enhanced/intrinsic-power action follows the normal initiative pass,
      // preserving an opportunity for enemies to respond or counterattack.
      const actions=ordered.concat(ordered.filter(x=>combatRank(x.f))
        .map(x=>({...x,action:1})));
      roundActions=actions;
      for(const {f,action=0,entry=false} of actions) {
        if(f.hp<=0)continue;
        if(f.entering)f.entering=false;
        if(f.heldRound===round){f.heldRound=0;continue;}
        // The intrinsic second action is Apex parity; it is not taken when every opponent left
        // is an unranked high-order peer.
        if(action&&!f.apexRank&&fighters[1-f.side].every(o=>o.hp<=0||unrankedHighOrderPeer(f,o)))continue;
        const standing=fighters[1-f.side].filter(x=>x.hp>0);
        if(!standing.length)break;
        const enemies=standing.filter(x=>!x.entering).sort(byIdentity);
        if(!enemies.length)continue;
        // The Reinforcement's entry is a charge into the fallen hero's place, so the range rule waits a turn.
        if(formation&&!entry&&rangeBlocked(f,fighters[f.side])){
          f.rangeSkips++;
          log({round,type:'range',attacker:f.id,side:f.side});
          continue;
        }
        const p=f.ability;
        // Extremely high-tier, non-physical entities primarily act through
        // powers rather than ordinary punches. Their limited spell cadence
        // is quicker; this does not create a free automatic knockout.
        const highOrder=!!p&&p.tier>=5&&
          ['reality','cosmic','magic','elemental'].includes(p.domain);
        const cooldown=highOrder&&(f.physicalTier===1||f.intrinsicRank===2)?Math.min(2,p.cooldown):p?.cooldown;
        const redirected=!!f.controlledBy;
        const controller=f.controlledBy;
        const confused=f.confused;
        f.confused=false;
        f.controlledBy=null;
        const utility=['control','confusion','heal'].includes(f.effect);
        const ready=!redirected&&!!p&&action===0&&round>=(f.nextSpecialRound||1);
        const signature=!redirected&&!!p&&!utility&&action===0&&(round-1)%cooldown===0;
        const psychicBase=f.effect==='control';
        const attackName=signature?p.move:psychicBase?'Psychic attack':'Standard attack';
        let target,targeting='weighted';
        const effect=signature?f.effect:null;
        if(ready&&(f.effect==='control'||f.effect==='confusion')){
          const allies=enemies.filter(x=>!options.army?.isTroops(x));
          const victim=allies.filter(x=>allies.length>1&&!x.machine&&!x.guard.includes('psychic')&&
            !x.controlledBy&&!rangeBlocked(x,allies)).sort((a,b)=>b.attack-a.attack||byIdentity(a,b))[0];
          if(victim){
            f.powerUses++;
            f.nextSpecialRound=round+cooldown;
            const success=rng()<clamp(.50+(f.will-victim.will)/160,.15,.80);
            if(success){victim.controlledBy=f.name;victim.confused=f.effect==='confusion';}
            log({round,type:f.effect,side:f.side,attacker:f.id,target:victim.id,by:f.name,victim:victim.name,move:p.move,success});
          }
        }
        if(ready&&f.effect==='heal'){
          const wounded=fighters[f.side].filter(x=>x.hp>0&&x.hp<x.maxHp&&!options.army?.isTroops(x))
            .sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp||byIdentity(a,b))[0];
          if(wounded){
            const amount=Math.min(wounded.maxHp-wounded.hp,Math.ceil(wounded.maxHp*.12));
            wounded.hp+=amount;wounded.healed=(wounded.healed||0)+amount;f.powerUses++;
            log({round,type:'heal',side:f.side,fighter:wounded.id,by:f.name,move:'Healing spell',amount,hp:wounded.hp});
            f.nextSpecialRound=round+cooldown;
          }
        }
        if(redirected){
          const allies=fighters[f.side].filter(x=>x!==f&&x.hp>0&&!x.entering&&!options.army?.isTroops(x)).sort(byIdentity);
          if(!allies.length)continue;
          target=formationTarget(f,allies,rng,confused?'random':'lowestHp');targeting=confused?'confused':'controlled';
        }else if(effect==='backline'&&formation){
          target=formationTarget(f,enemies,rng,'backline');targeting='backline';
        }else if(formation){
          const taunt=overrides.taunts.get(1-f.side),mark=!signature&&overrides.marks.get(f);
          const forced=taunt?.hp>0?taunt:mark?.hp>0?mark:null;
          targeting=forced?(forced===taunt?'taunt':'mark'):(signature&&f.tactics.signature||'lane');
          target=formationTarget(f,enemies,rng,targeting,forced);
          // A reviewed front-line defender can intercept one attack aimed at
          // a rear ally per round. Never intercept an already forced target.
          if(!forced&&!target.tank){
            const guard=enemies.find(g=>g.tank&&g.tactics.intercept&&!overrides.intercepted.has(g));
            if(guard){overrides.intercepted.add(guard);guard.intercepts++;target.redirected++;target=guard;targeting='intercept';}
          }
        }else target=pickTarget(enemies,rng);
        if(signature)f.powerUses++;
        const impacts=[{target,share:effect==='area'?.75:1,secondary:false,carry:null}];
        if(effect==='area'){
          for(const other of enemies.filter(x=>x!==target&&x.tank===target.tank)){
            impacts.push({target:other,share:.75,secondary:true,carry:null});
          }
        }
        for(const impact of impacts){
          const {target,share,secondary,carry}=impact;
          if(f.hp<=0||target.hp<=0)continue;
          if(secondary)targeting=effect;
          f.attacks++;attacks++;

          let hitChance=clamp(.79+.0014*(f.accuracy-target.reflex)+
            .0011*(f.strikeSpeed-target.agility),.53,.97);
          // Reality alteration, spellcasting and psionic force are not hand-eye marksmanship.
          if(signature&&['reality','cosmic','magic','psychic'].includes(p.domain))
            hitChance=Math.max(hitChance,clamp(.78+.025*(p.tier-3)+
              .0005*(f.focus-target.reflex),.66,.94));
          // A bodily blow: a plain attack by someone who strikes with the body, or a physical signature.
          // A trained fighter parries and slips such blows, and worn armour turns a share of them, but
          // neither does much against a beyond-human body that outclasses the defender's.
          const bodily=signature?['melee','toxin','tech','physical'].includes(p.domain):!f.powerStrike&&!psychicBase;
          const strikerTier=signature&&f.meleeSigTier?Math.max(f.strikeTier,Math.min(3,f.meleeSigTier-1)):f.strikeTier;
          // Fight rule 9: a prophecy's exceptions strike past the protection that puts its holder's body beyond reach.
          const doomed=!!target.prophecy&&(target.prophecy.traits.includes('women')&&f.women||target.prophecy.archetypes.includes(f.archetype));
          const tGuard=doomed?Math.min(target.guardTier,2):target.guardTier;
          // Fight rule 10: a documented result between these two exact identities.
          const duel=f.rulesOn?fateApi()?.duelOf(f.researchId,target.researchId)||null:null;
          const outclass=strikerTier>=3?Math.max(0,strikerTier-tGuard):0; // only an extreme body outclasses gear
          const gearScale=!bodily||outclass>=2?0:outclass===1?.5:1;
          // Cartoon body manipulation is as hard to parry as it is to out-muscle (the same bypass as the gap below).
          const toonBypass=f.toon?.dimensions?clamp((Number(f.toon.dimensions.body)||0)/99,0,1):0;
          if(target.parry&&gearScale)hitChance=Math.max(.53,hitChance-target.parry*gearScale*(1-toonBypass));
          // Anticipation does not depend on the striker's body, but a power that needs no aim ignores it.
          const unaimed=!!p&&(signature||f.powerStrike)&&['reality','cosmic','magic','psychic','control','time'].includes(p.domain);
          if(target.dodge&&!unaimed)hitChance=Math.max(.5,hitChance-target.dodge);
          if(supportActive[f.side]&&supports[f.side]?.kind==='link')hitChance=Math.min(.97,hitChance+SUPPORT.linkHit);
          f.hitChanceSum+=hitChance;
          if(rng()>hitChance){
            log({round,type:'miss',attacker:f.id,side:f.side,target:target.id,
              move:attackName,...(redirected?{friendlyFire:true,controller}:{}),targeting});
            continue;
          }
          f.hits++;
          // Version 2: a landed overcome power, or a named counter on its cadence, can end this opponent's
          // fight outright. Each is rolled only where the reviewed data provides it.
          let finisher='',finisherMove='';
          if(!secondary&&effect!=='control'&&signature&&p.overcome){
            const chance=overcomeChance(f,target,p,!!duel?.proven);
            if(chance>0&&rng()<chance)finisher=p.overcome;
          }
          if(!secondary&&!redirected&&!finisher&&action===0&&f.counters.length&&(round-1)%3===0){
            const counter=f.counters.find(x=>x.targets.includes(target.researchId)&&!(x.kind==='break'&&target.broken));
            if(counter&&rng()<counter.chance){
              if(counter.kind==='break'){
                // The thing that put the body beyond reach is gone for the rest of the fight.
                target.broken=counter.name;target.guardTier=Math.min(target.guardTier,2);target.physicalTier=Math.min(target.physicalTier,2);target.wardHp=0;
                log({round,type:'break',attacker:f.id,side:f.side,target:target.id,counter:counter.name});
              }else{finisher=(counter.verb||'driven off by')+' the '+counter.name;finisherMove=counter.name;}
            }
          }
          // Exceptional reality/cosmic abilities should not be reduced to
          // their owner's conventional punch strength (e.g. Franklin Richards).
          // Only reviewed, cooldown-limited signature events receive this floor.
          // Form scales what gets through the defences, not the raw blow, so a flat defence (a cartoon's
          // resilience) keeps its weight. A good day does not make a bodily blow hurt a tougher body more.
          // (Since rule 6 this holds against an extreme or beyond-human body; skill has good days against a
          // tougher human-range body.)
          const form=bodily&&tGuard>=3&&tGuard>strikerTier?Math.min(1,f.form||1):(f.form||1);
          const rolled=f.attack*(f.tank?1.02:1.14)*support[f.side]*
            (.83+.34*rng())*fatigue*(action?.82:1)*(signature?(1+.19+.06*p.tier):1);
          const elevated=signature&&p.tier>=4&&
            ['reality','cosmic','magic','elemental','psychic'].includes(p.domain);
          const floor=elevated?(30+14*p.tier)*support[f.side]*fatigue:0;
          let raw=Math.max(1,Math.round(Math.max(rolled,floor)*share));
          const domain=signature?p.domain:psychicBase?'psychic':'physical';
          const interaction=powerInteraction(f,target,signature);
          raw=Math.round(raw*interaction.counterMultiplier*interaction.peerScale*interaction.hpScale);
          if(carry!==null)raw=Math.min(raw,carry);
          let block=defense(target)*(.88+.24*rng())*(signature?1-p.pierce:1);
          // Keep the established defense against conventional empowered strikes,
          // but never halve a cosmic peer's offense merely because it is a form.
          block+=raw*interaction.baselineGuard;
          if((signature||psychicBase)&&target.guard.includes(domain))block+=raw*.13;
          if((signature||psychicBase)&&target.weakTo.includes(domain))block-=raw*.12;
          // A non-superhuman punch or gadget does not routinely punch through
          // invulnerable physiology. Toon physics uses its own resilience model.
          // Signature reality/cosmic/magic attacks bypass the *physical* gap;
          // their own specific domain guards still apply above.
          const physicalAttack=(!signature&&!psychicBase)||['melee','toxin','tech','physical'].includes(domain);
          if(physicalAttack){
            block+=raw*Math.max(target.armorPhysicalGuard,target.wornArmor*gearScale);
            // A reviewed melee signature strikes above its owner's stored body. Skill works around a
            // tougher human-range body, not an extreme one.
            // (Rule 6: skill works around a stronger human body, not documented superhuman durability.)
            const gap=Math.max(0,tGuard-strikerTier)*(tGuard<3&&!(target.durability&&target.durability.rank>=2)?1-f.gapSkill:1);
            // Cartoon body manipulation mitigates a strength mismatch, but
            // merely surviving slapstick does not erase it.
            const bypass=f.toon?.dimensions?clamp((Number(f.toon.dimensions.body)||0)/99,0,1):0;
            block+=raw*Math.min(tGuard>3?GAP_CAP_EXTREME:.32,.11*gap+(tGuard>3&&gap>0?GAP_EXTREME:0))*(1-bypass);
          }
          if(combatRank(target)&&!combatRank(f)&&!interaction.peerSignature&&!unrankedHighOrderPeer(target,f)){
            // Standard weapons and punches struggle against empowered forms,
            // but high-order documented abilities remain meaningful counters.
            const threat=Math.max(p?.tier||0,f.physicalTier===3?3:0);
            const shell=combatRank(target)===2?.61:.51;
            const resistance=Math.max(0,shell-.11*Math.min(5,threat));
            const physicalOrDevice=(!signature&&!psychicBase)||['physical','melee','tech','toxin'].includes(domain);
            block+=raw*Math.max(0,resistance-(physicalOrDevice?0:.08));
          }
          if(signature&&domain==='toxin'&&target.physicalTier===3)
            block+=raw*.10; // delivery to extreme physiologies is less reliable
          let prevented=Math.min(raw-1,Math.max(0,Math.round(block)));
          // A power shield takes a share of what gets through until its pool is spent.
          if(finisher)prevented=0;
          if(!finisher&&target.shieldHp>0&&(target.shield.blocks!=='powers'||signature||psychicBase)){
            const caught=Math.min(target.shieldHp,raw-1-prevented,Math.round((raw-prevented)*target.shield.share));
            if(caught>0){target.shieldHp-=caught;target.shieldAbsorbed+=caught;prevented+=caught;}
          }
          // A prophecy's holder falters before its doom ("as if in sudden doubt", The Return of the King).
          const doubt=!!f.prophecy&&(f.prophecy.traits.includes('women')&&target.women||f.prophecy.archetypes.includes(target.archetype))?PROPHECY_DOUBT:1;
          const analysis=supportActive[f.side]&&supports[f.side]?.kind==='analysis'?SUPPORT.analysis:1;
          let incoming=finisher?Math.max(target.hp,1):Math.max(1,Math.round((raw-prevented)*form*doubt*analysis*(duel?duel.edge:1)));
          // Fight rule 9: a protection turns a share of one named enemy's blows back on that enemy.
          let rebound=0;
          // Only the enemy's curses and powers rebound, not every blow (the 1981 and 1998 curses).
          if(!finisher&&!bodily&&!options.army?.isTroops(f)&&target.protection&&target.protection.against.includes(f.researchId)){
            rebound=Math.min(f.hp,Math.round(incoming*target.protection.share));incoming=Math.max(1,incoming-rebound);
          }
          if(carry!==null&&secondary)incoming=Math.min(incoming,carry);
          if(options.army) incoming=options.army.strike(f,target,incoming,domain,finisher,{secondary,area:effect==='area'||effect==='splash',redirected});
          if(finisher)f.finishers++;
          const dealt=Math.min(target.hp,incoming);
          target.hp-=dealt;
          f.dmg+=incoming;
          f.overkill+=incoming-dealt;
          if(signature)f.powerDmg+=incoming;
          target.abs+=dealt;
          target.mit+=prevented;
          target.receivedHits++;
          const t=f.targets[target.id]||(f.targets[target.id]={name:target.name,hits:0,dmg:0});
          t.hits++;t.dmg+=incoming;
          // Extraction: once a fight, the side's Reinforcement pulls a fallen ally out and back in.
          const ext=supports[target.side];
          if(target.hp===0&&!options.army&&ext&&ext.kind==='extraction'&&!ext.extracted){
            ext.extracted=target.name;ext.uses++;target.hp=Math.max(1,Math.round(target.maxHp*SUPPORT.extractShare));
            log({round,type:'extract',side:target.side,fighter:target.id,by:ext.name,hp:target.hp});
          }
          if(target.hp===0){
            f.kos++;
            armyDefeat(target);
            target.koRound=round;
            target.koBy=f.name;
          }
          if(rebound>0){
            f.hp-=rebound;f.abs+=rebound;target.dmg+=rebound;target.rebound=(target.rebound||0)+rebound;
            if(f.hp===0){armyDefeat(f);target.kos++;f.koRound=round;f.koBy=target.name;}
            log({round,type:'rebound',attacker:target.id,side:target.side,target:f.id,amount:rebound,by:target.protection.name,hp:f.hp,ko:f.hp===0});
          }
          log({round,type:'hit',attacker:f.id,side:f.side,target:target.id,
            ...(redirected?{friendlyFire:true,controller}:{}),move:finisherMove||attackName,targeting,domain,raw,prevented,
            counterMultiplier:interaction.counterMultiplier,baselineGuard:interaction.baselineGuard,
            peerSignature:interaction.peerSignature,...(finisher?{finisher}:{}),
            incoming,absorbed:dealt,overkill:incoming-dealt,hp:target.hp,ko:target.hp===0});
          if(!secondary&&effect==='splash'){
            for(const other of enemies.filter(x=>NEIGHBOURS[target.position]?.includes(x.position))){
              impacts.push({target:other,share:.35,secondary:true,carry:null});
            }
          }
          if(!secondary&&effect==='trample'&&incoming>dealt&&target.hp===0){
            const behind=enemies.filter(x=>x!==target&&x.hp>0&&!x.tank);
            if(behind.length)impacts.push({target:laneTarget(f,behind),share:1,secondary:true,carry:incoming-dealt});
          }
        }
      }
      if(!fighters[0].some(f=>f.hp>0)||!fighters[1].some(f=>f.hp>0))break;
    }
    const sideSummary=side=>{
      const list=fighters[side];
      return {
        ...(supports[side]?{support:{kind:supports[side].kind,by:supports[side].name,uses:supports[side].uses,
          ...(supports[side].kind==='healing'?{healed:supports[side].healed}:supports[side].kind==='shielding'?{shielded:supports[side].shielded}:supports[side].kind==='extraction'?{extracted:supports[side].extracted}:supports[side].kind==='control'?{held:supports[side].held}:{})}}:{}),
        damage:list.reduce((s,f)=>s+f.dmg,0),
        absorbed:list.reduce((s,f)=>s+f.abs,0),
        mitigated:list.reduce((s,f)=>s+f.mit,0),
        kos:list.reduce((s,f)=>s+f.kos,0),
        survivors:list.filter(f=>f.hp>0).length,
        fighters:list.map(f=>({
          id:f.id,name:f.name,position:f.position,
          dmg:f.dmg,abs:f.abs,mit:f.mit,overkill:f.overkill,kos:f.kos,
          attacks:f.attacks,hits:f.hits,hp:f.hp,maxHp:f.maxHp,
          roundsAlive:f.roundsAlive,receivedHits:f.receivedHits,
          avgHitChance:f.attacks?f.hitChanceSum/f.attacks:0,koBy:f.koBy,
          rangeSkips:f.rangeSkips,intercepts:f.intercepts,redirected:f.redirected,
          powerUses:f.powerUses,powerDmg:f.powerDmg,powerMove:f.ability?.move||'',
          physicalTier:f.physicalTier,ordinaryBody:f.ordinaryBody,wardHp:f.wardHp,armorHp:f.armorHp,armorPhysicalGuard:f.armorPhysicalGuard,
          shieldKind:f.shield?.kind||'',shieldMax:f.shield?.pool||0,shieldAbsorbed:f.shieldAbsorbed,shieldSource:f.shield?.source||'',
          // Version 2 fight-rule fields are reported only while the rules are on, so a switched-off
          // report is byte-identical to Version 1's.
          ...(f.rulesOn?{rebound:f.rebound||0,broken:f.broken||'',prophecy:f.prophecy?.name||'',protection:f.protection?.name||'',healed:f.healed||0,durability:f.durability?.grade||'',durabilityBasis:f.durability?.feat||'',guardTier:f.guardTier,dodge:f.dodge,finishers:f.finishers,aim:f.aim,strengthOverflow:f.overflow,parry:f.parry,wornArmor:f.wornArmor,form:Math.round((f.form||1)*1000)/1000,formSpread:Math.round((f.formSpread||0)*1000)/1000}:{}),
          proficiency:f.proficiency?.level||'',proficiencyTechnique:f.proficiency?.technique||'',powerStrike:f.powerStrike||0,weakTo:f.weakTo.slice(),guard:f.guard.slice(),
          apexRank:f.apexRank,apexHp:f.apexHp,intrinsicRank:f.intrinsicRank,intrinsicHp:f.intrinsicHp,combatMultiplier:f.combatMultiplier,offenseCredibility:f.credibility,attackFit:f.attackFit,teamSupport:support[side],skillDomain:f.skillDomain,
          powerDomain:f.ability?.domain||'',powerSource:f.ability?.source||'',
          powerLimit:f.ability?.limit||'',powerContinuity:f.ability?.continuity||'',
          wear:f.wear,koRound:f.koRound,targets:f.targets
        }))
      };
    };
    const sides=[sideSummary(0),sideSummary(1)];
    if(!options.army&&sides[0].survivors&&sides[1].survivors)
      throw new Error('Battle Royale combat failed to resolve in 90 rounds');
    const winner=options.army&&Boolean(sides[0].survivors)===Boolean(sides[1].survivors)?null:sides[0].survivors?0:1,loser=winner===null?null:1-winner;
    const result={
      version:2,model:'typed-signature-v3-intrinsic-peer',winner,rounds:Math.min(round,limit),attacks,
      line:winner===null?[sides[0].kos,sides[1].kos,'unresolved']:[sides[winner].kos,sides[loser].kos,
        sides[loser].kos===0?'flawless':sides[winner].survivors===1?'last one standing':''],
      sides
    };
    if(options.probe){
      // Share of health left on each side; positive when side 0 comes out ahead.
      const left=side=>fighters[side].reduce((t,f)=>t+f.hp,0)/Math.max(1,fighters[side].reduce((t,f)=>t+f.maxHp,0));
      return {winner,probeMargin:left(0)-left(1)};
    }
    result.storyEvents=[...new Map([...storyFirst,...storyBig,...storyPower,storyGuard,...storyKOs]
      .filter(Boolean).map(e=>[e.seq,e])).values()].sort((a,b)=>a.seq-b.seq);
    if(events)result.events=events;
    return result;
  }
  // apexRankOf is exported read-only so the Option C shadow evaluator reports the
  // SAME Apex/Empowered ranks this engine applies, instead of keeping a second list.
  // supportOf (fight rule 8) is exported read-only for the same reason: the evaluator reports the engine's own reading.
  const supportKindOf=c=>fightRulesOn()?supportOf(c):null;
  const api={resolveBrawlCombat,supportKindOf,apexRankOf,offensiveCredibility,speedDpsFit,formationTarget,rangeBlocked,formationOverrides,highOrderPower,powerInteraction,intrinsicPowerOf};
  if(root)root.DA_BRAWL_COMBAT=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:typeof globalThis!=='undefined'?globalThis:null);
