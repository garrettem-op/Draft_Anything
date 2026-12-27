/* Battle Viewer: how each character attacks.
 *
 * Presentation only: a look never changes what an attack does. effects.js guesses a look from a move's
 * name and type; a line here replaces the guess for one character or form, after somebody has checked it.
 *
 *   identity | ordinary attack | Move name = look | Move name => Shown name = look @ source
 *
 * identity         pool:Name, or pool:Base|Form. A form without a line attacks like its base, but its own
 *                  moves are still guessed from their names.
 * ordinary attack  how "Standard attack" is thrown. Hand to hand: hand (punches and kicks), fists (no
 *                  kicks), brute (heavy blows, no acrobatics), beast (claws and jaws), blade, swoop, stomp.
 *                  Anything else is a style from effects.js, so somebody who never fights hand to hand
 *                  (Doctor Strange) throws that from range instead, also when defending in a close-up.
 * look             a style from effects.js, then in any order: #colour, pose:name (CASTS in moves.js),
 *                  fin:name (the blow that ends a close-up, MOVES in moves.js), sky (comes from above).
 * =>               the engine's name for the move is a generic label; players see the shown name instead.
 *                  Only with a source that uses that name or describes that feat.
 */
(function (root) {
  'use strict';
  const LINES = `
// Marvel (every identity, 2026-12-27)
mcu:Iron Man | beam | Repulsor blast = beam | Missile barrage = missile
mcu:Iron Man|Bleeding Edge Iron Man | beam | Energy hammer generation = smash #7df9ff fin:slam
mcu:Iron Man|Model Prime Iron Man | beam | Morphing energy blades = blade #7df9ff
mcu:Iron Man|Superior Iron Man | beam #e8f4ff | Endo-Sym armor = blade #dfe7f2
mcu:Iron Man|Godbuster Iron Man | beam #ffd25a | Celestial-tier energy projection = beam #ffd25a pose:both
mcu:Iron Man|Nanotech Mark L | beam | Repulsor rays = beam
mcu:Captain America | throw
mcu:Captain America|Worthy Captain America | throw | Lightning summon = lightning sky
mcu:Captain America|Hydra Supreme (Steve Rogers) | throw
mcu:Thor | blade | God of Thunder lightning strike = lightning sky
mcu:Thor|Rune King Thor | blade | Unweave the Ragnarok Cycle = rune #9fe8ff
mcu:Thor|King Thor | blade | All-Father Thunder = lightning sky
mcu:Thor|Herald of Thunder Thor | blade | Power Cosmic Storm = lightning #b9c8ff sky
mcu:Thor|Necrosword Thor | blade | All-Black Tempest = blade #a678ff
mcu:Hulk | brute | Destructive ground smashes = quake | Brute-force tackling = smash
mcu:Hulk|World Breaker Hulk | brute | World Breaker Shockwave = quake #8dff6a
mcu:Hulk|Immortal Hulk | brute | Green Door Return = smash #6dff5a
mcu:Hulk|Maestro Hulk | brute | Maestro Dominion = smash #8dff6a | Gamma shockwaves = sonic #8dff6a pose:both
mcu:Hulk|Green Scar Hulk | brute | Calculated shockwave stomps = stomp
mcu:Hulk|Titan Hulk | brute | Titan Rampage = smash #8dff6a | Sonic thunderclaps = sonic pose:both
mcu:Bruce Banner | fists
mcu:Smart Hulk | brute | Hulk-level physical strikes = smash
mcu:Black Widow | hand
mcu:Hawkeye | arrow
mcu:Hawkeye|Damnation Ghost Rider | arrow #ff8a2a | Hellfire arrows = arrow #ff8a2a
mcu:Hawkeye|Goliath (Clint Barton) | brute | Giant-sized haymaker = smash fin:hook
mcu:Kate Bishop | arrow
mcu:Spider-Man | web
mcu:Spider-Man|Symbiote Spider-Man | web #c9c9d6 | Living Suit Strike = whip #8d7bb8
mcu:Spider-Man|Cosmic Spider-Man (Captain Universe) | web | Enigma Force Burst = beam #9fd0ff pose:both
mcu:Spider-Man|Iron Spider | web
mcu:Doctor Strange | rune | Mystic arts => Seven Suns of Cinnibus = rune #ff9a2e @ https://comicbook.com/marvel/news/avengers-infinity-war-doctor-strange-spells-used | Mirror Dimension trapping = reality #ffc36b pose:swirl
mcu:Doctor Strange|Black Priest Doctor Strange | rune #b79bff | Black Priest Word = sonic #b79bff
mcu:Doctor Strange|Strange Supreme | rune #c58bff | Mystic Absorption = drain #c58bff
mcu:Doctor Strange|God of Magic Strange | rune #ffe08a | Mystic Ascendancy = rune #ffe08a sky | Mystical entity binding = grip #ffb347
mcu:Doctor Strange|Defender Strange | rune | Magical blade creation = arrow #ffb347 pose:swirl
mcu:Doctor Strange|Damnation Ghost Rider | fire | Damned sorcery and hellfire = fire #ff5a2a pose:swirl
mcu:Black Panther | hand | Kinetic energy discharge = beam #b06cff pose:both | Vibranium claw strikes = claw
mcu:Black Panther|King of the Dead Black Panther | hand | Ancestral Command = swarm #9fb4ff
mcu:Black Panther|Black Panther with Infinity Gauntlet | cosmic | Wakandan Infinity Gambit = cosmic #ffd25a
mcu:Black Panther|Intergalactic Emperor T'Challa | hand | Vibranium energy blades = blade #b06cff
mcu:Black Panther|Damnation Ghost Rider | hand | Hellfire vibranium claws = claw #ff8a2a
mcu:Captain Marvel | beam #ffd25a | Photon blasts = beam #ffd25a | High-speed cosmic ramming = blitz #ffd25a
mcu:Captain Marvel|Binary (Carol Danvers) | beam #ffb35a | Binary Energy Storm = fire #ffd25a pose:both
mcu:Captain Marvel|Damnation Ghost Rider | beam #ff8a2a | Hellfire photon blast = beam #ff8a2a
mcu:Scarlet Witch | grip #ff4d5a | Chaos hex = orb #ff4d5a pose:both
mcu:Scarlet Witch|House of M Scarlet Witch | grip #ff4d5a | No More Mutants = reality #ff4d5a
mcu:Scarlet Witch|Darkhold Scarlet Witch | grip #ff3048 | Darkhold Hex = shadow #ff3048
mcu:Scarlet Witch|Scarlet Witch of Wundagore | grip #ff4d5a | Wundagore Chaos Hex = orb #ff4d5a pose:both
mcu:Vision | eyebeam #ffd95a | Mind Stone energy projection = eyebeam #ffd95a | Density-shifting phasing strike = smash #ffd95a
mcu:Ant-Man | hand
mcu:The Wasp | lightning | Bio-electric stinger blasts = lightning pose:palm | Shrinking surprise strikes = blitz #ffd25a
mcu:Janet van Dyne | lightning | Bio-electric wasp stings = lightning pose:palm
mcu:Hank Pym | swarm #c08a5a | Controls ants = swarm #c08a5a
mcu:Falcon | swoop
mcu:Falcon|Captain America (Sam Wilson) | throw
mcu:Falcon|Damnation Ghost Rider | swoop | Hellfire wing dive = swoop #ff8a2a
mcu:Winter Soldier | gun
mcu:Winter Soldier|White Wolf (Bucky Barnes) | gun
mcu:Winter Soldier|Captain America (Bucky Barnes) | throw
mcu:War Machine | gun | Repulsor blasts = beam | Wrist-mounted missile and rocket volleys = missile
mcu:War Machine|Iron Patriot (Rhodey) | gun | Repulsor blasts = beam
mcu:Pepper Potts | beam | Repulsor blasts = beam
mcu:Howard Stark | fists
mcu:Happy Hogan | fists
mcu:Star-Lord | gun
mcu:Gamora | blade
mcu:Drax | brute
mcu:Rocket | gun | Hadron Enforcer = missile #b06cff
mcu:Groot | vines
mcu:Mantis | mind | Empathic projection = mind | Sleep induction touch = mind #9fd0ff
mcu:Nebula | blade | Electric control => Electroshock batons = blade #7fc4ff @ https://marvelcinematicuniverse.fandom.com/wiki/Electroshock_Batons
mcu:Yondu | arrow #ff4a3a pose:gaze
mcu:Cosmo the Spacedog | grip | Telekinetic lifting and throwing = grip | Force field trapping = orb #c58bff pose:grip
mcu:Adam Warlock | beam #ffcf4a | Cosmic energy projection => Golden energy blasts = beam #ffcf4a @ https://marvelcinematicuniverse.fandom.com/wiki/Adam_Warlock | High-speed aerial tackling = blitz #ffcf4a
mcu:Adam Warlock|Magus (Corrupted Warlock) | beam #c58bff | Magus Dominion = drain #c58bff
mcu:Taserface | gun
mcu:Taserface|Overkill | missile | Multi-mode arm cannon = missile
mcu:Okoye | blade
mcu:Ayo | blade
mcu:Shuri | beam #6fa8ff | Vibranium energy-blast gauntlets = beam #6fa8ff
mcu:M'Baku | brute
mcu:Nakia | hand
mcu:Killmonger | hand
mcu:Namor | blade | Vibranium spear strikes = blade | Aerial dive attacks using winged ankles = swoop
mcu:Namor|Phoenix Five Namor | blade | Phoenix Tide = water #ff9a3c
mcu:Attuma | blade
mcu:Ironheart | beam | Wrist-mounted energy blasters = beam pose:aim
mcu:Valkyrie | blade
mcu:Loki | spell #5dff7a | Energy blasts via scepter or magical… => Scepter energy blasts = beam #6fc4ff pose:aim @ https://marvel-movies.fandom.com/wiki/Chitauri_Scepter
mcu:Loki|God of Stories Loki | spell #5dff7a | Narrative Rewrite = reality #5dff7a
mcu:Loki|God of Stories Loki (TVA) | spell #5dff7a | Branches Held Together = vines #5dff7a pose:grip
mcu:Odin | blade | Odinforce discharge = beam #ffd25a pose:aim
mcu:Odin|Young Odin (Prehistoric Avengers) | blade | Primordial Odinforce = beam #ffd25a pose:both
mcu:Odin|Odin in Destroyer Armor | beam #ff8a2a | Destroyer energy discharge = eyebeam #ff8a2a
mcu:Hela | arrow #5dff9a pose:toss | Necro-sword projectile barrage = arrow #5dff9a pose:toss
mcu:Heimdall | blade
mcu:Sif | blade
mcu:Korg | brute
mcu:Hercules | brute
mcu:Zeus | lightning | Thunderbolt divine lightning projection = lightning pose:toss | Magical energy binding bonds = grip #ffd95a
mcu:Gorr the God Butcher | blade | Necrosword slashes = blade #a678ff | Shadow realm dimensional trapping = shadow
mcu:Thanos | brute | Brute physical pummeling => Bare-handed Hulk beatdown = smash @ https://en.wikipedia.org/wiki/Thanos_(Marvel_Cinematic_Universe)
mcu:Thanos|Infinity Gauntlet Thanos | brute | Infinity Stone Command = cosmic #ffd25a
mcu:Thanos|King Thanos | brute | End-of-Time Onslaught = smash #b79bff
mcu:Thanos|Heart of the Universe Thanos | cosmic | Heart of the Universe = cosmic #ffe9a8
mcu:Ultron | beam #ff4d4d | Plasma energy blasts = beam #ff4d4d
mcu:Ultron|Infinity Ultron | beam #ff4d4d | Infinity Stone Barrage = cosmic #ffd25a
mcu:Ultron|Phalanx Ultron | beam #ffd25a | Assimilating beings into the Phalanx… = vines #ffd25a pose:grip
mcu:Ultron|Ultron Pym | beam #ff4d4d
mcu:Red Skull | gun #6fc4ff | Tesseract-powered pistol blasts = gun #6fc4ff
mcu:Red Skull|Red Onslaught | mind #ff3d4d | World-wide wave of hatred = mind #ff3d4d
mcu:Vulture | swoop
mcu:Mysterio | mind #7dffb0 | Holographic illusion casting = mind #7dffb0 pose:swirl
mcu:Green Goblin | missile
mcu:Doc Ock | whip #aab4c0
mcu:Electro | lightning | High-voltage lightning bolts = lightning pose:both
mcu:Sandman | quake | Sandstorm dispersal = wind #d9b978
mcu:Kang the Conqueror | beam | Plasma energy blasts = beam
mcu:Ego | whip #9fd0ff | Energy tentacles and blasts = whip #9fd0ff
mcu:Ronan the Accuser | blade | Universal Weapon concussive blasts = beam #b06cff pose:pound
mcu:Abomination | brute | Gamma-powered onslaught => Elbow spike stab = blade #ffe9a8 @ https://marvelcinematicuniverse.fandom.com/wiki/Abomination?so=search
mcu:Whiplash | whip #7fd0ff | High-voltage plasma whips = whip #7fd0ff
mcu:Obadiah Stane | brute
mcu:The Collector | fists
mcu:Grandmaster | beam #ffb35a | Melting compliance disc application = drain #ffb35a pose:aim
mcu:Kaecilius | blade #cfd8e6 | Magical blade creation = blade #cfd8e6
mcu:Wong | rune | Eldritch magic whip and blade generation = whip #ffb347 | Sling Ring portal redirection = portal
mcu:The Ancient One | rune | Eldritch whips and shields = whip #ffb347
mcu:Mordo | rune #7dff9a | Draining another sorcerer's magic = drain #7dff9a
mcu:Shang-Chi | hand | Ring-powered energy blast = beam #ffc14a pose:both
mcu:Xu Wenwu | throw #6fa8ff | Ten Rings energy shockwaves = beam #6fa8ff pose:both
mcu:Katy | arrow
mcu:Ms. Marvel | construct #ffc14a | Hard-light giant fists = construct #ffc14a
mcu:She-Hulk | brute | Gamma-powered strikes and shockwaves = smash #8dff6a
mcu:Moon Knight | throw #f4f6ff
mcu:Moon Knight|Mr. Knight | hand
mcu:Moon Knight|Jake Lockley (Moon Knight) | fists
mcu:Yelena Belova | hand
mcu:Red Guardian | throw
mcu:Taskmaster | throw
mcu:John Walker | throw
mcu:Zemo | blade
mcu:Sharon Carter | gun
mcu:Agatha Harkness | spell #b06cff | Dark magic bolts = shadow #b06cff pose:palm
mcu:Nick Fury | gun
mcu:Maria Hill | gun
mcu:Phil Coulson | gun
mcu:Phil Coulson|Ghost Rider (Phil Coulson) | whip #ff8a2a | Hellfire incineration = fire #ff8a2a
mcu:Peggy Carter | gun
mcu:Jimmy Woo | gun
mcu:Darcy Lewis | lightning pose:aim
mcu:Ghost | hand
mcu:Ned Leeds | fists
mcu:Ned Leeds|Hobgoblin (Ned Leeds) | missile | Jack-o'-lantern bomb run = missile #ff9a3c pose:toss
mcu:MJ | fists
mcu:Aunt May | fists
mcu:Ikaris | eyebeam #ffd25a | Cosmic eye beams = eyebeam #ffd25a | Supersonic aerial tackles = blitz #ffd25a
mcu:Thena | blade #ffd25a | Cosmic energy blade creation = blade #ffd25a | Spear and shield combat mastery = blade #ffd25a
mcu:Makkari | blitz #ffd25a | Sonic boom shockwaves = sonic pose:both
mcu:Gilgamesh | brute | Cosmic energy-infused punch = smash #ffd25a fin:hook | Ground slam shockwave = quake #ffd25a
mcu:Ajak | cosmic #ffd25a | Cosmic energy projection = beam #ffd25a pose:both | Eternal healing = beam #7dffb0
mcu:Kingo | gun #ffd25a | Cosmic energy finger-blasts = gun #ffd25a
mcu:Druig | mind #ffd25a | Mass mind control = mind #ffd25a
mcu:Phastos | construct #ffd25a | Cosmic energy construct generation = construct #ffd25a
mcu:Sersi | reality #7dffb0 pose:palm | Atomic matter transmutation = reality #7dffb0 pose:palm
mcu:Sprite | mind #ffd25a | Complex holographic illusions = mind #ffd25a pose:swirl
mcu:Monica Rambeau | beam #9fd0ff | Energy absorption and redirection = beam #9fd0ff pose:both
mcu:America Chavez | hand
mcu:Echo | hand
mcu:Echo|Phoenix (Maya Lopez) | fire | Cosmic Phoenix fire = fire #ff8a2a pose:both
mcu:Kingpin | brute
mcu:Daredevil | hand
mcu:Jessica Jones | fists
mcu:Luke Cage | brute | Superhuman punch = smash fin:hook
mcu:Iron Fist | hand | Iron Fist punch = smash #ffd25a fin:cross | Healing touch = beam #ffd25a
mcu:The Punisher | gun
mcu:The Punisher|Cosmic Ghost Rider | gun #ff8a2a | Cosmic Penance and Power Cosmic hellfire = fire #6fa8ff
mcu:The Punisher|Fist of the Beast | blade | Flames of the Beast = fire #ff4d3a
mcu:The Punisher|War Machine Armor (Frank Castle) | gun | War Machine arsenal = missile
mcu:Deadpool | blade
mcu:Deadpool|Zenpool | hand
mcu:Wolverine | beast | Adamantium claw slashing and stabbing = claw
mcu:Wolverine|Old Man Logan | beast | Adamantium claw slashing = claw
mcu:Wolverine|Hellverine (Logan) | beast | Hellfire Claws = claw #ff8a2a
mcu:Wolverine|Phoenix Wolverine | beast | Phoenix Claws = claw #ff9a3c
mcu:Wolverine|Weapon X Wolverine | beast | Adamantium claw strikes = claw
mcu:Professor X | mind | Telepathic mind insertion = mind | Psychic paralysis = mind #9fd0ff
mcu:Cassandra Nova | mind | Mind control and persuasion = mind
mcu:Elektra | blade
mcu:Miek | blade
mcu:Sentry | brute | Overwhelming superhuman strength => Power of one million exploding suns = smash #ffd95a @ https://en.wikipedia.org/wiki/Sentry_(Robert_Reynolds)
mcu:Sentry|The Void (Sentry) | shadow | The Void Unleashed = shadow | Memory-based pocket dimension trapping = reality #8d7bb8
mcu:Sentry|Death Seed Sentry | brute | Death Seed Revival = shadow | Void Manifestation Shockwaves = shadow #8d7bb8 pose:both
mcu:Valentina Allegra de Fontaine | fists
mcu:Bill Foster | brute
mcu:Jean Grey | grip #ff8fd8 | Psionic force => Bolts of pure psionic force = mind @ https://en.wikipedia.org/wiki/Jean_Grey | Psychic barriers = orb #ff8fd8 pose:palm
mcu:Jean Grey|White Phoenix of the Crown | fire #fff3b0 | White Hot Room Judgment = cosmic #ffffff
mcu:Jean Grey|Dark Phoenix | fire | Phoenix Unbound = fire #ff5a2a pose:call
mcu:Jean Grey|Phoenix Force Jean Grey | fire | Phoenix Rebirth = fire #ffb03c pose:call
mcu:Doctor Doom | beam #7dff9a | Genius scientist and sorcerer => Electrified gauntlet = lightning #7dff9a pose:palm @ https://www.bgr.com/2223949/doctor-doom-armor-abilities-avengers-doomsday-villain/ | Force-field projection = orb #7dff9a pose:palm
mcu:Doctor Doom|God Emperor Doom | beam #ffffff | Battleworld Decree = reality #ffffff
mcu:Doctor Doom|Sorcerer Supreme Doctor Doom | rune #7dff9a | Supreme Sorcery = rune #7dff9a
mcu:Doctor Doom|Infamous Iron Man (Victor von Doom) | beam | Infamous Armor Systems = beam pose:both
mcu:Doctor Doom|Doom 2099 | beam #7dff9a | Futuristic plasma blasters = gun #7dff9a
mcu:Doctor Doom|Beyonder-Powered Doom | beam #ffffff | Beyonder Power Siphon = drain #ffffff
mcu:Mister Fantastic | whip #5a9bff
mcu:Invisible Woman | orb #cfe8ff pose:palm | Invisible force field crush = grip #cfe8ff
mcu:Human Torch | fire | Supernova blast = fire #ffd25a pose:both
mcu:The Thing | brute | Heavy rock punches = smash #ffa65a fin:hook | Charging tackle = smash
mcu:The Thing|Angrir, Breaker of Souls | brute | Hammer of the Worthy = smash #ff8a2a fin:slam
mcu:H.E.R.B.I.E. | fists
mcu:Silver Surfer | beam #dfe7ff | Cosmic energy blasts => Power Cosmic energy beams = beam #dfe7ff pose:both @ https://www.sideshow.com/blog/silver-surfers-powers
mcu:Silver Surfer|Silver Surfer Black | beam #b9a6ff | Black Cosmic Alchemy = cosmic #b9a6ff
mcu:Galactus | cosmic #c58bff | Power Cosmic discharge = beam #c58bff pose:both
mcu:Mole Man | blade
mcu:Franklin Richards | reality | Reality reshape = reality
mcu:Stick | blade
mcu:The Watcher | beam #9fd0ff | Cosmic intervention => Armored energy blast = beam #9fd0ff pose:both @ https://comicbook.com/marvel/news/how-strong-is-uatu-marvel-what-if-episode-8-the-watcher-strength
mcu:Arishem the Judge | cosmic #ff5a4a | Celestial judgment = cosmic #ff5a4a sky
mcu:Tiamut the Dreaming Celestial | cosmic #ffd25a | Celestial Emergence = quake #ffd25a
mcu:Eson the Searcher | cosmic #b06cff | Infinity Stone annihilation = beam #b06cff pose:pound
mcu:Exitar the Exterminator | cosmic #ff8a2a | Planetary extermination = cosmic #ff8a2a sky
mcu:Nezarr the Calculator | cosmic #7dd0ff | Cosmic energy blast = beam #7dd0ff pose:both
mcu:Ziran the Tester | cosmic #ffb35a | Uni-Mind dispersal = mind #ffb35a pose:both
mcu:Jemiah the Analyzer | cosmic #7dffb0 | Celestial cosmic energy => Destroyer-melting blast = cosmic #7dffb0 @ https://en.wikipedia.org/wiki/Celestial_(comics)
mcu:Gammenon the Gatherer | cosmic #c8e06a | Life-seed conversion = drain #c8e06a
mcu:Hargen the Measurer | cosmic #6fa8ff | Celestial cosmic energy => Destroyer-melting blast = cosmic #6fa8ff @ https://en.wikipedia.org/wiki/Celestial_(comics)
mcu:Oneg the Prober | cosmic #ff8fd8 | Celestial cosmic energy => Destroyer-melting blast = cosmic #ff8fd8 @ https://en.wikipedia.org/wiki/Celestial_(comics)
mcu:Tefral the Surveyor | cosmic #ffd95a | Celestial cosmic energy => Destroyer-melting blast = cosmic #ffd95a @ https://en.wikipedia.org/wiki/Celestial_(comics)
mcu:Cyclops | eyebeam | Optic blast = eyebeam
mcu:Cyclops|Phoenix Five Cyclops | eyebeam #ff8a2a | Phoenix-boosted optic blast = eyebeam #ff8a2a
mcu:Storm | lightning sky | Lightning and storm = lightning sky
mcu:Rogue | brute | Absorbed Ms. Marvel strike = smash fin:hook
mcu:Beast | beast | Superhuman brawling => Circus-style acrobatics = smash fin:flykick @ https://www.writeups.org/beast-x-men-marvel-comics-early/
mcu:Beast|Cat-Beast | beast | Feline claws = claw
mcu:Nightcrawler | blade | Teleporting sword strike = blade #8d7bff
mcu:Gambit | throw #ff5ad0 | Charged card = throw #ff5ad0
mcu:Gambit|Horseman Death | throw #8d7bb8 | Death Charge = throw #8d7bb8
mcu:Kitty Pryde | hand | Phased strike = smash #bfe6ff fin:cross
mcu:Kitty Pryde|Black Vortex Kitty | hand | Cosmic phase strike = smash #b9a6ff fin:cross
mcu:Magneto | grip #b06cff | Magnetic assault = grip #b06cff | Force fields = orb #b06cff pose:palm
mcu:Mystique | hand | Shapeshifter ambush = smash fin:spinkick
mcu:Mystique|Radiation Mystique | hand | Talon strikes = claw
mcu:Sabretooth | beast | Claw slash = claw
mcu:Sabretooth|Weapon X Sabretooth | beast | Adamantium claws = claw
mcu:Apocalypse | brute | Molecular energy assault => Limbs turned to weapons = beam #5a9bff pose:aim @ https://en.wikipedia.org/wiki/En_Sabah_Nur
mcu:Juggernaut | brute | Unstoppable charge = smash
mcu:Juggernaut|Kuurth, Breaker of Stone | brute | Stone-breaking charge = smash #ff8a2a
mcu:Juggernaut|Captain Universe | brute | Uni-Power strike = smash #9fd0ff fin:hook
mcu:Juggernaut|Trion Juggernaut | brute | Boosted Crimson Gem charge = smash #ff4d5a
mcu:Mister Sinister | beam #ff4d6a | Clone and genetic assault => Army of Sinister clones = swarm #ff4d6a @ https://en.wikipedia.org/wiki/Mr._Sinister
mcu:Mister Sinister|Dreaming Celestial Sinister | beam #ffd25a | Celestial copy-making = swarm #ffd25a
mcu:Captain Carter | throw
mcu:Erik Selvig | fists
mcu:Bullseye | throw
mcu:Blade | blade | Daywalker katana = blade
mcu:Blade|Switchblade | blade | Darkhold power harvest = drain #ff3048
mcu:Blade|Varnae-Possessed Blade | beast | First Vampire’s ritual assault = drain #c02040
mcu:Blade|Blade Knight | blade | Khonshu’s crescent blade = blade #f4f6ff
mcu:Vulcan | beam #ffb35a | Omega energy reversal = drain #ffb35a
mcu:Vulcan|Kid Vulcan | beam #ffb35a | Trainee energy burst = beam #ffb35a
mcu:Surtur | blade | Twilight Sword conflagration = blade #ff8a2a
mcu:Surtur|Eternal Flame Surtur | blade | Ragnarok sword slam = blade #ff5a2a
mcu:Gladiator (Marvel) | brute | Strontian heat vision = eyebeam | Freezing breath = ice pose:roar
mcu:Gladiator (Marvel)|Captain Universe Gladiator | brute | Uni-Power intercept = blitz #9fd0ff
mcu:Wonder Man | brute | Ionic-powered haymaker = smash #c58bff fin:hook
mcu:Wonder Man|Pure Ionic Wonder Man | beam #c58bff | Ionic energy discharge = beam #c58bff pose:both
mcu:Wonder Man|Zombie Wonder Man | brute | Undead ionic rush = smash #c58bff
mcu:Knull | blade #a678ff | Living abyss and All-Black = blade #a678ff | Symbiote domination = vines #8d5bd0 pose:grip
mcu:Knull|King in All | blade #a678ff | Union of light and darkness = shadow #ffffff | Spear of Light = beam #fff3b0 pose:toss
mcu:Ghost Rider (Johnny Blaze) | whip #ff8a2a | Hellfire and the Penance Stare = eyebeam #ff8a2a
mcu:Ghost Rider (Johnny Blaze)|King of Hell | whip #ff5a2a | Damnation Stare = eyebeam #ff5a2a
mcu:Ghost Rider (Johnny Blaze)|Zombie Ghost Rider | whip #a8d05a | Hellfire and the zombie hunger = fire #a8d05a
mcu:Venom | brute | Symbiote tendril barrage = whip #8d8da3 | Webbed ambush = web #c9c9d6
mcu:Venom|King in Black | brute | Hive-king axe of light = blade #fff3b0 | Symbiote avatar swarm = swarm #8d8da3
mcu:Carnage | beast | Symbiote blade frenzy = blade #ff4d4d | Tendril snare = whip #ff4d4d
mcu:Red Hulk | brute | Overheating gamma blows = smash #ff6a3a | Heat wave = fire #ff6a3a pose:both
mcu:Mephisto | fire #ff3d3a | Hellfire and soul-binding magic = fire #ff3d3a | Infernal illusion = mind #ff3d3a
mcu:Colossus | brute | Organic steel haymaker = smash #dfe7f2 fin:hook | Steel bull rush = smash #dfe7f2
mcu:Miles Morales | web | Venom strike = lightning #ffe45c pose:palm | Camouflage ambush = web
mcu:Ebony Maw | grip #9fb4d0 | Telekinetic debris binding = grip #9fb4d0 | Scrap-metal shackles = grip #b0a090
mcu:Proxima Midnight | blade | Star-forged spear volley = beam #6fc4ff pose:aim | Recalled spear throw = throw #6fc4ff
mcu:Corvus Glaive | blade | Vibranium-piercing glaive = blade #ffcf4a | Ambush from behind = blade
mcu:Cull Obsidian | brute | Chain-hammer smash = whip #c9a36a | Hammer snare = grip #c9a36a
// Who does and does not cast spells, in the pools still to be reviewed one by one (2026-12-27). A line
// without the character's special leaves that special to the guess in effects.js.
toons:Mickey Mouse | fists
toons:Mickey Mouse|Sorcerer's Apprentice Mickey | spell | Enchanted Brooms = swarm #c08a5a
toons:Elsa | ice
toons:Genie | spell #6fc4ff
toons:Jafar | spell #ff4d4d
toons:Jafar|Genie Jafar | spell #ff4d4d
toons:Ursula | spell #ffd25a
toons:Hades | fire #6fc4ff
toons:Maleficent | spell #7dff5a
toons:Twilight Sparkle | spell #c58bff | Magic beam and teleport = beam #c58bff pose:gaze
toons:Katara | water
toons:Maui | blade | Magical fishhook strikes = blade
toons:Po | hand | Chi manipulation = wave #ffd25a
toons:Master Shifu | hand | Wuxi Finger Hold = smash #ffd25a
toons:The Mask | fists | Pocket arsenal = anvil
toons:Bugs Bunny | fists | Cartoon physics manipulation = anvil
toons:Courage the Cowardly Dog | fists | Cartoon physics retaliation = anvil
toons:Elastigirl | whip #ff6a4a | Elastic wrapping and binding = whip #ff6a4a
toons:Plankton | fists
toons:Violet | orb #b79bff pose:palm | Invisible force field expansion = orb #b79bff pose:palm
toons:White Diamond | beam #ffffff pose:gaze | Color-draining ray = beam #ffffff pose:gaze
muppets:Abby Cadabby | spell
muppets:The Amazing Mumford | spell
muppets:Cantus | notes | Spellcasting = notes
games:Zelda | beam #ffe9a8 | Sacred light sealing magic projection = beam #ffe9a8 pose:both
games:Zelda|Sheik (Princess Zelda) | hand | Playing magical warp songs on the lyre = notes
games:Ganondorf | blade | Triforce of Power shockwave = quake #b06cff
games:Kirby|Hypernova Kirby | fists | Hypernova Inhale = wind pose:roar
games:Sonic the Hedgehog|Excalibur Sonic | blade | Armored super form granted when… = blade #ffd25a
games:Sonic the Hedgehog|Super Sonic | blitz #ffd25a | Chaos Emerald Ascension = blitz #ffd25a
games:Shadow the Hedgehog | hand | Chaos Spear energy bolts = beam #ffd25a pose:toss
games:Shadow the Hedgehog|Super Shadow | blitz #ffd25a | Chaos Control Superform = blitz #ffd25a
games:Geralt of Rivia | blade | Aard = wind #9fd0ff pose:palm
games:Bayonetta | gun | Wicked Weaves = smash #b06cff
games:Bayonetta|Demon Masquerade Bayonetta | beast | Fuses with an Infernal Demon to gain… = claw #b06cff
games:Ezreal | beam #ffd25a | Mystic Shot energy bolts = beam #ffd25a pose:aim
games:Bowser|Dreamy Bowser | brute | Dream Power Reality Strike = smash #ff8fd8
games:M. Bison | hand | Psycho Crusher = blitz #b06cff
games:Yennefer | spell #c58bff
games:Aerith Gainsborough | spell #7dffb0
games:Shang Tsung | fire
games:Shang Tsung|Crowned Shang Tsung | fire
games:Mewtwo | mind
games:Mewtwo|Mega Mewtwo Y | mind
games:Mewtwo|Armored Mewtwo | mind
starwars:Yoda | saber #5dff7a | Force mastery = grip #9fd0ff
starwars:Luke Skywalker|Grand Master Luke Skywalker | saber #5dff7a | Grand Master Force Command = grip #9fd0ff
starwars:Ahsoka Tano|Ahsoka the White | saber #ffffff | Advanced Force barrier = orb #ffffff pose:palm
starwars:Rey | saber #6fd0ff | Force healing = beam #9fd0ff
starwars:Rey|Rey with Dyad Empowerment | saber #6fd0ff | Force Dyad Resonance = lightning #9fd0ff pose:both
starwars:The Daughter | grip #dfffe0 | Force manipulation = grip #dfffe0
starwars:Grogu | grip #9fd0ff | Force healing = beam #9fd0ff
starwars:Darth Plagueis | lightning #b79bff | Force wave = sonic #b79bff pose:both
starwars:Emperor Palpatine|Clone Emperor Palpatine | lightning #9fc4ff
starwars:Exar Kun | saber #6fd0ff | Sith sorcery = shadow #b06cff
starwars:Abeloth | mind
starwars:Cal Kestis | saber #6fd0ff | Time-dilation slow = grip #9fd0ff
dc:Wonder Woman|Witching Hour Wonder Woman | spell #c58bff
dc:Zatanna | spell
dc:Doctor Fate | spell #ffd25a
dc:John Constantine | spell #ffb347
dc:Raven | shadow
dc:Circe | spell #c58bff
dc:Trigon | fire #ff3d3a
dc:The Spectre | spell #7dff9a
dc:Shazam | brute
dc:Shazam|King Shazam | brute
dc:Black Adam | brute
dc:Green Lantern (Hal Jordan) | construct | Ring force field = orb #5dff7a pose:palm
dc:Green Lantern (John Stewart)|Ascended John Stewart | construct | Cosmic energy blasts = beam #5dff7a pose:both
dc:Booster Gold | beam #ffd25a | Force field projection = orb #ffd25a pose:palm
dc:Aquaman|Water-Hand Aquaman | blade | Magical dispelling = water
dc:Etrigan | flame | Mystical energy blasts = flame
dc:Starfire | beam #7dff5a | All-out starbolt energy release = beam #7dff5a pose:both
dc:Lex Luthor|Apex Lex | brute | Cosmic energy blasts = beam #7dff5a
dc:Batman|Red Death Batman | blitz #ff4d4d | Red Death Speed Blitz = blitz #ff4d4d
dc:Zoom (Hunter Zolomon) | blitz | Time-dilation punches = blitz
dc:Martian Manhunter | brute
dc:Beast Boy|Starro Beast Boy | beast
dc:Swamp Thing | vines
dc:Poison Ivy | vines
dc:Gorilla Grodd | brute
dc:Doctor Manhattan | reality #6fc4ff pose:palm
dc:Mister Mxyzptlk | reality
dc:Batman|The Darkest Knight | reality #ff4d4d
dc:Joker|Emperor Joker | reality
lotr:Gandalf | spell #ffffff
lotr:Gandalf|Gandalf the White | spell #ffffff
lotr:Saruman | spell #ffffff
lotr:Saruman|Saruman of Many Colours | spell
lotr:Radagast | spell #c8e06a | Nature-based cleansing spells and light… = swarm #c8a06a
lotr:Galadriel | beam #ffffff | Magical fortress demolition = quake #ffffff | Elven defensive wards and enchantments = orb #ffffff pose:palm
lotr:Elrond | blade | River-control spells = water pose:call | Healing arts = beam #dfffe0
lotr:Sauron|Sauron with the One Ring | brute | Dominion of the One = shadow #ff8a2a
lotr:Finrod Felagund | blade | Songs of Power = notes
lotr:Lúthien Tinúviel | notes | Tending Beren’s wound = beam #dfffe0
lotr:Melian | orb #b79bff pose:palm | Spellcasting = orb #b79bff pose:palm
lotr:Yavanna | vines | Spellcasting = vines
lotr:Vána | vines #ffb0d0 | Spellcasting = vines #ffb0d0
lotr:Námo (Mandos) | shadow | Spellcasting = shadow
lotr:Irmo (Lórien) | mind #9fb4ff | Spellcasting = mind #9fb4ff
lotr:Nienna | water | Spellcasting = water
lotr:Estë | beam #dfffe0 | Spellcasting = beam #dfffe0
lotr:Vairë | whip #dfe7ff | Spellcasting = whip #dfe7ff
actionmovies:Aslan | beast
actionmovies:White Witch (Jadis) | ice
actionmovies:Imhotep | quake
actionmovies:Evelyn Carnahan | fists
actionmovies:Thulsa Doom | blade | Serpent transformation = claw #8dff6a
anime:Tobi (Obito Uchiha)|Ten-Tails Jinchūriki Obito | blade | Six Paths staff = blade | Truth-Seeking Balls = orb #5a5a6e
anime:Hit | hand | Time-Skip strike = blitz #c58bff | Time Cage = reality #c58bff
anime:Frieza | beam #ff5ad0 | Death Ball = orb #ff9a3c | Death Beam = beam #ff5ad0 pose:aim
anime:Frieza|Golden Frieza | beam #ffd25a | Golden Death Beam = beam #ffd25a pose:aim | Death Ball = orb #ffd25a
anime:Frieza|Black Frieza | beam #ff5ad0 | Death Beam = beam #ff5ad0 pose:aim
anime:Beerus | hand | Hakai = grip #b06cff | Sphere of Destruction = orb #ff9a3c
harrypotter:Lucius Malfoy | spell
harrypotter:Alastor Moody | spell
harrypotter:Dobby | spell pose:toss
harrypotter:Kreacher | spell pose:toss
harrypotter:Argus Filch | fists
harrypotter:Jacob Kowalski | fists
harrypotter:Minerva McGonagall|McGonagall (Animagus Cat) | beast
harrypotter:Sirius Black|Sirius (Animagus Dog) | beast
harrypotter:Peter Pettigrew|Scabbers (Animagus Rat) | beast
harrypotter:Rita Skeeter|Rita Skeeter (Beetle Animagus) | beast
harrypotter:Remus Lupin|Werewolf Remus Lupin | beast
harrypotter:The Grey Lady (Helena Ravenclaw) | hand
harrypotter:Bloody Baron | blade
harrypotter:Moaning Myrtle | hand
harrypotter:Peeves | anvil
harrypotter:Credence Barebone | shadow
harrypotter:Credence Barebone|Obscurial Credence | shadow
harrypotter:Obscurus | shadow
harrypotter:Dementor | drain #9fb4d0
rangers:Red Ranger|Charlie · S.P.D. A-Squad · Red Ranger | gun | SPD Enforcer = gun
rangers:Red Ranger|Sky Tate · S.P.D. Red · Red Ranger | hand | Force field = orb #ff6a6a pose:palm
rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Mystic Ranger | blade | Magi Staff - Sword Mode = blade #ff8a2a
rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Mystic Legend Warrior | blade | Mystic Lion Staff = blade #ff8a2a
rangers:Yellow Ranger|Chip Thorn · Mystic Force · Yellow Ranger | arrow #ffe45c | Magi Staff crossbow = arrow #ffe45c
rangers:White Ranger|Udonna · Mystic Force · White Mystic Ranger | spell #cfe8ff
`;
  const ROWS = new Map();
  function parseLook(text) {
    const [style, ...rest] = text.trim().split(/\s+/), look = { style };
    for (const w of rest) {
      if (/^#[0-9a-f]{6}$/i.test(w)) look.color = w;
      else if (w === 'sky') look.sky = 1;
      else if (/^(pose|fin):/.test(w)) look[w.startsWith('pose') ? 'pose' : 'finish'] = w.slice(w.indexOf(':') + 1);
      else throw new Error('Unknown word in an attack look: ' + w);
    }
    return look;
  }
  function add(lines) {
    for (const line of lines.split('\n')) {
      if (!line.trim() || line.startsWith('//')) continue;
      const [who, basic, ...moves] = line.trim().split(' | '), row = { basic: parseLook(basic), moves: new Map() };
      for (const m of moves) {
        const [body, source] = m.split(' @ '), cut = body.lastIndexOf(' = '), [move, shown] = body.slice(0, cut).split(' => ');
        row.moves.set(move, { ...parseLook(body.slice(cut + 3)), ...(shown ? { shown, source } : {}) });
      }
      ROWS.set(who, row);
    }
  }
  add(LINES);
  const rowOf = who => ROWS.get(who) || null;
  // The look of one attack: a named move, or the ordinary attack when `move` is empty. Null = not reviewed.
  function find(who, move) {
    if (!who) return null;
    const row = rowOf(who);
    if (move) return row && row.moves.get(move) || null;
    const base = row || rowOf(who.split('|')[0]);
    return base ? base.basic : null;
  }
  // The name players see for a move.
  function shown(who, move) { const l = move && find(who, move); return l && l.shown || move; }
  // The same where only the fighter's name is known (the written report). Two fighters who share a name and a move
  // but not a shown name would be told apart by nothing here, so tests keep that from happening.
  function shownFor(name, move) {
    for (const [who, row] of ROWS) { const l = row.moves.get(move); if (l && l.shown && who.slice(Math.max(who.indexOf(':'), who.indexOf('|')) + 1) === name) return l.shown; }
    return move;
  }
  // pool:Name or pool:Base|Form, for a character as the game holds it.
  const whoOf = c => c && c.pool ? c.pool + ':' + (c.variantBase ? c.variantBase + '|' : '') + c.n : '';

  const api = { ROWS, find, shown, shownFor, whoOf, parseLook };
  if (root) root.DA_ATTACK_LOOKS = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
