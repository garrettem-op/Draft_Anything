/* Battle Royale combat power atlas, sourced to publishers and continuity.
 * Gameplay magnitudes are editorial, bounded and NOT published power levels.
 * A profile governs a repeatable arena technique, never automatic victory.
 */
(function(root){
 'use strict';
 const entries=[
 // December 14 roster additions and distinct forms.
 ["mcu:Blade", "Daywalker katana", "melee", 2, 0.19, ["melee"], 3, "https://marvel.fandom.com/wiki/Eric_Brooks_(Earth-616)", "His dhampir recovery is finite. The base profile uses his katana and regular equipment."],
 ["actionmovies:Connor MacLeod", "Ramírez’s katana", "melee", 1, 0.15, ["melee"], 3, "https://catalog.afi.com/Film/57357-", "Decapitation can end his immortality. Quickening is a transfer after a duel, with no repeatable ranged lightning attack established."],
 ["mcu:Vulcan", "Omega energy reversal", "energy", 4, 0.29, ["energy"], 3, "https://uncannyxmen.net/glossary/characters/vulcan-iv", "Can manipulate an opponent’s energy. A direct physical rush can beat him, as Gladiator showed, and unstable emotions cost him composure."],
 ["mcu:Surtur", "Twilight Sword conflagration", "elemental", 5, 0.35, ["elemental"], 4, "https://avengers.toys/encyclopedia/characters/surtur/", "Odin can oppose him and Twilight can be turned on him. Extreme cold can cancel his fire under the right conditions, as with Ymir."],
 ["dc:Kilowog", "Green Lantern construct barrage", "energy", 3, 0.24, ["energy"], 3, "https://dc.fandom.com/wiki/Kilowog_(New_Earth)", "Power-ring constructs depend on concentration and charge. His natural strength survives ring loss but cannot replace its shields and ranged reach."],
 ["mcu:Gladiator (Marvel)", "Strontian heat vision", "energy", 4, 0.26, ["energy"], 3, "https://uncannyxmen.net/characters/gladiator/biography/page/0/1", "Loss of confidence reduces Strontian output. Heat vision remains a targeted attack requiring a clear line."],
 ["mcu:Wonder Man", "Ionic-powered haymaker", "melee", 3, 0.23, ["melee"], 3, "https://mightyavengers.net/comics/issue/avengers-3rd-series-3", "Energy disruption can destabilize Simon. His pacifist choices can limit willingness to attack, and his strength is the base offense."],
 ["mcu:Blade|Switchblade", "Darkhold power harvest", "magic", 3, 0.26, ["magic"], 3, "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/", "Power theft requires defeating a supernatural victim. The arena attack does not grant the opponent’s full power set."],
 ["mcu:Blade|Varnae-Possessed Blade", "First Vampire’s ritual assault", "magic", 4, 0.26, ["magic"], 4, "https://marvel.fandom.com/wiki/Blood_Hunt", "Bloodline and Miles interrupt the ritual. Darkforce light-blocking depends on separate conduits, and the living Darkhold is an external artifact."],
 ["mcu:Blade|Blade Knight", "Khonshu’s crescent blade", "melee", 2, 0.22, ["melee"], 3, "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/", "The divine mantle is conferred by Khonshu. Its presence does not confer every power shown by a different Moon Knight."],
 ["actionmovies:Connor MacLeod|Dark Quickening", "Dark Quickening sword frenzy", "melee", 2, 0.16, ["melee"], 3, "https://highlander.fandom.com/wiki/Highlander_(comics)", "The Kurgan’s influence makes Connor dangerous to allies and undermines his self-control. Connor still needs to close to sword range."],
 ["actionmovies:Connor MacLeod|Winner of the Prize", "Swordsmanship with Prize awareness", "melee", 1, 0.13, ["melee"], 3, "https://www.imdb.com/title/tt0091203/plotsummary/", "The Prize gives awareness and influence. The film establishes neither full battlefield mind control nor a ranged damage effect."],
 ["actionmovies:Connor MacLeod|Sorcerer’s Quickening", "Nakano’s illusion feint", "magic", 2, 0.15, ["magic"], 3, "https://www.imdb.com/title/tt0110027/faq/", "The inherited power models misdirection. Kane’s illusions and Connor’s victory do not establish repeatable lightning damage."],
 ["mcu:Vulcan|Kid Vulcan", "Trainee energy burst", "energy", 2, 0.18, ["energy"], 3, "https://www.mightyavengers.net/character-related-topics/death-chart-events", "His early projection lacks adult output and control. Darwin’s protection at Krakoa is an outside intervention."],
 ["mcu:Surtur|Eternal Flame Surtur", "Ragnarok sword slam", "elemental", 5, 0.41, ["elemental"], 4, "https://avengers.toys/encyclopedia/characters/surtur/", "This is a post-restoration state. The Asgard destruction feat informs area pressure without granting an instant win."],
 ["dc:Kilowog|Dark Lantern", "Dark Lantern’s revenge", "magic", 3, 0.24, ["magic"], 3, "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame", "The Brotherhood raises and directs him. His feats as a Green Lantern with a charged ring belong to his living Corps portrayal."],
 ["mcu:Gladiator (Marvel)|Captain Universe Gladiator", "Uni-Power intercept", "cosmic", 4, 0.32, ["cosmic"], 3, "https://uncannyxmen.net/characters/gladiator/biography/page/0/1", "Krosakis captures Kallark and absorbs the Uni-Power. The flight feat is evidence for speed, with arena damage bounded."],
 ["mcu:Wonder Man|Pure Ionic Wonder Man", "Ionic energy discharge", "energy", 3, 0.27, ["energy"], 3, "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/", "Ionic-energy disruption is a direct threat to this body, and reconstitution does not automatically reverse an arena loss."],
 ["mcu:Wonder Man|Zombie Wonder Man", "Undead ionic rush", "melee", 3, 0.21, ["melee"], 3, "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)", "Undead hunger overrides restraint. The Doomstadt depiction documents group assault, with no independent energy-projectile feat."],
 // Full-roster baseline powers. No variant gear or future form is silently stacked.
 ['dc:Perpetua','Multiversal creation surge','reality',5,.40,['reality','cosmic'],4,'https://www.dcuniverseinfinite.com/comics/book/justice-league-2018-38/caabff58-ead0-460e-9572-46c7482745f4','Restored creator portrayal; power is bounded by the arena and can be depleted or opposed.'],
 ['games:Mewtwo','Psystrike','psychic',3,.24,['psychic'],3,'https://www.pokemon.com/us/pokedex/0150','Powerful psychic attacks, not unrestricted reality alteration.'],
 ['pokemon:Mewtwo','Psystrike','psychic',3,.24,['psychic'],3,'https://www.pokemon.com/us/pokedex/0150','Powerful psychic attacks, not unrestricted reality alteration.'],
 ['toons:Marvin the Martian','Martian energy weapon','tech',4,.32,['tech'],3,'https://www.imdb.com/title/tt0051701/','Advanced alien arsenal includes the Q-36 device; arena attacks are bounded and do not destroy planets.'],
 ['games:Rayman','Extendable fist strike','melee',3,.18,[],3,'https://www.ubisoft.com/en-us/games/rayman-legends','Limbless melee and platforming attacks require range and timing; not an automatic knockout.'],
 ['games:Bowser','Fire breath','elemental',3,.20,['elemental'],3,'https://www.mariowiki.com/Fire_Breath','Base Bowser uses fire breath; giant Fury form is not assumed.'],
 ['dc:Joker','Joker toxin','toxin',1,.05,[],3,'https://www.dc.com/characters/the-joker','Weapons and toxin rely on delivery; no superhuman physiology.'],
 ['dc:Darkseid','Omega Beams','cosmic',4,.34,['cosmic','energy'],3,'https://www.dc.com/characters/darkseid','Avatar-scale arena encounter; not the full transcendent form or guaranteed disintegration.'],
 ['dc:Ares (DC)','God of War strike','melee',3,.20,['melee'],3,'https://www.dc.com/characters/ares','War conflict empowers him; conceptual warfare is not infinite arena damage.'],
 ['dc:Lucifer Morningstar','Creation-shaping will','reality',5,.43,['reality','magic'],4,'https://www.dc.com/characters/lucifer','Cosmic agency is constrained by story and intent; no automatic win.'],
 // Tier 5 by owner ruling 2026-11-27: the ultimate personification of death, the only Endless to outlive
 // this universe, and the one who takes Dream himself (The Sandman #69). Pierce and cooldown are
 // unchanged: she has no offensive combat feats, so her arena attack stays modest.
 ['dc:Death of the Endless','The Endless presence','reality',5,.25,['reality'],4,'https://www.dc.com/blog/2022/08/26/the-sandman-deaths-among-us','Personification of mortality is represented by an arena manifestation, not literally killed by an HP knockout.'],
 ['dc:Superman','Kryptonian power','melee',3,.22,['melee'],3,'https://www.dc.com/characters/superman','Baseline Superman; weakness and continuity-dependent feats remain relevant.'],
 ['dc:Wonder Woman','Amazon divine combat','melee',3,.20,['melee'],3,'https://www.dc.com/characters/wonder-woman','Divine strength and weapon skill do not bypass all magical defenses.'],
 ['dc:Doomsday','Adaptive brutal force','melee',3,.24,['melee'],3,'https://www.dc.com/characters/doomsday','Evolution across encounters is not instantaneous immunity within one exchange.'],
 ['dc:Trigon','Azarathic soul power','magic',5,.34,['magic','cosmic'],4,'https://www.dc.com/characters/trigon','Dimensional threat not an unrestricted combatant outside his realm.'],
 ['mcu:Adam Warlock','Cosmic energy projection','cosmic',3,.27,['cosmic'],3,'https://www.marvel.com/comics/discover/731/adam-warlock','The Soul Gem is not assumed active unless the selected form equips it.'],
 ['mcu:Abomination','Gamma-powered onslaught','melee',3,.18,['melee'],3,'https://www.marvel.com/comics/guides/2318/the_abomination','Base Emil Blonsky, not a temporary Chaos King or enhanced variant.'],
 ['mcu:Scarlet Witch','Chaos hex','magic',4,.32,['magic'],3,'https://www.marvel.com/articles/comics/marvel-unlimited-reading-club-comics-to-read-before-house-of-m-event-starring-scarlet-witch','Baseline chaos magic; House of M feat is not every ordinary strike.'],
 ['mcu:Jean Grey','Psionic force','psychic',4,.30,['psychic'],3,'https://www.marvel.com/characters/phoenix-jean-grey','Base Jean Grey (telekinesis, telepathy; Omega-level mutant). The Phoenix Force forms are separate entries and are not assumed here; telepathy is not an automatic win against a minded opponent, and her feats vary by era.'],
 // Iconic casters (owner ruling 2026-11-27): individual sourced entries replace the generic derived attack.
 ['harrypotter:Albus Dumbledore','Master duellist spellwork','magic',3,.30,['magic'],3,'https://www.hp-lexicon.org/?p=4195','Defeated Voldemort in the Ministry Atrium duel, after which Voldemort fled (Order of the Phoenix ch. 36), and defeated Grindelwald in 1945; no instant-kill spell is modelled.'],
 ['harrypotter:Lord Voldemort','Killing Curse duelling','magic',3,.26,['magic'],3,'https://www.harrypotter.com/features/ranked-most-significant-wizarding-world-duels','Order of the Phoenix ch. 36 duel with Dumbledore; Avada Kedavra is not an automatic arena knockout and Horcrux survival is not modelled.'],
 ['lotr:Gandalf','Wizard\'s fire and staff','magic',3,.24,['magic'],3,'https://tolkiengateway.net/wiki/The_Bridge_of_Khazad-d%C3%BBm','A Maia sent as an Istar in limited form; held the Bridge against Durin\'s Bane. Gandalf the White is a separate form and is not assumed.'],
 ['lotr:Saruman','Voice and wizardry','magic',3,.22,['magic'],3,'https://tolkiengateway.net/wiki/Saruman','Chief of the Istari and a Maia of Aulë; his power works largely through persuasion and craft rather than open battle.'],
 ['lotr:Sauron','Dark Lord\'s might','magic',4,.30,['magic'],3,'https://en.wikipedia.org/wiki/Sauron','Mightiest of the Maiar; fought Elendil and Gil-galad in person. Much of his power is bound to the One Ring, which is not assumed present.'],
 // Version 2 (2026-11-27): Yoda and Palpatine are the paramount Force users of their setting and move to tier 4
 // (docs/option-c/POWER_TIERS.md rubric). Version 1 keeps them at tier 3.
 ['starwars:Yoda','Force mastery','psychic',4,.30,['psychic'],3,'https://www.sideshow.com/blog/a-small-and-powerful-jedi-yodas-greatest-feats/','Grand Master of the Jedi Order: absorbed Dooku\'s and Sidious\'s Force lightning and fought Sidious to a standstill (Revenge of the Sith); not an automatic win.'],
 ['starwars:Luke Skywalker','Force and lightsaber','psychic',3,.22,['psychic'],3,'https://www.starwars.com/films/star-wars-episode-6-return-of-the-jedi-story-gallery','Lost to Vader on Cloud City (The Empire Strikes Back) and overpowered him on the second Death Star (Return of the Jedi); the Jedi Knight of Return of the Jedi is modelled.'],
 ['starwars:Emperor Palpatine','Force lightning','elemental',4,.30,['elemental'],3,'https://www.starwars.com/films/star-wars-episode-3-revenge-of-the-sith-story-gallery','Killed three Jedi Masters and fought Windu and Yoda (Revenge of the Sith); lightning can be deflected or turned back by a skilled opponent.'],
 ['starwars:Count Dooku','Force lightning','elemental',3,.22,['elemental'],3,'https://www.sideshow.com/blog/a-small-and-powerful-jedi-yodas-greatest-feats/','Used Force lightning against Yoda, who absorbed it (Attack of the Clones).'],
 ['starwars:Darth Vader','Force choke and telekinesis','psychic',3,.22,['psychic'],3,'https://screenrant.com/star-wars-15-most-impressive-uses-of-the-force-in-the-movies/','Repeated Force chokes (A New Hope, The Empire Strikes Back, Rogue One); the lightsaber is his main weapon and choking needs a target he can perceive.'],
 ['mcu:Doctor Strange','Mystic arts','magic',4,.32,['magic'],3,'https://www.marvel.com/characters/doctor-strange-stephen-strange/in-comics','Sorcerer Supreme drawing on the Vishanti and the Eye of Agamotto; the title and patrons have been lost and regained, so this is not an automatic win.'],
 ['dc:Doctor Fate','Magic of Order','magic',4,.30,['magic'],3,'https://en.wikipedia.org/wiki/Nabu_(DC_Comics)','Power comes from Nabu, a Lord of Order, through the Helmet of Fate; without the helmet Fate is far weaker.'],
 ['dc:Zatanna','Backwards spellcasting','magic',3,.24,['magic'],3,'https://www.dc.com/characters/zatanna','Spells cast by speaking backwards; silencing or disrupting her speech blocks them.'],
 ['toons:Genie','Phenomenal cosmic power','magic',4,.26,['magic'],3,'https://en.wikipedia.org/wiki/Genie_(Disney)','Bound by his rules (no killing, no romance, no revival); a freed Genie has "semi-phenomenal" power. Arena use is bounded and not wish-granting.'],
 ['mcu:The Watcher','Cosmic intervention','cosmic',4,.30,['cosmic'],4,'https://www.marvel.com/comics/guides/2196/when-the-watcher-does-more-than-watch','Uatu has a non-interference oath; being drafted for battle assumes he chooses to intervene.'],
 ['mcu:Odin','Odinforce discharge','magic',4,.32,['magic','cosmic'],3,'https://latency.marvel.com/comics/discover/1048/odin','Odinforce requires replenishment during Odinsleep; no automatic victory.'],
 // Publisher-grounded exceptional beings, with continuity limits from the existing exceptional-power register.
 ['dc:Anti-Monitor','Antimatter wave','cosmic',5,.38,['cosmic'],4,'https://www.dc.com/characters/anti-monitor','Multiversal feats are scenario-dependent, not instant arena obliteration.'],
 ['dc:Mister Mxyzptlk','Fifth-dimensional revision','reality',5,.40,['reality'],4,'https://www.dc.com/blog/2024/05/02/invasion-of-the-imps-five-magical-pranksters-from-the-fifth-dimension','Trickable and bound by narrative banishment conventions.'],
 ['dc:Doctor Manhattan','Matter reconstitution','reality',5,.40,['reality'],4,'https://www.dc.com/blog/2024/08/28/we-may-have-been-entirely-wrong-about-why-doctor-manhattan-goes-to-mars','Temporal perspective and motivations constrain intervention.'],
 ['dc:The Spectre','Spectral judgment','magic',5,.38,['magic','reality'],4,'https://www.dc.com/graphic-novels/dc-finest-the-spectre-the-wrath-of-the-spectre','Dependent on host and divine mandate.'],
 ['dc:Dream of the Endless','Dream manifestation','reality',4,.26,['reality'],4,'https://www.dc.com/characters','Dream realm influence does not guarantee waking-arena victory.'],
 ['mcu:Franklin Richards','Reality reshape','reality',5,.40,['reality'],4,'https://www.marvel.com/comics/discover/2513/the-children-of-the-fantastic-four','Powers vary by age, depletion and storyline.'],
 ['mcu:Galactus','Power Cosmic discharge','cosmic',5,.38,['cosmic'],4,'https://www.marvel.com/teams-and-groups/heralds-of-galactus','Hunger and feeding state matter.'],
// Marvel Celestials (added 2026-12-08): sourced from the Celestial pages in the research records.
 ["mcu:Arishem the Judge","Celestial judgment","cosmic",5,0.38,["cosmic"],4,"https://en.wikipedia.org/wiki/Arishem_the_Judge","Comic Arishem judges and delegates the killing to Exitar; he does not duel, and the film version needs a Celestial Emergence to act."],
 ["mcu:Tiamut the Dreaming Celestial","Celestial Emergence","cosmic",4,0.3,["cosmic"],4,"https://marvel.fandom.com/wiki/Celestials","Dormant for most of its history; the film version was stopped before it fully emerged, and the comic one was buried and left the plane."],
 ["mcu:Eson the Searcher","Infinity Stone annihilation","cosmic",4,0.28,["cosmic"],4,"https://marvel.fandom.com/wiki/Celestials","The MCU feat is a recording of him using an Infinity Stone; comic Eson is a scout and no fight is documented."],
 ["mcu:Exitar the Exterminator","Planetary extermination","cosmic",5,0.38,["cosmic"],4,"https://marvel.fandom.com/wiki/Exitar_(Earth-616)","Acts only on Arishem's sentence; Thor killed or ended him with Jarnbjorn and the pages disagree on how he died."],
 ["mcu:Nezarr the Calculator","Cosmic energy blast","cosmic",4,0.3,["cosmic"],4,"https://marvelcodex.com/_export/xhtml/the_celestials","Documented in one fight with Odin in Destroyer armor; his usual role is calculation, not combat."],
 ["mcu:Ziran the Tester","Uni-Mind dispersal","cosmic",4,0.3,["cosmic"],4,"https://marvelcodex.com/_export/xhtml/the_celestials","The documented feat is one clash with the Eternals' Uni-Mind; his usual role is testing, not fighting."],
 ["mcu:Jemiah the Analyzer","Celestial cosmic energy","cosmic",4,0.28,["cosmic"],4,"https://classicmarvelforever.com/cms/celestials.html","No individual attack is documented; this is the standard Celestial power the sources assign to every Host member."],
 ["mcu:Gammenon the Gatherer","Life-seed conversion","cosmic",4,0.28,["cosmic"],4,"https://classicmarvelforever.com/cms/celestials.html","Documented as specimen collection; the capsules hold targets in suspended animation and Ajak restored the agents in the cited page."],
 ["mcu:Hargen the Measurer","Celestial cosmic energy","cosmic",4,0.28,["cosmic"],4,"https://classicmarvelforever.com/cms/celestials.html","No individual attack is documented; this is the standard Celestial power the sources assign to every Host member."],
 ["mcu:Oneg the Prober","Celestial cosmic energy","cosmic",4,0.28,["cosmic"],4,"https://classicmarvelforever.com/cms/celestials.html","No individual attack is documented; this is the standard Celestial power the sources assign to every Host member."],
 ["mcu:Tefral the Surveyor","Celestial cosmic energy","cosmic",4,0.28,["cosmic"],4,"https://classicmarvelforever.com/cms/celestials.html","No individual attack is documented; this is the standard Celestial power the sources assign to every Host member."],
// X-Men additions (2026-12-10): sourced from the Wikipedia pages cited in the research batch.
 ["mcu:Cyclops", "Optic blast", "elemental", 3, 0.26, ["elemental"], 4, "https://en.wikipedia.org/wiki/Cyclops_(Marvel_Comics)", "Beam is concussive and needs the visor to stay controlled; no durability beyond a trained human body."],
 ["mcu:Cyclops|Phoenix Five Cyclops", "Phoenix-boosted optic blast", "cosmic", 4, 0.3, ["cosmic"], 4, "https://en.wikipedia.org/wiki/Avengers_vs._X-Men", "Only holds the Phoenix share during Avengers vs. X-Men; Hope and Scarlet Witch ended it."],
 ["mcu:Gambit|Horseman Death", "Death Charge", "elemental", 3, 0.26, ["elemental"], 4, "https://en.wikipedia.org/wiki/Gambit_(Marvel_Comics)", "Mood is unstable and the form depends on Apocalypse's Celestial tech."],
 ["mcu:Juggernaut|Kuurth, Breaker of Stone", "Stone-breaking charge", "melee", 4, 0.28, ["melee"], 4, "https://en.wikipedia.org/wiki/Juggernaut_(Marvel_Comics)", "Still a charge; helmet loss exposes him to telepathy."],
 ["mcu:Juggernaut|Captain Universe", "Uni-Power strike", "cosmic", 4, 0.26, ["cosmic"], 4, "https://en.wikipedia.org/wiki/Juggernaut_(Marvel_Comics)", "Uni-Power is temporary and tied to the Gauntlet storyline."],
 ["mcu:Juggernaut|Trion Juggernaut", "Boosted Crimson Gem charge", "melee", 4, 0.3, ["melee"], 4, "https://en.wikipedia.org/wiki/Juggernaut_(Marvel_Comics)", "Only the Trion saga documents the thousandfold boost."],
 ["mcu:Beast|Cat-Beast", "Feline claws", "melee", 2, 0.16, ["melee"], 4, "https://en.wikipedia.org/wiki/Beast_(Marvel_Comics)", "Loses superhuman dexterity and harms his health."],
 ["mcu:Kitty Pryde|Black Vortex Kitty", "Cosmic phase strike", "cosmic", 4, 0.26, ["cosmic"], 4, "https://en.wikipedia.org/wiki/Kitty_Pryde", "Black Vortex augmentation is temporary."],
 ["mcu:Mister Sinister|Dreaming Celestial Sinister", "Celestial copy-making", "cosmic", 3, 0.24, ["cosmic"], 4, "https://en.wikipedia.org/wiki/Mister_Sinister", "Lost the enhanced power after the X-Men defeated him."],
 ["mcu:Mystique|Radiation Mystique", "Talon strikes", "melee", 2, 0.16, ["melee"], 4, "https://en.wikipedia.org/wiki/Mystique_(Marvel_Comics)", "Alternate-continuity power-up."],
 ["mcu:Sabretooth|Weapon X Sabretooth", "Adamantium claws", "melee", 3, 0.2, ["melee"], 4, "https://en.wikipedia.org/wiki/Sabretooth_(character)", "Healing factor can be disabled; no feat for this form."],
 ["mcu:Storm", "Lightning and storm", "elemental", 3, 0.26, ["elemental"], 4, "https://en.wikipedia.org/wiki/Storm_(Marvel_Comics)", "Powers depend on willpower and emotions; claustrophobia and heat strain limit her."],
 ["mcu:Rogue", "Absorbed Ms. Marvel strike", "melee", 3, 0.2, ["melee"], 4, "https://en.wikipedia.org/wiki/Rogue_(Marvel_Comics)", "Power comes from the permanently absorbed Carol Danvers powers; touch absorption drains lives."],
 ["mcu:Beast", "Superhuman brawling", "melee", 2, 0.14, ["melee"], 4, "https://en.wikipedia.org/wiki/Beast_(Marvel_Comics)", "Superhuman but not above the heaviest hitters."],
 ["mcu:Nightcrawler", "Teleporting sword strike", "melee", 2, 0.14, ["melee"], 4, "https://en.wikipedia.org/wiki/Nightcrawler_(character)", "Short teleport range; low durability."],
 ["mcu:Gambit", "Charged card", "elemental", 3, 0.22, ["elemental"], 4, "https://en.wikipedia.org/wiki/Gambit_(Marvel_Comics)", "Charging takes time and scales with the object mass."],
 ["mcu:Kitty Pryde", "Phased strike", "melee", 2, 0.14, ["melee"], 4, "https://en.wikipedia.org/wiki/Kitty_Pryde", "Low damage; adamantium and magic can hurt her while phased."],
 ["mcu:Magneto", "Magnetic assault", "elemental", 4, 0.3, ["elemental"], 4, "https://en.wikipedia.org/wiki/Magneto_(Marvel_Comics)", "Helmet defends his mind, not his body; power loss and Magneto Protocols exist."],
 ["mcu:Mystique", "Shapeshifter ambush", "melee", 2, 0.14, ["melee"], 4, "https://en.wikipedia.org/wiki/Mystique_(Marvel_Comics)", "Skill and infiltration, not a power edge over strong mutants."],
 ["mcu:Sabretooth", "Claw slash", "melee", 3, 0.18, ["melee"], 4, "https://en.wikipedia.org/wiki/Sabretooth_(character)", "Healing factor can be disabled; repeatedly beaten by Wolverine."],
 ["mcu:Apocalypse", "Molecular energy assault", "cosmic", 4, 0.3, ["cosmic"], 4, "https://en.wikipedia.org/wiki/Apocalypse_(Marvel_Comics)", "Repeatedly killed; depends on Celestial technology and host bodies."],
 ["mcu:Juggernaut", "Unstoppable charge", "melee", 4, 0.28, ["melee"], 4, "https://en.wikipedia.org/wiki/Juggernaut_(Marvel_Comics)", "Helmet loss exposes him to telepathy; momentum can be redirected."],
 ["mcu:Mister Sinister", "Clone and genetic assault", "psychic", 3, 0.22, ["psychic"], 4, "https://en.wikipedia.org/wiki/Mister_Sinister", "Powers declined and he relies on clones that are often destroyed."],
// Knull (2026-12-12): sourced from the research record claude-mcu-20261212-knull.json. Tier 5: he cut off a Celestial's head (Venom vol. 4 #4).
 ["mcu:Knull", "Living abyss and All-Black", "cosmic", 5, 0.38, ["cosmic", "melee"], 4, "https://marvel.fandom.com/wiki/Knull_(Earth-616)", "Light is his weakness: Eddie Brock with the Enigma Force destroyed him (King in Black #5), the Silver Surfer blasted him with a star, and Thor tore off his jaw; hubris makes him underestimate foes."],
 ["mcu:Knull|King in All", "Union of light and darkness", "cosmic", 5, 0.4, ["cosmic", "melee"], 4, "https://en.wikipedia.org/wiki/Queen_in_Black", "Held only at the end of Queen in Black (2026); consumed in an explosion inside Venomworld's mindscape soon after."],
// Anime pool (2026-12-14): sourced from research/option-c/batches/claude-anime-20261214.json.
 ["anime:Goku", "Kamehameha", "energy", 4, 0.34, ["energy", "melee"], 3, "https://en.wikipedia.org/wiki/Goku", "Lets foes power up first; Kaio-ken and higher forms strain his body."],
 ["anime:Goku|Great Ape", "Great Ape mouth energy wave", "energy", 3, 0.26, ["melee"], 3, "https://dragonball.fandom.com/wiki/Great_Ape", "Loses all control; cutting the tail ends the form."],
 ["anime:Goku|Super Saiyan", "Super Saiyan Kamehameha", "energy", 4, 0.34, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Super_Saiyan", "Super Saiyan 3 drains his energy quickly."],
 ["anime:Goku|Super Saiyan 4", "Super Saiyan 4 Kamehameha", "energy", 4, 0.36, ["energy", "melee"], 3, "https://comicbook.com/anime/news/dragon-ball-daima-super-saiyan-4-explained", "Tail-dependent form shown only in Daima."],
 ["anime:Goku|Super Saiyan Blue", "God Kamehameha", "energy", 5, 0.38, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Super_Saiyan_Blue", "Drains his stamina; Kaio-ken stacking injures him."],
 ["anime:Goku|Ultra Instinct", "Silver Dragon Flash", "melee", 5, 0.4, ["melee", "energy"], 3, "https://dragonball.fandom.com/wiki/Ultra_Instinct", "Cannot hold the form for long and collapses afterwards."],
 ["anime:Frieza", "Death Ball", "energy", 4, 0.32, ["energy", "melee"], 3, "https://en.wikipedia.org/wiki/Frieza", "Arrogant and toys with foes; untrained before Resurrection 'F'."],
 ["anime:Frieza|Golden Frieza", "Golden Death Beam", "energy", 4, 0.36, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Golden_Frieza", "Early stamina drain in the form."],
 ["anime:Frieza|Black Frieza", "Black Frieza strike", "energy", 5, 0.4, ["energy", "melee"], 3, "https://comicbook.com/anime/news/dragon-ball-super-chapter-87-spoilers-black-frieza-explained", "Shown only in a few manga chapters."],
 ["anime:Piccolo", "Special Beam Cannon", "energy", 3, 0.38, ["energy", "melee"], 3, "https://en.wikipedia.org/wiki/Piccolo_(Dragon_Ball)", "Needs time to charge; regeneration costs stamina."],
 ["anime:Piccolo|Orange Piccolo", "Orange Special Beam Cannon", "energy", 4, 0.38, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Orange_Piccolo", "Cell Max overpowered him before Gohan arrived."],
 ["anime:Hit", "Time-Skip strike", "reality", 4, 0.36, ["melee"], 3, "https://dragonball.fandom.com/wiki/Hit", "Time-Skip lasts well under a second; Goku learned to break it."],
 ["anime:Saitama", "Serious Punch", "melee", 5, 0.45, ["melee", "energy"], 3, "https://en.wikipedia.org/wiki/Saitama_(One-Punch_Man)", "Bored and careless; no ranged attack other than shockwaves."],
 ["anime:Satoru Gojo", "Hollow Purple", "energy", 4, 0.36, ["melee", "energy"], 3, "https://en.wikipedia.org/wiki/Satoru_Gojo", "Prison Realm sealing; Sukuna's world-cutting slash killed him."],
 ["anime:Ichigo Kurosaki", "Getsuga Tenshō", "energy", 3, 0.3, ["melee"], 3, "https://en.wikipedia.org/wiki/Ichigo_Kurosaki", "Cannot use Kidō; reckless."],
 ["anime:Ichigo Kurosaki|Bankai (Tensa Zangetsu)", "Black Getsuga Tenshō", "energy", 4, 0.34, ["melee"], 3, "https://bleach.fandom.com/wiki/Zangetsu_(Ichigo%27s_Zanpakut%C5%8D)", "Draining on his body when held for a long fight."],
 ["anime:Ichigo Kurosaki|Vasto Lorde Ichigo", "Vasto Lorde Cero", "energy", 4, 0.36, ["melee", "energy"], 3, "https://bleach.fandom.com/wiki/Ichigo_Kurosaki", "No self-control; attacked his own ally."],
 ["anime:Ichigo Kurosaki|Mugetsu (Final Getsuga Tenshō)", "Mugetsu", "energy", 4, 0.45, ["melee", "energy"], 4, "https://bleach.fandom.com/wiki/Mugetsu", "Costs him all his Soul Reaper powers."],
 ["anime:Tobi (Obito Uchiha)", "Kamui", "reality", 4, 0.3, ["melee", "elemental"], 3, "https://en.wikipedia.org/wiki/Obito_Uchiha", "Must turn solid to attack."],
 ["anime:Tobi (Obito Uchiha)|Ten-Tails Jinchūriki Obito", "Truth-Seeking Balls", "cosmic", 4, 0.38, ["melee", "elemental"], 3, "https://naruto.fandom.com/wiki/Ten-Tails", "Naruto pulled the tailed beasts out of him."],
 ["anime:Jinbe", "Fish-Man Karate: Vagabond Drill", "elemental", 3, 0.28, ["melee", "elemental"], 3, "https://onepiece.fandom.com/wiki/Jinbe", "Strongest in or near water."],
 ["anime:Koro-sensei", "Mach 20 tentacle strikes", "melee", 3, 0.24, ["melee"], 3, "https://en.wikipedia.org/wiki/Koro-sensei", "Anti-sensei weapons and water weaken him."],
 ["anime:Doraemon", "Air Cannon", "tech", 2, 0.18, ["tech"], 3, "https://en.wikipedia.org/wiki/Doraemon_(character)", "Every power is a gadget that can break or be stolen."],
// Anime batch 2B (2026-12-17): sourced from research/option-c/batches/claude-anime-20261217-batch-2b.json.
 ["anime:Monkey D. Luffy", "Gomu Gomu no Jet Gatling", "melee", 3, 0.28, ["melee"], 3, "https://en.wikipedia.org/wiki/Monkey_D._Luffy", "Cannot swim; sea water and seastone drain him."],
 ["anime:Monkey D. Luffy|Gear 4 (Boundman)", "Gomu Gomu no King Kong Gun", "melee", 4, 0.34, ["melee"], 3, "https://www.cbr.com/one-piece-luffy-gear-fourth-facts/", "Short time limit and ten minutes without Haki afterwards."],
 ["anime:Monkey D. Luffy|Gear 5 (Sun God Nika)", "Bajrang Gun", "reality", 5, 0.4, ["melee", "energy"], 3, "https://onepiece.fandom.com/wiki/Nika", "Drains his stamina fast; the form ends with him exhausted."],
 ["anime:Roronoa Zoro", "Asura: Ichibugin", "melee", 3, 0.34, ["melee"], 3, "https://en.wikipedia.org/wiki/Roronoa_Zoro", "Gets lost; Enma drains his Haki."],
 ["anime:Kaido", "Thunder Bagua", "melee", 4, 0.36, ["melee"], 3, "https://onepiece.fandom.com/wiki/Kaido", "Drunken mood swings; lost to Gear Fifth Luffy."],
 ["anime:Kaido|Azure Dragon", "Boro Breath", "elemental", 4, 0.36, ["elemental", "energy"], 3, "https://onepiece.fandom.com/wiki/Uo_Uo_no_Mi,_Model:_Seiryu", "The Scabbards' Oden techniques cut his scales."],
 ["anime:Naruto Uzumaki", "Wind Release: Rasenshuriken", "elemental", 4, 0.34, ["melee", "elemental"], 3, "https://en.wikipedia.org/wiki/Naruto_Uzumaki", "Easily baited through his friends; clones share his chakra."],
 ["anime:Naruto Uzumaki|Sage Mode", "Sage Art: Massive Rasengan", "energy", 4, 0.34, ["melee", "energy"], 3, "https://naruto.fandom.com/wiki/Sage_Mode", "Needs stillness to recharge natural energy."],
 ["anime:Naruto Uzumaki|Kurama Chakra Mode", "Tailed Beast Bomb", "energy", 4, 0.38, ["energy", "melee"], 3, "https://naruto.fandom.com/wiki/Kurama", "Drains both Naruto and Kurama."],
 ["anime:Naruto Uzumaki|Six Paths Sage Mode", "Six Paths: Ultra-Big Ball Rasenshuriken", "cosmic", 5, 0.4, ["melee", "energy"], 3, "https://naruto.fandom.com/wiki/Six_Paths_Sage_Mode", "Lasted only for the war's final battles."],
 ["anime:Naruto Uzumaki|Baryon Mode", "Baryon Mode strikes", "melee", 5, 0.42, ["melee", "energy"], 3, "https://gamerant.com/what-is-narutos-baryon-mode/", "One-time mode; it burns Naruto's life too and killed Kurama."],
 ["anime:Sasuke Uchiha", "Chidori", "elemental", 4, 0.34, ["melee", "elemental"], 3, "https://en.wikipedia.org/wiki/Sasuke_Uchiha", "Mangekyō strain; Amenotejikara must recharge."],
 ["anime:Sasuke Uchiha|Perfect Susanoo", "Indra's Arrow", "energy", 5, 0.4, ["energy", "elemental"], 3, "https://naruto.fandom.com/wiki/Susanoo", "Huge chakra cost; it drains him fast."],
 ["anime:Itachi Uchiha", "Amaterasu", "elemental", 4, 0.34, ["melee", "elemental"], 3, "https://en.wikipedia.org/wiki/Itachi_Uchiha", "Terminal illness and Mangekyō strain."],
 ["anime:Ryomen Sukuna", "Malevolent Shrine", "energy", 4, 0.42, ["melee", "energy"], 3, "https://jujutsu-kaisen.fandom.com/wiki/Sukuna", "Bound to his vessel; Yuji's Black Flashes on his soul broke his hold."],
 ["anime:Ryomen Sukuna|Heian-era True Form", "Four-armed Dismantle", "energy", 4, 0.4, ["melee", "energy"], 3, "https://jujutsu-kaisen.fandom.com/wiki/Sukuna", "Lost once Yuji struck his soul with Black Flashes and the others wore him down."],
 ["anime:Tanjiro Kamado", "Hinokami Kagura: Clear Blue Sky", "melee", 3, 0.32, ["melee"], 3, "https://en.wikipedia.org/wiki/Tanjiro_Kamado", "A human body; wounds pile up and slow him."],
 ["anime:Tanjiro Kamado|Demon Slayer Mark", "Sun Breathing: Thirteenth Form", "melee", 3, 0.36, ["melee"], 3, "https://kimetsu-no-yaiba.fandom.com/wiki/Tanjiro_Kamado", "The Mark burns his life away; he nearly died in the final battle."],
 ["anime:Muzan Kibutsuji", "Flesh whip barrage", "melee", 4, 0.36, ["melee"], 3, "https://en.wikipedia.org/wiki/List_of_Demon_Slayer:_Kimetsu_no_Yaiba_characters", "Burns to ash in sunlight; Tamayo's drug aged him nine thousand years."],
 ["anime:Izuku Midoriya (Deku)", "Detroit Smash", "melee", 3, 0.32, ["melee", "energy"], 3, "https://en.wikipedia.org/wiki/Izuku_Midoriya", "Overusing One For All breaks his own bones."],
 ["anime:Izuku Midoriya (Deku)|One For All 100%", "United States of Smash", "melee", 4, 0.36, ["melee", "energy"], 3, "https://myheroacademia.fandom.com/wiki/One_For_All", "The power is spent at the end and his body is wrecked."],
 ["anime:All Might", "United States of Smash", "melee", 3, 0.36, ["melee"], 3, "https://en.wikipedia.org/wiki/All_Might", "His muscle form runs out after a few hours a day."],
 ["anime:All Might|Prime All Might", "Prime Detroit Smash", "melee", 4, 0.36, ["melee"], 3, "https://myheroacademia.fandom.com/wiki/All_Might", "This was the fight where All For One wounded him for life."],
 ["anime:Eren Yeager", "Twin-blade nape strike", "melee", 2, 0.28, ["melee"], 3, "https://en.wikipedia.org/wiki/Eren_Yeager", "An average swordsman until he transforms; ODM gas runs out."],
 ["anime:Eren Yeager|Attack Titan", "Hardened Titan punch", "melee", 3, 0.32, ["melee"], 3, "https://attackontitan.fandom.com/wiki/Attack_Titan", "A cut to the nape ends the form and exposes Eren."],
 ["anime:Eren Yeager|Founding Titan (Rumbling)", "The Rumbling", "cosmic", 5, 0.4, ["melee", "energy"], 4, "https://attackontitan.fandom.com/wiki/Founding_Titan", "His real body sits inside the spine where Mikasa reached him."],
 ["anime:Levi Ackerman", "Spinning blade attack", "melee", 2, 0.3, ["melee"], 3, "https://en.wikipedia.org/wiki/Levi_Ackerman", "Ordinary human durability; gas and blades run out."],
 ["anime:Mikasa Ackerman", "Twin-blade nape strike", "melee", 2, 0.3, ["melee"], 3, "https://en.wikipedia.org/wiki/Mikasa_Ackerman", "Ordinary human durability; gas and blades run out."],
 ["anime:Sōsuke Aizen", "Hado #90 Kurohitsugi", "energy", 4, 0.36, ["melee", "energy"], 3, "https://en.wikipedia.org/wiki/Sōsuke_Aizen", "Arrogant; touching the blade before its release breaks his hypnosis."],
 ["anime:Sōsuke Aizen|Hōgyoku Fusion", "Full-incantation Kurohitsugi", "energy", 5, 0.4, ["melee", "energy"], 3, "https://bleach.fandom.com/wiki/Hōgyoku", "Urahara's sealing Kidō bound him once Mugetsu wore him down."],
 ["anime:Edward Elric", "Stone spike transmutation", "elemental", 3, 0.3, ["melee", "elemental"], 3, "https://en.wikipedia.org/wiki/Edward_Elric", "Automail breaks; alchemy needs raw material at hand."],
 ["anime:Gon Freecss", "Jajanken: Rock", "melee", 2, 0.3, ["melee"], 3, "https://en.wikipedia.org/wiki/Gon_Freecss", "Rock needs a charge-up that foes can see coming."],
 ["anime:Gon Freecss|Adult Gon", "Jajanken: Rock (Pact)", "melee", 4, 0.36, ["melee"], 3, "https://hunterxhunter.fandom.com/wiki/Gon_Freecss", "The Pact nearly kills him and leaves him without Nen."],
 ["anime:Killua Zoldyck", "Thunderbolt", "energy", 3, 0.3, ["melee", "energy"], 3, "https://en.wikipedia.org/wiki/Killua_Zoldyck", "Must recharge his stored electricity after heavy use."],
 ["anime:Killua Zoldyck|Godspeed", "Speed of Lightning", "energy", 3, 0.34, ["melee", "energy"], 3, "https://hunterxhunter.fandom.com/wiki/Killua_Zoldyck", "Burns through his stored electricity within minutes."],
 ["anime:Jotaro Kujo", "Star Platinum: The World", "reality", 4, 0.36, ["melee"], 3, "https://en.wikipedia.org/wiki/Jotaro_Kujo", "Stopped time lasts only seconds; Stand damage hits him too."],
 ["anime:DIO", "The World: MUDA rush", "reality", 4, 0.38, ["melee"], 3, "https://en.wikipedia.org/wiki/Dio_Brando", "Sunlight destroys him; Jotaro learned to move in stopped time."],
 ["anime:Sailor Moon (Usagi Tsukino)", "Moon Princess Halation", "magic", 3, 0.26, ["magic"], 3, "https://en.wikipedia.org/wiki/Sailor_Moon_(character)", "Using the Silver Crystal at full power can kill her."],
 ["anime:Sailor Moon (Usagi Tsukino)|Super Sailor Moon", "Rainbow Moon Heartache", "magic", 3, 0.3, ["magic"], 3, "https://sailormoon.fandom.com/wiki/Super_Sailor_Moon", "Still the same fragile girl behind the Holy Grail's power."],
 ["anime:Sailor Moon (Usagi Tsukino)|Eternal Sailor Moon", "Starlight Honeymoon Therapy Kiss", "magic", 4, 0.32, ["magic"], 3, "https://sailormoon.fandom.com/wiki/Eternal_Sailor_Moon", "Still the same fragile girl behind the Silver Crystal."],
 ["anime:Tatsumaki", "Telekinetic crush", "psychic", 4, 0.36, ["psychic", "energy"], 3, "https://en.wikipedia.org/wiki/List_of_One-Punch_Man_characters", "Frail body once her barrier drops; exhaustion weakens her power."],
 ["anime:Frieren", "Zoltraak", "magic", 3, 0.32, ["magic"], 3, "https://en.wikipedia.org/wiki/Frieren", "A frail body; a blind spot opens while she casts."],
 ["anime:Denji (Chainsaw Man)", "Chainsaw rip", "melee", 3, 0.32, ["melee"], 3, "https://en.wikipedia.org/wiki/Denji_(Chainsaw_Man)", "Runs out of blood quickly and is easily manipulated."],
 ["anime:Spike Spiegel", "Jericho 941 shot", "tech", 1, 0.2, ["tech"], 3, "https://en.wikipedia.org/wiki/Spike_Spiegel", "An ordinary human body with no powers behind the gun."],
// Anime batch 2A, Dragon Ball (2026-12-17): sourced from research/option-c/batches/claude-anime-20261217-dragon-ball-2a.json.
 ["anime:Vegeta", "Final Flash", "energy", 4, 0.36, ["energy", "melee"], 3, "https://en.wikipedia.org/wiki/Vegeta", "Pride makes him let foes power up."],
 ["anime:Vegeta|Super Saiyan", "Big Bang Attack", "energy", 4, 0.34, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Super_Saiyan", "Pride makes him reckless against stronger foes."],
 ["anime:Vegeta|Super Saiyan Blue (Evolved)", "Blue Final Flash", "energy", 5, 0.38, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Super_Saiyan_Blue", "Drains his stamina quickly."],
 ["anime:Vegeta|Ultra Ego", "Hakai energy strike", "cosmic", 5, 0.4, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/God_of_Destruction_Power", "Takes huge damage by design."],
 ["anime:Vegeta|Super Saiyan 3", "Super Saiyan 3 Galick Gun", "energy", 4, 0.36, ["energy", "melee"], 3, "https://sportskeeda.com/anime/dragon-ball-daima-episode-12-vegeta-turns-super-saiyan-3-majin-duu-defeats-tamagami-one", "Burns through energy fast."],
 ["anime:Gohan", "Masenko", "energy", 4, 0.34, ["energy", "melee"], 3, "https://en.wikipedia.org/wiki/Gohan", "Lets training lapse; needs emotional triggers."],
 ["anime:Gohan|Super Saiyan 2", "Father-Son Kamehameha", "energy", 4, 0.38, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Super_Saiyan_2", "Overconfident; toys with his foe."],
 ["anime:Gohan|Ultimate Gohan", "Ultimate Kamehameha", "energy", 4, 0.36, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Gohan", "Overconfidence let Buu absorb more fighters."],
 ["anime:Gohan|Beast Gohan", "Beast Special Beam Cannon", "energy", 5, 0.42, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Gohan", "Triggered by rage when a loved one is hurt."],
 ["anime:Cell", "Solar Kamehameha", "energy", 4, 0.36, ["energy", "melee"], 3, "https://en.wikipedia.org/wiki/Cell_(Dragon_Ball)", "Arrogant showman; regeneration needs his core."],
 ["anime:Cell|Super Perfect Cell", "Super Perfect Kamehameha", "energy", 4, 0.38, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Cell", "Gohan overpowered him at the Cell Games."],
 ["anime:Majin Buu", "Candy Beam", "magic", 4, 0.32, ["magic", "energy"], 3, "https://en.wikipedia.org/wiki/Majin_Buu", "Childlike and easily distracted."],
 ["anime:Majin Buu|Super Buu", "Human Extinction Attack", "energy", 4, 0.36, ["energy", "magic"], 3, "https://dragonball.fandom.com/wiki/Super_Buu", "Absorbed fighters can be extracted."],
 ["anime:Majin Buu|Kid Buu", "Planet Burst", "energy", 4, 0.4, ["energy", "magic"], 3, "https://dragonball.fandom.com/wiki/Kid_Buu", "The Spirit Bomb destroyed him."],
 ["anime:Beerus", "Hakai", "cosmic", 5, 0.45, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Beerus", "Lazy and easily bribed with food."],
 ["anime:Broly", "Gigantic Roar", "energy", 4, 0.34, ["energy", "melee"], 3, "https://en.wikipedia.org/wiki/Dragon_Ball_Super:_Broly", "Rage costs him control of his power."],
 ["anime:Broly|Legendary Super Saiyan (Full Power)", "Eraser Cannon", "energy", 5, 0.4, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Broly_(Dragon_Ball_Super)", "Total loss of control in the full-power state."],
 ["anime:Jiren", "Power Impact", "energy", 4, 0.4, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Jiren", "Fights alone; teamwork beat him."],
 ["anime:Jiren|Full Power", "Full Power Energy Wave", "energy", 5, 0.4, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Jiren", "Overstraining leaves him exhausted."],
 ["anime:Future Trunks", "Shining Sword Attack", "melee", 4, 0.34, ["melee", "energy"], 3, "https://en.wikipedia.org/wiki/Trunks_(Dragon_Ball)", "Lost his timeline's fighters; bulky grades slow him."],
 ["anime:Future Trunks|Super Saiyan Rage", "Sword of Hope", "energy", 4, 0.4, ["melee", "energy"], 3, "https://dragonball.fandom.com/wiki/Super_Saiyan_Rage", "Zamasu's immortality outlasted him."],
 ["anime:Goku Black", "Black Kamehameha", "energy", 4, 0.34, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Goku_Black", "Arrogant contempt for mortals."],
 ["anime:Goku Black|Super Saiyan Rosé", "Violent Rage", "energy", 5, 0.38, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Super_Saiyan_Ros%C3%A9", "Arrogant contempt for mortals blinds him."],
 ["anime:Android 18", "Power Blitz", "energy", 3, 0.3, ["energy", "melee"], 3, "https://en.wikipedia.org/wiki/Android_18", "Cell absorbed her in the Cell saga."],
 ["anime:Krillin", "Destructo Disc", "energy", 3, 0.4, ["energy"], 3, "https://en.wikipedia.org/wiki/Krillin", "Far weaker than the Saiyans; the disc can miss."],
 ["anime:Master Roshi", "Kamehameha", "energy", 3, 0.3, ["energy", "melee"], 3, "https://en.wikipedia.org/wiki/Master_Roshi", "Old and easily distracted."],
 ["anime:Master Roshi|MAX Power", "MAX Power Kamehameha", "energy", 4, 0.36, ["energy", "melee"], 3, "https://dragonball.fandom.com/wiki/Master_Roshi", "Burns through his strength quickly."],
// Ghost Rider (Johnny Blaze) (2026-12-12): sourced from research/option-c/batches/claude-mcu-20261212-ghost-rider.json.
 ["mcu:Ghost Rider (Johnny Blaze)", "Hellfire and the Penance Stare", "magic", 3, 0.26, ["magic", "elemental"], 3, "https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-616)", "The Penance Stare fails on the remorseless (World War Hulk's Hulk, Galactus); Heaven-forged weapons can mutilate him."],
 ["mcu:Ghost Rider (Johnny Blaze)|King of Hell", "Damnation Stare", "magic", 4, 0.28, ["magic", "elemental"], 3, "https://www.gamesradar.com/the-war-for-hell-ends-in-ghost-rider-king-in-black-1-spoilers", "Held only during his reign (2018-2021); using the stare on demons corrupts him toward Mephisto (Ghost Rider vol. 9 #7)."],
// Marvel top-45 batch (2026-12-14): sourced from research/option-c/batches/claude-mcu-20261214-top45.json.
 ["mcu:Venom", "Symbiote tendril barrage", "melee", 3, 0.3, ["melee", "physical"], 3, "https://en.wikipedia.org/wiki/Eddie_Brock", "High-pitched sound weakens the symbiote and can stun Eddie."],
 ["mcu:Venom|King in Black", "Hive-king axe of light", "cosmic", 4, 0.32, ["cosmic", "melee"], 3, "https://en.wikipedia.org/wiki/King_in_Black", "The hive connection ages his human body rapidly."],
 ["mcu:Carnage", "Symbiote blade frenzy", "melee", 3, 0.32, ["melee", "physical"], 3, "https://en.wikipedia.org/wiki/Cletus_Kasady", "Sonic attacks separate him from the symbiote."],
 ["mcu:Red Hulk", "Overheating gamma blows", "melee", 3, 0.3, ["melee", "energy"], 3, "https://en.wikipedia.org/wiki/Red_Hulk", "Rising heat weakens him; the Hulk knocked him out when he overheated."],
 ["mcu:Mephisto", "Hellfire and soul-binding magic", "magic", 4, 0.32, ["magic", "elemental"], 4, "https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics)", "Cannot control a will without a pact; pure-hearted souls resist him."],
 ["mcu:Colossus", "Organic steel haymaker", "melee", 3, 0.26, ["melee", "physical"], 3, "https://en.wikipedia.org/wiki/Colossus_(character)", "Extreme heat then supercooling can crack his steel."],
 ["mcu:Miles Morales", "Venom strike", "energy", 3, 0.28, ["melee", "energy"], 3, "https://en.wikipedia.org/wiki/Miles_Morales", "The mega venom blast leaves him dizzy and needing to recharge."],
// Thanos's Black Order (2026-12-16): sourced from research/option-c/batches/claude-mcu-20261216-black-order.json.
 ["mcu:Ebony Maw", "Telekinetic debris binding", "psychic", 3, 0.22, ["psychic"], 3, "https://en.wikipedia.org/wiki/Ebony_Maw", "Not a fighter: break his focus or reach him physically and his hold fails."],
 ["mcu:Proxima Midnight", "Star-forged spear volley", "energy", 2, 0.18, ["energy"], 3, "https://en.wikipedia.org/wiki/Proxima_Midnight", "Telekinetic or stronger foes can throw her aside; Scarlet Witch killed her this way."],
 ["mcu:Corvus Glaive", "Vibranium-piercing glaive", "melee", 2, 0.19, ["melee"], 3, "https://en.wikipedia.org/wiki/Corvus_Glaive", "Take the glaive and he loses his immortality; Vision killed him with it."],
 ["mcu:Cull Obsidian", "Chain-hammer smash", "melee", 2, 0.18, ["melee"], 3, "https://www.marvel.com/characters/cull-obsidian/on-screen", "Slow against agile foes; portals and force fields beat him where blows do not."],
// Toons top-45 batch (2026-12-14): sourced from research/option-c/batches/claude-toons-20261214-top45-*.json.
 ["toons:Twilight Sparkle", "Magic beam and teleport", "magic", 3, 0.26, ["magic"], 3, "https://en.wikipedia.org/wiki/Twilight_Sparkle", "Her strongest spells need preparation or her friends."],
 ["toons:Rainbow Dash", "Sonic Rainboom dive", "melee", 2, 0.22, ["melee"], 3, "https://en.wikipedia.org/wiki/Rainbow_Dash", "Overconfident; grounded without her wings."],
 ["toons:Pinkie Pie", "Party cannon blast", "melee", 2, 0.2, ["melee"], 3, "https://en.wikipedia.org/wiki/Pinkie_Pie", "Gags serve comedy rather than combat."],
 ["toons:Flame Princess", "Fireball barrage", "elemental", 3, 0.26, ["elemental"], 3, "https://adventuretime.fandom.com/wiki/Flame_Princess", "Water douses her flames and calms her power."],
 ["toons:Megamind", "De-gun and brainbots", "tech", 2, 0.24, ["tech"], 3, "https://en.wikipedia.org/wiki/Megamind", "Physically frail without his gadgets."],
 ["toons:Ice King", "Ice bolt", "elemental", 2, 0.22, ["elemental", "magic"], 3, "https://en.wikipedia.org/wiki/Ice_King", "Loses all power without the crown."],
 ["toons:Light Fury", "Plasma blast", "elemental", 3, 0.28, ["elemental"], 3, "https://howtotrainyourdragon.fandom.com/wiki/Light_Fury", "Cloaking needs a plasma blast first."],
 ["toons:Dragon (Shrek)", "Dragon fire", "elemental", 3, 0.26, ["elemental", "melee"], 3, "https://en.wikipedia.org/wiki/Dragon_(Shrek)", "Too big for tight spaces."],
 ["toons:Shere Khan", "Tiger pounce", "melee", 2, 0.24, ["melee"], 3, "https://en.wikipedia.org/wiki/Shere_Khan", "Fire breaks his nerve and sends him running."],
 ["toons:Princess Bubblegum", "Candy science arsenal", "tech", 2, 0.22, ["tech"], 3, "https://en.wikipedia.org/wiki/Princess_Bubblegum", "Relies on her inventions more than her own body."],
 ["toons:Manny (Ice Age)", "Tusk charge", "melee", 3, 0.26, ["melee"], 3, "https://en.wikipedia.org/wiki/List_of_Ice_Age_characters", "Slow and heavy, easy to outrun and outmaneuver."],
 ["toons:The Mask", "Pocket arsenal", "magic", 3, 0.26, ["magic", "melee"], 3, "https://en.wikipedia.org/wiki/The_Mask:_Animated_Series", "Loses everything if the mask comes off."],
 ["toons:White Diamond", "Color-draining ray", "psychic", 4, 0.3, ["psychic", "energy"], 4, "https://steven-universe.fandom.com/wiki/White_Diamond", "Her control broke when Steven exposed her flaw."],
 ["toons:Pink Diamond", "Shattering scream", "energy", 3, 0.26, ["energy", "psychic"], 3, "https://steven-universe.fandom.com/wiki/Pink_Diamond", "Smaller than the other Diamonds; impulsive."],
 ["toons:Lapis Lazuli", "Water fist", "elemental", 4, 0.3, ["elemental"], 3, "https://steven-universe.fandom.com/wiki/Lapis_Lazuli", "Needs water to work with."],
 ["toons:Amethyst", "Whip lash", "melee", 2, 0.24, ["melee"], 3, "https://steven-universe.fandom.com/wiki/Amethyst", "Smaller than other Quartzes."],
 ["toons:The Iron Giant", "Defensive ray", "tech", 4, 0.3, ["tech", "energy"], 4, "https://en.wikipedia.org/wiki/The_Iron_Giant", "His weapons activate when he is attacked."],
 ["toons:Captain Planet", "Elemental fist", "elemental", 3, 0.28, ["elemental", "melee"], 3, "https://en.wikipedia.org/wiki/Captain_Planet_and_the_Planeteers", "Pollution weakens him until he is cleaned."],
// Spawn (2026-12-17): sourced from research/option-c/batches/claude-games-20261217-spawn.json.
 ["games:Spawn", "Necroplasm blast and Hell chains", "magic", 3, 0.26, ["magic", "elemental"], 3, "https://en.wikipedia.org/wiki/Spawn_(character)", "Every necroplasm blast spends a limited supply; running dry sends him back to Hell (Wikipedia: Spawn)."],
 ["games:Spawn|Angel Form (Armageddon)", "Limitless necroplasm of the Mother", "cosmic", 4, 0.34, ["cosmic", "magic"], 3, "https://spawn.fandom.com/wiki/Spawn", "Held only for the Armageddon arc; God and Satan together killed him once, and his power level dropped afterward."],
// Invincible pool (2026-12-17): sourced from research/option-c/batches/claude-invincible-20261217-*.json.
 ["invincible:Invincible", "Viltrumite haymaker barrage", "melee", 3, 0.24, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Invincible_(Mark_Grayson)", "A Viltrumite-ear frequency drops him (#50), and he holds back from killing blows."],
 ["invincible:Invincible|Emperor Mark", "Emperor's sun-forged onslaught", "melee", 4, 0.32, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Invincible_(Mark_Grayson)", "A Viltrumite-ear frequency still drops him; his edge over Thragg came at the cost of a near-fatal fight."],
 ["invincible:Omni-Man", "Viltrumite war-hardened pummeling", "melee", 3, 0.27, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Nolan_Grayson", "A Viltrumite-ear frequency drops him, and Thragg outclasses him in every meeting."],
 ["invincible:Thragg", "Grand Regent's killing blows", "melee", 4, 0.36, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Thragg", "A Viltrumite-ear frequency hurts him, and his arrogance leaves beaten foes alive to return."],
 ["invincible:Conquest", "Veteran's brutal combination", "melee", 3, 0.27, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Conquest", "His joy in a long fight gives opponents openings; a Viltrumite-ear frequency hurts him."],
 ["invincible:Anissa", "Viltrumite ramming strike", "melee", 3, 0.26, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Anissa", "A Viltrumite-ear frequency hurts her; numbers overwhelmed her in the end (#139)."],
 ["invincible:Thaedus", "Ancient Viltrumite's blows", "melee", 3, 0.25, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Thaedus", "Old and outmatched by Thragg; a Viltrumite-ear frequency hurts him."],
 ["invincible:Kregg", "General's crushing assault", "melee", 3, 0.26, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Kregg", "A Viltrumite-ear frequency hurts him."],
 ["invincible:Kid Omni-Man", "Half-Viltrumite flurry", "melee", 3, 0.22, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Oliver_Grayson_II", "A child's rashness; far below an adult Viltrumite, as Conquest showed (#63)."],
 ["invincible:Atom Eve", "Matter-reshaping energy blast", "energy", 3, 0.24, ["energy", "melee"], 3, "https://imagecomics.fandom.com/wiki/Samantha_Eve_Wilkins", "Cannot reshape living matter, and big efforts drain her fast."],
 ["invincible:Allen the Alien", "Unopan champion haymakers", "melee", 3, 0.25, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Allen_the_Alien", "His single eye is a weak point (#133)."],
 ["invincible:Battle Beast", "Dornian mace and claw onslaught", "melee", 3, 0.3, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Thokk", "Battle rage makes him seek the strongest foe even at the cost of his life."],
 ["invincible:The Immortal", "Centuries-trained strikes", "melee", 3, 0.23, ["melee"], 3, "https://imagecomics.fandom.com/wiki/The_Immortal", "Dismemberment leaves him helpless until reassembled."],
 ["invincible:Robot", "Combat drone barrage", "tech", 2, 0.18, ["tech"], 3, "https://imagecomics.fandom.com/wiki/Rudolph_Conners", "Every power is a machine that can be broken or cut off from him."],
 ["invincible:Rex Splode", "Charged-object explosion", "energy", 2, 0.2, ["energy", "melee"], 3, "https://imagecomics.fandom.com/wiki/Rex_Sloan", "Only inorganic objects take a charge, and the blast can hurt him too."],
 ["invincible:Dupli-Kate", "Duplicate dogpile", "melee", 1, 0.1, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Kate_Cha", "Each copy is an ordinary woman's strength and toughness."],
 ["invincible:Monster Girl", "Monster-form pummel", "melee", 2, 0.22, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Amanda", "Each change takes years off her age."],
 ["invincible:Shrinking Ray", "Six-inch surprise strike", "melee", 1, 0.12, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Shrinking_Ray", "At six inches one grab or bite can finish him."],
 ["invincible:Black Samson", "Strongman haymaker", "melee", 2, 0.2, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Markus_Grimshaw", "Grounded: no flight against airborne foes."],
 ["invincible:Bulletproof", "Absorbed-impact punch", "melee", 2, 0.2, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Zandale_Randolph", "Runs down after full exertion and can be choked or crushed."],
 ["invincible:War Woman", "Mace of the Other Realms", "melee", 2, 0.22, ["melee"], 3, "https://imagecomics.fandom.com/wiki/War_Woman", "Strong by human standards, but a Viltrumite killed her in seconds (#7)."],
 ["invincible:Angstrom Levy", "Dimensional portal hurl", "reality", 3, 0.24, ["reality", "melee"], 3, "https://imagecomics.fandom.com/wiki/Angstrom_Levy", "His hatred of Mark makes him reckless, and Mark beat him twice."],
 ["invincible:Dinosaurus", "Tyrant jaws", "melee", 3, 0.2, ["melee"], 3, "https://imagecomics.fandom.com/wiki/David_Anders", "His teeth and claws break on Viltrumite skin."],
 ["invincible:Powerplex", "Absorbed-energy discharge", "energy", 2, 0.2, ["energy", "melee"], 3, "https://imagecomics.fandom.com/wiki/Scott_Duvall", "Drains if held, and overload makes him lose control."],
 ["invincible:Red Rush", "Supersonic blur strikes", "melee", 1, 0.12, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Red_Rush", "Fast but fragile: one landed blow ends him."],
 ["invincible:Aquarus", "Hydrokinetic water spheres", "elemental", 2, 0.2, ["elemental", "melee"], 3, "https://imagecomics.fandom.com/wiki/Aquarus", "Weaker out of water: about 4 tons after an hour dry."],
 ["invincible:Martian Man", "Gorilla-form smash", "melee", 2, 0.18, ["melee", "psychic"], 3, "https://imagecomics.fandom.com/wiki/Martian_Man", "His strongest forms still lift only a couple of tons."],
 ["invincible:Green Ghost", "Phasing scramble", "reality", 1, 0.14, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Green_Ghost_II", "Has to be solid to carry or block anything."],
 ["invincible:Darkwing II", "Shadowverse ambush", "reality", 2, 0.18, ["melee"], 3, "https://imagecomics.fandom.com/wiki/Darkwing_II", "An ordinary human body if caught outside the shadows."],
 ["invincible:Mauler Twins", "Twin energy-weapon volley", "tech", 2, 0.2, ["tech", "melee"], 3, "https://imagecomics.fandom.com/wiki/Mauler", "Bickering twins who have been killed many times."],
// Wario and Action Movies top-45 batch (2026-12-14): sourced from research/option-c/batches/claude-*-20261214-top45.json.
 ["actionmovies:Hellboy", "Right Hand of Doom", "melee", 3, 0.28, ["melee", "magic"], 3, "https://en.wikipedia.org/wiki/Hellboy", "Poor aim; he can still be wounded by ordinary weapons."],
 ["actionmovies:Pennywise", "Deadlights", "psychic", 3, 0.28, ["psychic"], 3, "https://en.wikipedia.org/wiki/It_(character)", "Loses power when its victims stop fearing it."],
 ["actionmovies:Frankenstein's Monster", "Crushing grip", "melee", 2, 0.2, ["melee"], 4, "https://en.wikipedia.org/wiki/Frankenstein%27s_monster", "Slow and clumsy; driven off by fire."],
 ["actionmovies:RoboCop", "Auto-9 burst", "tech", 2, 0.26, ["tech", "melee"], 3, "https://en.wikipedia.org/wiki/RoboCop_(character)", "Directive 4 and heavy weapons can stop him."],
 ["actionmovies:Neytiri", "Na'vi longbow", "melee", 2, 0.22, ["melee"], 3, "https://en.wikipedia.org/wiki/Neytiri", "Vulnerable to Earth gunfire and armor."],
 // Ghost Rider forms of existing characters (2026-12-12): sourced from research/option-c/batches/claude-mcu-20261212-ghost-rider-forms.json.
 ["mcu:The Punisher|Cosmic Ghost Rider", "Cosmic Penance and Power Cosmic hellfire", "cosmic", 4, 0.3, ["cosmic", "magic"], 3, "https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)", "Death deities can command him because he is technically dead (Hela, Guardians of the Galaxy vol. 6 #5); a big enough blow destroys him (the Fallen One with Mjolnir, Thanos vol. 2 #17)."],
 ["mcu:Phil Coulson|Ghost Rider (Phil Coulson)", "Hellfire incineration", "magic", 3, 0.24, ["magic", "elemental"], 3, "https://marvelcinematicuniverse.fandom.com/wiki/Spirit_of_Vengeance", "Held for one fight only; the possession burned out the GH.325 keeping him alive."],
 ["mcu:Doctor Strange|Damnation Ghost Rider", "Damned sorcery and hellfire", "magic", 4, 0.28, ["magic", "elemental"], 3, "https://marvel.fandom.com/wiki/Damnation", "Under Mephisto's control during the War of Damnation; freed when the King of Hell recalled the Spirits."],
 ["mcu:Captain Marvel|Damnation Ghost Rider", "Hellfire photon blast", "magic", 3, 0.26, ["magic", "elemental", "energy"], 3, "https://marvel.fandom.com/wiki/Damnation", "Under Mephisto's control during the War of Damnation; freed when the King of Hell recalled the Spirits."],
 ["mcu:Black Panther|Damnation Ghost Rider", "Hellfire vibranium claws", "magic", 3, 0.22, ["magic", "elemental"], 3, "https://marvel.fandom.com/wiki/Damnation", "Under Mephisto's control during the War of Damnation; freed when the King of Hell recalled the Spirits."],
 ["mcu:Hawkeye|Damnation Ghost Rider", "Hellfire arrows", "magic", 3, 0.22, ["magic", "elemental"], 3, "https://marvel.fandom.com/wiki/Damnation", "Under Mephisto's control during the War of Damnation; freed when the King of Hell recalled the Spirits."],
 ["mcu:Falcon|Damnation Ghost Rider", "Hellfire wing dive", "magic", 3, 0.22, ["magic", "elemental"], 3, "https://marvel.fandom.com/wiki/Damnation", "Under Mephisto's control during the War of Damnation; freed when the King of Hell recalled the Spirits."],
 ["mcu:Ghost Rider (Johnny Blaze)|Zombie Ghost Rider", "Hellfire and the zombie hunger", "magic", 3, 0.24, ["magic", "elemental"], 3, "https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-2149)", "A mindless zombie: could not breach Castle Doom's magical defenses and was decapitated by Machine Man (Marvel Zombies 3 #3)."],
 ['lotr:Morgoth (Melkor)','Primordial corruption','cosmic',5,.32,['cosmic','magic'],4,'https://tolkiengateway.net/wiki/Morgoth','Power diminished as it was dispersed into Arda.'],
 ['lotr:Manwë','Lord of Winds','elemental',4,.28,['elemental'],4,'https://tolkiengateway.net/wiki/Manw%C3%AB','Primordial world-shaping authority is distinct from direct attack.'],
 ['lotr:Varda (Elbereth)','Star-kindling light','cosmic',4,.28,['cosmic'],4,'https://tolkiengateway.net/wiki/Varda','Creation feats are not ordinary repeatable beams.'],
 ['lotr:Ulmo','Oceanic command','elemental',4,.28,['elemental'],4,'https://tolkiengateway.net/wiki/Ulmo','Effect depends on environment and divine form.'],
 ['lotr:Aulë','Earthcraft shaping','elemental',4,.26,['elemental'],4,'https://tolkiengateway.net/wiki/Aul%C3%AB','Craftsmanship and creative authority differ from direct dueling.'],
 ['lotr:Tulkas','Champion of the Valar','melee',4,.26,['melee'],3,'https://tolkiengateway.net/wiki/Tulkas','Legendary direct physical prowess is not reality alteration.'],
 ['mcu:God Emperor Doom','Battleworld decree','reality',5,.43,['reality','magic'],4,'https://www.marvel.com/articles/comics/secret-wars-official-marvel-guide','Temporary stolen Beyonders power. Not ordinary Doctor Doom.'],
 ['mcu:Rune King Thor','Runic command','magic',5,.38,['magic','cosmic'],4,'https://www.marvel.com/characters/thor-thor-odinson/in-comics','Ascended story-specific state. Not ordinary Thor.'],
 ['mcu:White Phoenix of the Crown','Phoenix judgment','cosmic',5,.40,['cosmic','reality'],4,'https://www.marvel.com/characters/jean-grey-phoenix/in-comics','Dependent on full Phoenix Force context.'],
 ['mcu:Infinity Ultron','Infinity Stone volley','cosmic',5,.40,['cosmic','reality'],4,'https://www.marvel.com/tv-shows/animation/what-if/1','What If...? Infinity Stone continuity, not ordinary Ultron.'],
 ['dc:The Darkest Knight','Dark Multiverse rewrite','reality',5,.43,['reality'],4,'https://www.dc.com/graphic-novels/dark-nights-death-metal-2020','Temporary alternate continuity; not Batman with normal preparation.']
 ];
 const CORE=Object.create(null);
 for(const [id,move,domain,tier,pierce,guard,cooldown,source,limit] of entries){
   CORE[id]=Object.freeze({move,domain,tier,pierce,guard:Object.freeze(guard),cooldown,source,limit});
 }
 Object.freeze(CORE);
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const activeForm=c=>c&&c.variantAbilities&&Array.isArray(c.variantAbilities.domains)&&c.variantAbilities.domains.length;
 function brawlAbilityOf(candidate){
   if(!candidate)return null;
   // Reviewed forms replace their base kit. In particular, Emperor Joker is
   // NEVER awarded to normal Joker and Infinity Ultron is not ordinary Ultron.
   if(activeForm(candidate)){
     const v=candidate.variantAbilities,tier=clamp(Number(v.tier)||2,1,5);
     const hellbat=candidate.pool==='dc'&&candidate.n==='Hellbat Armor Batman'&&v.move==='Hellbat Counteroffensive';
     const armoredMewtwo=candidate.pool==='games'&&candidate.variantBase==='Mewtwo'&&candidate.n==='Armored Mewtwo'&&v.move==='Restrained psychic blast';
     return {
       move:v.move||'Signature strike',domain:v.domains[0],tier,
       pierce:hellbat ? .34 : armoredMewtwo ? .12 :clamp(.08+.045*tier,.10,.34),
       guard:Array.isArray(v.guards)?v.guards.slice(0,8):[],
       weakTo:Array.isArray(v.weakTo)?v.weakTo.slice(0,8):[],
       cooldown:hellbat ? 3 : armoredMewtwo ? 4 :(tier>=5?4:3),
       armorHp:armoredMewtwo ? 70 : 0,armorPhysicalGuard:armoredMewtwo ? .12 : 0,
       wearStart:hellbat ? 5 :0,wearRate:hellbat ? .025 :0,
       source:hellbat?'https://www.dc.com/blog/2014/12/19/this-just-happened-robin-rises-batman-falls':(v.source||''),
       origin:v.origin||'',limit:v.limit||'',
       continuity:v.continuity||''
     };
   }
   if(candidate.variantBase){
     // A form with a reviewed attack row (keyed 'pool:Base|Form') fights with it. Without this lookup the
     // row was unreachable: a form with no variant-abilities entry got no signature attack at all.
     const formRec=CORE[String(candidate.pool||'')+':'+String(candidate.variantBase)+'|'+String(candidate.n||'')];
     return formRec?{...formRec,guard:formRec.guard.slice(),weakTo:[],wearStart:0,wearRate:0}:null;
   }
   const rec=CORE[String(candidate.pool||'')+':'+String(candidate.n||'')];
   return rec?{...rec,guard:rec.guard.slice(),weakTo:[],wearStart:0,wearRate:0}:derivedAbilityOf(candidate);
 }
 // A character with a reviewed attacking power but no individual atlas entry still has that power.
 // Until a sourced profile is written, they get one modest generic attack derived from their reviewed
 // ability record: tier 2 (an ordinary attack with a repeatable edge, never an Apex or ward), low pierce,
 // a slow cadence. Only powers that are themselves a way of hurting someone count: spellcasting,
 // elemental control and telekinesis. Flight, healing, stealth, teleportation, gadgets and size do not.
 // An individual entry in CORE, a reviewed form, or a registered exceptional power always wins.
 const DERIVED=Object.freeze([
  // [broad tag, specific tag, domain, move]
  ['fire','fire-control','elemental','Fire control'],
  ['ice','ice-control','elemental','Ice control'],
  ['electric','electric-control','elemental','Electric control'],
  ['aquatic','water-control','elemental','Water control'],
  ['psychic','telekinesis','psychic','Telekinetic strike'],
  ['magic','spellcaster','magic','Spellcasting']
 ]);
 const DERIVED_TIER=2,DERIVED_PIERCE=.12,DERIVED_COOLDOWN=4;
 function derivedAbilityOf(candidate){
   if(!candidate||!candidate.pool||!candidate.n)return null;
   // The reviewed ability index lists every roster character's tags (broad id, then specific tags).
   // Script-level const declarations are global bindings but not window properties, so read by name.
   const index=typeof CHARACTER_ABILITY_TAGS!=='undefined'?CHARACTER_ABILITY_TAGS:root&&root.CHARACTER_ABILITY_TAGS;
   const tags=index&&index[candidate.pool]&&index[candidate.pool][candidate.n];
   if(!Array.isArray(tags)||!tags.length)return null;
   const exceptional=root&&root.brawlExceptionalPower;
   if(typeof exceptional==='function'&&exceptional(candidate,'brawl',{id:'d1'})>0)return null;
   const evidence=root&&root.characterAbilityEvidence;
   for(const [broad,specific,domain,move] of DERIVED){
     if(!tags.includes(specific))continue;
     let rec=null;
     try{rec=typeof evidence==='function'?evidence(candidate,broad):null;}catch(e){rec=null;}
     return {move,domain,tier:DERIVED_TIER,pierce:DERIVED_PIERCE,guard:[],weakTo:[],cooldown:DERIVED_COOLDOWN,
       wearStart:0,wearRate:0,source:String(rec&&rec.source||''),origin:'derived',derived:true,
       limit:'Generic modest attack derived from the reviewed '+specific+' ability record; not a published power level. An individual profile replaces it.'};
   }
   return null;
 }
 // Documented power shields (owner ruling 2026-11-27). A shield is a separate defense from the body:
 // it absorbs part of each incoming hit until its pool is spent, so a psychic or caster with an
 // ordinary body is protected by what they can actually do. Only characters with a specific,
 // sourced shielding feat are listed; level 1-3 is editorial gameplay calibration, not a
 // published value. Forms are listed separately and never inherit a base shield.
 const SHIELD_ENTRIES=[
  ["mcu:Vulcan", "energy", 2, "powers", "Shields himself against exposure to vacuum by controlling surrounding energy.", "https://uncannyxmen.net/characters/vulcan"],
  ["dc:Kilowog", "energy", 2, "all", "His Green Lantern ring surrounds him with a protective force field.", "https://dcuguide.com/Green_Lantern_Power_Rings"],
  // [id, kind, level, blocks ('all' = any attack, 'powers' = signature powers only), feat, source]
  ['mcu:Jean Grey','telekinetic',2,'all','Uses telekinesis to create protective force fields.','https://www.marvel.com/characters/phoenix-jean-grey'],
  ['mcu:Doctor Strange','magical',3,'all','Shield of the Seraphim and other protective shield spells; absorbed a blast of Dormammu\'s magic.','https://www.cbr.com/doctor-stranges-greatest-powers-and-abilities/'],
  ['harrypotter:Albus Dumbledore','magical',2,'powers','Animated the Fountain statues, which deflected Voldemort\'s Killing Curse, and was shielded by Fawkes swallowing another (Order of the Phoenix ch. 36).','https://en.wikibooks.org/wiki/Muggles%27_Guide_to_Harry_Potter/Books/Order_of_the_Phoenix/Chapter_36'],
  ['harrypotter:Lord Voldemort','magical',2,'powers','Conjured a silver shield to block Dumbledore\'s spell in the Ministry Atrium (Order of the Phoenix ch. 36).','https://www.harrypotter.com/features/ranked-most-significant-wizarding-world-duels'],
  ['starwars:Yoda','force',2,'powers','Absorbed Force lightning from Dooku and from Sidious.','https://screenrant.com/yoda-every-force-power-star-wars-canon/'],
  ['starwars:Darth Vader','force',1,'all','Deflected Han Solo\'s blaster bolts barehanded on Cloud City (The Empire Strikes Back).','https://www.gamesradar.com/50-greatest-darth-vader-moments/']
 ];
 const SHIELDS=Object.create(null);
 for(const [id,kind,level,blocks,feat,source] of SHIELD_ENTRIES)SHIELDS[id]=Object.freeze({kind,level,blocks,feat,source});
 Object.freeze(SHIELDS);
 const SHIELD_POOL_PER_LEVEL=30,SHIELD_SHARE=.6;
 function brawlShieldOf(candidate){
   if(!candidate||candidate.variantBase||candidate.variantAbilities)return null;
   const rec=SHIELDS[String(candidate.pool||'')+':'+String(candidate.n||'')];
   return rec?{...rec,pool:SHIELD_POOL_PER_LEVEL*rec.level,share:SHIELD_SHARE}:null;
 }
 const api={brawlAbilityOf,CORE,derivedAbilityOf,brawlShieldOf,SHIELDS};
 if(root)root.DA_BRAWL_ABILITY_API=api;
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:typeof globalThis!=='undefined'?globalThis:null);
