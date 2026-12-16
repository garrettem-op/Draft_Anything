'use strict';
/* Campaign tag dispositions: Thanos's Black Order (2026-12-16, GMAN's request).
   Facts come from research/option-c/batches/claude-mcu-20261216-black-order.json. */
const { d, S } = require('./_helpers.cjs');

module.exports = { records: {
  "mcu:Ebony Maw": {
    identity: "mcu:Ebony Maw",
    continuity: "Ebony Maw of the Black Order: the MCU films Avengers: Infinity War (2018) and Avengers: Endgame (2019), plus his Marvel Comics Earth-616 depiction from Infinity (2013) on, all counted equally under the 2026-11-20 scope ruling",
    sources: {
      b0: S("https://en.wikipedia.org/wiki/Ebony_Maw", "Ebony Maw: 'not a fighter, but a dangerous thinker' with powers of persuasion and mind control; controlled Doctor Strange into summoning Shuma-Gorath; MCU telekinesis; killed by Tony Stark and Peter Parker in Infinity War."),
      b1: S("https://www.marvel.com/characters/ebony-maw/on-screen", "Marvel.com: telekinesis that reshapes objects, levitation and flight, bound Thor with scrap-metal restraints, helped destroy Xandar, torturer and interrogator."),
      b2: S("https://marvel.fandom.com/wiki/Ebony_Maw_(Earth-616)", "Marvel Database: persuasion, psychic link, telekinesis, fire manipulation, teleportation across interstellar distances, super-genius, New Avengers vol. 3 #8 and Thanos vol. 3 #1-6."),
      b3: S("https://marvelcinematicuniverse.fandom.com/wiki/Ebony_Maw", "MCU Wiki: telekinesis pinned Doctor Strange, levitation, needle torture of Strange aboard the Q-Ship, Iron Man blasted the hull and Maw froze in space."),
      b4: S("https://www.marvel.com/teams-and-groups/black-order/in-comics", "Marvel.com Black Order: Maw forcefully persuaded Doctor Strange, teleports the team between locations and is its master strategist."),
    },
    tags: {
      "flight": d("yes", "His telekinesis lets him levitate and in effect fly; he hovers through the Greenwich Village fight in Avengers: Infinity War (Marvel.com: Ebony Maw).", ["b1"]),
      "magic": d("no", "His powers are telekinesis and persuasion, not sorcery; he forced Doctor Strange to cast the summoning rather than casting it himself.", ["b0"]),
      "psychic": d("yes", "His persuasion takes hold of a person's thoughts; he controlled Doctor Strange into summoning Shuma-Gorath (New Avengers vol. 3 #8; Wikipedia: Ebony Maw).", ["b0", "b2"]),
      "aquatic": d("no", "He is a land and starship schemer; nothing in the films or comics has him breathe or fight under water.", ["b0"]),
      "fire": d("yes", "The Marvel Database lists fire manipulation among his comics powers, throwing fireballs.", ["b2"]),
      "ice": d("no", "His attacks are telekinesis, persuasion and, in the comics, fire; none of them freezes a foe.", ["b2"]),
      "electric": d("no", "He moves matter and minds; he projects no electricity or lightning.", ["b2"]),
      "tech": d("no", "He fights with his mind, not gadgets; flying the Q-Ship is piloting, not a tech power.", ["b3"]),
      "stealth": d("no", "He announces himself with speeches; Marvel.com calls him the Children's most vocal member, and he never strikes unseen.", ["b1"]),
      "teleport": d("yes", "In the comics he teleports the Black Order between locations, across interstellar distances (Marvel.com Black Order; Marvel Database).", ["b4", "b2"]),
      "healing": d("no", "He has no healing factor; Iron Man's hull breach killed him outright in Infinity War.", ["b3"]),
      "giants": d("no", "He is a slight, man-sized alien, far below the eight-foot giants line.", ["b0"]),
      "women": d("no", "Ebony Maw is male, referred to as he throughout Infinity War, Endgame and the Infinity comics.", ["b0"]),
      "red": d("no", "He is a pale gray alien in black robes; red plays no part in his look.", ["b1"]),
      "kids": d("no", "He is a grown herald who served Thanos long before Earth, an adult in every film and comic.", ["b0"]),
      "mortal": d("no", "Telekinesis, levitation and mind control put him far beyond an ordinary human.", ["b1"]),
    }
  },
  "mcu:Proxima Midnight": {
    identity: "mcu:Proxima Midnight",
    continuity: "Proxima Midnight of the Black Order: the MCU films Avengers: Infinity War (2018) and Avengers: Endgame (2019), plus her Marvel Comics Earth-616 depiction from New Avengers vol. 3 #8 (2013) on, counted equally",
    sources: {
      b0: S("https://en.wikipedia.org/wiki/Proxima_Midnight", "Proxima Midnight: superhuman strength, speed, endurance and durability; spear forged from a star with homing properties and fatal toxins; married to Corvus Glaive; killed by Hela; MCU death by Scarlet Witch."),
      b1: S("https://www.marvel.com/characters/proxima-midnight/on-screen", "Marvel.com: fights with combat training and a three-pronged spear that impales at close or long range, fires energy blasts and returns to her hand even from Steve Rogers's grip."),
      b2: S("https://marvelcinematicuniverse.fandom.com/wiki/Proxima_Midnight", "MCU Wiki: superhuman strength, durability, speed and agility, master combatant; Edinburgh fight with Scarlet Witch and Vision; gaining the upper hand on Black Widow and Okoye in Wakanda; thrown into a thresher by Scarlet Witch."),
      b3: S("https://www.marvel.com/teams-and-groups/black-order/in-comics", "Marvel.com Black Order: Proxima forced Namor to choose between the Reality Stone and Atlantis; with Corvus annihilated the X-Men at the Jean Grey School; killed by Hela."),
    },
    tags: {
      "flight": d("no", "She runs, leaps and throws her spear; she is beamed to her ship by its systems, but never flies under her own power.", ["b2"]),
      "magic": d("no", "Her spear is a forged weapon and her strength is physical; she casts no spells.", ["b0"]),
      "psychic": d("no", "She reads no minds and controls none; she wins by combat training and her spear.", ["b1"]),
      "aquatic": d("no", "She threatened Atlantis from outside but never fights or breathes under water.", ["b3"]),
      "fire": d("no", "Her spear fires energy bursts, not flame, and its star form entangles foes in energy rather than burning them.", ["b0", "b1"]),
      "ice": d("no", "Nothing in her kit freezes or chills; her spear works by impact, energy and toxins.", ["b0"]),
      "electric": d("no", "The spear's bursts are energy blasts, never shown as lightning or electricity.", ["b1"]),
      "tech": d("no", "She fights with a single forged spear, not gadgets or machines.", ["b1"]),
      "stealth": d("no", "She attacks openly at the head of Thanos's forces in Edinburgh and Wakanda.", ["b2"]),
      "teleport": d("no", "Her ship's beam carried her away from Edinburgh; she has no teleport power of her own.", ["b2"]),
      "healing": d("no", "She has superhuman durability but no healing factor; she died to Hela and to the thresher.", ["b0"]),
      "giants": d("no", "She is about the height of a tall woman, far below the eight-foot giants line.", ["b2"]),
      "women": d("yes", "Proxima Midnight is a woman, Thanos's adopted daughter and Corvus Glaive's wife (Wikipedia: Proxima Midnight).", ["b0"]),
      "red": d("no", "She wears dark armor over gray-blue skin; red plays no part in her look.", ["b1"]),
      "kids": d("no", "She is a grown warrior married to Corvus Glaive, an adult in every film and comic depiction.", ["b0"]),
      "mortal": d("no", "The comics give her superhuman strength, speed, endurance and durability (Wikipedia: Proxima Midnight).", ["b0"]),
    }
  },
  "mcu:Corvus Glaive": {
    identity: "mcu:Corvus Glaive",
    continuity: "Corvus Glaive of the Black Order: the MCU films Avengers: Infinity War (2018) and Avengers: Endgame (2019), plus his Marvel Comics Earth-616 depiction from Infinity Free Comic Book Day (2013) on, counted equally",
    sources: {
      b0: S("https://en.wikipedia.org/wiki/Corvus_Glaive", "Corvus Glaive: superhuman strength, speed, stamina, durability, endurance and senses, expert hand-to-hand combatant, immortality via his glaive; revived in New Avengers vol. 3 #15 after Hyperion obliterated him (Infinity #6); married to Proxima Midnight; MCU role."),
      b1: S("https://www.marvel.com/characters/corvus-glaive/on-screen", "Marvel.com: sneaks up behind foes; holds his own against Vision, Scarlet Witch and Captain America; glaive pierces vibranium and absorbs energy; stabbed Vision twice; hid near Shuri's lab before ambushing; killed by Vision with his own weapon."),
      b2: S("https://www.marvel.com/teams-and-groups/black-order/in-comics", "Marvel.com Black Order: with Proxima annihilated the X-Men at the Jean Grey School; killed by Hyperion and regenerated."),
    },
    tags: {
      "flight": d("no", "He runs and leaps; Marvel.com says he keeps up with fast-flying heroes, but he never flies himself.", ["b1"]),
      "magic": d("no", "His glaive is a weapon of power, but he casts no spells and studies no sorcery.", ["b0"]),
      "psychic": d("no", "He reads and controls no minds; his edge is superhuman senses, speed and glaive skill.", ["b0"]),
      "aquatic": d("no", "He fights on land and aboard ships; nothing has him breathe or fight under water.", ["b0"]),
      "fire": d("no", "His attacks are cuts and thrusts of the glaive; he throws no flame.", ["b1"]),
      "ice": d("no", "His glaive cuts and blocks energy; nothing in his kit freezes or chills a foe.", ["b1"]),
      "electric": d("no", "His glaive absorbs energy attacks but projects no electricity.", ["b1"]),
      "tech": d("no", "He fights with a single glaive and his own body, never with gadgets, armor tech or machines.", ["b1"]),
      "stealth": d("yes", "He hid near Shuri's lab in Wakanda, took down the guards unseen and ambushed Vision from behind, as he prefers (Marvel.com: Corvus Glaive).", ["b1"]),
      "teleport": d("no", "His ship's beam carried him from Edinburgh; he has no teleport power of his own.", ["b1"]),
      "healing": d("yes", "His glaive grants him immortality: it revived him after Hyperion obliterated him (New Avengers vol. 3 #15; Wikipedia: Corvus Glaive).", ["b0"]),
      "giants": d("no", "He is a lean, man-sized alien, far below the eight-foot giants line.", ["b0"]),
      "women": d("no", "Corvus Glaive is male, Proxima Midnight's husband in both the comics and the films.", ["b0"]),
      "red": d("no", "He is a gray-skinned alien in black and dark armor; red plays no part in his look.", ["b1"]),
      "kids": d("no", "He is a grown general and husband who leads the Black Order, an adult in every depiction.", ["b0"]),
      "mortal": d("no", "He has superhuman strength, speed, stamina and durability, and his glaive makes him immortal (Wikipedia: Corvus Glaive).", ["b0"]),
    }
  },
  "mcu:Cull Obsidian": {
    identity: "mcu:Cull Obsidian",
    continuity: "Cull Obsidian of the Black Order: the MCU films Avengers: Infinity War (2018) and Avengers: Endgame (2019), plus his Marvel Comics Earth-616 depiction as Black Dwarf from Infinity (2013) on, counted equally (the MCU renamed him)",
    sources: {
      b0: S("https://www.marvel.com/characters/cull-obsidian/on-screen", "Marvel.com: extraordinary strength and durability against Iron Man, Black Panther and the Hulkbuster; chain war hammer; lost his left hand to Wong's portal; robotic hand; killed by Banner launching him into the Wakanda dome."),
      b1: S("https://marvelcinematicuniverse.fandom.com/wiki/Cull_Obsidian", "MCU Wiki: strength matching the Hulk's, ripped off the Hulkbuster's arm, chain hammer as shield, snare and blades, bladed prosthetic; fights in New York and Wakanda."),
      b2: S("https://www.marvel.com/characters/black-dwarf/in-comics", "Marvel.com Black Dwarf: superhuman strength and durability, unbreakable skin, near-unlimited endurance; lost to Black Panther in Wakanda; killed by Ronan the Accuser; revived by the Challenger."),
      b3: S("https://comicvine.gamespot.com/black-dwarf/4005-90284", "Comic Vine: Black Dwarf is 6 ft 6 in and 2,645 lb with super-dense, unbreakable skin."),
    },
    tags: {
      "flight": d("no", "He runs and swings his hammer; nothing lifts him off the ground.", ["b1"]),
      "magic": d("no", "He wins with raw strength, a dense body and a chain hammer; he casts no spells and uses no sorcery.", ["b2"]),
      "psychic": d("no", "He reads and controls no minds; he is the Black Order's blunt instrument of strength.", ["b2"]),
      "aquatic": d("no", "He guarded the Atlantean colony of the Peak, but never fights or breathes under water himself.", ["b2"]),
      "fire": d("no", "His attacks are hammer blows and blades; he throws no flame.", ["b1"]),
      "ice": d("no", "His hammer, blades and fists strike by force; nothing in his kit freezes or chills.", ["b1"]),
      "electric": d("no", "His hammer can deflect energy but he projects no electricity.", ["b1"]),
      "tech": d("no", "The bladed prosthetic replaces his lost hand as a weapon; it is a replacement limb, not a gadget arsenal, and he fights by strength.", ["b1"]),
      "stealth": d("no", "A hulking brute who charges openly into New York and Wakanda.", ["b0"]),
      "teleport": d("no", "Wong's portal moved him against his will; he has no teleport power of his own.", ["b0"]),
      "healing": d("no", "His defense is dense skin, not regeneration; he lost his hand for good to the portal.", ["b0"]),
      "giants": d("no", "Comic Vine gives Black Dwarf as 6 ft 6 in and 2,645 lb: huge and heavy, but under the eight-foot giants line, and he never grows.", ["b3"]),
      "women": d("no", "Cull Obsidian is male, as Black Dwarf in the comics and as Cull in Infinity War.", ["b2"]),
      "red": d("no", "He is a gray, stone-skinned alien in dark armor; red plays no part in his look.", ["b0"]),
      "kids": d("no", "He is a grown warrior who led Thanos's army into Wakanda, an adult in every depiction.", ["b0"]),
      "mortal": d("no", "His strength matches the Hulk's and his skin is unbreakable, far beyond human (MCU Wiki; Marvel.com: Black Dwarf).", ["b1", "b2"]),
    }
  },
} };
