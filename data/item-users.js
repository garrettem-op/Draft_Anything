/* Draft Anything — Version 3 items: who uses an item best.
 *
 * Owner rule (2026-12-11): best users are named by kind of character, never by listing characters
 * ("any sword wielder, any blade wielder ... we just use their tags"). A bucket is a test on what the
 * game already holds about a character: reviewed ability tags, the documented fighting technique and
 * signature move in its research record, its one-line description, and its own body attributes.
 *
 * Three buckets are new and are read from documented weapons and moves: blade wielders, martial
 * artists and marksmen. `SUPPLEMENT` names a handful of characters whose record has no technique
 * text but whose source leaves no doubt (Hector fights with spear and sword throughout the Iliad).
 *
 * Nothing here is shown to players as a number, and no bucket bars anyone from using an item.
 */
(function(root){
'use strict';
const KEYS=['spd','agi','str','siz','lep','end','tch','acc','ref','iq','clu','ldr'];
const BLADE=/sword|saber|sabre|blade|katana|knife|knives|dagger|spear|lance\b|\baxe|scimitar|rapier|glaive|halberd|trident|machete|fenc|ninjato|\bsai\b|scythe|naginata/i;
const MARKSMAN=/archer|\bbow\b|arrow|marksm|sniper|rifle|pistol|\bgun|firearm|blaster|sharpshoot|revolver|crossbow|quick-draw|gunsl/i;
const MARTIAL=/martial|kung fu|karate|boxing|boxer|wrestl|judo|jiu|hand-to-hand|unarmed|shoryuken|\bfists?\b|muay|taekwondo|ninjutsu|capoeira|sumo/i;
const SUPPLEMENT={
  blade:['actionmovies:hector','actionmovies:peter-pevensie','actionmovies:guy-of-gisborne','lotr:finwe','lotr:ar-pharazon'],
  martial:[],marksman:[],
};
const TOUGH_KINDS=['armored','titan','powerhouse','cosmic','deity','vala','dragon','balrog','robot'];
const MIGHTY_KINDS=['titan','powerhouse','cosmic','deity','vala','maia','metahuman','dragon','balrog'];
const cache=new Map();
function facts(c){
  if(!c||!c.id)return {tags:[],text:'',a:[],kind:'',pool:''};
  if(cache.has(c.id))return cache.get(c.id);
  let tags=[];try{tags=root.characterAbilityTags?.(c)||[];}catch{}
  let combat=null,move=null,own=null;
  try{combat=root.DA_RESEARCH_MOVES?.researchCombatOf?.(c)||null;move=root.DA_RESEARCH_MOVES?.researchMoveOf?.(c)||null;}catch{}
  try{own=root.DA_BRAWL_ABILITY_API?.brawlAbilityOf?.(c)||null;}catch{}
  const text=[c.t,combat?.proficiency?.technique,move?.move,own?.move||own?.name].filter(Boolean).join(' | ');
  const out={tags:Array.isArray(tags)?tags:[],text,a:Array.isArray(c.a)?c.a:[],kind:c.archetype||'',pool:c.pool||String(c.id).split(':')[0],
    // Worn armour counts when it is heavy; a body counts when its documented durability is well past human.
    armor:!!(combat&&((combat.armor&&(combat.armor.grade==='heavy'||combat.armor.guard>=.1))||(combat.durability&&combat.durability.rank>=2)))};
  // The page fills its ability index after load; only remember an answer once the index can answer.
  if(typeof root.characterAbilityTags==='function')cache.set(c.id,out);
  return out;
}
const at=(f,k)=>Number(f.a[KEYS.indexOf(k)])||0;
const has=(f,...tags)=>tags.some(t=>f.tags.includes(t));
const listed=(c,k)=>SUPPLEMENT[k].includes(c.id);
// Weapon and fighting-style words are read only where they mean a fighter's weapon: not for NBA players
// (a "sharpshooter" there shoots a ball) and not for Pokémon (Water Gun is not a firearm).
const reads=f=>f.pool!=='nba'&&f.pool!=='pokemon';
// The power tier filter reads the battle engine's signature attack; "normal" is its "No powers" tier.
const noSignaturePower=c=>{try{const T=root.DA_TIER_FILTER;return !T||typeof T.tierOf!=='function'||T.tierOf(c)==='normal';}catch{return true;}};
const BUCKETS={
  blade:{label:'blade wielders',one:'a blade wielder',test:(c,f)=>(reads(f)&&BLADE.test(f.text))||listed(c,'blade')},
  martial:{label:'martial artists',one:'a martial artist',test:(c,f)=>(reads(f)&&MARTIAL.test(f.text))||listed(c,'martial')},
  marksman:{label:'marksmen',one:'a marksman',test:(c,f)=>(reads(f)&&MARKSMAN.test(f.text))||listed(c,'marksman')},
  spellcaster:{label:'spellcasters',one:'a spellcaster',test:(c,f)=>has(f,'spellcaster','magic')},
  psychic:{label:'psychics',one:'a psychic',test:(c,f)=>has(f,'psychic','telepathy','mind-control')},
  telekinetic:{label:'telekinetics',one:'a telekinetic',test:(c,f)=>has(f,'telekinesis')},
  teleporter:{label:'teleporters and portal users',one:'a teleporter',test:(c,f)=>has(f,'teleport','self-teleport','portals','teleports-others')},
  stealth:{label:'stealth heroes',one:'a stealth hero',test:(c,f)=>has(f,'stealth','infiltration','invisibility')},
  sizechanger:{label:'size-changers',one:'a size-changer',test:(c,f)=>has(f,'size-change')},
  giant:{label:'giants',one:'a giant',test:(c,f)=>has(f,'giants','giant-sized')},
  selfhealer:{label:'self-healers',one:'a self-healer',test:(c,f)=>has(f,'self-regeneration')},
  lightning:{label:'lightning users',one:'a lightning user',test:(c,f)=>has(f,'electric','electric-control','electric-weapon')},
  flyer:{label:'flyers',one:'a flyer',test:(c,f)=>has(f,'natural-flight','powered-flight')},
  robot:{label:'robots and AI',one:'a machine',test:(c,f)=>has(f,'robot-or-ai')},
  armoured:{label:'armoured or invulnerable heroes',one:'already armoured or all but invulnerable',test:(c,f)=>has(f,'powered-armor','robot-or-ai')||f.armor||TOUGH_KINDS.includes(f.kind)||(f.pool!=='nba'&&at(f,'end')>=96&&at(f,'str')>=90)},
  unarmoured:{label:'unarmoured heroes',one:'unarmoured',test:(c,f)=>!BUCKETS.armoured.test(c,f)},
  // Ability tags cover travel, stealth, gear and the like but have no tag for speed, strength or energy
  // attacks, so an empty tag list alone does not mean "no powers" (Makkari, Shang-Chi, Cyclops). A hero
  // only counts here when the power tier filter also finds no signature power and they are not a speedster.
  powerless:{label:'heroes with no powers of their own',one:'a hero with no powers of their own',test:(c,f)=>!f.tags.length&&noSignaturePower(c)&&!BUCKETS.armoured.test(c,f)&&!BUCKETS.speedster.test(c,f)&&!MIGHTY_KINDS.includes(f.kind)},
  mighty:{label:'superhuman heroes',one:'already superhuman',test:(c,f)=>MIGHTY_KINDS.includes(f.kind)||(f.pool!=='nba'&&at(f,'str')>=93)},
  heavy:{label:'heavy hitters',one:'a heavy hitter',test:(c,f)=>f.pool!=='nba'&&at(f,'str')>=90},
  small:{label:'small heroes',one:'small',test:(c,f)=>at(f,'siz')>0&&at(f,'siz')<=40},
  speedster:{label:'speedsters',one:'a speedster',test:(c,f)=>f.kind==='speedster'||at(f,'spd')>=96},
  nosignature:{label:'heroes with no signature power',one:'without a signature power',test:(c,f)=>{try{return !root.DA_RESEARCH_MOVES?.researchMoveOf?.(c)&&!root.DA_BRAWL_ABILITY_API?.brawlAbilityOf?.(c);}catch{return false;}}},
};
const inBucket=(c,id)=>{const b=BUCKETS[id];return !!(b&&c&&b.test(c,facts(c)));};
const bucketsOf=c=>Object.keys(BUCKETS).filter(id=>inBucket(c,id));
const label=id=>BUCKETS[id]?.label||id;
const api={BUCKETS,SUPPLEMENT,inBucket,bucketsOf,label,reset:()=>cache.clear()};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(root)root.DA_ITEM_USERS=api;
})(typeof window!=='undefined'?window:typeof globalThis!=='undefined'?globalThis:null);
