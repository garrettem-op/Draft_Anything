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
 *                  fin:name (the blow that ends a close-up, MOVES in moves.js), sky (comes from above),
 *                  rain (ten of them in a row, a barrage; with sky they all come from above),
 *                  as:name (what a barrage is made of, SHAPES in effects.js: egg, fruit, turnip, needle).
 * =>               the engine's name for the move is a generic label; players see the shown name instead.
 *                  Only with a source that uses that name or describes that feat.
 *                  `@ stand-in` instead: no source names an attack for them, so they show a common one of their world.
 */
(function (root) {
  'use strict';
  const LINES = `
// Marvel (every identity, 2026-12-27)
mcu:Iron Man | beam | Repulsor blast = beam | Missile barrage = missile rain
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
mcu:Thor|King Thor | blade | All-Father Thunder = lightning rain sky
mcu:Thor|Herald of Thunder Thor | blade | Power Cosmic Storm = lightning #b9c8ff rain sky
mcu:Thor|Necrosword Thor | blade | All-Black Tempest = blade #a678ff
mcu:Hulk | brute | Destructive ground smashes => Hulk Smash! = quake @ https://marvelcinematicuniverse.fandom.com/wiki/Hulk | Brute-force tackling => Thunderclap = sonic pose:both @ https://marvelcinematicuniverse.fandom.com/wiki/Hulk
mcu:Hulk|World Breaker Hulk | brute | World Breaker Shockwave = quake #8dff6a
mcu:Hulk|Immortal Hulk | brute | Green Door Return = smash #6dff5a
mcu:Hulk|Maestro Hulk | brute | Maestro Dominion = smash #8dff6a | Gamma shockwaves = sonic #8dff6a pose:both
mcu:Hulk|Green Scar Hulk | brute | Calculated shockwave stomps = stomp
mcu:Hulk|Titan Hulk | brute | Titan Rampage = smash #8dff6a | Sonic thunderclaps = sonic pose:both
mcu:Bruce Banner | fists
mcu:Smart Hulk | brute | Hulk-level physical strikes => Thunderclap = sonic pose:both @ https://marvelcinematicuniverse.fandom.com/wiki/Hulk
mcu:Black Widow | hand
mcu:Hawkeye | arrow rain
mcu:Hawkeye|Damnation Ghost Rider | arrow #ff8a2a | Hellfire arrows = arrow #ff8a2a rain
mcu:Hawkeye|Goliath (Clint Barton) | brute | Giant-sized haymaker = smash fin:hook
mcu:Kate Bishop | arrow rain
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
mcu:Black Panther | hand | Kinetic energy discharge => Kinetic energy pulse = sonic #b06cff pose:both @ https://comicbook.com/marvel/news/how-does-black-panther-suit-work | Vibranium claw strikes = claw
mcu:Black Panther|King of the Dead Black Panther | hand | Ancestral Command = swarm #9fb4ff
mcu:Black Panther|Black Panther with Infinity Gauntlet | cosmic | Wakandan Infinity Gambit = cosmic #ffd25a
mcu:Black Panther|Intergalactic Emperor T'Challa | hand | Vibranium energy blades = blade #b06cff
mcu:Black Panther|Damnation Ghost Rider | hand | Hellfire vibranium claws = claw #ff8a2a
mcu:Captain Marvel | beam #ffd25a | Photon blasts = beam #ffd25a | High-speed cosmic ramming = blitz #ffd25a
mcu:Captain Marvel|Binary (Carol Danvers) | beam #ffb35a | Binary Energy Storm = fire #ffd25a pose:both rain
mcu:Captain Marvel|Damnation Ghost Rider | beam #ff8a2a | Hellfire photon blast = beam #ff8a2a
mcu:Scarlet Witch | grip #ff4d5a | Chaos hex = orb #ff4d5a pose:both
mcu:Scarlet Witch|House of M Scarlet Witch | grip #ff4d5a | No More Mutants = reality #ff4d5a
mcu:Scarlet Witch|Darkhold Scarlet Witch | grip #ff3048 | Darkhold Hex = shadow #ff3048
mcu:Scarlet Witch|Scarlet Witch of Wundagore | grip #ff4d5a | Wundagore Chaos Hex = orb #ff4d5a pose:both
mcu:Vision | eyebeam #ffd95a | Mind Stone energy projection => Mind Stone beam = eyebeam #ffd95a @ https://marvelcinematicuniverse.fandom.com/wiki/Vision | Density-shifting phasing strike = smash #ffd95a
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
mcu:War Machine | gun | Repulsor blasts = beam | Wrist-mounted missile and rocket volleys = missile rain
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
mcu:Ironheart | beam | Wrist-mounted energy blasters => Energy repulsor = beam pose:aim @ https://en.wikipedia.org/wiki/Riri_Williams
mcu:Valkyrie | blade
mcu:Loki | spell #5dff7a | Energy blasts via scepter or magical… => Scepter energy blasts = beam #6fc4ff pose:aim @ https://marvel-movies.fandom.com/wiki/Chitauri_Scepter
mcu:Loki|God of Stories Loki | spell #5dff7a | Narrative Rewrite = reality #5dff7a
mcu:Loki|God of Stories Loki (TVA) | spell #5dff7a | Branches Held Together = vines #5dff7a pose:grip
mcu:Odin | blade | Odinforce discharge = beam #ffd25a pose:aim
mcu:Odin|Young Odin (Prehistoric Avengers) | blade | Primordial Odinforce = beam #ffd25a pose:both
mcu:Odin|Odin in Destroyer Armor | beam #ff8a2a | Destroyer energy discharge => Disintegrating beam = eyebeam #ff8a2a @ https://en.wikipedia.org/wiki/Destroyer_(Thor)
mcu:Hela | arrow #5dff9a pose:toss | Necro-sword projectile barrage = blade #5dff9a rain pose:toss
mcu:Heimdall | blade
mcu:Sif | blade
mcu:Korg | brute
mcu:Hercules | brute
mcu:Zeus | lightning | Thunderbolt divine lightning projection => Thunderbolt = lightning pose:toss @ https://en.wikipedia.org/wiki/Zeus_(Marvel_Comics) | Magical energy binding bonds = grip #ffd95a
mcu:Gorr the God Butcher | blade | Necrosword slashes = blade #a678ff | Shadow realm dimensional trapping = shadow
mcu:Thanos | brute | Brute physical pummeling => Bare-handed Hulk beatdown = smash @ https://en.wikipedia.org/wiki/Thanos_(Marvel_Cinematic_Universe)
mcu:Thanos|Infinity Gauntlet Thanos | brute | Infinity Stone Command = cosmic #ffd25a
mcu:Thanos|King Thanos | brute | End-of-Time Onslaught => Twilight Sword = blade #ff9a4a fin:cutDown @ https://comicbook.com/marvel/news/thanos-kills-hulk-silver-surfer
mcu:Thanos|Heart of the Universe Thanos | cosmic | Heart of the Universe = cosmic #ffe9a8
mcu:Ultron | beam #ff4d4d | Plasma energy blasts => Encephalo-ray = beam #ff4d4d @ https://www.marvel.com/characters/ultron/in-comics
mcu:Ultron|Infinity Ultron | beam #ff4d4d | Infinity Stone Barrage = cosmic #ffd25a rain sky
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
mcu:Kang the Conqueror | beam | Plasma energy blasts => Concussive Bolts = beam @ https://marvel.fandom.com/wiki/Nathaniel_Richards_(Kang)_(Earth-6311)
mcu:Ego | whip #9fd0ff | Energy tentacles and blasts = whip #9fd0ff
mcu:Ronan the Accuser | blade | Universal Weapon concussive blasts = beam #b06cff pose:pound
mcu:Abomination | brute | Gamma-powered onslaught => Elbow spike stab = blade #ffe9a8 @ https://marvelcinematicuniverse.fandom.com/wiki/Abomination?so=search
mcu:Whiplash | whip #7fd0ff | High-voltage plasma whips = whip #7fd0ff
mcu:Obadiah Stane | brute
mcu:The Collector | fists
mcu:Grandmaster | beam #ffb35a | Melting compliance disc application = drain #ffb35a pose:aim
mcu:Kaecilius | blade #cfd8e6 | Magical blade creation => Space-Time Shard = blade #cfd8e6 @ https://marvelcinematicuniverse.fandom.com/wiki/Kaecilius
mcu:Wong | rune | Eldritch magic whip and blade generation = whip #ffb347 | Sling Ring portal redirection = portal
mcu:The Ancient One | rune | Eldritch whips and shields = whip #ffb347
mcu:Mordo | rune #7dff9a | Draining another sorcerer's magic = drain #7dff9a
mcu:Shang-Chi | hand | Ring-powered energy blast => Full force of the Ten Rings = beam #ffc14a pose:both @ https://marvelcinematicuniverse.fandom.com/wiki/Shang-Chi
mcu:Xu Wenwu | throw #6fa8ff | Ten Rings energy shockwaves = beam #6fa8ff pose:both
mcu:Katy | arrow
mcu:Ms. Marvel | construct #ffc14a | Hard-light giant fists = construct #ffc14a
mcu:She-Hulk | brute | Gamma-powered strikes and shockwaves = smash #8dff6a
mcu:Moon Knight | throw #f4f6ff rain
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
mcu:Thena | blade #ffd25a | Cosmic energy blade creation => Weapons of cosmic energy = blade #ffd25a @ https://marvelcinematicuniverse.fandom.com/wiki/Thena | Spear and shield combat mastery => Shield into sword = blade #ffd25a @ https://marvelcinematicuniverse.fandom.com/wiki/Thena
mcu:Makkari | blitz #ffd25a | Sonic boom shockwaves = sonic pose:both
mcu:Gilgamesh | brute | Cosmic energy-infused punch => Exoskeleton punch = smash #ffd25a fin:hook @ https://marvelcinematicuniverse.fandom.com/wiki/Gilgamesh | Ground slam shockwave = quake #ffd25a
mcu:Ajak | cosmic #ffd25a | Cosmic energy projection = beam #ffd25a pose:both | Eternal healing = beam #7dffb0
mcu:Kingo | gun #ffd25a | Cosmic energy finger-blasts => Cosmic energy projectiles = gun #ffd25a @ https://en.wikipedia.org/wiki/Eternals_(film)
mcu:Druig | mind #ffd25a | Mass mind control = mind #ffd25a
mcu:Phastos | construct #ffd25a | Cosmic energy construct generation => Clipping wings = whip #ffd25a @ https://marvelcinematicuniverse.fandom.com/wiki/Phastos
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
mcu:Exitar the Exterminator | cosmic #ff8a2a | Planetary extermination = fire #ff8a2a pose:call rain sky
mcu:Nezarr the Calculator | cosmic #7dd0ff | Cosmic energy blast = beam #7dd0ff pose:both
mcu:Ziran the Tester | cosmic #ffb35a | Uni-Mind dispersal = mind #ffb35a pose:both
mcu:Jemiah the Analyzer | cosmic #7dffb0 | Celestial cosmic energy => Destroyer-melting blast = cosmic #7dffb0 @ https://en.wikipedia.org/wiki/Celestial_(comics)
mcu:Gammenon the Gatherer | cosmic #c8e06a | Life-seed conversion = drain #c8e06a
mcu:Hargen the Measurer | cosmic #6fa8ff | Celestial cosmic energy => Destroyer-melting blast = cosmic #6fa8ff @ https://en.wikipedia.org/wiki/Celestial_(comics)
mcu:Oneg the Prober | cosmic #ff8fd8 | Celestial cosmic energy => Destroyer-melting blast = cosmic #ff8fd8 @ https://en.wikipedia.org/wiki/Celestial_(comics)
mcu:Tefral the Surveyor | cosmic #ffd95a | Celestial cosmic energy => Destroyer-melting blast = cosmic #ffd95a @ https://en.wikipedia.org/wiki/Celestial_(comics)
mcu:Cyclops | eyebeam | Optic blast = eyebeam
mcu:Cyclops|Phoenix Five Cyclops | eyebeam #ff8a2a | Phoenix-boosted optic blast = eyebeam #ff8a2a
mcu:Storm | lightning sky | Lightning and storm = lightning rain sky
mcu:Rogue | brute | Absorbed Ms. Marvel strike = smash fin:hook
mcu:Beast | beast | Superhuman brawling => Circus-style acrobatics = smash fin:flykick @ https://www.writeups.org/beast-x-men-marvel-comics-early/
mcu:Beast|Cat-Beast | beast | Feline claws = claw
mcu:Nightcrawler | blade | Teleporting sword strike = blade #8d7bff
mcu:Gambit | throw #ff5ad0 | Charged card = throw #ff5ad0 rain
mcu:Gambit|Horseman Death | throw #8d7bb8 | Death Charge = throw #8d7bb8
mcu:Kitty Pryde | hand | Phased strike = smash #bfe6ff fin:cross
mcu:Kitty Pryde|Black Vortex Kitty | hand | Cosmic phase strike = smash #b9a6ff fin:cross
mcu:Magneto | grip #b06cff | Magnetic assault => Ripping out the adamantium = grip #b06cff @ https://en.wikipedia.org/wiki/Magneto_(Marvel_Comics) | Force fields = orb #b06cff pose:palm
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
mcu:Bullseye | throw rain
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
mcu:Wonder Man|Pure Ionic Wonder Man | beam #c58bff | Ionic energy discharge => Ionic flame beams = beam #c58bff pose:both @ https://en.wikipedia.org/wiki/Wonder_Man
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
mcu:Proxima Midnight | blade | Star-forged spear volley = beam #6fc4ff pose:toss rain | Recalled spear throw = throw #6fc4ff
mcu:Corvus Glaive | blade | Vibranium-piercing glaive = blade #ffcf4a | Ambush from behind = blade
mcu:Cull Obsidian | brute | Chain-hammer smash = whip #c9a36a | Hammer snare = grip #c9a36a
mcu:Dweller-in-Darkness | beast | Soul consumption = drain #ff9a3c pose:roar | Tentacle grab = whip #565362
mcu:Great Protector | water #6fd8f4 pose:roar | Water constructs = water #6fd8f4 rain sky | Coil and crush = whip #f1ece4
mcu:Dormammu | fire #ff7a24 | Dark Dimension magic = beam #c03cff pose:roar | Flames of the Faltine = fire #ff7a24
mcu:Annihilus | cosmic #ffd86a | Cosmic Control Rod = beam #ffd86a | Annihilation Wave = swarm #8e5bd0 sky
mcu:Aldrich Killian | hand
mcu:Aldrich Killian|Extremis Killian | fire | Extremis heat = flame #ff7a1e fin:hook | Fire breath = flame #ff5a0a
// Cartoons (every identity, 2026-12-27)
toons:Bugs Bunny | fists | Cartoon physics manipulation => Duck Season! Fire! = backfire @ https://en.wikipedia.org/wiki/Rabbit_Fire
toons:Bugs Bunny|Big Chungus (Bugs Bunny) | brute | Body-slam crushing = smash fin:slam
toons:Daffy Duck | fists
toons:Road Runner | blitz
toons:Wile E. Coyote | missile | ACME rocket installation => ACME rockets = missile #ff5a3a rain @ https://en.wikipedia.org/wiki/Acme_Corporation
toons:Tasmanian Devil | spin #c9a36a
toons:Lola Bunny | ball
toons:Porky Pig | fists
toons:Speedy Gonzales | blitz
toons:Sylvester | beast
toons:Tweety | anvil
toons:Foghorn Leghorn | fists
toons:Yosemite Sam | gun rain
toons:Marvin the Martian | gun #9cff6b | Martian energy weapon => Illudium Q-36 Explosive Space Modulator = missile #ff5a3a pose:toss @ https://looneytuneswiki.com/wiki/Illudium_Q-36_Explosive_Space_Modulator
toons:Pepé Le Pew | toxin #c8e06a | Stench emission = toxin #c8e06a
toons:Elmer Fudd | gun
toons:Michigan J. Frog | notes
toons:Mickey Mouse | fists | Spellcasting => Pearl = orb #fff3b0 @ https://khwiki.com/Light
toons:Mickey Mouse|Sorcerer's Apprentice Mickey | spell | Enchanted Brooms = swarm #c08a5a
toons:Minnie Mouse | fists
toons:Donald Duck | fists | Fire control => Zettaflare = fire #6fc4ff rain sky pose:call @ https://gamerant.com/kingdom-hearts-3-zettaflare-users-donald-bravely-default-bahamut/
toons:Goofy | fists
toons:Pluto | beast
toons:Hercules | blade
toons:Phil | fists
toons:Mulan | blade
toons:Simba | beast
toons:Simba|Adult King Simba | beast
toons:Baloo | brute
toons:Tarzan | hand
toons:Moana | blade
toons:Maui | blade | Magical fishhook strikes = blade
toons:Elsa | ice | Blizzard generation = ice rain sky pose:call
toons:Elsa|Fifth Spirit Elsa | ice | Fifth Spirit Elements = ice #c8f4ff rain sky pose:call
toons:Stitch | beast | Super-strength multi-arm strikes => Four-armed beatdown = claw #5a9bff @ https://en.wikipedia.org/wiki/Stitch_(Lilo_%26_Stitch)
toons:Stitch|Experiment 626 Unrestrained | beast | Quad-arm flurry strikes = claw #5a9bff
toons:Aladdin | blade
toons:Jasmine | hand
toons:Genie | spell #6fc4ff | Phenomenal cosmic power = cosmic #6fc4ff
toons:Jafar | spell #ff4d4d | Dark magic blasts => Cobra staff hypnosis = mind #ff4d4d pose:aim @ https://en.wikipedia.org/wiki/Jafar_(Aladdin)
toons:Jafar|Genie Jafar | fire #ff4d4d | Cosmic genie sorcery => Lava throw = fire #ff5a2a pose:toss rain @ https://khwiki.com/Genie_Jafar
toons:Ariel | notes
toons:Ursula | spell #ffd25a | Trident energy beam projection = beam #ffd25a pose:aim
toons:King Triton | beam #ffd25a pose:aim | Trident energy beam = beam #ffd25a pose:aim
toons:Sebastian | beast
toons:Belle | fists
toons:Beast | beast
toons:Gaston | brute
toons:Lumière | flame | Flame projection = flame pose:palm
toons:Quasimodo | brute
toons:Esmeralda | hand
toons:Frollo | blade
toons:Phoebus | blade
toons:Scar | beast
toons:Mufasa | beast
toons:Timon | fists
toons:Pumbaa | beast
toons:Mushu | flame | Miniature fire breath = flame
toons:Shan Yu | blade
toons:Hades | fire #6fc4ff | Dark magic blasts => Underworld fireballs = fire #6fc4ff rain @ https://disney.fandom.com/wiki/Hades
toons:Anna | fists
toons:Olaf | ice
toons:Lilo | fists
toons:Peter Pan | blade
toons:Captain Hook | blade
toons:Maleficent | spell #7dff5a | Green magical lightning / energy blasts => Forest of thorns = vines #6a9a4a @ https://www.sparknotes.com/film/sleepingbeauty/summary/
toons:Snow White | fists
toons:Cinderella | throw #cfe8ff
toons:Buzz Lightyear | beam #ff5a5a pose:aim
toons:Woody | whip #c9a36a
toons:Mr. Incredible | brute
toons:Elastigirl | whip #ff6a4a | Elastic wrapping and binding = whip #ff6a4a
toons:Dash | blitz #ff6a4a
toons:Violet | orb #b79bff pose:palm | Invisible force field expansion = orb #b79bff pose:palm
toons:Frozone | ice | Ice-stream projection = ice pose:palm
toons:Edna Mode | hand
toons:Sulley | brute
toons:Mike Wazowski | fists
toons:Lightning McQueen | brute
toons:Remy | beast
toons:WALL-E | beam #ff5a5a pose:gaze | Ship-repair laser cutting = beam #ff5a5a pose:gaze
toons:Shrek | brute
toons:Shrek|Human Shrek | fists
toons:Donkey | beast
toons:Puss in Boots | blade
toons:Po | hand | Chi manipulation => Wuxi Finger Hold = smash #ffd25a @ https://amp.knowyourmeme.com/memes/kung-fu-pandas-wuxi-finger-hold
toons:Master Shifu | hand | Wuxi Finger Hold = smash #ffd25a
toons:Tigress | hand
toons:SpongeBob SquarePants | orb #bfeaff pose:palm | Sponge absorption and liquid expulsion => Cruise Bubble = missile #bfeaff @ https://twinfinite.net/guides/battle-for-bikini-bottom-rehydrated-cruise-bubble/
toons:SpongeBob SquarePants|Invincibubble SpongeBob | orb #bfeaff | Invincibubble Bounce = smash #bfeaff fin:slam
toons:Patrick Star | brute
toons:Sandy Cheeks | hand
toons:Squidward | notes
toons:Mr. Krabs | beast
toons:Plankton | fists | Mind control devices => Chum Bucket bucket helmets = mind #7dff9a pose:call @ https://spongebob.fandom.com/wiki/Chum_Bucket_bucket_helmet
toons:Homer Simpson | fists
toons:Bart Simpson | throw #dfe7f2 pose:aim
toons:Lisa Simpson | notes
toons:Marge Simpson | fists
toons:Fred Flintstone | brute
toons:Barney Rubble | brute
toons:Scooby-Doo | beast
toons:Shaggy | fists
toons:Velma | fists
toons:Fred Jones | fists
toons:Yogi Bear | brute
toons:Popeye | fists
toons:Popeye|Spinach-Powered Popeye | fists | Spinach Punch = smash #7dff6a fin:hook
toons:Bluto | brute
toons:Optimus Prime | gun #6fc4ff | Ion blaster barrage = gun #6fc4ff rain
toons:Optimus Prime|Jetfire-Powered Optimus Prime | gun #6fc4ff | Particle cannon bombardment = missile #6fc4ff rain | Afterburner aerial ramming = blitz #ff8a2a
toons:Megatron | gun #c58bff | Fusion cannon plasma blasts = missile #c58bff | Particle beam sniper mode = beam #c58bff pose:aim
toons:Megatron|Galvatron (Megatron Reborn) | gun #ff8a2a | Particle cannon arm blasts = missile #ff8a2a
toons:Leonardo | blade
toons:Raphael | blade
toons:Michelangelo | blade
toons:Donatello | blade
toons:Master Splinter | blade
toons:Aang | wind | Water Whip = whip #5fb4ff
toons:Aang|Avatar State Aang | wind | Avatar State Elements = quake rain sky pose:call
toons:Toph Beifong | quake | Earth pillar projection = quake | Metal armor shaping => Metalbending = vines #9aa4b2 @ https://en.wikipedia.org/wiki/Toph_Beifong
toons:Zuko | fire | Firebending blasts and whips = whip #ff8a2a
toons:Zuko|Blue Spirit Zuko | blade
toons:Uncle Iroh | fire | Explosive concussive fire blasts => Dragon of the West fire breath = flame @ https://en.wikipedia.org/wiki/Iroh
toons:Katara | water | Water whip = whip #5fb4ff | Healing water = water
toons:Sokka | throw #dfe7f2
toons:Blossom | swoop #ff8fd8 | Pink energy projection => Ice Breath = ice pose:roar @ https://en.wikipedia.org/wiki/Blossom_(The_Powerpuff_Girls)
toons:Bubbles | swoop #6fc4ff | Blue energy beam projection => Sonic scream = sonic #9fd8ff @ https://comicvine.gamespot.com/bubbles/29-50544/
toons:Buttercup | swoop #7dff6a | Green energy beam projection = eyebeam #7dff6a
toons:Professor Utonium | fists
toons:Mojo Jojo | gun #ff5a5a | Giant mech piloting => Giant robot stomp = stomp #ff5a5a @ https://tvtropes.org/pmwiki/pmwiki.php/Characters/ThePowerpuffGirlsMainAntagonists
toons:Johnny Bravo | hand
toons:Dexter | gun #7df9ff | Giant robotic mecha deployment => Robo-Dexo 2000 = stomp #6fc4ff @ https://warnerbros.fandom.com/wiki/Robo-Dexo_2000
toons:Courage the Cowardly Dog | fists | Cartoon physics retaliation => Overly long scream = sonic @ https://tvtropes.org/pmwiki/pmwiki.php/Characters/CourageTheCowardlyDogMainCharacters
toons:Snoopy | fists
toons:Charlie Brown | throw #f4f6ff
toons:Lucy van Pelt | fists
toons:Peppermint Patty | throw #f4f6ff
toons:Garfield | beast
toons:Tom | anvil
toons:Jerry | anvil
toons:Bandit | fists
toons:Bluey | fists
toons:Hank Hill | fists
toons:Bob Belcher | fists
toons:Rick Sanchez | gun #7dff9a | Portal gun bisection/teleportation = portal #7dff6a pose:aim
toons:Morty | fists
toons:Twilight Sparkle | spell #c58bff | Magic beam and teleport = beam #c58bff pose:gaze | Shield bubble = orb #c58bff pose:both
toons:Rainbow Dash | swoop #6fc4ff | Sonic Rainboom dive = blitz #ff7bf0 | Cloud buck = smash #dfe7f2
toons:Pinkie Pie | beast | Party cannon blast = missile #ff8fd8 rain | Surprise pop-up = smash #ff8fd8
toons:Flame Princess | fire | Fireball barrage = fire rain | Flame burst = fire pose:both
toons:Megamind | gun #6fc4ff | De-gun and brainbots = gun #6fc4ff | Brainbot swarm = swarm #6fc4ff
toons:Ice King | ice | Ice bolt = ice pose:palm rain | Ice wall = ice pose:pound
toons:Light Fury | beam #b79bff pose:roar | Plasma blast = beam #b79bff pose:roar | Cloaked strike = claw #b79bff
toons:Dragon (Shrek) | flame | Dragon fire = flame | Tail sweep = whip #c25a6a
toons:Shere Khan | beast | Tiger pounce = smash #ff9a3c | Claw rake = claw
toons:Princess Bubblegum | fists | Candy science arsenal = missile #ff8fd8 rain | Gumball Guardian stomp = stomp #ff8fd8
toons:Manny (Ice Age) | beast | Tusk charge = smash | Trunk slam = smash
toons:The Mask | fists | Pocket arsenal = anvil | Tornado spin = wind #7dff6a
toons:White Diamond | beam #ffffff pose:gaze | Color-draining ray = beam #ffffff pose:gaze | Radiant blast = beam #ffffff pose:both
toons:Pink Diamond | fists | Shattering scream = sonic #ff8fd8 | Healing tears = water #ff8fd8
toons:Lapis Lazuli | water | Water fist = construct #5fb4ff | Water clone = water
toons:Amethyst | whip #b06cff | Whip lash = whip #b06cff | Spin dash = spin #b06cff
toons:The Iron Giant | brute | Defensive ray = beam #ff5a5a pose:gaze | Iron fist = smash #dfe7f2 fin:hook
toons:Timmy Turner | hand
toons:Timmy Turner|Cleft the Boy Chin Wonder | hand | Utility cleft = throw #f2c81e | Grappling-line kick = blitz #c9282d
toons:Cosmo | rune #7fe08a | Wand mishap = rune #7fe08a | Poofed into something silly = reality #7fe08a
toons:Wanda | rune #ff8ad0 | Wish granted = rune #ff8ad0 | Poof into a lawn flamingo = reality #ff8ad0
toons:The Crimson Chin | fists | Chin strike = smash #ff4b4b fin:hook | Laser vision = eyebeam #ff4b4b
toons:Mermaid Man | hand | Shrink ray = beam #b06cff | Raging whirlpool = water #4fc3f7
toons:Barnacle Boy | hand | Sulfur vision = eyebeam #d8d020 | Water ball = water #4fc3f7
toons:Barnacle Boy|Barnacle Man | hand | Sulfur vision at full blast = eyebeam #c8c010 | E.V.I.L. gang-up = blitz #6a5ab0
toons:Ben Tennyson | hand | Omnitrix quick change = orb #5fd94a | Alien haymaker = smash #5fd94a fin:hook
toons:Ben Tennyson|Heatblast | fire #ff8a24 | Pyronite fire blast = fire #ff8a24 | Fire tornado = fire #ffb52e pose:swirl
toons:Ben Tennyson|Wildmutt | beast | Vulpimancer pounce = claw #e8792a | Quill volley = throw #ffb066 rain as:needle
toons:Ben Tennyson|Diamondhead | ice #9fe0c4 | Petrosapien crystal spikes = ice #9fe0c4 rain | Crystal wall = quake #9fe0c4
toons:Ben Tennyson|XLR8 | hand | Kineceleran blitz = blitz #4fb4f0 | Whirlwind run = wind #9fd4ff pose:swirl
toons:Ben Tennyson|Grey Matter | hand | Galvan nerve pinch = grip #7fd84a | Machine sabotage = lightning #9fe0ff
toons:Ben Tennyson|Four Arms | brute | Tetramand four-fist pummel = smash #ff7a5a fin:hook | Four-handed thunderclap = sonic #ffd0a0 pose:both
toons:Ben Tennyson|Stinkfly | swoop | Lepidopterran slime spray = toxin #b8d83a | Tail-blade dive = blade #d8f07a sky
toons:Ben Tennyson|Ripjaws | beast | Piscciss Volann jaw crush = claw #c8ff7a | Tail-fin sweep = wave #58b8ff
toons:Ben Tennyson|Upgrade | beam #5fe04a | Mechamorph plasma beam = beam #5fe04a pose:gaze | Machine takeover = lightning #5fe04a pose:both
toons:Ben Tennyson|Ghostfreak | shadow #a65cff | Ectonurite possession = shadow #a65cff pose:both | Phantom claws = claw #c9cdd2
toons:Ben Tennyson|Alien X | cosmic #cfe0ff | Motion carried = reality #5fe04a pose:both | Cosmic standstill = cosmic #cfe0ff pose:both
toons:Captain Planet | fists | Elemental fist = smash #7dff9a fin:hook | Element shift = fire pose:both
// Video games (every identity, 2026-12-27). Whoever has been in Super Smash Bros. uses a special move from there where the
// engine only has a label. Final Smashes are finishers, not special attacks.
games:Mario | throw #ff5a3a | Fire control => Fireball = fire rain @ https://www.ssbwiki.com/Neutral_special
games:Mario|Fire Mario | fire | Bouncing Fireball Toss = fire rain
games:Mario|Cat Mario | beast
games:Mario|Starman Mario | blitz #ffd25a | Invincible Dash = blitz #ffd25a
games:Mario|Metal Mario | brute
games:Mario|Mega Mario | stomp
games:Mario|Ice Mario | ice | Ice Ball Throw = ice pose:toss rain
games:Mario|Tanooki Mario | spin #c98a4a
games:Luigi | hand | Green Fireball = fire #7dff6a pose:toss
games:Luigi|Ice Luigi | ice | Ice Ball Throw = ice pose:toss rain
games:Luigi|Super Star Luigi | blitz #ffd25a
games:Princess Peach | throw #ffffff | Heart-shaped magical blasts => Peach Bomber = smash #ff8fd8 fin:sidekick @ https://www.ssbwiki.com/Side_B | Calm vibe = notes #ff8fd8
games:Princess Peach|Radiant Peach | beam #ffd9f0 pose:palm | Energy beam projection = beam #ffd9f0 pose:both
games:Princess Peach|Swordfighter Peach | blade | Rapier thrust sequence = blade
games:Princess Peach|Elephant Peach | brute | Trunk swipe = smash
games:Bowser | brute | Fire breath = flame
games:Bowser|Fury Bowser | brute | Fury Blast = beam #ff8a2a pose:roar
games:Bowser|Dreamy Bowser | brute | Dream Power Reality Strike = smash #ff8fd8
games:Bowser|Giga Bowser | brute | Colossal fire breath = flame
games:Bowser|Dry Bowser | brute | Blue fire breath = flame #6fc4ff
games:Yoshi | hand | Fire control => Egg Throw = orb #dfffd0 pose:toss rain as:egg @ https://www.ssbwiki.com/Special_Attack
games:Toad | fists | Fire control => Turnip throw = throw #f4f6ff rain as:turnip @ https://www.mariowiki.com/Turnip
games:Donkey Kong | brute
games:Diddy Kong | gun #e0b070
games:Link | blade | Master Sword beam = arc #7df9ff | Ancient arrow strike = arrow #7df9ff
games:Link|Fierce Deity Link | blade | Fierce Deity Blade = arc #9fe8ff
games:Link|Wolf Link | beast | Bite tackle = claw fin:pounce
games:Link|Ancient Hero's Aspect Link | blade | Master Sword beam barrage = beam #7df9ff pose:lash rain
games:Zelda | beam #ffe9a8 | Sacred light sealing magic projection => Din's Fire = fire pose:palm @ https://www.ssbwiki.com/Side_B
games:Zelda|Sheik (Princess Zelda) | hand | Playing magical warp songs on the lyre => Needle Storm = arrow #cfe8ff pose:toss rain as:needle @ https://www.ssbwiki.com/Neutral_special
games:Zelda|Light Dragon Zelda | beam #ffe9a8 pose:roar | Sacred light aura projection = beam #ffe9a8 pose:roar
games:Ganondorf | blade | Dark magic => Warlock Punch = smash #b06cff fin:cross @ https://www.ssbwiki.com/Neutral_special | Triforce of Power shockwave = quake #b06cff
games:Ganondorf|Demon King Ganondorf | blade | Secret Stone Gloom = shadow #ff3d5a | Shockwave ground smash = quake #ff3d5a
games:Ganondorf|Demon Dragon Ganondorf | flame #ff3d5a | Gloom energy breath = flame #ff3d5a
games:Samus Aran | beam #ffd25a pose:aim | Power Beam => Charge Shot = orb #7df9ff pose:aim @ https://www.ssbwiki.com/Neutral_special | Morph Ball Bombs = missile #7df9ff
games:Samus Aran|Metroid Suit Samus | beam #7dff9a pose:aim | Metroid Energy Drain = drain #7dff9a
games:Samus Aran|Phazon Suit Samus | beam #6fa0ff pose:aim | Phazon Beam = beam #6fa0ff pose:aim | Power Bomb = orb #6fa0ff pose:pound
games:Samus Aran|Gravity Suit Samus | beam #c58bff pose:aim | Powered Arm Cannon Blasts = missile #c58bff rain
games:Kirby | fists | Inhalation and swallowing => Inhale = wind pose:roar @ https://www.ssbwiki.com/Neutral_special
games:Kirby|Hypernova Kirby | fists | Hypernova Inhale = wind pose:roar
games:Kirby|Ultra Sword Kirby | blade | Ultra Sword Slash = blade fin:slam
games:Kirby|Star Rod Kirby | beam #ffd25a pose:aim | Star Rod energy beam emission = cosmic #ffd25a pose:lash rain
games:King Dedede | blade | Giant hammer swings = smash fin:slam | Super Dedede Jump shockwaves = stomp
games:Meta Knight | blade | Sword Beam = arc #ffd25a
games:Pikachu | beast | Thunderbolt = lightning
games:Charizard | beast | Flamethrower = flame
games:Charizard|Mega Charizard X | beast | Blast Burn = quake #6fa0ff
games:Charizard|Mega Charizard Y | flame | Solar Beam = beam #d8ff7a pose:roar
games:Charizard|Gigantamax Charizard | flame | G-Max Wildfire = fire rain sky
games:Mewtwo | orb #a678ff | Psystrike = mind #c58bff
games:Mewtwo|Mega Mewtwo X | hand | Mega Psychic Combat = smash #c58bff
games:Mewtwo|Mega Mewtwo Y | orb #a678ff | Mega Psychic Pressure = mind #c58bff | Telekinetic shockwaves = grip
games:Mewtwo|Armored Mewtwo | mind | Restrained psychic blast = mind #c58bff
games:Ash Ketchum | throw #ff5a5a
games:Professor Oak | throw #ff5a5a
games:Jigglypuff | fists | Sing = notes #ff8fd8
games:Fox McCloud | beam #ff5a5a pose:aim
games:Ice Climbers | blade | Blizzard = ice #bfe9ff | Squall Hammer = smash #9fd4ff
games:Roy | blade | Flare Blade = flame #ff7a2a fin:cutDown | Double-Edge Dance = blade #ff9a4a
games:Slippy Toad | beam #8fe08a pose:aim
games:Peppy Hare | beam #8fe08a pose:aim
games:Falco Lombardi | beam #6fa0ff pose:aim
games:Captain Falcon | hand | Falcon Punch = smash #ff8a2a fin:cross
games:Ness | blade | PSI Fire => PK Fire = fire pose:palm @ https://www.ssbwiki.com/Neutral_special | Lifeup = beam #7dff9a
games:Marth | blade
games:Sonic the Hedgehog | spin #5a9bff | Spin Dash = spin #5a9bff
games:Sonic the Hedgehog|Super Sonic | blitz #ffd25a | Chaos Emerald Ascension = blitz #ffd25a
games:Sonic the Hedgehog|Hyper Sonic | blitz #ffffff | Hyper Sonic Flash = cosmic #ffffff
games:Sonic the Hedgehog|Darkspine Sonic | fire #b06cff | Flame = fire #b06cff
games:Sonic the Hedgehog|Excalibur Sonic | blade | Armored super form granted when… => Soul Surge = blitz #ffd25a @ https://en.wikipedia.org/wiki/Sonic_and_the_Black_Knight
games:Sonic the Hedgehog|Sonic the Werehog | beast | Stretchy arms and combo-based brawling = combo
games:Tails | spin #ffb347
games:Tails|Super Tails | blitz #ffd25a | Super Flight = swarm #ffd25a | Invulnerable ramming attack = blitz #ffd25a
games:Knuckles | fists
games:Knuckles|Hyper Knuckles | fists | Wall-Glitch Earthquake Shockwave = quake
games:Dr. Eggman | missile | Death Egg Robot laser barrage = beam #ff5a5a rain | Eggmobile missile strikes = missile rain
games:Shadow the Hedgehog | hand | Chaos Spear energy bolts = beam #ffd25a pose:toss rain
games:Shadow the Hedgehog|Super Shadow | blitz #ffd25a | Chaos Control Superform = blitz #ffd25a | Invulnerable Rush = blitz #ffd25a
games:Shadow the Hedgehog|Doom Wings Shadow | swoop #b06cff | Dark Blast = shadow
games:Amy Rose | blade
games:Master Chief | gun | CQC combat => Assassination = smash @ https://halopedia.org/Master_Chief_(gameplay) | Energy Shield Overcharge = smash #ffd25a
games:Cortana | beam #6fc4ff pose:both
games:Arbiter | blade | Energy Sword slashing = blade #7df9ff
games:Marcus Fenix | gun
games:Kratos | blade | Blade of Olympus strikes = blade #6fc4ff
games:Atreus | arrow #6fc4ff | Talon Bow rapid fire = arrow #6fc4ff rain
games:Nathan Drake | gun
games:Sully | gun
games:Joel Miller | gun
games:Ellie | arrow
games:Aloy | arrow | Element-tipped arrows = arrow #ff8a2a rain
games:Ratchet | gun #ffb347 | RYNO missile barrage = missile rain
games:Clank | fists | Giant Clank transformation = stomp
games:Sly Cooper | blade
games:Crash Bandicoot | spin #ff8a2a
games:Dr. Neo Cortex | gun #7dff6a | Ray Gun plasma beam = beam #7dff6a pose:aim
games:Spyro | flame | Fire breath = flame | Horn charge = smash fin:pounce
games:Lara Croft | gun
games:Solid Snake | missile
games:Big Boss | gun
games:Raiden | blade | High-Frequency Blade slashes = blade #7df9ff
games:Sam Fisher | gun
games:Ezio Auditore | blade
games:Altaïr | blade
games:Geralt of Rivia | blade | Aard = wind #9fd0ff pose:palm
games:Yennefer | spell #c58bff | Lightning and elemental magic projection = lightning #c58bff
games:Ciri | blade | Elder Blood dimensional surge = blitz #7dff9a
games:Dovahkiin | blade | Unrelenting Force = sonic #9fd0ff
games:Alduin | beast | Fire Breath shout = flame
games:Commander Shepard | gun | Biotic Charge = blitz #6fa0ff | Tech Armor = orb #ffb347 pose:palm
games:Garrus Vakarian | gun
games:Mordin Solus | gun | Cryo Blast = ice pose:aim
games:GLaDOS | gun #ffb347 | Neurotoxin gas deployment = toxin
games:Chell | portal #6fa0ff pose:aim
games:Gordon Freeman | blade | Gravity Gun object projection => Gravity Gun = quake #ffb347 pose:aim rain @ https://en.wikipedia.org/wiki/Gravity_Gun | High-explosive RPG marksmanship = missile
games:Alyx Vance | gun
games:Doomguy | gun | BFG 9000 energy blast => BFG 9000 = orb #7dff6a pose:aim @ https://en.wikipedia.org/wiki/BFG_(weapon)
games:Duke Nukem | gun | Shrink raying = beam #7dff6a pose:aim | Devastator rocket barrage = missile rain
games:Pac-Man | beast | Fire control => Bonus Fruit = throw #ff5a5a rain as:fruit @ https://www.ssbwiki.com/Neutral_special
games:Blinky | swoop #ff5a5a
games:Ms. Pac-Man | beast
games:Q*bert | stomp
games:Wreck-It Ralph | brute
games:Mega Man | beam #7df9ff pose:aim | Mega Buster = orb #7df9ff pose:aim
games:Mega Man|Super Adapter Mega Man | beam #ff8a5a pose:aim | Charged Booster Blast = missile #ff8a5a
games:Dr. Wily | missile | Wily Capsule energy orbs = orb #7df9ff rain
games:Dr. Light | gun
games:Ryu | hand | Hadoken = wave
games:Ryu|Evil Ryu | hand | Metsu Shoryuken = smash #b06cff fin:uppercut
games:Ryu|Power of Nothingness Ryu | hand | Mu no Ken Hadoken = wave #ffffff
games:Chun-Li | hand | Hyakuretsu Kyaku = combo #6fc4ff fin:highkick
games:M. Bison | hand | Psycho Crusher = blitz #b06cff
games:Guile | hand | Sonic Boom = arc #ffe45c
games:Scorpion | whip #c9a36a | Hellfire = fire sky
games:Sub-Zero | hand | Cryomancer who generates and controls ice => Iceblast = ice pose:palm @ https://www.giantbomb.com/wd/3005-2/
games:Raiden (MK) | lightning #9fd0ff | Lightning bolt strikes = lightning #9fd0ff rain sky | Electrified flying torpedo charge = blitz #9fd0ff
games:Liu Kang | hand | Fireball = fire
games:Liu Kang|Fire God Liu Kang | fire | Fire God Temporal Command = fire rain
games:Jin Kazama | hand | Electric Wind God Fist = blitz #9fd0ff
games:Jin Kazama|Devil Jin | hand | Laser Cannon = beam #ff5a5a pose:gaze
games:Jin Kazama|Angel Jin | hand | Radiant light beam attacks = beam #fff3b0 pose:gaze
games:Heihachi Mishima | hand | Electric Wind God Fist = blitz #9fd0ff
games:Cloud Strife | blade | Omnislash = blitz #ffd25a
games:Sephiroth | blade | Octaslash = blitz #cfd8ff
games:Sephiroth|Safer Sephiroth | swoop | Supernova = fire #ffd25a rain sky pose:call
games:Sephiroth|Bizarro Sephiroth | brute | Elemental Laser Beams = beam #7dff9a rain
games:Tifa Lockhart | hand | Omnistrike = combo #ff8a5a fin:uppercut
games:Aerith Gainsborough | spell #7dffb0 | Holy = cosmic #cfe8ff | Healing Wind = wind #7dffb0
games:Sora | blade | Magic spells => Firaga = fire pose:toss @ https://www.ssbwiki.com/Neutral_special
games:Chrono | blade | Luminaire = cosmic #7df9ff
games:Dante | blade | Stinger = blade #ff5a5a fin:cross
games:Dante|Devil Trigger Dante | blade | Demonic Energy Blasts = beam #ff5a5a pose:both rain
games:Dante|Sin Devil Trigger Dante | swoop #ff3d5a | Demonic shockwaves = arc #ff3d5a
games:Leon S. Kennedy | gun
games:Jill Valentine | gun
games:Albert Wesker | hand | Superhuman strike combos = smash fin:cross
games:Pyramid Head | blade
games:Steve | blade
games:Creeper | brute | Suicide bombing blast => Creeper explosion = orb #dfffd0 pose:pound @ https://en.wikipedia.org/wiki/Creeper_(Minecraft)
games:Calamity Ganon | brute | Malice energy beams = beam #ff3d8a pose:roar
games:Isabelle | whip #cfe8ff
games:Tom Nook | throw #ffd25a
games:Rayman | fists | Extendable fist strike = construct #ffd9a8
games:Ezreal | beam #ffd25a | Mystic Shot energy bolts = beam #ffd25a pose:aim
games:Jinx | gun
games:Tracer | gun
games:Winston | brute | Tesla Cannon electricity arc = lightning #9fd0ff | Jump Pack landing = stomp
games:Winston|Primal Rage Winston | brute
games:Reinhardt | blade | Fire Strike = arc #ff8a2a | Earthshatter = quake
games:Illidan Stormrage | blade | Fel magic beams and fire => Dark Barrage = shadow #7dff6a rain @ https://warcraft.wiki.gg/wiki/Illidan_Stormrage_(tactics)
games:Illidan Stormrage|Metamorphosis Illidan | blade | Fel fire auras => Shadow Blast = orb #7dff6a @ https://warcraft.wiki.gg/wiki/Illidan_Stormrage_(tactics)
games:Arthas Menethil | blade | Frostmourne soul strike = blade #a8ecff
games:Arthas Menethil|Death Knight Arthas | blade | Frostmourne Slash = blade #a8ecff
games:Arthas Menethil|The Lich King | blade | Scourge Dominion = shadow #a8ecff
games:Thrall | blade | Chain Lightning = lightning | Earthquake = quake
games:Jim Raynor | gun
games:Sarah Kerrigan | beast | Psionic Blast = mind #c58bff
games:Widowmaker | gun #c58bff
games:Agent 47 | gun
games:Bayonetta | gun | Wicked Weaves = smash #b06cff
games:Bayonetta|Demon Masquerade Bayonetta | beast | Fuses with an Infernal Demon to gain… => Demon Masquerade = claw #b06cff @ https://www.siliconera.com/bayonetta-3-demon-masquerade-video-shows-madama-butterfly-gomorrah/
games:Ken Masters | hand | Heat Rush = smash #ff8a2a fin:spinkick
games:Ken Masters|Violent Ken | hand | Rasetsu Kyaku = smash #ff5a8a fin:spinkick
games:Akuma | hand | Gohadoken = wave #b06cff
games:Akuma|Shin Akuma | hand | Zanku Hadoken = wave #b06cff
games:Akuma|Oni Akuma | hand | Gorai Hadoken = wave #ff8a2a
games:Cammy | hand
games:Cammy|Killer Bee | hand
games:Zangief | brute
games:Dhalsim | whip #c98a4a | Yoga Fire = fire pose:roar
games:Sagat | hand | Tiger Shot = arc #ffb347
games:Blanka | beast | Electric Thunder = blitz #ffe45c
games:Sakura Kasugano | hand | Hadoken = wave
games:Sakura Kasugano|Dark Sakura | hand | Dark Hadoken = wave #b06cff
games:Johnny Cage | hand | Shadow Kick = blitz #7dff6a
games:Kitana | blade | Fan Throw = throw #6fa0ff
games:Kitana|Revenant Kitana | blade | Fan Throw = throw #ff5a5a
games:Kitana|Kitana Kahn | blade | Fan Throw = throw #6fa0ff
games:Kano | blade
games:Sonya Blade | hand | Energy Rings = arc #ff8fd8
games:Jax | brute
games:Jax|Revenant Jax | brute | Ground Pound = quake
games:Shang Tsung | fire | Soul Steal = drain #7dff6a
games:Shang Tsung|Crowned Shang Tsung | fire | Soul Steal = drain #7dff6a
games:Goro | brute | Fireball = fire #7dff6a pose:toss
games:Shao Kahn | blade | Light Spear = beam #ffd25a pose:toss | Shoulder Charge = smash
games:Shao Kahn|General Shao | blade | Light Spear = beam #ffd25a pose:toss
games:Motaro | brute | Tail Projectile = orb #ff8a2a pose:toss | Teleport = blitz #ff8a2a
games:Motaro|Minotaur Motaro | brute | Tail Projectile = orb #ff8a2a pose:toss | Teleport = blitz #ff8a2a
games:Wario | brute
games:Spawn | whip #7dff6a | Necroplasm blast and Hell chains = whip #7dff6a | Cape glide strike = smash #ff5a5a
games:Spawn|Angel Form (Armageddon) | whip #7dff6a | Limitless necroplasm of the Mother = beam #7dff6a pose:both | Earth swallows the damned = quake
games:Sun Wukong | blade | Pillar Slam = smash #ffcf4a fin:slam | Immobilize = rune #ffcf4a pose:palm
games:Sun Wukong|Law of Heaven and Earth | stomp | Pillar of Heaven = quake #ffcf4a pose:pound | Mountain-crushing stomp = stomp
// Star Wars (every identity, 2026-12-27). The Force is not a spell: pushes, chokes and lifts are grip or sonic.
starwars:Luke Skywalker | saber #5dff7a | Force and lightsaber => Saber Rush = saber #5dff7a @ https://segmentnext.com/star-wars-battlefront-2-heroes-guide
starwars:Luke Skywalker|Grand Master Luke Skywalker | saber #5dff7a | Grand Master Force Command = grip #9fd0ff
starwars:Luke Skywalker|Dark Empire Luke | saber #5dff7a | Lightsaber combat => Force storm = lightning #9fc4ff rain sky @ https://en.wikipedia.org/wiki/Galaxy_Gun
starwars:Yoda | saber #5dff7a | Force mastery => Ataru = saber #5dff7a @ https://screenrant.com/star-wars-every-lightsaber-form-explained/
starwars:Obi-Wan Kenobi | saber #6fc4ff | Soresu = saber #6fc4ff
starwars:Obi-Wan Kenobi|Force Spirit Obi-Wan | grip #9fd0ff
starwars:Anakin Skywalker | saber #6fc4ff | Aggressive Djem So lightsaber combat => Djem So = saber #6fc4ff @ https://screenrant.com/star-wars-every-lightsaber-form-explained/
starwars:Mace Windu | saber #b06cff | Vaapad = saber #b06cff
starwars:Qui-Gon Jinn | saber #5dff7a | Ataru lightsaber form => Ataru = saber #5dff7a @ https://screenrant.com/star-wars-every-lightsaber-form-explained/
starwars:Ahsoka Tano | saber #ffffff | Dual lightsabers => Jar'Kai = saber #ffffff @ https://starwars.fandom.com/wiki/Jar%27Kai/Legends
starwars:Ahsoka Tano|Ahsoka the White | saber #ffffff | Twin white lightsaber combat => Jar'Kai = saber #ffffff @ https://starwars.fandom.com/wiki/Jar%27Kai/Legends | Advanced Force barrier = orb #ffffff pose:palm
starwars:Plo Koon | saber #6fc4ff | Lightsaber combat => Electric Judgment = lightning #ffb347 pose:both @ https://starwars.archivum.wiki/article/Electric_Judgment
starwars:Kit Fisto | saber #5dff7a | Force push = sonic #9fd0ff pose:palm
starwars:Aayla Secura | saber #6fc4ff | Lightsaber combat => Ataru = saber #6fc4ff @ https://screenrant.com/star-wars-every-lightsaber-form-explained/
starwars:Kanan Jarrus | saber #6fc4ff | Force push and pull = grip #9fd0ff
starwars:Ezra Bridger | saber #5dff7a | Lightsaber combat => Ataru = saber #5dff7a @ https://screenrant.com/star-wars-every-lightsaber-form-explained/
starwars:Cal Kestis | saber #6fc4ff | Lightsaber strikes = saber #6fc4ff | Time-dilation slow = grip #9fd0ff
starwars:Grogu | grip #9fd0ff | Force choke = grip #9fd0ff | Force healing = beam #9fd0ff
starwars:Rey | saber #ffe45c | Lightsaber combat => Dash Strike = saber #ffe45c @ https://vulkk.com/2017/10/06/star-wars-battlefront-ii-heroes-and-villains-and-their-abilities | Force healing = beam #9fd0ff
starwars:Rey|Rey with Dyad Empowerment | saber #ffe45c | Force Dyad Resonance = lightning #9fd0ff pose:both
starwars:Kylo Ren | saber #ff4b4b | Crossguard lightsaber combat => Frenzy = saber #ff4b4b @ https://vulkk.com/2017/10/06/star-wars-battlefront-ii-heroes-and-villains-and-their-abilities | Telekinetic bolt freeze => Force Freeze = grip #ff6a6a @ https://segmentnext.com/star-wars-battlefront-2-heroes-guide
starwars:Leia Organa | gun #ff5a5a | Force pull and guidance = grip #9fd0ff
starwars:Padmé Amidala | gun #ff5a5a
starwars:Darth Vader | saber #ff4b4b | Force choke and telekinesis => Force Crush = grip #ff6a6a @ https://swgoh.wiki/wiki/Template:Darth_Vader_Abilities
starwars:Darth Vader|Vader of Mustafar (Fully Restored) | saber #ff4b4b | Unrestricted lightsaber acrobatics => Merciless Massacre = saber #ff4b4b @ https://swgoh.wiki/wiki/Template:Darth_Vader_Abilities
starwars:Emperor Palpatine | lightning #9fc4ff | Force lightning = lightning #9fc4ff pose:both
starwars:Emperor Palpatine|Sith Eternal Palpatine | lightning #9fc4ff | Sith Eternal Lightning = lightning #9fc4ff rain sky
starwars:Emperor Palpatine|Clone Emperor Palpatine | lightning #9fc4ff | Force lightning = lightning #9fc4ff pose:both
starwars:Darth Maul | saber #ff4b4b | Double-bladed lightsaber combat => Spin Attack = spin #ff4b4b @ https://vulkk.com/2017/10/06/star-wars-battlefront-ii-heroes-and-villains-and-their-abilities
starwars:Count Dooku | saber #ff4b4b | Force lightning = lightning #9fc4ff pose:palm
starwars:General Grievous | saber #6fc4ff | Quad-wielding lightsaber spinning attack => Grievous Wounds = spin #6fc4ff @ https://swgoh.wiki/wiki/Template:General_Grievous_Abilities
starwars:Asajj Ventress | saber #ff4b4b | Dual curved lightsabers => Jar'Kai = saber #ff4b4b @ https://starwars.fandom.com/wiki/Jar%27Kai/Legends
starwars:Savage Opress | saber #ff4b4b | Dual-bladed lightsaber combat => Overpower = spin #ff4b4b @ https://swgoh.wiki/wiki/Template:Savage_Opress_Abilities | Brute-force striking and charging => Staggering Blow = smash #ff4b4b @ https://swgoh.wiki/wiki/Template:Savage_Opress_Abilities
starwars:Grand Inquisitor | saber #ff4b4b | Spinning double-bladed lightsaber combat => Spinning lightsaber = spin #ff4b4b @ https://starwars.com/databank/the-grand-inquisitor-s-lightsaber
starwars:Reva | saber #ff4b4b | Inquisitor double-bladed spinning… => Reckless Sweep = spin #ff4b4b @ https://forums.galaxy-of-heroes.starwars.ea.com/discussion/comment/2395087
starwars:Supreme Leader Snoke | grip #b79bff | Force lightning and electrokinesis => Force lightning = lightning #9fc4ff pose:palm @ https://starwars.fandom.com/wiki/Force_lightning
starwars:Han Solo | gun #ff5a5a
starwars:Dash Rendar | beam #8fe08a pose:aim
starwars:Chewbacca | gun #7dff6a
starwars:Lando Calrissian | gun #ff5a5a
starwars:Wedge Antilles | gun #ff5a5a
starwars:Nien Nunb | gun #ff5a5a
starwars:Admiral Ackbar | gun #ff5a5a
starwars:Mon Mothma | fists
starwars:Bail Organa | gun #ff5a5a
starwars:Jyn Erso | gun #ff5a5a
starwars:Cassian Andor | gun #ff5a5a
starwars:K-2SO | brute
starwars:Chirrut Îmwe | hand
starwars:Baze Malbus | gun #ff5a5a rain
starwars:Saw Gerrera | gun #ff5a5a
starwars:Hera Syndulla | gun #ff5a5a
starwars:Sabine Wren | gun #ff5a5a | Telekinetic strike => Force push = sonic #9fd0ff pose:palm @ https://www.starwars.com/news/ahsoka-part-8-the-jedi-the-witch-and-the-warlord-highlights
starwars:Zeb Orrelios | brute
starwars:Chopper | lightning #9fd0ff | Integrated flamethrowers and buzz saws = flame
starwars:Poe Dameron | gun #ff5a5a
starwars:Finn | gun #6fc4ff
starwars:Rose Tico | gun #ff5a5a
starwars:Admiral Holdo | gun #ff5a5a
starwars:Maz Kanata | gun #ff5a5a
starwars:R2-D2 | lightning #9fd0ff | Electro-shock prod = lightning #9fd0ff
starwars:C-3PO | fists
starwars:BB-8 | lightning #ffb347
starwars:IG-11 | gun #ff5a5a rain
starwars:Gonk Droid | brute
starwars:Battle Droid | gun #ff5a5a
starwars:Droideka | gun #ff5a5a rain
starwars:Grand Moff Tarkin | gun #ff5a5a
starwars:Grand Admiral Thrawn | gun #ff5a5a
starwars:Director Krennic | gun #ff5a5a
starwars:Moff Gideon | gun #ff5a5a | Darksaber combat = saber #f2f4ff
starwars:Stormtrooper | gun #ff5a5a
starwars:Death Trooper | gun #7dff6a
starwars:Captain Phasma | gun #ff5a5a
starwars:General Hux | gun #ff5a5a
starwars:Boba Fett | gun #ff5a5a | Wrist flamethrower = flame pose:aim | Wrist-rocket barrage = missile rain
starwars:Jango Fett | gun #6fc4ff | Flamethrower barrage = flame pose:aim | Wrist rocket deployment = missile rain
starwars:The Mandalorian | gun #ff5a5a | Flamethrower gauntlet blasts = flame pose:aim | Whistling birds micro-missile barrages = missile #cfe8ff rain
starwars:Bo-Katan Kryze | gun #6fc4ff | Darksaber combat = saber #f2f4ff
starwars:Cad Bane | gun #ff5a5a
starwars:Fennec Shand | gun #ff5a5a
starwars:Aurra Sing | gun #ff5a5a
starwars:Bossk | gun #ff5a5a
starwars:IG-88 | gun #ff5a5a rain
starwars:Greedo | gun #ff5a5a
starwars:Cara Dune | gun #ff5a5a rain
starwars:Cobb Vanth | gun #ff5a5a
starwars:Greef Karga | gun #ff5a5a
starwars:Kuiil | gun #ff5a5a
starwars:Migs Mayfeld | gun #ff5a5a
starwars:Captain Rex | gun #6fc4ff
starwars:Commander Cody | gun #6fc4ff
starwars:Hunter | gun #6fc4ff
starwars:Wrecker | brute
starwars:Tech | gun #6fc4ff
starwars:Crosshair | gun #6fc4ff
starwars:Omega | arrow #ff8fd8
starwars:Qi'ra | hand
starwars:Tobias Beckett | gun #ff5a5a
starwars:Dryden Vos | blade #ff4b4b
starwars:Enfys Nest | blade
starwars:Jabba the Hutt | brute
starwars:Rancor | beast | Massive physical crushing => Rancor bite = claw fin:pounce @ https://www.birmingham.ac.uk/news/2025/the-bite-force-is-strong-with-this-one-star-wars-monsters-bite-force-is-not-science-fiction
starwars:Wampa | beast
starwars:Wicket | blade
starwars:Jar Jar Binks | orb #6fb8ff pose:toss
starwars:Watto | fists
starwars:Abeloth | whip #8d7bb8 | Telepathic manipulation => Tentacle lash = whip #8d7bb8 @ https://starwars.archivum.wiki/article/duel_at_the_lake_of_apparitions
starwars:The Father | grip #ffe9a8 | Telekinetic throws = grip #ffe9a8
starwars:The Son | lightning #ff4b4b | Force lightning = lightning #ff4b4b pose:both
starwars:The Daughter | grip #dfffe0 | Force manipulation => Telekinetic slam = grip #dfffe0 @ https://starwars.archivum.wiki/article/Daughter
starwars:Darth Revan | saber #ff4b4b | Force storm = lightning #b79bff rain sky
starwars:Darth Bane | saber #ff4b4b | Force lightning = lightning #b79bff pose:both
starwars:Darth Plagueis | lightning #b79bff | Force wave = sonic #b79bff pose:both
starwars:Darth Nihilus | saber #ff4b4b | Telekinesis = grip #ff6a6a
starwars:Exar Kun | saber #6fc4ff | Sith sorcery => Force Blast = orb #ff6a4a pose:both @ https://starwars.fandom.com/wiki/Exar_Kun/Legends
starwars:Starkiller | saber #ff4b4b | Telekinesis = grip #9fd0ff
// DC (every identity, 2026-12-27)
dc:Superman | hand | Kryptonian power => Kryptonian Smash = smash fin:uppercut @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/ | Heat vision = eyebeam
dc:Superman|Superman Prime One Million | hand | Solar Apex = fire #ffe45c pose:both
dc:Superman|Kingdom Come Superman | hand | Precision heat vision = eyebeam | Supersonic charges = blitz #ff5a5a
dc:Superman|Superman Blue | lightning #7fc4ff | Electric Superman = lightning #7fc4ff pose:both
dc:Superman|Superman Red | beam #ff5a5a | Red Energy Surge = beam #ff5a5a pose:both
dc:Superman|Superman Doomed | brute | Doomsday-virus energy breath = flame #b76cff pose:roar
dc:Batman | hand
dc:Batman|The Batman Who Laughs | blade
dc:Batman|The Darkest Knight | reality #ff4d4d | Dark Multiverse Rewrite = reality #ff4d4d
dc:Batman|Red Death Batman | blitz #ff4d4d | Red Death Speed Blitz = blitz #ff4d4d | Vibration frequency disruption = sonic #ff4d4d pose:palm
dc:Batman|Dawnbreaker Batman | shadow #5dff7a | Dawnbreaker Blackout = shadow #5dff7a
dc:Batman|Murder Machine Batman | beam #ff5a5a pose:aim | Energy blast projections => Taking Cyborg's head = grip #ff5a5a @ https://comicbook.com/dc/news/batman-rips-cyborgs-head-off-body/
dc:Batman|Devastator Batman | brute | Brutal physical strikes… => Throwing Lobo into space = smash fin:uppercut @ https://comic-watch.com/2017/11/03/batmandevastator1/
dc:Batman|Hellbat Armor Batman | brute | Hellbat Counteroffensive = missile #ff5a5a rain
dc:Batman|Kingdom Come Batman | brute
dc:Wonder Woman | whip #ffd25a | Amazon divine combat => Amalthea Bash = smash #ffd25a fin:hook @ https://www.gamepressure.com/injusticegodsamongus/wonder-woman/zb4e0b | God-wave energy shockwaves => Bracelets of Submission = sonic #ffd25a pose:both @ https://www.gamepressure.com/injusticegodsamongus/wonder-woman/zb4e0b
dc:Wonder Woman|Witching Hour Wonder Woman | spell #c58bff | Witching Hour Hex = spell #c58bff
dc:Wonder Woman|Flashpoint Wonder Woman | blade
dc:Wonder Woman|Golden Eagle Armor Wonder Woman | swoop #ffd25a | Wing-assisted strikes = swoop #ffd25a
dc:The Flash (Barry Allen) | blitz | Speed Force lightning throws = lightning pose:toss rain
dc:The Flash (Barry Allen)|Black Racer Barry Allen | blitz #c9c9d6 | Death touch = shadow #c9c9d6 pose:palm
dc:The Flash (Barry Allen)|Future Flash (Barry Allen) | blitz #6fc4ff | Lethal Speed Force lightning strikes = lightning #6fc4ff pose:toss | Phase-shifting through opponents to disrupt organs = blitz #6fc4ff
dc:The Flash (Wally West) | blitz | Kinetic energy theft = drain #ffe45c
dc:The Flash (Wally West)|Mobius Chair Wally West | reality #6fc4ff | Mobius Insight = reality #6fc4ff
dc:The Flash (Wally West)|Doctor Manhattan-Powered Wally | reality #6fc4ff | Temporal Rewrite = reality #6fc4ff
dc:Green Lantern (Hal Jordan) | construct | Hard-light construct creation = construct | Ring force field = orb #5dff7a pose:palm
dc:Green Lantern (Hal Jordan)|Parallax Hal Jordan | construct | Parallax Fearstorm = shadow #7dff6a rain
dc:Green Lantern (Hal Jordan)|The Spectre (Hal Jordan) | fire #7dff9a | Spectral Judgment = fire #7dff9a pose:both
dc:Green Lantern (Hal Jordan)|White Lantern Hal Jordan | beam #ffffff | White Light of Life = beam #ffffff pose:both
dc:Green Lantern (John Stewart) | construct | Hard-light architectural constructs = construct | Construct shield = orb #5dff7a pose:palm
dc:Green Lantern (John Stewart)|Ascended John Stewart | construct | Cosmic energy blasts => Godstorm = beam #5dff7a rain sky @ https://www.gamesradar.com/godstorm-green-lantern-justice-league-75
dc:Aquaman | blade | Marine life command => Atlantean Rage = water pose:both @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:Aquaman|Water-Hand Aquaman | blade | Magical dispelling => Water hand = water pose:palm @ https://www.sideshow.com/blog/aquaman-powers-abilities-dc
dc:Mera | water | Hard water constructs = water rain | Tidal wave = water pose:both
dc:Cyborg | sonic #9fd8ff pose:aim | Sonic cannon blasts = sonic #9fd8ff pose:aim | Boom tube teleportation = portal #ff8a4a
dc:Martian Manhunter | brute | Telepathic assault = mind #7dff6a
dc:Martian Manhunter|Fernus the Burning | fire | Amplified telepathy = mind #ff8a2a
dc:Shazam | brute | Magical lightning strike invocation => Bolt of Zeus = lightning sky @ https://www.gamepressure.com/injusticegodsamongus/shazam/z14e08 | High-speed aerial charges => Atlas Torpedo = swoop #ffe45c @ https://www.gamepressure.com/injusticegodsamongus/shazam/z14e08
dc:Shazam|King Shazam | brute | Dark magical lightning strikes = lightning #b76cff rain sky
dc:Black Adam | brute | Living lightning bolts = lightning rain sky
dc:Green Arrow | arrow #7dff6a rain
dc:Black Canary | hand | Canary Cry sonic blast = sonic pose:roar
dc:Hawkgirl | blade | Nth-metal mace strikes = smash #ffd25a fin:slam
dc:Hawkman | blade | Nth-metal mace bludgeoning = smash #ffd25a fin:slam | AERIAL dive charges = swoop #ffd25a
dc:Zatanna | spell | Backwards spellcasting => Tlobrednuht dna gninthgil = lightning #c9a0ff rain sky @ https://dc.com/blog/2025/02/20/daer-siht-tsil-zatanna-s-ten-most-iconic-spells
dc:Doctor Fate | spell #ffd25a | Magic of Order = rune #ffd25a
dc:John Constantine | spell #ffb347 | Occult ritual casting = spell #ffb347 | Protective ward = rune #ffb347
dc:Swamp Thing | vines | Plant manipulation and growth = vines
dc:Swamp Thing|Parliament of Trees Swamp Thing | vines | Green Dominion = vines #7dff6a
dc:The Atom (Ray Palmer) | hand
dc:Firestorm | fire | Nuclear energy blasts => Fusion Blast = beam #ff8a2a pose:palm @ https://segmentnext.com/injustice-2-moves-list-combos-characters/
dc:Plastic Man | whip #ff5a5a
dc:Mister Miracle | hand
dc:Big Barda | blade | Mega-Rod energy blasts = beam #ffd25a pose:aim
dc:Booster Gold | beam #ffd25a | Energy wrist blasts = beam #ffd25a pose:aim | Force field projection = orb #ffd25a pose:palm
dc:Blue Beetle (Jaime Reyes) | beam #6fc4ff pose:aim | Scarab plasma cannons = beam #6fc4ff pose:aim | Sonic disruption blasts = sonic #6fc4ff pose:aim
dc:Blue Beetle (Jaime Reyes)|Khaji Da Full-Control Beetle | beam #6fc4ff pose:aim | Unrestricted plasma barrages = beam #6fc4ff pose:aim rain
dc:Red Tornado | wind | High-speed wind blasts = wind pose:both | Cyclonic vortex = wind pose:swirl
dc:Captain Atom | beam #dfe7f2 | Quantum energy blasts = beam #ffe08a pose:palm | Energy bomb = orb #ffe08a
dc:Vixen | beast | Electric control => Electric eel shock = lightning #ffd25a pose:both @ https://hero.fandom.com/wiki/Vixen
dc:Supergirl (Kara Zor-El) | hand | Heat vision = eyebeam
dc:Supergirl (Kara Zor-El)|Red Lantern Supergirl | brute | Acidic plasma vomit = flame #ff3d3a pose:roar
dc:Power Girl | hand | Heat Vision = eyebeam | Supersonic tackle = blitz #ffffff
dc:Starfire | beam #7dff6a | All-out starbolt energy release = cosmic #7dff6a pose:both rain
dc:Raven | shadow | Dark Magic Blasts = shadow | Empathic healing = beam #b79bff
dc:Raven|White Raven | beam #ffffff | Holy Light Projection = beam #ffffff pose:both
dc:Raven|The Unkindness | shadow | Unkindness Unbound = shadow rain
dc:Beast Boy | beast
dc:Beast Boy|Starro Beast Boy | beast | Mass mind control propagation = mind #7dff6a
dc:Nightwing | hand
dc:Robin (Damian Wayne) | blade
dc:Red Robin (Tim Drake) | hand
dc:Red Hood | gun
dc:Batgirl (Barbara Gordon) | hand
dc:Batwoman | hand
dc:Cassandra Cain | hand
dc:Catwoman | whip
dc:Harley Quinn | hand
dc:Huntress | arrow #c9a0ff
dc:Alfred Pennyworth | fists
dc:Alfred Pennyworth|The Outsider | grip | Telekinetic menace = grip
dc:Lucius Fox | fists
dc:Commissioner James Gordon | gun
dc:Commissioner James Gordon|Batman (Superheavy) | brute | Rookie suit rocket launchers = missile rain
dc:Joker | gun | Joker toxin = toxin #7dff6a | Exploding cigar = orb #ff8a2a pose:toss
dc:Joker|Emperor Joker | reality | Emperor Joker Reality Prank = reality
dc:Lex Luthor | brute | Warsuit plasma blasts = beam #7dff5a pose:palm
dc:Lex Luthor|Apex Lex | brute | Cosmic energy blasts => Kryptonite daggers = blade #7dff5a @ https://www.cbr.com/lex-luthor-just-destroyed-the-deadliest-justice-league-single-handed/
dc:Lex Luthor|Superman-Lex in Apokolips Armor | brute | Apokoliptian plasma fire = fire pose:palm
dc:Darkseid | brute | Omega Beams = eyebeam #ff3d3a
dc:Darkseid|Infinite Frontier Darkseid | brute | Omega Dominion = eyebeam #ff3d3a
dc:Doomsday | brute | Adaptive brutal force => Earth Shake = quake @ https://www.gamepressure.com/injusticegodsamongus/doomsday/z24dfd | Charging tackle = smash
dc:Brainiac | beam #b76cff | City shrinking and bottling beam = beam #b76cff sky
dc:General Zod | hand | Heat vision = eyebeam
dc:Bizarro | brute | Flame breath = flame pose:roar
dc:Deathstroke | blade
dc:Deathstroke|Godkiller Deathstroke | blade #8fe0ff | Godkiller sword strikes = blade #8fe0ff
dc:Reverse-Flash (Eobard Thawne) | blitz #ff4d4d | Negative Speed Force lightning = lightning #ff4d4d pose:toss
dc:Zoom (Hunter Zolomon) | blitz | Time-dilation punches = blitz | Sonic boom shockwave = sonic pose:both
dc:Sinestro | construct #ffd25a | Yellow hard-light constructs = construct #ffd25a
dc:Sinestro|White Lantern Sinestro | beam #ffffff | White Spectrum = beam #ffffff pose:both
dc:Sinestro|Parallax Sinestro | construct #ffd25a | Energy projection => Fear casting = shadow #ffd25a @ https://en.wikipedia.org/wiki/Parallax_(character)
dc:Atrocitus | brute | Rage plasma vomit => Napalm Vomit = flame #ff3d3a pose:roar @ https://segmentnext.com/injustice-2-moves-list-combos-characters/
dc:Larfleeze | construct #ff9a2e | Orange light construct army generation = swarm #ff9a2e rain
dc:Saint Walker | beam #6fb8ff | Blue light energy blasts = beam #6fb8ff pose:palm | Blue light restoration = beam #6fb8ff pose:both
dc:Black Manta | eyebeam #ff4d4d | Helmet optic laser blasts = eyebeam #ff4d4d
dc:Ocean Master | blade | Trident energy projection => Magical lightning bolts = lightning #7fd8ff pose:aim @ https://comicvine.gamespot.com/ocean-master/29-3758/
dc:Cheetah | beast | Feral claw slashing = claw
dc:Ares (DC) | blade | God of War strike = blade #ff5a5a
dc:Circe | spell #c58bff | Beast transmutation spells = spell #c58bff
dc:Giganta | brute | Giant-scale physical strikes => Bone-crushing grip = smash fin:slam @ https://en.wikipedia.org/wiki/Giganta
dc:Solomon Grundy | brute | Brute force strikes => Grave Digger = smash fin:slam @ https://www.gamerevolution.com/?p=60129
dc:Poison Ivy | vines | Pheromone Mind Control => Kiss of Death = toxin #7dff6a pose:palm @ https://segmentnext.com/injustice-2-moves-list-combos-characters/
dc:Mr. Freeze | ice pose:aim | Ice wall creation = ice pose:aim
dc:Riddler | fists
dc:Penguin | gun | Flamethrower Umbrella = flame pose:aim
dc:Bane | brute | Venom-pumped strikes => Venom Uppercut = smash #7dff6a fin:uppercut @ https://segmentnext.com/injustice-2-moves-list-combos-characters/
dc:Ra's al Ghul | blade
dc:Talia al Ghul | blade
dc:Scarecrow | blade | Fear toxin gas dispersal => Fear Toxin = toxin #ffb347 @ https://segmentnext.com/injustice-2-moves-list-combos-characters/
dc:Clayface | brute
dc:Killer Croc | beast
dc:Two-Face | gun
dc:Deadshot | gun rain
dc:Peacemaker | gun | Sonic blast projection via helmet = sonic pose:gaze
dc:Amanda Waller | gun
dc:Superboy (Conner Kent) | hand | Telekinetic force blasts = sonic #9fd8ff pose:both
dc:Jon Kent | hand | Heat vision beams = eyebeam
dc:Krypto | beast | Super-bark shockwaves = sonic pose:roar
dc:Lobo | brute | Brutal hand-to-hand combat => Chain pull = whip #cfd8e3 @ https://www.gamepressure.com/injusticegodsamongus/lobo/zed62b
dc:Etrigan | flame | Mystical energy blasts => Hellfire = flame pose:roar @ https://en.wikipedia.org/wiki/Etrigan
dc:Trigon | fire #ff3d3a | Azarathic soul power => Soul devouring = drain #ff3d3a @ https://en.wikipedia.org/wiki/Sons_of_Trigon
dc:Anti-Monitor | beam #c9a0ff | Antimatter wave = beam #c9a0ff pose:both
dc:The Spectre | fire #7dff9a | Spectral judgment = fire #7dff9a pose:both
dc:Mister Mxyzptlk | reality | Fifth-dimensional revision = reality
dc:Doctor Manhattan | reality #6fc4ff pose:palm | Matter reconstitution = reality #6fc4ff pose:palm
dc:Lucifer Morningstar | beam #ffe9a8 | Creation-shaping will = reality #ffe9a8
dc:Dream of the Endless | shadow #c9b8ff | Dream manifestation = shadow #c9b8ff pose:toss
dc:Death of the Endless | shadow #c9c9d6 | The Endless presence = shadow #c9c9d6
dc:Perpetua | cosmic #c58bff | Multiversal creation surge = cosmic #c58bff pose:both
dc:Static | lightning #b79bff | Ball lightning = orb #b79bff pose:toss
dc:Black Lightning | lightning #6fc4ff | Bioelectric lightning bolts = lightning #6fc4ff rain
dc:King Shark | beast | Crushing bite = claw fin:pounce
dc:Killer Frost | ice | Ice bolt projection = ice rain
dc:Captain Cold | ice pose:aim | Absolute zero cold beam = beam #a8ecff pose:aim
dc:Gorilla Grodd | brute | Mind control and telepathic domination => Mind Control = mind @ https://segmentnext.com/injustice-2-moves-list-combos-characters/
dc:Kilowog | construct | Green Lantern construct barrage = orb #5dff7a rain | Hard-light restraint = construct pose:grip
dc:Kilowog|Dark Lantern | shadow #5dff7a | Dark Lantern’s revenge = shadow #5dff7a
// Middle-earth (every identity, 2026-12-27)
lotr:Frodo Baggins | blade #9fd8ff
lotr:Samwise Gamgee | fists
lotr:Meriadoc Brandybuck | blade | Westernesse blade thrust = blade
lotr:Peregrin Took | blade
lotr:Bilbo Baggins | blade #9fd8ff
lotr:Gollum (Sméagol) | beast
lotr:Gollum (Sméagol)|Sméagol (Before the Ring) | fists
lotr:Gandalf | spell #ffffff | Wizard's fire and staff = fire pose:aim
lotr:Gandalf|Gandalf the White | spell #ffffff | White Wizard Return = beam #ffffff pose:aim
lotr:Gandalf|Olórin (Uncloaked Maia) | beam #ffffff | Unveiled Maia = cosmic #ffffff pose:both
lotr:Saruman | spell #ffffff | Voice and wizardry = sonic #ffffff pose:roar
lotr:Saruman|Saruman of Many Colours | spell | Voice compulsion = sonic #ff8fd8 pose:roar
lotr:Radagast | spell #c8e06a | Nature-based cleansing spells and light… => The tongues of birds = swarm #c8a06a rain @ https://en.wikipedia.org/wiki/Radagast
lotr:Aragorn | blade
lotr:Boromir | blade
lotr:Faramir | arrow rain
lotr:Denethor II | fists
lotr:Arwen Undómiel | blade | Invocation of river torrents and water… => Flood of Bruinen = water pose:call @ https://tolkiengateway.net/wiki/Ford_of_Bruinen
lotr:Elrond | blade | River-control spells => Flood of Bruinen = water pose:call @ https://tolkiengateway.net/wiki/Ford_of_Bruinen | Healing arts = beam #dfffe0
lotr:Galadriel | beam #ffffff | Magical fortress demolition => Fall of Dol Guldur = quake #ffffff @ https://tolkiengateway.net/wiki/Fall_of_Dol_Guldur | Elven defensive wards and enchantments = orb #ffffff pose:palm
lotr:Celeborn | arrow
lotr:Legolas | arrow rain
lotr:Gimli | blade
lotr:Thranduil | blade
lotr:Glorfindel | blade #ffe9a8 | Elven blade mastery => Duel at Cirith Thoronath = blade #ffe9a8 @ https://www.tolkiengateway.net/wiki/Glorfindel
lotr:Círdan the Shipwright | blade
lotr:Gil-galad | blade #9fd8ff | Spear thrusts with Aeglos = blade #9fd8ff
lotr:Celebrimbor | arrow
lotr:Isildur | blade
lotr:Elendil | blade | Sword strikes with Narsil = blade #ffe9a8
lotr:Anárion | blade
lotr:Théoden | blade
lotr:Éowyn | blade
lotr:Éomer | blade
lotr:Helm Hammerhand | fists
lotr:Helm Hammerhand|Wraith of the Hornburg | fists | Blow out of the snow = smash #e8f4ff fin:hook | Silent stalk past the pickets = shadow #dfefff
lotr:Héra | blade
lotr:Lurtz | throw rain
lotr:Wulf | blade
lotr:Fréaláf Hildeson | blade
lotr:Olwyn | blade
lotr:Haleth | blade
lotr:Háma | blade
lotr:Freca | fists
lotr:General Targg | fists
lotr:Lord Thorne | blade
lotr:Shank | blade
lotr:Wrot | fists
lotr:Gríma Wormtongue | fists
lotr:Treebeard | brute | Arboreal crushing and smashing = smash #a5d36a fin:slam | Hurled masonry = quake pose:lift rain
lotr:Quickbeam | brute | Rending masonry and metal with giant… => Breaking of Isengard = quake pose:lift rain @ https://irc.tolkiengateway.net/wiki/Battle_of_Isengard
lotr:Sauron | brute | Dark Lord's might = smash #ff8a2a fin:slam
lotr:Sauron|Annatar, Lord of Gifts | beam #ffe9a8
lotr:Sauron|Sauron with the One Ring | brute | Dominion of the One = shadow #ff8a2a
lotr:Witch-king of Angmar | blade | Morgul-blade strike = blade #9fffd0
lotr:Khamûl the Easterling | blade | Black breath induction = shadow #8a8a9a pose:roar
lotr:Mouth of Sauron | blade | Dark sorcery and command of foul creatures = shadow
lotr:Shelob | beast | Paralyzing stinger venom = toxin
lotr:Durin's Bane | whip #ff8a2a | Fiery whip strikes = whip #ff8a2a | aura of fear and shadow = shadow #ff8a2a
lotr:Smaug | flame | Torrents of dragon-fire = fire rain pose:roar
lotr:Gwaihir | swoop
lotr:Thorondor | swoop | Talon strikes = claw | Areal dive attacks => Swoop on Morgoth = swoop @ https://tolkiengateway.net/wiki/Fall_of_Fingolfin
lotr:Landroval | swoop
lotr:Thorin Oakenshield | blade
lotr:Balin | blade
lotr:Dwalin | blade
lotr:Dáin II Ironfoot | blade
lotr:Glóin | blade
lotr:Bard the Bowman | arrow
lotr:Beorn | brute
lotr:Beorn|Beorn (Bear Form) | beast | Colossal paw swipes = claw | Trampling charge = stomp
lotr:Azog | blade
lotr:Bolg | blade
lotr:Uglúk | blade
lotr:Shagrat | blade
lotr:Gorbag | blade
lotr:Troll Chieftain | brute
lotr:Morgoth (Melkor) | brute | Primordial corruption => Grond = quake #ff8a2a @ https://tolkiengateway.net/wiki/Grond_(Hammer_of_the_Underworld)
lotr:Morgoth (Melkor)|Melkor Unbound | brute | First Dark Power => Destruction of the Two Lamps = fire #ff6a3a rain sky @ https://en.wikipedia.org/wiki/Valar
lotr:Ungoliant | beast | Energy and light draining venom = drain #c9c9ff
lotr:Fëanor | blade #ff8a2a | Swordsmanship with his own blade => Spirit of Fire = blade #ff8a2a @ https://encyclopedia-of-arda.com/s/spiritoffire.html
lotr:Fingolfin | blade #cfe8ff | Swordsmanship with Ringil => Seven wounds of Morgoth = blade #cfe8ff @ https://tolkiengateway.net/wiki/Fall_of_Fingolfin
lotr:Finwë | blade
lotr:Finarfin | blade
lotr:Maedhros | blade
lotr:Maglor | blade
lotr:Celegorm | arrow
lotr:Caranthir | blade
lotr:Curufin | blade
lotr:Amrod | arrow
lotr:Amras | arrow
lotr:Finrod Felagund | blade | Songs of Power = notes
lotr:Turgon | blade
lotr:Aredhel | arrow
lotr:Idril Celebrindal | blade
lotr:Tuor | blade | Axe strikes with Dramborleg = blade
lotr:Eärendil | blade | Radiant light emission from the Silmaril = beam #ffffff pose:both
lotr:Elwing | arrow
lotr:Dior Eluchíl | blade
lotr:Lúthien Tinúviel | notes | Song of enchantment and sleep = notes #b79bff | Tending Beren’s wound = beam #dfffe0
lotr:Beren Erchamion | blade
lotr:Húrin Thalion | blade | Heavy battle-axe strikes = blade
lotr:Túrin Turambar | blade #8a8a9a | Swordsmanship with Gurthang => Glaurung's Bane = blade #b8c4d8 @ https://tolkiengateway.net/wiki/Gurthang
lotr:Nienor Níniel | blade
lotr:Thingol | blade
lotr:Melian | orb #b79bff pose:palm | Spellcasting => Girdle of Melian = orb #b79bff pose:palm @ https://tolkiengateway.net/wiki/Girdle_of_Melian
lotr:Beleg Cúthalion | arrow rain
lotr:Mablung | blade
lotr:Huan the Hound | beast | Fang and claw combat = claw fin:pounce
lotr:Carcharoth | beast | Crushing bite = claw fin:pounce
lotr:Glaurung | flame | Torrential fire-breath = flame pose:roar | Hypnotic serpent gaze ("the glamour of Glaurung") = mind #ffd25a pose:gaze
lotr:Ancalagon the Black | flame | Devastating dragon-fire = fire rain sky pose:roar
lotr:Gothmog (Lord of Balrogs) | blade #ff8a2a | Command of fire and shadow = fire
lotr:Ecthelion of the Fountain | blade #9fd8ff | Helmet-spike ramming attack = smash #9fd8ff
lotr:Ar-Pharazôn | blade
lotr:Tar-Míriel | arrow
lotr:Amandil | blade
lotr:Tar-Palantir | blade
lotr:Tar-Aldarion | blade
lotr:Manwë | wind | Lord of Winds = wind pose:call
lotr:Varda (Elbereth) | cosmic #cfe8ff | Star-kindling light = cosmic #cfe8ff rain sky
lotr:Ulmo | water | Oceanic command = water pose:call
lotr:Aulë | brute | Earthcraft shaping = quake
lotr:Yavanna | vines | Spellcasting => Song of the Two Trees = vines #ffe9a8 @ https://en.wikipedia.org/wiki/Valar
lotr:Námo (Mandos) | shadow | Spellcasting => Doom of Mandos = shadow @ https://en.wikipedia.org/wiki/Valar
lotr:Vairë | web #dfe7ff | Spellcasting => Tapestries of Vairë = web #dfe7ff @ https://en.wikipedia.org/wiki/Valar
lotr:Irmo (Lórien) | mind #9fb4ff | Spellcasting => Visions and Dreams = mind #9fb4ff @ https://en.wikipedia.org/wiki/Valar
lotr:Estë | beam #dfffe0 | Spellcasting => Gift of rest = beam #dfffe0 @ https://en.wikipedia.org/wiki/Valar
lotr:Nienna | water | Spellcasting => Tears of Nienna = water rain sky @ https://en.wikipedia.org/wiki/Valar
lotr:Oromë | arrow | Mastery of bow = arrow rain
lotr:Vána | vines #ffb0d0 | Spellcasting => Springing flowers = vines #ffb0d0 @ https://en.wikipedia.org/wiki/Valar
lotr:Tulkas | brute | Champion of the Valar => Fist of Tulkas = smash #ffd25a fin:hook @ https://en.wikipedia.org/wiki/Valar | Overwhelming physical tackling => Wrestling = smash #ffd25a fin:slam @ https://en.wikipedia.org/wiki/Valar
lotr:Nessa | blitz #dfffe0
lotr:Ossë | water | Summoning violent tempests and massive… => Storms of Ossë = water rain sky @ https://tolkiengateway.net/wiki/Oss%C3%AB
lotr:Uinen | water | Water manipulation => Wrath of Uinen = water pose:call @ https://tolkiengateway.net/wiki/Uinen
lotr:Arien | fire #ffd25a | Maia spirit of fire who steers the vessel… => Naked flame = fire #ffd25a pose:both @ https://www.tolkiengateway.net/wiki/Arien
lotr:Tilion | beam #dfe7ff | Celestial illumination = beam #dfe7ff pose:both
// Pokémon (every identity, 2026-12-27)
pokemon:Bulbasaur | vines | Solar Beam = beam #d8ff7a pose:roar
pokemon:Ivysaur | vines | Solar Beam => Razor Leaf = swarm #7ad86a rain @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Venusaur | vines | Solar Beam = beam #d8ff7a pose:roar
pokemon:Venusaur|Mega Venusaur | vines | Solar Beam = beam #d8ff7a pose:roar
pokemon:Venusaur|Gigantamax Venusaur | vines | Solar Beam = beam #d8ff7a pose:roar | Petal Blizzard = swarm #ff8fd8 rain sky
pokemon:Charmander | beast | Flamethrower = flame pose:roar
pokemon:Charmeleon | beast | Flamethrower = flame pose:roar
pokemon:Charizard | beast | Flamethrower = flame pose:roar
pokemon:Charizard|Mega Charizard X | flame #5aa8ff pose:roar | Dragon Flame => Flare Blitz = blitz #5aa8ff @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Charizard|Mega Charizard Y | flame pose:roar | Solar Inferno => Blast Burn = fire rain sky @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Charizard|Gigantamax Charizard | flame pose:roar | Flamethrower = flame pose:roar
pokemon:Squirtle | water pose:roar | Water Gun = water pose:roar
pokemon:Wartortle | water pose:roar | Water Gun = water pose:roar
pokemon:Blastoise | water | Water Gun = water | Surf = water rain
pokemon:Blastoise|Mega Blastoise | water | Flash Cannon = beam #dfe7ff
pokemon:Blastoise|Gigantamax Blastoise | water | Water Spout = water rain sky
pokemon:Caterpie | web pose:roar
pokemon:Metapod | beast
pokemon:Butterfree | wind | Sleep Powder = toxin #7ad86a
pokemon:Butterfree|Gigantamax Butterfree | wind | G-Confuse Ray => G-Max Befuddle = toxin #ffe04a @ https://pokemondb.net/move/g-max-befuddle
pokemon:Weedle | beast
pokemon:Kakuna | beast
pokemon:Beedrill | blade
pokemon:Beedrill|Mega Beedrill | blade
pokemon:Pidgey | swoop | Sand-Attack = swarm #d8b87a
pokemon:Pidgeotto | swoop | Sand-Attack = swarm #d8b87a
pokemon:Pidgeot | swoop | Gust = wind
pokemon:Pidgeot|Mega Pidgeot | swoop | Hurricane = wind pose:call
pokemon:Rattata | beast | Ice control => Hyper Fang = claw fin:pounce @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Raticate | beast | Ice control => Super Fang = claw fin:pounce @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Spearow | swoop
pokemon:Fearow | swoop
pokemon:Ekans | beast
pokemon:Arbok | beast | Fire control => Gunk Shot = toxin #b06ad8 pose:roar @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Pikachu | lightning | Thunderbolt => Thunder = lightning pose:call @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Pikachu|Gigantamax Pikachu | lightning | Max Lightning = lightning rain sky
pokemon:Pikachu|Partner Pikachu | lightning | Zippy Zap = blitz #ffe04a
pokemon:Raichu | lightning | Thunderbolt = lightning
pokemon:Raichu|Alolan Raichu | lightning | Thunderbolt = lightning
pokemon:Sandshrew | beast | Sand-Attack = swarm #d8b87a | Dig = quake
pokemon:Sandshrew|Alolan Sandshrew | beast | Ice Ball = spin #a8ecff
pokemon:Sandslash | beast | Earthquake = quake
pokemon:Sandslash|Alolan Sandslash | beast | Icicle Crash = ice rain sky | Blizzard = ice rain sky
pokemon:Nidoran♀ | beast | Ice control => Double Kick = smash fin:flykick @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Nidorina | beast | Ice control => Poison Fang = claw #b06ad8 fin:pounce @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Nidoqueen | brute | Earth Power = quake
pokemon:Nidoran♂ | beast | Ice control => Horn Attack = smash fin:pounce @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Nidorino | beast | Ice control => Poison Jab = smash #b06ad8 fin:pounce @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Nidoking | brute | Earthquake = quake
pokemon:Clefairy | hand | Metronome = cosmic #ffb0e0 pose:both | Moonlight = beam #fff3d0
pokemon:Clefable | hand | Psychic = mind #ff8fd8
pokemon:Vulpix | flame pose:roar | Flamethrower = flame pose:roar
pokemon:Vulpix|Alolan Vulpix | ice pose:roar | Ice Beam = beam #a8ecff pose:roar | Blizzard = ice rain sky
pokemon:Ninetales | flame pose:roar | Flamethrower = flame pose:roar
pokemon:Ninetales|Alolan Ninetales | ice pose:roar | Ice Beam = beam #a8ecff pose:roar
pokemon:Jigglypuff | hand | Sing = notes #ff8fd8
pokemon:Wigglytuff | hand | Fire control => Hyper Voice = sonic #ff8fd8 pose:roar @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Zubat | swoop | Confuse Ray = mind #ffd25a
pokemon:Golbat | swoop | Bite = claw fin:pounce
pokemon:Oddish | swarm #7ad86a
pokemon:Gloom | toxin | Stun Spore = toxin #ffd25a
pokemon:Vileplume | swarm #ff8fa0
pokemon:Paras | beast
pokemon:Parasect | beast
pokemon:Venonat | beast | Tackle = smash fin:pounce | Poison Powder = toxin #b06ad8
pokemon:Venomoth | wind | Psychic = mind #ff8fd8 | Poison Powder = toxin #b06ad8
pokemon:Diglett | beast | Earthquake = quake | Dig = quake
pokemon:Dugtrio | beast | Earthquake = quake | Dig = quake
pokemon:Meowth | beast | Electric control => Pay Day = orb #ffd25a pose:toss rain @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Meowth|Alolan Meowth | beast | Dark Pulse = shadow
pokemon:Meowth|Galarian Meowth | beast
pokemon:Meowth|Gigantamax Meowth | beast | G-Max Gold Rush = orb #ffd25a rain sky
pokemon:Persian | beast | Electric control => Slash = claw @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Psyduck | hand | Psychic = mind #ff8fd8
pokemon:Golduck | water | Confusion = mind #ff8fd8
pokemon:Mankey | fists | Electric control => Karate Chop = smash fin:cutDown @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Primeape | fists | Electric control => Rage Fist = smash #b08aff fin:hook @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Growlithe | beast | Flame Wheel = spin #ff8a2a
pokemon:Arcanine | beast | Flamethrower = flame pose:roar
pokemon:Poliwag | water pose:roar | Water Gun = water pose:roar | Hypnosis = mind
pokemon:Poliwhirl | water | Water Gun = water | Hypnosis = mind
pokemon:Poliwrath | fists | Waterfall = water pose:call
pokemon:Abra | mind #ff8fd8 | Psychic powers => Psychic = mind #ff8fd8 @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Kadabra | mind #ff8fd8 | Psychic = mind #ff8fd8
pokemon:Alakazam | mind #ff8fd8 | Psychic = mind #ff8fd8
pokemon:Alakazam|Mega Alakazam | mind #ff8fd8 | Expanded psychic blasts => Future Sight = grip #ff8fd8 pose:both @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Machop | fists | Fire control => Low Sweep = smash fin:sweep @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Machoke | fists | Fire control => Cross Chop = smash fin:cross @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Machamp | fists | Fire control => Dynamic Punch = combo fin:uppercut @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Machamp|Gigantamax Machamp | brute | G-Max Chi Strike = smash #ff8a2a fin:slam
pokemon:Bellsprout | vines | Vine Whip = whip #7ad86a
pokemon:Weepinbell | vines
pokemon:Victreebel | vines | Acid = toxin pose:roar
pokemon:Tentacool | whip #7ab8ff | Water Gun = water
pokemon:Tentacruel | whip #7ab8ff | Hydro Pump = water pose:both
pokemon:Geodude | fists | Fire control => Rock Throw = quake pose:lift rain @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Graveler | spin #c9a36a | Rollout = spin #c9a36a | Rock Slide = quake rain sky
pokemon:Golem | spin #c9a36a | Earthquake = quake
pokemon:Ponyta | stomp | Flame Wheel = spin #ff8a2a
pokemon:Rapidash | stomp | Fire Blast = fire
pokemon:Slowpoke | water pose:roar | Water Gun = water pose:roar | Yawn = mind #ffb0e0 pose:roar
pokemon:Slowbro | water | Water Gun = water
pokemon:Slowbro|Mega Slowbro | water | Psychic = mind #ff8fd8
pokemon:Slowbro|Galarian Slowbro | toxin | Psychic = mind #ff8fd8
pokemon:Magnemite | lightning | Thunder Shock = lightning
pokemon:Magneton | lightning | Thunderbolt = lightning
pokemon:Farfetch'd | blade
pokemon:Farfetch'd|Galarian Farfetch'd | blade
pokemon:Doduo | beast
pokemon:Dodrio | beast
pokemon:Seel | beast | Ice Beam = beam #a8ecff pose:roar
pokemon:Dewgong | beast | Ice Beam = beam #a8ecff pose:roar
pokemon:Grimer | toxin #b06ad8 | Fire control => Sludge = toxin #b06ad8 @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Muk | toxin #b06ad8 | Sludge Bomb = toxin #b06ad8
pokemon:Muk|Alolan Muk | toxin | Bite = claw fin:pounce
pokemon:Shellder | beast | Water Gun = water pose:roar
pokemon:Cloyster | ice | Icicle Spear = ice rain
pokemon:Gastly | shadow | Hypnosis = mind
pokemon:Haunter | shadow | Lick = whip #ff8fa0
pokemon:Gengar | shadow | Shadow Ball = orb #8a5ad8
pokemon:Gengar|Mega Gengar | shadow | Shadow Trap => Shadow Ball = orb #8a5ad8 pose:both @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Gengar|Gigantamax Gengar | shadow | G-Max Terror = shadow pose:roar
pokemon:Onix | brute
pokemon:Drowzee | mind | Hypnosis = mind
pokemon:Hypno | mind | Psychic = mind #ff8fd8 | Hypnosis = mind
pokemon:Krabby | beast | Vice Grip = claw
pokemon:Kingler | beast | Water Gun = water
pokemon:Kingler|Gigantamax Kingler | beast | G-Max Foam Burst = water #dff6ff rain sky
pokemon:Voltorb | lightning | Thunderbolt = lightning
pokemon:Electrode | lightning | Thunderball => Electro Ball = orb #ffe04a @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Exeggcute | orb #fff3d0 pose:toss rain as:egg | Confusion = mind #ff8fd8
pokemon:Exeggutor | grip #ff8fd8 | Psychic = mind #ff8fd8 | Egg Bomb = orb #fff3d0 pose:toss rain as:egg
pokemon:Exeggutor|Alolan Exeggutor | brute
pokemon:Cubone | blade | Earthquake = quake
pokemon:Marowak | blade | Fire control => Bonemerang = throw #fff3d0 @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Marowak|Alolan Marowak | blade | Flame Wheel = spin #7ad8a0
pokemon:Hitmonlee | fists | Fire control => High Jump Kick = smash fin:flykick @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Hitmonchan | fists | Fire Punch = smash #ff8a2a fin:cross
pokemon:Lickitung | whip #ff8fa0 | Fire control => Power Whip = whip #ff8fa0 @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Koffing | toxin #b06ad8 | Sludge = toxin #b06ad8
pokemon:Weezing | toxin #b06ad8 | Fire control => Sludge Bomb = toxin #b06ad8 @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Rhyhorn | beast | Take Down = smash fin:pounce
pokemon:Rhydon | brute | Earthquake = quake
pokemon:Chansey | hand | Fire control => Egg Bomb = orb #fff3d0 pose:toss rain as:egg @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Tangela | vines
pokemon:Kangaskhan | fists | Fire control => Dizzy Punch = combo fin:hook @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Kangaskhan|Mega Kangaskhan | fists
pokemon:Horsea | water pose:roar | Water Gun = water pose:roar | Smokescreen = toxin #6a6a78 pose:roar
pokemon:Seadra | water pose:roar | Water Gun = water pose:roar | Smokescreen = toxin #6a6a78 pose:roar
pokemon:Goldeen | beast | Waterfall = water pose:call
pokemon:Seaking | beast | Waterfall = water pose:call
pokemon:Staryu | spin #ffd25a | Water Gun = water
pokemon:Starmie | spin #b06ad8 | Ice Beam = beam #a8ecff | Surf = water rain
pokemon:Mr. Mime | hand | Psychic = mind #ff8fd8 | Light Screen = orb #ffe9a8 pose:palm
pokemon:Scyther | blade | X-Scissor = blade #7ad86a
pokemon:Jynx | ice | Ice Punch = smash #a8ecff fin:hook
pokemon:Electabuzz | fists | Thunder Punch = smash #ffe04a fin:cross
pokemon:Magmar | flame pose:roar | Flamethrower = flame pose:roar | Smokescreen = toxin #6a6a78 pose:roar
pokemon:Pinsir | beast
pokemon:Pinsir|Mega Pinsir | beast
pokemon:Tauros | beast | Fire control => Raging Bull = smash fin:pounce @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Magikarp | beast
pokemon:Gyarados | beast | Waterfall = water pose:roar
pokemon:Gyarados|Mega Gyarados | beast | Waterfall = water pose:roar
pokemon:Lapras | ice pose:roar | Ice Beam = beam #a8ecff pose:roar | Surf = water rain
pokemon:Lapras|Gigantamax Lapras | ice pose:roar | Ice Beam = beam #a8ecff pose:roar
pokemon:Ditto | hand
pokemon:Eevee | beast
pokemon:Eevee|Gigantamax Eevee | beast | G-Max Cuddle = mind #ff8fb0
pokemon:Vaporeon | water pose:roar | Aurora Beam = beam #b8f0ff pose:roar | Acid Armor = water #8ad0ff
pokemon:Jolteon | lightning | Thunderbolt = lightning
pokemon:Flareon | flame pose:roar | Flamethrower = flame pose:roar
pokemon:Porygon | beam #ff8fb0 | Ice control => Tri Attack = beam #ffd25a @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Omanyte | water | Water Gun = water | Withdraw = spin #7ab8ff
pokemon:Omastar | water | Hydro Pump = water
pokemon:Kabuto | beast | Water Gun = water
pokemon:Kabutops | blade | Waterfall = water pose:call
pokemon:Aerodactyl | swoop | Fire control => Rock Slide = quake rain sky @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Aerodactyl|Mega Aerodactyl | swoop
pokemon:Snorlax | brute | Fire control => Body Slam = smash fin:slam @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Snorlax|Gigantamax Snorlax | brute | Giga Impact = blitz
pokemon:Articuno | ice | Ice Beam = beam #a8ecff pose:roar
pokemon:Zapdos | lightning | Thunder = lightning rain sky
pokemon:Moltres | fire | Flamethrower = flame pose:roar
pokemon:Dratini | beast | Wrap = grip #8ab8ff
pokemon:Dragonair | beast | Hyper Beam = beam #ffb04a pose:roar | Twister = wind
pokemon:Dragonite | brute | Hyper Beam = beam #ffb04a pose:roar
pokemon:Mewtwo | mind #b06ad8 | Psystrike => Shadow Ball = orb #8a5ad8 @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Mewtwo|Mega Mewtwo X | fists | Mega Psychic Combat => Aura Sphere = orb #5aa8ff @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Mewtwo|Mega Mewtwo Y | mind #b06ad8 | Mega Psychic Pressure => Psystrike = mind #b06ad8 pose:both @ https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv
pokemon:Mew | mind #ff8fd8 | Psychic = mind #ff8fd8
// Harry Potter (every identity, 2026-12-27)
harrypotter:Harry Potter | spell #ff5a4a | Expelliarmus = spell #ff5a4a
harrypotter:Harry Potter|Harry Potter with Elder Wand | spell #ff5a4a | Advanced shielding and repair charms => Shield Charm = orb #cfe8ff pose:palm @ https://harrypotter.fandom.com/wiki/Battle_of_Hogwarts
harrypotter:Hermione Granger | spell #ff5a4a | Stupefy = spell #ff5a4a
harrypotter:Ron Weasley | spell #ff5a4a | Wand combat hexes => Descendo = quake rain sky pose:aim @ https://harrypotter.fandom.com/wiki/List_of_spells
harrypotter:Albus Dumbledore | spell #ffd25a | Master duellist spellwork => Firestorm = fire pose:call @ https://harrypotter.fandom.com/wiki/List_of_spells
harrypotter:Albus Dumbledore|Dumbledore with Elder Wand | spell #ffd25a | Elder Wand Precision => Partis Temporus = fire pose:both @ https://harrypotter.fandom.com/wiki/List_of_spells | Massive kinetic repulsions => Piertotum Locomotor = quake @ https://harrypotter.fandom.com/wiki/List_of_spells
harrypotter:Lord Voldemort | spell #5aff7a | Killing Curse duelling => Avada Kedavra = spell #5aff7a @ https://www.harrypotter.com/features/ranked-most-significant-wizarding-world-duels
harrypotter:Lord Voldemort|Voldemort with Elder Wand | spell #5aff7a | Elder Wand Curse => Avada Kedavra = beam #5aff7a pose:aim @ https://www.harrypotter.com/features/ranked-most-significant-wizarding-world-duels | Massive destructive shockwaves => Cruciatus Curse = spell #ff5a4a rain @ https://harrypotter.fandom.com/wiki/Battle_of_Hogwarts
harrypotter:Severus Snape | spell #dfe7ff | Sectumsempra = spell #dfe7ff | Wound-healing countercurse = beam #ffd25a pose:aim
harrypotter:Severus Snape|Snape as Half-Blood Prince | spell #dfe7ff | Self-invented curses => Sectumsempra = spell #dfe7ff rain @ https://harrypotter.fandom.com/wiki/Battle_of_Hogwarts
harrypotter:Minerva McGonagall | spell #ffd25a | Statue animation => Piertotum Locomotor = quake @ https://harrypotter.fandom.com/wiki/List_of_spells
harrypotter:Minerva McGonagall|McGonagall (Animagus Cat) | beast
harrypotter:Rubeus Hagrid | brute | Raw physical striking => Throwing Macnair = smash fin:slam @ https://harrypotter.fandom.com/wiki/Battle_of_Hogwarts
harrypotter:Sirius Black | spell #ff5a4a | Duelling spells => Manacle conjuring = grip #b8c4d8 pose:aim @ https://harrypotter.fandom.com/wiki/Nonverbal_spell
harrypotter:Sirius Black|Sirius (Animagus Dog) | beast
harrypotter:Remus Lupin | spell #ff5a4a | Offensive and defensive duel spellcasting => Patronus Charm = beam #cfe8ff pose:aim @ https://harrypotter.fandom.com/wiki/Nonverbal_spell
harrypotter:Remus Lupin|Werewolf Remus Lupin | beast | Feral biting = claw fin:pounce | Overwhelming physical tackle = smash fin:pounce
harrypotter:James Potter | spell | Charm work => Levicorpus = grip #ffffff pose:aim @ https://harrypotter.fandom.com/wiki/List_of_spells
harrypotter:Lily Potter | spell #dfffe0 | Advanced charms and defensive magic => Patronus Charm = beam #cfe8ff pose:aim @ https://harrypotter.fandom.com/wiki/Lily_J._Potter
harrypotter:Neville Longbottom | spell #ff5a4a | Disarming Charm and Impediment Jinx… => Beheading Nagini = blade #ffe9a8 @ https://harrypotter.fandom.com/wiki/Battle_of_Hogwarts
harrypotter:Luna Lovegood | spell #ff5a4a | Stunning spells = spell #ff5a4a
harrypotter:Ginny Weasley | spell #ff5a4a | Bat-Bogey Hex = swarm #a08ad0 pose:aim
harrypotter:Fred Weasley | spell #ff8a2a | Standard defensive and offensive jinxes => Bewitched Snowballs = orb #ffffff pose:aim rain @ https://harrypotter.fandom.com/wiki/List_of_spells
harrypotter:George Weasley | spell #ff8a2a | Standard dueling hexes => Bewitched Snowballs = orb #ffffff pose:aim rain @ https://harrypotter.fandom.com/wiki/List_of_spells
harrypotter:Molly Weasley | spell #ff5a4a | Advanced offensive charmwork => Curse to the chest = spell #ff5a4a @ https://harrypotter.fandom.com/wiki/Battle_of_Hogwarts
harrypotter:Arthur Weasley | spell #ff5a4a | Standard wizarding duelling spells => Incendio = fire pose:aim @ https://harrypotter.fandom.com/wiki/List_of_spells
harrypotter:Percy Weasley | spell | Standard wand combat => Sea urchin jinx = spell #8a6ad8 @ https://harrypotter.fandom.com/wiki/Battle_of_Hogwarts
harrypotter:Bill Weasley | spell #ffd25a | Curse-breaking magic => Evanesco = spell #b8c4d8 @ https://harrypotter.fandom.com/wiki/List_of_spells
harrypotter:Charlie Weasley | spell #ff5a4a | Standard wand combat => Exploding Charm = fire pose:aim @ https://harrypotter.fandom.com/wiki/Charles_Weasley
harrypotter:Draco Malfoy | spell #5aff7a | Unforgivable Curses attempts => Everte Statum = spell #ffffff @ https://harrypotter.fandom.com/wiki/List_of_spells
harrypotter:Lucius Malfoy | spell #5aff7a | Wand dueling => Imperius Curse = mind #d8ff7a pose:aim @ https://harrypotter.fandom.com/wiki/Lucius_Malfoy
harrypotter:Narcissa Malfoy | spell | Standard wand magic => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:Bellatrix Lestrange | spell #ff5a4a | Cruciatus Curse = spell #ff5a4a
harrypotter:Rodolphus Lestrange | spell #ff5a4a | Cruciatus Curse = spell #ff5a4a
harrypotter:Barty Crouch Jr. | spell #5aff7a | Unforgivable Curses => Morsmordre = shadow #5aff7a pose:aim @ https://harrypotter.fandom.com/wiki/List_of_spells
harrypotter:Peter Pettigrew | spell #5aff7a | Dark curse execution => Incarcerous = grip #c9a36a pose:aim @ https://harrypotter.fandom.com/wiki/Nonverbal_spell
harrypotter:Peter Pettigrew|Scabbers (Animagus Rat) | beast
harrypotter:Regulus Black | spell #5aff7a | Wand-based spellcasting => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:Dolores Umbridge | spell #ff8fb0 | Suppression curses => Incarcerous = grip #ff8fb0 pose:aim @ https://harrypotter.fandom.com/wiki/List_of_spells
harrypotter:Kingsley Shacklebolt | spell #8ab8ff | Wand combat => Momentum-reversing spell = wind pose:aim @ https://harrypotter.fandom.com/wiki/Kingsley_Shacklebolt
harrypotter:Alastor Moody | spell #ff5a4a | Auror combat curses => Incarcerous = grip #c9a36a pose:aim @ https://harrypotter.fandom.com/wiki/Alastor_Moody
harrypotter:Nymphadora Tonks | spell #ff8fd8 | Stunning Spells = spell #ff5a4a | Shield Charms = orb #cfe8ff pose:palm
harrypotter:Aberforth Dumbledore | spell #8ab8ff | Duelling spells => Goat Patronus = beam #cfe8ff pose:aim @ https://harrypotter.fandom.com/wiki/Battle_of_Hogwarts
harrypotter:Gellert Grindelwald | spell #5aa8ff | Protego Diabolica = fire #5aa8ff pose:call
harrypotter:Gellert Grindelwald|Grindelwald with Elder Wand | spell #5aa8ff | Elder Wand-amplified destructive… => Tempest Jinx = lightning pose:aim @ https://harrypotter.fandom.com/wiki/Gellert_Grindelwald
harrypotter:Newt Scamander | spell #7ad8c0 | Summoning magical creatures = swarm pose:toss
harrypotter:Tina Goldstein | spell #8ab8ff | Standard wand-based spellcasting => Summoning Charm = grip #8ab8ff pose:aim @ https://harrypotter.fandom.com/wiki/Tina_Goldstein | Restraint and defensive charms => Shield Charm = orb #cfe8ff pose:palm @ https://harrypotter.fandom.com/wiki/Tina_Goldstein
harrypotter:Queenie Goldstein | spell #ffb0d0 | Non-verbal spellcasting => Legilimency = mind #ffb0d0 @ https://harrypotter.fandom.com/wiki/Queenie_Goldstein
harrypotter:Jacob Kowalski | fists
harrypotter:Credence Barebone | shadow #6a6a78 | Obscurus destructive energy wave = shadow #8a8a9a pose:both
harrypotter:Credence Barebone|Obscurial Credence | shadow #6a6a78 | Obscurus Burst = shadow #8a8a9a pose:roar
harrypotter:Leta Lestrange | spell #b08aff | Advanced wand casting => Circumrota = wind pose:aim @ https://harrypotter.fandom.com/wiki/List_of_spells
harrypotter:Theseus Scamander | spell #8ab8ff | Auror combat spells => Shield Charm = orb #cfe8ff pose:palm @ https://harrypotter.fandom.com/wiki/Theseus_Scamander
harrypotter:Yusuf Kama | spell #ff5a4a | Precision wand dueling => Disarming Charm = spell #ff5a4a @ https://harrypotter.fandom.com/wiki/Yusuf_Kama
harrypotter:Seraphina Picquery | spell #ffd25a | Spellcasting => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:Nagini | beast
harrypotter:Nagini|Nagini (Human Maledictus) | hand
harrypotter:Dobby | grip #8ad0ff | Wandless telekinetic blasts = grip #8ad0ff | defensive shockwaves = wind pose:palm
harrypotter:Kreacher | blade | House-elf innate magic => Stabbing at ankles and shins = blade fin:sweep @ https://harrypotter.fandom.com/wiki/Battle_of_Hogwarts
harrypotter:Winky | grip #ffb0d0 | Innate house-elf magic = grip #ffb0d0
harrypotter:Griphook | blade
harrypotter:Filius Flitwick | spell #ffd25a | Advanced charms => Protego Horribilis = orb #cfe8ff pose:both @ https://harrypotter.fandom.com/wiki/List_of_spells
harrypotter:Pomona Sprout | vines | Deploying Mandrakes = sonic #c9a36a pose:toss
harrypotter:Horace Slughorn | spell #7ad86a | Duelling spells => Freezing Charm = ice pose:aim @ https://harrypotter.fandom.com/wiki/List_of_spells
harrypotter:Sybill Trelawney | spell #b08aff | Non-verbal spells => Crystal balls = orb #dfe7ff pose:toss rain @ https://harrypotter.fandom.com/wiki/Sybill_Trelawney
harrypotter:Gilderoy Lockhart | spell #ffd25a | Memory Charm = mind #5aff7a pose:aim
harrypotter:Quirinus Quirrell | spell #b06ad8 | Jinxes and curses => Incarcerous = grip #c9a36a pose:palm @ https://harrypotter.fandom.com/wiki/Nonverbal_spell
harrypotter:Argus Filch | fists
harrypotter:Madam Poppy Pomfrey | spell #dfffe0 | Spellcasting => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:Madam Hooch | spell #ffe04a | Standard wand magic => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:Ollivander | spell #b8c4d8 | Spellcasting => Avis = swarm #ffe9a8 pose:aim @ https://harrypotter.fandom.com/wiki/Garrick_Ollivander
harrypotter:Rita Skeeter | spell #5aff7a | Standard wand charms => Fire-Making Spell = fire pose:aim @ https://harrypotter.fandom.com/wiki/Nonverbal_spell
harrypotter:Rita Skeeter|Rita Skeeter (Beetle Animagus) | beast
harrypotter:Cornelius Fudge | spell #7ad86a | Spellcasting => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:Rufus Scrimgeour | spell #ff5a4a | Advanced Auror combat spellcasting => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:Pius Thicknesse | spell #5aff7a | Dark magic enforcement => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:Amelia Bones | spell #8ab8ff | Advanced defensive and offensive law… => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:Cho Chang | spell #ff5a4a | Stunning spells = spell #ff5a4a
harrypotter:Cedric Diggory | spell #ffd25a | Transfiguration charms => Rock to dog spell = quake pose:aim @ https://harrypotter.fandom.com/wiki/Triwizard_Tournament
harrypotter:Fleur Delacour | spell #8ad0ff | Offensive jinxes => Bewitched sleep = mind #8ad0ff pose:aim @ https://harrypotter.fandom.com/wiki/Triwizard_Tournament
harrypotter:Viktor Krum | spell #ff5a4a | Wand dueling spells => Conjunctivitis Curse = spell #ffd25a @ https://harrypotter.fandom.com/wiki/Triwizard_Tournament
harrypotter:Karkaroff | spell #5aff7a | Dark arts incantations => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:Madame Maxime | spell #b08aff | Advanced spellcasting => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:Oliver Wood | spell #ff5a4a | Spellcasting => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:Seamus Finnigan | spell #ff8a2a | Pyrotechnics and explosive charms => Blowing up the Wooden Bridge = fire pose:aim rain @ https://harrypotter.fandom.com/wiki/Seamus_Finnigan
harrypotter:Dean Thomas | spell #ff5a4a | Standard dueling hexes => Stunning Spell = spell #ff5a4a @ https://harrypotter.fandom.com/wiki/Battle_of_Hogwarts
harrypotter:Lavender Brown | spell #ff8fd8 | Standard wand charms and hexes => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:Parvati Patil | spell #ff8fd8 | Wand-based offensive charms and jinxes => Petrificus Totalus = spell #dfe7ff @ https://harry-potter-compendium.fandom.com/wiki/Dueling
harrypotter:Padma Patil | spell #8ab8ff | Disarming Charms = spell #ff5a4a
harrypotter:Lee Jordan | spell #ff5a4a | Standard wand dueling charms => Slamming Yaxley down = grip #ff5a4a pose:aim @ https://harrypotter.fandom.com/wiki/Battle_of_Hogwarts
harrypotter:Pansy Parkinson | spell #5aff7a | Standard wand hexes => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:Vincent Crabbe | spell #ff5a4a | Fiendfyre curse = fire pose:aim rain
harrypotter:Gregory Goyle | spell #ff5a4a | Uncontrolled Fiendfyre curse = fire pose:aim
harrypotter:Salazar Slytherin | spell #5aff7a | Parseltongue = sonic #5aff7a pose:roar
harrypotter:Godric Gryffindor | spell #ff5a4a | Advanced medieval spellcasting => Sword of Gryffindor = blade #ff5a4a @ https://en.wikipedia.org/wiki/Godric_Gryffindor
harrypotter:Rowena Ravenclaw | spell #5aa8ff | Spellcasting => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:Helga Hufflepuff | spell #ffd25a | Spellcasting => Stunning Spell = spell #ff5a4a @ stand-in
harrypotter:The Grey Lady (Helena Ravenclaw) | wind
harrypotter:Nearly Headless Nick | hand
harrypotter:Bloody Baron | blade
harrypotter:Moaning Myrtle | water
harrypotter:Peeves | anvil
harrypotter:Basilisk | beast | Instant death gaze = beam #ffe04a pose:gaze
harrypotter:Aragog | beast | Mandible bite = claw fin:pounce
harrypotter:Buckbeak | swoop
harrypotter:Fawkes | swoop | Fire-flash dive attacks = blitz #ff8a2a | Phoenix tears = water
harrypotter:Norbert (Norberta) | beast | Fire breath = flame pose:roar
harrypotter:Hungarian Horntail | beast | Flamethrower breath = flame pose:roar
harrypotter:Thestral | swoop
harrypotter:Dementor | drain #b8c4d8 | Aura of despair = drain #b8c4d8
harrypotter:Hedwig | swoop
harrypotter:Crookshanks | beast
harrypotter:Niffler | beast
harrypotter:Bowtruckle (Pickett) | beast
harrypotter:Thunderbird (Frank) | swoop | Storm and lightning generation with wings = lightning rain sky
harrypotter:Zouwu | beast | Crushing physical blows = smash fin:pounce
harrypotter:Obscurus | shadow #6a6a78 | Destructive energy shockwaves = shadow #8a8a9a pose:roar | high-speed kinetic ramming = smash #8a8a9a
harrypotter:Fluffy | beast
// Anime (every identity, 2026-12-27)
anime:Goku | combo | Kamehameha = wave #6ab8ff pose:palm | Spirit Bomb = orb #8ad8ff pose:lift
anime:Goku|Great Ape | brute | Great Ape mouth energy wave = beam #ffb04a pose:roar | Giant stomps = stomp
anime:Goku|Super Saiyan | combo | Super Saiyan Kamehameha = wave #6ab8ff pose:palm | Dragon Fist = smash #ffd25a fin:uppercut
anime:Goku|Super Saiyan 4 | combo | Super Saiyan 4 Kamehameha = wave #ff5a4a pose:palm | Martial-arts rush = combo fin:spinkick
anime:Goku|Super Saiyan Blue | combo | God Kamehameha = wave #4ac8ff pose:palm | Blue Kaio-ken rush = blitz #ff6a5a
anime:Goku|Ultra Instinct | combo | Silver Dragon Flash = smash #dfe7ff fin:uppercut | Autonomous counters = combo #dfe7ff fin:spinkick
anime:Saitama | fists | Serious Punch = smash #ffffff fin:cross | Consecutive Normal Punches = combo fin:cross
anime:Satoru Gojo | combo | Hollow Purple = orb #b05aff pose:aim | Unlimited Void = mind #8ab8ff pose:temple
anime:Frieza | beam #ff5ad0 pose:aim | Death Ball = orb #ff9a3c pose:lift | Death Beam = beam #ff5ad0 pose:aim
anime:Frieza|Golden Frieza | beam #ffd25a pose:aim | Golden Death Beam = beam #ffd25a pose:aim | Death Ball = orb #ffd25a pose:lift
anime:Frieza|Black Frieza | beam #ff5ad0 pose:aim | Black Frieza strike = smash #b06cff fin:cross | Death Beam = beam #ff5ad0 pose:aim
anime:Ichigo Kurosaki | blade | Getsuga Tenshō = wave #6ab8ff pose:swirl | Zangetsu slashes = blade
anime:Ichigo Kurosaki|Bankai (Tensa Zangetsu) | blade | Black Getsuga Tenshō = wave #c03a4a pose:swirl | Tensa Zangetsu flurry = blade #c03a4a
anime:Ichigo Kurosaki|Vasto Lorde Ichigo | blade | Vasto Lorde Cero = beam #ff4a4a pose:roar | Feral sword strikes = blade #ff4a4a
anime:Ichigo Kurosaki|Mugetsu (Final Getsuga Tenshō) | blade | Mugetsu = shadow #8a8ab0 pose:aim | Final Getsuga strikes = wave #8a8ab0 pose:swirl
anime:Piccolo | beam #ffe45c | Special Beam Cannon = beam #ffb35a pose:aim | Hellzone Grenade = orb #ffe45c rain
anime:Piccolo|Orange Piccolo | fists | Orange Special Beam Cannon = beam #ffb35a pose:aim | Orange giant blows = smash #ffb35a fin:slam
anime:Tobi (Obito Uchiha) | hand | Kamui = reality #ff8a5a | Great Fireball = flame pose:roar
anime:Tobi (Obito Uchiha)|Ten-Tails Jinchūriki Obito | blade | Truth-Seeking Balls = orb #a8a8c8 rain | Six Paths staff = blade
anime:Hit | hand | Time-Skip strike = blitz #c58bff | Time Cage = reality #c58bff
anime:Jinbe | fists | Fish-Man Karate: Vagabond Drill = smash #6ab8ff fin:cross | Water current wave = water pose:palm
anime:Shenron | lightning pose:roar
anime:Koro-sensei | whip #ffe04a | Mach 20 tentacle strikes = whip #ffe04a | Complete Defense Form = orb #ffe9a8 pose:both
anime:Doraemon | hand | Air Cannon = wind pose:aim | Gadget from the pocket = missile
anime:Vegeta | combo | Final Flash = beam #ffe45c pose:both | Galick Gun = wave #c06aff pose:palm
anime:Vegeta|Super Saiyan | combo | Big Bang Attack = orb #8ad8ff pose:palm | Majin Final Explosion = cosmic #ffe45c pose:both
anime:Vegeta|Super Saiyan Blue (Evolved) | combo | Blue Final Flash = beam #4ac8ff pose:both | Final Explosion = cosmic #4ac8ff pose:both
anime:Vegeta|Ultra Ego | fists | Hakai energy strike = orb #b06cff pose:palm | Damage-fuelled surge = smash #b06cff fin:cross
anime:Vegeta|Super Saiyan 3 | combo | Super Saiyan 3 Galick Gun = wave #c06aff pose:palm | Long-haired rush = combo #ffe45c fin:hook
anime:Gohan | combo | Masenko = beam #ffe45c pose:palm | Kamehameha = wave #6ab8ff pose:palm
anime:Gohan|Super Saiyan 2 | combo | Father-Son Kamehameha = wave #6ab8ff pose:palm | Super Saiyan 2 rush = combo #ffe45c fin:uppercut
anime:Gohan|Ultimate Gohan | combo | Ultimate Kamehameha = wave #6ab8ff pose:palm | Masenko barrage = wave #ffe45c rain
anime:Gohan|Beast Gohan | combo | Beast Special Beam Cannon = beam #ff5a7a pose:aim | Beast rush = blitz #ff5a7a
anime:Cell | combo | Solar Kamehameha = wave #6ab8ff pose:palm | Perfect Barrier = orb #ffe45c pose:both
anime:Cell|Super Perfect Cell | combo | Super Perfect Kamehameha = wave #6ab8ff pose:palm | Instant Transmission strike = blitz #ffe45c
anime:Majin Buu | brute | Candy Beam = beam #ff8fd8 pose:aim | Rubber body slam = smash #ff8fd8 fin:slam
anime:Majin Buu|Super Buu | brute | Human Extinction Attack = beam #ff8fd8 rain sky | Absorption = grip #ff8fd8
anime:Majin Buu|Kid Buu | brute | Planet Burst = orb #ff8fd8 pose:lift | Vanishing teleport = blitz #ff8fd8
anime:Beerus | hand | Hakai = grip #b06cff pose:palm | Sphere of Destruction = orb #ff9a3c pose:lift
anime:Kurama | beast | Tailed Beast Ball = orb #9a4ae0 pose:roar | Nine-tail sweep = whip #e8702a
anime:Broly | brute | Gigantic Roar = sonic #7aff8a pose:roar | Vampa brawling = combo fin:slam
anime:Broly|Legendary Super Saiyan (Full Power) | brute | Eraser Cannon = orb #7aff5a pose:palm | Berserk rush = combo #7aff5a fin:slam
anime:Jiren | fists | Power Impact = orb #ff5a5a pose:palm | Invisible Eye Pressure = grip #ff8a8a pose:gaze
anime:Jiren|Full Power Jiren | fists | Full Power Energy Wave = wave #ff5a5a pose:palm | Power Impact barrage = orb #ff5a5a rain
anime:Future Trunks | blade | Shining Sword Attack = blade #8ad8ff | Burning Attack = orb #ffb04a pose:palm
anime:Future Trunks|Super Saiyan Rage | blade | Sword of Hope = blade #8ad8ff | Final Hope Slash = blade #8ad8ff
anime:Goku Black | combo | Black Kamehameha = wave #c05aff pose:palm | Ki blade = blade #ff8fd8
anime:Goku Black|Super Saiyan Rosé | blade #ff8fd8 | Violent Rage = blade #ff8fd8 | Divine Lasso = gun #ff8fd8 rain
anime:Android 18 | combo | Power Blitz = beam #ff8fd8 pose:palm | Infinite-stamina rush = combo fin:highkick
anime:Krillin | combo | Destructo Disc = throw #ffe45c | Scattering Bullet = wave #ffe45c rain
anime:Master Roshi | combo | Kamehameha = wave #6ab8ff pose:palm | Evil Containment Wave = wind pose:palm
anime:Master Roshi|MAX Power | fists | MAX Power Kamehameha = wave #6ab8ff pose:palm | Muscle-powered strikes = smash fin:cross
// Invincible (every identity, 2026-12-27)
invincible:Invincible | fists | Viltrumite haymaker barrage = combo #ffe04a fin:hook | Flying tackle into orbit = blitz #ffe04a
invincible:Invincible|Emperor Mark | fists | Emperor's sun-forged onslaught = combo #ffb04a fin:cross | Hurl into the sun = smash #ffb04a fin:uppercut
invincible:Omni-Man | fists | Viltrumite war-hardened pummeling = combo #ff6a5a fin:cross | Skyward slam = smash #ff6a5a fin:slam
invincible:Thragg | brute | Grand Regent's killing blows = combo fin:hook | Impaling strike = smash #ff4a4a fin:jab
invincible:Conquest | brute | Veteran's brutal combination = combo fin:slam | Cybernetic arm smash = smash #b8c4d8 fin:cross
invincible:Anissa | fists | Viltrumite ramming strike = blitz #dfe7ff | Overpowering grapple = smash fin:slam
invincible:Thaedus | fists | Ancient Viltrumite's blows = combo fin:cross | Planet-piercing dive = blitz #ffb04a
invincible:Kregg | fists | General's crushing assault = combo fin:slam | Shock charge = blitz #dfe7ff
invincible:Kid Omni-Man | fists | Half-Viltrumite flurry = combo fin:jab | Flying kick = smash fin:flykick
invincible:Atom Eve | beam #ff8fd8 | Matter-reshaping energy blast = beam #ff8fd8 pose:palm | Force-field bubble = orb #ff8fd8 pose:both
invincible:Allen the Alien | fists | Unopan champion haymakers = combo fin:hook | Coalition battle rush = blitz #ffb04a
invincible:Battle Beast | blade | Dornian mace and claw onslaught => Mace to the gut = smash fin:cutDown @ https://fictionhorizon.com/thragg-vs-battle-beast-who-won-the-fight-and-how/ | Fang bite = claw fin:pounce
invincible:Space Racer | gun #8fe8e0 | Infinity Ray = beam #8fe8e0 pose:aim | Hoverbike grapple line = blitz #ffb04a
invincible:The Immortal | fists | Centuries-trained strikes = combo fin:cross | Aerial tackle = blitz #ffe04a
invincible:Robot | beam #ffb04a pose:palm | Combat drone barrage = missile rain | Link-breaker pulse = beam #7dd8ff pose:palm
invincible:Rex Splode | throw #ff8a5a | Charged-object explosion = throw #ff8a5a | Thrown charged card = throw #ff8a5a rain
invincible:Dupli-Kate | fists | Duplicate dogpile = combo fin:slam | Mixed martial arts takedown = smash fin:sweep
invincible:Monster Girl | brute | Monster-form pummel = combo #7ad86a fin:slam | Ground slam = quake
invincible:Shrinking Ray | fists | Six-inch surprise strike = smash fin:uppercut | Inside-the-head attack = blitz #ffb04a
invincible:Black Samson | fists | Strongman haymaker = smash fin:hook | Leaping slam = smash fin:slam
invincible:Bulletproof | fists | Absorbed-impact punch = smash #8ab8ff fin:cross | Supersonic ram = blitz #8ab8ff
invincible:Darkwing | fists
invincible:War Woman | blade | Mace of the Other Realms = smash #ffd25a fin:cutDown | Graviton dive = blitz #ffd25a
invincible:Cecil Stedman | gun
invincible:Angstrom Levy | portal #7aff9a | Dimensional portal hurl = portal #7aff9a | Energy orbs = orb #7aff9a pose:palm rain
invincible:Dinosaurus | beast | Tyrant jaws = claw fin:pounce | Tail sweep = whip #ff6a5a
invincible:Powerplex | lightning pose:palm | Absorbed-energy discharge => Electrical discharges = lightning pose:both @ https://en.wikipedia.org/wiki/List_of_Invincible_characters | Bolt-propelled charge = blitz #ffe04a
invincible:Red Rush | combo | Supersonic blur strikes = blitz #ff5a4a | Rescue sprint = blitz #ff5a4a
invincible:Aquarus | water | Hydrokinetic water spheres = water rain | Supercavitating ram = smash #6ab8ff fin:cross
invincible:Martian Man | whip #7ad86a | Gorilla-form smash = smash #7ad86a fin:slam | Telepathic feint = mind #7ad86a
invincible:Green Ghost | hand | Phasing scramble = reality #7aff9a | Green cloud constructs = toxin #7aff9a
invincible:Darkwing II | throw | Shadowverse ambush = shadow | Explosive bolarang = throw #ff8a5a
invincible:Mauler Twins | brute | Twin energy-weapon volley = beam #7dff9a pose:aim rain | Mauler backhand = smash fin:hook
// The Boys
theboys:Homelander | fists | Heat vision = eyebeam #ff3b2a | Supersonic flying tackle = blitz #dfe7ff
theboys:Homelander|V-One Homelander | fists | V-One heat vision = eyebeam #ff5a2a | Living god's chokehold = grip #ffd23f
theboys:Billy Butcher | blade
theboys:Billy Butcher|Temp V Butcher | fists | Gold heat vision = eyebeam #ffc83a | Temp V haymaker = smash #ffc83a fin:cross
theboys:Billy Butcher|Compound V Butcher | fists | Tentacle lash = whip #2a2230 pose:lash | Tentacle-thrown car = throw #8d95a2
theboys:Hughie Campbell | hand
theboys:Hughie Campbell|Temp V Hughie | fists | Teleporting punch = portal #ffb347 fin:cross | Blink and grab = grip #ffb347
theboys:Starlight | fists | Light blast = beam #ffe9a0 pose:palm | Blinding glow = orb #fff6d8 pose:both
theboys:Mother's Milk | fists
theboys:Frenchie | gun | Homemade explosives = missile #ff8a2a pose:toss | Trick-trap grenade = missile #7de0ff pose:toss
theboys:Kimiko | fists | Bare-handed dismantling = combo fin:slam | Leaping takedown = blitz #e8e8f0
theboys:Kimiko|Irradiated Kimiko | fists | Radioactive chest blast = beam #ff9a4a pose:roar | Bare-handed dismantling = combo fin:slam
theboys:A-Train | fists | Thousand-mile-an-hour run-through = blitz #58b8ff | Blur of punches = combo #58b8ff fin:cross
theboys:The Deep | fists | Call of the sea creatures = water #3f9ae0 pose:call | Rip-tide punch = smash #3f9ae0 fin:cross
theboys:Queen Maeve | blade | Short sword flurry = blade #d8dee8 fin:cutDown | Leaping tackle = blitz #d8543a
theboys:Black Noir | blade | Silent knife work = blade #d8dee8 fin:cutUp | Neck lock from behind = grip #6a6f7c
theboys:Black Noir II | fists | Masked flying charge = blitz #6a6f7c | Dramatic pause and punch = smash fin:cross
theboys:Soldier Boy | brute | Radioactive chest blast = beam #ffb03a pose:roar | Shield bash = smash #8fb06a fin:hook
theboys:Stormfront | fists | Purple lightning = lightning #a35cff pose:both | Lightning-charged throw = lightning #a35cff pose:toss
theboys:Ryan Butcher | hand | Untrained heat vision = eyebeam #ff5a3a | Panicked shove = smash #dfe7ff
theboys:Victoria Neuman | hand | Hemokinetic burst = mind #d63a4a pose:gaze | Blood-pressure drop = drain #d63a4a pose:grip
theboys:Firecracker | gun | Finger-snap sparks = fire #ff8a3a pose:palm | Pistol volley = gun rain
theboys:Sister Sage | hand
theboys:Lamplighter | hand | Lamp-staff blaze = fire #ff9a3c pose:swirl | Wall of flame = fire #ff9a3c pose:lift
theboys:Translucent | fists | Unseen beating = combo #cfe4ee fin:hook | Invisible chokehold = grip #cfe4ee
theboys:Crimson Countess | hand | Crimson fireball = fire #ff3b2a pose:palm | Twin fireball toss = fire #ff3b2a pose:both rain
theboys:Gunpowder | gun | Ricochet trick shot = gun | Quick-draw volley = gun rain
theboys:Mindstorm | hand | Nightmare trance = mind #9a7ae0 pose:gaze | Thought static = mind #9a7ae0 pose:temple
theboys:Tek Knight | fists | Battle-suit gadget barrage = missile #8fb8ff rain | Jet-pack charge = blitz #ffb347
theboys:Oh Father | hand | Sonic sermon = sonic #ffe07a pose:roar | Amen shockwave = sonic #ffe07a pose:call
theboys:Bombsight | swoop | Dive-bomb landing = quake #58a8ff | Flying haymaker = blitz #58a8ff
theboys:Marie Moreau | fists | Blood whips = whip #a81a2a pose:lash | Blood grip = grip #d63a4a
theboys:Jordan Li | fists | Shifting energy blast = beam #8fdcff pose:palm | Unbreakable shoulder charge = blitz #b8c0c8
theboys:Emma Meyer | hand | Bug-sized ambush = swarm #ff8fc8 | Ear-canal shout = sonic #ff8fc8 pose:call
theboys:Emma Meyer|Giant Emma | stomp | Giant stomp = quake #ff8fc8 | Giant hand grab = grip #ff8fc8
theboys:Cate Dunlap | hand | Commanding touch = mind #f0a8e0 pose:palm | Forget everything = mind #f0a8e0 pose:temple
theboys:Sam Riordan | brute | Puppet-show rampage = combo #e0589a fin:slam | Leaping body slam = quake
theboys:Golden Boy | fists | Golden inferno = fire #ffb02a pose:both | Burning grip = grip #ffb02a
theboys:Andre Anderson | hand | Magnetic metal storm = throw #b8c8ff pose:lift rain | Steel shield wall = smash #b8c8ff
theboys:Cipher | hand | Body puppetry = mind #c0a8e8 pose:grip | Turn friend on friend = mind #c0a8e8 pose:swirl
theboys:Stan Edgar | hand
theboys:Grace Mallory | gun
// Action Movies (every identity, 2026-12-27)
actionmovies:Achilles | blade
actionmovies:Hector | blade
actionmovies:Leonidas | blade
actionmovies:Xerxes | blade
actionmovies:Stelios | blade
actionmovies:Conan | blade
actionmovies:Valeria | blade
actionmovies:Peter Pevensie | blade
actionmovies:Sheriff of Nottingham | blade
actionmovies:Azeem | blade
actionmovies:Guy of Gisborne | blade
actionmovies:Maximus Decimus Meridius | blade
actionmovies:Commodus | blade
actionmovies:Agamemnon | blade
actionmovies:Gorgo | blade
actionmovies:William Wallace | blade
actionmovies:Robert the Bruce | blade
actionmovies:King Edward I | blade
actionmovies:Nathan Algren | blade
actionmovies:Katsumoto | blade
actionmovies:Ujio | blade
actionmovies:O-Ren Ishii | blade
actionmovies:Vernita Green | blade
actionmovies:Yu Shu Lien | blade
actionmovies:Jen Yu | blade
actionmovies:Jade Fox | blade
actionmovies:Ardeth Bay | blade
actionmovies:Jack Sparrow | blade
actionmovies:Hector Barbossa | blade
actionmovies:Will Turner | blade
actionmovies:Elizabeth Swann | blade
actionmovies:Snake Eyes | blade
actionmovies:Storm Shadow | blade
actionmovies:Proximo | blade
actionmovies:Viggo Tarasov | gun
actionmovies:Iosef Tarasov | gun
actionmovies:Ms. Perkins | gun
actionmovies:Sheriff Will Teasle | gun
actionmovies:Colonel Sam Trautman | gun
actionmovies:Deputy Art Galt | gun
actionmovies:Dutch Schaefer | gun
actionmovies:Dillon | gun
actionmovies:Billy Sole | gun
actionmovies:Ellen Ripley | gun
actionmovies:Dwayne Hicks | gun
actionmovies:Colonel Bagley | gun
actionmovies:Max Rockatansky | gun
actionmovies:Imperator Furiosa | gun
actionmovies:Immortan Joe | gun
actionmovies:Nux | gun
actionmovies:Sarah Connor | gun
actionmovies:John McClane | gun
actionmovies:Hans Gruber | gun
actionmovies:Karl Vreski | gun
actionmovies:Al Powell | gun
actionmovies:Marko Hoxha | gun
actionmovies:Alexander Conklin | gun
actionmovies:The Professor | gun
actionmovies:Ilsa Faust | gun
actionmovies:August Walker | gun
actionmovies:Solomon Lane | gun
actionmovies:Rick O'Connell | gun
actionmovies:T-800 (Terminator 2) | gun
actionmovies:Paris | arrow rain
actionmovies:Subotai | arrow
actionmovies:Robin of Locksley | arrow rain
actionmovies:Thulsa Doom | blade | Serpent transformation = claw #8dff6a fin:pounce
actionmovies:Aslan | beast | Divine roars = sonic #ffd25a pose:roar
actionmovies:White Witch (Jadis) | ice | Stone-turning wand blast = beam #b8c4d8 pose:aim
actionmovies:Lucy Pevensie | hand
actionmovies:John Wick | gun rain
actionmovies:John Rambo | gun rain
actionmovies:Jungle Hunter Predator | blade | Plasma caster shoulder cannon = beam #6ac8ff pose:gaze
actionmovies:Xenomorph Queen | beast | Tail impalement = whip #a8b8c8
actionmovies:Bishop | hand
actionmovies:Lucilla | hand
actionmovies:Murron MacClannough | hand
actionmovies:T-1000 | blade #dfe7ff
actionmovies:John Connor (1991) | hand
actionmovies:Neo | combo | Telekinetic code manipulation => Telekinetic shockwave = wind pose:palm @ https://en.wikipedia.org/wiki/Neo_(The_Matrix)
actionmovies:Trinity | combo
actionmovies:Morpheus | combo
actionmovies:Agent Smith | combo
actionmovies:The Bride (Beatrix Kiddo) | blade | Five Point Palm Exploding Heart Technique = combo #ffe04a fin:jab
actionmovies:Gogo Yubari | whip #b8c4d8
actionmovies:Li Mu Bai | blade | Wudang internal breath control = smash #dfffe0 fin:jab
actionmovies:Lee | combo
actionmovies:Han | claw
actionmovies:Roper | combo
actionmovies:Williams | combo
actionmovies:Bryan Mills | combo
actionmovies:Kim Mills | hand
actionmovies:Lenore Mills | hand
actionmovies:Jason Bourne | combo
actionmovies:Marie Kreutz | hand
actionmovies:Ethan Hunt | combo
actionmovies:Evelyn Carnahan | hand | Book-based artifact usage => Reading the Book of the Dead = beam #ffd25a pose:both @ https://en.wikipedia.org/wiki/The_Mummy_(1999_film)
actionmovies:Imhotep | swarm #d8b87a | Sandstorm manipulation => Magical sandstorm = swarm #d8b87a rain sky @ https://en.wikipedia.org/wiki/The_Mummy_(1999_film)
actionmovies:Rama | combo
actionmovies:Mad Dog | combo
actionmovies:Andi | combo
actionmovies:Tama Riyadi | hand
actionmovies:Connor MacLeod | blade | Ramírez’s katana = blade
actionmovies:Connor MacLeod|Dark Quickening | blade #ff5a4a | Dark Quickening sword frenzy = blade #ff5a4a
actionmovies:Connor MacLeod|Winner of the Prize | blade #8ad8ff | Swordsmanship with Prize awareness => Beheading the Kurgan = blade #8ad8ff @ https://en.wikipedia.org/wiki/Highlander_(film)
actionmovies:Connor MacLeod|Sorcerer’s Quickening | blade | Nakano’s illusion feint = mind #b08aff
actionmovies:Hellboy | gun | Right Hand of Doom = smash #ff5a4a fin:cross | Samaritan round = gun
actionmovies:Pennywise | beast | Deadlights = mind #ffb04a pose:gaze | Fear bite = claw fin:pounce
actionmovies:Godzilla | stomp | Atomic Breath = beam #7fd0ff pose:roar | Tail swipe = smash #7fd0ff
actionmovies:Godzilla|Thermonuclear Godzilla | stomp | Thermonuclear Pulse = fire #ff8a2a pose:roar | Meltdown stomp = stomp #ff8a2a
actionmovies:Godzilla|Evolved Godzilla | beast | Evolved Atomic Breath = beam #ff5ad0 pose:roar | Charging tackle = smash #ff5ad0
actionmovies:Maturin | brute | Cage of the Falling Star = cosmic #fff3b0 pose:call | Voice of the Turtle = mind #c9a8ff pose:gaze
actionmovies:Frankenstein's Monster | brute | Crushing grip = smash fin:slam | Hurl = smash fin:uppercut
actionmovies:RoboCop | gun | Auto-9 burst = gun rain | Data spike = blade
actionmovies:Neytiri | arrow | Na'vi longbow = arrow | Ikran dive = swoop
// Muppets (every identity, 2026-12-27)
muppets:Kermit the Frog | hand
muppets:Miss Piggy | combo | Karate chop = smash #ff8fd8 fin:cutDown
muppets:Fozzie Bear | throw #fff3d0
muppets:Gonzo | blitz #b08aff
muppets:Animal | combo
muppets:Swedish Chef | throw #dfe7ff rain
muppets:Rowlf the Dog | notes
muppets:Beaker | hand
muppets:Dr. Bunsen Honeydew | throw #7aff9a | Experimental inventions = missile
muppets:Statler | sonic pose:roar
muppets:Waldorf | sonic pose:roar
muppets:Sam Eagle | swoop
muppets:Pepe the King Prawn | combo
muppets:Scooter | hand
muppets:Rizzo the Rat | hand
muppets:Robin the Frog | hand
muppets:Camilla the Chicken | swoop
muppets:Dr. Teeth | notes
muppets:Floyd Pepper | notes
muppets:Janice | notes
muppets:Zoot | notes
muppets:Lips | notes
muppets:Lew Zealand | throw #8ad0ff
muppets:Crazy Harry | missile | Detonation charges = missile rain
muppets:Sweetums | brute
muppets:Uncle Deadly | hand
muppets:Link Hogthrob | hand
muppets:Dr. Julius Strangepork | beam #7aff9a pose:aim | Dissolvatron ray = beam #7aff9a pose:aim
muppets:Marvin Suggs | notes
muppets:Mahna Mahna | notes
muppets:Bobo the Bear | brute
muppets:Clifford | notes
muppets:Walter | hand
muppets:Constantine | combo
muppets:Johnny Fiama | fists
muppets:Sal Minella | combo
muppets:Spa'am | blade
muppets:Bean Bunny | hand
muppets:Beauregard | hand
muppets:Thog | brute
muppets:Big Mean Carl | beast
muppets:Doglion | brute
muppets:Seymour | hand
muppets:The Newsman | hand
muppets:Pops | hand
muppets:Hilda | hand
muppets:Annie Sue | hand
muppets:Big Bird | swoop
muppets:Mr. Snuffleupagus | stomp
muppets:Cookie Monster | beast
muppets:Elmo | hand
muppets:Oscar the Grouch | throw #a5b86a
muppets:Grover | swoop
muppets:The Count | lightning | Lightning summon = lightning pose:call
muppets:Bert | hand
muppets:Ernie | throw #ffe04a
muppets:Abby Cadabby | spell #ff8fd8 | Spellcasting via fairy wand = spell #ff8fd8
muppets:Zoe | hand
muppets:Rosita | hand
muppets:Telly Monster | hand
muppets:Herry Monster | brute
muppets:Prairie Dawn | hand
muppets:Baby Bear | hand
muppets:Curly Bear | hand
muppets:Two-Headed Monster | beast
muppets:Guy Smiley | hand
muppets:Mr. Johnson | hand
muppets:Slimey the Worm | beast
muppets:Honkers | sonic pose:palm
muppets:Murray Monster | hand
muppets:Frazzle | sonic #ff8a2a pose:roar
muppets:Gladys the Cow | hand
muppets:Sherlock Hemlock | hand
muppets:Roosevelt Franklin | hand
muppets:Barkley | beast
muppets:Hoots the Owl | notes
muppets:Little Bird | swoop
muppets:Bernice | swoop
muppets:Forgetful Jones | hand
muppets:Ji-Young | hand
muppets:Lefty the Salesman | hand
muppets:The Amazing Mumford | spell #b08aff | Wand casting => A la peanut butter sandwiches! = spell #ffb04a @ https://muppet.fandom.com/wiki/The_Amazing_Mumford
muppets:Grundgetta | hand
muppets:Bruno the Trashman | hand
muppets:Gobo Fraggle | hand
muppets:Wembley Fraggle | hand
muppets:Boober Fraggle | hand
muppets:Mokey Fraggle | hand
muppets:Red Fraggle | hand
muppets:Uncle Traveling Matt | hand
muppets:Sprocket | beast
muppets:Doc | hand
muppets:Junior Gorg | brute
muppets:Pa Gorg | brute
muppets:Ma Gorg | brute
muppets:Cotterpin Doozer | hand
muppets:Marjory the Trash Heap | grip #a5b86a | Spellcasting => Love Potion No. 9 = toxin #ff8fd8 @ https://muppet.fandom.com/wiki/Marjory_the_Trash_Heap
muppets:Philo and Gunge | beast
muppets:Cantus | notes | Spellcasting => Magic pipe = notes #7ad8ff @ https://muppet.fandom.com/wiki/Cantus_the_Minstrel
muppets:Emmet Otter | hand
muppets:Ma Otter | hand
// Power Rangers (every identity, 2026-12-27): the weapon decides, in the Ranger's color
rangers:Red Ranger | combo
rangers:Red Ranger|Rocky DeSantos · Mighty Morphin · Red Power Ranger | blade #ff5a4a | Power Sword = blade #ff5a4a
rangers:Red Ranger|Rocky DeSantos · Mighty Morphin · Red Ninja Ranger | combo | Ninja Ranger technique = combo #ff5a4a fin:spinkick
rangers:Red Ranger|Aurico · Alien Rangers · Red Aquitar Ranger | blade #ff5a4a | Sword = blade #ff5a4a
rangers:Red Ranger|Tommy Oliver · Zeo · Zeo Ranger V - Red | blade #ff5a4a | Sword = blade #ff5a4a
rangers:Red Ranger|Theodore J. Jarvis Johnson · Turbo · Red Turbo Ranger | blade #ff5a4a | Lightning Sword = blade #ff5a4a
rangers:Red Ranger|Tommy Oliver · Turbo · Red Turbo Ranger | blade #ff5a4a | Lightning Sword = blade #ff5a4a
rangers:Red Ranger|Andros · In Space · Red Space Ranger | blade #ff5a4a | Spiral Saber = blade #ff5a4a
rangers:Red Ranger|Leo Corbett · Lost Galaxy · Red Galaxy Ranger | blade #ff5a4a | Transdagger = blade #ff5a4a
rangers:Red Ranger|Carter Grayson · Lightspeed Rescue · Red Lightspeed Rescue Ranger | combo | Rescue Drill = smash #ff5a4a fin:jab
rangers:Red Ranger|Cole Evans · Wild Force · Red Lion Wild Force Ranger | claw | Red Lion Fang = fire pose:aim
rangers:Red Ranger|Shane Clarke · Ninja Storm · Red Wind Ranger | gun #ff5a4a | Hawk Blaster = gun #ff5a4a
rangers:Red Ranger|Conner McKnight · Dino Thunder · Red Dino Ranger | combo | Dino Gem acceleration = blitz #ff5a4a
rangers:Red Ranger|Jack Landors · S.P.D. · Red S.P.D. Ranger | combo | Phasing = blitz #ff5a4a
rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Mystic Ranger | blade #ff5a4a | Magi Staff - Sword Mode = blade #ff5a4a
rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Mystic Legend Warrior | blade #ff5a4a | Mystic Lion Staff = blade #ff5a4a
rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Dragon Fire Ranger | blade | Fire Heart aerial assault => Fire and energy bolts = fire rain sky @ https://powerrangers.fandom.com/wiki/Nick_Russell
rangers:Red Ranger|Casey Rhodes · Jungle Fury · Red Tiger Ranger | combo | Jungle Chucks = smash #ff5a4a fin:cutDown
rangers:Red Ranger|Casey Rhodes · Jungle Fury · Jungle Master Red Ranger | combo | Jungle Chucks = smash #ff5a4a fin:cutDown
rangers:Red Ranger|Scott Truman · RPM · Ranger Red | gun #ff5a4a | Nitro Blaster = gun #ff5a4a
rangers:Red Ranger|Jayden Shiba · Samurai · Red Samurai Ranger | blade | Fire Smasher = fire pose:aim
rangers:Red Ranger|Lauren Shiba · Samurai · Red Samurai Ranger | blade | Fire Symbol Power => Sealing Symbol = rune #ff5a4a @ https://powerrangers.fandom.com/wiki/Lauren_Shiba
rangers:Red Ranger|Troy Burrows · Megaforce · Megaforce Red Ranger | blade #ff5a4a | Dragon Sword = blade #ff5a4a
rangers:Red Ranger|Troy Burrows · Super Megaforce · Super Megaforce Red Ranger | gun #ff5a4a | Super Mega Blaster = gun #ff5a4a
rangers:Red Ranger|Tyler Navarro · Dino Charge · Dino Charge Red Ranger | combo | T-Rex Smasher = smash #ff5a4a fin:cutDown
rangers:Red Ranger|Brody Romero · Ninja Steel · Red Ninja Steel Ranger | blade #ff5a4a | Ninja Star Blade = blade #ff5a4a
rangers:Red Ranger|Zayto · Dino Fury · Dino Fury Red Ranger | blade #ff5a4a | Chromafury Saber = blade #ff5a4a
rangers:Red Ranger|Amelia Jones · Cosmic Fury · Cosmic Fury Red Ranger | combo | Ankylo Hammer = smash #ff5a4a fin:cutDown
rangers:Red Ranger|Wes Collins · Time Force · Red Ranger | blade #ff5a4a | Chrono Sabers = blade #ff5a4a
rangers:Red Ranger|Eric Myers · Quantum Ranger · Red Ranger | gun #ff5a4a | Quantum Defender = gun #ff5a4a
rangers:Red Ranger|Devon Daniels · Beast Morphers · Red Ranger | combo | Cheetah speed = blitz #ff5a4a
rangers:Red Ranger|Andros · In Space Battlizer · Red Ranger | combo | Battlizer strike = smash #ff5a4a fin:cross
rangers:Red Ranger|Charlie · S.P.D. A-Squad · Red Ranger | gun #ff5a4a | SPD Enforcer = gun #ff5a4a
rangers:Red Ranger|Hunter Bradley · Ninja Storm Crimson · Red Ranger | gun #ff5a4a | Crimson Blaster = gun #ff5a4a
rangers:Red Ranger|Mack Hartford · Operation Overdrive · Red Ranger | blade #ff5a4a | Drive Lance = blade #ff5a4a
rangers:Red Ranger|Sky Tate · S.P.D. Red · Red Ranger | hand | Force field = orb #ff5a4a pose:palm
rangers:Blue Ranger | combo
rangers:Blue Ranger|Billy Cranston · Mighty Morphin · Blue Ninja Ranger | combo | Ninja Ranger technique = combo #5a9aff fin:spinkick
rangers:Blue Ranger|Cestro · Alien Rangers · Blue Aquitar Ranger | blade #5a9aff | Sword = blade #5a9aff
rangers:Blue Ranger|Rocky DeSantos · Zeo · Zeo Ranger III - Blue | blade #5a9aff | Axes = blade #5a9aff
rangers:Blue Ranger|Justin Stewart · Turbo · Blue Turbo Ranger | gun #5a9aff | Hand Blasters = gun #5a9aff
rangers:Blue Ranger|Theodore J. Jarvis Johnson · In Space · Blue Space Ranger | blade #5a9aff | Astro Axe = blade #5a9aff
rangers:Blue Ranger|Kai Chen · Lost Galaxy · Blue Galaxy Ranger | blade #5a9aff | Transdagger = blade #5a9aff
rangers:Blue Ranger|Chad Lee · Lightspeed Rescue · Blue Lightspeed Rescue Ranger | beam #5a9aff pose:aim | Rescue Laser = beam #5a9aff pose:aim
rangers:Blue Ranger|Lucas Kendall · Time Force · Blue Time Force Ranger | combo | V2 = smash #5a9aff fin:cross
rangers:Blue Ranger|Max Cooper · Wild Force · Blue Shark Wild Force Ranger | combo | Blue Shark Fighting Fins = smash #5a9aff fin:cross
rangers:Blue Ranger|Tori Hanson · Ninja Storm · Blue Wind Ranger | combo | Water manipulation => Bursts of water = water pose:both @ https://powerrangers.fandom.com/wiki/Tori_Hanson
rangers:Blue Ranger|Ethan James · Dino Thunder · Blue Dino Ranger | combo | Dino Gem armor = smash #5a9aff fin:cross
rangers:Blue Ranger|Schuyler "Sky" Tate · S.P.D. · Blue S.P.D. Ranger | combo | Deltamax Striker = smash #5a9aff fin:cutDown
rangers:Blue Ranger|Madison Rocca · Mystic Force · Blue Mystic Ranger | hand | Magi Staff - Wand Mode = spell #5a9aff
rangers:Blue Ranger|Madison Rocca · Mystic Force · Blue Mystic Legend Warrior | hand | Magi Staff - Wand Mode = spell #5a9aff
rangers:Blue Ranger|Dax Lo · Operation Overdrive · Blue Overdrive Ranger | combo | Drive Vortex = wind pose:aim
rangers:Blue Ranger|Theo Martin · Jungle Fury · Blue Jaguar Ranger | combo | Jungle Tonfa = smash #5a9aff fin:cutDown
rangers:Blue Ranger|Theo Martin · Jungle Fury · Jungle Master Blue Ranger | combo | Jungle Tonfa = smash #5a9aff fin:cutDown
rangers:Blue Ranger|Flynn McAllistar · RPM · Ranger Blue | gun #5a9aff | Nitro Blaster = gun #5a9aff
rangers:Blue Ranger|Kevin · Samurai · Blue Samurai Ranger | arrow #5a9aff | Hydro Bow = arrow #5a9aff
rangers:Blue Ranger|Noah Carver · Megaforce · Megaforce Blue Ranger | arrow #5a9aff | Shark Bowgun = arrow #5a9aff
rangers:Blue Ranger|Noah Carver · Super Megaforce · Super Megaforce Blue Ranger | gun #5a9aff | Super Mega Blaster = gun #5a9aff
rangers:Blue Ranger|Koda · Dino Charge · Dino Charge Blue Ranger | combo | Stego Shield = smash #5a9aff fin:cutDown
rangers:Blue Ranger|Preston Tien · Ninja Steel · Blue Ninja Steel Ranger | blade #5a9aff | Ninja Star Blade = blade #5a9aff
rangers:Blue Ranger|Ravi Shaw · Beast Morphers · Blue Beast Morpher Ranger | combo | Gorilla strength = smash #5a9aff fin:cross
rangers:Blue Ranger|Ollie Akana · Dino Fury · Dino Fury Blue Ranger | blade #5a9aff | Chromafury Saber = blade #5a9aff
rangers:Blue Ranger|Ollie Akana · Cosmic Fury · Cosmic Fury Blue Ranger | beam #5a9aff pose:aim | Tricera Blaster (Formerly: Dark Chromafury Saber) = beam #5a9aff pose:aim
rangers:Blue Ranger|Blake Bradley · Ninja Storm Navy · Blue Ranger | combo | Navy Antler = lightning pose:aim
rangers:Blue Ranger|Bridge Carson · S.P.D. Blue · Blue Ranger | combo | Aura reading = mind #5a9aff
rangers:Black Ranger | combo
rangers:Black Ranger|Adam Park · Mighty Morphin · Black Power Ranger | blade #9a9ab0 | Power Axe = blade #9a9ab0
rangers:Black Ranger|Adam Park · Mighty Morphin · Black Ninja Ranger | combo | Ninja Ranger technique = combo #9a9ab0 fin:spinkick
rangers:Black Ranger|Corcus · Alien Rangers · Black Aquitar Ranger | blade #9a9ab0 | Sword = blade #9a9ab0
rangers:Black Ranger|Carlos Vallerte · In Space · Black Space Ranger | blade #9a9ab0 | Lunar Lance = blade #9a9ab0
rangers:Black Ranger|Danny Delgado · Wild Force · Black Bison Wild Force Ranger | blade #9a9ab0 | Black Bison Axe = blade #9a9ab0
rangers:Black Ranger|Tommy Oliver · Dino Thunder · Black Dino Ranger | combo | Dino Gem invisibility = blitz #9a9ab0
rangers:Black Ranger|Will Aton · Operation Overdrive · Black Overdrive Ranger | combo | Drive Slammer = smash #9a9ab0 fin:cutDown
rangers:Black Ranger|Dillon · RPM · Ranger Black | gun #9a9ab0 | Nitro Blaster = gun #9a9ab0
rangers:Black Ranger|Jake Holling · Megaforce · Megaforce Black Ranger | blade #9a9ab0 | Snake Ax = blade #9a9ab0
rangers:Black Ranger|Chase Randall · Dino Charge · Dino Charge Black Ranger | blade #9a9ab0 | Para Chopper = blade #9a9ab0
rangers:Black Ranger|Javi Garcia · Dino Fury · Dino Fury Black Ranger | blade #9a9ab0 | Chromafury Saber = blade #9a9ab0
rangers:Black Ranger|Javi Garcia · Cosmic Fury · Cosmic Fury Black Ranger | blade #9a9ab0 | Stego Spike Axe = blade #9a9ab0
rangers:Yellow Ranger | combo
rangers:Yellow Ranger|Aisha Campbell · Mighty Morphin · Yellow Power Ranger | blade #ffe04a | Power Daggers = blade #ffe04a
rangers:Yellow Ranger|Aisha Campbell · Mighty Morphin · Yellow Ninja Ranger | combo | Ninja Ranger technique = combo #ffe04a fin:spinkick
rangers:Yellow Ranger|Tideus · Alien Rangers · Yellow Aquitar Ranger | blade #ffe04a | Sword = blade #ffe04a
rangers:Yellow Ranger|Tanya Sloan · Zeo · Zeo Ranger II - Yellow | combo | Double-Clubs = smash #ffe04a fin:cutDown
rangers:Yellow Ranger|Ashley Hammond · Turbo · Yellow Turbo Ranger | combo | Star Charges = throw #ffe04a
rangers:Yellow Ranger|Tanya Sloan · Turbo · Yellow Turbo Ranger | combo | Star Charges = throw #ffe04a
rangers:Yellow Ranger|Ashley Hammond · In Space · Yellow Space Ranger | combo | Star Slinger = beam #ffe04a pose:aim
rangers:Yellow Ranger|Maya · Lost Galaxy · Yellow Galaxy Ranger | blade #ffe04a | Transdagger = blade #ffe04a
rangers:Yellow Ranger|Kelsey Winslow · Lightspeed Rescue · Yellow Lightspeed Rescue Ranger | claw #ffe04a | Rescue Claw = claw #ffe04a
rangers:Yellow Ranger|Katie Walker · Time Force · Yellow Time Force Ranger | combo | Enhanced strength = smash #ffe04a fin:cross
rangers:Yellow Ranger|Taylor Earheart · Wild Force · Yellow Eagle Wild Force Ranger | blade #ffe04a | Golden Eagle Sword = blade #ffe04a
rangers:Yellow Ranger|Waldo "Dustin" Brooks · Ninja Storm · Yellow Power Ranger | combo | Lion Hammer = smash #ffe04a fin:cutDown
rangers:Yellow Ranger|Kira Ford · Dino Thunder · Yellow Dino Ranger | combo | Ptera scream = sonic #ffe04a pose:roar
rangers:Yellow Ranger|Elizabeth "Z" Delgado · S.P.D. · Yellow S.P.D. Ranger | combo | Deltamax Striker = smash #ffe04a fin:cutDown
rangers:Yellow Ranger|Lily Chilman · Jungle Fury · Yellow Cheetah Ranger | combo | Jungle Bo = smash #ffe04a fin:cutDown
rangers:Yellow Ranger|Lily Chilman · Jungle Fury · Jungle Master Yellow Ranger | combo | Jungle Bo = smash #ffe04a fin:cutDown
rangers:Yellow Ranger|Summer Landsdown · RPM · Ranger Yellow | gun #ffe04a | Nitro Blaster = gun #ffe04a
rangers:Yellow Ranger|Emily · Samurai · Yellow Samurai Ranger | blade | Earth Slicer = throw #ffe04a
rangers:Yellow Ranger|Gia Moran · Megaforce · Megaforce Yellow Ranger | claw #ffe04a | Tiger Claw = claw #ffe04a
rangers:Yellow Ranger|Gia Moran · Super Megaforce · Super Megaforce Yellow Ranger | gun #ffe04a | Super Mega Blaster = gun #ffe04a
rangers:Yellow Ranger|Calvin Maxwell · Ninja Steel · Yellow Ninja Steel Ranger | blade #ffe04a | Ninja Star Blade = blade #ffe04a
rangers:Yellow Ranger|Zoey Reeves · Beast Morphers · Yellow Beast Morpher Ranger | combo | Jackrabbit leap = smash #ffe04a fin:axekick
rangers:Yellow Ranger|Ronny Robinson · Operation Overdrive · Yellow Ranger | claw #ffe04a | Drive Claws = claw #ffe04a
rangers:Yellow Ranger|Chip Thorn · Mystic Force · Yellow Ranger | arrow #ffe04a | Magi Staff crossbow = arrow #ffe04a
rangers:Pink Ranger | combo
rangers:Pink Ranger|Katherine Hillard · Mighty Morphin · Pink Power Ranger | arrow #ff8fd8 | Power Bow = arrow #ff8fd8
rangers:Pink Ranger|Katherine Hillard · Mighty Morphin · Pink Ninja Ranger | combo | Ninja Ranger technique = combo #ff8fd8 fin:spinkick
rangers:Pink Ranger|Kimberly Hart · Mighty Morphin · Pink Ninja Ranger | combo | Ninja Ranger technique = combo #ff8fd8 fin:spinkick
rangers:Pink Ranger|Cassie Chan · Turbo · Pink Turbo Ranger | combo | Wind Fire = arrow #ff8fd8
rangers:Pink Ranger|Cassie Chan · In Space · Pink Space Ranger | gun #ff8fd8 | Satellite Stunner = gun #ff8fd8
rangers:Pink Ranger|Karone · Lost Galaxy · Pink Galaxy Ranger | blade #ff8fd8 | Transdagger = blade #ff8fd8
rangers:Pink Ranger|Kendrix Morgan · Lost Galaxy · Pink Galaxy Ranger | blade #ff8fd8 | Transdagger = blade #ff8fd8
rangers:Pink Ranger|Dana Mitchell · Lightspeed Rescue · Pink Lightspeed Rescue Ranger | gun #ff8fd8 | Rescue Injector = gun #ff8fd8
rangers:Pink Ranger|Jen Scotts · Time Force · Pink Time Force Ranger | gun #ff8fd8 | V5 blaster = gun #ff8fd8
rangers:Pink Ranger|Sydney "Syd" Drew · S.P.D. · Pink S.P.D. Ranger | combo | Deltamax Striker = smash #ff8fd8 fin:cutDown
rangers:Pink Ranger|Vida Rocca · Mystic Force · Pink Mystic Ranger | hand | Magi Staff - Wand Mode = spell #ff8fd8
rangers:Pink Ranger|Vida Rocca · Mystic Force · Pink Mystic Legend Warrior | hand | Magi Staff - Wand Mode = spell #ff8fd8
rangers:Pink Ranger|Rose Ortiz · Operation Overdrive · Pink Overdrive Ranger | combo | Drive Geyser = water pose:both
rangers:Pink Ranger|Mia · Samurai · Pink Samurai Ranger | blade | Sky Fan = wind pose:aim
rangers:Pink Ranger|Emma Goodall · Megaforce · Megaforce Pink Ranger | gun #ff8fd8 | Phoenix Shot = fire #ff8fd8 pose:aim
rangers:Pink Ranger|Emma Goodall · Super Megaforce · Super Megaforce Pink Ranger | gun #ff8fd8 | Super Mega Blaster = gun #ff8fd8
rangers:Pink Ranger|Shelby Watkins · Dino Charge · Dino Charge Pink Ranger | combo | Tricera Drill = smash #ff8fd8 fin:jab
rangers:Pink Ranger|Sarah Thompson · Ninja Steel · Pink Ninja Steel Ranger | blade #ff8fd8 | Ninja Star Blade = blade #ff8fd8
rangers:Pink Ranger|Amelia Jones · Dino Fury · Dino Fury Pink Ranger | blade #ff8fd8 | Chromafury Saber = blade #ff8fd8
rangers:Pink Ranger|Katherine Hillard · Turbo · Pink Ranger | combo | Turbo Wind Fire = arrow #ff8fd8
rangers:Pink Ranger|Katherine Hillard · Zeo · Pink Ranger | combo | Zeo Power Disc = throw #ff8fd8
rangers:White Ranger | combo
rangers:White Ranger|Tommy Oliver · Mighty Morphin · White Ninja Ranger | combo | Ninja Ranger technique = combo #eef4ff fin:spinkick
rangers:White Ranger|Delphine · Alien Rangers · White Aquitar Ranger | combo | Aquitar squad command = smash #eef4ff fin:cross
rangers:White Ranger|Alyssa Enrile · Wild Force · White Tiger Wild Force Ranger | combo | White Tiger Baton = smash #eef4ff fin:cutDown
rangers:White Ranger|Trent Fernandez-Mercer · Dino Thunder · White Dino Ranger | blade #eef4ff | Drago Sword = blade #eef4ff
rangers:White Ranger|Udonna · Mystic Force · White Mystic Ranger | ice pose:aim | Snow Staff = ice pose:aim
rangers:White Ranger|Dominick Hargan · Jungle Fury · White Rhino Ranger | combo | Rhino Morpher = smash #eef4ff fin:cross
rangers:White Ranger|Hayley Foster · Ninja Steel · White Ninja Steel Ranger | blade #eef4ff | Ninja Star Blade = blade #eef4ff
rangers:Rita Repulsa | hand | Magic wand bolts = spell #c9a2ff | Growth spell = quake
rangers:Rita Repulsa|Mistress Vile | hand | Mistress of darkness blast = shadow
rangers:Rita Repulsa|Mystic Mother | hand | Empress of good magic = beam #ffffff pose:both
rangers:Lord Zedd | hand | Staff lightning = lightning pose:aim | Monster-making curse = spell #ff5a4a
rangers:Goldar | blade #ffd23f | Golden sword = blade #ffd23f | Eye fireballs = fire pose:gaze
rangers:Goldar|Goldar Maximus | blade #ffd23f | Lightning broadsword = blade #ffd23f
rangers:Scorpina | blade #ffcf5a | Crescent blade = blade #ffcf5a | Bouncing energy ball = orb #ffcf5a
rangers:Scorpina|Scorpion Form | blade #ffcf5a | Electrified stinger = lightning pose:aim
rangers:Ivan Ooze | hand | Ooze lightning = lightning #b46aff pose:both | Hypnotic slime = toxin
rangers:Ivan Ooze|Ivan-Ecto Morphicon | hand | War-machine rampage = smash #b46aff fin:cutDown
rangers:King Mondo | smash #ffc24a | Royal war staff = smash #ffc24a fin:cutDown | Damocles Sword = blade #ffe27a
rangers:Divatox | beam #ff7ad0 pose:aim | Detonator barrage = missile | Laser blast = beam #ff7ad0 pose:aim
rangers:Zordon | beam #7fb8ff pose:palm | Wave of light = beam #7fb8ff pose:both | Morphing Grid shield = orb #7fb8ff pose:palm
rangers:Alpha 5 | throw #ffd23f | Freeze device = ice | Emergency barrier = orb #ffd23f pose:palm
// NBA (every player, 2026-12-27): the ball; the great shooters rain ten
nba:Michael Jordan | ball
nba:LeBron James | ball
nba:Kareem Abdul-Jabbar | ball
nba:Magic Johnson | ball
nba:Bill Russell | ball
nba:Wilt Chamberlain | ball
nba:Larry Bird | ball rain
nba:Tim Duncan | ball
nba:Shaquille O'Neal | ball
nba:Kobe Bryant | ball
nba:Stephen Curry | ball rain
nba:Kevin Durant | ball rain
nba:Hakeem Olajuwon | ball
nba:Giannis Antetokounmpo | ball
nba:Nikola Jokić | ball
nba:Oscar Robertson | ball
nba:Jerry West | ball rain
nba:Moses Malone | ball
nba:Dirk Nowitzki | ball rain
nba:Kevin Garnett | ball
nba:Charles Barkley | ball
nba:Karl Malone | ball
nba:Julius Erving | ball
nba:Elgin Baylor | ball
nba:Allen Iverson | ball
nba:Dwyane Wade | ball
nba:Steve Nash | ball rain
nba:Chris Paul | ball
nba:Isiah Thomas | ball
nba:John Stockton | ball
nba:Scottie Pippen | ball
nba:David Robinson | ball
nba:Patrick Ewing | ball
nba:Kawhi Leonard | ball
nba:James Harden | ball rain
nba:Russell Westbrook | ball
nba:Kevin McHale | ball
nba:George Mikan | ball
nba:Bob Pettit | ball
nba:John Havlicek | ball
nba:Rick Barry | ball rain
nba:Dominique Wilkins | ball
nba:Clyde Drexler | ball
nba:Gary Payton | ball
nba:Jason Kidd | ball
nba:Ray Allen | ball rain
nba:Reggie Miller | ball rain
nba:Paul Pierce | ball
nba:Dwight Howard | ball
nba:Yao Ming | ball
nba:Dennis Rodman | ball
nba:Ben Wallace | ball
nba:Dikembe Mutombo | ball
nba:Manute Bol | ball
nba:Spud Webb | ball
nba:Muggsy Bogues | ball
nba:Tony Parker | ball
nba:Manu Ginóbili | ball
nba:Vince Carter | ball
nba:Tracy McGrady | ball
nba:Carmelo Anthony | ball
nba:Chris Bosh | ball
nba:Pau Gasol | ball
nba:Anthony Davis | ball
nba:Joel Embiid | ball
nba:Luka Dončić | ball rain
nba:Damian Lillard | ball rain
nba:Kyrie Irving | ball
nba:Jayson Tatum | ball
nba:Klay Thompson | ball rain
nba:Draymond Green | ball
nba:Jimmy Butler | ball
nba:Paul George | ball
nba:Bill Walton | ball
nba:Wes Unseld | ball
nba:Willis Reed | ball
nba:Dave Cowens | ball
nba:Bob Cousy | ball
nba:Pete Maravich | ball rain
nba:Walt Frazier | ball
nba:Earl Monroe | ball
nba:George Gervin | ball
nba:Bernard King | ball
nba:Adrian Dantley | ball
nba:Alex English | ball
nba:James Worthy | ball
nba:Robert Parish | ball
nba:Alonzo Mourning | ball
nba:Shawn Kemp | ball
nba:Blake Griffin | ball
nba:Amar'e Stoudemire | ball
nba:Chris Webber | ball
nba:Kevin Love | ball
nba:Ja Morant | ball
nba:Zion Williamson | ball
nba:Shai Gilgeous-Alexander | ball
nba:Victor Wembanyama | ball
nba:Rudy Gobert | ball
nba:Kyle Lowry | ball
nba:Rasheed Wallace | ball
nba:Derrick Rose | ball
nba:Robert Horry | ball
nba:Dennis Johnson | ball
nba:Sam Jones | ball
nba:Hal Greer | ball
nba:Nate Archibald | ball
nba:Dave Bing | ball
nba:Lenny Wilkens | ball
nba:Tim Hardaway | ball rain
nba:Penny Hardaway | ball
nba:Grant Hill | ball
nba:Rajon Rondo | ball
nba:Andre Iguodala | ball
nba:Bill Laimbeer | ball
nba:Devin Booker | ball rain
nba:Anthony Edwards | ball
nba:Elvin Hayes | ball
nba:Bob McAdoo | ball
nba:Nate Thurmond | ball
nba:Phil Jackson | ball
nba:Red Auerbach | ball
nba:Gregg Popovich | ball
nba:Pat Riley | ball
nba:Steve Kerr | ball rain
nba:Erik Spoelstra | ball
nba:Chuck Daly | ball
nba:Red Holzman | ball
nba:Larry Brown | ball
nba:Doc Rivers | ball
nba:Jerry Sloan | ball
nba:Don Nelson | ball
nba:Tom Thibodeau | ball
nba:Rick Carlisle | ball
nba:Mike D'Antoni | ball
`;
  const ROWS = new Map();
  function parseLook(text) {
    const [style, ...rest] = text.trim().split(/\s+/), look = { style };
    for (const w of rest) {
      if (/^#[0-9a-f]{6}$/i.test(w)) look.color = w;
      else if (w === 'sky' || w === 'rain') look[w] = 1;
      else if (/^(pose|fin|as):/.test(w)) look[{ pose: 'pose', fin: 'finish', as: 'shape' }[w.slice(0, w.indexOf(':'))]] = w.slice(w.indexOf(':') + 1);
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
