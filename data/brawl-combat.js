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
  // Fight rule 13: documented speed classes (data/speed-classes.js). Looked up at call time; absent means class 0.
  const speedApi=()=>(root&&root.DA_SPEED_CLASSES)||(typeof module!=='undefined'&&module.exports?(()=>{try{return require('./speed-classes.js');}catch(e){return null;}})():null);
  const speedClassFor=c=>Number(speedApi()?.speedClassOf?.(c))||0;
  // Version 2: guards, weaknesses, a power barrier and fighting proficiency from the research record
  // (data/option-c/research-moves.js researchCombatOf). Null on a page without it, so V1 is unchanged.
  const researchCombatFor=c=>{const api=root&&root.DA_RESEARCH_MOVES;return api&&typeof api.researchCombatOf==='function'?api.researchCombatOf(c):null;};
  const researchRecordedFor=c=>{const api=root&&root.DA_RESEARCH_MOVES;return !!(api&&typeof api.researchRecordedOf==='function'&&api.researchRecordedOf(c));};
  const fateApi=()=>root&&root.DA_RESEARCH_MOVES&&typeof root.DA_RESEARCH_MOVES.duelOf==='function'?root.DA_RESEARCH_MOVES:null;
  const unionOf=(a,b)=>[...new Set([...(a||[]),...(b||[])])];
  // Version 2 fight rules (2026-11-27, docs/option-c/FIGHT_RULES.md) follow the research switch:
  // with ?researchPowers=0 every one of them is off and the engine is Version 1's.
  // The name shown in battle (data/form-names.js): 'Super Saiyan' alone does not say which Saiyan.
  const shown=c=>root&&typeof root.daShownName==='function'?root.daShownName(c):c.n;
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
  // Fight rule 15 (owner request 2026-12-27): a steady trickle every round, on top of any larger heal. A healer (the
  // reviewed 'heals-others' tag or a healing move, or a healing Reinforcement) gives every wounded teammate a little
  // health back; a character who regenerates mid-fight (data/regeneration.js) gets some of its own back. Shares of full health.
  const STEADY=Object.freeze({firstRound:2,heal:.03,regen:.02,cap:.08});
  const regenApi=()=>(root&&root.DA_REGENERATION)||(typeof module!=='undefined'&&module.exports?(()=>{try{return require('./regeneration.js');}catch(e){return null;}})():null);
  const abilityTagsFor=c=>(typeof characterAbilityTags==='function'?characterAbilityTags(c):null)||[];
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

  // What the rank is worth in a fight. Version 1 keeps its numbers. Version 2 (owner, 2026-12-29: shrink the
  // bonus for all God tier forms together) gives 60% of the health and 75% of the damage bonus, and an Apex
  // form no longer attacks twice a round: one of them alone used to sweep a whole team in a fifth of battles.
  const APEX_V1=Object.freeze({1:[570,2.3],2:[730,2.7]});
  const APEX_V2=Object.freeze({1:[342,1.975],2:[438,2.275]});
  const apexBonusOf=(rank,rulesOn)=>(rulesOn?APEX_V2:APEX_V1)[rank]||[0,1];
  // A form of someone who already stands among the gods (Odin, Knull, Morgoth) is never less than the god:
  // it keeps at least the regular character's rank bonus and second action.
  const formGodRank=(c,apexRank)=>{
    if(!apexRank||!c.variantBase||!fightRulesOn())return null;
    const key=String(c.pool)+':'+String(c.variantBase),rec=DIVINE_RANK[key]||INTRINSIC_POWER[key];
    return rec&&rec[3]!==false?{rank:rec[0],hp:rec[1],multiplier:rec[2]}:null;
  };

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
    // Knull: decapitated a Celestial and hunted others (Venom vol. 4 #4), so Celestial-killer rank 2 like Exitar and Galactus.
    "mcu:Knull": [2,730,2.7],
    "mcu:Nezarr the Calculator": [1,570,2.3],
    "mcu:Ziran the Tester": [1,570,2.3],
    'mcu:Odin': [1,570,2.3],
    // Dormammu: rules a whole dimension and has overthrown Eternity, but played Odin to a draw and lost to Strange away from home.
    'mcu:Dormammu': [1,570,2.3],
    // Maturin: brought the universe into being and beat It before the Earth existed (It; It: Welcome to Derry).
    'actionmovies:Maturin': [1,570,2.3],
    'mcu:The Watcher': [1,570,2.3],
    // Owner ruling 2026-11-27: rank 1, not 2. Cosmic standing above Dream, but no fighting feats.
    'dc:Death of the Endless': [1,570,2.3],
    'lotr:Morgoth (Melkor)': [1,570,2.3]
  });
  // The Valar are gods by nature, not by a kit (owner ruling 2026-12-17): each one holds Morgoth's rank 1, so its
  // body is very hard to put down and "fell" means the body is driven from the field (their spirits cannot die).
  // The rank does not need a high-order signature: Tulkas wrestles and Oromë hunts. The multiplier is what the
  // Vala does with it: Manwë and Tulkas (who wrestled Melkor down) strike as hard as Morgoth, the other Aratar who
  // fought the wars against him a little less, and the Valar of mourning, dreams, weaving, healing, growth and
  // dance keep the body but strike below it and take no second action (they are not combatants in the texts).
  // A Vala who never fights keeps the god's body but takes no second action and strikes below its own build.
  const NON_COMBATANT=.75;
  const DIVINE_RANK=Object.freeze({
    'lotr:Manwë':[1,570,2.3],'lotr:Tulkas':[1,570,2.3],
    'lotr:Ulmo':[1,570,2.0],'lotr:Varda (Elbereth)':[1,570,2.0],'lotr:Aulë':[1,570,2.0],'lotr:Oromë':[1,570,2.0],
    'lotr:Námo (Mandos)':[1,570,NON_COMBATANT,false],'lotr:Nienna':[1,570,NON_COMBATANT,false],
    'lotr:Vairë':[1,570,NON_COMBATANT,false],'lotr:Estë':[1,570,NON_COMBATANT,false],
    'lotr:Irmo (Lórien)':[1,570,NON_COMBATANT,false],'lotr:Yavanna':[1,570,NON_COMBATANT,false],
    'lotr:Vána':[1,570,NON_COMBATANT,false],'lotr:Nessa':[1,570,NON_COMBATANT,false]
  });
  function intrinsicPowerOf(c,ability){
    if(!c||c.variantBase||c.variantAbilities)return null;
    // Version 2 fight rule (research switch on), so Version 1's engine is unchanged.
    const divine=fightRulesOn()?DIVINE_RANK[String(c.pool)+':'+String(c.n)]:null;
    if(divine)return {rank:divine[0],hp:divine[1],multiplier:divine[2],...(divine[3]===false?{combatant:false}:{})};
    if(!highOrderPower(ability))return null;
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
      // The counter answers the form's bonus, so it shrinks with it.
      if(fightRulesOn())counterMultiplier=1+(counterMultiplier-1)*APEX_V2[2][0]/APEX_V1[2][0];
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
  // In battle the body of Iron Man and Iron Monger (Obadiah Stane) is the armor. The Campaign's 'No Powers Allowed'
  // rulings (2026-12-24) are about the men inside, so they do not make them or their forms ordinary targets here.
  // Reinhardt's powered Crusader armor works the same way.
  const ARMOR_IS_BODY=new Set(['mcu:Iron Man','mcu:Obadiah Stane','games:Reinhardt']);
  // Muppets have their own resilience model (muppetForceOf). Their 'No Powers Allowed' rulings are about the Campaign
  // only, so they fight here exactly as they did before those rulings.
  const hasOrdinaryBody=c=>typeof campaignTraitAllowed==='function'&&c.pool!=='muppets'&&!ARMOR_IS_BODY.has(c.pool+':'+(c.variantBase||c.n))
    &&!!campaignTraitAllowed(c,'mortal');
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
    'mcu:Abomination':{shortRange:true},
    // The All-Black Necrosword was forged to kill gods (Thor: God of Thunder #2-11, Thor: Love and Thunder).
    'mcu:Gorr the God Butcher':{godKiller:true}
  });
  // Gods for the god-killer (owner ruling 2026-12-17): the deity and Valar archetypes, and the gods of the
  // hand-authored pools, which carry no archetype. Celestials and Knull are not on it: Gorr killed gods, not them.
  const DIVINE_ARCHETYPES=new Set(['deity','vala']);
  const DIVINE_IDS=new Set(['mcu:Thor','mcu:Loki','mcu:Odin','mcu:Hela','mcu:Heimdall','mcu:Sif','mcu:Hercules',
    'mcu:Zeus','mcu:Surtur','toons:Hercules','toons:Hades','games:Kratos']);
  const isDivine=c=>!!c&&(DIVINE_ARCHETYPES.has(c.archetype)||DIVINE_IDS.has(String(c.pool)+':'+String(c.variantBase||c.n)));
  const GOD_KILLER_EDGE=1.5;
  const tacticsFor=c=>TACTICS[String(c.pool)+':'+String(c.n)]||{};
  // Exact selected form + active move. Magnitudes are arena tuning values.
  const MOVE_EFFECTS=new Map([
    ["mcu:Blade|Daywalker katana", "piercing"],
    ["mcu:Blade|Switchblade|Darkhold power harvest", "disrupt"],
    ["mcu:Blade|Varnae-Possessed Blade|First Vampire’s ritual assault", "channelled"],
    ["mcu:Blade|Blade Knight|Khonshu’s crescent blade", "piercing"],
    ["actionmovies:Connor MacLeod|Ramírez’s katana", "piercing"],
    ["actionmovies:Connor MacLeod|Dark Quickening|Dark Quickening sword frenzy", "impact"],
    ["actionmovies:Connor MacLeod|Winner of the Prize|Swordsmanship with Prize awareness", "focused"],
    ["actionmovies:Connor MacLeod|Sorcerer’s Quickening|Nakano’s illusion feint", "disrupt"],
    ["mcu:Vulcan|Omega energy reversal", "disrupt"],
    ["mcu:Vulcan|Kid Vulcan|Trainee energy burst", "focused"],
    ["mcu:Surtur|Twilight Sword conflagration", "area"],
    ["mcu:Surtur|Eternal Flame Surtur|Ragnarok sword slam", "area"],
    ["dc:Kilowog|Green Lantern construct barrage", "splash"],
    ["dc:Kilowog|Dark Lantern|Dark Lantern’s revenge", "impact"],
    ["mcu:Gladiator (Marvel)|Strontian heat vision", "backline"],
    ["mcu:Gladiator (Marvel)|Captain Universe Gladiator|Uni-Power intercept", "trample"],
    ["mcu:Wonder Man|Ionic-powered haymaker", "impact"],
    ["mcu:Wonder Man|Pure Ionic Wonder Man|Ionic energy discharge", "focused"],
    ["mcu:Wonder Man|Zombie Wonder Man|Undead ionic rush", "trample"],
    ["actionmovies:Aslan|Divine roars", "area"],
    ["actionmovies:Evelyn Carnahan|Book-based artifact usage", "channelled"],
    ["actionmovies:Imhotep|Sandstorm manipulation", "area"],
    ["actionmovies:Jungle Hunter Predator|Plasma caster shoulder cannon", "splash"],
    ["actionmovies:Li Mu Bai|Wudang internal breath control", "impact"],
    ["actionmovies:Neo|Telekinetic code manipulation", "disrupt"],
    ["actionmovies:The Bride (Beatrix Kiddo)|Five Point Palm Exploding Heart Technique", "piercing"],
    ["actionmovies:Thulsa Doom|Serpent transformation", "disrupt"],
    ["actionmovies:White Witch (Jadis)|Stone-turning wand blast", "disrupt"],
    ["actionmovies:Xenomorph Queen|Tail impalement", "piercing"],
    ["dc:Anti-Monitor|Antimatter wave", "area"],
    ["dc:Aquaman|Marine life command", "disrupt"],
    ["dc:Aquaman|Water-Hand Aquaman|Magical dispelling", "disrupt"],
    ["dc:Ares (DC)|God of War strike", "impact"],
    ["dc:Atrocitus|Rage plasma vomit", "splash"],
    ["dc:Bane|Venom-pumped strikes", "impact"],
    ["dc:Batman|Dawnbreaker Batman|Dawnbreaker Blackout", "disrupt"],
    ["dc:Batman|Devastator Batman|Brutal physical strikes…", "impact"],
    ["dc:Batman|Hellbat Armor Batman|Hellbat Counteroffensive", "backline"],
    ["dc:Batman|Murder Machine Batman|Energy blast projections", "focused"],
    ["dc:Batman|Red Death Batman|Red Death Speed Blitz", "haste"],
    ["dc:Batman|The Darkest Knight|Dark Multiverse Rewrite", "channelled"],
    ["dc:Beast Boy|Starro Beast Boy|Mass mind control propagation", "control"],
    ["dc:Big Barda|Mega-Rod energy blasts", "impact"],
    ["dc:Bizarro|Flame breath", "area"],
    ["dc:Black Adam|Living lightning bolts", "focused"],
    ["dc:Black Canary|Canary Cry sonic blast", "area"],
    ["dc:Black Lightning|Bioelectric lightning bolts", "focused"],
    ["dc:Black Manta|Helmet optic laser blasts", "focused"],
    ["dc:Blue Beetle (Jaime Reyes)|Khaji Da Full-Control Beetle|Unrestricted plasma barrages", "area"],
    ["dc:Blue Beetle (Jaime Reyes)|Scarab plasma cannons", "focused"],
    ["dc:Booster Gold|Energy wrist blasts", "focused"],
    ["dc:Brainiac|City shrinking and bottling beam", "disrupt"],
    ["dc:Captain Atom|Quantum energy blasts", "focused"],
    ["dc:Captain Cold|Absolute zero cold beam", "disrupt"],
    ["dc:Cheetah|Feral claw slashing", "piercing"],
    ["dc:Circe|Beast transmutation spells", "disrupt"],
    ["dc:Cyborg|Sonic cannon blasts", "focused"],
    ["dc:Darkseid|Infinite Frontier Darkseid|Omega Dominion", "backline"],
    ["dc:Darkseid|Omega Beams", "backline"],
    ["dc:Death of the Endless|The Endless presence", "channelled"],
    ["dc:Deathstroke|Godkiller Deathstroke|Godkiller sword strikes", "piercing"],
    ["dc:Doctor Fate|Magic of Order", "channelled"],
    ["dc:Doctor Manhattan|Matter reconstitution", "channelled"],
    ["dc:Doomsday|Adaptive brutal force", "impact"],
    ["dc:Dream of the Endless|Dream manifestation", "disrupt"],
    ["dc:Etrigan|Mystical energy blasts", "focused"],
    ["dc:Firestorm|Nuclear energy blasts", "splash"],
    ["dc:General Zod|Heat vision", "backline"],
    ["dc:Giganta|Giant-scale physical strikes", "trample"],
    ["dc:Gorilla Grodd|Mind control and telepathic domination", "control"],
    ["dc:Green Lantern (Hal Jordan)|Hard-light construct creation", "impact"],
    ["dc:Green Lantern (Hal Jordan)|Parallax Hal Jordan|Parallax Fearstorm", "disrupt"],
    ["dc:Green Lantern (Hal Jordan)|The Spectre (Hal Jordan)|Spectral Judgment", "channelled"],
    ["dc:Green Lantern (Hal Jordan)|White Lantern Hal Jordan|White Light of Life", "heal"],
    ["dc:Green Lantern (John Stewart)|Ascended John Stewart|Cosmic energy blasts", "channelled"],
    ["dc:Green Lantern (John Stewart)|Hard-light architectural constructs", "focused"],
    ["dc:Hawkgirl|Nth-metal mace strikes", "impact"],
    ["dc:Hawkman|Nth-metal mace bludgeoning", "impact"],
    ["dc:John Constantine|Occult ritual casting", "channelled"],
    ["dc:Joker|Emperor Joker|Emperor Joker Reality Prank", "channelled"],
    ["dc:Joker|Joker toxin", "disrupt"],
    ["dc:Jon Kent|Heat vision beams", "backline"],
    ["dc:Killer Frost|Ice bolt projection", "disrupt"],
    ["dc:King Shark|Crushing bite", "piercing"],
    ["dc:Krypto|Super-bark shockwaves", "area"],
    ["dc:Larfleeze|Orange light construct army generation", "area"],
    ["dc:Lex Luthor|Apex Lex|Cosmic energy blasts", "focused"],
    ["dc:Lex Luthor|Superman-Lex in Apokolips Armor|Apokoliptian plasma fire", "focused"],
    ["dc:Lex Luthor|Warsuit plasma blasts", "focused"],
    ["dc:Lobo|Brutal hand-to-hand combat", "impact"],
    ["dc:Lucifer Morningstar|Creation-shaping will", "channelled"],
    ["dc:Martian Manhunter|Fernus the Burning|Amplified telepathy", "disrupt"],
    ["dc:Martian Manhunter|Telepathic assault", "disrupt"],
    ["dc:Mera|Hard water constructs", "focused"],
    ["dc:Mister Mxyzptlk|Fifth-dimensional revision", "disrupt"],
    ["dc:Mr. Freeze|Ice wall creation", "barrier"],
    ["dc:Ocean Master|Trident energy projection", "focused"],
    ["dc:Peacemaker|Sonic blast projection via helmet", "area"],
    ["dc:Penguin|Flamethrower Umbrella", "area"],
    ["dc:Perpetua|Multiversal creation surge", "area"],
    ["dc:Poison Ivy|Pheromone Mind Control", "disrupt"],
    ["dc:Power Girl|Heat Vision", "backline"],
    ["dc:Raven|Dark Magic Blasts", "focused"],
    ["dc:Raven|The Unkindness|Unkindness Unbound", "area"],
    ["dc:Raven|White Raven|Holy Light Projection", "channelled"],
    ["dc:Red Tornado|High-speed wind blasts", "area"],
    ["dc:Reverse-Flash (Eobard Thawne)|Negative Speed Force lightning", "haste"],
    ["dc:Saint Walker|Blue light energy blasts", "focused"],
    ["dc:Scarecrow|Fear toxin gas dispersal", "area"],
    ["dc:Shazam|King Shazam|Dark magical lightning strikes", "focused"],
    ["dc:Shazam|Magical lightning strike invocation", "focused"],
    ["dc:Sinestro|Parallax Sinestro|Energy projection", "focused"],
    ["dc:Sinestro|White Lantern Sinestro|White Spectrum", "channelled"],
    ["dc:Sinestro|Yellow hard-light constructs", "disrupt"],
    ["dc:Solomon Grundy|Brute force strikes", "impact"],
    ["dc:Starfire|All-out starbolt energy release", "area"],
    ["dc:Static|Ball lightning", "splash"],
    ["dc:Superboy (Conner Kent)|Telekinetic force blasts", "impact"],
    ["dc:Supergirl (Kara Zor-El)|Heat vision", "backline"],
    ["dc:Supergirl (Kara Zor-El)|Red Lantern Supergirl|Acidic plasma vomit", "splash"],
    ["dc:Superman|Kingdom Come Superman|Precision heat vision", "backline"],
    ["dc:Superman|Kryptonian power", "impact"],
    ["dc:Superman|Superman Blue|Electric Superman", "focused"],
    ["dc:Superman|Superman Doomed|Doomsday-virus energy breath", "area"],
    ["dc:Superman|Superman Prime One Million|Solar Apex", "channelled"],
    ["dc:Superman|Superman Red|Red Energy Surge", "splash"],
    ["dc:Swamp Thing|Parliament of Trees Swamp Thing|Green Dominion", "recover"],
    ["dc:Swamp Thing|Plant manipulation and growth", "disrupt"],
    ["dc:The Flash (Barry Allen)|Black Racer Barry Allen|Death touch", "piercing"],
    ["dc:The Flash (Barry Allen)|Future Flash (Barry Allen)|Lethal Speed Force lightning strikes", "haste"],
    ["dc:The Flash (Barry Allen)|Speed Force lightning throws", "haste"],
    ["dc:Alfred Pennyworth|The Outsider|Telekinetic menace", "focused"],
    ["mcu:Hawkeye|Goliath (Clint Barton)|Giant-sized haymaker","trample"],
    ["mcu:Ned Leeds|Hobgoblin (Ned Leeds)|Jack-o'-lantern bomb run","area"],
    ["mcu:The Thing|Angrir, Breaker of Souls|Hammer of the Worthy","area"],
    ["mcu:The Punisher|Fist of the Beast|Flames of the Beast","focused"],
    ["mcu:The Punisher|War Machine Armor (Frank Castle)|War Machine arsenal","focused"],
    ["mcu:Taserface|Overkill|Multi-mode arm cannon","focused"],
    ["mcu:Red Skull|Red Onslaught|World-wide wave of hatred","area"],
    ["mcu:Echo|Phoenix (Maya Lopez)|Cosmic Phoenix fire","area"],
    ["dc:Commissioner James Gordon|Batman (Superheavy)|Rookie suit rocket launchers","area"],
    ["dc:The Flash (Wally West)|Doctor Manhattan-Powered Wally|Temporal Rewrite", "channelled"],
    ["dc:The Flash (Wally West)|Kinetic energy theft", "haste"],
    ["dc:The Flash (Wally West)|Mobius Chair Wally West|Mobius Insight", "focused"],
    ["dc:The Spectre|Spectral judgment", "channelled"],
    ["dc:Trigon|Azarathic soul power", "disrupt"],
    ["dc:Wonder Woman|Amazon divine combat", "impact"],
    ["dc:Wonder Woman|Golden Eagle Armor Wonder Woman|Wing-assisted strikes", "impact"],
    ["dc:Wonder Woman|Witching Hour Wonder Woman|Witching Hour Hex", "disrupt"],
    ["dc:Zatanna|Backwards spellcasting", "disrupt"],
    ["dc:Zoom (Hunter Zolomon)|Time-dilation punches", "haste"],
    ["games:Aerith Gainsborough|Holy", "channelled"],
    ["games:Akuma|Gohadoken", "focused"],
    ["games:Akuma|Oni Akuma|Gorai Hadoken", "focused"],
    ["games:Akuma|Shin Akuma|Zanku Hadoken", "focused"],
    ["games:Albert Wesker|Superhuman strike combos", "haste"],
    ["games:Alduin|Fire Breath shout", "area"],
    ["games:Aloy|Element-tipped arrows", "focused"],
    ["games:Arbiter|Energy Sword slashing", "piercing"],
    ["games:Arthas Menethil|Death Knight Arthas|Frostmourne Slash", "piercing"],
    ["games:Arthas Menethil|Frostmourne soul strike", "piercing"],
    ["games:Arthas Menethil|The Lich King|Scourge Dominion", "disrupt"],
    ["games:Atreus|Talon Bow rapid fire", "focused"],
    ["games:Bayonetta|Demon Masquerade Bayonetta|Fuses with an Infernal Demon to gain…", "impact"],
    ["games:Bayonetta|Wicked Weaves", "impact"],
    ["games:Blanka|Electric Thunder", "area"],
    ["games:Bowser|Dreamy Bowser|Dream Power Reality Strike", "channelled"],
    ["games:Bowser|Dry Bowser|Blue fire breath", "area"],
    ["games:Bowser|Fire breath", "area"],
    ["games:Bowser|Fury Bowser|Fury Blast", "area"],
    ["games:Bowser|Giga Bowser|Colossal fire breath", "area"],
    ["games:Calamity Ganon|Malice energy beams", "focused"],
    ["games:Captain Falcon|Falcon Punch", "impact"],
    ["games:Charizard|Flamethrower", "area"],
    ["games:Charizard|Gigantamax Charizard|G-Max Wildfire", "area"],
    ["games:Charizard|Mega Charizard X|Blast Burn", "splash"],
    ["games:Charizard|Mega Charizard Y|Solar Beam", "channelled"],
    ["games:Chrono|Luminaire", "area"],
    ["games:Chun-Li|Hyakuretsu Kyaku", "impact"],
    ["games:Ciri|Elder Blood dimensional surge", "backline"],
    ["games:Clank|Giant Clank transformation", "impact"],
    ["games:Cloud Strife|Omnislash", "piercing"],
    ["games:Commander Shepard|Biotic Charge", "impact"],
    ["games:Creeper|Suicide bombing blast", "area"],
    ["games:Dante|Devil Trigger Dante|Demonic Energy Blasts", "focused"],
    ["games:Dante|Sin Devil Trigger Dante|Demonic shockwaves", "area"],
    ["games:Dante|Stinger", "piercing"],
    ["games:Dhalsim|Yoga Fire", "area"],
    ["games:Doomguy|BFG 9000 energy blast", "splash"],
    ["games:Dovahkiin|Unrelenting Force", "area"],
    ["games:Dr. Eggman|Death Egg Robot laser barrage", "focused"],
    ["games:Dr. Neo Cortex|Ray Gun plasma beam", "focused"],
    ["games:Dr. Wily|Wily Capsule energy orbs", "focused"],
    ["games:Duke Nukem|Shrink raying", "disrupt"],
    ["games:Ezreal|Mystic Shot energy bolts", "focused"],
    ["games:GLaDOS|Neurotoxin gas deployment", "area"],
    ["games:Ganondorf|Dark magic", "focused"],
    ["games:Ganondorf|Demon Dragon Ganondorf|Gloom energy breath", "area"],
    ["games:Ganondorf|Demon King Ganondorf|Secret Stone Gloom", "disrupt"],
    ["games:Geralt of Rivia|Aard", "area"],
    ["games:Gordon Freeman|Gravity Gun object projection", "impact"],
    ["games:Goro|Fireball", "focused"],
    ["games:Guile|Sonic Boom", "focused"],
    ["games:Heihachi Mishima|Electric Wind God Fist", "impact"],
    ["games:Illidan Stormrage|Fel magic beams and fire", "focused"],
    ["games:Illidan Stormrage|Metamorphosis Illidan|Fel fire auras", "area"],
    ["games:Jigglypuff|Sing", "disrupt"],
    ["games:Jin Kazama|Angel Jin|Radiant light beam attacks", "focused"],
    ["games:Jin Kazama|Devil Jin|Laser Cannon", "piercing"],
    ["games:Jin Kazama|Electric Wind God Fist", "impact"],
    ["games:Johnny Cage|Shadow Kick", "impact"],
    ["games:Ken Masters|Heat Rush", "haste"],
    ["games:Ken Masters|Violent Ken|Rasetsu Kyaku", "haste"],
    ["games:King Dedede|Giant hammer swings", "impact"],
    ["games:Kirby|Hypernova Kirby|Hypernova Inhale", "disrupt"],
    ["games:Kirby|Inhalation and swallowing", "disrupt"],
    ["games:Kirby|Star Rod Kirby|Star Rod energy beam emission", "focused"],
    ["games:Kirby|Ultra Sword Kirby|Ultra Sword Slash", "piercing"],
    ["games:Kitana|Fan Throw", "piercing"],
    ["games:Kitana|Kitana Kahn|Fan Throw", "piercing"],
    ["games:Kitana|Revenant Kitana|Fan Throw", "piercing"],
    ["games:Knuckles|Hyper Knuckles|Wall-Glitch Earthquake Shockwave", "area"],
    ["games:Kratos|Blade of Olympus strikes", "piercing"],
    ["games:Link|Ancient Hero's Aspect Link|Master Sword beam barrage", "focused"],
    ["games:Link|Fierce Deity Link|Fierce Deity Blade", "piercing"],
    ["games:Link|Master Sword beam", "focused"],
    ["games:Link|Wolf Link|Bite tackle", "impact"],
    ["games:Liu Kang|Fire God Liu Kang|Fire God Temporal Command", "channelled"],
    ["games:Liu Kang|Fireball", "focused"],
    ["games:Luigi|Green Fireball", "focused"],
    ["games:Luigi|Ice Luigi|Ice Ball Throw", "disrupt"],
    ["games:M. Bison|Psycho Crusher", "trample"],
    ["games:Mario|Fire Mario|Bouncing Fireball Toss", "splash"],
    ["games:Mario|Ice Mario|Ice Ball Throw", "disrupt"],
    ["games:Mario|Starman Mario|Invincible Dash", "trample"],
    ["games:Master Chief|CQC combat", "impact"],
    ["games:Mega Man|Mega Buster", "focused"],
    ["games:Mega Man|Super Adapter Mega Man|Charged Booster Blast", "impact"],
    ["games:Meta Knight|Sword Beam", "focused"],
    ["games:Mewtwo|Armored Mewtwo|Restrained psychic blast", "barrier"],
    ["games:Mewtwo|Mega Mewtwo X|Mega Psychic Combat", "impact"],
    ["games:Mewtwo|Mega Mewtwo Y|Mega Psychic Pressure", "disrupt"],
    ["games:Mewtwo|Psystrike", "focused"],
    ["games:Mordin Solus|Cryo Blast", "disrupt"],
    ["games:Motaro|Minotaur Motaro|Tail Projectile", "focused"],
    ["games:Motaro|Tail Projectile", "focused"],
    ["games:Ness|PSI Fire", "area"],
    ["games:Pikachu|Thunderbolt", "focused"],
    ["games:Princess Peach|Heart-shaped magical blasts", "focused"],
    ["games:Princess Peach|Radiant Peach|Energy beam projection", "focused"],
    ["games:Princess Peach|Swordfighter Peach|Rapier thrust sequence", "piercing"],
    ["games:Princess Peach|Elephant Peach|Trunk swipe", "impact"],
    ["games:Raiden (MK)|Lightning bolt strikes", "focused"],
    ["games:Raiden|High-Frequency Blade slashes", "piercing"],
    ["games:Ratchet|RYNO missile barrage", "splash"],
    ["games:Rayman|Extendable fist strike", "impact"],
    ["games:Reinhardt|Fire Strike", "piercing"],
    ["games:Ryu|Evil Ryu|Metsu Shoryuken", "impact"],
    ["games:Ryu|Hadoken", "focused"],
    ["games:Ryu|Power of Nothingness Ryu|Mu no Ken Hadoken", "focused"],
    ["games:Sagat|Tiger Shot", "focused"],
    ["games:Sakura Kasugano|Dark Sakura|Dark Hadoken", "focused"],
    ["games:Sakura Kasugano|Hadoken", "focused"],
    ["games:Samus Aran|Gravity Suit Samus|Powered Arm Cannon Blasts", "focused"],
    ["games:Samus Aran|Metroid Suit Samus|Metroid Energy Drain", "recover"],
    ["games:Samus Aran|Phazon Suit Samus|Phazon Beam", "piercing"],
    ["games:Samus Aran|Power Beam", "focused"],
    ["games:Sarah Kerrigan|Psionic Blast", "focused"],
    ["games:Scorpion|Hellfire", "backline"],
    ["games:Sephiroth|Bizarro Sephiroth|Elemental Laser Beams", "focused"],
    ["games:Sephiroth|Octaslash", "piercing"],
    ["games:Sephiroth|Safer Sephiroth|Supernova", "area"],
    ["games:Shadow the Hedgehog|Chaos Spear energy bolts", "piercing"],
    ["games:Shadow the Hedgehog|Doom Wings Shadow|Dark Blast", "focused"],
    ["games:Shadow the Hedgehog|Super Shadow|Chaos Control Superform", "haste"],
    ["games:Shang Tsung|Crowned Shang Tsung|Soul Steal", "disrupt"],
    ["games:Shang Tsung|Soul Steal", "disrupt"],
    ["games:Shao Kahn|General Shao|Light Spear", "piercing"],
    ["games:Shao Kahn|Light Spear", "piercing"],
    ["games:Sonic the Hedgehog|Darkspine Sonic|Flame", "area"],
    ["games:Sonic the Hedgehog|Excalibur Sonic|Armored super form granted when…", "piercing"],
    ["games:Sonic the Hedgehog|Hyper Sonic|Hyper Sonic Flash", "area"],
    ["games:Sonic the Hedgehog|Spin Dash", "trample"],
    ["games:Sonic the Hedgehog|Sonic the Werehog|Stretchy arms and combo-based brawling", "area"],
    ["games:Jax|Revenant Jax|Ground Pound", "area"],
    ["pokemon:Snorlax|Gigantamax Snorlax|Giga Impact", "impact"],
    ["games:Sonic the Hedgehog|Super Sonic|Chaos Emerald Ascension", "haste"],
    ["games:Sonya Blade|Energy Rings", "focused"],
    ["games:Sora|Magic spells", "channelled"],
    ["games:Spyro|Fire breath", "area"],
    ["games:Sub-Zero|Cryomancer who generates and controls ice", "disrupt"],
    ["games:Tails|Super Tails|Super Flight", "focused"],
    ["games:Thrall|Chain Lightning", "splash"],
    ["games:Tifa Lockhart|Omnistrike", "impact"],
    ["games:Winston|Tesla Cannon electricity arc", "area"],
    ["games:Yennefer|Lightning and elemental magic projection", "focused"],
    ["games:Zelda|Light Dragon Zelda|Sacred light aura projection", "barrier"],
    ["games:Zelda|Sacred light sealing magic projection", "disrupt"],
    ["games:Zelda|Sheik (Princess Zelda)|Playing magical warp songs on the lyre", "disrupt"],
    ["harrypotter:Aberforth Dumbledore|Duelling spells", "focused"],
    ["harrypotter:Alastor Moody|Auror combat curses", "disrupt"],
    ["harrypotter:Albus Dumbledore|Dumbledore with Elder Wand|Elder Wand Precision", "focused"],
    ["harrypotter:Albus Dumbledore|Master duellist spellwork", "channelled"],
    ["harrypotter:Amelia Bones|Advanced defensive and offensive law…", "focused"],
    ["harrypotter:Aragog|Mandible bite", "piercing"],
    ["harrypotter:Arthur Weasley|Standard wizarding duelling spells", "focused"],
    ["harrypotter:Barty Crouch Jr.|Unforgivable Curses", "disrupt"],
    ["harrypotter:Basilisk|Instant death gaze", "backline"],
    ["harrypotter:Bellatrix Lestrange|Cruciatus Curse", "disrupt"],
    ["harrypotter:Bill Weasley|Curse-breaking magic", "disrupt"],
    ["harrypotter:Cedric Diggory|Transfiguration charms", "disrupt"],
    ["harrypotter:Charlie Weasley|Standard wand combat", "focused"],
    ["harrypotter:Cho Chang|Stunning spells", "disrupt"],
    ["harrypotter:Credence Barebone|Obscurial Credence|Obscurus Burst", "area"],
    ["harrypotter:Credence Barebone|Obscurus destructive energy wave", "area"],
    ["harrypotter:Dean Thomas|Standard dueling hexes", "focused"],
    ["harrypotter:Dementor|Aura of despair", "disrupt"],
    ["harrypotter:Dobby|Wandless telekinetic blasts", "impact"],
    ["harrypotter:Dolores Umbridge|Suppression curses", "disrupt"],
    ["harrypotter:Draco Malfoy|Unforgivable Curses attempts", "disrupt"],
    ["harrypotter:Fawkes|Fire-flash dive attacks", "focused"],
    ["harrypotter:Filius Flitwick|Advanced charms", "focused"],
    ["harrypotter:Fleur Delacour|Offensive jinxes", "disrupt"],
    ["harrypotter:Fred Weasley|Standard defensive and offensive jinxes", "disrupt"],
    ["harrypotter:Gellert Grindelwald|Grindelwald with Elder Wand|Elder Wand-amplified destructive…", "area"],
    ["harrypotter:Gellert Grindelwald|Protego Diabolica", "area"],
    ["harrypotter:George Weasley|Standard dueling hexes", "disrupt"],
    ["harrypotter:Gilderoy Lockhart|Memory Charm", "disrupt"],
    ["harrypotter:Ginny Weasley|Bat-Bogey Hex", "disrupt"],
    ["harrypotter:Godric Gryffindor|Advanced medieval spellcasting", "piercing"],
    ["harrypotter:Gregory Goyle|Uncontrolled Fiendfyre curse", "area"],
    ["harrypotter:Harry Potter|Expelliarmus", "disrupt"],
    ["harrypotter:Harry Potter|Harry Potter with Elder Wand|Advanced shielding and repair charms", "barrier"],
    ["harrypotter:Hermione Granger|Stupefy", "disrupt"],
    ["harrypotter:Horace Slughorn|Duelling spells", "focused"],
    ["harrypotter:Hungarian Horntail|Flamethrower breath", "area"],
    ["harrypotter:James Potter|Charm work", "disrupt"],
    ["harrypotter:Karkaroff|Dark arts incantations", "channelled"],
    ["harrypotter:Kingsley Shacklebolt|Wand combat", "focused"],
    ["harrypotter:Kreacher|House-elf innate magic", "focused"],
    ["harrypotter:Lavender Brown|Standard wand charms and hexes", "focused"],
    ["harrypotter:Lee Jordan|Standard wand dueling charms", "focused"],
    ["harrypotter:Leta Lestrange|Advanced wand casting", "barrier"],
    ["harrypotter:Lily Potter|Advanced charms and defensive magic", "barrier"],
    ["harrypotter:Lord Voldemort|Killing Curse duelling", "focused"],
    ["harrypotter:Lord Voldemort|Voldemort with Elder Wand|Elder Wand Curse", "focused"],
    ["harrypotter:Lucius Malfoy|Wand dueling", "focused"],
    ["harrypotter:Luna Lovegood|Stunning spells", "disrupt"],
    ["harrypotter:Madam Hooch|Standard wand magic", "focused"],
    ["harrypotter:Madam Poppy Pomfrey|Spellcasting", "heal"],
    ["harrypotter:Madame Maxime|Advanced spellcasting", "disrupt"],
    ["harrypotter:Minerva McGonagall|Statue animation", "impact"],
    ["harrypotter:Molly Weasley|Advanced offensive charmwork", "focused"],
    ["harrypotter:Narcissa Malfoy|Standard wand magic", "focused"],
    ["harrypotter:Neville Longbottom|Disarming Charm and Impediment Jinx…", "disrupt"],
    ["harrypotter:Newt Scamander|Summoning magical creatures", "disrupt"],
    ["harrypotter:Norbert (Norberta)|Fire breath", "area"],
    ["harrypotter:Nymphadora Tonks|Stunning Spells", "disrupt"],
    ["harrypotter:Obscurus|Destructive energy shockwaves", "area"],
    ["harrypotter:Padma Patil|Disarming Charms", "disrupt"],
    ["harrypotter:Pansy Parkinson|Standard wand hexes", "disrupt"],
    ["harrypotter:Parvati Patil|Wand-based offensive charms and jinxes", "focused"],
    ["harrypotter:Percy Weasley|Standard wand combat", "focused"],
    ["harrypotter:Peter Pettigrew|Dark curse execution", "backline"],
    ["harrypotter:Pius Thicknesse|Dark magic enforcement", "focused"],
    ["harrypotter:Pomona Sprout|Deploying Mandrakes", "area"],
    ["harrypotter:Queenie Goldstein|Non-verbal spellcasting", "focused"],
    ["harrypotter:Quirinus Quirrell|Jinxes and curses", "disrupt"],
    ["harrypotter:Regulus Black|Wand-based spellcasting", "focused"],
    ["harrypotter:Remus Lupin|Offensive and defensive duel spellcasting", "barrier"],
    ["harrypotter:Remus Lupin|Werewolf Remus Lupin|Feral biting", "piercing"],
    ["harrypotter:Rita Skeeter|Standard wand charms", "focused"],
    ["harrypotter:Rodolphus Lestrange|Cruciatus Curse", "disrupt"],
    ["harrypotter:Ron Weasley|Wand combat hexes", "disrupt"],
    ["harrypotter:Rubeus Hagrid|Raw physical striking", "impact"],
    ["harrypotter:Rufus Scrimgeour|Advanced Auror combat spellcasting", "focused"],
    ["harrypotter:Salazar Slytherin|Parseltongue", "disrupt"],
    ["harrypotter:Seamus Finnigan|Pyrotechnics and explosive charms", "splash"],
    ["harrypotter:Severus Snape|Sectumsempra", "piercing"],
    ["harrypotter:Severus Snape|Snape as Half-Blood Prince|Self-invented curses", "disrupt"],
    ["harrypotter:Sirius Black|Duelling spells", "focused"],
    ["harrypotter:Sybill Trelawney|Non-verbal spells", "focused"],
    ["harrypotter:Theseus Scamander|Auror combat spells", "focused"],
    ["harrypotter:Thunderbird (Frank)|Storm and lightning generation with wings", "area"],
    ["harrypotter:Tina Goldstein|Standard wand-based spellcasting", "focused"],
    ["harrypotter:Viktor Krum|Wand dueling spells", "focused"],
    ["harrypotter:Vincent Crabbe|Fiendfyre curse", "area"],
    ["harrypotter:Winky|Innate house-elf magic", "focused"],
    ["harrypotter:Yusuf Kama|Precision wand dueling", "focused"],
    ["harrypotter:Zouwu|Crushing physical blows", "impact"],
    ["lotr:Ancalagon the Black|Devastating dragon-fire", "area"],
    ["lotr:Arien|Maia spirit of fire who steers the vessel…", "area"],
    ["lotr:Arwen Undómiel|Invocation of river torrents and water…", "area"],
    ["lotr:Aulë|Earthcraft shaping", "barrier"],
    ["lotr:Beorn|Beorn (Bear Form)|Colossal paw swipes", "impact"],
    ["lotr:Carcharoth|Crushing bite", "impact"],
    ["lotr:Durin's Bane|Fiery whip strikes", "piercing"],
    ["lotr:Ecthelion of the Fountain|Helmet-spike ramming attack", "trample"],
    ["lotr:Elendil|Sword strikes with Narsil", "piercing"],
    ["lotr:Elrond|River-control spells", "area"],
    ["lotr:Eärendil|Radiant light emission from the Silmaril", "disrupt"],
    ["lotr:Fingolfin|Swordsmanship with Ringil", "piercing"],
    ["lotr:Finrod Felagund|Songs of Power", "disrupt"],
    ["lotr:Fëanor|Swordsmanship with his own blade", "piercing"],
    ["lotr:Galadriel|Magical fortress demolition", "impact"],
    ["lotr:Gandalf|Gandalf the White|White Wizard Return", "area"],
    ["lotr:Gandalf|Olórin (Uncloaked Maia)|Unveiled Maia", "channelled"],
    ["lotr:Gandalf|Wizard's fire and staff", "channelled"],
    ["lotr:Gil-galad|Spear thrusts with Aeglos", "piercing"],
    ["lotr:Glaurung|Torrential fire-breath", "area"],
    ["lotr:Glorfindel|Elven blade mastery", "piercing"],
    ["lotr:Gothmog (Lord of Balrogs)|Command of fire and shadow", "area"],
    ["lotr:Huan the Hound|Fang and claw combat", "piercing"],
    ["lotr:Húrin Thalion|Heavy battle-axe strikes", "impact"],
    ["lotr:Khamûl the Easterling|Black breath induction", "disrupt"],
    ["lotr:Lúthien Tinúviel|Song of enchantment and sleep", "disrupt"],
    ["lotr:Manwë|Lord of Winds", "area"],
    ["lotr:Meriadoc Brandybuck|Westernesse blade thrust", "piercing"],
    ["lotr:Morgoth (Melkor)|Melkor Unbound|First Dark Power", "channelled"],
    ["lotr:Morgoth (Melkor)|Primordial corruption", "impact"],
    ["lotr:Mouth of Sauron|Dark sorcery and command of foul creatures", "disrupt"],
    ["lotr:Oromë|Mastery of bow", "focused"],
    ["lotr:Ossë|Summoning violent tempests and massive…", "area"],
    ["lotr:Quickbeam|Rending masonry and metal with giant…", "impact"],
    ["lotr:Radagast|Nature-based cleansing spells and light…", "channelled"],
    ["lotr:Saruman|Saruman of Many Colours|Voice compulsion", "disrupt"],
    ["lotr:Saruman|Voice and wizardry", "disrupt"],
    ["lotr:Sauron|Dark Lord's might", "impact"],
    ["lotr:Sauron|Sauron with the One Ring|Dominion of the One", "disrupt"],
    ["lotr:Shelob|Paralyzing stinger venom", "disrupt"],
    ["lotr:Smaug|Torrents of dragon-fire", "area"],
    ["lotr:Thorondor|Talon strikes", "piercing"],
    ["lotr:Tilion|Celestial illumination", "focused"],
    ["lotr:Treebeard|Arboreal crushing and smashing", "impact"],
    ["lotr:Tulkas|Champion of the Valar", "impact"],
    ["lotr:Tuor|Axe strikes with Dramborleg", "piercing"],
    ["lotr:Túrin Turambar|Swordsmanship with Gurthang", "piercing"],
    ["lotr:Uinen|Water manipulation", "disrupt"],
    ["lotr:Ulmo|Oceanic command", "area"],
    ["lotr:Ungoliant|Energy and light draining venom", "disrupt"],
    ["lotr:Varda (Elbereth)|Star-kindling light", "disrupt"],
    ["lotr:Witch-king of Angmar|Morgul-blade strike", "piercing"],
    ["mcu:Abomination|Gamma-powered onslaught", "impact"],
    ["mcu:Adam Warlock|Cosmic energy projection", "focused"],
    ["mcu:Adam Warlock|Magus (Corrupted Warlock)|Magus Dominion", "disrupt"],
    ["mcu:Agatha Harkness|Dark magic bolts", "focused"],
    ["mcu:Ajak|Cosmic energy projection", "focused"],
    ["mcu:Apocalypse|Molecular energy assault", "focused"],
    ["mcu:Arishem the Judge|Celestial judgment", "channelled"],
    ["mcu:Beast|Superhuman brawling", "impact"],
    ["mcu:Black Panther|Black Panther with Infinity Gauntlet|Wakandan Infinity Gambit", "channelled"],
    ["mcu:Black Panther|Intergalactic Emperor T'Challa|Vibranium energy blades", "focused"],
    ["mcu:Black Panther|Kinetic energy discharge", "area"],
    ["mcu:Black Panther|King of the Dead Black Panther|Ancestral Command", "disrupt"],
    ["mcu:Captain America|Worthy Captain America|Lightning summon", "focused"],
    ["mcu:Captain Marvel|Binary (Carol Danvers)|Binary Energy Storm", "area"],
    ["mcu:Captain Marvel|Photon blasts", "focused"],
    ["mcu:Cassandra Nova|Mind control and persuasion", "control"],
    ["mcu:Cosmo the Spacedog|Telekinetic lifting and throwing", "impact"],
    ["mcu:Cyclops|Optic blast", "focused"],
    ["mcu:Doctor Doom|Beyonder-Powered Doom|Beyonder Power Siphon", "channelled"],
    ["mcu:Doctor Doom|Doom 2099|Futuristic plasma blasters", "focused"],
    ["mcu:Doctor Doom|Genius scientist and sorcerer", "focused"],
    ["mcu:Doctor Doom|God Emperor Doom|Battleworld Decree", "channelled"],
    ["mcu:Doctor Doom|Infamous Iron Man (Victor von Doom)|Infamous Armor Systems", "focused"],
    ["mcu:Doctor Doom|Sorcerer Supreme Doctor Doom|Supreme Sorcery", "channelled"],
    ["mcu:Doctor Strange|Black Priest Doctor Strange|Black Priest Word", "disrupt"],
    ["mcu:Doctor Strange|Defender Strange|Magical blade creation", "piercing"],
    ["mcu:Doctor Strange|God of Magic Strange|Mystic Ascendancy", "channelled"],
    ["mcu:Doctor Strange|Mystic arts", "channelled"],
    ["mcu:Doctor Strange|Strange Supreme|Mystic Absorption", "barrier"],
    ["mcu:Druig|Mass mind control", "control"],
    ["mcu:Ego|Energy tentacles and blasts", "disrupt"],
    ["mcu:Electro|High-voltage lightning bolts", "area"],
    ["mcu:Eson the Searcher|Infinity Stone annihilation", "area"],
    ["mcu:Exitar the Exterminator|Planetary extermination", "area"],
    ["mcu:Franklin Richards|Reality reshape", "channelled"],
    ["mcu:Galactus|Power Cosmic discharge", "channelled"],
    ["mcu:Gambit|Charged card", "splash"],
    ["mcu:Gammenon the Gatherer|Life-seed conversion", "disrupt"],
    ["mcu:Gilgamesh|Cosmic energy-infused punch", "impact"],
    ["mcu:Gorr the God Butcher|Necrosword slashes", "piercing"],
    ["mcu:Grandmaster|Melting compliance disc application", "focused"],
    ["mcu:Hank Pym|Controls ants", "disrupt"],
    ["mcu:Hargen the Measurer|Celestial cosmic energy", "focused"],
    ["mcu:Hela|Necro-sword projectile barrage", "piercing"],
    ["mcu:Hulk|Destructive ground smashes", "area"],
    ["mcu:Hulk|Green Scar Hulk|Calculated shockwave stomps", "area"],
    ["mcu:Hulk|Immortal Hulk|Green Door Return", "recover"],
    ["mcu:Hulk|Maestro Hulk|Maestro Dominion", "impact"],
    ["mcu:Hulk|Titan Hulk|Titan Rampage", "trample"],
    ["mcu:Hulk|World Breaker Hulk|World Breaker Shockwave", "area"],
    ["mcu:Human Torch|Supernova blast", "area"],
    ["mcu:Ikaris|Cosmic eye beams", "backline"],
    ["mcu:Invisible Woman|Invisible force field crush", "barrier"],
    ["mcu:Iron Fist|Iron Fist punch", "impact"],
    ["mcu:Iron Man|Bleeding Edge Iron Man|Energy hammer generation", "impact"],
    ["mcu:Iron Man|Godbuster Iron Man|Celestial-tier energy projection", "focused"],
    ["mcu:Iron Man|Model Prime Iron Man|Morphing energy blades", "piercing"],
    ["mcu:Iron Man|Nanotech Mark L|Repulsor rays", "focused"],
    ["mcu:Iron Man|Repulsor blast", "focused"],
    ["mcu:Iron Man|Superior Iron Man|Endo-Sym armor", "barrier"],
    ["mcu:Ironheart|Wrist-mounted energy blasters", "focused"],
    ["mcu:Janet van Dyne|Bio-electric wasp stings", "focused"],
    ["mcu:Jean Grey|Dark Phoenix|Phoenix Unbound", "area"],
    ["mcu:Jean Grey|Phoenix Force Jean Grey|Phoenix Rebirth", "recover"],
    ["mcu:Jean Grey|Psionic force", "disrupt"],
    ["mcu:Jean Grey|White Phoenix of the Crown|White Hot Room Judgment", "channelled"],
    ["mcu:Jemiah the Analyzer|Celestial cosmic energy", "focused"],
    ["mcu:Juggernaut|Unstoppable charge", "trample"],
    ["mcu:Kaecilius|Magical blade creation", "piercing"],
    ["mcu:Kang the Conqueror|Plasma energy blasts", "focused"],
    ["mcu:Kingo|Cosmic energy finger-blasts", "focused"],
    ["mcu:Kitty Pryde|Phased strike", "piercing"],
    ["mcu:Loki|Energy blasts via scepter or magical…", "focused"],
    ["mcu:Loki|God of Stories Loki (TVA)|Branches Held Together", "channelled"],
    ["mcu:Loki|God of Stories Loki|Narrative Rewrite", "channelled"],
    ["mcu:Luke Cage|Superhuman punch", "impact"],
    ["mcu:Magneto|Magnetic assault", "disrupt"],
    ["mcu:Makkari|Sonic boom shockwaves", "area"],
    ["mcu:Mantis|Empathic projection", "disrupt"],
    ["mcu:Mister Sinister|Clone and genetic assault", "disrupt"],
    ["mcu:Knull|Living abyss and All-Black", "area"],
    ["mcu:Knull|King in All|Union of light and darkness", "area"],
    ["anime:Goku|Kamehameha", "area"],
    ["anime:Goku|Great Ape|Great Ape mouth energy wave", "area"],
    ["anime:Goku|Super Saiyan|Super Saiyan Kamehameha", "area"],
    ["anime:Goku|Super Saiyan 4|Super Saiyan 4 Kamehameha", "area"],
    ["anime:Goku|Super Saiyan Blue|God Kamehameha", "area"],
    ["anime:Goku|Ultra Instinct|Silver Dragon Flash", "focused"],
    ["anime:Frieza|Death Ball", "area"],
    ["anime:Frieza|Golden Frieza|Golden Death Beam", "piercing"],
    ["anime:Frieza|Black Frieza|Black Frieza strike", "focused"],
    ["anime:Piccolo|Special Beam Cannon", "piercing"],
    ["anime:Piccolo|Orange Piccolo|Orange Special Beam Cannon", "piercing"],
    ["anime:Hit|Time-Skip strike", "focused"],
    ["anime:Saitama|Serious Punch", "area"],
    ["anime:Satoru Gojo|Hollow Purple", "area"],
    ["anime:Ichigo Kurosaki|Getsuga Tenshō", "piercing"],
    ["anime:Ichigo Kurosaki|Bankai (Tensa Zangetsu)|Black Getsuga Tenshō", "piercing"],
    ["anime:Ichigo Kurosaki|Vasto Lorde Ichigo|Vasto Lorde Cero", "area"],
    ["anime:Ichigo Kurosaki|Mugetsu (Final Getsuga Tenshō)|Mugetsu", "area"],
    ["anime:Tobi (Obito Uchiha)|Kamui", "backline"],
    ["anime:Tobi (Obito Uchiha)|Ten-Tails Jinchūriki Obito|Truth-Seeking Balls", "area"],
    ["anime:Jinbe|Fish-Man Karate: Vagabond Drill", "impact"],
    ["anime:Koro-sensei|Mach 20 tentacle strikes", "haste"],
    ["anime:Doraemon|Air Cannon", "impact"],
    ["games:Sun Wukong|Pillar Slam", "area"],
    ["games:Ice Climbers|Blizzard", "control"],
    ["games:Roy|Flare Blade", "impact"],
    ["games:Sun Wukong|Law of Heaven and Earth|Pillar of Heaven", "area"],
    ["lotr:Helm Hammerhand|Wraith of the Hornburg|Blow out of the snow", "disrupt"],
    ["actionmovies:Godzilla|Atomic Breath", "channelled"],
    ["actionmovies:Godzilla|Thermonuclear Godzilla|Thermonuclear Pulse", "area"],
    ["actionmovies:Godzilla|Evolved Godzilla|Evolved Atomic Breath", "piercing"],
    ["actionmovies:Maturin|Cage of the Falling Star", "disrupt"],
    ["anime:Kurama|Tailed Beast Ball", "area"],
    ["anime:Vegeta|Final Flash", "area"],
    ["anime:Vegeta|Super Saiyan|Big Bang Attack", "area"],
    ["anime:Vegeta|Super Saiyan Blue (Evolved)|Blue Final Flash", "area"],
    ["anime:Vegeta|Ultra Ego|Hakai energy strike", "focused"],
    ["anime:Vegeta|Super Saiyan 3|Super Saiyan 3 Galick Gun", "piercing"],
    ["anime:Gohan|Masenko", "piercing"],
    ["anime:Gohan|Super Saiyan 2|Father-Son Kamehameha", "area"],
    ["anime:Gohan|Ultimate Gohan|Ultimate Kamehameha", "area"],
    ["anime:Gohan|Beast Gohan|Beast Special Beam Cannon", "piercing"],
    ["anime:Cell|Solar Kamehameha", "area"],
    ["anime:Cell|Super Perfect Cell|Super Perfect Kamehameha", "area"],
    ["anime:Majin Buu|Candy Beam", "disrupt"],
    ["anime:Majin Buu|Super Buu|Human Extinction Attack", "area"],
    ["anime:Majin Buu|Kid Buu|Planet Burst", "area"],
    ["anime:Beerus|Hakai", "focused"],
    ["anime:Broly|Gigantic Roar", "area"],
    ["anime:Broly|Legendary Super Saiyan (Full Power)|Eraser Cannon", "area"],
    ["anime:Jiren|Power Impact", "impact"],
    ["anime:Jiren|Full Power Jiren|Full Power Energy Wave", "area"],
    ["anime:Future Trunks|Shining Sword Attack", "piercing"],
    ["anime:Future Trunks|Super Saiyan Rage|Sword of Hope", "focused"],
    ["anime:Goku Black|Black Kamehameha", "area"],
    ["anime:Goku Black|Super Saiyan Rosé|Violent Rage", "area"],
    ["anime:Android 18|Power Blitz", "focused"],
    ["anime:Krillin|Destructo Disc", "piercing"],
    ["anime:Master Roshi|Kamehameha", "area"],
    ["anime:Master Roshi|MAX Power|MAX Power Kamehameha", "area"],
    ["mcu:Ghost Rider (Johnny Blaze)|Hellfire and the Penance Stare", "disrupt"],
    ["mcu:Ghost Rider (Johnny Blaze)|King of Hell|Damnation Stare", "disrupt"],
    ["mcu:Venom|Symbiote tendril barrage", "impact"],
    ["mcu:Venom|King in Black|Hive-king axe of light", "area"],
    ["mcu:Carnage|Symbiote blade frenzy", "piercing"],
    ["mcu:Red Hulk|Overheating gamma blows", "impact"],
    ["mcu:Mephisto|Hellfire and soul-binding magic", "disrupt"],
    ["mcu:Colossus|Organic steel haymaker", "impact"],
    ["mcu:Miles Morales|Venom strike", "disrupt"],
    ["mcu:Ebony Maw|Telekinetic debris binding", "disrupt"],
    ["mcu:Proxima Midnight|Star-forged spear volley", "piercing"],
    ["mcu:Corvus Glaive|Vibranium-piercing glaive", "piercing"],
    ["mcu:Cull Obsidian|Chain-hammer smash", "impact"],
    ["mcu:Dweller-in-Darkness|Soul consumption", "focused"],
    ["mcu:Great Protector|Water constructs", "area"],
    ["mcu:Dormammu|Dark Dimension magic", "area"],
    ["mcu:Annihilus|Cosmic Control Rod", "piercing"],
    ["mcu:Aldrich Killian|Extremis Killian|Extremis heat", "impact"],
    ["toons:Twilight Sparkle|Magic beam and teleport", "disrupt"],
    ["toons:Rainbow Dash|Sonic Rainboom dive", "impact"],
    ["toons:Pinkie Pie|Party cannon blast", "disrupt"],
    ["toons:Flame Princess|Fireball barrage", "area"],
    ["toons:Megamind|De-gun and brainbots", "disrupt"],
    ["toons:Ice King|Ice bolt", "disrupt"],
    ["toons:Light Fury|Plasma blast", "piercing"],
    ["toons:Dragon (Shrek)|Dragon fire", "area"],
    ["toons:Shere Khan|Tiger pounce", "impact"],
    ["toons:Princess Bubblegum|Candy science arsenal", "disrupt"],
    ["toons:Manny (Ice Age)|Tusk charge", "trample"],
    ["toons:The Mask|Pocket arsenal", "disrupt"],
    ["toons:White Diamond|Color-draining ray", "disrupt"],
    ["toons:Pink Diamond|Shattering scream", "disrupt"],
    ["toons:Lapis Lazuli|Water fist", "impact"],
    ["toons:Amethyst|Whip lash", "piercing"],
    ["toons:The Iron Giant|Defensive ray", "area"],
    ["toons:Timmy Turner|Cleft the Boy Chin Wonder|Utility cleft", "disrupt"],
    ["toons:Cosmo|Wand mishap", "area"],
    ["toons:Wanda|Wish granted", "focused"],
    ["toons:The Crimson Chin|Chin strike", "impact"],
    ["toons:Mermaid Man|Shrink ray", "disrupt"],
    ["toons:Barnacle Boy|Sulfur vision", "focused"],
    ["toons:Barnacle Boy|Barnacle Man|Sulfur vision at full blast", "focused"],
    ["toons:Ben Tennyson|Omnitrix quick change", "disrupt"],
    ["toons:Ben Tennyson|Heatblast|Pyronite fire blast", "splash"],
    ["toons:Ben Tennyson|Wildmutt|Vulpimancer pounce", "impact"],
    ["toons:Ben Tennyson|Diamondhead|Petrosapien crystal spikes", "piercing"],
    ["toons:Ben Tennyson|XLR8|Kineceleran blitz", "haste"],
    ["toons:Ben Tennyson|Grey Matter|Galvan nerve pinch", "control"],
    ["toons:Ben Tennyson|Four Arms|Tetramand four-fist pummel", "impact"],
    ["toons:Ben Tennyson|Stinkfly|Lepidopterran slime spray", "disrupt"],
    ["toons:Ben Tennyson|Ripjaws|Piscciss Volann jaw crush", "piercing"],
    ["toons:Ben Tennyson|Upgrade|Mechamorph plasma beam", "focused"],
    ["toons:Ben Tennyson|Ghostfreak|Ectonurite possession", "control"],
    ["toons:Ben Tennyson|Alien X|Motion carried", "area"],
    ["toons:Captain Planet|Elemental fist", "impact"],
    ["games:Spawn|Necroplasm blast and Hell chains", "disrupt"],
    ["games:Spawn|Angel Form (Armageddon)|Limitless necroplasm of the Mother", "area"],
    ["invincible:Invincible|Viltrumite haymaker barrage", "impact"],
    ["invincible:Invincible|Emperor Mark|Emperor's sun-forged onslaught", "impact"],
    ["invincible:Omni-Man|Viltrumite war-hardened pummeling", "impact"],
    ["invincible:Thragg|Grand Regent's killing blows", "impact"],
    ["invincible:Conquest|Veteran's brutal combination", "impact"],
    ["invincible:Anissa|Viltrumite ramming strike", "impact"],
    ["invincible:Thaedus|Ancient Viltrumite's blows", "impact"],
    ["invincible:Kregg|General's crushing assault", "impact"],
    ["invincible:Kid Omni-Man|Half-Viltrumite flurry", "impact"],
    ["invincible:Atom Eve|Matter-reshaping energy blast", "area"],
    ["invincible:Allen the Alien|Unopan champion haymakers", "impact"],
    ["invincible:Battle Beast|Dornian mace and claw onslaught", "trample"],
    ["invincible:Space Racer|Infinity Ray", "piercing"],
    ["invincible:The Immortal|Centuries-trained strikes", "impact"],
    ["invincible:Robot|Combat drone barrage", "area"],
    ["invincible:Rex Splode|Charged-object explosion", "area"],
    ["invincible:Dupli-Kate|Duplicate dogpile", "area"],
    ["invincible:Monster Girl|Monster-form pummel", "trample"],
    ["invincible:Shrinking Ray|Six-inch surprise strike", "focused"],
    ["invincible:Black Samson|Strongman haymaker", "impact"],
    ["invincible:Bulletproof|Absorbed-impact punch", "impact"],
    ["invincible:War Woman|Mace of the Other Realms", "impact"],
    ["invincible:Angstrom Levy|Dimensional portal hurl", "backline"],
    ["invincible:Dinosaurus|Tyrant jaws", "piercing"],
    ["invincible:Powerplex|Absorbed-energy discharge", "area"],
    ["invincible:Red Rush|Supersonic blur strikes", "haste"],
    ["invincible:Aquarus|Hydrokinetic water spheres", "impact"],
    ["invincible:Martian Man|Gorilla-form smash", "impact"],
    ["invincible:Green Ghost|Phasing scramble", "disrupt"],
    ["invincible:Darkwing II|Shadowverse ambush", "backline"],
    ["invincible:Mauler Twins|Twin energy-weapon volley", "area"],
    ["theboys:Homelander|Heat vision", "area"],
    ["theboys:Homelander|V-One Homelander|V-One heat vision", "area"],
    ["theboys:Billy Butcher|Temp V Butcher|Gold heat vision", "area"],
    ["theboys:Billy Butcher|Compound V Butcher|Tentacle lash", "area"],
    ["theboys:Hughie Campbell|Temp V Hughie|Teleporting punch", "impact"],
    ["theboys:Starlight|Light blast", "area"],
    ["theboys:Frenchie|Homemade explosives", "area"],
    ["theboys:Kimiko|Bare-handed dismantling", "impact"],
    ["theboys:Kimiko|Irradiated Kimiko|Radioactive chest blast", "area"],
    ["theboys:A-Train|Thousand-mile-an-hour run-through", "area"],
    ["theboys:The Deep|Call of the sea creatures", "area"],
    ["theboys:Queen Maeve|Short sword flurry", "impact"],
    ["theboys:Black Noir|Silent knife work", "backline"],
    ["theboys:Black Noir II|Masked flying charge", "impact"],
    ["theboys:Soldier Boy|Radioactive chest blast", "area"],
    ["theboys:Stormfront|Purple lightning", "area"],
    ["theboys:Ryan Butcher|Untrained heat vision", "area"],
    ["theboys:Victoria Neuman|Hemokinetic burst", "backline"],
    ["theboys:Firecracker|Finger-snap sparks", "area"],
    ["theboys:Lamplighter|Lamp-staff blaze", "area"],
    ["theboys:Translucent|Unseen beating", "backline"],
    ["theboys:Crimson Countess|Crimson fireball", "area"],
    ["theboys:Gunpowder|Ricochet trick shot", "backline"],
    ["theboys:Mindstorm|Nightmare trance", "backline"],
    ["theboys:Tek Knight|Battle-suit gadget barrage", "area"],
    ["theboys:Oh Father|Sonic sermon", "area"],
    ["theboys:Bombsight|Dive-bomb landing", "area"],
    ["theboys:Marie Moreau|Blood whips", "area"],
    ["theboys:Jordan Li|Shifting energy blast", "area"],
    ["theboys:Emma Meyer|Bug-sized ambush", "backline"],
    ["theboys:Emma Meyer|Giant Emma|Giant stomp", "area"],
    ["theboys:Cate Dunlap|Commanding touch", "backline"],
    ["theboys:Sam Riordan|Puppet-show rampage", "area"],
    ["theboys:Golden Boy|Golden inferno", "area"],
    ["theboys:Andre Anderson|Magnetic metal storm", "area"],
    ["theboys:Cipher|Body puppetry", "backline"],
    ["actionmovies:Hellboy|Right Hand of Doom", "impact"],
    ["actionmovies:Pennywise|Deadlights", "disrupt"],
    ["actionmovies:Frankenstein's Monster|Crushing grip", "impact"],
    ["actionmovies:RoboCop|Auto-9 burst", "piercing"],
    ["actionmovies:Neytiri|Na'vi longbow", "piercing"],
    ["mcu:The Punisher|Cosmic Ghost Rider|Cosmic Penance and Power Cosmic hellfire", "area"],
    ["mcu:Phil Coulson|Ghost Rider (Phil Coulson)|Hellfire incineration", "focused"],
    ["mcu:Doctor Strange|Damnation Ghost Rider|Damned sorcery and hellfire", "disrupt"],
    ["mcu:Captain Marvel|Damnation Ghost Rider|Hellfire photon blast", "area"],
    ["mcu:Black Panther|Damnation Ghost Rider|Hellfire vibranium claws", "piercing"],
    ["mcu:Hawkeye|Damnation Ghost Rider|Hellfire arrows", "piercing"],
    ["mcu:Falcon|Damnation Ghost Rider|Hellfire wing dive", "impact"],
    ["mcu:Ghost Rider (Johnny Blaze)|Zombie Ghost Rider|Hellfire and the zombie hunger", "focused"],
    ["mcu:Monica Rambeau|Energy absorption and redirection", "barrier"],
    ["mcu:Mordo|Draining another sorcerer's magic", "disrupt"],
    ["mcu:Ms. Marvel|Hard-light giant fists", "impact"],
    ["mcu:Mysterio|Holographic illusion casting", "disrupt"],
    ["mcu:Mystique|Shapeshifter ambush", "backline"],
    ["mcu:Namor|Phoenix Five Namor|Phoenix Tide", "area"],
    ["mcu:Cyclops|Phoenix Five Cyclops|Phoenix-boosted optic blast", "focused"],
    ["mcu:Gambit|Horseman Death|Death Charge", "splash"],
    ["mcu:Juggernaut|Kuurth, Breaker of Stone|Stone-breaking charge", "trample"],
    ["mcu:Juggernaut|Captain Universe|Uni-Power strike", "trample"],
    ["mcu:Juggernaut|Trion Juggernaut|Boosted Crimson Gem charge", "trample"],
    ["mcu:Beast|Cat-Beast|Feline claws", "impact"],
    ["mcu:Kitty Pryde|Black Vortex Kitty|Cosmic phase strike", "piercing"],
    ["mcu:Mister Sinister|Dreaming Celestial Sinister|Celestial copy-making", "disrupt"],
    ["mcu:Mystique|Radiation Mystique|Talon strikes", "piercing"],
    ["mcu:Sabretooth|Weapon X Sabretooth|Adamantium claws", "piercing"],
    ["mcu:Namor|Vibranium spear strikes", "piercing"],
    ["mcu:Nezarr the Calculator|Cosmic energy blast", "focused"],
    ["mcu:Nightcrawler|Teleporting sword strike", "backline"],
    ["mcu:Odin|Odin in Destroyer Armor|Destroyer energy discharge", "focused"],
    ["mcu:Odin|Odinforce discharge", "focused"],
    ["mcu:Odin|Young Odin (Prehistoric Avengers)|Primordial Odinforce", "focused"],
    ["mcu:Oneg the Prober|Celestial cosmic energy", "focused"],
    ["mcu:Pepper Potts|Repulsor blasts", "focused"],
    ["mcu:Phastos|Cosmic energy construct generation", "disrupt"],
    ["mcu:Professor X|Telepathic mind insertion", "disrupt"],
    ["mcu:Red Skull|Tesseract-powered pistol blasts", "focused"],
    ["mcu:Rocket|Hadron Enforcer", "splash"],
    ["mcu:Rogue|Absorbed Ms. Marvel strike", "impact"],
    ["mcu:Ronan the Accuser|Universal Weapon concussive blasts", "impact"],
    ["mcu:Sabretooth|Claw slash", "piercing"],
    ["mcu:Sandman|Sandstorm dispersal", "area"],
    ["mcu:Scarlet Witch|Chaos hex", "disrupt"],
    ["mcu:Scarlet Witch|Darkhold Scarlet Witch|Darkhold Hex", "disrupt"],
    ["mcu:Scarlet Witch|House of M Scarlet Witch|No More Mutants", "disrupt"],
    ["mcu:Scarlet Witch|Scarlet Witch of Wundagore|Wundagore Chaos Hex", "area"],
    ["mcu:Sentry|Death Seed Sentry|Death Seed Revival", "recover"],
    ["mcu:Sentry|Overwhelming superhuman strength", "trample"],
    ["mcu:Sentry|The Void (Sentry)|The Void Unleashed", "area"],
    ["mcu:Sersi|Atomic matter transmutation", "disrupt"],
    ["mcu:Shang-Chi|Ring-powered energy blast", "focused"],
    ["mcu:She-Hulk|Gamma-powered strikes and shockwaves", "area"],
    ["mcu:Shuri|Vibranium energy-blast gauntlets", "focused"],
    ["mcu:Silver Surfer|Cosmic energy blasts", "focused"],
    ["mcu:Silver Surfer|Silver Surfer Black|Black Cosmic Alchemy", "disrupt"],
    ["mcu:Smart Hulk|Hulk-level physical strikes", "impact"],
    ["mcu:Spider-Man|Cosmic Spider-Man (Captain Universe)|Enigma Force Burst", "channelled"],
    ["mcu:Spider-Man|Symbiote Spider-Man|Living Suit Strike", "impact"],
    ["mcu:Sprite|Complex holographic illusions", "disrupt"],
    ["mcu:Storm|Lightning and storm", "area"],
    ["mcu:Tefral the Surveyor|Celestial cosmic energy", "focused"],
    ["mcu:Thanos|Brute physical pummeling", "impact"],
    ["mcu:Thanos|Heart of the Universe Thanos|Heart of the Universe", "channelled"],
    ["mcu:Thanos|Infinity Gauntlet Thanos|Infinity Stone Command", "disrupt"],
    ["mcu:Thanos|King Thanos|End-of-Time Onslaught", "impact"],
    ["mcu:The Ancient One|Eldritch whips and shields", "barrier"],
    ["mcu:The Thing|Heavy rock punches", "impact"],
    ["mcu:The Wasp|Bio-electric stinger blasts", "focused"],
    ["mcu:The Watcher|Cosmic intervention", "channelled"],
    ["mcu:Thena|Cosmic energy blade creation", "piercing"],
    ["mcu:Thor|God of Thunder lightning strike", "focused"],
    ["mcu:Thor|Herald of Thunder Thor|Power Cosmic Storm", "area"],
    ["mcu:Thor|King Thor|All-Father Thunder", "area"],
    ["mcu:Thor|Necrosword Thor|All-Black Tempest", "area"],
    ["mcu:Thor|Rune King Thor|Unweave the Ragnarok Cycle", "channelled"],
    ["mcu:Tiamut the Dreaming Celestial|Celestial Emergence", "area"],
    ["mcu:Ultron|Infinity Ultron|Infinity Stone Barrage", "area"],
    ["mcu:Ultron|Phalanx Ultron|Assimilating beings into the Phalanx…", "control"],
    ["mcu:Ultron|Plasma energy blasts", "focused"],
    ["mcu:Vision|Mind Stone energy projection", "focused"],
    ["mcu:War Machine|Iron Patriot (Rhodey)|Repulsor blasts", "focused"],
    ["mcu:War Machine|Repulsor blasts", "focused"],
    ["mcu:Whiplash|High-voltage plasma whips", "piercing"],
    ["mcu:Wolverine|Adamantium claw slashing and stabbing", "piercing"],
    ["mcu:Wolverine|Hellverine (Logan)|Hellfire Claws", "piercing"],
    ["mcu:Wolverine|Old Man Logan|Adamantium claw slashing", "piercing"],
    ["mcu:Wolverine|Phoenix Wolverine|Phoenix Claws", "piercing"],
    ["mcu:Wolverine|Weapon X Wolverine|Adamantium claw strikes", "piercing"],
    ["mcu:Wong|Eldritch magic whip and blade generation", "disrupt"],
    ["mcu:Xu Wenwu|Ten Rings energy shockwaves", "area"],
    ["mcu:Zeus|Thunderbolt divine lightning projection", "focused"],
    ["mcu:Ziran the Tester|Uni-Mind dispersal", "disrupt"],
    ["muppets:Abby Cadabby|Spellcasting via fairy wand", "disrupt"],
    ["muppets:Crazy Harry|Detonation charges", "splash"],
    ["muppets:Dr. Bunsen Honeydew|Experimental inventions", "disrupt"],
    ["muppets:Dr. Julius Strangepork|Dissolvatron ray", "focused"],
    ["muppets:Miss Piggy|Karate chop", "impact"],
    ["muppets:The Amazing Mumford|Wand casting", "disrupt"],
    ["muppets:The Count|Lightning summon", "focused"],
    ["pokemon:Abra|Psychic powers", "disrupt"],
    ["pokemon:Alakazam|Mega Alakazam|Expanded psychic blasts", "focused"],
    ["pokemon:Alakazam|Psychic", "focused"],
    ["pokemon:Arcanine|Flamethrower", "focused"],
    ["pokemon:Articuno|Ice Beam", "focused"],
    ["pokemon:Bellsprout|Vine Whip", "disrupt"],
    ["pokemon:Blastoise|Gigantamax Blastoise|Water Spout", "area"],
    ["pokemon:Blastoise|Mega Blastoise|Flash Cannon", "focused"],
    ["pokemon:Blastoise|Water Gun", "focused"],
    ["pokemon:Bulbasaur|Solar Beam", "channelled"],
    ["pokemon:Butterfree|Gigantamax Butterfree|G-Confuse Ray", "disrupt"],
    ["pokemon:Butterfree|Sleep Powder", "disrupt"],
    ["pokemon:Charizard|Flamethrower", "focused"],
    ["pokemon:Charizard|Gigantamax Charizard|Flamethrower", "focused"],
    ["pokemon:Charizard|Mega Charizard X|Dragon Flame", "focused"],
    ["pokemon:Charizard|Mega Charizard Y|Solar Inferno", "area"],
    ["pokemon:Charmander|Flamethrower", "focused"],
    ["pokemon:Charmeleon|Flamethrower", "focused"],
    ["pokemon:Clefable|Psychic", "focused"],
    ["pokemon:Clefairy|Metronome", "channelled"],
    ["pokemon:Cloyster|Icicle Spear", "piercing"],
    ["pokemon:Cubone|Earthquake", "area"],
    ["pokemon:Dewgong|Ice Beam", "focused"],
    ["pokemon:Diglett|Earthquake", "area"],
    ["pokemon:Dragonair|Hyper Beam", "focused"],
    ["pokemon:Dragonite|Hyper Beam", "focused"],
    ["pokemon:Dratini|Wrap", "disrupt"],
    ["pokemon:Drowzee|Hypnosis", "disrupt"],
    ["pokemon:Dugtrio|Earthquake", "area"],
    ["pokemon:Eevee|Gigantamax Eevee|G-Max Cuddle", "disrupt"],
    ["pokemon:Electabuzz|Thunder Punch", "impact"],
    ["pokemon:Electrode|Thunderball", "splash"],
    ["pokemon:Exeggcute|Confusion", "disrupt"],
    ["pokemon:Exeggutor|Psychic", "focused"],
    ["pokemon:Flareon|Flamethrower", "focused"],
    ["pokemon:Gastly|Hypnosis", "disrupt"],
    ["pokemon:Gengar|Gigantamax Gengar|G-Max Terror", "disrupt"],
    ["pokemon:Gengar|Mega Gengar|Shadow Trap", "disrupt"],
    ["pokemon:Gengar|Shadow Ball", "focused"],
    ["pokemon:Gloom|Stun Spore", "disrupt"],
    ["pokemon:Golbat|Bite", "piercing"],
    ["pokemon:Goldeen|Waterfall", "impact"],
    ["pokemon:Golduck|Confusion", "disrupt"],
    ["pokemon:Golem|Earthquake", "area"],
    ["pokemon:Graveler|Rollout", "trample"],
    ["pokemon:Growlithe|Flame Wheel", "impact"],
    ["pokemon:Gyarados|Mega Gyarados|Waterfall", "impact"],
    ["pokemon:Gyarados|Waterfall", "impact"],
    ["pokemon:Haunter|Lick", "disrupt"],
    ["pokemon:Hitmonchan|Fire Punch", "impact"],
    ["pokemon:Horsea|Water Gun", "focused"],
    ["pokemon:Hypno|Psychic", "focused"],
    ["pokemon:Ivysaur|Solar Beam", "channelled"],
    ["pokemon:Jigglypuff|Sing", "disrupt"],
    ["pokemon:Jolteon|Thunderbolt", "focused"],
    ["pokemon:Jynx|Ice Punch", "impact"],
    ["pokemon:Kabutops|Waterfall", "impact"],
    ["pokemon:Kabuto|Water Gun", "focused"],
    ["pokemon:Kadabra|Psychic", "focused"],
    ["pokemon:Kingler|Gigantamax Kingler|G-Max Foam Burst", "disrupt"],
    ["pokemon:Kingler|Water Gun", "focused"],
    ["pokemon:Koffing|Sludge", "piercing"],
    ["pokemon:Krabby|Vice Grip", "impact"],
    ["pokemon:Lapras|Gigantamax Lapras|Ice Beam", "barrier"],
    ["pokemon:Lapras|Ice Beam", "focused"],
    ["pokemon:Machamp|Gigantamax Machamp|G-Max Chi Strike", "impact"],
    ["pokemon:Magmar|Flamethrower", "focused"],
    ["pokemon:Magnemite|Thunder Shock", "disrupt"],
    ["pokemon:Magneton|Thunderbolt", "focused"],
    ["pokemon:Marowak|Alolan Marowak|Flame Wheel", "impact"],
    ["pokemon:Meowth|Alolan Meowth|Dark Pulse", "disrupt"],
    ["pokemon:Meowth|Gigantamax Meowth|G-Max Gold Rush", "area"],
    ["pokemon:Mewtwo|Mega Mewtwo X|Mega Psychic Combat", "impact"],
    ["pokemon:Mewtwo|Mega Mewtwo Y|Mega Psychic Pressure", "disrupt"],
    ["pokemon:Mewtwo|Psystrike", "focused"],
    ["pokemon:Mew|Psychic", "focused"],
    ["pokemon:Moltres|Flamethrower", "focused"],
    ["pokemon:Mr. Mime|Psychic", "focused"],
    ["pokemon:Muk|Alolan Muk|Bite", "piercing"],
    ["pokemon:Muk|Sludge Bomb", "splash"],
    ["pokemon:Nidoking|Earthquake", "area"],
    ["pokemon:Nidoqueen|Earth Power", "impact"],
    ["pokemon:Ninetales|Alolan Ninetales|Ice Beam", "focused"],
    ["pokemon:Ninetales|Flamethrower", "focused"],
    ["pokemon:Omanyte|Water Gun", "focused"],
    ["pokemon:Omastar|Hydro Pump", "focused"],
    ["pokemon:Pidgeotto|Sand-Attack", "disrupt"],
    ["pokemon:Pidgeot|Gust", "impact"],
    ["pokemon:Pidgeot|Mega Pidgeot|Hurricane", "area"],
    ["pokemon:Pidgey|Sand-Attack", "disrupt"],
    ["pokemon:Pikachu|Gigantamax Pikachu|Max Lightning", "focused"],
    ["pokemon:Pikachu|Partner Pikachu|Zippy Zap", "haste"],
    ["pokemon:Pikachu|Thunderbolt", "focused"],
    ["pokemon:Poliwag|Water Gun", "focused"],
    ["pokemon:Poliwhirl|Water Gun", "focused"],
    ["pokemon:Poliwrath|Waterfall", "impact"],
    ["pokemon:Ponyta|Flame Wheel", "impact"],
    ["pokemon:Psyduck|Psychic", "focused"],
    ["pokemon:Raichu|Alolan Raichu|Thunderbolt", "focused"],
    ["pokemon:Raichu|Thunderbolt", "focused"],
    ["pokemon:Rapidash|Fire Blast", "splash"],
    ["pokemon:Rhydon|Earthquake", "area"],
    ["pokemon:Rhyhorn|Take Down", "trample"],
    ["pokemon:Sandshrew|Alolan Sandshrew|Ice Ball", "impact"],
    ["pokemon:Sandshrew|Sand-Attack", "disrupt"],
    ["pokemon:Sandslash|Alolan Sandslash|Icicle Crash", "impact"],
    ["pokemon:Sandslash|Earthquake", "area"],
    ["pokemon:Scyther|X-Scissor", "piercing"],
    ["pokemon:Seadra|Water Gun", "focused"],
    ["pokemon:Seaking|Waterfall", "impact"],
    ["pokemon:Seel|Ice Beam", "focused"],
    ["pokemon:Shellder|Water Gun", "focused"],
    ["pokemon:Slowbro|Galarian Slowbro|Psychic", "focused"],
    ["pokemon:Slowbro|Mega Slowbro|Psychic", "focused"],
    ["pokemon:Slowbro|Water Gun", "focused"],
    ["pokemon:Slowpoke|Water Gun", "focused"],
    ["pokemon:Squirtle|Water Gun", "focused"],
    ["pokemon:Starmie|Ice Beam", "focused"],
    ["pokemon:Staryu|Water Gun", "focused"],
    ["pokemon:Tentacool|Water Gun", "focused"],
    ["pokemon:Tentacruel|Hydro Pump", "focused"],
    ["pokemon:Vaporeon|Aurora Beam", "focused"],
    ["pokemon:Venomoth|Psychic", "focused"],
    ["pokemon:Venonat|Tackle", "impact"],
    ["pokemon:Venusaur|Gigantamax Venusaur|Solar Beam", "channelled"],
    ["pokemon:Venusaur|Mega Venusaur|Solar Beam", "channelled"],
    ["pokemon:Venusaur|Solar Beam", "channelled"],
    ["pokemon:Victreebel|Acid", "piercing"],
    ["pokemon:Voltorb|Thunderbolt", "focused"],
    ["pokemon:Vulpix|Alolan Vulpix|Ice Beam", "focused"],
    ["pokemon:Vulpix|Flamethrower", "focused"],
    ["pokemon:Wartortle|Water Gun", "focused"],
    ["pokemon:Zapdos|Thunder", "focused"],
    ["pokemon:Zubat|Confuse Ray", "confusion"],
    ["rangers:Black Ranger|Adam Park · Mighty Morphin · Black Ninja Ranger|Ninja Ranger technique", "haste"],
    ["rangers:Black Ranger|Adam Park · Mighty Morphin · Black Power Ranger|Power Axe", "impact"],
    ["rangers:Black Ranger|Carlos Vallerte · In Space · Black Space Ranger|Lunar Lance", "piercing"],
    ["rangers:Black Ranger|Chase Randall · Dino Charge · Dino Charge Black Ranger|Para Chopper", "piercing"],
    ["rangers:Black Ranger|Corcus · Alien Rangers · Black Aquitar Ranger|Sword", "piercing"],
    ["rangers:Black Ranger|Danny Delgado · Wild Force · Black Bison Wild Force Ranger|Black Bison Axe", "impact"],
    ["rangers:Black Ranger|Dillon · RPM · Ranger Black|Nitro Blaster", "focused"],
    ["rangers:Black Ranger|Jake Holling · Megaforce · Megaforce Black Ranger|Snake Ax", "impact"],
    ["rangers:Black Ranger|Javi Garcia · Cosmic Fury · Cosmic Fury Black Ranger|Stego Spike Axe", "piercing"],
    ["rangers:Black Ranger|Javi Garcia · Dino Fury · Dino Fury Black Ranger|Chromafury Saber", "piercing"],
    ["rangers:Black Ranger|Tommy Oliver · Dino Thunder · Black Dino Ranger|Dino Gem invisibility", "backline"],
    ["rangers:Black Ranger|Will Aton · Operation Overdrive · Black Overdrive Ranger|Drive Slammer", "impact"],
    ["rangers:Blue Ranger|Billy Cranston · Mighty Morphin · Blue Ninja Ranger|Ninja Ranger technique", "haste"],
    ["rangers:Blue Ranger|Blake Bradley · Ninja Storm Navy · Blue Ranger|Navy Antler", "piercing"],
    ["rangers:Blue Ranger|Bridge Carson · S.P.D. Blue · Blue Ranger|Aura reading", "focused"],
    ["rangers:Blue Ranger|Cestro · Alien Rangers · Blue Aquitar Ranger|Sword", "piercing"],
    ["rangers:Blue Ranger|Chad Lee · Lightspeed Rescue · Blue Lightspeed Rescue Ranger|Rescue Laser", "focused"],
    ["rangers:Blue Ranger|Dax Lo · Operation Overdrive · Blue Overdrive Ranger|Drive Vortex", "area"],
    ["rangers:Blue Ranger|Ethan James · Dino Thunder · Blue Dino Ranger|Dino Gem armor", "barrier"],
    ["rangers:Blue Ranger|Flynn McAllistar · RPM · Ranger Blue|Nitro Blaster", "focused"],
    ["rangers:Blue Ranger|Justin Stewart · Turbo · Blue Turbo Ranger|Hand Blasters", "focused"],
    ["rangers:Blue Ranger|Kai Chen · Lost Galaxy · Blue Galaxy Ranger|Transdagger", "piercing"],
    ["rangers:Blue Ranger|Kevin · Samurai · Blue Samurai Ranger|Hydro Bow", "focused"],
    ["rangers:Blue Ranger|Koda · Dino Charge · Dino Charge Blue Ranger|Stego Shield", "barrier"],
    ["rangers:Blue Ranger|Lucas Kendall · Time Force · Blue Time Force Ranger|V2", "focused"],
    ["rangers:Blue Ranger|Madison Rocca · Mystic Force · Blue Mystic Legend Warrior|Magi Staff - Wand Mode", "focused"],
    ["rangers:Blue Ranger|Madison Rocca · Mystic Force · Blue Mystic Ranger|Magi Staff - Wand Mode", "focused"],
    ["rangers:Blue Ranger|Max Cooper · Wild Force · Blue Shark Wild Force Ranger|Blue Shark Fighting Fins", "impact"],
    ["rangers:Blue Ranger|Noah Carver · Megaforce · Megaforce Blue Ranger|Shark Bowgun", "focused"],
    ["rangers:Blue Ranger|Noah Carver · Super Megaforce · Super Megaforce Blue Ranger|Super Mega Blaster", "focused"],
    ["rangers:Blue Ranger|Ollie Akana · Cosmic Fury · Cosmic Fury Blue Ranger|Tricera Blaster (Formerly: Dark Chromafury Saber)", "focused"],
    ["rangers:Blue Ranger|Ollie Akana · Dino Fury · Dino Fury Blue Ranger|Chromafury Saber", "piercing"],
    ["rangers:Blue Ranger|Preston Tien · Ninja Steel · Blue Ninja Steel Ranger|Ninja Star Blade", "piercing"],
    ["rangers:Blue Ranger|Ravi Shaw · Beast Morphers · Blue Beast Morpher Ranger|Gorilla strength", "impact"],
    ["rangers:Blue Ranger|Rocky DeSantos · Zeo · Zeo Ranger III - Blue|Axes", "impact"],
    ["rangers:Blue Ranger|Schuyler \"Sky\" Tate · S.P.D. · Blue S.P.D. Ranger|Deltamax Striker", "focused"],
    ["rangers:Blue Ranger|Theo Martin · Jungle Fury · Blue Jaguar Ranger|Jungle Tonfa", "impact"],
    ["rangers:Blue Ranger|Theo Martin · Jungle Fury · Jungle Master Blue Ranger|Jungle Tonfa", "impact"],
    ["rangers:Blue Ranger|Theodore J. Jarvis Johnson · In Space · Blue Space Ranger|Astro Axe", "impact"],
    ["rangers:Blue Ranger|Tori Hanson · Ninja Storm · Blue Wind Ranger|Water manipulation", "disrupt"],
    ["rangers:Pink Ranger|Amelia Jones · Dino Fury · Dino Fury Pink Ranger|Chromafury Saber", "piercing"],
    ["rangers:Pink Ranger|Cassie Chan · In Space · Pink Space Ranger|Satellite Stunner", "disrupt"],
    ["rangers:Pink Ranger|Cassie Chan · Turbo · Pink Turbo Ranger|Wind Fire", "focused"],
    ["rangers:Pink Ranger|Dana Mitchell · Lightspeed Rescue · Pink Lightspeed Rescue Ranger|Rescue Injector", "focused"],
    ["rangers:Pink Ranger|Emma Goodall · Megaforce · Megaforce Pink Ranger|Phoenix Shot", "focused"],
    ["rangers:Pink Ranger|Emma Goodall · Super Megaforce · Super Megaforce Pink Ranger|Super Mega Blaster", "focused"],
    ["rangers:Pink Ranger|Jen Scotts · Time Force · Pink Time Force Ranger|V5 blaster", "focused"],
    ["rangers:Pink Ranger|Karone · Lost Galaxy · Pink Galaxy Ranger|Transdagger", "piercing"],
    ["rangers:Pink Ranger|Katherine Hillard · Mighty Morphin · Pink Ninja Ranger|Ninja Ranger technique", "haste"],
    ["rangers:Pink Ranger|Katherine Hillard · Mighty Morphin · Pink Power Ranger|Power Bow", "focused"],
    ["rangers:Pink Ranger|Katherine Hillard · Turbo · Pink Ranger|Turbo Wind Fire", "focused"],
    ["rangers:Pink Ranger|Katherine Hillard · Zeo · Pink Ranger|Zeo Power Disc", "focused"],
    ["rangers:Pink Ranger|Kendrix Morgan · Lost Galaxy · Pink Galaxy Ranger|Transdagger", "piercing"],
    ["rangers:Pink Ranger|Kimberly Hart · Mighty Morphin · Pink Ninja Ranger|Ninja Ranger technique", "haste"],
    ["rangers:Pink Ranger|Mia · Samurai · Pink Samurai Ranger|Sky Fan", "area"],
    ["rangers:Pink Ranger|Rose Ortiz · Operation Overdrive · Pink Overdrive Ranger|Drive Geyser", "area"],
    ["rangers:Pink Ranger|Sarah Thompson · Ninja Steel · Pink Ninja Steel Ranger|Ninja Star Blade", "piercing"],
    ["rangers:Pink Ranger|Shelby Watkins · Dino Charge · Dino Charge Pink Ranger|Tricera Drill", "piercing"],
    ["rangers:Pink Ranger|Sydney \"Syd\" Drew · S.P.D. · Pink S.P.D. Ranger|Deltamax Striker", "focused"],
    ["rangers:Pink Ranger|Vida Rocca · Mystic Force · Pink Mystic Legend Warrior|Magi Staff - Wand Mode", "channelled"],
    ["rangers:Pink Ranger|Vida Rocca · Mystic Force · Pink Mystic Ranger|Magi Staff - Wand Mode", "channelled"],
    ["rangers:Red Ranger|Amelia Jones · Cosmic Fury · Cosmic Fury Red Ranger|Ankylo Hammer", "impact"],
    ["rangers:Red Ranger|Andros · In Space Battlizer · Red Ranger|Battlizer strike", "impact"],
    ["rangers:Red Ranger|Andros · In Space · Red Space Ranger|Spiral Saber", "piercing"],
    ["rangers:Red Ranger|Aurico · Alien Rangers · Red Aquitar Ranger|Sword", "piercing"],
    ["rangers:Red Ranger|Brody Romero · Ninja Steel · Red Ninja Steel Ranger|Ninja Star Blade", "piercing"],
    ["rangers:Red Ranger|Carter Grayson · Lightspeed Rescue · Red Lightspeed Rescue Ranger|Rescue Drill", "piercing"],
    ["rangers:Red Ranger|Casey Rhodes · Jungle Fury · Jungle Master Red Ranger|Jungle Chucks", "impact"],
    ["rangers:Red Ranger|Casey Rhodes · Jungle Fury · Red Tiger Ranger|Jungle Chucks", "impact"],
    ["rangers:Red Ranger|Charlie · S.P.D. A-Squad · Red Ranger|SPD Enforcer", "focused"],
    ["rangers:Red Ranger|Cole Evans · Wild Force · Red Lion Wild Force Ranger|Red Lion Fang", "piercing"],
    ["rangers:Red Ranger|Conner McKnight · Dino Thunder · Red Dino Ranger|Dino Gem acceleration", "haste"],
    ["rangers:Red Ranger|Devon Daniels · Beast Morphers · Red Ranger|Cheetah speed", "haste"],
    ["rangers:Red Ranger|Eric Myers · Quantum Ranger · Red Ranger|Quantum Defender", "focused"],
    ["rangers:Red Ranger|Hunter Bradley · Ninja Storm Crimson · Red Ranger|Crimson Blaster", "focused"],
    ["rangers:Red Ranger|Jack Landors · S.P.D. · Red S.P.D. Ranger|Phasing", "backline"],
    ["rangers:Red Ranger|Jayden Shiba · Samurai · Red Samurai Ranger|Fire Smasher", "impact"],
    ["rangers:Red Ranger|Lauren Shiba · Samurai · Red Samurai Ranger|Fire Symbol Power", "area"],
    ["rangers:Red Ranger|Leo Corbett · Lost Galaxy · Red Galaxy Ranger|Transdagger", "piercing"],
    ["rangers:Red Ranger|Mack Hartford · Operation Overdrive · Red Ranger|Drive Lance", "piercing"],
    ["rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Dragon Fire Ranger|Fire Heart aerial assault", "backline"],
    ["rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Mystic Legend Warrior|Mystic Lion Staff", "focused"],
    ["rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Mystic Ranger|Magi Staff - Sword Mode", "piercing"],
    ["rangers:Red Ranger|Rocky DeSantos · Mighty Morphin · Red Ninja Ranger|Ninja Ranger technique", "haste"],
    ["rangers:Red Ranger|Rocky DeSantos · Mighty Morphin · Red Power Ranger|Power Sword", "piercing"],
    ["rangers:Red Ranger|Scott Truman · RPM · Ranger Red|Nitro Blaster", "focused"],
    ["rangers:Red Ranger|Shane Clarke · Ninja Storm · Red Wind Ranger|Hawk Blaster", "focused"],
    ["rangers:Red Ranger|Sky Tate · S.P.D. Red · Red Ranger|Force field", "barrier"],
    ["rangers:Red Ranger|Theodore J. Jarvis Johnson · Turbo · Red Turbo Ranger|Lightning Sword", "piercing"],
    ["rangers:Red Ranger|Tommy Oliver · Turbo · Red Turbo Ranger|Lightning Sword", "piercing"],
    ["rangers:Red Ranger|Tommy Oliver · Zeo · Zeo Ranger V - Red|Sword", "piercing"],
    ["rangers:Red Ranger|Troy Burrows · Megaforce · Megaforce Red Ranger|Dragon Sword", "piercing"],
    ["rangers:Red Ranger|Troy Burrows · Super Megaforce · Super Megaforce Red Ranger|Super Mega Blaster", "focused"],
    ["rangers:Red Ranger|Tyler Navarro · Dino Charge · Dino Charge Red Ranger|T-Rex Smasher", "impact"],
    ["rangers:Red Ranger|Wes Collins · Time Force · Red Ranger|Chrono Sabers", "piercing"],
    ["rangers:Red Ranger|Zayto · Dino Fury · Dino Fury Red Ranger|Chromafury Saber", "piercing"],
    ["rangers:White Ranger|Alyssa Enrile · Wild Force · White Tiger Wild Force Ranger|White Tiger Baton", "impact"],
    ["rangers:White Ranger|Delphine · Alien Rangers · White Aquitar Ranger|Aquitar squad command", "disrupt"],
    ["rangers:White Ranger|Dominick Hargan · Jungle Fury · White Rhino Ranger|Rhino Morpher", "impact"],
    ["rangers:White Ranger|Hayley Foster · Ninja Steel · White Ninja Steel Ranger|Ninja Star Blade", "piercing"],
    ["rangers:White Ranger|Tommy Oliver · Mighty Morphin · White Ninja Ranger|Ninja Ranger technique", "haste"],
    ["rangers:White Ranger|Trent Fernandez-Mercer · Dino Thunder · White Dino Ranger|Drago Sword", "piercing"],
    ["rangers:White Ranger|Udonna · Mystic Force · White Mystic Ranger|Snow Staff", "disrupt"],
    ["rangers:Rita Repulsa|Magic wand bolts","disrupt"],
    ["rangers:Rita Repulsa|Mistress Vile|Mistress of darkness blast","area"],
    ["rangers:Rita Repulsa|Mystic Mother|Empress of good magic","barrier"],
    ["rangers:Lord Zedd|Staff lightning","focused"],
    ["rangers:Goldar|Golden sword","piercing"],
    ["rangers:Goldar|Goldar Maximus|Lightning broadsword","area"],
    ["rangers:Scorpina|Crescent blade","piercing"],
    ["rangers:Scorpina|Scorpion Form|Electrified stinger","trample"],
    ["rangers:Ivan Ooze|Ooze lightning","control"],
    ["rangers:Ivan Ooze|Ivan-Ecto Morphicon|War-machine rampage","trample"],
    ["rangers:King Mondo|Royal war staff","impact"],
    ["rangers:Divatox|Detonator barrage","area"],
    ["rangers:Zordon|Wave of light","area"],
    ["rangers:Alpha 5|Freeze device","control"],
    ["rangers:Yellow Ranger|Aisha Campbell · Mighty Morphin · Yellow Ninja Ranger|Ninja Ranger technique", "haste"],
    ["rangers:Yellow Ranger|Aisha Campbell · Mighty Morphin · Yellow Power Ranger|Power Daggers", "piercing"],
    ["rangers:Yellow Ranger|Ashley Hammond · In Space · Yellow Space Ranger|Star Slinger", "focused"],
    ["rangers:Yellow Ranger|Ashley Hammond · Turbo · Yellow Turbo Ranger|Star Charges", "splash"],
    ["rangers:Yellow Ranger|Calvin Maxwell · Ninja Steel · Yellow Ninja Steel Ranger|Ninja Star Blade", "piercing"],
    ["rangers:Yellow Ranger|Chip Thorn · Mystic Force · Yellow Ranger|Magi Staff crossbow", "focused"],
    ["rangers:Yellow Ranger|Elizabeth \"Z\" Delgado · S.P.D. · Yellow S.P.D. Ranger|Deltamax Striker", "focused"],
    ["rangers:Yellow Ranger|Emily · Samurai · Yellow Samurai Ranger|Earth Slicer", "piercing"],
    ["rangers:Yellow Ranger|Gia Moran · Megaforce · Megaforce Yellow Ranger|Tiger Claw", "piercing"],
    ["rangers:Yellow Ranger|Gia Moran · Super Megaforce · Super Megaforce Yellow Ranger|Super Mega Blaster", "focused"],
    ["rangers:Yellow Ranger|Katie Walker · Time Force · Yellow Time Force Ranger|Enhanced strength", "impact"],
    ["rangers:Yellow Ranger|Kelsey Winslow · Lightspeed Rescue · Yellow Lightspeed Rescue Ranger|Rescue Claw", "piercing"],
    ["rangers:Yellow Ranger|Kira Ford · Dino Thunder · Yellow Dino Ranger|Ptera scream", "area"],
    ["rangers:Yellow Ranger|Lily Chilman · Jungle Fury · Jungle Master Yellow Ranger|Jungle Bo", "impact"],
    ["rangers:Yellow Ranger|Lily Chilman · Jungle Fury · Yellow Cheetah Ranger|Jungle Bo", "impact"],
    ["rangers:Yellow Ranger|Maya · Lost Galaxy · Yellow Galaxy Ranger|Transdagger", "piercing"],
    ["rangers:Yellow Ranger|Ronny Robinson · Operation Overdrive · Yellow Ranger|Drive Claws", "piercing"],
    ["rangers:Yellow Ranger|Summer Landsdown · RPM · Ranger Yellow|Nitro Blaster", "focused"],
    ["rangers:Yellow Ranger|Tanya Sloan · Turbo · Yellow Turbo Ranger|Star Charges", "splash"],
    ["rangers:Yellow Ranger|Tanya Sloan · Zeo · Zeo Ranger II - Yellow|Double-Clubs", "impact"],
    ["rangers:Yellow Ranger|Taylor Earheart · Wild Force · Yellow Eagle Wild Force Ranger|Golden Eagle Sword", "piercing"],
    ["rangers:Yellow Ranger|Tideus · Alien Rangers · Yellow Aquitar Ranger|Sword", "piercing"],
    ["rangers:Yellow Ranger|Waldo \"Dustin\" Brooks · Ninja Storm · Yellow Power Ranger|Lion Hammer", "impact"],
    ["rangers:Yellow Ranger|Zoey Reeves · Beast Morphers · Yellow Beast Morpher Ranger|Jackrabbit leap", "backline"],
    ["starwars:Aayla Secura|Lightsaber combat", "piercing"],
    ["starwars:Abeloth|Telepathic manipulation", "control"],
    ["starwars:Ahsoka Tano|Ahsoka the White|Twin white lightsaber combat", "piercing"],
    ["starwars:Ahsoka Tano|Dual lightsabers", "piercing"],
    ["starwars:Anakin Skywalker|Aggressive Djem So lightsaber combat", "impact"],
    ["starwars:Asajj Ventress|Dual curved lightsabers", "piercing"],
    ["starwars:Bo-Katan Kryze|Darksaber combat", "piercing"],
    ["starwars:Boba Fett|Wrist flamethrower", "area"],
    ["starwars:Cal Kestis|Lightsaber strikes", "piercing"],
    ["starwars:Chopper|Integrated flamethrowers and buzz saws", "area"],
    ["starwars:Count Dooku|Force lightning", "focused"],
    ["starwars:Darth Bane|Force lightning", "focused"],
    ["starwars:Darth Maul|Double-bladed lightsaber combat", "piercing"],
    ["starwars:Darth Nihilus|Telekinesis", "disrupt"],
    ["starwars:Darth Plagueis|Force wave", "area"],
    ["starwars:Darth Revan|Force storm", "area"],
    ["starwars:Darth Vader|Force choke and telekinesis", "disrupt"],
    ["starwars:Darth Vader|Vader of Mustafar (Fully Restored)|Unrestricted lightsaber acrobatics", "piercing"],
    ["starwars:Emperor Palpatine|Clone Emperor Palpatine|Force lightning", "focused"],
    ["starwars:Emperor Palpatine|Force lightning", "focused"],
    ["starwars:Emperor Palpatine|Sith Eternal Palpatine|Sith Eternal Lightning", "area"],
    ["starwars:Exar Kun|Sith sorcery", "disrupt"],
    ["starwars:Ezra Bridger|Lightsaber combat", "piercing"],
    ["starwars:General Grievous|Quad-wielding lightsaber spinning attack", "piercing"],
    ["starwars:Grand Inquisitor|Spinning double-bladed lightsaber combat", "piercing"],
    ["starwars:Grogu|Force choke", "disrupt"],
    ["starwars:Jango Fett|Flamethrower barrage", "area"],
    ["starwars:Kanan Jarrus|Force push and pull", "impact"],
    ["starwars:Kit Fisto|Force push", "impact"],
    ["starwars:Kylo Ren|Crossguard lightsaber combat", "piercing"],
    ["starwars:Leia Organa|Force pull and guidance", "disrupt"],
    ["starwars:Luke Skywalker|Dark Empire Luke|Lightsaber combat", "piercing"],
    ["starwars:Luke Skywalker|Force and lightsaber", "piercing"],
    ["starwars:Luke Skywalker|Grand Master Luke Skywalker|Grand Master Force Command", "channelled"],
    ["starwars:Mace Windu|Vaapad", "piercing"],
    ["starwars:Moff Gideon|Darksaber combat", "piercing"],
    ["starwars:Obi-Wan Kenobi|Soresu", "barrier"],
    ["starwars:Plo Koon|Lightsaber combat", "piercing"],
    ["starwars:Qui-Gon Jinn|Ataru lightsaber form", "haste"],
    ["starwars:R2-D2|Electro-shock prod", "disrupt"],
    ["starwars:Rancor|Massive physical crushing", "trample"],
    ["starwars:Reva|Inquisitor double-bladed spinning…", "piercing"],
    ["starwars:Rey|Lightsaber combat", "piercing"],
    ["starwars:Rey|Rey with Dyad Empowerment|Force Dyad Resonance", "channelled"],
    ["starwars:Savage Opress|Dual-bladed lightsaber combat", "impact"],
    ["starwars:Starkiller|Telekinesis", "impact"],
    ["starwars:Supreme Leader Snoke|Force lightning and electrokinesis", "disrupt"],
    ["starwars:The Daughter|Force manipulation", "channelled"],
    ["starwars:The Father|Telekinetic throws", "impact"],
    ["starwars:The Mandalorian|Flamethrower gauntlet blasts", "area"],
    ["starwars:The Son|Force lightning", "focused"],
    ["starwars:Yoda|Force mastery", "channelled"],
    ["toons:Aang|Avatar State Aang|Avatar State Elements", "area"],
    ["toons:Aang|Water Whip", "focused"],
    ["toons:Blossom|Pink energy projection", "focused"],
    ["toons:Bubbles|Blue energy beam projection", "focused"],
    ["toons:Bugs Bunny|Big Chungus (Bugs Bunny)|Body-slam crushing", "impact"],
    ["toons:Bugs Bunny|Cartoon physics manipulation", "disrupt"],
    ["toons:Buttercup|Green energy beam projection", "focused"],
    ["toons:Courage the Cowardly Dog|Cartoon physics retaliation", "disrupt"],
    ["toons:Dexter|Giant robotic mecha deployment", "impact"],
    ["toons:Elastigirl|Elastic wrapping and binding", "disrupt"],
    ["toons:Elsa|Blizzard generation", "area"],
    ["toons:Elsa|Fifth Spirit Elsa|Fifth Spirit Elements", "area"],
    ["toons:Frozone|Ice-stream projection", "disrupt"],
    ["toons:Genie|Phenomenal cosmic power", "channelled"],
    ["toons:Hades|Dark magic blasts", "focused"],
    ["toons:Jafar|Dark magic blasts", "focused"],
    ["toons:Jafar|Genie Jafar|Cosmic genie sorcery", "area"],
    ["toons:Katara|Water whip", "focused"],
    ["toons:King Triton|Trident energy beam", "focused"],
    ["toons:Lumière|Flame projection", "focused"],
    ["toons:Maleficent|Green magical lightning / energy blasts", "disrupt"],
    ["toons:Marvin the Martian|Martian energy weapon", "splash"],
    ["toons:Master Shifu|Wuxi Finger Hold", "disrupt"],
    ["toons:Maui|Magical fishhook strikes", "piercing"],
    ["toons:Megatron|Fusion cannon plasma blasts", "focused"],
    ["toons:Megatron|Galvatron (Megatron Reborn)|Particle cannon arm blasts", "focused"],
    ["toons:Mickey Mouse|Sorcerer's Apprentice Mickey|Enchanted Brooms", "area"],
    ["toons:Mojo Jojo|Giant mech piloting", "impact"],
    ["toons:Mushu|Miniature fire breath", "focused"],
    ["toons:Optimus Prime|Ion blaster barrage", "focused"],
    ["toons:Optimus Prime|Jetfire-Powered Optimus Prime|Particle cannon bombardment", "area"],
    ["toons:Pepé Le Pew|Stench emission", "area"],
    ["toons:Plankton|Mind control devices", "disrupt"],
    ["toons:Popeye|Spinach-Powered Popeye|Spinach Punch", "impact"],
    ["toons:Po|Chi manipulation", "impact"],
    ["toons:Rick Sanchez|Portal gun bisection/teleportation", "backline"],
    ["toons:SpongeBob SquarePants|Invincibubble SpongeBob|Invincibubble Bounce", "impact"],
    ["toons:SpongeBob SquarePants|Sponge absorption and liquid expulsion", "impact"],
    ["toons:Stitch|Experiment 626 Unrestrained|Quad-arm flurry strikes", "impact"],
    ["toons:Stitch|Super-strength multi-arm strikes", "impact"],
    ["toons:Toph Beifong|Earth pillar projection", "impact"],
    ["toons:Uncle Iroh|Explosive concussive fire blasts", "splash"],
    ["toons:Ursula|Trident energy beam projection", "focused"],
    ["toons:Violet|Invisible force field expansion", "barrier"],
    ["toons:WALL-E|Ship-repair laser cutting", "piercing"],
    ["toons:Wile E. Coyote|ACME rocket installation", "splash"],
    ["toons:Zuko|Firebending blasts and whips", "focused"],
  ]);
  const SECONDARY_MOVES=new Map([
    ["rangers:Rita Repulsa|Magic wand bolts", {"name":"Growth spell","effect":"impact"}],
    ["rangers:Lord Zedd|Staff lightning", {"name":"Monster-making curse","effect":"disrupt"}],
    ["rangers:Goldar|Golden sword", {"name":"Eye fireballs","effect":"area"}],
    ["rangers:Scorpina|Crescent blade", {"name":"Bouncing energy ball","effect":"area"}],
    ["rangers:Ivan Ooze|Ooze lightning", {"name":"Hypnotic slime","effect":"confusion"}],
    ["rangers:King Mondo|Royal war staff", {"name":"Damocles Sword","effect":"trample"}],
    ["rangers:Divatox|Detonator barrage", {"name":"Laser blast","effect":"focused"}],
    ["rangers:Zordon|Wave of light", {"name":"Morphing Grid shield","effect":"barrier"}],
    ["rangers:Alpha 5|Freeze device", {"name":"Emergency barrier","effect":"barrier"}],
    ["dc:Superman|Kryptonian power", {"name": "Heat vision", "effect": "backline"}],
    ["dc:Superman|Kingdom Come Superman|Precision heat vision", {"name": "Supersonic charges", "effect": "trample"}],
    ["dc:Batman|Red Death Batman|Red Death Speed Blitz", {"name": "Vibration frequency disruption", "effect": "disrupt"}],
    ["dc:Wonder Woman|Amazon divine combat", {"name": "God-wave energy shockwaves", "effect": "area"}],
    ["dc:The Flash (Barry Allen)|Future Flash (Barry Allen)|Lethal Speed Force lightning strikes", {"name": "Phase-shifting through opponents to disrupt organs", "effect": "backline"}],
    ["dc:Green Lantern (Hal Jordan)|Hard-light construct creation", {"name": "Ring force field", "effect": "barrier"}],
    ["dc:Green Lantern (John Stewart)|Hard-light architectural constructs", {"name": "Construct shield", "effect": "barrier"}],
    ["dc:Mera|Hard water constructs", {"name": "Tidal wave", "effect": "area"}],
    ["dc:Cyborg|Sonic cannon blasts", {"name": "Boom tube teleportation", "effect": "backline"}],
    ["dc:Shazam|Magical lightning strike invocation", {"name": "High-speed aerial charges", "effect": "trample"}],
    ["dc:Hawkman|Nth-metal mace bludgeoning", {"name": "AERIAL dive charges", "effect": "trample"}],
    ["dc:John Constantine|Occult ritual casting", {"name": "Protective ward", "effect": "barrier"}],
    ["dc:Booster Gold|Energy wrist blasts", {"name": "Force field projection", "effect": "barrier"}],
    ["dc:Blue Beetle (Jaime Reyes)|Scarab plasma cannons", {"name": "Sonic disruption blasts", "effect": "disrupt"}],
    ["dc:Red Tornado|High-speed wind blasts", {"name": "Cyclonic vortex", "effect": "area"}],
    ["dc:Captain Atom|Quantum energy blasts", {"name": "Energy bomb", "effect": "splash"}],
    ["dc:Power Girl|Heat Vision", {"name": "Supersonic tackle", "effect": "trample"}],
    ["dc:Raven|Dark Magic Blasts", {"name": "Empathic healing", "effect": "heal"}],
    ["dc:Joker|Joker toxin", {"name": "Exploding cigar", "effect": "splash"}],
    ["dc:Doomsday|Adaptive brutal force", {"name": "Charging tackle", "effect": "trample"}],
    ["dc:Zoom (Hunter Zolomon)|Time-dilation punches", {"name": "Sonic boom shockwave", "effect": "area"}],
    ["dc:Saint Walker|Blue light energy blasts", {"name": "Blue light restoration", "effect": "heal"}],
    ["lotr:Elrond|River-control spells", {"name": "Healing arts", "effect": "heal"}],
    ["lotr:Galadriel|Magical fortress demolition", {"name": "Elven defensive wards and enchantments", "effect": "barrier"}],
    ["lotr:Treebeard|Arboreal crushing and smashing", {"name": "Hurled masonry", "effect": "splash"}],
    ["lotr:Durin's Bane|Fiery whip strikes", {"name": "aura of fear and shadow", "effect": "disrupt"}],
    ["lotr:Thorondor|Talon strikes", {"name": "Areal dive attacks", "effect": "backline"}],
    ["lotr:Beorn|Beorn (Bear Form)|Colossal paw swipes", {"name": "Trampling charge", "effect": "trample"}],
    ["lotr:Lúthien Tinúviel|Song of enchantment and sleep", {"name": "Tending Beren’s wound", "effect": "heal"}],
    ["lotr:Glaurung|Torrential fire-breath", {"name": "Hypnotic serpent gaze (\"the glamour of Glaurung\")", "effect": "disrupt"}],
    ["lotr:Tulkas|Champion of the Valar", {"name": "Overwhelming physical tackling", "effect": "trample"}],
    ["harrypotter:Albus Dumbledore|Dumbledore with Elder Wand|Elder Wand Precision", {"name": "Massive kinetic repulsions", "effect": "area"}],
    ["harrypotter:Lord Voldemort|Voldemort with Elder Wand|Elder Wand Curse", {"name": "Massive destructive shockwaves", "effect": "area"}],
    ["harrypotter:Severus Snape|Sectumsempra", {"name": "Wound-healing countercurse", "effect": "heal"}],
    ["harrypotter:Remus Lupin|Werewolf Remus Lupin|Feral biting", {"name": "Overwhelming physical tackle", "effect": "trample"}],
    ["harrypotter:Nymphadora Tonks|Stunning Spells", {"name": "Shield Charms", "effect": "barrier"}],
    ["harrypotter:Tina Goldstein|Standard wand-based spellcasting", {"name": "Restraint and defensive charms", "effect": "disrupt"}],
    ["harrypotter:Dobby|Wandless telekinetic blasts", {"name": "defensive shockwaves", "effect": "area"}],
    ["harrypotter:Fawkes|Fire-flash dive attacks", {"name": "Phoenix tears", "effect": "heal"}],
    ["harrypotter:Obscurus|Destructive energy shockwaves", {"name": "high-speed kinetic ramming", "effect": "trample"}],
    ["mcu:Iron Man|Repulsor blast", {"name": "Missile barrage", "effect": "splash"}],
    ["mcu:Hulk|Destructive ground smashes", {"name": "Brute-force tackling", "effect": "trample"}],
    ["mcu:Hulk|Maestro Hulk|Maestro Dominion", {"name": "Gamma shockwaves", "effect": "area"}],
    ["mcu:Hulk|Titan Hulk|Titan Rampage", {"name": "Sonic thunderclaps", "effect": "area"}],
    ["mcu:Doctor Strange|Mystic arts", {"name": "Mirror Dimension trapping", "effect": "disrupt"}],
    ["mcu:Doctor Strange|God of Magic Strange|Mystic Ascendancy", {"name": "Mystical entity binding", "effect": "disrupt"}],
    ["mcu:Black Panther|Kinetic energy discharge", {"name": "Vibranium claw strikes", "effect": "piercing"}],
    ["mcu:Captain Marvel|Photon blasts", {"name": "High-speed cosmic ramming", "effect": "trample"}],
    ["mcu:Vision|Mind Stone energy projection", {"name": "Density-shifting phasing strike", "effect": "backline"}],
    ["mcu:The Wasp|Bio-electric stinger blasts", {"name": "Shrinking surprise strikes", "effect": "backline"}],
    ["mcu:War Machine|Repulsor blasts", {"name": "Wrist-mounted missile and rocket volleys", "effect": "splash"}],
    ["mcu:Mantis|Empathic projection", {"name": "Sleep induction touch", "effect": "disrupt"}],
    ["mcu:Cosmo the Spacedog|Telekinetic lifting and throwing", {"name": "Force field trapping", "effect": "disrupt"}],
    ["mcu:Adam Warlock|Cosmic energy projection", {"name": "High-speed aerial tackling", "effect": "trample"}],
    ["mcu:Namor|Vibranium spear strikes", {"name": "Aerial dive attacks using winged ankles", "effect": "backline"}],
    ["mcu:Zeus|Thunderbolt divine lightning projection", {"name": "Magical energy binding bonds", "effect": "disrupt"}],
    ["mcu:Gorr the God Butcher|Necrosword slashes", {"name": "Shadow realm dimensional trapping", "effect": "disrupt"}],
    ["mcu:Wong|Eldritch magic whip and blade generation", {"name": "Sling Ring portal redirection", "effect": "backline"}],
    ["mcu:Ikaris|Cosmic eye beams", {"name": "Supersonic aerial tackles", "effect": "trample"}],
    ["mcu:Thena|Cosmic energy blade creation", {"name": "Spear and shield combat mastery", "effect": "barrier"}],
    ["mcu:Gilgamesh|Cosmic energy-infused punch", {"name": "Ground slam shockwave", "effect": "area"}],
    ["mcu:Ajak|Cosmic energy projection", {"name": "Eternal healing", "effect": "heal"}],
    ["mcu:Iron Fist|Iron Fist punch", {"name": "Healing touch", "effect": "heal"}],
    ["mcu:Professor X|Telepathic mind insertion", {"name": "Psychic paralysis", "effect": "disrupt"}],
    ["mcu:Sentry|The Void (Sentry)|The Void Unleashed", {"name": "Memory-based pocket dimension trapping", "effect": "disrupt"}],
    ["mcu:Sentry|Death Seed Sentry|Death Seed Revival", {"name": "Void Manifestation Shockwaves", "effect": "area"}],
    ["mcu:Jean Grey|Psionic force", {"name": "Psychic barriers", "effect": "barrier"}],
    ["mcu:Doctor Doom|Genius scientist and sorcerer", {"name": "Force-field projection", "effect": "barrier"}],
    ["mcu:The Thing|Heavy rock punches", {"name": "Charging tackle", "effect": "trample"}],
    ["mcu:Magneto|Magnetic assault", {"name": "Force fields", "effect": "barrier"}],
    ["toons:Optimus Prime|Jetfire-Powered Optimus Prime|Particle cannon bombardment", {"name": "Afterburner aerial ramming", "effect": "trample"}],
    ["toons:Megatron|Fusion cannon plasma blasts", {"name": "Particle beam sniper mode", "effect": "backline"}],
    ["toons:Toph Beifong|Earth pillar projection", {"name": "Metal armor shaping", "effect": "barrier"}],
    ["toons:Katara|Water whip", {"name": "Healing water", "effect": "heal"}],
    ["games:Princess Peach|Heart-shaped magical blasts", {"name": "Calm vibe", "effect": "recover"}],
    ["games:Link|Master Sword beam", {"name": "Ancient arrow strike", "effect": "backline"}],
    ["games:Ganondorf|Dark magic", {"name": "Triforce of Power shockwave", "effect": "area"}],
    ["games:Ganondorf|Demon King Ganondorf|Secret Stone Gloom", {"name": "Shockwave ground smash", "effect": "area"}],
    ["games:Samus Aran|Power Beam", {"name": "Morph Ball Bombs", "effect": "splash"}],
    ["games:Samus Aran|Phazon Suit Samus|Phazon Beam", {"name": "Power Bomb", "effect": "splash"}],
    ["games:King Dedede|Giant hammer swings", {"name": "Super Dedede Jump shockwaves", "effect": "area"}],
    ["games:Mewtwo|Mega Mewtwo Y|Mega Psychic Pressure", {"name": "Telekinetic shockwaves", "effect": "area"}],
    ["games:Ness|PSI Fire", {"name": "Lifeup", "effect": "heal"}],
    ["games:Tails|Super Tails|Super Flight", {"name": "Invulnerable ramming attack", "effect": "trample"}],
    ["games:Dr. Eggman|Death Egg Robot laser barrage", {"name": "Eggmobile missile strikes", "effect": "splash"}],
    ["games:Shadow the Hedgehog|Super Shadow|Chaos Control Superform", {"name": "Invulnerable Rush", "effect": "trample"}],
    ["games:Master Chief|CQC combat", {"name": "Energy Shield Overcharge", "effect": "barrier"}],
    ["games:Spyro|Fire breath", {"name": "Horn charge", "effect": "trample"}],
    ["games:Commander Shepard|Biotic Charge", {"name": "Tech Armor", "effect": "barrier"}],
    ["games:Gordon Freeman|Gravity Gun object projection", {"name": "High-explosive RPG marksmanship", "effect": "splash"}],
    ["games:Duke Nukem|Shrink raying", {"name": "Devastator rocket barrage", "effect": "splash"}],
    ["games:Raiden (MK)|Lightning bolt strikes", {"name": "Electrified flying torpedo charge", "effect": "trample"}],
    ["games:Aerith Gainsborough|Holy", {"name": "Healing Wind", "effect": "heal"}],
    ["games:Winston|Tesla Cannon electricity arc", {"name": "Jump Pack landing", "effect": "splash"}],
    ["games:Reinhardt|Fire Strike", {"name": "Earthshatter", "effect": "area"}],
    ["games:Thrall|Chain Lightning", {"name": "Earthquake", "effect": "area"}],
    ["games:Shao Kahn|Light Spear", {"name": "Shoulder Charge", "effect": "trample"}],
    ["games:Motaro|Tail Projectile", {"name": "Teleport", "effect": "backline"}],
    ["games:Motaro|Minotaur Motaro|Tail Projectile", {"name": "Teleport", "effect": "backline"}],
    ["pokemon:Venusaur|Gigantamax Venusaur|Solar Beam", {"name": "Petal Blizzard", "effect": "area"}],
    ["pokemon:Blastoise|Water Gun", {"name": "Surf", "effect": "area"}],
    ["pokemon:Sandshrew|Sand-Attack", {"name": "Dig", "effect": "backline"}],
    ["pokemon:Sandslash|Alolan Sandslash|Icicle Crash", {"name": "Blizzard", "effect": "area"}],
    ["pokemon:Clefairy|Metronome", {"name": "Moonlight", "effect": "recover"}],
    ["pokemon:Vulpix|Alolan Vulpix|Ice Beam", {"name": "Blizzard", "effect": "area"}],
    ["pokemon:Venonat|Tackle", {"name": "Poison Powder", "effect": "disrupt"}],
    ["pokemon:Venomoth|Psychic", {"name": "Poison Powder", "effect": "disrupt"}],
    ["pokemon:Diglett|Earthquake", {"name": "Dig", "effect": "backline"}],
    ["pokemon:Dugtrio|Earthquake", {"name": "Dig", "effect": "backline"}],
    ["pokemon:Poliwag|Water Gun", {"name": "Hypnosis", "effect": "disrupt"}],
    ["pokemon:Poliwhirl|Water Gun", {"name": "Hypnosis", "effect": "disrupt"}],
    ["pokemon:Graveler|Rollout", {"name": "Rock Slide", "effect": "area"}],
    ["pokemon:Slowpoke|Water Gun", {"name": "Yawn", "effect": "disrupt"}],
    ["pokemon:Hypno|Psychic", {"name": "Hypnosis", "effect": "disrupt"}],
    ["pokemon:Exeggutor|Psychic", {"name": "Egg Bomb", "effect": "splash"}],
    ["pokemon:Horsea|Water Gun", {"name": "Smokescreen", "effect": "disrupt"}],
    ["pokemon:Seadra|Water Gun", {"name": "Smokescreen", "effect": "disrupt"}],
    ["pokemon:Starmie|Ice Beam", {"name": "Surf", "effect": "area"}],
    ["pokemon:Mr. Mime|Psychic", {"name": "Light Screen", "effect": "barrier"}],
    ["pokemon:Magmar|Flamethrower", {"name": "Smokescreen", "effect": "disrupt"}],
    ["pokemon:Lapras|Ice Beam", {"name": "Surf", "effect": "area"}],
    ["pokemon:Vaporeon|Aurora Beam", {"name": "Acid Armor", "effect": "barrier"}],
    ["pokemon:Omanyte|Water Gun", {"name": "Withdraw", "effect": "barrier"}],
    ["pokemon:Dragonair|Hyper Beam", {"name": "Twister", "effect": "area"}],
    ["starwars:Ahsoka Tano|Ahsoka the White|Twin white lightsaber combat", {"name": "Advanced Force barrier", "effect": "barrier"}],
    ["starwars:Cal Kestis|Lightsaber strikes", {"name": "Time-dilation slow", "effect": "disrupt"}],
    ["starwars:Grogu|Force choke", {"name": "Force healing", "effect": "heal"}],
    ["starwars:Rey|Lightsaber combat", {"name": "Force healing", "effect": "heal"}],
    ["starwars:Kylo Ren|Crossguard lightsaber combat", {"name": "Telekinetic bolt freeze", "effect": "disrupt"}],
    ["starwars:Savage Opress|Dual-bladed lightsaber combat", {"name": "Brute-force striking and charging", "effect": "trample"}],
    ["starwars:Boba Fett|Wrist flamethrower", {"name": "Wrist-rocket barrage", "effect": "splash"}],
    ["starwars:Jango Fett|Flamethrower barrage", {"name": "Wrist rocket deployment", "effect": "splash"}],
    ["starwars:The Mandalorian|Flamethrower gauntlet blasts", {"name": "Whistling birds micro-missile barrages", "effect": "splash"}],
    ["dc:Kilowog|Green Lantern construct barrage", {"name": "Hard-light restraint", "effect": "disrupt"}],
    ["mcu:Gladiator (Marvel)|Strontian heat vision", {"name": "Freezing breath", "effect": "disrupt"}],
    ["mcu:Knull|Living abyss and All-Black", {"name": "Symbiote domination", "effect": "disrupt"}],
    ["mcu:Knull|King in All|Union of light and darkness", {"name": "Spear of Light", "effect": "piercing"}],
    ["mcu:Venom|Symbiote tendril barrage", {"name": "Webbed ambush", "effect": "disrupt"}],
    ["mcu:Venom|King in Black|Hive-king axe of light", {"name": "Symbiote avatar swarm", "effect": "disrupt"}],
    ["mcu:Carnage|Symbiote blade frenzy", {"name": "Tendril snare", "effect": "disrupt"}],
    ["mcu:Red Hulk|Overheating gamma blows", {"name": "Heat wave", "effect": "area"}],
    ["mcu:Mephisto|Hellfire and soul-binding magic", {"name": "Infernal illusion", "effect": "disrupt"}],
    ["mcu:Colossus|Organic steel haymaker", {"name": "Steel bull rush", "effect": "trample"}],
    ["mcu:Miles Morales|Venom strike", {"name": "Camouflage ambush", "effect": "disrupt"}],
    ["mcu:Ebony Maw|Telekinetic debris binding", {"name": "Scrap-metal shackles", "effect": "focused"}],
    ["mcu:Proxima Midnight|Star-forged spear volley", {"name": "Recalled spear throw", "effect": "focused"}],
    ["mcu:Corvus Glaive|Vibranium-piercing glaive", {"name": "Ambush from behind", "effect": "disrupt"}],
    ["mcu:Cull Obsidian|Chain-hammer smash", {"name": "Hammer snare", "effect": "disrupt"}],
    ["mcu:Dweller-in-Darkness|Soul consumption", {"name": "Tentacle grab", "effect": "disrupt"}],
    ["mcu:Great Protector|Water constructs", {"name": "Coil and crush", "effect": "disrupt"}],
    ["mcu:Dormammu|Dark Dimension magic", {"name": "Flames of the Faltine", "effect": "channelled"}],
    ["mcu:Annihilus|Cosmic Control Rod", {"name": "Annihilation Wave", "effect": "area"}],
    ["mcu:Aldrich Killian|Extremis Killian|Extremis heat", {"name": "Fire breath", "effect": "area"}],
    ["toons:Twilight Sparkle|Magic beam and teleport", {"name": "Shield bubble", "effect": "barrier"}],
    ["toons:Rainbow Dash|Sonic Rainboom dive", {"name": "Cloud buck", "effect": "disrupt"}],
    ["toons:Pinkie Pie|Party cannon blast", {"name": "Surprise pop-up", "effect": "disrupt"}],
    ["toons:Flame Princess|Fireball barrage", {"name": "Flame burst", "effect": "area"}],
    ["toons:Megamind|De-gun and brainbots", {"name": "Brainbot swarm", "effect": "area"}],
    ["toons:Ice King|Ice bolt", {"name": "Ice wall", "effect": "barrier"}],
    ["toons:Light Fury|Plasma blast", {"name": "Cloaked strike", "effect": "disrupt"}],
    ["toons:Dragon (Shrek)|Dragon fire", {"name": "Tail sweep", "effect": "trample"}],
    ["toons:Shere Khan|Tiger pounce", {"name": "Claw rake", "effect": "piercing"}],
    ["toons:Princess Bubblegum|Candy science arsenal", {"name": "Gumball Guardian stomp", "effect": "impact"}],
    ["toons:Manny (Ice Age)|Tusk charge", {"name": "Trunk slam", "effect": "impact"}],
    ["toons:The Mask|Pocket arsenal", {"name": "Tornado spin", "effect": "area"}],
    ["toons:White Diamond|Color-draining ray", {"name": "Radiant blast", "effect": "area"}],
    ["toons:Pink Diamond|Shattering scream", {"name": "Healing tears", "effect": "recover"}],
    ["toons:Lapis Lazuli|Water fist", {"name": "Water clone", "effect": "disrupt"}],
    ["toons:Amethyst|Whip lash", {"name": "Spin dash", "effect": "impact"}],
    ["toons:The Iron Giant|Defensive ray", {"name": "Iron fist", "effect": "impact"}],
    ["toons:Timmy Turner|Cleft the Boy Chin Wonder|Utility cleft", {"name": "Grappling-line kick", "effect": "impact"}],
    ["toons:Cosmo|Wand mishap", {"name": "Poofed into something silly", "effect": "control"}],
    ["toons:Wanda|Wish granted", {"name": "Poof into a lawn flamingo", "effect": "control"}],
    ["toons:The Crimson Chin|Chin strike", {"name": "Laser vision", "effect": "focused"}],
    ["toons:Mermaid Man|Shrink ray", {"name": "Raging whirlpool", "effect": "area"}],
    ["toons:Barnacle Boy|Sulfur vision", {"name": "Water ball", "effect": "impact"}],
    ["toons:Barnacle Boy|Barnacle Man|Sulfur vision at full blast", {"name": "E.V.I.L. gang-up", "effect": "disrupt"}],
    ["toons:Ben Tennyson|Omnitrix quick change", {"name": "Alien haymaker", "effect": "impact"}],
    ["toons:Ben Tennyson|Heatblast|Pyronite fire blast", {"name": "Fire tornado", "effect": "area"}],
    ["toons:Ben Tennyson|Wildmutt|Vulpimancer pounce", {"name": "Quill volley", "effect": "piercing"}],
    ["toons:Ben Tennyson|Diamondhead|Petrosapien crystal spikes", {"name": "Crystal wall", "effect": "barrier"}],
    ["toons:Ben Tennyson|XLR8|Kineceleran blitz", {"name": "Whirlwind run", "effect": "disrupt"}],
    ["toons:Ben Tennyson|Grey Matter|Galvan nerve pinch", {"name": "Machine sabotage", "effect": "disrupt"}],
    ["toons:Ben Tennyson|Four Arms|Tetramand four-fist pummel", {"name": "Four-handed thunderclap", "effect": "area"}],
    ["toons:Ben Tennyson|Stinkfly|Lepidopterran slime spray", {"name": "Tail-blade dive", "effect": "piercing"}],
    ["toons:Ben Tennyson|Ripjaws|Piscciss Volann jaw crush", {"name": "Tail-fin sweep", "effect": "trample"}],
    ["toons:Ben Tennyson|Upgrade|Mechamorph plasma beam", {"name": "Machine takeover", "effect": "disrupt"}],
    ["toons:Ben Tennyson|Ghostfreak|Ectonurite possession", {"name": "Phantom claws", "effect": "focused"}],
    ["toons:Ben Tennyson|Alien X|Motion carried", {"name": "Cosmic standstill", "effect": "disrupt"}],
    ["toons:Captain Planet|Elemental fist", {"name": "Element shift", "effect": "area"}],
    ["games:Spawn|Necroplasm blast and Hell chains", {"name": "Cape glide strike", "effect": "focused"}],
    ["games:Spawn|Angel Form (Armageddon)|Limitless necroplasm of the Mother", {"name": "Earth swallows the damned", "effect": "disrupt"}],
    ["invincible:Invincible|Viltrumite haymaker barrage", {"name": "Flying tackle into orbit", "effect": "focused"}],
    ["invincible:Invincible|Emperor Mark|Emperor's sun-forged onslaught", {"name": "Hurl into the sun", "effect": "area"}],
    ["invincible:Omni-Man|Viltrumite war-hardened pummeling", {"name": "Skyward slam", "effect": "area"}],
    ["invincible:Thragg|Grand Regent's killing blows", {"name": "Impaling strike", "effect": "piercing"}],
    ["invincible:Conquest|Veteran's brutal combination", {"name": "Cybernetic arm smash", "effect": "focused"}],
    ["invincible:Anissa|Viltrumite ramming strike", {"name": "Overpowering grapple", "effect": "focused"}],
    ["invincible:Thaedus|Ancient Viltrumite's blows", {"name": "Planet-piercing dive", "effect": "area"}],
    ["invincible:Kregg|General's crushing assault", {"name": "Shock charge", "effect": "area"}],
    ["invincible:Kid Omni-Man|Half-Viltrumite flurry", {"name": "Flying kick", "effect": "focused"}],
    ["invincible:Atom Eve|Matter-reshaping energy blast", {"name": "Force-field bubble", "effect": "barrier"}],
    ["invincible:Allen the Alien|Unopan champion haymakers", {"name": "Coalition battle rush", "effect": "area"}],
    ["invincible:Battle Beast|Dornian mace and claw onslaught", {"name": "Fang bite", "effect": "piercing"}],
    ["invincible:Space Racer|Infinity Ray", {"name": "Hoverbike grapple line", "effect": "disrupt"}],
    ["invincible:The Immortal|Centuries-trained strikes", {"name": "Aerial tackle", "effect": "focused"}],
    ["invincible:Robot|Combat drone barrage", {"name": "Link-breaker pulse", "effect": "disrupt"}],
    ["invincible:Rex Splode|Charged-object explosion", {"name": "Thrown charged card", "effect": "focused"}],
    ["invincible:Dupli-Kate|Duplicate dogpile", {"name": "Mixed martial arts takedown", "effect": "focused"}],
    ["invincible:Monster Girl|Monster-form pummel", {"name": "Ground slam", "effect": "area"}],
    ["invincible:Shrinking Ray|Six-inch surprise strike", {"name": "Inside-the-head attack", "effect": "disrupt"}],
    ["invincible:Black Samson|Strongman haymaker", {"name": "Leaping slam", "effect": "area"}],
    ["invincible:Bulletproof|Absorbed-impact punch", {"name": "Supersonic ram", "effect": "haste"}],
    ["invincible:War Woman|Mace of the Other Realms", {"name": "Graviton dive", "effect": "focused"}],
    ["invincible:Angstrom Levy|Dimensional portal hurl", {"name": "Energy orbs", "effect": "area"}],
    ["invincible:Dinosaurus|Tyrant jaws", {"name": "Tail sweep", "effect": "trample"}],
    ["invincible:Powerplex|Absorbed-energy discharge", {"name": "Bolt-propelled charge", "effect": "haste"}],
    ["invincible:Red Rush|Supersonic blur strikes", {"name": "Rescue sprint", "effect": "focused"}],
    ["invincible:Aquarus|Hydrokinetic water spheres", {"name": "Supercavitating ram", "effect": "focused"}],
    ["invincible:Martian Man|Gorilla-form smash", {"name": "Telepathic feint", "effect": "disrupt"}],
    ["invincible:Green Ghost|Phasing scramble", {"name": "Green cloud constructs", "effect": "barrier"}],
    ["invincible:Darkwing II|Shadowverse ambush", {"name": "Explosive bolarang", "effect": "area"}],
    ["invincible:Mauler Twins|Twin energy-weapon volley", {"name": "Mauler backhand", "effect": "impact"}],
    ["theboys:Homelander|Heat vision", {"name": "Supersonic flying tackle", "effect": "impact"}],
    ["theboys:Homelander|V-One Homelander|V-One heat vision", {"name": "Living god's chokehold", "effect": "impact"}],
    ["theboys:Billy Butcher|Temp V Butcher|Gold heat vision", {"name": "Temp V haymaker", "effect": "impact"}],
    ["theboys:Billy Butcher|Compound V Butcher|Tentacle lash", {"name": "Tentacle-thrown car", "effect": "impact"}],
    ["theboys:Hughie Campbell|Temp V Hughie|Teleporting punch", {"name": "Blink and grab", "effect": "backline"}],
    ["theboys:Starlight|Light blast", {"name": "Blinding glow", "effect": "barrier"}],
    ["theboys:Frenchie|Homemade explosives", {"name": "Trick-trap grenade", "effect": "barrier"}],
    ["theboys:Kimiko|Bare-handed dismantling", {"name": "Leaping takedown", "effect": "impact"}],
    ["theboys:Kimiko|Irradiated Kimiko|Radioactive chest blast", {"name": "Bare-handed dismantling", "effect": "impact"}],
    ["theboys:A-Train|Thousand-mile-an-hour run-through", {"name": "Blur of punches", "effect": "impact"}],
    ["theboys:The Deep|Call of the sea creatures", {"name": "Rip-tide punch", "effect": "impact"}],
    ["theboys:Queen Maeve|Short sword flurry", {"name": "Leaping tackle", "effect": "impact"}],
    ["theboys:Black Noir|Silent knife work", {"name": "Neck lock from behind", "effect": "impact"}],
    ["theboys:Black Noir II|Masked flying charge", {"name": "Dramatic pause and punch", "effect": "impact"}],
    ["theboys:Soldier Boy|Radioactive chest blast", {"name": "Shield bash", "effect": "barrier"}],
    ["theboys:Stormfront|Purple lightning", {"name": "Lightning-charged throw", "effect": "impact"}],
    ["theboys:Ryan Butcher|Untrained heat vision", {"name": "Panicked shove", "effect": "impact"}],
    ["theboys:Victoria Neuman|Hemokinetic burst", {"name": "Blood-pressure drop", "effect": "area"}],
    ["theboys:Firecracker|Finger-snap sparks", {"name": "Pistol volley", "effect": "backline"}],
    ["theboys:Lamplighter|Lamp-staff blaze", {"name": "Wall of flame", "effect": "barrier"}],
    ["theboys:Translucent|Unseen beating", {"name": "Invisible chokehold", "effect": "impact"}],
    ["theboys:Crimson Countess|Crimson fireball", {"name": "Twin fireball toss", "effect": "area"}],
    ["theboys:Gunpowder|Ricochet trick shot", {"name": "Quick-draw volley", "effect": "area"}],
    ["theboys:Mindstorm|Nightmare trance", {"name": "Thought static", "effect": "area"}],
    ["theboys:Tek Knight|Battle-suit gadget barrage", {"name": "Jet-pack charge", "effect": "impact"}],
    ["theboys:Oh Father|Sonic sermon", {"name": "Amen shockwave", "effect": "impact"}],
    ["theboys:Bombsight|Dive-bomb landing", {"name": "Flying haymaker", "effect": "impact"}],
    ["theboys:Marie Moreau|Blood whips", {"name": "Blood grip", "effect": "backline"}],
    ["theboys:Jordan Li|Shifting energy blast", {"name": "Unbreakable shoulder charge", "effect": "impact"}],
    ["theboys:Emma Meyer|Bug-sized ambush", {"name": "Ear-canal shout", "effect": "impact"}],
    ["theboys:Emma Meyer|Giant Emma|Giant stomp", {"name": "Giant hand grab", "effect": "impact"}],
    ["theboys:Cate Dunlap|Commanding touch", {"name": "Forget everything", "effect": "area"}],
    ["theboys:Sam Riordan|Puppet-show rampage", {"name": "Leaping body slam", "effect": "impact"}],
    ["theboys:Golden Boy|Golden inferno", {"name": "Burning grip", "effect": "impact"}],
    ["theboys:Andre Anderson|Magnetic metal storm", {"name": "Steel shield wall", "effect": "barrier"}],
    ["theboys:Cipher|Body puppetry", {"name": "Turn friend on friend", "effect": "area"}],
    ["actionmovies:Hellboy|Right Hand of Doom", {"name": "Samaritan round", "effect": "piercing"}],
    ["actionmovies:Pennywise|Deadlights", {"name": "Fear bite", "effect": "piercing"}],
    ["actionmovies:Frankenstein's Monster|Crushing grip", {"name": "Hurl", "effect": "trample"}],
    ["actionmovies:RoboCop|Auto-9 burst", {"name": "Data spike", "effect": "focused"}],
    ["actionmovies:Neytiri|Na'vi longbow", {"name": "Ikran dive", "effect": "haste"}],
    ["anime:Goku|Kamehameha", {"name": "Spirit Bomb", "effect": "area"}],
    ["anime:Goku|Great Ape|Great Ape mouth energy wave", {"name": "Giant stomps", "effect": "trample"}],
    ["anime:Goku|Super Saiyan|Super Saiyan Kamehameha", {"name": "Dragon Fist", "effect": "piercing"}],
    ["anime:Goku|Super Saiyan 4|Super Saiyan 4 Kamehameha", {"name": "Martial-arts rush", "effect": "focused"}],
    ["anime:Goku|Super Saiyan Blue|God Kamehameha", {"name": "Blue Kaio-ken rush", "effect": "haste"}],
    ["anime:Goku|Ultra Instinct|Silver Dragon Flash", {"name": "Autonomous counters", "effect": "haste"}],
    ["anime:Frieza|Death Ball", {"name": "Death Beam", "effect": "piercing"}],
    ["anime:Frieza|Golden Frieza|Golden Death Beam", {"name": "Death Ball", "effect": "area"}],
    ["anime:Frieza|Black Frieza|Black Frieza strike", {"name": "Death Beam", "effect": "piercing"}],
    ["anime:Piccolo|Special Beam Cannon", {"name": "Hellzone Grenade", "effect": "area"}],
    ["anime:Piccolo|Orange Piccolo|Orange Special Beam Cannon", {"name": "Orange giant blows", "effect": "trample"}],
    ["anime:Hit|Time-Skip strike", {"name": "Time Cage", "effect": "control"}],
    ["anime:Saitama|Serious Punch", {"name": "Consecutive Normal Punches", "effect": "focused"}],
    ["anime:Satoru Gojo|Hollow Purple", {"name": "Unlimited Void", "effect": "control"}],
    ["anime:Ichigo Kurosaki|Getsuga Tenshō", {"name": "Zangetsu slashes", "effect": "focused"}],
    ["anime:Ichigo Kurosaki|Bankai (Tensa Zangetsu)|Black Getsuga Tenshō", {"name": "Tensa Zangetsu flurry", "effect": "haste"}],
    ["anime:Ichigo Kurosaki|Vasto Lorde Ichigo|Vasto Lorde Cero", {"name": "Feral sword strikes", "effect": "trample"}],
    ["anime:Ichigo Kurosaki|Mugetsu (Final Getsuga Tenshō)|Mugetsu", {"name": "Final Getsuga strikes", "effect": "focused"}],
    ["anime:Tobi (Obito Uchiha)|Kamui", {"name": "Great Fireball", "effect": "area"}],
    ["anime:Tobi (Obito Uchiha)|Ten-Tails Jinchūriki Obito|Truth-Seeking Balls", {"name": "Six Paths staff", "effect": "focused"}],
    ["anime:Jinbe|Fish-Man Karate: Vagabond Drill", {"name": "Water current wave", "effect": "area"}],
    ["anime:Koro-sensei|Mach 20 tentacle strikes", {"name": "Complete Defense Form", "effect": "barrier"}],
    ["anime:Doraemon|Air Cannon", {"name": "Gadget from the pocket", "effect": "disrupt"}],
    ["games:Sun Wukong|Pillar Slam", {"name": "Immobilize", "effect": "disrupt"}],
    ["games:Ice Climbers|Blizzard", {"name": "Squall Hammer", "effect": "impact"}],
    ["games:Roy|Flare Blade", {"name": "Double-Edge Dance", "effect": "focused"}],
    ["games:Sun Wukong|Law of Heaven and Earth|Pillar of Heaven", {"name": "Mountain-crushing stomp", "effect": "trample"}],
    ["lotr:Helm Hammerhand|Wraith of the Hornburg|Blow out of the snow", {"name": "Silent stalk past the pickets", "effect": "backline"}],
    ["actionmovies:Godzilla|Atomic Breath", {"name": "Tail swipe", "effect": "trample"}],
    ["actionmovies:Godzilla|Thermonuclear Godzilla|Thermonuclear Pulse", {"name": "Meltdown stomp", "effect": "impact"}],
    ["actionmovies:Godzilla|Evolved Godzilla|Evolved Atomic Breath", {"name": "Charging tackle", "effect": "trample"}],
    ["actionmovies:Maturin|Cage of the Falling Star", {"name": "Voice of the Turtle", "effect": "disrupt"}],
    ["anime:Kurama|Tailed Beast Ball", {"name": "Nine-tail sweep", "effect": "trample"}],
    ["anime:Vegeta|Final Flash", {"name": "Galick Gun", "effect": "piercing"}],
    ["anime:Vegeta|Super Saiyan|Big Bang Attack", {"name": "Majin Final Explosion", "effect": "area"}],
    ["anime:Vegeta|Super Saiyan Blue (Evolved)|Blue Final Flash", {"name": "Final Explosion", "effect": "area"}],
    ["anime:Vegeta|Ultra Ego|Hakai energy strike", {"name": "Damage-fuelled surge", "effect": "haste"}],
    ["anime:Vegeta|Super Saiyan 3|Super Saiyan 3 Galick Gun", {"name": "Long-haired rush", "effect": "focused"}],
    ["anime:Gohan|Masenko", {"name": "Kamehameha", "effect": "area"}],
    ["anime:Gohan|Super Saiyan 2|Father-Son Kamehameha", {"name": "Super Saiyan 2 rush", "effect": "focused"}],
    ["anime:Gohan|Ultimate Gohan|Ultimate Kamehameha", {"name": "Masenko barrage", "effect": "focused"}],
    ["anime:Gohan|Beast Gohan|Beast Special Beam Cannon", {"name": "Beast rush", "effect": "haste"}],
    ["anime:Cell|Solar Kamehameha", {"name": "Perfect Barrier", "effect": "barrier"}],
    ["anime:Cell|Super Perfect Cell|Super Perfect Kamehameha", {"name": "Instant Transmission strike", "effect": "backline"}],
    ["anime:Majin Buu|Candy Beam", {"name": "Rubber body slam", "effect": "impact"}],
    ["anime:Majin Buu|Super Buu|Human Extinction Attack", {"name": "Absorption", "effect": "disrupt"}],
    ["anime:Majin Buu|Kid Buu|Planet Burst", {"name": "Vanishing teleport", "effect": "backline"}],
    ["anime:Beerus|Hakai", {"name": "Sphere of Destruction", "effect": "area"}],
    ["anime:Broly|Gigantic Roar", {"name": "Vampa brawling", "effect": "impact"}],
    ["anime:Broly|Legendary Super Saiyan (Full Power)|Eraser Cannon", {"name": "Berserk rush", "effect": "haste"}],
    ["anime:Jiren|Power Impact", {"name": "Invisible Eye Pressure", "effect": "disrupt"}],
    ["anime:Jiren|Full Power Jiren|Full Power Energy Wave", {"name": "Power Impact barrage", "effect": "focused"}],
    ["anime:Future Trunks|Shining Sword Attack", {"name": "Burning Attack", "effect": "area"}],
    ["anime:Future Trunks|Super Saiyan Rage|Sword of Hope", {"name": "Final Hope Slash", "effect": "piercing"}],
    ["anime:Goku Black|Black Kamehameha", {"name": "Ki blade", "effect": "piercing"}],
    ["anime:Goku Black|Super Saiyan Rosé|Violent Rage", {"name": "Divine Lasso", "effect": "disrupt"}],
    ["anime:Android 18|Power Blitz", {"name": "Infinite-stamina rush", "effect": "haste"}],
    ["anime:Krillin|Destructo Disc", {"name": "Scattering Bullet", "effect": "area"}],
    ["anime:Master Roshi|Kamehameha", {"name": "Evil Containment Wave", "effect": "disrupt"}],
    ["anime:Master Roshi|MAX Power|MAX Power Kamehameha", {"name": "Muscle-powered strikes", "effect": "impact"}],
  ]);
  function moveEffect(c,ability,table=MOVE_EFFECTS){
    const identity=c.variantBase?c.variantBase+'|'+c.n:c.n;
    return table.get(c.pool+':'+identity+'|'+ability?.move);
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
    const apexBonus=apexBonusOf(apexRank,rulesOn),godForm=formGodRank(c,apexRank);
    const apexHp=Math.max(apexBonus[0],godForm?.hp||0),apexMultiplier=Math.max(apexBonus[1],godForm?.multiplier||1);
    const secondAction=!!apexRank&&(!rulesOn||!!godForm);
    const intrinsic=intrinsicPowerOf(c,ability);
    const intrinsicRank=intrinsic?.rank||0;
    const intrinsicHp=intrinsic?.hp||0;
    const combatMultiplier=intrinsic?.combatant===false&&!apexRank?intrinsic.multiplier:Math.max(intrinsic?.multiplier||1,apexMultiplier);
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
    const abilityTags=rulesOn?abilityTagsFor(c):[];
    const effect=rulesOn?moveEffect(c,ability):null,secondaryMove=rulesOn?moveEffect(c,ability,SECONDARY_MOVES):null;
    const strike=toon?9+.31*power+.32*attackFit+.10*dSpd*credibility:attack;
    const offenseScale=toon?.dimensions?(.65+.35*credibility):1;
    return {
      id:c.id,name:shown(c),position:row.pos.id,side,tank,
      shield,shieldHp:shield?shield.pool:0,shieldAbsorbed:0,
      guard:unionOf(ability?.guard,research?.guard),weakTo:unionOf(ability?.weakTo,research?.weakTo),proficiency,powerStrike,
      prophecy:rulesOn?fateApi()?.prophecyOf(c)||null:null,protection:rulesOn?fateApi()?.protectionOf(c)||null:null,
      women:rulesOn&&typeof campaignTraitAllowed==='function'&&!!campaignTraitAllowed(c,'women'),archetype:c.archetype||'',
      speedClass:rulesOn&&!toon&&!muppet?speedClassFor(c):0,divine:isDivine(c),combatant:intrinsic?.combatant===false?false:true,secondAction,ability,secondaryMove,effect,
      mends:rulesOn&&(abilityTags.includes('heals-others')||effect==='heal'||secondaryMove?.effect==='heal'),regenerates:rulesOn&&!!regenApi()?.has(c),mended:0,regenerated:0,tactics:tacticsFor(c),physicalTier,guardTier,strikeTier,dodge,durability,ordinaryBody,wardHp,apexRank,apexHp,armorHp,armorPhysicalGuard,intrinsicRank,intrinsicHp,combatMultiplier,
      attack:strike*offenseScale*combatMultiplier,armor,fit,maxHp,hp:maxHp,credibility,attackFit,
      accuracy:acc,focus:a('iq'),speed:a('spd'),strikeSpeed:dSpd,reflex:a('ref'),agility:a('agi'),
      will:.5*a('iq')+.5*a('clu'),machine:rulesOn&&isMachine(c),researchId:rulesOn?researchIdFor(c):'',
      counters:rulesOn&&research?.counters?research.counters:[],parry:rulesOn&&proficiency?proficiency.parry||0:0,
      gapSkill:rulesOn&&proficiency?proficiency.gap||0:0,wornArmor,meleeSigTier:meleeSig?meleeSig.tier:0,aim,overflow,finishers:0,rulesOn,
      rageful:rulesOn&&!!root?.DA_RAGE?.has(c),rage:0,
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
  // Fight rule 12: per body tier of overmatch, extra force on a bodily blow and the chance a landed blow ends it.
  const OVERPOWER_STEP=.25,OVERPOWER_FINISH=.10;
  // Fight rule 13: a speedster two or more speed classes faster than its opponent gets a speed action each round
  // against that opponent, and that opponent's aimed blows land far less often. A combat rank or an unaimed or
  // area power equalizes (VS-debate "speed equalization"); durability is handled by the damage rules as before.
  const SPEED_GAP=2,SPEED_DODGE=.30,SPEED_DODGE_FLOOR=.30;
  // A beyond-human body (guard tier 3 or more) equalizes too: speed cannot knock out what it cannot hurt (the Flash
  // against the Hulk or a Balrog), and such powerhouses fight at speeds their peers can follow (Doomsday with
  // Superman, Battle Beast with Invincible). Speed decides against ordinary and superhuman bodies only.
  const outpaces=(f,t)=>!!f&&!!t&&f.rulesOn&&(f.speedClass||0)-(t.speedClass||0)>=SPEED_GAP&&!combatRank(t)&&
    (Number(t.guardTier)||0)<=2;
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
      return kind?{kind,name:shown(row.cand),will:.5*(Number(combatAttrs(row.cand)[KEYS.indexOf('iq')])||50)+.5*(Number(combatAttrs(row.cand)[KEYS.indexOf('clu')])||50),healed:0,shielded:0,extracted:'',held:0,uses:0}:null;
    });
    const medics=supports.map(x=>x&&x.kind==='healing'?x:null);
    const supportActive=[true,true];
    // Version 3: one equippable item per side (data/items.js). It adjusts settled blows through the
    // hooks marked `gear` below and never edits a fighter's own kit. Absent items leave the fight untouched.
    const gear=root?.DA_ITEMS?.attach?.(teams,fighters,log)||null;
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
      gear?.join(entrant,round);
      if(next.firstStrike){
        entrant.entering=true;
        if(roundActions)roundActions.push({f:entrant,initiative:-1,entry:true});
        log({round,type:'reinforce',side:f.side,fighter:entrant.id,replaces:f.id,position:entrant.position,units:next.transfer?next.transfer.units:0});
      }else log({round,type:'last-stand',side:f.side,fighter:entrant.id});
    }
    let round=0,attacks=0;
    // Rage (data/rage.js): a rageful fighter climbs a stage as his health falls past each mark, and never cools.
    function anger(f){
      if(!f.rageful||f.hp<=0)return;
      const stage=root.DA_RAGE.stageAt(f.hp,f.maxHp);
      if(stage>f.rage){f.rage=stage;log({round,type:'rage',side:f.side,fighter:f.id,stage});}
    }
    const limit=options.army?600:90;
    for(round=1;round<=limit;round++) {
      gear?.round(round);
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
      // Rule 15: healers and regeneration, a little every round. No dice are used.
      if(round>=STEADY.firstRound)for(let side=0;side<2;side++){
        const standing=fighters[side].filter(f=>f.hp>0).sort(byIdentity);
        const healers=standing.filter(f=>f.mends);
        const bench=supportActive[side]?medics[side]:null;
        const healed=[],by=new Set();
        for(const f of standing){
          if(f.hp>=f.maxHp||options.army?.isTroops(f))continue;
          const tending=healers.filter(x=>x!==f);
          const own=f.regenerates?STEADY.regen:0,given=STEADY.heal*(tending.length+(bench?1:0));
          if(!own&&!given)continue;
          const amount=Math.min(f.maxHp-f.hp,Math.max(1,Math.round(f.maxHp*Math.min(STEADY.cap,own+given))));
          f.hp+=amount;f.healed=(f.healed||0)+amount;
          const self=Math.round(amount*own/(own+given)),shared=amount-self;
          f.regenerated+=self;
          // The teammates' part is credited in whole points, the remainder to the first healer.
          const helpers=bench?[...tending,bench]:tending;
          helpers.forEach((x,i)=>{
            const part=Math.floor(shared/helpers.length)+(i===0?shared%helpers.length:0);
            if(x===bench)bench.healed+=part;else x.mended+=part;
            by.add(x.name);
          });
          healed.push({fighter:f.id,amount,hp:f.hp});
        }
        if(healed.length)log({round,type:'trickle',side,by:[...by],healed});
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
          anger(f);
        }
      }
      const ordered=alive.map(f=>({
        f,initiative:(f.effect==='haste'?12:0)+.57*f.strikeSpeed+.43*f.reflex+18*rng()
      })).sort((a,b)=>b.initiative-a.initiative);
      const fatigue=round>17?1+Math.min(3,(round-17)*.13):1;
      const overrides=formation?formationOverrides(fighters,round):null;
      // The second enhanced/intrinsic-power action follows the normal initiative pass,
      // preserving an opportunity for enemies to respond or counterattack.
      const actions=ordered.concat(ordered.filter(x=>combatRank(x.f)&&x.f.combatant!==false&&(!x.f.apexRank||x.f.secondAction))
        .map(x=>({...x,action:1})))
        .concat(ordered.filter(x=>x.f.speedClass>=SPEED_GAP).map(x=>({...x,action:1,speed:true})));
      roundActions=actions;
      for(const {f,action=0,entry=false,speed=false} of actions) {
        if(f.hp<=0)continue;
        if(f.entering)f.entering=false;
        if(f.heldRound===round){f.heldRound=0;continue;}
        // The intrinsic second action is Apex parity; it is not taken when every opponent left
        // is an unranked high-order peer.
        if(action&&!speed&&!f.apexRank&&fighters[1-f.side].every(o=>o.hp<=0||unrankedHighOrderPeer(f,o)))continue;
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
        const psychicBase=f.effect==='control'&&!['Phalanx Ultron','Starro Beast Boy'].includes(f.name);
        // Offensive alternatives alternate with the primary on signature turns.
        // Healing and barriers have independent readiness and preserve the attack.
        const extra=f.secondaryMove;
        const alternate=signature&&extra&&!['heal','barrier','recover','disrupt'].includes(extra.effect)&&
          Math.floor((round-1)/cooldown)%2===1;
        const secondaryReady=extra&&!redirected&&action===0&&round>=(f.extraReady||1);
        if(secondaryReady&&extra.effect==='disrupt'){
          const victim=formationTarget(f,enemies,rng,'lane');
          const success=!victim.guard.includes(p.domain)&&rng()<clamp(.50+(f.will-victim.will)/160,.15,.80);
          if(success)victim.disrupted=true;
          f.powerUses++;f.extraReady=round+4;
          log({round,type:'disrupt',side:f.side,attacker:f.id,target:victim.id,move:extra.name,success});
        }
        if(secondaryReady&&extra.effect==='recover'&&f.hp<f.maxHp){
          const amount=Math.min(f.maxHp-f.hp,Math.ceil(f.maxHp*.10));
          f.hp+=amount;f.healed=(f.healed||0)+amount;
          f.powerUses++;f.extraReady=round+4;
          log({round,type:'heal',side:f.side,fighter:f.id,by:f.name,move:extra.name,amount,hp:f.hp});
        }
        if(secondaryReady&&extra.effect==='barrier'&&f.shieldHp<60){
          const amount=Math.min(24,60-f.shieldHp);
          if(!f.shield)f.shield={kind:extra.name,share:.6,blocks:'all'};
          f.shieldHp+=amount;f.powerUses++;f.extraReady=round+4;
          log({round,type:'shield',side:f.side,fighter:f.id,by:f.name,move:extra.name,amount});
        }
        const attackName=alternate?extra.name:signature?p.move:psychicBase?'Psychic attack':'Standard attack';
        let target,targeting='weighted';
        const effect=alternate?extra.effect:signature?f.effect:null;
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
        if(signature&&f.effect==='barrier'&&f.shieldHp<60){
          const amount=Math.min(24,60-f.shieldHp);
          if(!f.shield)f.shield={kind:p.move,share:.6,blocks:'all'};
          f.shieldHp+=amount;
          log({round,type:'shield',side:f.side,fighter:f.id,by:f.name,move:p.move,amount});
        }
        if(signature&&f.effect==='recover'&&f.hp<f.maxHp){
          const amount=Math.min(f.maxHp-f.hp,Math.ceil(f.maxHp*.10));
          f.hp+=amount;f.healed=(f.healed||0)+amount;
          log({round,type:'heal',side:f.side,fighter:f.id,by:f.name,move:p.move,amount,hp:f.hp});
        }
        const secondaryHeal=secondaryReady&&extra.effect==='heal';
        if(secondaryHeal||ready&&f.effect==='heal'){
          const wounded=fighters[f.side].filter(x=>(!secondaryHeal||x!==f)&&x.hp>0&&x.hp<x.maxHp&&!options.army?.isTroops(x))
            .sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp||byIdentity(a,b))[0];
          if(wounded){
            const amount=Math.min(wounded.maxHp-wounded.hp,Math.ceil(wounded.maxHp*.12));
            wounded.hp+=amount;wounded.healed=(wounded.healed||0)+amount;f.powerUses++;
            log({round,type:'heal',side:f.side,fighter:wounded.id,by:f.name,move:secondaryHeal?extra.name:'Healing spell',amount,hp:wounded.hp});
            if(secondaryHeal)f.extraReady=round+4;
            else f.nextSpecialRound=round+cooldown;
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
        // Rule 13: the speed action is only for an opponent this speedster outpaces.
        if(speed&&(redirected||!outpaces(f,target)))continue;
        if(signature)f.powerUses++;
        const spreads=effect==='area'&&enemies.some(other=>other!==target&&other.tank===target.tank);
        const impacts=[{target,share:spreads?.75:1,secondary:false,carry:null}];
        if(effect==='area'){
          for(const other of enemies.filter(x=>x!==target&&x.tank===target.tank)){
            impacts.push({target:other,share:.75,secondary:true,carry:null});
          }
        }
        const impaired=!!f.disrupted;
        f.disrupted=false;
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
          const bodily=alternate&&effect==='trample'?true:signature?['melee','toxin','tech','physical'].includes(p.domain):!f.powerStrike&&!psychicBase;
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
          // Rule 13: an aimed blow rarely finds a speedster who outpaces its striker; an area blast does not need to.
          if(!unaimed&&effect!=='area'&&effect!=='splash'&&!secondary&&outpaces(target,f))
            hitChance=Math.max(SPEED_DODGE_FLOOR,hitChance-SPEED_DODGE);
          if(supportActive[f.side]&&supports[f.side]?.kind==='link')hitChance=Math.min(.97,hitChance+SUPPORT.linkHit);
          if(effect==='focused')hitChance=Math.min(.98,hitChance+.05);
          if(impaired)hitChance=Math.max(.25,hitChance-.18);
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
          if(!secondary&&effect!=='control'&&!alternate&&signature&&p.overcome){
            const chance=overcomeChance(f,target,p,!!duel?.proven);
            if(chance>0&&rng()<chance)finisher=p.overcome;
          }
          // Fight rule 12 (owner ruling 2026-12-17): an extreme body overpowers an ordinary one. A bodily blow from a
          // striker two or more body tiers above an ordinary body's guard (a Viltrumite or Kryptonian on an Elf
          // or a human) can end the fight outright, as Omni-Man tears through those who fight him.
          // Only an ordinary body: a human one, documented durability no better than hardy, or, where durability is not
          // recorded, a fighter with no power behind the body. Superhuman durability (Black Panther, Spider-Man) and an
          // unrecorded body that fights with a power (Goku's ki) are not overpowered.
          const ordinaryTarget=!target.toon&&!target.muppet&&(target.ordinaryBody||
            (target.durability?target.durability.rank<=1:!target.powerStrike));
          // Two tiers or more only: an enhanced body against a trained human (Deathstroke on Cassandra Cain) is skill's fight.
          const overpowerGap=f.rulesOn&&bodily&&!redirected&&!f.toon&&ordinaryTarget&&strikerTier-tGuard>=2?strikerTier-tGuard:0;
          if(!secondary&&!finisher&&overpowerGap&&rng()<OVERPOWER_FINISH*(overpowerGap-1))finisher='overpowered';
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
          const domain=alternate&&effect==='trample'?'melee':signature?p.domain:psychicBase?'psychic':'physical';
          const interaction=powerInteraction(f,target,signature);
          raw=Math.round(raw*interaction.counterMultiplier*interaction.peerScale*interaction.hpScale);
          // A god-killer's blade wounds a god as it wounds anyone else: past the divine body and the rank's shell.
          const godSlaying=f.rulesOn&&!!f.tactics.godKiller&&target.divine;
          if(godSlaying)raw=Math.round(raw*GOD_KILLER_EDGE);
          // Rule 12: what a tougher body turns aside (the gap below), a stronger body drives through.
          if(overpowerGap>0)raw=Math.round(raw*(1+OVERPOWER_STEP*overpowerGap));
          if(effect==='channelled'&&!target.guard.includes(domain))raw=Math.round(raw*1.04);
          if(effect==='impact'&&target.tank)raw=Math.round(raw*1.08);
          if(carry!==null)raw=Math.min(raw,carry);
          let block=defense(target)*(.88+.24*rng())*(signature?1-p.pierce:1);
          // Keep the established defense against conventional empowered strikes,
          // but never halve a cosmic peer's offense merely because it is a form.
          if(effect==='piercing')block*=.88;
          block+=raw*interaction.baselineGuard;
          if((signature||psychicBase)&&target.guard.includes(domain))block+=raw*.13;
          if((signature||psychicBase)&&target.weakTo.includes(domain))block-=raw*.12;
          // A non-superhuman punch or gadget does not routinely punch through
          // invulnerable physiology. Toon physics uses its own resilience model.
          // Signature reality/cosmic/magic attacks bypass the *physical* gap;
          // their own specific domain guards still apply above.
          const physicalAttack=(!signature&&!psychicBase)||['melee','toxin','tech','physical'].includes(domain);
          if(physicalAttack&&!godSlaying){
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
          if(combatRank(target)&&!combatRank(f)&&!godSlaying&&!interaction.peerSignature&&!unrankedHighOrderPeer(target,f)){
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
          if(options.army) incoming=options.army.strike(f,target,incoming,domain,finisher,{secondary,area:effect==='area'||effect==='splash',redirected,backline:targeting==='backline'});
          if(gear&&!redirected)incoming=gear.strike(f,target,incoming,{round,signature,domain,finisher});
          // Rule 14: fight chemistry (data/fight-chemistry.js). Bonded heroes hit harder and take less; troops do not.
          if(!finisher&&f.rulesOn){
            const bond=x=>options.army?.isTroops(x)?null:teams[x.side].fightChem?.edges[x.id]||null;
            const mine=bond(f),theirs=bond(target);
            if(mine||theirs)incoming=root.DA_FIGHT_CHEMISTRY.strike(incoming,mine,theirs);
          }
          if(!finisher&&(f.rage||target.rage))incoming=root.DA_RAGE.strike(incoming,f.rage,target.rage);
          // Army battles: soldiers who broke through add their own damage to their hero's settled blow.
          const troops=!finisher&&options.army?.press?.(f.side,target,incoming)||0;
          incoming+=troops;
          if(finisher)f.finishers++;
          const dealt=Math.min(target.hp,incoming);
          target.hp-=dealt;
          if(effect==='disrupt'&&dealt>0&&target.hp>0&&!target.guard.includes(domain)){
            target.disrupted=true;
            log({round,type:'disrupt',side:f.side,attacker:f.id,target:target.id,move:p.move,success:true});
          }
          f.dmg+=incoming;
          f.overkill+=incoming-dealt;
          if(signature)f.powerDmg+=incoming;
          target.abs+=dealt;
          target.mit+=prevented;
          target.receivedHits++;
          const t=f.targets[target.id]||(f.targets[target.id]={name:target.name,hits:0,dmg:0});
          t.hits++;t.dmg+=incoming;
          if(gear)gear.settle(f,target,dealt,{round,finisher});
          // Extraction: once a fight, the side's Reinforcement pulls a fallen ally out and back in.
          const ext=supports[target.side];
          if(target.hp===0&&!options.army&&ext&&ext.kind==='extraction'&&!ext.extracted){
            ext.extracted=target.name;ext.uses++;target.hp=Math.max(1,Math.round(target.maxHp*SUPPORT.extractShare));
            log({round,type:'extract',side:target.side,fighter:target.id,by:ext.name,hp:target.hp});
          }
          if(target.hp===0){
            // A controlled hero's friendly-fire knockout belongs to whoever controls them, not to the victim's own side.
            const credited=redirected?fighters[1-f.side].find(x=>x.name===controller)||f:f;
            credited.kos++;
            armyDefeat(target);
            target.koRound=round;
            target.koBy=credited.name;
          }
          if(rebound>0){
            f.hp-=rebound;f.abs+=rebound;target.dmg+=rebound;target.rebound=(target.rebound||0)+rebound;
            if(gear&&f.hp===0)gear.settle(target,f,0,{round});
            if(f.hp===0){armyDefeat(f);target.kos++;f.koRound=round;f.koBy=target.name;}
            log({round,type:'rebound',attacker:target.id,side:target.side,target:f.id,amount:rebound,by:target.protection.name,hp:f.hp,ko:f.hp===0});
          }
          log({round,type:'hit',attacker:f.id,side:f.side,target:target.id,
            ...(redirected?{friendlyFire:true,controller}:{}),move:finisherMove||attackName,targeting,domain,...(effect?{effect}:{}),raw,prevented,
            counterMultiplier:interaction.counterMultiplier,baselineGuard:interaction.baselineGuard,
            peerSignature:interaction.peerSignature,...(finisher?{finisher}:{}),...(troops?{troops}:{}),
            incoming,absorbed:dealt,overkill:incoming-dealt,hp:target.hp,ko:target.hp===0});
          anger(target);anger(f);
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
          ...(f.rulesOn?{...(f.rageful?{rage:f.rage}:{}),rebound:f.rebound||0,broken:f.broken||'',prophecy:f.prophecy?.name||'',protection:f.protection?.name||'',healed:f.healed||0,mended:f.mended,regenerated:f.regenerated,durability:f.durability?.grade||'',durabilityBasis:f.durability?.feat||'',guardTier:f.guardTier,dodge:f.dodge,finishers:f.finishers,aim:f.aim,strengthOverflow:f.overflow,parry:f.parry,wornArmor:f.wornArmor,form:Math.round((f.form||1)*1000)/1000,formSpread:Math.round((f.formSpread||0)*1000)/1000}:{}),
          proficiency:f.proficiency?.level||'',proficiencyTechnique:f.proficiency?.technique||'',powerStrike:f.powerStrike||0,weakTo:f.weakTo.slice(),guard:f.guard.slice(),
          apexRank:f.apexRank,apexHp:f.apexHp,...(f.apexRank&&!f.secondAction?{apexOneAction:true}:{}),intrinsicRank:f.intrinsicRank,intrinsicHp:f.intrinsicHp,combatMultiplier:f.combatMultiplier,offenseCredibility:f.credibility,attackFit:f.attackFit,teamSupport:support[side],skillDomain:f.skillDomain,
          powerDomain:f.ability?.domain||'',powerSource:f.ability?.source||'',
          powerLimit:f.ability?.limit||'',powerContinuity:f.ability?.continuity||'',
          wear:f.wear,koRound:f.koRound,targets:f.targets,...(gear?gear.fighterReport(f):{})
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
    if(gear)result.items=gear.report();
    return result;
  }
  // apexRankOf is exported read-only so the Option C shadow evaluator reports the
  // SAME Apex/Empowered ranks this engine applies, instead of keeping a second list.
  // supportOf (fight rule 8) is exported read-only for the same reason: the evaluator reports the engine's own reading.
  const supportKindOf=c=>fightRulesOn()?supportOf(c):null;
  // signatureOf (read-only) lets the setup's power tier filter classify characters by the attack this engine uses.
  const signatureOf=c=>abilityFor(c);
  const api={STEADY,moveEffect,resolveBrawlCombat,supportKindOf,signatureOf,apexRankOf,offensiveCredibility,speedDpsFit,formationTarget,rangeBlocked,formationOverrides,highOrderPower,powerInteraction,intrinsicPowerOf};
  if(root)root.DA_BRAWL_COMBAT=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:typeof globalThis!=='undefined'?globalThis:null);
