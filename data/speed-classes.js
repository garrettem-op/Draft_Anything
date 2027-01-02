/* Draft Anything: speed classes for Battle Royale (fight rule 13, owner ruling 2026-12-17).
 * The 1-99 Speed rating cannot tell the Flash (99) from an Elf-lord (88): both are "very fast" on the scale.
 * A speed class says what a character's documented top combat speed is, on three steps above ordinary:
 *   1  superhuman   faster than any athlete (not used for an edge on its own; listed only where it matters)
 *   2  supersonic   moves and strikes faster than sound (Quicksilver-class, Sonic, Thor, Wonder Woman)
 *   3  light speed  near or beyond light (the Speed Force, Kryptonians, Viltrumites, the Silver Surfer)
 * Everyone not listed is class 0. Cartoons are not listed: cartoon physics is their own model (ToonForce).
 * A form not listed keeps its base identity's class. Editorial gameplay classes, not measured speeds.
 * Row: 'pool:Name' (or 'pool:Base|Form') -> [class, feat, source]. */
(function(root){
  'use strict';
  const W='https://en.wikipedia.org/wiki/';
  const SPEED_CLASSES=Object.freeze({
    // Class 1: superhuman, listed where a rival's speed would otherwise outclass them.
    'games:Knuckles':[1,'Sonic\'s rival who keeps pace with him in their fights',W+'Knuckles_the_Echidna'],
    // Class 3: light speed and beyond.
    'dc:The Flash (Barry Allen)':[3,'Outruns light and travels through time on the Speed Force',W+'Flash_(Barry_Allen)'],
    'dc:The Flash (Wally West)':[3,'Generally the fastest Speed Force runner; outran Death and light',W+'Wally_West'],
    'dc:Reverse-Flash (Eobard Thawne)':[3,'Negative Speed Force; matches Barry Allen and moves through time',W+'Eobard_Thawne'],
    'dc:Zoom (Hunter Zolomon)':[3,'Alters his own timeline to move faster than the Flash',W+'Hunter_Zolomon'],
    'dc:Superman':[3,'Flies faster than light and has raced the Flash',W+'Superman'],
    'dc:Supergirl (Kara Zor-El)':[3,'Kryptonian flight at faster-than-light speeds',W+'Supergirl_(Kara_Zor-El)'],
    'dc:Power Girl':[3,'Kryptonian powers at Superman\'s level',W+'Power_Girl'],
    'dc:General Zod':[3,'Kryptonian powers under a yellow sun',W+'General_Zod'],
    'dc:Jon Kent':[3,'Kryptonian flight; the Superman of his era',W+'Jon_Kent'],
    'mcu:Silver Surfer':[3,'Surfs space faster than light as Galactus\'s herald',W+'Silver_Surfer'],
    'mcu:Gladiator (Marvel)':[3,'Strontian who flies faster than light',W+'Gladiator_(Kallark)'],
    'mcu:Sentry':[3,'Moves faster than light; the power of a million exploding suns',W+'Sentry_(Robert_Reynolds)'],
    'mcu:Captain Marvel':[3,'Binary-level flight at faster-than-light speeds',W+'Carol_Danvers'],
    'invincible:Omni-Man':[3,'Viltrumite flight across planets; ran down Red Rush in an instant',W+'Omni-Man'],
    'invincible:Invincible':[3,'Viltrumite flight between worlds',W+'Invincible_(character)'],
    'invincible:Thragg':[3,'Grand Regent of the Viltrum Empire, its strongest and fastest',W+'Invincible_(comics)'],
    'invincible:Conquest':[3,'Veteran Viltrumite conqueror',W+'Invincible_(comics)'],
    'invincible:Anissa':[3,'Viltrumite warrior who outpaces Invincible',W+'Invincible_(comics)'],
    'anime:Goku':[3,'Saiyan who fights at speeds faster than the eye and light in Dragon Ball Super',W+'Goku'],
    'anime:Vegeta':[3,'Saiyan prince who matches Goku',W+'Vegeta'],
    'anime:Frieza':[3,'Emperor of the universe who fights Goku at his level',W+'Frieza'],
    'anime:Beerus':[3,'God of Destruction, beyond the Saiyans',W+'List_of_Dragon_Ball_characters#Beerus'],
    'anime:Jiren':[3,'The Pride Trooper who outpaced Ultra Instinct Goku at times',W+'List_of_Dragon_Ball_characters'],
    'anime:Goku Black':[3,'Goku\'s body with Zamasu\'s will',W+'List_of_Dragon_Ball_characters'],
    'anime:Saitama':[3,'Ran from the Moon back to Earth in moments',W+'Saitama_(One-Punch_Man)'],
    // Class 2: supersonic.
    'mcu:Makkari':[2,'The fastest of the Eternals: circles the world and catches bullets',W+'Makkari'],
    'mcu:Thor':[2,'Flies by Mjolnir faster than sound and fights at speeds others cannot follow',W+'Thor_(Marvel_Comics)'],
    'mcu:Human Torch':[2,'Flies faster than sound in flame',W+'Human_Torch'],
    'mcu:Vulcan':[2,'Omega-level energy flight at hypersonic speed',W+'Vulcan_(Marvel_Comics)'],
    'games:Sonic the Hedgehog':[2,'Runs faster than sound; the fastest thing alive',W+'Sonic_the_Hedgehog_(character)'],
    'games:Shadow the Hedgehog':[2,'Sonic\'s rival in speed; Chaos Control',W+'Shadow_the_Hedgehog'],
    'dc:Wonder Woman':[2,'Fast enough to deflect bullets and keep pace with Superman in battle',W+'Wonder_Woman'],
    'dc:Shazam':[2,'Speed of Mercury',W+'Shazam_(DC_Comics)'],
    'dc:Black Adam':[2,'Speed of Heru',W+'Black_Adam'],
    'dc:Martian Manhunter':[2,'Martian flight and speed at Superman\'s side',W+'Martian_Manhunter'],
    'dc:Green Lantern (Hal Jordan)':[2,'Power-ring flight and constructs at the speed of thought',W+'Hal_Jordan'],
    'dc:Green Lantern (John Stewart)':[2,'Power-ring flight and constructs',W+'John_Stewart_(character)'],
    'dc:Captain Atom':[2,'Quantum-field flight at hypersonic speed',W+'Captain_Atom'],
    'dc:Starfire':[2,'Tamaranean flight faster than sound',W+'Starfire_(character)'],
    'dc:Superboy (Conner Kent)':[2,'Half-Kryptonian flight and speed',W+'Superboy_(Kon-El)'],
    'dc:Krypto':[2,'Kryptonian dog with flight and super-speed',W+'Krypto'],
    'dc:Firestorm':[2,'Nuclear-powered flight at hypersonic speed',W+'Firestorm_(character)'],
    'invincible:Red Rush':[2,'Speedster who perceives the world as frozen, yet was caught by Omni-Man',W+'Invincible_(comics)'],
    'invincible:Kid Omni-Man':[2,'Half-Viltrumite child with Viltrumite flight',W+'Invincible_(comics)'],
    'anime:Koro-sensei':[2,'Flies at Mach 20',W+'Koro-sensei'],
    'games:Sun Wukong':[2,'Cloud Somersault: 108,000 li in a single leap (Journey to the West)',W+'Sun_Wukong'],
    'anime:Hit':[2,'Time-skip assassin whose blows land in stopped time',W+'List_of_Dragon_Ball_characters'],
    'invincible:Atom Eve':[2,'Flies beside Invincible at his speeds and fights him evenly in the show',W+'Atom_Eve'],
    "theboys:Homelander":[2,"Flies at about 1,200 mph, faster than sound","https://www.cbr.com/the-boys-best-powers-ranked/"],
    "theboys:A-Train":[2,"Runs faster than 1,000 mph, faster than sound","https://the-boys.fandom.com/wiki/A-Train"],
    "theboys:Ryan Butcher":[2,"Flew from Russia to the United States in moments","https://www.looper.com/2149335/the-boys-season-5-ryan-butcher-power-explained/"],
    'mcu:Iron Man':[2,'His armours fly faster than sound and fight in the air at those speeds',W+'Iron_Man'],
    'actionmovies:Neo':[2,'Dodges bullets and moves faster than Agents inside the Matrix',W+'Neo_(The_Matrix)']
  });
  function speedClassOf(c){
    if(!c)return 0;
    const pool=String(c.pool),base=String(c.variantBase||c.n);
    const row=(c.variantBase&&SPEED_CLASSES[pool+':'+base+'|'+c.n])||SPEED_CLASSES[pool+':'+base];
    return row?row[0]:0;
  }
  function speedFeatOf(c){
    if(!c)return null;
    const pool=String(c.pool),base=String(c.variantBase||c.n);
    const row=(c.variantBase&&SPEED_CLASSES[pool+':'+base+'|'+c.n])||SPEED_CLASSES[pool+':'+base];
    return row?{speedClass:row[0],feat:row[1],source:row[2]}:null;
  }
  const api={SPEED_CLASSES,speedClassOf,speedFeatOf};
  if(root)root.DA_SPEED_CLASSES=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:typeof globalThis!=='undefined'?globalThis:null);
