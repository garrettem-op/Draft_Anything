/* Evidence-backed abilities. Curated by character AND universe, not a substring
   match. A power can qualify in multiple thematic Campaign challenges. This table
   supplements legacy hand-authored tags and is intended to grow during audits.
   Avoid inferring powers merely from high numerical ratings or generic descriptions.
   Evidence is deliberately NOT shown in the pre-submission picker, because Campaign
   is intended to test the player's knowledge. */
const CHARACTER_ABILITY_RECORDS_CURATED = {
  "games:Creeper": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "silent approach", "feat": "A creeper sneaks up on players quietly: it has no idle sound and no step sounds, so an unwary player usually only notices it when it starts hissing, right before it explodes.", "scene": "Minecraft: the creeper's silent approach", "source": "https://minecraft.wiki/w/Creeper", "continuity": "Minecraft", "limitation": "It hisses before it detonates, which gives it away", "audit": "2026-12"},
  ],
  "games:Lara Croft": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "camouflage / stealth takedowns", "feat": "In Shadow of the Tomb Raider (2018) she covers herself in mud as camouflage, hides in vine walls to ambush enemies, sneaks through tall grass to stay undetected, and uses Survival Instinct to check whether a stealth takedown would alert anyone nearby.", "scene": "Shadow of the Tomb Raider (2018): mud camouflage and vine-wall ambushes", "source": "https://en.wikipedia.org/wiki/Shadow_of_the_Tomb_Raider", "continuity": "Tomb Raider (survivor trilogy, 2013–2018)", "audit": "2026-12"},
  ],
  "toons:Remy": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "hidden presence", "feat": "In Ratatouille (2007) he sneaks into Gusteau's kitchen to fix the soup, then cooks for weeks hidden under Linguini's toque, steering him like a marionette while Skinner never finds out.", "scene": "Ratatouille (2007): hidden under the toque in Gusteau's kitchen", "source": "https://en.wikipedia.org/wiki/Ratatouille_(film)", "continuity": "Pixar: Ratatouille (2007)", "audit": "2026-12"},
  ],
  "toons:Mulan": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "undercover", "feat": "In Mulan (1998) she cuts her hair and takes her father's armor to enlist in his place disguised as a man, and passes as 'Fa Ping' through training camp. Her identity only comes out when her wound is bandaged after the mountain-pass battle.", "scene": "Mulan (1998): enlists disguised as Ping", "source": "https://en.wikipedia.org/wiki/Mulan_(1998_film)", "continuity": "Disney: Mulan (1998)", "limitation": "Undercover identity, not a scene of moving unseen", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "audit": "2026-12"},
  ],
  "dc:Plastic Man": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "shape-shifting infiltration", "stealthMode": "undercover", "feat": "Batman recruits Eel O'Brian to infiltrate Lex Luthor's Injustice League disguised as the Joker, and he pulls it off. He also shrinks and poses as one of the pockets on Batman's utility belt.", "scene": "JLA (comics): infiltrates the Injustice League as the Joker", "source": "https://en.wikipedia.org/wiki/Plastic_Man", "continuity": "DC mainline comics", "limitation": "Shape-shifting disguise, not invisibility", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "audit": "2026-12"},
  ],
  "lotr:Faramir": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "concealed ambush", "feat": "In The Two Towers he leads the Rangers of Ithilien, camouflaged in green, in a guerrilla ambush on the Harad column from hiding, and they fall back to a concealed refuge.", "scene": "The Two Towers, Book IV ch. 4 'Of Herbs and Stewed Rabbit': the ambush in Ithilien", "source": "https://en.wikipedia.org/wiki/Faramir", "continuity": "The Lord of the Rings (1954–55)", "audit": "2026-12"},
  ],
  "starwars:Jyn Erso": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "undercover", "feat": "In Rogue One she wears Imperial officer Kent Deezling's uniform to get into the Citadel complex on Scarif and reaches the data vault with Cassian Andor and K-2SO.", "scene": "Rogue One (2016): disguised infiltration of the Scarif Citadel", "source": "https://starwars.fandom.com/wiki/Jyn_Erso", "continuity": "Star Wars canon: Rogue One (2016)", "limitation": "Disguise; the team is discovered at the vault", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "audit": "2026-12"},
  ],
  "mcu:Gambit": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "master thief / infiltration", "feat": "Raised by the patriarch of a Thieves Guild and described as a master professional thief, he later joins Storm, while powerless, to infiltrate the US President's Texas ranch.", "scene": "Marvel comics: Thieves Guild career; infiltration of the President's Texas ranch with Storm", "source": "https://en.wikipedia.org/wiki/Gambit_(Marvel_Comics)", "continuity": "Marvel Comics (Earth-616)", "audit": "2026-12"},
  ],
  "mcu:Peggy Carter": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "undercover", "feat": "Disguised as a maid, she gets into Castle Kaufmann and frees Abraham Erskine. In Agent Carter she slips through the Arena Club planting listening devices, and she steals a key card to sneak into the Isodyne Energy lab.", "scene": "Agent Carter (2015–16): Castle Kaufmann maid disguise; Arena Club bugging; Isodyne lab", "source": "https://marvelcinematicuniverse.fandom.com/wiki/Peggy_Carter", "continuity": "MCU: Agent Carter (2015–2016)", "audit": "2026-12"},
  ],
  "mcu:Zemo": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "undercover", "feat": "In Captain America: Civil War (2016) he poses as Theo Broussard, the psychiatrist sent to evaluate the captured Bucky Barnes, and gets into the Joint Counter Terrorist Centre while Everett Ross watches him on camera.", "scene": "Captain America: Civil War (2016): impersonates psychiatrist Theo Broussard in Berlin", "source": "https://marvelcinematicuniverse.fandom.com/wiki/Helmut_Zemo", "continuity": "MCU: Captain America: Civil War (2016)", "limitation": "Undercover identity, not a scene of moving unseen", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "audit": "2026-12"},
  ],
  "mcu:Okoye": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "undercover", "feat": "In Black Panther (2018) she goes into Busan's Jagalchi Market casino in a disguise and wig to track Klaue. In Wakanda Forever (2022) she hides in Riri Williams' dorm bathroom at MIT and walks out unseen when Riri comes in.", "scene": "Black Panther (2018): undercover in the Busan casino; Black Panther: Wakanda Forever (2022): hidden in Riri's dorm", "source": "https://marvelcinematicuniverse.fandom.com/wiki/Okoye", "continuity": "MCU: Black Panther (2018); Black Panther: Wakanda Forever (2022)", "limitation": "Disguise rather than moving unseen in Busan", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "audit": "2026-12"},
  ],
  "mcu:Captain America": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "behind-the-lines infiltration", "feat": "In Captain America: The First Avenger he parachutes behind enemy lines, stows away in a HYDRA truck and knocks out the guards inside, then gets into Schmidt's Austrian fortress without raising the alarm and frees the captured 107th.", "scene": "Captain America: The First Avenger (2011): solo rescue of the 107th from the HYDRA facility", "source": "https://marvelcinematicuniverse.fandom.com/wiki/Steve_Rogers", "continuity": "MCU: Captain America: The First Avenger (2011)", "audit": "2026-12"},
  ],
  "starwars:Captain Rex": [
    {tag:"tech", tags:["gadgets"], kind:"customized clone armor and DC-17 blaster pistols", feat:"Rex personally integrates Phase II sections into the Phase I clone trooper armor he relies on in combat.", source:"https://www.starwars.com/news/cosplay-command-center-clone-wars", continuity:"Star Wars: The Clone Wars"},
  ],
  "mcu:Jean Grey": [
    {"tag":"flight","tags":["natural-flight"],"kind":"telekinetic-self-flight","feat":"Jean Grey can lift and propel herself with her own telekinesis in established Marvel/X-Men canon.","source":"https://www.marvel.com/characters/phoenix-jean-grey","continuity":"Marvel Comics / established X-Men incarnation","limitation":"V1 roster eligibility ruling; not a claim that the newest MCU film demonstrates flight.","verification":"owner-ruling","ruling":"Owner requested Skyborne correction on 2026-11-28."},
  ],
  "muppets:Sam Eagle": [
    {"tag":"flight","tags":["natural-flight"],"kind":"natural-winged-flight","feat":"Sam is a bald eagle; the animated young Sam in Muppet Babies is explicitly able to fly.","source":"https://muppet.fandom.com/wiki/Sam_the_Eagle_(Muppet_Babies)","continuity":"Muppet Babies (animated young Sam)","limitation":"Adult puppet flight is not verified; the owner grants the generic V1 Sam Eagle Skyborne eligibility across depictions.","verification":"owner-ruling","ruling":"Owner requested Skyborne correction on 2026-11-28."},
  ],
  "muppets:Hoots the Owl": [
    {"tag":"flight","tags":["natural-flight"],"kind":"natural-winged-flight","feat":"In the Sesame Street segment with Wynton Marsalis, Hoots flies away while playing his saxophone.","source":"https://vimeo.com/134410239","continuity":"Sesame Street (1986)","verification":"owner-ruling","ruling":"Owner requested Skyborne correction on 2026-11-28."},
  ],
  "lotr:Shelob": [
    {tag:"giants", tags:["giant-sized"], kind:"giant-sized", feat:"In The Two Towers, Book IV, chapter 9, Shelob is described as larger than great hunting beasts, with a vast body and long legs. Giant non-humanoid creatures qualify by overall physical scale rather than upright height.", source:"https://www.silmarillionwritersguild.org/node/4448", continuity:"Tolkien: The Two Towers, IV.9–10", limitation:"No exact canonical height; overall creature scale is the basis.", ruling:"owner-ruled 2026-11-27 (Garrett, PR #678): giant non-humanoid creatures qualify for Giant Problems by documented overall physical scale; no height is assigned.", verification:"owner-ruling", audit:"2026-11"},
  ],
  "lotr:Carcharoth": [
    {tag:"giants", tags:["giant-sized"], kind:"giant-sized", feat:"In The Silmarillion, chapter 19, Morgoth rears and empowers the wolf until he grows too large to enter a den; he is bred to confront the enormous Huan. Giant non-humanoid creatures qualify by overall physical scale.", source:"https://www.silmarillionwritersguild.org/node/4358", continuity:"Tolkien: The Silmarillion, ch. 19", limitation:"No exact canonical height; supernatural growth and overall creature scale are the basis.", ruling:"owner-ruled 2026-11-27 (Garrett, PR #678): giant non-humanoid creatures qualify for Giant Problems by documented overall physical scale; no height is assigned.", verification:"owner-ruling", audit:"2026-11"},
  ],
  // Skyborne is "known flyer OR aerial combatant", not "natural flight only".
  // This evidence is bundled and works without any network call or OpenAI credits.
  'pokemon:Articuno': [
    {tag:'flight',kind:'natural-winged-flight',
      feat:'The official Pokédex identifies Articuno as Ice/Flying and describes snow falling when this legendary bird flies.',
      source:'https://in.portal-pokemon.com/pokedex/0144/'},
  ],
  'pokemon:Zapdos': [
    {tag:'flight',kind:'natural-winged-flight',
      feat:'The official Pokédex classifies Zapdos as an Electric/Flying legendary bird Pokémon.',
      source:'https://in.portal-pokemon.com/pokedex/0145/'},
  ],
  'pokemon:Moltres': [
    {tag:'flight',kind:'natural-winged-flight',
      feat:'The official Pokédex classifies Moltres as a Fire/Flying legendary bird Pokémon.',
      source:'https://in.portal-pokemon.com/pokedex/0146/'},
  ],
  'games:Alduin': [
    {tag:'flight',kind:'dragon-flight-and-aerial-combat',
      feat:'In Skyrim, Alduin repeatedly flies, hovers and swoops to attack, and Dragonrend forces him to the ground.',
      source:'https://primagames.com/eguides/elder-scrolls-v-skyrim-special-edition-eguide/Quests/main-quest-act-ii/alduins-bane'},
  ],
  'starwars:Anakin Skywalker': [
    {tag:'flight',kind:'elite-starfighter-pilot',
      feat:'Obi-Wan Kenobi explicitly calls Anakin "the best star-pilot in the galaxy" when speaking to Luke in A New Hope. Anakin also demonstrates exceptional starfighter combat, including destroying the Trade Federation Droid Control Ship over Naboo. This is skilled vehicle-based aerial and space combat, not unaided personal flight.',
      source:'https://www.starwars.com/databank/anakin-skywalker',
      dialogueSource:'https://imsdb.com/scripts/Star-Wars-A-New-Hope.html',
      creditedAssessment:'Obi-Wan Kenobi, Star Wars: Episode IV - A New Hope (1977)'},
  ],
  'mcu:Ego': [
    {tag:'flight',kind:'energy-avatar-airborne-combat',
      feat:'In Guardians of the Galaxy Vol. 2, Ego and Peter Quill fly toward one another and clash while using Celestial energy and constructed avatars. This concerns Ego’s MCU avatar, not planetary propulsion.',
      source:'https://www.sellingyourscreenplay.com/wp-content/uploads/screenplay/scripts/Guardians-of-the-Galaxy-Vol.-2.pdf'},
  ],

  'pokemon:Mew': [
    {tag:'teleport',kind:'learnable-teleport-move',
      feat:'Mew is compatible with TM30 Teleport in Pokémon Red, Blue, and Yellow (Generation I). Teleport moves the user instantaneously out of wild battles or back to the last healing location.',
      source:'https://pokemondb.net/pokedex/mew/moves/1'},
  ],

  'games:Ganondorf': [
    {tag:'teleport',kind:'self-teleportation-in-beast-form',
      feat:'During the Twilight Princess final battle, Ganondorf transforms into Dark Beast Ganon, vanishes and reappears through warp portals, including teleporting to avoid Link’s arrows.',
      source:'https://primagames.com/eguides/the-legend-of-zelda-twilight-princess-hd-eguide/dungeon-9-hyrule-castle/boss-battle-ganondorf'},
  ],

  'toons:Katara': [
    {tag:'healing', kind:'heals-others-and-self', feat:'Waterbending can heal physical injuries; Katara healed Aang and other wounded allies.', source:'https://avatar.fandom.com/wiki/Healing'},
    {tag:'ice', kind:'elemental-control', feat:'Advanced waterbending includes freezing and manipulating ice.', source:'https://avatar.fandom.com/wiki/Waterbending'},
  ],
  'mcu:Ajak': [
    {tag:'healing', kind:'heals-others', feat:'The Prime Eternal channels cosmic energy to heal humans, animals and fellow Eternals.', source:'https://d23.com/meet-the-characters-of-marvel-studios-eternals/'},
    {tag:'psychic', kind:'telepathic-communication', feat:'Ajak communicates telepathically with the Celestials.', source:'https://d23.com/meet-the-characters-of-marvel-studios-eternals/'},
  ],
  'starwars:Grogu': [
    {tag:'healing', kind:'heals-others', feat:'Grogu uses Force healing on Greef Karga after he is wounded.', source:'https://www.starwars.com/news/the-mandalorian-and-grogu-everything-we-know'},
    {tag:'psychic', kind:'telekinesis', feat:'Grogu uses the Force to lift a mudhorn.', source:'https://www.starwars.com/news/the-mandalorian-and-grogu-everything-we-know'},
  ],
  'mcu:Abomination': [
    {tag:'healing', kind:'regeneration', feat:'Emil Blonsky has an accelerated healing factor after gamma transformation.', source:'https://hulk.fandom.com/wiki/Abomination'},
  ],
  'starwars:Rey': [
    {tag:'healing', kind:'heals-others', feat:'Rey uses Force healing on the injured vexis and later on Kylo Ren.', source:'https://www.starwars.com/databank/rey'},
  ],
  'starwars:Kylo Ren': [
    {tag:'healing', kind:'heals-others', feat:'As Ben Solo, he transfers life energy through the Force to heal Rey.', source:'https://www.starwars.com/databank/kylo-ren'},
  ],
  'starwars:IG-11': [
    {tag:'healing', kind:'medical-care', feat:'After reprogramming, IG-11 serves as a nurse droid.', source:'https://www.starwars.com/news/kuiil-ig-11'},
  ],
  'mcu:Druig': [
    {tag:'psychic', kind:'mind-control', feat:'Druig can control other people\'s minds using his cosmic energy.', source:'https://d23.com/meet-the-characters-of-marvel-studios-eternals/'},
  ],
  'mcu:Sprite': [
    {tag:'stealth', kind:'invisibility', feat:'Sprite can make herself and others invisible.', source:'https://d23.com/meet-the-characters-of-marvel-studios-eternals/'},
  ],
  'toons:Violet': [
    {tag:'stealth', kind:'invisibility', feat:'Violet Parr can turn herself invisible at will, a signature superpower she uses throughout The Incredibles.', source:'https://www.pixar.com/the-incredibles'},
  ],
  'mcu:Loki': [
    {tag:'stealth', kind:'magical-concealment', feat:'Loki uses illusion and shapeshifting magic to conceal his identity, disguise himself, and evade recognition.', source:'https://www.marvel.com/characters/loki/on-screen'},
  ],
  'mcu:The Watcher': [
    {tag:'stealth', kind:'undetected-observation', feat:'In What If...? Ultron Won?, the Watcher observes events unseen until Infinity Ultron becomes aware of him and sees him.', source:'https://www.syfy.com/syfy-wire/marvel-what-if-episode-8-ultron-watcher-finale-endgame'},
  ],
  'mcu:Cassandra Nova': [
    {tag:'psychic', kind:'telepathy-and-telekinesis', feat:'In Deadpool & Wolverine, Cassandra Nova reads and manipulates minds through tactile telepathy and telekinetically controls opponents.', source:'https://www.marvel.com/teams-and-groups/x-men/in-comics'},
  ],
  'mcu:Invisible Woman': [
    {tag:'psychic', kind:'force-field-telekinesis', feat:'Sue Storm mentally projects and controls invisible force fields to move, lift, restrain, and throw objects and opponents without physical contact. This qualifies as telekinetic-like manipulation, not telepathy.', source:'https://marvelcinematicuniverse.fandom.com/wiki/Invisible_Woman'},
  ],
  'starwars:Jar Jar Binks': [
    {tag:'aquatic',kind:'amphibious-gungan',
      feat:'Gungans are an amphibious Naboo species able to swim and hold their breath underwater for extended periods. Jar Jar guided the Jedi to his people\'s submerged city Otoh Gunga, and later rallied Gungan forces for the underwater battle of Mon Cala.',
      source:'https://www.starwars.com/databank/jar-jar-binks',
      speciesSource:'https://www.starwars.com/databank/gungan/'},
  ],
  'starwars:Emperor Palpatine': [
    {tag:'psychic', kind:'force-telekinesis', feat:'Darth Sidious employs telekinetic Force powers, including throwing Senate chamber platforms during his duel with Yoda in Revenge of the Sith.', source:'https://www.starwars.com/video/senate-force-duel'},
  ],
  'mcu:Phastos': [
    {tag:'tech', kind:'technopathy', feat:'Phastos creates and communicates with advanced machinery.', source:'https://d23.com/meet-the-characters-of-marvel-studios-eternals/'},
  ],
};
/* Roster-wide audit records (2026-11). Kept separate from the hand-curated block above so the
   two can be maintained independently; both are merged into CHARACTER_ABILITIES below. */
const CHARACTER_ABILITY_RECORDS_AUDIT = {
  // ---- 2026-11 roster-wide audit (Claude). Each record: power tag, kind, specific feat,
// source opened during research, continuity, and any limitation (power-up, device, form).
  // mcu
  "mcu:Abomination": [
    {tag:"giants", kind:"documented-feat", feat:"After his transformation in The Incredible Hulk (2008), Blonsky's body is larger than Hulk's, with his spine protruding from his back. That puts him above the Hulk, who is already tagged giants.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Abomination", continuity:"MCU: The Incredible Hulk (2008)", audit:"2026-11"},
  ],
  "mcu:Ant-Man": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "shrinking infiltration", "feat": "In Ant-Man (2015) he shrinks to break into the Avengers facility, counting on his size to keep him undetected; Falcon only spots him by zooming in with his goggles. In the Pym Technologies heist he gets into the hermetically sealed chamber that holds the Yellowjacket suit.", "scene": "Ant-Man (2015): Avengers facility break-in and the Pym Technologies heist", "source": "https://marvelcinematicuniverse.fandom.com/wiki/Ant-Man", "continuity": "MCU: Ant-Man (2015)", "limitation": "Shrinking hides him, but Falcon still spots him with goggle zoom", "audit": "2026-12"},
    {tag:"tech", kind:"powered suit", feat:"Scott Lang wears Hank Pym's Ant-Man Suit: Pym Particles for shrinking, a protective helmet, and an EMP communication device in the helmet that mimics pheromones so he can command ants.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Ant-Man_Suit", continuity:"MCU: Ant-Man (2015) onward", audit:"2026-11"},
  ],
  "mcu:Black Widow": [
    {tag:"stealth", kind:"infiltration / disguise", feat:"In Captain America: The Winter Soldier she sneaks aboard the pirate-held Lemurian Star to download S.H.I.E.L.D. files, and later uses a Photostatic Veil disguise to infiltrate the World Security Council. In The Avengers she approaches Loki's cell undetected.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Black_Widow", continuity:"MCU: The Avengers (2012); Captain America: The Winter Soldier (2014)", audit:"2026-11"},
  ],
  "mcu:Black Panther": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "stealth ambush / infiltration", "feat": "In Black Panther (2018) he drops into Sambisa Forest and hides in the trees until the traffickers' convoy passes beneath him. In Captain America: Civil War (2016) he secretly follows Stark's jet to Siberia and slips into the HYDRA facility to go after Barnes. His Panther Habit has sound-absorbent soles that silence his footsteps.", "scene": "Black Panther (2018): Sambisa Forest convoy ambush; Captain America: Civil War (2016): trails Stark to the Siberian facility", "source": "https://marvelcinematicuniverse.fandom.com/wiki/T%27Challa", "continuity": "MCU: Captain America: Civil War (2016); Black Panther (2018)", "audit": "2026-12"},
  ],
  "mcu:Captain Marvel": [
    {tag:"teleport", kind:"location swap", feat:"In The Marvels, Carol Danvers, Monica Rambeau and Kamala Khan become quantum-entangled. Whenever they use their light-based powers at the same time they instantly switch places across space, and they learn to coordinate the swaps as a team.", source:"https://marvelcinematicuniverse.fandom.com/wiki/The_Marvels", continuity:"MCU: The Marvels (2023)", limitation:"Only while entangled with the other two in The Marvels; swaps places rather than free teleport", audit:"2026-11"},
  ],
  "mcu:Echo": [
    {tag:"healing", kind:"heals-others (emotional/memory)", feat:"In the Echo finale (\"Maya\", 2024) Maya channels the ancestral healing power she shares with her mother, placing glowing hands on Wilson Fisk and taking him back through his most painful memory so he can let go of his rage.", source:"https://themarysue.com/what-are-echos-powers-explained", continuity:"MCU: Echo (2024), episode 5 \"Maya\"", limitation:"Emotional/mental healing; the effect on Fisk does not persist into Daredevil: Born Again (owner ruling 2026-11-09 counts it).", audit:"2026-11"},
  ],
  "mcu:Ego": [
    {tag:"giants", kind:"planet-sized", feat:"Ego is a living planet, which he says is 'no smaller than Earth's moon'; his humanoid form is an avatar, and in Vol. 2 he shapes matter into a giant duplicate of himself.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Ego", continuity:"MCU: Guardians of the Galaxy Vol. 2 (2017)", audit:"2026-11"},
    {tag:"psychic", kind:"telekinesis / mind manipulation", feat:"In Guardians of the Galaxy Vol. 2 Ego uses telekinesis to collapse rock formations and move structures, and can hypnotise a victim with a touch to the forehead.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Ego", continuity:"MCU: Guardians of the Galaxy Vol. 2 (2017)", audit:"2026-11"},
  ],
  "mcu:Electro": [
    {tag:"flight", kind:"levitation", feat:"His body becomes pure electrical energy and nearly weightless; in Spider-Man: No Way Home he hovers above the power lines while drawing energy from them on arrival in the forest.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Electro", continuity:"MCU: Spider-Man: No Way Home (2021)", audit:"2026-11"},
  ],
  "mcu:Elektra": [
    {tag:"stealth", kind:"infiltration", feat:"In Daredevil S2E6 'Regrets Only' she brings Matt into a Roxxon black-tie gala. They slip into a restricted area, she opens a hidden vault to steal the ledger, and they escape the guards with a fake drunken make-out.", source:"https://tvtropes.org/pmwiki/pmwiki.php/Recap/Daredevil2015S2E6RegretsOnly", continuity:"Marvel's Daredevil season 2 (Netflix, 2016)", audit:"2026-11"},
  ],
  "mcu:Ghost": [
    {tag:"tech", kind:"documented-feat", feat:"Ava Starr wears a S.H.I.E.L.D.-developed Ghost Suit that lets her switch between intangible and solid states at will and manages her quantum condition in Ant-Man and the Wasp.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Ghost", continuity:"MCU: Ant-Man and the Wasp (2018)", limitation:"Suit stabilises her phasing", audit:"2026-11"},
  ],
  "mcu:Gorr the God Butcher": [
    {tag:"teleport", kind:"shadow-walk", feat:"The All-Black Necrosword lets him move through shadows into the Shadow Realm, vanishing and reappearing for surprise attacks, e.g. appearing behind Valkyrie to stab her in Thor: Love and Thunder.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Gorr", continuity:"MCU: Thor: Love and Thunder (2022)", limitation:"Requires the Necrosword", audit:"2026-11"},
  ],
  "mcu:Green Goblin": [
    {tag:"tech", kind:"documented-feat", feat:"In Spider-Man: No Way Home he flies a Goblin Glider that he also uses as a weapon (impaling May, wrecking Doc Ock's tentacle) and throws explosive Pumpkin Bombs, one of which destroys the Macchina di Kadavus.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Green_Goblin", continuity:"MCU: Spider-Man: No Way Home (2021)", limitation:"Glider and pumpkin bombs", audit:"2026-11"},
  ],
  "mcu:Hawkeye": [
    {tag:"tech", kind:"gadgets (trick arrows)", feat:"Uses signature trick arrows (Putty, Plunger, Explosion, Acid, Smoke Bomb, Pym, USB, etc.) with Kate Bishop during the car chase in Hawkeye episode 3, 'Echoes'.", source:"https://www.marvel.com/articles/tv-shows/hawkeye-episode-3-recap", continuity:"MCU: Hawkeye (2021) ep. 3", audit:"2026-11"},
  ],
  "mcu:Heimdall": [
    {tag:"teleport", kind:"portal (Bifrost)", feat:"In Avengers: Infinity War he uses dark magic to summon the Bifrost one last time, sending Hulk from the Statesman to the New York Sanctum on Earth.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Heimdall", continuity:"MCU: Avengers: Infinity War (2018)", limitation:"Bifrost-based; teleports others", audit:"2026-11"},
    {tag:"psychic", kind:"telepathic link / clairvoyance", feat:"In Thor: Ragnarok, Heimdall shares his sight with Thor across realms; Thor's eyes glow like Heimdall's as he sees Asgard from Sakaar. He is also all-seeing across the Nine Realms.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Heimdall", continuity:"MCU: Thor: Ragnarok (2017)", audit:"2026-11"},
  ],
  "mcu:Iron Fist": [
    {tag:"healing", kind:"heals others", feat:"Can heal others by channelling chi into his hands. In Iron Fist season 1 ('The Mistress of All Agonies') Bakuto teaches him to burn away the poison killing Colleen Wing, and the effort knocks Danny out.", source:"https://www.thewrap.com/iron-fist-danny-rand-superpowers/", continuity:"MCU (Netflix): Iron Fist S1E9 (2017)", limitation:"Heals others via chi; self-healing not established", audit:"2026-11"},
  ],
  "mcu:Janet van Dyne": [
    {tag:"flight", kind:"self-flight (suit wings)", feat:"Hank Pym built her a Wasp suit with four insect-like wings that let her fly fast and nimbly on S.H.I.E.L.D. missions, as seen in the Ant-Man films' flashbacks. Two wings were lost during her 30 years in the Quantum Realm.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Janet_van_Dyne", continuity:"MCU: Ant-Man (2015) & Ant-Man and the Wasp (2018) flashbacks", limitation:"Wasp suit; not able to fly after returning from the Quantum Realm", audit:"2026-11"},
    {tag:"healing", kind:"heals others", feat:"Powered by quantum energy, she reverses Ghost's quantum displacement in Ant-Man and the Wasp and clears Hank Pym's mind of the Quantum Realm's effects.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Janet_van_Dyne", continuity:"MCU: Ant-Man and the Wasp (2018)", limitation:"Quantum-energy powers gained in the Quantum Realm", audit:"2026-11"},
    {tag:"tech", kind:"powered suit", feat:"Wore the original Wasp suit Hank Pym built, with Pym Particle shrinking and four artificial wings, on S.H.I.E.L.D. missions.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Janet_van_Dyne", continuity:"MCU: Ant-Man (2015) & Ant-Man and the Wasp (2018) flashbacks", audit:"2026-11"},
  ],
  "mcu:Kang the Conqueror": [
    {tag:"tech", kind:"documented-feat", feat:"A normal human whose power comes from his technology: in Ant-Man and the Wasp: Quantumania his suit boosts his strength and fires concussive energy blasts, and he needs his ship's power core repaired to escape the Quantum Realm.", source:"https://www.comicbasics.com/does-kang-have-any-powers-or-only-future-tech-explained/", continuity:"MCU: Ant-Man and the Wasp: Quantumania (2023)", limitation:"Suit/ship technology", audit:"2026-11"},
  ],
  "mcu:Killmonger": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "undercover", "feat": "In Black Panther (2018) he goes undercover as a visitor at the Museum of Great Britain to ask about the African masks while his crew poisons the curator and hacks the security cameras, then walks out with the vibranium axe.", "scene": "Black Panther (2018): Museum of Great Britain heist", "source": "https://marvelcinematicuniverse.fandom.com/wiki/Erik_Killmonger", "continuity": "MCU: Black Panther (2018)", "limitation": "Undercover identity, not a scene of moving unseen", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "audit": "2026-12"},
    {tag:"tech", kind:"documented-feat", feat:"Wears the golden Wakandan nanotech Panther Habit stored in a necklace; its vibranium absorbs kinetic energy and releases it as a pulse that throws back the Dora Milaje, until the maglev's sonic stabilizers disrupt it in the final fight.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Erik_Killmonger", continuity:"MCU: Black Panther (2018)", limitation:"Only while wearing the Panther Habit", audit:"2026-11"},
  ],
  "mcu:Mantis": [
    {tag:"psychic", kind:"empathic touch / sleep induction", feat:"Empath who senses and alters emotions through touch; in Guardians of the Galaxy Vol. 2 she puts Ego to sleep during the battle at his core, and in Infinity War she sedates Thanos on Titan.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Mantis", continuity:"MCU: Guardians of the Galaxy Vol. 2 (2017); Avengers: Infinity War (2018)", limitation:"Usually requires physical contact", audit:"2026-11"},
  ],
  "mcu:Monica Rambeau": [
    {tag:"teleport", kind:"location swap", feat:"In The Marvels, Carol Danvers, Monica Rambeau and Kamala Khan become quantum-entangled. Whenever they use their light-based powers at the same time they instantly switch places across space, and they learn to coordinate the swaps as a team.", source:"https://marvelcinematicuniverse.fandom.com/wiki/The_Marvels", continuity:"MCU: The Marvels (2023)", limitation:"Only while entangled with the other two in The Marvels; swaps places rather than free teleport", audit:"2026-11"},
  ],
  "mcu:Ms. Marvel": [
    {tag:"teleport", kind:"location swap", feat:"In The Marvels, Carol Danvers, Monica Rambeau and Kamala Khan become quantum-entangled. Whenever they use their light-based powers at the same time they instantly switch places across space, and they learn to coordinate the swaps as a team.", source:"https://marvelcinematicuniverse.fandom.com/wiki/The_Marvels", continuity:"MCU: The Marvels (2023)", limitation:"Only while entangled with the other two in The Marvels; swaps places rather than free teleport", audit:"2026-11"},
  ],
  "mcu:Nakia": [
    {tag:"stealth", kind:"undercover infiltration", feat:"In Black Panther she goes undercover inside a kidnapped group in Nigeria (the wiki says she 'flawlessly' infiltrated a kidnapping). She also infiltrates Killmonger's farm to steal a Heart-Shaped Herb and leaves the City of the Dead without being noticed.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Nakia", continuity:"MCU: Black Panther (2018)", audit:"2026-11"},
  ],
  "mcu:Nebula": [
    {tag:"tech", kind:"cyborg", feat:"A cyborg whose body Thanos rebuilt with machinery: a cybernetic left arm (electroshock, grappling hook), a bionic eye, and a synaptic memory drive that replays recordings, a key plot point in Endgame.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Nebula", continuity:"MCU: Guardians of the Galaxy (2014) through Avengers: Endgame (2019)", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"Pilots spacecraft in combat: takes over a Ravager M-Ship to flee the Dark Aster in Guardians of the Galaxy (2014), fights Gamora from an M-Ship in Vol. 2, and crashes a Necrocraft into Thanos on Titan in Infinity War.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Nebula", continuity:"MCU: Guardians of the Galaxy (2014); Vol. 2 (2017); Avengers: Infinity War (2018)", limitation:"Piloting only, not unaided flight", audit:"2026-11"},
    {tag:"electric", kind:"cybernetic electricity", feat:"Her cybernetic left arm generates electricity: it fires electroshock blasts, and she uses it to power a damaged Ravager ship.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Nebula", continuity:"MCU: Guardians of the Galaxy films; Avengers: Endgame", limitation:"Via cybernetic arm", audit:"2026-11"},
    {tag:"stealth", kind:"infiltration / impersonation", feat:"In Infinity War she sneaks aboard Thanos's ship Sanctuary II to kill him and nearly succeeds before being caught. In Endgame, 2014 Nebula impersonates her future self to slip into 2023.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Nebula", continuity:"MCU: Avengers: Infinity War (2018); Avengers: Endgame (2019)", audit:"2026-11"},
  ],
  "mcu:Nick Fury": [
    {tag:"stealth", kind:"covert infiltration / evasion", feat:"In Captain Marvel he lifts an official's fingerprint with tape to get into the Project Pegasus facility and secretly pages his contact while inside. In The Winter Soldier he escapes the Winter Soldier through a hole cut under his car into the sewers, then fakes his death and hides.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Nick_Fury", continuity:"MCU: Captain Marvel (2019); Captain America: The Winter Soldier (2014)", audit:"2026-11"},
  ],
  "mcu:Obadiah Stane": [
    {tag:"tech", kind:"documented-feat", feat:"Builds and wears the Iron Monger armor, reverse-engineered from Tony's Mark I, and fights Iron Man in it in Los Angeles. It flies until it ices over in the upper atmosphere.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Iron_Monger_Armor", continuity:"MCU: Iron Man (2008)", limitation:"Only in the Iron Monger armor", audit:"2026-11"},
  ],
  "mcu:Rocket": [
    {tag:"flight", kind:"pilot", feat:"Skilled combat pilot: flies an M-Ship against the Dark Aster and crashes the Ravager Warbird into it during the Battle of Xandar (GotG 2014), dodges the Sovereign fleet through an asteroid field in Vol. 2, and pilots the Benatar in Infinity War.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Rocket_Raccoon", continuity:"MCU: Guardians of the Galaxy (2014); Vol. 2 (2017); Avengers: Infinity War (2018)", limitation:"Piloting only, not unaided flight", audit:"2026-11"},
  ],
  "mcu:Sandman": [
    {tag:"giants", kind:"documented-feat", feat:"During the Liberty Island battle in Spider-Man: No Way Home, a gigantic Sandman chases a Spider-Man through the Statue of Liberty scaffolding; he enlarges by absorbing sand.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Sandman", continuity:"MCU: Spider-Man: No Way Home (2021)", limitation:"Giant sand form; needs sand to absorb", audit:"2026-11"},
    {tag:"flight", kind:"self-flight (sandstorm form)", feat:"Can turn into a sandstorm and travel long distances through the air. In No Way Home he draws sand from everywhere to form a massive sandstorm after Electro's blast.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Sandman", continuity:"MCU: Spider-Man: No Way Home (2021)", limitation:"Only in sandstorm form", audit:"2026-11"},
  ],
  "mcu:Sharon Carter": [
    {tag:"stealth", kind:"undercover surveillance", feat:"In The Winter Soldier, on Fury's orders, she lives across the hall from Steve Rogers posing as a nurse named 'Kate' and secretly watches him. In Civil War she secretly gets Captain America's shield and the Falcon gear to Rogers's fugitive team.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Sharon_Carter", continuity:"MCU: Captain America: The Winter Soldier (2014); Captain America: Civil War (2016)", audit:"2026-11"},
  ],
  "mcu:Smart Hulk": [
    {tag:"giants", kind:"documented-feat", feat:"Banner's Smart Hulk form in Avengers: Endgame is the Hulk body with Banner's mind. Avengers-era Hulk is estimated at about 8 ft 5 in, the same scale that earns Hulk his giants tag.", source:"https://www.fortressofsolitude.co.za/how-tall-is-hulk-how-big-does-he-get", continuity:"MCU: Avengers: Endgame (2019); She-Hulk (2022)", limitation:"Hulk-sized (~8 ft), not enormous", audit:"2026-11"},
  ],
  "mcu:Spider-Man": [
    {tag:"tech", kind:"documented-feat", feat:"Wears Stark-built suits; in Avengers: Infinity War Tony Stark gives him the nanotech Iron Spider armor, which deploys from a pod and has four AI-controlled spider-leg pincers, its own oxygen supply and upgraded web-shooters.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Iron_Spider_Armor", continuity:"MCU: Spider-Man: Homecoming (2017); Avengers: Infinity War (2018)", limitation:"Stark-built suits (Homecoming suit, Iron Spider armor)", audit:"2026-11"},
  ],
  "mcu:Star-Lord": [
    {tag:"flight", kind:"self-flight (jet boots); pilot", feat:"Uses jet boot attachments for short bursts of flight, e.g. escaping Morag and during the Battle of Xandar in Guardians of the Galaxy (2014), and firing on Thanos' army from the air in Endgame; also pilots the Milano under fire from Korath on Morag.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Star-Lord", continuity:"MCU: Guardians of the Galaxy (2014); Avengers: Endgame (2019)", limitation:"Flight via jet boots / later Aero-Rig; ship piloting", audit:"2026-11"},
    {tag:"tech", kind:"documented-feat", feat:"Relies on gadgets: jet boot attachments for flight and a deployable helmet/mask that lets him survive in space (e.g. outside the Kyln), plus his M-ship the Milano.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Star-Lord", continuity:"MCU: Guardians of the Galaxy (2014)", limitation:"Gadget-based (jet boots, helmet)", audit:"2026-11"},
  ],
  "mcu:Thanos": [
    {tag:"teleport", kind:"portal (device)", feat:"With the Space Stone in Avengers: Infinity War he teleports from Knowhere to Vormir with Gamora and to Wakanda, and opens a portal to pull himself and the Black Order off the Statesman.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Space_Stone", continuity:"MCU: Avengers: Infinity War (2018)", limitation:"Requires the Space Stone / Infinity Gauntlet", audit:"2026-11"},
  ],
  "mcu:The Wasp": [
    {tag:"tech", kind:"powered suit", feat:"Hope van Dyne's Wasp Suit, built by Hank Pym, has Pym Particle size manipulation, four wings for flight up to 125 mph, and 'Stinger' gauntlet blasters that can blast through stone.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Wasp_Suit", continuity:"MCU: Ant-Man and the Wasp (2018)", audit:"2026-11"},
  ],
  "mcu:The Watcher": [
    {tag:"teleport", kind:"teleports others", feat:"In What If...? Uatu moves people between universes and his Observational Plane, e.g. sending Captain Carter home and transporting Black Widow to a new universe.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Uatu", continuity:"MCU: What If...? (2021-2024)", audit:"2026-11"},
    {tag:"psychic", kind:"telekinesis", feat:"Uses telekinesis in What If...?, e.g. knocking Jun-Fan's attackers off a train.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Uatu", continuity:"MCU: What If...? (2021-2024)", audit:"2026-11"},
  ],
  "mcu:Valkyrie": [
    {tag:"flight", kind:"mount; pilot", feat:"Rides her winged steed Warsong into the Battle of Earth in Avengers: Endgame; in Thor: Ragnarok she pilots the Commodore in the escape from Sakaar, and the Valkyrie flashback shows them riding winged horses against Hela.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Valkyrie", continuity:"MCU: Thor: Ragnarok (2017); Avengers: Endgame (2019)", limitation:"Winged mount or ship, not unaided flight", audit:"2026-11"},
  ],
  "mcu:Winter Soldier": [
    {tag:"tech", kind:"cyborg prosthetic", feat:"Bucky's HYDRA-fitted cybernetic metal arm, described as 'the highest level of weaponized technology', blocks Captain America's shield and crushes steel; Wakanda later gives him a vibranium replacement arm (Infinity War).", source:"https://marvelcinematicuniverse.fandom.com/wiki/Winter_Soldier", continuity:"MCU: Captain America: The Winter Soldier (2014); Civil War (2016); Avengers: Infinity War (2018)", limitation:"Cybernetic prosthetic arm", audit:"2026-11"},
    {tag:"stealth", kind:"covert assassin", feat:"In The Winter Soldier he is so elusive that spies and assassins treat him as a myth, a 'ghost story'. After the D.C. highway fight he slips away from the scene unnoticed. He also staged the Starks' 1991 killing to look like a car accident.", source:"https://marvel.fandom.com/wiki/James_Barnes_(Earth-199999)", continuity:"MCU: Captain America: The Winter Soldier (2014); Captain America: Civil War (2016)", audit:"2026-11"},
  ],
  "mcu:Yelena Belova": [
    {tag:"stealth", kind:"infiltration", feat:"In Black Widow (2021), after slipping her restraints, she creeps through the Red Room, knocking out guards while she searches for the Red Dust vials. She also gets into Natasha's old Budapest apartment and waits there for her.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Yelena_Belova", continuity:"MCU: Black Widow (2021)", audit:"2026-11"},
  ],
  "mcu:Yondu": [
    {tag:"tech", kind:"documented-feat", feat:"Controls his Yaka Arrow with whistles through a cybernetic controller implanted in his head (it glows red when in use); in Vol. 2 he must get his prototype fin back to escape Taserface's mutiny.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Yondu", continuity:"MCU: Guardians of the Galaxy (2014); Guardians of the Galaxy Vol. 2 (2017)", limitation:"Arrow control requires the head-fin controller", audit:"2026-11"},
    {tag:"flight", kind:"self-flight (device); pilot", feat:"In the Guardians of the Galaxy Vol. 2 finale he flies Quill to safety from the exploding Ego using a flight rig; earlier he rides the Yaka Arrow down to Ego's surface ('Mary Poppins'). He also pilots an M-Ship in the Battle of Xandar.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Yondu", continuity:"MCU: Guardians of the Galaxy Vol. 2 (2017)", limitation:"Device-based (flight rig / Yaka Arrow)", audit:"2026-11"},
  ],
  // toons
  "toons:Aang": [
    {tag:"flight", kind:"glide", feat:"He flies on his Air Nomad glider staff, airbending wind to take off and stay aloft, including flying alone to confront Fire Lord Ozai.", source:"https://avatar.fandom.com/wiki/Air_Nomad_glider", continuity:"Avatar: The Last Airbender (Nickelodeon, 2005-2008)", limitation:"Airbending-powered glider staff; not unaided flight", audit:"2026-11"},
    {tag:"aquatic", kind:"documented-feat", feat:"Learns waterbending from Master Pakku in 'The Waterbending Master'. In 'The Siege of the North, Part 2' he merges with the Ocean Spirit La and wipes out the Fire Nation fleet.", source:"https://avatar.fandom.com/wiki/The_Waterbending_Master", continuity:"Avatar: The Last Airbender (Nickelodeon, 2005-2008)", audit:"2026-11"},
    {tag:"ice", kind:"documented-feat", feat:"'The Storm' flashback: after falling into the sea in a storm, he enters the Avatar State and freezes himself inside the iceberg he is later found in.", source:"https://avatar.fandom.com/wiki/The_Storm", continuity:"Avatar: The Last Airbender (Nickelodeon, 2005-2008)", limitation:"Shown feat is in the Avatar State; regular icebending is mostly Katara's on screen", audit:"2026-11"},
    {tag:"fire", kind:"documented-feat", feat:"Takes Zuko as his firebending teacher, and the two undergo the Sun Warrior trial before the dragons Ran and Shaw ('The Firebending Masters'). He firebends against Ozai in the finale.", source:"https://avatar.fandom.com/wiki/Aang", continuity:"Avatar: The Last Airbender (Nickelodeon, 2005-2008)", audit:"2026-11"},
    {tag:"giants", kind:"documented-feat", feat:"In 'The Siege of the North, Part 2' he merges with the Ocean Spirit La, becoming a massive glowing koi spirit that wipes out the Fire Nation invaders.", source:"https://avatar.fandom.com/wiki/The_Siege_of_the_North,_Part_2", continuity:"Avatar: The Last Airbender (Nickelodeon, 2005-2008)", limitation:"Only while merged with the Ocean Spirit (one episode)", audit:"2026-11"},
  ],
  "toons:Blossom": [
    {tag:"ice", kind:"documented-feat", feat:"In 'Ice Sore' (1999) she discovers her ice breath during a heat wave and uses it to freeze a flaming meteor headed for Townsville.", source:"https://en.wikipedia.org/wiki/Blossom_Utonium", continuity:"The Powerpuff Girls (1998 series)", audit:"2026-11"},
  ],
  "toons:Buzz Lightyear": [
    {tag:"flight", kind:"glide", feat:"Toy Story (1995): he cannot really fly, but after the rocket launch he pops his wings and 'falls with style' (glides) into Andy's family car.", source:"https://disney.fandom.com/wiki/Buzz_Lightyear", continuity:"Pixar: Toy Story (1995)", limitation:"Glide only; unaided flight attempts fail (breaks his arm at Sid's house)", audit:"2026-11"},
  ],
  "toons:Daffy Duck": [
    {tag:"flight", kind:"pilot", feat:"As Duck Dodgers in 'Duck Dodgers in the 24½th Century' (1953), he sets off by rocket with his cadet, flies past the lettered planets and reaches Planet X.", source:"https://en.wikipedia.org/wiki/Duck_Dodgers_in_the_24%C2%BDth_Century", continuity:"Looney Tunes: Duck Dodgers in the 24½th Century (1953)", limitation:"As Duck Dodgers", audit:"2026-11"},
  ],
  "toons:Donatello": [
    {tag:"tech", kind:"documented-feat", feat:"The team's inventor: he built the Turtle Van, Turtle Communicators, Turtle Blimp and a working inter-dimensional portal. In 'Turtles Forever' he makes the Trans-dimensional Portal Stick.", source:"https://turtlepedia.fandom.com/wiki/Donatello_(1987_TV_series)", continuity:"Teenage Mutant Ninja Turtles (1987 animated series)", audit:"2026-11"},
    {tag:"stealth", kind:"ninja infiltration", feat:"Takes part in the Turtles' sneak into an undersea Kraang lab in 'Karai's Vendetta', though his ringing T-Phone nearly gives them away. In the 2003 series ('The Search for Splinter, Part 1') he fools TCRI's security cameras with a pigeon puppet during the break-in.", source:"https://tvtropes.org/pmwiki/pmwiki.php/Recap/TeenageMutantNinjaTurtles2012S1E21KaraisVendetta", continuity:"Teenage Mutant Ninja Turtles (2012 series) S1E21 'Karai's Vendetta'; TMNT (2003) S1E25", audit:"2026-11"},
  ],
  "toons:Elastigirl": [
    {tag:"flight", kind:"pilot", feat:"In The Incredibles she flies a borrowed jet to Nomanisan Island and shoots down missiles before it is hit. In Incredibles 2 she flies a helicopter escorting the ambassador.", source:"https://disney.fandom.com/wiki/Elastigirl", continuity:"Pixar: The Incredibles (2004), Incredibles 2 (2018)", audit:"2026-11"},
  ],
  "toons:Hercules": [
    {tag:"flight", kind:"mount", feat:"Rides the winged horse Pegasus. Against the Hydra he whistles for Pegasus and slices off a head while flying around it.", source:"https://disney.fandom.com/wiki/Hercules_(character)", continuity:"Disney's Hercules (1997)", audit:"2026-11"},
  ],
  "toons:Katara": [
    {tag:"aquatic", kind:"documented-feat", feat:"Waterbending master: she duels Master Pakku and freezes Zuko under the full moon in the Siege of the North, forms water whips against Zuko in the Crystal Catacombs, and learns to pull water from the air from Hama.", source:"https://avatar.fandom.com/wiki/Katara", continuity:"Avatar: The Last Airbender (Nickelodeon, 2005-2008)", audit:"2026-11"},
  ],
  "toons:Leonardo": [
    {tag:"stealth", kind:"ninja infiltration", feat:"'Karai's Vendetta' opens with the Turtles sneaking into an undersea Kraang lab, part of what the recap calls their habit of sneaking into Kraang labs. Leo orders silence inside, and he, Raph and Mikey pedal the Turtle Sub to keep its approach quiet.", source:"https://tvtropes.org/pmwiki/pmwiki.php/Recap/TeenageMutantNinjaTurtles2012S1E21KaraisVendetta", continuity:"Teenage Mutant Ninja Turtles (2012 series) S1E21 'Karai's Vendetta'", audit:"2026-11"},
  ],
  "toons:Marvin the Martian": [
    {tag:"tech", kind:"documented-feat", feat:"Uses the Illudium Q-36 Explosive Space Modulator in his attempts to blow up Earth (called the Uranium PU-36 in 'Haredevil Hare'), and carries a ray gun in nearly every appearance.", source:"https://looneytunes.fandom.com/wiki/Marvin_the_Martian", continuity:"Looney Tunes theatrical shorts (1948-)", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"In 'The Hasty Hare' (1952), as Commander of Flying Saucer X-2, he pilots his saucer to Earth and back.", source:"https://en.wikipedia.org/wiki/The_Hasty_Hare", continuity:"Looney Tunes: The Hasty Hare (1952)", audit:"2026-11"},
  ],
  "toons:Megatron": [
    {tag:"tech", kind:"documented-feat", feat:"A Cybertronian, one of the Decepticons' 'villainous faction of alien robots', who transforms into vehicles or weapons. His 1984 G1 form is a Walther P38 handgun.", source:"https://en.wikipedia.org/wiki/Megatron", continuity:"Transformers G1 (1984 animated series)", audit:"2026-11"},
    {tag:"flight", kind:"self-flight", feat:"In the G1 cartoon the Decepticons, Megatron included, fly in robot mode. In 'War Dawn' Orion Pax watches the Decepticons fly, 'an ability no-one else has'.", source:"https://www.autoassembly.org.uk/g1-plot-holes-need-fixed-part-one-can-autobots-fly-not/", continuity:"Transformers G1 (1984 animated series)", audit:"2026-11"},
  ],
  "toons:Michelangelo": [
    {tag:"stealth", kind:"documented-feat", feat:"Called an expert in ninjutsu who could move about New York City undetected and hide in shadows.", source:"https://turtlepedia.fandom.com/wiki/Michelangelo_(1987_TV_series)", continuity:"Teenage Mutant Ninja Turtles (1987 animated series)", audit:"2026-11"},
  ],
  "toons:Mickey Mouse": [
    {tag:"magic", kind:"documented-feat", feat:"In Fantasia's 'The Sorcerer's Apprentice' he uses his master's magic to bring a broom to life, and cannot control it.", source:"https://en.wikipedia.org/wiki/Fantasia_(1940_film)", continuity:"Disney: Fantasia (1940)", limitation:"Borrowed sorcerer's magic; uncontrolled; one segment", audit:"2026-11"},
  ],
  "toons:Moana": [
    {tag:"aquatic", kind:"documented-feat", feat:"Chosen by the ocean, which repeatedly carries and rescues her. The wiki notes she swims naturally and stays underwater unusually long. She dives for the heart of Te Fiti, and in Moana 2 dives to touch Motufetu.", source:"https://disney.fandom.com/wiki/Moana_(character)", continuity:"Disney's Moana (2016) and Moana 2 (2024)", audit:"2026-11"},
  ],
  "toons:Morty": [
    {tag:"teleport", kind:"documented-feat", feat:"Uses portal technology himself: he opens a portal to the Prime Dimension with Rick C-131's portal gun, uses Rick's gun to fix damage across the galaxy, and in 'Forgetting Sarick Mortshall' makes working portal fluid.", source:"https://rickandmorty.fandom.com/wiki/Morty_Smith", continuity:"Rick and Morty (Adult Swim)", limitation:"Device-based (portal gun / portal fluid)", audit:"2026-11"},
  ],
  "toons:Patrick Star": [
    {tag:"healing", kind:"documented-feat", feat:"In 'Karate Star' he tears off his own arm and a new Patrick grows from it. He later explains that starfish regrow their arms.", source:"https://spongebob.fandom.com/wiki/Patrick_Star", continuity:"SpongeBob SquarePants (TV series)", audit:"2026-11"},
  ],
  "toons:Plankton": [
    {tag:"aquatic", kind:"documented-feat", feat:"A planktonic copepod who lives and runs the Chum Bucket in undersea Bikini Bottom.", source:"https://spongebob.fandom.com/wiki/Sheldon_J._Plankton", continuity:"SpongeBob SquarePants (TV series and films)", audit:"2026-11"},
    {tag:"tech", kind:"documented-feat", feat:"Built his computer wife Karen. He uses mind-control bucket helmets in The SpongeBob SquarePants Movie, unleashes the Duplicatotron 3000 robot army in Battle for Bikini Bottom, and pilots robot suits and mechs.", source:"https://spongebob.fandom.com/wiki/Sheldon_J._Plankton", continuity:"SpongeBob SquarePants (TV series, films, games)", audit:"2026-11"},
  ],
  "toons:Raphael": [
    {tag:"stealth", kind:"documented-feat", feat:"Trained by Splinter in ninjutsu. The wiki says he moves around New York undetected and hides in shadows unnoticed. This is the same evidence that qualifies Leonardo and Donatello.", source:"https://turtlepedia.fandom.com/wiki/Raphael_(1987_TV_series)", continuity:"Teenage Mutant Ninja Turtles (1987 animated series)", audit:"2026-11"},
  ],
  "toons:Rick Sanchez": [
    {tag:"flight", kind:"pilot", feat:"Flies his space cruiser, often drunk. The Pilot episode opens with him flying it with Morty.", source:"https://rickandmorty.fandom.com/wiki/Rick_Sanchez", continuity:"Rick and Morty (Adult Swim)", audit:"2026-11"},
  ],
  "toons:Sandy Cheeks": [
    {tag:"tech", kind:"documented-feat", feat:"Scientist and inventor who built her treedome, air suit and helmet. She also invents a rocket ('Sandy's Rocket'), a teleporter, a shrinking submarine, a robot and the Protogenerator 2000 cloner ('Overbooked').", source:"https://spongebob.fandom.com/wiki/Sandy_Cheeks", continuity:"SpongeBob SquarePants (TV series)", audit:"2026-11"},
  ],
  "toons:SpongeBob SquarePants": [
    {tag:"healing", kind:"documented-feat", feat:"The wiki lists regeneration: he can quickly regrow injured or removed body parts. His detachable limbs appear in 'Big Pink Loser' and 'Graveyard Shift', and he buds clones in 'Pressure'.", source:"https://spongebob.fandom.com/wiki/SpongeBob_SquarePants_(character)", continuity:"SpongeBob SquarePants (TV series)", audit:"2026-11"},
  ],
  "toons:Squidward": [
    {tag:"aquatic", kind:"documented-feat", feat:"A sea creature (giant Pacific octopus, per 'Feral Friends') who lives in a moai house in undersea Bikini Bottom between SpongeBob and Patrick.", source:"https://spongebob.fandom.com/wiki/Squidward_Tentacles", continuity:"SpongeBob SquarePants (TV series)", audit:"2026-11"},
  ],
  "toons:Stitch": [
    {tag:"tech", kind:"documented-feat", feat:"Uses a Mark I Plasma Blaster, first after crash-landing in Hawaii in the 2002 film. In the series, Jumba's blaster is his main weapon against other experiments.", source:"https://liloandstitch.fandom.com/wiki/Plasma_Blaster", continuity:"Disney's Lilo & Stitch (2002) and Lilo & Stitch: The Series", limitation:"Weapon-based (plasma blaster)", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"In Lilo & Stitch (2002) he steals a red police cruiser and engages its hyperdrive to escape the Galactic Federation fleet.", source:"https://disney.fandom.com/wiki/Stitch", continuity:"Disney's Lilo & Stitch (2002)", audit:"2026-11"},
  ],
  "toons:Uncle Iroh": [
    {tag:"fire", kind:"documented-feat", feat:"Master firebender known as the Dragon of the West. In 'The Crossroads of Destiny' he blasts fire to escape the Dai Li with Zuko, and in 'Sozin's Comet, Part 3' he breathes a ring of fire and blasts through Ba Sing Se's Inner Wall.", source:"https://avatar.fandom.com/wiki/Iroh", continuity:"Avatar: The Last Airbender (Nickelodeon, 2005-2008)", audit:"2026-11"},
  ],
  "toons:WALL-E": [
    {tag:"flight", kind:"device", feat:"In WALL-E (2008) he grabs a fire extinguisher as he escapes the exploding pod and uses it to propel himself through space around the Axiom with EVE.", source:"https://journals.le.ac.uk/index.php/jist/article/view/3079", continuity:"Pixar: WALL-E (2008)", limitation:"Propelled by a fire extinguisher; one scene", audit:"2026-11"},
  ],
  "toons:Wile E. Coyote": [
    {tag:"tech", kind:"documented-feat", feat:"His whole method is mail-order Acme gadgets. In 'Fast and Furry-ous' (1949) he uses a rocket, the Acme Super Outfit, an improvised snow-maker and Fleet-Feet Jet-Propelled Tennis Shoes.", source:"https://looneytuneswiki.com/wiki/Fast_and_Furry-ous", continuity:"Looney Tunes: Wile E. Coyote and the Road Runner shorts", limitation:"Gadgets nearly always backfire", audit:"2026-11"},
  ],
  // muppets
  "muppets:Abby Cadabby": [
    {tag:"magic", kind:"documented-feat", feat:"Fairy-in-training who casts wand spells ('Zippity-zap!'), including turning things into pumpkins. In her Season 37 debut her wand sets off too much lightning and breaks.", source:"https://muppet.fandom.com/wiki/Abby_Cadabby", continuity:"Sesame Street (Season 37-)", audit:"2026-11"},
    {tag:"flight", kind:"self-flight", feat:"Floats when she is happy, and stars in the animated 'Abby's Flying Fairy School' (Season 40).", source:"https://muppet.fandom.com/wiki/Abby_Cadabby", continuity:"Sesame Street (Season 40-)", audit:"2026-11"},
    {tag:"teleport", kind:"documented-feat", feat:"Pops in and out of thin air; when asked to go home she says she's 'gotta poof'.", source:"https://muppet.fandom.com/wiki/Abby_Cadabby", continuity:"Sesame Street (Season 37-)", audit:"2026-11"},
  ],
  "muppets:Animal": [
    {tag:"giants", kind:"documented-feat", feat:"In The Muppet Movie's climax, one of Dr. Honeydew's Insta-Grow pills enlarges Animal to giant size and he frightens away Doc Hopper and his henchmen.", source:"https://en.wikipedia.org/wiki/The_Muppet_Movie", continuity:"The Muppet Movie (1979)", limitation:"Requires Insta-Grow pill (temporary)", audit:"2026-11"},
  ],
  "muppets:Big Bird": [
    {tag:"giants", kind:"documented-feat", feat:"Canonically 8'2\" tall. In a 1985 Toronto Star interview quoted on Muppet Wiki he calls himself 'a giant golden condor'.", source:"https://muppet.fandom.com/wiki/Big_Bird", continuity:"Sesame Street", audit:"2026-11"},
  ],
  "muppets:Cantus": [
    {tag:"magic", kind:"documented-feat", feat:"Plays a magic pipe that only makes songs for a Fraggle in touch with their inner song; his playing makes nearby flowers burst into bloom.", source:"https://muppet.fandom.com/wiki/Cantus_the_Minstrel", continuity:"Fraggle Rock (first appearance 'The Minstrels')", audit:"2026-11"},
  ],
  "muppets:Dr. Bunsen Honeydew": [
    {tag:"tech", kind:"documented-feat", feat:"Muppet Labs inventor (gorilla detector, banana sharpener, exploding clothes). In The Muppet Movie his Insta-Grow pills enlarge Animal to scare off Doc Hopper; in Muppets from Space he invents devices to rescue Gonzo.", source:"https://muppet.fandom.com/wiki/Dr._Bunsen_Honeydew", continuity:"The Muppet Show / The Muppet Movie (1979) / Muppets from Space (1999)", audit:"2026-11"},
  ],
  "muppets:Grover": [
    {tag:"flight", kind:"self-flight", feat:"As his superhero alter ego Super Grover he flies, though he often crash-lands on other characters (Elmo's World and many street segments).", source:"https://muppet.fandom.com/wiki/Super_Grover", continuity:"Sesame Street", limitation:"Only as Super Grover; frequent crash landings", audit:"2026-11"},
  ],
  "muppets:Link Hogthrob": [
    {tag:"flight", kind:"pilot", feat:"Captain of the spaceship Swinetrek in 'Pigs in Space'. He works the ship's controls himself in episode 205 ('Mid-Course Correction', pressing the wrong navigation button) and episode 209 ('The Captain's Controls').", source:"https://muppet.fandom.com/wiki/Pigs_in_Space", continuity:"The Muppet Show: Pigs in Space", audit:"2026-11"},
  ],
  "muppets:Little Bird": [
    {tag:"flight", kind:"self-flight", feat:"Shown flying on Sesame Street; Muppet Wiki notes marionette versions of Little Bird are often used for his flying scenes.", source:"https://muppet.fandom.com/wiki/Little_Bird", continuity:"Sesame Street", audit:"2026-11"},
  ],
  "muppets:Ma Gorg": [
    {tag:"giants", kind:"documented-feat", feat:"One of the Gorgs, 'the giant characters of Fraggle Rock', the same giant species as Junior Gorg.", source:"https://muppet.fandom.com/wiki/Gorgs", continuity:"Fraggle Rock (1983-1987)", audit:"2026-11"},
  ],
  "muppets:Marjory the Trash Heap": [
    {tag:"magic", kind:"documented-feat", feat:"The Fraggles' oracle, who 'knows all and sees all'. She hands out 'magic' items, and the wiki credits her with apparent powers to teleport objects or Fraggles and communicate telepathically.", source:"https://muppet.fandom.com/wiki/Marjory_the_Trash_Heap", continuity:"Fraggle Rock (1983-1987)", audit:"2026-11"},
    {tag:"psychic", kind:"documented-feat", feat:"Muppet Wiki credits her with telepathic communication, reaching Fraggles awake or dreaming.", source:"https://muppet.fandom.com/wiki/Marjory_the_Trash_Heap", continuity:"Fraggle Rock (1983-1987)", audit:"2026-11"},
    {tag:"teleport", kind:"documented-feat", feat:"Muppet Wiki credits her with the ability to teleport objects or Fraggles.", source:"https://muppet.fandom.com/wiki/Marjory_the_Trash_Heap", continuity:"Fraggle Rock (1983-1987)", limitation:"Teleports others/objects", audit:"2026-11"},
  ],
  "muppets:Pa Gorg": [
    {tag:"giants", kind:"documented-feat", feat:"One of the Gorgs, whom the Muppet Wiki calls 'the giant characters of Fraggle Rock' (the same species as Junior Gorg, who already qualifies).", source:"https://muppet.fandom.com/wiki/Gorgs", continuity:"Fraggle Rock (1983-1987)", audit:"2026-11"},
  ],
  "muppets:The Amazing Mumford": [
    {tag:"magic", kind:"documented-feat", feat:"His spells genuinely work, with chaotic results: he turns himself and Leslie into rabbits (Ep. 1447), turns Gladys the Cow into a duck (Ep. 2579), and makes Thumbelina big but shrinks Kermit (Ep. 2696).", source:"https://muppet.fandom.com/wiki/The_Amazing_Mumford", continuity:"Sesame Street", audit:"2026-11"},
  ],
  "muppets:The Count": [
    {tag:"psychic", kind:"documented-feat", feat:"In early 1972 sketches he waves his hands to hypnotize and stun other Muppets (Episode 0406 cited).", source:"https://muppet.fandom.com/wiki/Count_von_Count", continuity:"Sesame Street (early seasons)", limitation:"Early-era hypnotism; later dropped", audit:"2026-11"},
  ],
  // games
  "games:Aerith Gainsborough": [
    {tag:"healing", kind:"documented-feat", feat:"In Final Fantasy VII her Limit Breaks are healing abilities and buffs.", source:"https://finalfantasy.fandom.com/wiki/Aerith_Gainsborough", continuity:"Final Fantasy VII", audit:"2026-11"},
    {tag:"magic", kind:"documented-feat", feat:"She prays for Holy, the ultimate White Magic, using the White Materia in her hair.", source:"https://finalfantasy.fandom.com/wiki/Aerith_Gainsborough", continuity:"Final Fantasy VII", audit:"2026-11"},
  ],
  "games:Agent 47": [
    {tag:"stealth", kind:"documented-feat", feat:"Adept at blending in and sneaking through guarded places, he infiltrates targets in disguise (e.g., the White House in Blood Money).", source:"https://hitman.fandom.com/wiki/Agent_47", continuity:"Hitman series (Codename 47, Blood Money, HITMAN trilogy)", audit:"2026-11"},
  ],
  "games:Albert Wesker": [
    {tag:"healing", kind:"documented-feat", feat:"Mutated by the virus, he gains powerful regenerative abilities after being stabbed.", source:"https://residentevil.fandom.com/wiki/Albert_Wesker", continuity:"Resident Evil: The Umbrella Chronicles (and later appearances)", audit:"2026-11"},
  ],
  "games:Alduin": [
    {tag:"fire", kind:"documented-feat", feat:"Alduin knows Fire Breath and has a Dragon Storm Call shout that rains fiery meteors.", source:"https://en.uesp.net/wiki/Skyrim:Alduin", continuity:"The Elder Scrolls V: Skyrim", audit:"2026-11"},
    {tag:"ice", kind:"documented-feat", feat:"Alduin knows the Frost Breath shout.", source:"https://en.uesp.net/wiki/Skyrim:Alduin", continuity:"The Elder Scrolls V: Skyrim", audit:"2026-11"},
  ],
  "games:Aloy": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "hunting stealth", "feat": "In Horizon Zero Dawn (2017) she hides in tall foliage to ambush machines and humans, distracts enemies by throwing rocks or whistling, and lands silent stealth takedowns; Guerrilla designed the stealth to feel like a hunt.", "scene": "Horizon Zero Dawn (2017): tall-grass stealth hunting", "source": "https://en.wikipedia.org/wiki/Horizon_Zero_Dawn", "continuity": "Horizon Zero Dawn (2017)", "audit": "2026-12"},
    {tag:"tech", kind:"documented-feat", feat:"She relies on her Focus device and gains the ability to override machines after modifying her spear.", source:"https://horizon.fandom.com/wiki/Aloy", continuity:"Horizon Zero Dawn; Horizon Forbidden West", limitation:"Device-based", audit:"2026-11"},
    {tag:"flight", kind:"mount", feat:"After repairing the override she rides a Sunwing machine into the air.", source:"https://horizon.fandom.com/wiki/Aloy", continuity:"Horizon Forbidden West", audit:"2026-11"},
  ],
  "games:Altaïr": [
    {tag:"stealth", kind:"social stealth gameplay", feat:"Assassin's Creed uses social stealth: Altaïr blends into crowds, hides in haystacks and rooftop gardens to shake guards, and makes low-profile Hidden Blade assassinations after eavesdropping and pickpocketing scouting missions.", source:"https://en.wikipedia.org/wiki/Assassin%27s_Creed_(video_game)", continuity:"Assassin's Creed (2007)", audit:"2026-11"},
  ],
  "games:Alyx Vance": [
    {tag:"tech", kind:"documented-feat", feat:"A skilled hacker with an EMP Tool in Half-Life 2, she uses gravity gloves in Half-Life: Alyx.", source:"https://half-life.fandom.com/wiki/Alyx_Vance", continuity:"Half-Life 2; Half-Life: Alyx", limitation:"Gadgets", audit:"2026-11"},
  ],
  "games:Arbiter": [
    {tag:"stealth", kind:"documented-feat", feat:"In Halo 2's campaign, active camouflage is available while playing as the Arbiter, replacing the Chief's flashlight; he stalks Johnson and Keyes with it.", source:"https://www.halopedia.org/Active_camouflage", continuity:"Halo 2", limitation:"Armor active camouflage; breaks on attack and must recharge", audit:"2026-11"},
  ],
  "games:Arthas Menethil": [
    {tag:"magic", kind:"documented-feat", feat:"He uses necromantic powers to raise Invincible and his own soldiers as undead.", source:"https://wowpedia.fandom.com/wiki/Arthas_Menethil", continuity:"Warcraft III; Wrath of the Lich King", audit:"2026-11"},
    {tag:"ice", kind:"documented-feat", feat:"As the Lich King in Icecrown Citadel he casts Remorseless Winter and summons Ice Spheres that deal Frost damage.", source:"https://warcraft.wiki.gg/wiki/Lich_King_(tactics)", continuity:"World of Warcraft: Wrath of the Lich King", limitation:"As the Lich King", audit:"2026-11"},
    {tag:"healing", kind:"documented-feat", feat:"Arthas is a Paladin hero in Warcraft III, and the Paladin's Holy Light heals friendly living units.", source:"https://warcraft.wiki.gg/wiki/Paladin_(Warcraft_III)", continuity:"Warcraft III: Reign of Chaos", limitation:"Only as a paladin, before Frostmourne", audit:"2026-11"},
  ],
  "games:Atreus": [
    {tag:"magic", kind:"documented-feat", feat:"Practicing with his bow and runic charms, he develops runic magic; in Ragnarök he shapeshifts into wolf and bear (Björn) forms.", source:"https://godofwar.fandom.com/wiki/Atreus", continuity:"God of War (2018); God of War Ragnarök", audit:"2026-11"},
    {tag:"electric", kind:"documented-feat", feat:"In Ragnarök he nocks his bow with lightning arrows.", source:"https://godofwar.fandom.com/wiki/Atreus", continuity:"God of War Ragnarök", limitation:"Arrow-based", audit:"2026-11"},
  ],
  "games:Big Boss": [
    {tag:"stealth", kind:"documented-feat", feat:"As Naked Snake he infiltrates Tselinoyarsk in camo and face paint, uses a scientist disguise, and later hides in cardboard boxes and trucks.", source:"https://metalgear.fandom.com/wiki/Big_Boss", continuity:"Metal Gear Solid 3: Snake Eater; Peace Walker; Ground Zeroes", audit:"2026-11"},
  ],
  "games:Bowser": [
    {tag:"flight", kind:"self-flight", feat:"The wiki notes he can fly without wings or power-ups (Super Mario 3D Land) and pilots a space vehicle in Mario Party 2.", source:"https://www.mariowiki.com/Bowser", continuity:"Super Mario 3D Land; Mario Party 2", audit:"2026-11"},
  ],
  "games:Calamity Ganon": [
    {tag:"magic", kind:"documented-feat", feat:"Ganon uses Malice and attacks from his four Malice incarnations; as Dark Beast Ganon he fires beams of dark energy.", source:"https://zeldawiki.wiki/wiki/Calamity_Ganon", continuity:"The Legend of Zelda: Breath of the Wild", audit:"2026-11"},
    {tag:"giants", kind:"documented-feat", feat:"He sheds his form to become Dark Beast Ganon, a gigantic porcine beast.", source:"https://zeldawiki.wiki/wiki/Dark_Beast_Ganon", continuity:"The Legend of Zelda: Breath of the Wild", limitation:"Dark Beast Ganon form", audit:"2026-11"},
  ],
  "games:Chell": [
    {tag:"teleport", kind:"documented-feat", feat:"She uses the Aperture Science Handheld Portal Device to create linked portals.", source:"https://theportalwiki.com/wiki/Chell", continuity:"Portal; Portal 2", limitation:"Device-based (Portal Gun)", audit:"2026-11"},
    {tag:"tech", kind:"documented-feat", feat:"She relies on the Handheld Portal Device and Advanced Knee Replacement leg braces that prevent injury from long falls.", source:"https://theportalwiki.com/wiki/Chell", continuity:"Portal; Portal 2", limitation:"Gadgets", audit:"2026-11"},
  ],
  "games:Chrono": [
    {tag:"electric", kind:"documented-feat", feat:"Crono's magic element is Lightning (Heaven); his techs include Lightning, Lightning II and Luminaire.", source:"https://chrono.fandom.com/wiki/Crono", continuity:"Chrono Trigger", audit:"2026-11"},
    {tag:"magic", kind:"documented-feat", feat:"Crono learns Lightning-element magic techs (Lightning, Lightning II, Luminaire).", source:"https://chrono.fandom.com/wiki/Crono", continuity:"Chrono Trigger", audit:"2026-11"},
  ],
  "games:Ciri": [
    {tag:"teleport", kind:"documented-feat", feat:"Her Elder Blood lets her teleport: to Skellige, away from a crossbowman and Caranthir, and she brings the group to Kaer Morhen.", source:"https://witcher.fandom.com/wiki/Ciri", continuity:"The Witcher 3: Wild Hunt", audit:"2026-11"},
    {tag:"magic", kind:"documented-feat", feat:"A powerful Source called the Lady of Time and Space, she unleashes a magic scream at the Wild Hunt.", source:"https://witcher.fandom.com/wiki/Ciri", continuity:"The Witcher 3: Wild Hunt", audit:"2026-11"},
  ],
  "games:Cloud Strife": [
    {tag:"magic", kind:"documented-feat", feat:"FFVII magic comes from equipped Materia; Magic Materia lets the wielder cast damage and healing spells.", source:"https://finalfantasy.fandom.com/wiki/Materia_(Final_Fantasy_VII)", continuity:"Final Fantasy VII", limitation:"Requires equipped Materia", audit:"2026-11"},
  ],
  "games:Commander Shepard": [
    {tag:"psychic", kind:"documented-feat", feat:"Shepard can be a biotic; the Adept class is 'the ultimate biotic', affecting the physical world with the mind (Lift, Throw, Singularity, Warp).", source:"https://masseffect.fandom.com/wiki/Adept", continuity:"Mass Effect trilogy", limitation:"Biotics depend on the class the player chooses (Adept, Vanguard, Sentinel); counted because the roster does not fix a class (owner ruling 2026-11-09).", audit:"2026-11"},
    {tag:"tech", kind:"cyborg", feat:"After dying, Shepard is rebuilt organically and synthetically by the Lazarus Project, with cybernetic implants.", source:"https://masseffect.fandom.com/wiki/Commander_Shepard", continuity:"Mass Effect 2 onward", audit:"2026-11"},
  ],
  "games:Cortana": [
    {tag:"tech", kind:"AI", feat:"Cortana is a 'smart' artificial intelligence in UNSC service.", source:"https://www.halopedia.org/Cortana", continuity:"Halo series", audit:"2026-11"},
  ],
  "games:Dante": [
    {tag:"healing", kind:"documented-feat", feat:"He can rapidly heal even serious wounds (accelerated healing).", source:"https://devilmaycry.fandom.com/wiki/Dante", continuity:"Devil May Cry series", audit:"2026-11"},
    {tag:"fire", kind:"documented-feat", feat:"His Ifrit Devil Arm is a pair of flaming gauntlets charged with hellfire.", source:"https://devilmaycry.fandom.com/wiki/Ifrit", continuity:"Devil May Cry (2001)", limitation:"Via Ifrit Devil Arm", audit:"2026-11"},
    {tag:"electric", kind:"documented-feat", feat:"Alastor, the Thunder Sword / Spirit of Lightning, gives him lightning attacks.", source:"https://devilmaycry.fandom.com/wiki/Alastor", continuity:"Devil May Cry (2001)", limitation:"Via Alastor Devil Arm", audit:"2026-11"},
    {tag:"flight", kind:"self-flight", feat:"With Alastor's Devil Trigger and the right moves bought, he can take to the skies (Air Raid).", source:"https://devilmaycry.fandom.com/wiki/Alastor", continuity:"Devil May Cry (2001)", limitation:"Alastor Devil Trigger + Air Raid upgrade", audit:"2026-11"},
  ],
  "games:Doomguy": [
    {tag:"tech", kind:"documented-feat", feat:"The Doom Slayer wears the powered Praetor suit (Doom 2016, upgraded in Eternal) and fires the BFG-10000.", source:"https://doomwiki.org/wiki/Doomguy", continuity:"Doom (2016); Doom Eternal", limitation:"Powered armor", audit:"2026-11"},
  ],
  "games:Dovahkiin": [
    {tag:"magic", kind:"documented-feat", feat:"The Dragonborn learns Thu'um shouts such as Become Ethereal and Call Dragon, using words of power and dragon souls.", source:"https://strategywiki.org/wiki/The_Elder_Scrolls_V:_Skyrim/Shouts", continuity:"The Elder Scrolls V: Skyrim", audit:"2026-11"},
    {tag:"fire", kind:"documented-feat", feat:"The Fire Breath shout (taught by Paarthurnax) exhales flame.", source:"https://strategywiki.org/wiki/The_Elder_Scrolls_V:_Skyrim/Shouts", continuity:"The Elder Scrolls V: Skyrim", audit:"2026-11"},
    {tag:"ice", kind:"documented-feat", feat:"The Frost Breath shout ('your breath is winter') freezes foes.", source:"https://strategywiki.org/wiki/The_Elder_Scrolls_V:_Skyrim/Shouts", continuity:"The Elder Scrolls V: Skyrim", audit:"2026-11"},
    {tag:"electric", kind:"documented-feat", feat:"Storm Call summons Skyrim's lightning against enemies.", source:"https://strategywiki.org/wiki/The_Elder_Scrolls_V:_Skyrim/Shouts", continuity:"The Elder Scrolls V: Skyrim", audit:"2026-11"},
  ],
  "games:Dr. Eggman": [
    {tag:"tech", kind:"documented-feat", feat:"He designs Badniks, robot armies and combat mechs, piloting them himself.", source:"https://sonic.fandom.com/wiki/Doctor_Eggman", continuity:"Sonic series", limitation:"Gadgets/mechs", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"His Egg Mobile is a small hovering craft capable of flight that he pilots throughout boss fights (from Sonic the Hedgehog 1991).", source:"https://sonic.fandom.com/wiki/Egg_Mobile", continuity:"Sonic the Hedgehog (1991) onward", audit:"2026-11"},
  ],
  "games:Dr. Light": [
    {tag:"tech", kind:"documented-feat", feat:"The roboticist who created Rock/Mega Man and other robots, and later X's enhancement capsules.", source:"https://en.wikipedia.org/wiki/List_of_Mega_Man_characters", continuity:"Mega Man; Mega Man X series", audit:"2026-11"},
  ],
  "games:Dr. Neo Cortex": [
    {tag:"tech", kind:"documented-feat", feat:"An evil scientist who uses the Evolvo-Ray, Cortex Vortex, ray guns and other devices.", source:"https://crashbandicoot.fandom.com/wiki/Doctor_Neo_Cortex", continuity:"Crash Bandicoot series", audit:"2026-11"},
    {tag:"flight", kind:"self-flight", feat:"He fights Crash on a hoverboard atop his airship (Crash Bandicoot) and with jetpacks in space (Crash Bandicoot 2).", source:"https://crashbandicoot.fandom.com/wiki/Doctor_Neo_Cortex", continuity:"Crash Bandicoot; Crash Bandicoot 2", limitation:"Jetpack / hoverboard", audit:"2026-11"},
  ],
  "games:Dr. Wily": [
    {tag:"tech", kind:"documented-feat", feat:"A mad scientist who reprograms Dr. Light's robots and designs his own, such as Bass.", source:"https://en.wikipedia.org/wiki/Dr._Wily", continuity:"Mega Man series", audit:"2026-11"},
    {tag:"teleport", kind:"documented-feat", feat:"His Wily Capsule is a teleporting escape pod he fights from (Mega Man 4-10).", source:"https://megaman.fandom.com/wiki/Wily_Capsule", continuity:"Mega Man 4-10", limitation:"Device-based (Wily Capsule)", audit:"2026-11"},
  ],
  "games:Duke Nukem": [
    {tag:"flight", kind:"self-flight", feat:"The Jetpack inventory item 'allows Duke to fly'.", source:"https://strategywiki.org/wiki/Duke_Nukem_3D/Items", continuity:"Duke Nukem 3D", limitation:"Requires Jetpack item", audit:"2026-11"},
  ],
  "games:Ezio Auditore": [
    {tag:"stealth", kind:"social stealth gameplay", feat:"Assassin's Creed II is built around Ezio's stealth. He blends into any crowd, hides underwater to break line of sight, distracts guards with tossed coins and hired courtesans or thieves, and makes hidden-blade assassinations.", source:"https://en.wikipedia.org/wiki/Assassin%27s_Creed_II", continuity:"Assassin's Creed II (2009)", audit:"2026-11"},
  ],
  "games:Ezreal": [
    {tag:"teleport", kind:"documented-feat", feat:"Arcane Shift blinks him to a target location and fires a homing magic bolt.", source:"https://wiki.leagueoflegends.com/en-us/Ezreal", continuity:"League of Legends", audit:"2026-11"},
    {tag:"magic", kind:"documented-feat", feat:"Essence Flux, Arcane Shift and Trueshot Barrage deal magic damage; his gauntlet unleashes arcane blasts.", source:"https://wiki.leagueoflegends.com/en-us/Ezreal", continuity:"League of Legends", audit:"2026-11"},
  ],
  "games:Fox McCloud": [
    {tag:"flight", kind:"pilot", feat:"Fox flies his Arwing in space and atmospheric combat through the Lylat Wars, leaving it only for Aquas and Landmaster missions.", source:"https://starfox.fandom.com/wiki/Arwing", continuity:"Star Fox 64 (Lylat Wars)", audit:"2026-11"},
    {tag:"tech", kind:"documented-feat", feat:"His Smash kit uses a Blaster and a Reflector energy field that deflects projectiles; his Final Smash calls in Arwings.", source:"https://www.ssbwiki.com/Fox_(SSBU)", continuity:"Super Smash Bros. Ultimate; Star Fox series", limitation:"Gadget-based", audit:"2026-11"},
  ],
  "games:GLaDOS": [
    {tag:"tech", kind:"AI", feat:"GLaDOS is the central AI core that controls and oversees the Aperture Science Enrichment Center.", source:"https://theportalwiki.com/wiki/GLaDOS", continuity:"Portal; Portal 2", audit:"2026-11"},
  ],
  "games:Ganondorf": [
    {tag:"magic", kind:"documented-feat", feat:"Described as wielding sorcerous powers; in the Ocarina of Time battle he hurls magical balls of electricity and waves of darkness.", source:"https://zeldawiki.wiki/wiki/Ganondorf", continuity:"The Legend of Zelda: Ocarina of Time", audit:"2026-11"},
    {tag:"flight", kind:"levitation", feat:"In Ocarina of Time he floats in the air above a pillar for his battle with Link.", source:"https://zeldawiki.wiki/wiki/Ganondorf", continuity:"The Legend of Zelda: Ocarina of Time", audit:"2026-11"},
    {tag:"electric", kind:"documented-feat", feat:"In Ocarina of Time he attacks with magical balls of electricity.", source:"https://zeldawiki.wiki/wiki/Ganondorf", continuity:"The Legend of Zelda: Ocarina of Time", audit:"2026-11"},
  ],
  "games:Geralt of Rivia": [
    {tag:"magic", kind:"documented-feat", feat:"Geralt casts witcher Signs: Aard, Igni, Yrden, Quen, Axii.", source:"https://thewitcher3.wiki.fextralife.com/Signs", continuity:"The Witcher 3: Wild Hunt", audit:"2026-11"},
    {tag:"fire", kind:"documented-feat", feat:"The Igni Sign is a directed fiery blast that can set targets alight.", source:"https://thewitcher3.wiki.fextralife.com/Signs", continuity:"The Witcher 3: Wild Hunt", audit:"2026-11"},
    {tag:"psychic", kind:"documented-feat", feat:"The Axii Sign charms an opponent's mind; in the earlier games it turns foes into temporary allies and it can sway dialogue.", source:"https://witcher.fandom.com/wiki/Axii", continuity:"The Witcher; The Witcher 2; The Witcher 3", audit:"2026-11"},
  ],
  "games:Gordon Freeman": [
    {tag:"tech", kind:"documented-feat", feat:"He wears the HEV Suit and wields the Zero Point Energy Field Manipulator (Gravity Gun).", source:"https://strategywiki.org/wiki/Half-Life_2/Weapons", continuity:"Half-Life 2", limitation:"Suit/gadget-based", audit:"2026-11"},
  ],
  "games:Guile": [
    {tag:"flight", kind:"pilot", feat:"In Street Fighter V's story A Shadow Falls he pilots an escape helicopter; in SF6's Carrier Byron Taylor stage he parks his jet fighter.", source:"https://streetfighter.fandom.com/wiki/Guile", continuity:"Street Fighter V (A Shadow Falls); Street Fighter 6", audit:"2026-11"},
  ],
  "games:Illidan Stormrage": [
    {tag:"magic", kind:"documented-feat", feat:"A night elf sorcerer whose class is listed as Sorcerer, wielding arcane and fel magic.", source:"https://wowpedia.fandom.com/wiki/Illidan_Stormrage", continuity:"Warcraft III; World of Warcraft", audit:"2026-11"},
    {tag:"flight", kind:"self-flight", feat:"In the Legion Azgoth cinematic he spreads his demonic wings and launches into the air.", source:"https://wowpedia.fandom.com/wiki/Illidan_Stormrage", continuity:"World of Warcraft: Legion", limitation:"Demonic form", audit:"2026-11"},
  ],
  "games:Jim Raynor": [
    {tag:"tech", kind:"documented-feat", feat:"He wears CMC powered combat armor, rides a vulture and commands the Hyperion battlecruiser.", source:"https://starcraft.fandom.com/wiki/Jim_Raynor", continuity:"StarCraft series", audit:"2026-11"},
  ],
  "games:Jin Kazama": [
    {tag:"flight", kind:"self-flight", feat:"As Devil Jin he spreads his wings and flies off (Tekken 3 ending, Tekken 4, Tekken Tag Tournament 2).", source:"https://tekken.fandom.com/wiki/Jin_Kazama", continuity:"Tekken 3; Tekken 4; Tekken Tag Tournament 2", limitation:"Only in Devil form", audit:"2026-11"},
  ],
  "games:Jinx": [
    {tag:"tech", kind:"documented-feat", feat:"Her kit is built on gadgets: Pow-Pow minigun, Fishbones rocket launcher, Flame Chompers and the Super Mega Death Rocket.", source:"https://wiki.leagueoflegends.com/en-us/Jinx", continuity:"League of Legends", audit:"2026-11"},
  ],
  "games:King Dedede": [
    {tag:"flight", kind:"self-flight", feat:"He inhales air and puffs up like a balloon to fly after enemies (Kirby's Adventure, Kirby Super Star).", source:"https://wikirby.com/wiki/King_Dedede", continuity:"Kirby's Adventure; Kirby Super Star", audit:"2026-11"},
    {tag:"giants", kind:"documented-feat", feat:"He becomes Giant King Dedede after absorbing a Sparkling Star.", source:"https://wikirby.com/wiki/King_Dedede", continuity:"Kirby's Blowout Blast", limitation:"Temporary boss form", audit:"2026-11"},
  ],
  "games:Kirby": [
    {tag:"flight", kind:"self-flight", feat:"Kirby flies by taking in air and puffing up like a balloon, flapping to hover.", source:"https://wikirby.com/wiki/Kirby", continuity:"Kirby series (from Kirby's Dream Land)", audit:"2026-11"},
    {tag:"fire", kind:"documented-feat", feat:"Swallowing a fiery foe like Hot Head gives him the Fire Copy Ability (Kirby's Adventure onward).", source:"https://wikirby.com/wiki/Kirby", continuity:"Kirby's Adventure (1993) onward", limitation:"Requires Fire Copy Ability", audit:"2026-11"},
    {tag:"ice", kind:"documented-feat", feat:"The Ice Copy Ability (from Pengy) lets him breathe freezing breath that turns enemies into ice cubes.", source:"https://wikirby.com/wiki/Ice", continuity:"Kirby's Adventure (1993) onward", limitation:"Requires Ice Copy Ability", audit:"2026-11"},
    {tag:"electric", kind:"documented-feat", feat:"The Spark Copy Ability (from Sparky) lets Kirby attack with electricity.", source:"https://wikirby.com/wiki/Spark", continuity:"Kirby's Adventure (1993) onward", limitation:"Requires Spark Copy Ability", audit:"2026-11"},
  ],
  "games:Knuckles": [
    {tag:"flight", kind:"glide", feat:"He traps air under his dreadlocks to glide (shown in Sonic the Hedgehog 2006); as Super Knuckles he can fly.", source:"https://sonic.fandom.com/wiki/Knuckles_the_Echidna", continuity:"Sonic series (glide since Sonic 3 & Knuckles)", limitation:"Glide only; true flight only as Super Knuckles", audit:"2026-11"},
  ],
  "games:Kratos": [
    {tag:"magic", kind:"documented-feat", feat:"He wields god-given powers such as summoning an Efreet, calling on the Souls of Hades and using Medusa's head to petrify.", source:"https://godofwar.fandom.com/wiki/Kratos", continuity:"God of War (Greek era)", limitation:"Divine gifts/items", audit:"2026-11"},
    {tag:"fire", kind:"documented-feat", feat:"In Ragnarök he imbues the Blades of Chaos with fire (Flame Whiplash) and inflicts Burn damage.", source:"https://game8.co/games/God-of-War-Ragnarok/archives/395136", continuity:"God of War Ragnarök", limitation:"Via the Blades of Chaos", audit:"2026-11"},
    {tag:"ice", kind:"documented-feat", feat:"The Leviathan Axe deals Frost damage and freezes enemies (River of Knives, Freezing Throw, Fog of Fimbulwinter).", source:"https://www.gamerguides.com/god-of-war-ragnarok/guide/gear/weapons/leviathan-axe", continuity:"God of War (2018) / Ragnarök", limitation:"Via the Leviathan Axe", audit:"2026-11"},
    {tag:"electric", kind:"documented-feat", feat:"Zeus grants him the power to hurl lightning bolts; Poseidon earlier gives him the power of lightning against the Hydra.", source:"https://godofwar.fandom.com/wiki/Kratos", continuity:"God of War (2005)", limitation:"Divine gifts", audit:"2026-11"},
    {tag:"flight", kind:"glide", feat:"He uses Icarus' wings to reach the Palace of the Fates (GoW II) and to climb Mount Olympus (GoW III).", source:"https://godofwar.fandom.com/wiki/Kratos", continuity:"God of War II; God of War III", limitation:"Requires Icarus Wings", audit:"2026-11"},
  ],
  "games:Link": [
    {tag:"magic", kind:"documented-feat", feat:"Link can cast spells such as Din's Fire when he has a Magic Meter (Ocarina of Time).", source:"https://zeldawiki.wiki/wiki/Link", continuity:"The Legend of Zelda: Ocarina of Time", limitation:"Requires the Great Fairy spells / Magic Meter", audit:"2026-11"},
    {tag:"teleport", kind:"documented-feat", feat:"Farore's Wind creates a warp point in a dungeon room that he can later warp back to from anywhere (6 Magic Power per warp point).", source:"https://zelda.fandom.com/wiki/Farore%27s_Wind", continuity:"The Legend of Zelda: Ocarina of Time", limitation:"Spell; only in dungeons with a map, costs magic", audit:"2026-11"},
    {tag:"flight", kind:"mount", feat:"In Skyward Sword Link and Zelda fly together on their Loftwings; Link also skydives from Skyloft.", source:"https://zeldawiki.wiki/wiki/Link", continuity:"The Legend of Zelda: Skyward Sword", limitation:"Rides a Loftwing; not unaided flight (paraglider in BotW is glide only)", audit:"2026-11"},
    {tag:"aquatic", kind:"documented-feat", feat:"The Zora Mask transforms Link into Zora Link, who swims quickly underwater and fights with fins.", source:"https://zeldawiki.wiki/wiki/Zora_Mask", continuity:"The Legend of Zelda: Majora's Mask", limitation:"Only while wearing the Zora Mask", audit:"2026-11"},
    {tag:"fire", kind:"documented-feat", feat:"Link shoots Fire Arrows that light torches, melt ice and set targets alight (Ocarina of Time, Majora's Mask, Wind Waker, Breath of the Wild).", source:"https://zeldawiki.wiki/wiki/Fire_Arrow", continuity:"Ocarina of Time; Majora's Mask; The Wind Waker; Breath of the Wild", limitation:"Item-based (Fire Arrows)", audit:"2026-11"},
    {tag:"ice", kind:"documented-feat", feat:"Ice Arrows freeze enemies (Ocarina of Time, Breath of the Wild) and freeze water into platforms (Majora's Mask).", source:"https://zelda.fandom.com/wiki/Ice_Arrow", continuity:"Ocarina of Time; Majora's Mask; The Wind Waker; Breath of the Wild", limitation:"Item-based (Ice Arrows)", audit:"2026-11"},
    {tag:"electric", kind:"documented-feat", feat:"As Zora Link he can raise an electric barrier shield.", source:"https://zeldawiki.wiki/wiki/Zora_Mask", continuity:"The Legend of Zelda: Majora's Mask", limitation:"Only while wearing the Zora Mask", audit:"2026-11"},
  ],
  "games:Liu Kang": [
    {tag:"fire", kind:"documented-feat", feat:"His Dragon Fire special sends a dragon-shaped flame across the screen; he becomes Fire God Liu Kang in MK11.", source:"https://mortalkombat.fandom.com/wiki/Liu_Kang", continuity:"Mortal Kombat (1992); Mortal Kombat 11", audit:"2026-11"},
  ],
  "games:Luigi": [
    {tag:"fire", kind:"documented-feat", feat:"Fire Flowers turn Mario or Luigi into his Fire form to shoot fireballs in Super Mario Bros.; Smash gives Luigi a green Fireball special.", source:"https://www.mariowiki.com/Fire_Flower", continuity:"Super Mario Bros. (1985); Super Smash Bros. series (green Fireball)", limitation:"Fire Flower power-up in Mario games; innate Smash special move", audit:"2026-11"},
    {tag:"tech", kind:"documented-feat", feat:"Luigi's main weapon in Luigi's Mansion is E. Gadd's Poltergust 3000 ghost-capturing vacuum, which can also absorb fire, ice and water elements.", source:"https://www.mariowiki.com/Poltergust_3000", continuity:"Luigi's Mansion (2001)", limitation:"Gadget-based (Poltergust)", audit:"2026-11"},
  ],
  "games:M. Bison": [
    {tag:"psychic", kind:"documented-feat", feat:"He wields Psycho Power and brainwashes recruits; in the SFII manga he uses it to mind-control Ken.", source:"https://streetfighter.fandom.com/wiki/M._Bison", continuity:"Street Fighter series", audit:"2026-11"},
    {tag:"teleport", kind:"documented-feat", feat:"From the Alpha series on he can teleport (Bison Warp) and hover.", source:"https://streetfighter.fandom.com/wiki/M._Bison", continuity:"Street Fighter Alpha series onward", audit:"2026-11"},
    {tag:"flight", kind:"hover", feat:"From the Alpha series he can hover in the air.", source:"https://streetfighter.fandom.com/wiki/M._Bison", continuity:"Street Fighter Alpha series", audit:"2026-11"},
  ],
  "games:Mario": [
    {tag:"fire", kind:"documented-feat", feat:"The Fire Flower turns Mario into Fire Mario, letting him throw fireballs; introduced in Super Mario Bros. (1985).", source:"https://www.mariowiki.com/Fire_Flower", continuity:"Super Mario Bros. (1985) onward", limitation:"Requires Fire Flower power-up", audit:"2026-11"},
    {tag:"flight", kind:"self-flight", feat:"The Super Leaf turns him into Raccoon Mario, who can briefly fly after filling the P-Meter by running (Super Mario Bros. 3). The Mario article also lists Cape Feather and Wing Cap as flight items.", source:"https://www.mariowiki.com/Super_Leaf", continuity:"Super Mario Bros. 3 (1988)", limitation:"Requires Super Leaf (or Cape Feather / Wing Cap) power-up; flight is brief", audit:"2026-11"},
    {tag:"ice", kind:"documented-feat", feat:"The Ice Flower lets Mario shoot iceballs that freeze enemies; first in-game use in Mario & Luigi: Partners in Time.", source:"https://www.mariowiki.com/Ice_Flower", continuity:"Mario & Luigi: Partners in Time (2005) and later Mario games", limitation:"Requires Ice Flower power-up", audit:"2026-11"},
    {tag:"giants", kind:"documented-feat", feat:"The Mega Mushroom drastically enlarges him into Mega Mario, who smashes objects and large enemies; debuted in Mario Party 4.", source:"https://www.mariowiki.com/Mega_Mushroom", continuity:"Mario Party 4 (2002); later Mario platformers", limitation:"Requires Mega Mushroom power-up; temporary", audit:"2026-11"},
  ],
  "games:Master Chief": [
    {tag:"flight", kind:"pilot", feat:"In Halo 4's Midnight, Master Chief and Cortana chase the Didact in an F-41 Broadsword fighter he pilots.", source:"https://www.halopedia.org/H4:Midnight", continuity:"Halo 4 (Midnight)", audit:"2026-11"},
  ],
  "games:Mega Man": [
    {tag:"fire", kind:"documented-feat", feat:"He copies Fire Man's Fire Storm, a three-fireball blast.", source:"https://strategywiki.org/wiki/Mega_Man/Weapons", continuity:"Mega Man (1987)", limitation:"Copied weapon after defeating Fire Man", audit:"2026-11"},
    {tag:"ice", kind:"documented-feat", feat:"He copies Ice Man's Ice Slasher, which freezes enemies in their tracks.", source:"https://strategywiki.org/wiki/Mega_Man/Weapons", continuity:"Mega Man (1987)", limitation:"Copied weapon after defeating Ice Man", audit:"2026-11"},
    {tag:"electric", kind:"documented-feat", feat:"He copies Elec Man's Thunder Beam, firing three arcs of electricity.", source:"https://strategywiki.org/wiki/Mega_Man/Weapons", continuity:"Mega Man (1987)", limitation:"Copied weapon after defeating Elec Man", audit:"2026-11"},
  ],
  "games:Meta Knight": [
    {tag:"flight", kind:"self-flight", feat:"His cape becomes two large bat wings; he first reveals them in Kirby Super Star and flies in later games (e.g. Kirby & The Amazing Mirror).", source:"https://wikirby.com/wiki/Meta_Knight", continuity:"Kirby Super Star onward", audit:"2026-11"},
    {tag:"teleport", kind:"documented-feat", feat:"Dimensional Strike/Cape: he uses his cape to vanish and reappear elsewhere to strike.", source:"https://wikirby.com/wiki/Meta_Knight", continuity:"Super Smash Bros. Brawl onward; Kirby Battle Royale", limitation:"Cape-based move", audit:"2026-11"},
  ],
  "games:Ness": [
    {tag:"teleport", kind:"documented-feat", feat:"He learns Teleport α from a monkey in Dusty Dunes Desert and Teleport β in Magicant.", source:"https://wikibound.info/wiki/Ness", continuity:"EarthBound", audit:"2026-11"},
    {tag:"healing", kind:"documented-feat", feat:"Lifeup and Healing appear in his EarthBound level-up PSI list.", source:"https://wikibound.info/wiki/Ness", continuity:"EarthBound", audit:"2026-11"},
    {tag:"fire", kind:"documented-feat", feat:"PK Fire is one of his Smash specials, a projectile that bursts into a flame pillar.", source:"https://www.ssbwiki.com/Ness_(SSBU)", continuity:"Super Smash Bros. series (not learnable in EarthBound)", audit:"2026-11"},
    {tag:"electric", kind:"documented-feat", feat:"PK Thunder sends a steerable ball of electricity that he can also launch himself with.", source:"https://www.ssbwiki.com/Ness_(SSBU)", continuity:"Super Smash Bros. series (not learnable in EarthBound)", audit:"2026-11"},
  ],
  "games:Princess Peach": [
    {tag:"flight", kind:"hover", feat:"She can float in mid-air using her skirt, first in Super Mario Bros. 2; the float returns in Super Smash Bros.", source:"https://www.mariowiki.com/Princess_Peach", continuity:"Super Mario Bros. 2; Super Smash Bros. series", audit:"2026-11"},
    {tag:"healing", kind:"documented-feat", feat:"In Super Mario RPG she uses healing abilities such as Therapy and Group Hug.", source:"https://www.mariowiki.com/Princess_Peach", continuity:"Super Mario RPG", audit:"2026-11"},
  ],
  "games:Raiden": [
    {tag:"stealth", kind:"stealth gameplay", feat:"As the main playable character of Metal Gear Solid 2 ('Tactical Espionage Action'), he sneaks through the Big Shell. He avoids detection by hanging from walkways to slip past guards, distracting them with thrown objects and shooting out their radios.", source:"https://en.wikipedia.org/wiki/Metal_Gear_Solid_2:_Sons_of_Liberty", continuity:"Metal Gear Solid 2: Sons of Liberty (2001)", audit:"2026-11"},
  ],
  "games:Raiden (MK)": [
    {tag:"teleport", kind:"documented-feat", feat:"Raiden vanishes and reappears behind his opponent, turning his body ethereal to teleport.", source:"https://mortalkombat.fandom.com/wiki/Raiden", continuity:"Mortal Kombat series (incl. MK 2011)", audit:"2026-11"},
    {tag:"flight", kind:"self-flight", feat:"His Torpedo / Flying Thunder God move has him fly at the opponent; he takes flight in Deadly Alliance.", source:"https://mortalkombat.fandom.com/wiki/Raiden", continuity:"Mortal Kombat series; MK: Deadly Alliance", audit:"2026-11"},
  ],
  "games:Ratchet": [
    {tag:"tech", kind:"documented-feat", feat:"An inventor-mechanic who uses the OmniWrench, Swingshot, Hoverboots and Gadgetron weapons.", source:"https://ratchetandclank.fandom.com/wiki/Ratchet", continuity:"Ratchet & Clank series", limitation:"Gadgets", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"He built his own starship and usually flies the Aphelion.", source:"https://ratchetandclank.fandom.com/wiki/Ratchet", continuity:"Ratchet & Clank series", audit:"2026-11"},
  ],
  "games:Rayman": [
    {tag:"flight", kind:"glide", feat:"His hair works as a helicopter to glide short distances and ride air currents; a Super Helicopter upgrade lets him fly for a whole level.", source:"https://raymanpc.com/wiki/en/Rayman", continuity:"Rayman series", limitation:"Glide normally; full flight only with Super Helicopter upgrade", audit:"2026-11"},
  ],
  "games:Reinhardt": [
    {tag:"tech", kind:"documented-feat", feat:"He fights in powered Crusader armor with a Rocket Hammer.", source:"https://overwatch.fandom.com/wiki/Reinhardt", continuity:"Overwatch", audit:"2026-11"},
    {tag:"fire", kind:"documented-feat", feat:"Fire Strike: a swing of his Rocket Hammer slings a flaming projectile.", source:"https://overwatch.fandom.com/wiki/Reinhardt", continuity:"Overwatch", audit:"2026-11"},
  ],
  "games:Ryu": [
    {tag:"fire", kind:"documented-feat", feat:"He can perform the fiery Shakunetsu Hadoken by using Street Fighter-style inputs.", source:"https://streetfighter.fandom.com/wiki/Ryu", continuity:"Super Smash Bros. for 3DS / Wii U; Street Fighter series", audit:"2026-11"},
  ],
  "games:Samus Aran": [
    {tag:"ice", kind:"documented-feat", feat:"Her Ice Beam freezes enemies solid so they can be shattered or used as platforms (Metroid, Super Metroid, Metroid Prime, Samus Returns, etc.).", source:"https://metroid.fandom.com/wiki/Ice_Beam", continuity:"Metroid (1986); Super Metroid; Metroid Prime; Metroid: Samus Returns", limitation:"Power Suit beam upgrade", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"She travels by her Gunship and is shown flying it, e.g. rescuing the Federation Force with her Gunship.", source:"https://metroid.fandom.com/wiki/Samus_Aran", continuity:"Metroid series; Metroid Prime: Federation Force", audit:"2026-11"},
  ],
  "games:Sarah Kerrigan": [
    {tag:"psychic", kind:"documented-feat", feat:"A psychic terran and former ghost with telepathy who later develops psionic storm.", source:"https://starcraft.fandom.com/wiki/Sarah_Kerrigan", continuity:"StarCraft; Brood War", audit:"2026-11"},
    {tag:"stealth", kind:"documented-feat", feat:"After her zerg transformation she can cloak, even without a ghost suit.", source:"https://starcraft.fandom.com/wiki/Sarah_Kerrigan", continuity:"StarCraft (post-infestation)", audit:"2026-11"},
    {tag:"healing", kind:"documented-feat", feat:"Her regeneration is so fast that a wing severed by Zeratul regrew in seconds.", source:"https://starcraft.fandom.com/wiki/Sarah_Kerrigan", continuity:"StarCraft series", audit:"2026-11"},
  ],
  "games:Scorpion": [
    {tag:"fire", kind:"documented-feat", feat:"His Fire Breath (Flaming Skull) Fatality has him remove his mask to reveal a skull and burn his opponent (MKII, MK vs. DC).", source:"https://en.wikipedia.org/wiki/Scorpion_(Mortal_Kombat)", continuity:"Mortal Kombat II; Mortal Kombat vs. DC Universe", audit:"2026-11"},
    {tag:"teleport", kind:"documented-feat", feat:"His Teleport Punch, a staple special move, has him vanish offscreen and reappear behind the opponent.", source:"https://en.wikipedia.org/wiki/Scorpion_(Mortal_Kombat)", continuity:"Mortal Kombat series (all but Deadly Alliance)", audit:"2026-11"},
  ],
  "games:Sephiroth": [
    {tag:"magic", kind:"documented-feat", feat:"A potent magic user who casts Shadow Flare and Supernova and summons Meteor with the Black Materia.", source:"https://finalfantasy.fandom.com/wiki/Sephiroth", continuity:"Final Fantasy VII; FFVII Remake", audit:"2026-11"},
    {tag:"teleport", kind:"documented-feat", feat:"In FFVII Rebirth playable Sephiroth can instantly warp to enemy targets.", source:"https://finalfantasy.fandom.com/wiki/Sephiroth", continuity:"Final Fantasy VII Rebirth", audit:"2026-11"},
    {tag:"flight", kind:"self-flight", feat:"Final Fantasy Wiki says he can fly with or without his single black wing; in the original FFVII he (as Sephiroth-Jenova) flies off in Dangerous Voyage.", source:"https://finalfantasy.fandom.com/wiki/Sephiroth", continuity:"Final Fantasy VII", audit:"2026-11"},
  ],
  "games:Shadow the Hedgehog": [
    {tag:"teleport", kind:"documented-feat", feat:"Chaos Control lets him warp himself and those close by across space instantaneously.", source:"https://sonic.fandom.com/wiki/Shadow_the_Hedgehog", continuity:"Sonic Adventure 2 onward", limitation:"Uses a Chaos Emerald", audit:"2026-11"},
  ],
  "games:Sly Cooper": [
    {tag:"stealth", kind:"documented-feat", feat:"His Thievius Raccoonus techniques include invisibility, and he infiltrates with disguises.", source:"https://slycooper.fandom.com/wiki/Sly_Cooper", continuity:"Sly Cooper series", audit:"2026-11"},
  ],
  "games:Sonic the Hedgehog": [
    {tag:"flight", kind:"self-flight", feat:"Harnessing the seven Chaos Emeralds he becomes Super Sonic, who can fly and is nearly invulnerable.", source:"https://sonic.fandom.com/wiki/Super_Sonic", continuity:"Sonic series (Super form)", limitation:"Only as Super Sonic (seven Chaos Emeralds; ring-limited)", audit:"2026-11"},
  ],
  "games:Sora": [
    {tag:"magic", kind:"documented-feat", feat:"Sora is skilled in basic spells such as Fire, Blizzard, Thunder and Cure.", source:"https://kingdomhearts.fandom.com/wiki/Sora", continuity:"Kingdom Hearts series", audit:"2026-11"},
    {tag:"fire", kind:"documented-feat", feat:"He casts the Fire spell.", source:"https://kingdomhearts.fandom.com/wiki/Sora", continuity:"Kingdom Hearts series", audit:"2026-11"},
    {tag:"ice", kind:"documented-feat", feat:"He casts the Blizzard spell.", source:"https://kingdomhearts.fandom.com/wiki/Sora", continuity:"Kingdom Hearts series", audit:"2026-11"},
    {tag:"electric", kind:"documented-feat", feat:"He casts the Thunder spell.", source:"https://kingdomhearts.fandom.com/wiki/Sora", continuity:"Kingdom Hearts series", audit:"2026-11"},
    {tag:"healing", kind:"documented-feat", feat:"Cure heals himself and his allies.", source:"https://kingdomhearts.fandom.com/wiki/Sora", continuity:"Kingdom Hearts series", audit:"2026-11"},
    {tag:"flight", kind:"glide", feat:"Gliding is listed among his superhuman abilities.", source:"https://kingdomhearts.fandom.com/wiki/Sora", continuity:"Kingdom Hearts series", audit:"2026-11"},
  ],
  "games:Spyro": [
    {tag:"flight", kind:"glide", feat:"In most games he glides with his wings and flies freely with power-ups or in flight levels; in Dawn of the Dragon he can fly infinitely.", source:"https://en.wikipedia.org/wiki/Spyro_(character)", continuity:"Spyro series; The Legend of Spyro: Dawn of the Dragon", limitation:"Original series: glide only, free flight needs power-ups", audit:"2026-11"},
    {tag:"ice", kind:"documented-feat", feat:"He has ice breath (rune in Enter the Dragonfly, bought in A Hero's Tail) and is an ice wielder in The Legend of Spyro.", source:"https://en.wikipedia.org/wiki/Spyro_(character)", continuity:"Spyro: Enter the Dragonfly; Spyro: A Hero's Tail; The Legend of Spyro trilogy", audit:"2026-11"},
    {tag:"electric", kind:"documented-feat", feat:"He has lightning/electricity breath in Enter the Dragonfly and A Hero's Tail, and electricity is one of his Legend of Spyro elements.", source:"https://en.wikipedia.org/wiki/Spyro_(character)", continuity:"Spyro: Enter the Dragonfly; Spyro: A Hero's Tail; The Legend of Spyro trilogy", audit:"2026-11"},
  ],
  "games:Steve": [
    {tag:"flight", kind:"glide", feat:"Elytra let the player glide as Survival-mode flight, boosted by firework rockets; Smash Steve's up special is Elytra.", source:"https://minecraft.fandom.com/wiki/Elytra", continuity:"Minecraft; Super Smash Bros. Ultimate", limitation:"Requires Elytra item (rocket boosts for powered flight)", audit:"2026-11"},
  ],
  "games:Tails": [
    {tag:"flight", kind:"self-flight", feat:"By rapidly spinning his two tails he can fly or hover like a helicopter.", source:"https://sonic.fandom.com/wiki/Miles_%22Tails%22_Prower", continuity:"Sonic series (playable flight from Sonic 3)", audit:"2026-11"},
    {tag:"tech", kind:"documented-feat", feat:"A genius-level inventor with electrical-engineering knowledge who pilots the Tornado biplane.", source:"https://sonic.fandom.com/wiki/Miles_%22Tails%22_Prower", continuity:"Sonic series", limitation:"Gadgets/vehicles", audit:"2026-11"},
  ],
  "games:Thrall": [
    {tag:"magic", kind:"documented-feat", feat:"A Far Seer shaman who calls on the elements, e.g. the Spirit of Air.", source:"https://wowpedia.fandom.com/wiki/Thrall", continuity:"Warcraft III; World of Warcraft", audit:"2026-11"},
    {tag:"electric", kind:"documented-feat", feat:"He casts Chain Lightning at Archimonde in the Battle of Mount Hyjal.", source:"https://wowpedia.fandom.com/wiki/Thrall", continuity:"Warcraft III: Reign of Chaos", audit:"2026-11"},
    {tag:"healing", kind:"documented-feat", feat:"In Heroes of the Storm his Frostwolf Resilience trait instantly heals him, and Ancestral Wrath drains health to heal him.", source:"https://heroesofthestorm.fandom.com/wiki/Thrall", continuity:"Heroes of the Storm", audit:"2026-11"},
  ],
  "games:Toad": [
    {tag:"fire", kind:"documented-feat", feat:"With a Fire Flower he becomes Fire Toad in Super Mario 3D World.", source:"https://www.mariowiki.com/Toad", continuity:"Super Mario 3D World", limitation:"Requires Fire Flower power-up", audit:"2026-11"},
  ],
  "games:Tracer": [
    {tag:"teleport", kind:"documented-feat", feat:"Blink teleports her a short distance in the direction she is moving.", source:"https://overwatch.fandom.com/wiki/Tracer", continuity:"Overwatch", audit:"2026-11"},
    {tag:"tech", kind:"documented-feat", feat:"She depends on Winston's chronal accelerator to stay anchored in time.", source:"https://overwatch.fandom.com/wiki/Tracer", continuity:"Overwatch", audit:"2026-11"},
    {tag:"healing", kind:"documented-feat", feat:"Recall sends her back in time to her previous location and health.", source:"https://overwatch.fandom.com/wiki/Tracer", continuity:"Overwatch", limitation:"Recall rewinds her position and health a few seconds; counted as self-healing (owner ruling 2026-11-09).", audit:"2026-11"},
  ],
  "games:Winston": [
    {tag:"tech", kind:"documented-feat", feat:"A genetically engineered scientist gorilla with a jump pack, Tesla Cannon and barrier projector.", source:"https://overwatch.fandom.com/wiki/Winston", continuity:"Overwatch", audit:"2026-11"},
    {tag:"electric", kind:"documented-feat", feat:"His Tesla Cannon blasts electricity in a cone.", source:"https://overwatch.fandom.com/wiki/Winston", continuity:"Overwatch", limitation:"Weapon-based", audit:"2026-11"},
  ],
  "games:Yennefer": [
    {tag:"teleport", kind:"documented-feat", feat:"In The Witcher 3 she opens portals (to her room at Kaer Trolde, after the djinn hunt) and teleports to Kaer Morhen.", source:"https://witcher.fandom.com/wiki/Yennefer_of_Vengerberg", continuity:"The Witcher 3: Wild Hunt", audit:"2026-11"},
  ],
  "games:Yoshi": [
    {tag:"flight", kind:"self-flight", feat:"Holding a Blue Shell (or as Winged Yoshi) he sprouts wings and flies for a limited time in Super Mario World. (The Flutter Jump alone is just a long jump.)", source:"https://www.mariowiki.com/Yoshi", continuity:"Super Mario World (1990)", limitation:"Requires a Blue Koopa Shell in mouth / Winged Yoshi; time-limited", audit:"2026-11"},
    {tag:"fire", kind:"documented-feat", feat:"After swallowing a Red Shell he spits three large fireballs in Super Mario World.", source:"https://www.mariowiki.com/Yoshi", continuity:"Super Mario World (1990)", limitation:"Requires a Red Koopa Shell", audit:"2026-11"},
  ],
  "games:Zelda": [
    {tag:"teleport", kind:"documented-feat", feat:"Her up special Farore's Wind 'teleports herself in any direction' (Melee, Brawl, 4, Ultimate).", source:"https://www.ssbwiki.com/Farore%27s_Wind", continuity:"Super Smash Bros. Melee / Brawl / for 3DS & Wii U / Ultimate", audit:"2026-11"},
    {tag:"psychic", kind:"documented-feat", feat:"Prophetic dreams alone would not count, but in A Link to the Past Zelda communicates with Link by telepathy.", source:"https://zeldawiki.wiki/wiki/Zelda", continuity:"The Legend of Zelda: A Link to the Past", audit:"2026-11"},
  ],
  // pokemon
  "pokemon:Abra": [
    {tag:"electric", kind:"gen1-tm-move", feat:"Abra can learn Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/abra/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Aerodactyl": [
    {tag:"fire", kind:"gen1-tm-move", feat:"Aerodactyl can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/aerodactyl/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Alakazam": [
    {tag:"teleport", kind:"gen1-level-up-move", feat:"Alakazam knows Teleport from level 1 in Red/Blue and Yellow (also TM30-compatible).", source:"https://pokemondb.net/pokedex/alakazam/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", audit:"2026-11"},
    {tag:"healing", kind:"gen1-level-up-move", feat:"Alakazam learns Recover by level-up at Lv. 31 in Red/Blue/Yellow.", source:"https://pokemondb.net/pokedex/alakazam/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Alakazam can learn Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/alakazam/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Arcanine": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Arcanine can learn Teleport (TM30) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/arcanine/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Blastoise": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Blastoise can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/blastoise/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Butterfree": [
    {tag:"psychic", kind:"gen1-level-up-move", feat:"Butterfree learns Confusion (Lv. 12 RB / Lv. 10 Y) and Psybeam (Lv. 32 RB / Lv. 34 Y) by level-up in Gen I.", source:"https://pokemondb.net/pokedex/butterfree/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", audit:"2026-11"},
    {tag:"teleport", kind:"gen1-tm-move", feat:"Butterfree can learn Teleport (TM30) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/butterfree/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Chansey": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Chansey can learn Teleport (TM30) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/chansey/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"psychic", kind:"gen1-tm-move", feat:"Chansey can learn Psychic (TM29), Psywave (TM46) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/chansey/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Chansey can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/chansey/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Chansey can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/chansey/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Chansey can learn Thunderbolt (TM24), Thunder (TM25), Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/chansey/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Clefable": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Clefable is compatible with TM30 Teleport in Pokémon Red/Blue and Yellow (not learned by level-up).", source:"https://pokemondb.net/pokedex/clefable/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Requires TM30 Teleport (TM-only)", audit:"2026-11"},
    {tag:"psychic", kind:"gen1-tm-move", feat:"Clefable can learn Psychic (TM29), Psywave (TM46) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/clefable/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Clefable can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/clefable/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Clefable can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/clefable/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Clefable can learn Thunderbolt (TM24), Thunder (TM25), Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/clefable/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Clefairy": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Clefairy is compatible with TM30 Teleport in Pokémon Red/Blue and Yellow (not learned by level-up).", source:"https://pokemondb.net/pokedex/clefairy/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Requires TM30 Teleport (TM-only)", audit:"2026-11"},
    {tag:"psychic", kind:"gen1-tm-move", feat:"Clefairy can learn Psychic (TM29), Psywave (TM46) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/clefairy/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Clefairy can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/clefairy/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Clefairy can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/clefairy/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Clefairy can learn Thunderbolt (TM24), Thunder (TM25), Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/clefairy/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Cloyster": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Cloyster can learn Teleport (TM30) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/cloyster/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Cubone": [
    {tag:"fire", kind:"gen1-tm-move", feat:"Cubone can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/cubone/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Cubone can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/cubone/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Dodrio": [
    {tag:"flight", kind:"gen1-tm-move", feat:"Dodrio can learn Fly (HM02) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/dodrio/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Doduo": [
    {tag:"flight", kind:"gen1-tm-move", feat:"Doduo can learn Fly (HM02) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/doduo/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Dragonair": [
    {tag:"electric", kind:"gen1-level-up-move", feat:"Dragonair learns the Electric-type move Thunder Wave by level-up (Lv. 1/10) in Red/Blue/Yellow.", source:"https://pokemondb.net/pokedex/dragonair/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Thunder Wave is an electric status move (paralysis jolt), not an electric attack.", audit:"2026-11"},
    {tag:"aquatic", kind:"pokedex-entry", feat:"FireRed and Diamond/Pearl/Platinum Pokédex entries say it is said to live in seas and lakes; Sword says it lives in pristine oceans and lakes.", source:"https://pokemondb.net/pokedex/dragonair", continuity:"Pokédex: FireRed; Diamond/Pearl/Platinum; Sword", audit:"2026-11"},
    {tag:"flight", kind:"self-flight", feat:"FireRed Pokédex: though wingless, it has been seen flying occasionally; Sword says it controls the weather to fly into the sky.", source:"https://pokemondb.net/pokedex/dragonair", continuity:"Pokédex: FireRed; Sword", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Dragonair can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/dragonair/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Dragonair can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/dragonair/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Dragonite": [
    {tag:"electric", kind:"gen1-level-up-move", feat:"Dragonite learns the Electric-type move Thunder Wave by level-up (Lv. 1/10) in Red/Blue/Yellow.", source:"https://pokemondb.net/pokedex/dragonite/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Thunder Wave is an electric status move (paralysis jolt), not an electric attack.", audit:"2026-11"},
    {tag:"aquatic", kind:"pokedex-entry", feat:"Red/Blue Pokédex calls it an extremely rarely seen marine Pokémon; Gold says it flies over the seas rescuing drowning people.", source:"https://pokemondb.net/pokedex/dragonite", continuity:"Pokédex: Red/Blue; Gold", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Dragonite can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/dragonite/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Dragonite can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/dragonite/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Dratini": [
    {tag:"electric", kind:"gen1-level-up-move", feat:"Dratini learns the Electric-type move Thunder Wave by level-up (Lv. 10) in Red/Blue/Yellow.", source:"https://pokemondb.net/pokedex/dratini/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Thunder Wave is an electric status move (paralysis jolt), not an electric attack.", audit:"2026-11"},
    {tag:"aquatic", kind:"pokedex-entry", feat:"Red/Blue Pokédex: long thought mythical until a small colony was found living underwater.", source:"https://pokemondb.net/pokedex/dratini", continuity:"Pokédex: Pokémon Red/Blue", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Dratini can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/dratini/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Dratini can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/dratini/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Drowzee": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Drowzee is compatible with TM30 Teleport in Pokémon Red/Blue and Yellow (not learned by level-up).", source:"https://pokemondb.net/pokedex/drowzee/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Requires TM30 Teleport (TM-only)", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Drowzee can learn Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/drowzee/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Ekans": [
    {tag:"stealth", kind:"pokedex-entry", feat:"Red/Blue Pokédex: it moves silently and stealthily; Diamond/Pearl says it sneaks through grass without a sound to strike prey from behind.", source:"https://pokemondb.net/pokedex/ekans", continuity:"Pokédex: Red/Blue; Diamond/Pearl/Platinum", audit:"2026-11"},
  ],
  "pokemon:Electabuzz": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Electabuzz can learn Teleport (TM30) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/electabuzz/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"psychic", kind:"gen1-tm-move", feat:"Electabuzz can learn Psychic (TM29), Psywave (TM46) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/electabuzz/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Electrode": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Electrode can learn Teleport (TM30) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/electrode/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Exeggcute": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Exeggcute is compatible with TM30 Teleport in Pokémon Red/Blue and Yellow (not learned by level-up).", source:"https://pokemondb.net/pokedex/exeggcute/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Requires TM30 Teleport (TM-only)", audit:"2026-11"},
  ],
  "pokemon:Exeggutor": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Exeggutor is compatible with TM30 Teleport in Pokémon Red/Blue and Yellow (not learned by level-up).", source:"https://pokemondb.net/pokedex/exeggutor/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Requires TM30 Teleport (TM-only)", audit:"2026-11"},
  ],
  "pokemon:Gastly": [
    {tag:"stealth", kind:"pokedex-entry", feat:"Red/Blue Pokédex: almost invisible, it cloaks a target and puts it to sleep without notice; Gold says its gas body can sneak in anywhere.", source:"https://pokemondb.net/pokedex/gastly", continuity:"Pokédex: Red/Blue; Gold", audit:"2026-11"},
    {tag:"psychic", kind:"gen1-level-up-move", feat:"Gastly can learn Psychic (TM29), Psywave (TM46), Hypnosis (level-up, Lv. 27) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/gastly/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Gastly can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/gastly/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Gengar": [
    {tag:"stealth", kind:"pokedex-entry", feat:"Silver Pokédex: it slips into its prey's shadow and silently waits; Diamond says it hides in shadows; Ruby/Sapphire says it runs past you pretending to be your shadow.", source:"https://pokemondb.net/pokedex/gengar", continuity:"Pokédex: Silver; Diamond; Ruby/Sapphire", audit:"2026-11"},
    {tag:"psychic", kind:"gen1-level-up-move", feat:"Gengar can learn Psychic (TM29), Psywave (TM46), Hypnosis (level-up, Lv. 29) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/gengar/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Gengar can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/gengar/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Geodude": [
    {tag:"fire", kind:"gen1-tm-move", feat:"Geodude can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/geodude/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Goldeen": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Goldeen can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/goldeen/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Golduck": [
    {tag:"psychic", kind:"gen1-level-up-move", feat:"Golduck learns Confusion by level-up at Lv. 39 in Gen I; its Silver Pokédex entry says it may use telekinetic powers when its forehead glows.", source:"https://pokemondb.net/pokedex/golduck/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I); Pokédex: Silver/Emerald", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Golduck can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/golduck/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Golem": [
    {tag:"fire", kind:"gen1-tm-move", feat:"Golem can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/golem/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Graveler": [
    {tag:"fire", kind:"gen1-tm-move", feat:"Graveler can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/graveler/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Grimer": [
    {tag:"fire", kind:"gen1-tm-move", feat:"Grimer can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/grimer/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Grimer can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/grimer/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Gyarados": [
    {tag:"giants", kind:"size", feat:"Pokédex height 6.5 m (21 ft 4 in); the Red/Blue entry describes it as huge and able to destroy entire cities in a rage.", source:"https://pokemondb.net/pokedex/gyarados", continuity:"Pokédex: Red/Blue", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Gyarados can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/gyarados/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Gyarados can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/gyarados/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Gyarados can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/gyarados/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Haunter": [
    {tag:"stealth", kind:"pokedex-entry", feat:"Gold Pokédex: it lurks in total darkness, silently stalking its next victim; Red/Blue says it can slip through block walls.", source:"https://pokemondb.net/pokedex/haunter", continuity:"Pokédex: Gold; Red/Blue", audit:"2026-11"},
    {tag:"psychic", kind:"gen1-level-up-move", feat:"Haunter can learn Psychic (TM29), Psywave (TM46), Hypnosis (level-up, Lv. 29) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/haunter/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Haunter can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/haunter/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Hitmonchan": [
    {tag:"fire", kind:"gen1-level-up-move", feat:"Hitmonchan can learn Fire Punch (level-up, Lv. 33) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/hitmonchan/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-level-up-move", feat:"Hitmonchan can learn Ice Punch (level-up, Lv. 38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/hitmonchan/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-level-up-move", feat:"Hitmonchan can learn Thunder Punch (level-up, Lv. 43) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/hitmonchan/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Horsea": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Horsea can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/horsea/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Hypno": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Hypno is compatible with TM30 Teleport in Pokémon Red/Blue and Yellow (not learned by level-up).", source:"https://pokemondb.net/pokedex/hypno/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Requires TM30 Teleport (TM-only)", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Hypno can learn Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/hypno/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Jigglypuff": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Jigglypuff can learn Teleport (TM30) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/jigglypuff/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"psychic", kind:"gen1-tm-move", feat:"Jigglypuff can learn Psychic (TM29), Psywave (TM46) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/jigglypuff/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Jigglypuff can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/jigglypuff/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Jigglypuff can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/jigglypuff/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Jigglypuff can learn Thunderbolt (TM24), Thunder (TM25), Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/jigglypuff/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Jynx": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Jynx is compatible with TM30 Teleport in Pokémon Red/Blue and Yellow (not learned by level-up).", source:"https://pokemondb.net/pokedex/jynx/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Requires TM30 Teleport (TM-only)", audit:"2026-11"},
  ],
  "pokemon:Kabuto": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Kabuto can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/kabuto/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Kabutops": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Kabutops can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/kabutops/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Kadabra": [
    {tag:"teleport", kind:"gen1-level-up-move", feat:"Kadabra knows Teleport from level 1 in Red/Blue and Yellow (also TM30-compatible).", source:"https://pokemondb.net/pokedex/kadabra/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", audit:"2026-11"},
    {tag:"healing", kind:"gen1-level-up-move", feat:"Kadabra learns Recover by level-up at Lv. 31 in Red/Blue/Yellow.", source:"https://pokemondb.net/pokedex/kadabra/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Kadabra can learn Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/kadabra/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Kangaskhan": [
    {tag:"aquatic", kind:"gen1-tm-move", feat:"Kangaskhan can learn Surf (HM03) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/kangaskhan/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Kangaskhan can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/kangaskhan/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Kangaskhan can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/kangaskhan/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Kangaskhan can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/kangaskhan/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Kingler": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Kingler can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/kingler/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Koffing": [
    {tag:"flight", kind:"hover", feat:"Silver Pokédex: its lighter-than-air poison gases keep it slightly airborne; Diamond/Pearl says they keep it aloft; Levitate ability.", source:"https://pokemondb.net/pokedex/koffing", continuity:"Pokédex: Silver; Diamond/Pearl", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Koffing can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/koffing/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Koffing can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/koffing/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Krabby": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Krabby can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/krabby/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Lapras": [
    {tag:"psychic", kind:"pokedex-entry", feat:"Yellow Pokédex: a gentle soul that can read the minds of people.", source:"https://pokemondb.net/pokedex/lapras", continuity:"Pokédex: Yellow", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Lapras can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/lapras/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Lickitung": [
    {tag:"aquatic", kind:"gen1-tm-move", feat:"Lickitung can learn Surf (HM03) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/lickitung/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Lickitung can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/lickitung/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Lickitung can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/lickitung/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Lickitung can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/lickitung/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Machamp": [
    {tag:"fire", kind:"gen1-tm-move", feat:"Machamp can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/machamp/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Machoke": [
    {tag:"fire", kind:"gen1-tm-move", feat:"Machoke can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/machoke/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Machop": [
    {tag:"fire", kind:"gen1-tm-move", feat:"Machop can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/machop/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Magmar": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Magmar can learn Teleport (TM30) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/magmar/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"psychic", kind:"gen1-tm-move", feat:"Magmar can learn Psychic (TM29), Psywave (TM46) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/magmar/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Magnemite": [
    {tag:"flight", kind:"hover", feat:"Red/Blue Pokédex: it uses anti-gravity to stay suspended; Sapphire says it floats by emitting electromagnetic waves and loses flight when drained.", source:"https://pokemondb.net/pokedex/magnemite", continuity:"Pokédex: Red/Blue; Sapphire", audit:"2026-11"},
    {tag:"teleport", kind:"gen1-tm-move", feat:"Magnemite can learn Teleport (TM30) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/magnemite/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Magneton": [
    {tag:"flight", kind:"hover (linked Magnemite)", feat:"Magneton is formed when several Magnemite link together (Red/Blue Pokédex), and Magnemite float through the air using anti-gravity; Magneton keeps that hovering body.", source:"https://pokemondb.net/pokedex/magneton", continuity:"Pokémon Red/Blue (Generation I) Pokédex", limitation:"Hover inherited from its linked Magnemite; it cannot learn Fly. Counted by owner ruling 2026-11-09.", audit:"2026-11"},
    {tag:"teleport", kind:"gen1-tm-move", feat:"Magneton can learn Teleport (TM30) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/magneton/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Mankey": [
    {tag:"electric", kind:"gen1-tm-move", feat:"Mankey can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/mankey/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Marowak": [
    {tag:"fire", kind:"gen1-tm-move", feat:"Marowak can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/marowak/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Marowak can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/marowak/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Meowth": [
    {tag:"electric", kind:"gen1-tm-move", feat:"Meowth can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/meowth/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Mew": [
    {tag:"stealth", kind:"pokedex-entry", feat:"Ruby/Sapphire (also Emerald, ORAS) Pokédex: Mew can make itself invisible at will and avoid notice even when approaching people.", source:"https://pokemondb.net/pokedex/mew", continuity:"Pokédex: Ruby/Sapphire/Emerald", audit:"2026-11"},
    {tag:"aquatic", kind:"gen1-tm-move", feat:"Mew can learn Surf (HM03) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/mew/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"healing", kind:"gen1-tm-move", feat:"Mew can learn Softboiled (TM41) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/mew/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Mew can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/mew/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Mew can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/mew/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Mew can learn Thunderbolt (TM24), Thunder (TM25), Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/mew/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Mewtwo": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Mewtwo is compatible with TM30 Teleport in Pokémon Red/Blue and Yellow (not learned by level-up).", source:"https://pokemondb.net/pokedex/mewtwo/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Requires TM30 Teleport (TM-only)", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Mewtwo can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/mewtwo/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Mewtwo can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/mewtwo/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Mewtwo can learn Thunderbolt (TM24), Thunder (TM25), Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/mewtwo/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Mr. Mime": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Mr. Mime is compatible with TM30 Teleport in Pokémon Red/Blue and Yellow (not learned by level-up).", source:"https://pokemondb.net/pokedex/mr-mime/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Requires TM30 Teleport (TM-only)", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Mr. Mime can learn Thunderbolt (TM24), Thunder (TM25), Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/mr-mime/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Muk": [
    {tag:"fire", kind:"gen1-tm-move", feat:"Muk can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/muk/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Muk can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/muk/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Nidoking": [
    {tag:"aquatic", kind:"gen1-tm-move", feat:"Nidoking can learn Surf (HM03) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidoking/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Nidoking can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidoking/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Nidoking can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidoking/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Nidoking can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidoking/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Nidoqueen": [
    {tag:"aquatic", kind:"gen1-tm-move", feat:"Nidoqueen can learn Surf (HM03) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidoqueen/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Nidoqueen can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidoqueen/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Nidoqueen can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidoqueen/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Nidoqueen can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidoqueen/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Nidoran♀": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Nidoran♀ can learn Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidoran-f/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Nidoran♀ can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidoran-f/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Nidoran♂": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Nidoran♂ can learn Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidoran-m/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Nidoran♂ can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidoran-m/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Nidorina": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Nidorina can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidorina/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Nidorina can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidorina/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Nidorino": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Nidorino can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidorino/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Nidorino can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/nidorino/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Ninetales": [
    {tag:"psychic", kind:"pokedex-entry", feat:"Ruby Pokédex: it casts a sinister light from its red eyes to gain total control over a foe's mind (also Omega Ruby).", source:"https://pokemondb.net/pokedex/ninetales", continuity:"Pokédex: Ruby/Omega Ruby", audit:"2026-11"},
    {tag:"magic", kind:"pokedex-entry", feat:"Red/Blue Pokédex warns grabbing a tail can bring a 1,000-year curse; Crystal says each tail is loaded with supernatural powers.", source:"https://pokemondb.net/pokedex/ninetales", continuity:"Pokédex: Red/Blue; Crystal", audit:"2026-11"},
  ],
  "pokemon:Omanyte": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Omanyte can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/omanyte/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Omastar": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Omastar can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/omastar/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Persian": [
    {tag:"electric", kind:"gen1-tm-move", feat:"Persian can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/persian/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Poliwag": [
    {tag:"psychic", kind:"gen1-level-up-move", feat:"Poliwag can learn Psychic (TM29), Psywave (TM46), Hypnosis (level-up, Lv. 16) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/poliwag/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Poliwag can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/poliwag/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Poliwhirl": [
    {tag:"psychic", kind:"gen1-level-up-move", feat:"Poliwhirl can learn Psychic (TM29), Psywave (TM46), Hypnosis (level-up, Lv. 16) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/poliwhirl/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Poliwhirl can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/poliwhirl/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Poliwrath": [
    {tag:"psychic", kind:"gen1-level-up-move", feat:"Poliwrath can learn Psychic (TM29), Psywave (TM46), Hypnosis (level-up, Lv. 16) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/poliwrath/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Poliwrath can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/poliwrath/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Porygon": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Porygon is compatible with TM30 Teleport in Pokémon Red/Blue and Yellow (not learned by level-up).", source:"https://pokemondb.net/pokedex/porygon/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Requires TM30 Teleport (TM-only)", audit:"2026-11"},
    {tag:"healing", kind:"gen1-level-up-move", feat:"Porygon learns Recover by level-up at Lv. 28 in Red/Blue/Yellow.", source:"https://pokemondb.net/pokedex/porygon/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", audit:"2026-11"},
    {tag:"psychic", kind:"gen1-level-up-move", feat:"Porygon learns Psybeam by level-up at Lv. 23 in Red/Blue/Yellow.", source:"https://pokemondb.net/pokedex/porygon/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", audit:"2026-11"},
    {tag:"tech", kind:"artificial-being", feat:"Red/Blue Pokédex: it consists entirely of programming code; FireRed says scientists used the most advanced technologies to make this first artificial Pokémon.", source:"https://pokemondb.net/pokedex/porygon", continuity:"Pokédex: Red/Blue; FireRed", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Porygon can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/porygon/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Porygon can learn Thunderbolt (TM24), Thunder (TM25), Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/porygon/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Primeape": [
    {tag:"electric", kind:"gen1-tm-move", feat:"Primeape can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/primeape/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Psyduck": [
    {tag:"psychic", kind:"gen1-level-up-move", feat:"Psyduck learns Confusion by level-up at Lv. 36 in Gen I; its Red/Blue Pokédex entry says this wily Pokémon uses psychokinetic powers.", source:"https://pokemondb.net/pokedex/psyduck/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I); Pokédex: Red/Blue", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Psyduck can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/psyduck/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Raticate": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Raticate can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/raticate/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Raticate can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/raticate/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Rattata": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Rattata can learn Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/rattata/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Rattata can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/rattata/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Rhydon": [
    {tag:"aquatic", kind:"gen1-tm-move", feat:"Rhydon can learn Surf (HM03) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/rhydon/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Rhydon can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/rhydon/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Rhydon can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/rhydon/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Rhydon can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/rhydon/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Rhyhorn": [
    {tag:"fire", kind:"gen1-tm-move", feat:"Rhyhorn can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/rhyhorn/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Rhyhorn can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/rhyhorn/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Seadra": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Seadra can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/seadra/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Seaking": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Seaking can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/seaking/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Shellder": [
    {tag:"ice", kind:"gen1-level-up-move", feat:"Shellder learns Aurora Beam (Lv. 30) and Ice Beam (Lv. 50) by level-up in Red/Blue/Yellow.", source:"https://pokemondb.net/pokedex/shellder/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", audit:"2026-11"},
    {tag:"teleport", kind:"gen1-tm-move", feat:"Shellder can learn Teleport (TM30) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/shellder/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Slowbro": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Slowbro is compatible with TM30 Teleport in Pokémon Red/Blue and Yellow (not learned by level-up).", source:"https://pokemondb.net/pokedex/slowbro/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Requires TM30 Teleport (TM-only)", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Slowbro can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/slowbro/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Slowbro can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/slowbro/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Slowbro can learn Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/slowbro/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Slowpoke": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Slowpoke is compatible with TM30 Teleport in Pokémon Red/Blue and Yellow (not learned by level-up).", source:"https://pokemondb.net/pokedex/slowpoke/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Requires TM30 Teleport (TM-only)", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Slowpoke can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/slowpoke/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Slowpoke can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/slowpoke/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Slowpoke can learn Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/slowpoke/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Snorlax": [
    {tag:"aquatic", kind:"gen1-tm-move", feat:"Snorlax can learn Surf (HM03) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/snorlax/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"psychic", kind:"gen1-tm-move", feat:"Snorlax can learn Psychic (TM29), Psywave (TM46) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/snorlax/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Snorlax can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/snorlax/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Snorlax can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/snorlax/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Snorlax can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/snorlax/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Squirtle": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Squirtle can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/squirtle/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Starmie": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Starmie is compatible with TM30 Teleport in Pokémon Red/Blue and Yellow (not learned by level-up).", source:"https://pokemondb.net/pokedex/starmie/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Requires TM30 Teleport (TM-only)", audit:"2026-11"},
    {tag:"healing", kind:"gen1-level-up-move", feat:"Starmie can learn Recover (level-up, Lv. 27) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/starmie/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Starmie can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/starmie/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Starmie can learn Thunderbolt (TM24), Thunder (TM25), Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/starmie/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Staryu": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Staryu is compatible with TM30 Teleport in Pokémon Red/Blue and Yellow (not learned by level-up).", source:"https://pokemondb.net/pokedex/staryu/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", limitation:"Requires TM30 Teleport (TM-only)", audit:"2026-11"},
    {tag:"healing", kind:"gen1-level-up-move", feat:"Staryu learns Recover by level-up at Lv. 27 in Red/Blue/Yellow, and its Red/Blue Pokédex entry says it can effortlessly regenerate any appendage it loses in battle.", source:"https://pokemondb.net/pokedex/staryu/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I); Pokédex: Red/Blue", audit:"2026-11"},
    {tag:"psychic", kind:"gen1-tm-move", feat:"Staryu can learn Psychic (TM29), Psywave (TM46) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/staryu/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Staryu can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/staryu/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Staryu can learn Thunderbolt (TM24), Thunder (TM25), Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/staryu/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Tauros": [
    {tag:"fire", kind:"gen1-tm-move", feat:"Tauros can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/tauros/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Tauros can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/tauros/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Tauros can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/tauros/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Tentacool": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Tentacool can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/tentacool/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Tentacruel": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Tentacruel can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/tentacruel/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Vaporeon": [
    {tag:"stealth", kind:"pokedex-entry", feat:"Yellow Pokédex: its cell structure resembles water, so it melts away and becomes invisible in water (repeated in FireRed and Let's Go).", source:"https://pokemondb.net/pokedex/vaporeon", continuity:"Pokédex: Yellow; FireRed", limitation:"Invisible only when submerged in water", audit:"2026-11"},
    {tag:"ice", kind:"gen1-level-up-move", feat:"Vaporeon can learn Ice Beam (TM13), Blizzard (TM14), Aurora Beam (level-up, Lv. 36) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/vaporeon/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Venomoth": [
    {tag:"psychic", kind:"gen1-level-up-move", feat:"Venomoth learns Psybeam (Lv. 38) and Psychic (Lv. 50) by level-up in Red/Blue/Yellow.", source:"https://pokemondb.net/pokedex/venomoth/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", audit:"2026-11"},
    {tag:"teleport", kind:"gen1-tm-move", feat:"Venomoth can learn Teleport (TM30) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/venomoth/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Venonat": [
    {tag:"psychic", kind:"gen1-level-up-move", feat:"Venonat learns Psybeam (Lv. 35) and Psychic (Lv. 43) by level-up in Red/Blue/Yellow (Confusion at Lv. 19 in Yellow).", source:"https://pokemondb.net/pokedex/venonat/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I)", audit:"2026-11"},
  ],
  "pokemon:Voltorb": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Voltorb can learn Teleport (TM30) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/voltorb/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Wartortle": [
    {tag:"ice", kind:"gen1-tm-move", feat:"Wartortle can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/wartortle/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Weezing": [
    {tag:"fire", kind:"gen1-tm-move", feat:"Weezing can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/weezing/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Weezing can learn Thunderbolt (TM24), Thunder (TM25) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/weezing/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  "pokemon:Wigglytuff": [
    {tag:"teleport", kind:"gen1-tm-move", feat:"Wigglytuff can learn Teleport (TM30) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/wigglytuff/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"psychic", kind:"gen1-tm-move", feat:"Wigglytuff can learn Psychic (TM29), Psywave (TM46) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/wigglytuff/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"fire", kind:"gen1-tm-move", feat:"Wigglytuff can learn Fire Blast (TM38) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/wigglytuff/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"ice", kind:"gen1-tm-move", feat:"Wigglytuff can learn Ice Beam (TM13), Blizzard (TM14) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/wigglytuff/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
    {tag:"electric", kind:"gen1-tm-move", feat:"Wigglytuff can learn Thunderbolt (TM24), Thunder (TM25), Thunder Wave (TM45) in Generation I (Red/Blue/Yellow).", source:"https://pokemondb.net/pokedex/wigglytuff/moves/1", continuity:"Pokémon Red/Blue/Yellow (Generation I) learnset", limitation:"Move-based (owner ruling 2026-11-09: any learnable Gen I move counts, including TM/HM).", audit:"2026-11"},
  ],
  // starwars
  "starwars:Aayla Secura": [
    {tag:"psychic", kind:"telekinesis", feat:"During the Battle of Quell, after being knocked away from a power switch, uses the Force to turn the power back on; later holds back a gas cloud with the Force during the Zillo Beast attack.", source:"https://starwars.fandom.com/wiki/Aayla_Secura", continuity:"The Clone Wars 'Jedi Crash'; 'The Zillo Beast Strikes Back'", audit:"2026-11"},
  ],
  "starwars:Admiral Ackbar": [
    {tag:"aquatic", kind:"amphibious", feat:"During the underwater Battle of Mon Cala he swims Anakin Skywalker to a gunship and leads resistance from caves on the ocean floor.", source:"https://starwars.fandom.com/wiki/Gial_Ackbar", continuity:"The Clone Wars Mon Cala arc ('Water War'/'Gungan Attack'/'Prisoners')", audit:"2026-11"},
  ],
  "starwars:Ahsoka Tano": [
    {tag:"psychic", kind:"telepathy / telekinesis", feat:"Communicates telepathically with Grogu through the Force on Corvus, learning his name and past; also lifts a stone with the Force and passes it to him.", source:"https://starwars.fandom.com/wiki/Chapter_13:_The_Jedi", continuity:"The Mandalorian 'Chapter 13: The Jedi'", audit:"2026-11"},
  ],
  "starwars:Anakin Skywalker": [
    {tag:"psychic", kind:"telekinesis", feat:"Levitates a piece of fruit with the Force during a meal with Padmé on Naboo.", source:"https://starwars.fandom.com/wiki/Telekinesis", continuity:"Attack of the Clones (2002)", audit:"2026-11"},
  ],
  "starwars:Asajj Ventress": [
    {tag:"psychic", kind:"telekinesis (Force choke)", feat:"Force-chokes ARC trooper Colt on Kamino; lifts Captain Rex with a Force grip at the Teth monastery.", source:"https://starwars.fandom.com/wiki/Force_choke", continuity:"The Clone Wars 'ARC Troopers'; The Clone Wars (2008 film)", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"Flies her fanblade starfighter Banshee into combat at the Battle of Sullust.", source:"https://starwars.fandom.com/wiki/Asajj_Ventress", continuity:"The Clone Wars", audit:"2026-11"},
    {tag:"stealth", kind:"magick invisibility / infiltration", feat:"In The Clone Wars ('Nightsisters') she and two sisters step into Mother Talzin's enchanted ichor, become nearly invisible, and crawl through the Serenno palace ducts to reach Dooku unseen. Earlier she slips through the Republic cruiser Tranquility's ventilation ducts to plant detonators.", source:"https://starwars.fandom.com/wiki/Asajj_Ventress", continuity:"Star Wars: The Clone Wars", limitation:"Invisibility comes from Talzin's enchanted ichor, not her own power", audit:"2026-11"},
  ],
  "starwars:BB-8": [
    {tag:"tech", kind:"droid", feat:"A new-model astromech droid serving the Resistance.", source:"https://www.starwars.com/databank/bb-8", continuity:"The Force Awakens (2015) onward", audit:"2026-11"},
  ],
  "starwars:Battle Droid": [
    {tag:"tech", kind:"droid", feat:"B1 battle droids are the mechanical rank-and-file of the Separatist armies.", source:"https://www.starwars.com/databank/battle-droid", continuity:"The Phantom Menace onward", audit:"2026-11"},
  ],
  "starwars:Bo-Katan Kryze": [
    {tag:"tech", kind:"gadgets / jetpack", feat:"Nite Owl loadout with Z-6 jetpack (used with Ezra to engage TIE fighters), dart launchers, gauntlet blades and grappling line.", source:"https://starwars.fandom.com/wiki/Bo-Katan_Kryze", continuity:"The Clone Wars; Star Wars Rebels", audit:"2026-11"},
  ],
  "starwars:Boba Fett": [
    {tag:"tech", kind:"gadgets / jetpack", feat:"Jetpack for aerial travel and combat; wrist gauntlets with fibercord whip, mounted blaster and mini flamethrower.", source:"https://www.starwars.com/databank/boba-fett", continuity:"The Empire Strikes Back; The Mandalorian; The Book of Boba Fett", audit:"2026-11"},
    {tag:"fire", kind:"weapon flamethrower", feat:"His Mandalorian wrist gauntlet carries a mini flamethrower (StarWars.com databank).", source:"https://www.starwars.com/databank/boba-fett", continuity:"Star Wars canon: Mandalorian armor gauntlets (The Empire Strikes Back; The Book of Boba Fett)", limitation:"Weapon-based (wrist flamethrower); counts under the 2026-11-09 Mandalorian-kit ruling.", audit:"2026-11"},
    {tag:"stealth", kind:"concealment / infiltration", feat:"In The Empire Strikes Back he hides among the Star Destroyer's dumped waste to secretly track the Millennium Falcon. In The Clone Wars he sneaks aboard the cruiser Endurance disguised as clone cadet 'Lucky' and plants a bomb.", source:"https://www.starwars.com/databank/boba-fett", continuity:"The Empire Strikes Back; The Clone Wars", audit:"2026-11"},
  ],
  "starwars:C-3PO": [
    {tag:"tech", kind:"droid", feat:"Protocol droid fluent in over seven million forms of communication; serves as interpreter on Hoth and at Jabba's palace.", source:"https://www.starwars.com/databank/c-3po", continuity:"Original/sequel trilogies", audit:"2026-11"},
  ],
  "starwars:Cad Bane": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "feat": "In The Clone Wars ('Holocron Heist') he slips into the Jedi Temple through an opening Todo 360 cuts in the energy shield. He waits in the shadows until the Jedi follow Todo away, then walks into the Holocron vault unopposed.", "scene": "Star Wars: The Clone Wars S2E1 'Holocron Heist' (2009)", "source": "https://starwars.fandom.com/wiki/Cad_Bane", "continuity": "Star Wars canon: The Clone Wars (2009)", "audit": "2026-12"},
    {tag:"flight", kind:"self-flight (rocket boots) / pilot", feat:"Uses rocket boots to reach an overhang near the Jedi Temple roof during the holocron heist and to save himself after Fennec kicks him off a building; pilots his starfighter Xanadu Blood.", source:"https://starwars.fandom.com/wiki/Cad_Bane", continuity:"The Clone Wars 'Holocron Heist'; The Bad Batch 'Bounty Lost'", limitation:"Rocket boots are short boosts, not sustained flight", audit:"2026-11"},
    {tag:"tech", kind:"gadgets", feat:"Electro gauntlets with flamethrowers, stunners and remote ship controls, breathing tubes that defeat Force chokes, rocket boots, hypnogazer and knockout gas.", source:"https://starwars.fandom.com/wiki/Cad_Bane", continuity:"The Clone Wars; The Bad Batch; The Book of Boba Fett", audit:"2026-11"},
  ],
  "starwars:Cal Kestis": [
    {tag:"psychic", kind:"telekinesis / mind control / psychometry", feat:"Uses Force push, pull and Force Slow/Stasis throughout his journey, and in his later adventure the Jedi Mind Trick to turn enemies against each other and 'force tame' beasts; psychometry lets him read objects' pasts.", source:"https://starwars.fandom.com/wiki/Cal_Kestis", continuity:"Star Wars Jedi: Fallen Order (2019) / Jedi: Survivor (2023) (canon games)", audit:"2026-11"},
  ],
  "starwars:Cassian Andor": [
    {tag:"flight", kind:"pilot", feat:"Steals a TIE Avenger from an Imperial test facility and flies it out.", source:"https://www.starwars.com/databank/cassian-andor", continuity:"Andor season 2", audit:"2026-11"},
    {tag:"stealth", kind:"infiltration / disguise", feat:"On Scarif in Rogue One he ambushes three Imperial officers, takes their uniforms and infiltrates the base with Jyn and K-2SO. On Eadu he watches Krennic's meeting unseen from a sniper perch. In Andor he joins the Aldhani heist undercover as 'Clem'.", source:"https://starwars.fandom.com/wiki/Cassian_Jeron_Andor", continuity:"Rogue One (2016); Andor ('Aldhani')", audit:"2026-11"},
  ],
  "starwars:Chopper": [
    {tag:"tech", kind:"droid", feat:"A beat-up astromech droid from the Clone Wars era who repairs the Ghost and mans its guns.", source:"https://www.starwars.com/databank/chopper", continuity:"Star Wars Rebels", audit:"2026-11"},
  ],
  "starwars:Count Dooku": [
    {tag:"psychic", kind:"telekinesis", feat:"Uses telekinesis in the Geonosis hangar duel against Anakin, Obi-Wan and Yoda; Force-chokes Obi-Wan aboard the Invisible Hand.", source:"https://starwars.fandom.com/wiki/Telekinesis", continuity:"Attack of the Clones (2002); Revenge of the Sith (2005)", audit:"2026-11"},
    {tag:"electric", kind:"Force lightning", feat:"Fires Force lightning at Obi-Wan and Anakin in the Geonosis hangar; later tortures Savage Opress with it.", source:"https://starwars.fandom.com/wiki/Force_lightning", continuity:"Attack of the Clones (2002); The Clone Wars 'Witches of the Mist'", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"Pilots his personal Sith Infiltrator to Dathomir.", source:"https://starwars.fandom.com/wiki/Dooku", continuity:"The Clone Wars", audit:"2026-11"},
  ],
  "starwars:Darth Maul": [
    {tag:"psychic", kind:"telepathic link / telekinesis", feat:"After the holocron-merging ritual he and Ezra become psychically linked and share visions; he also tears the hyperdrive out of a Republic cruiser with the dark side. He Force-chokes Satine Kryze.", source:"https://www.starwars.com/databank/darth-maul", continuity:"Star Wars Rebels ('Twilight of the Apprentice', 'Visions and Voices'); The Clone Wars", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"The databank calls Maul the Sith Infiltrator's 'deadly pilot'; he flies it to Tatooine hunting Queen Amidala.", source:"https://www.starwars.com/databank/sith-infiltrator", continuity:"The Phantom Menace (1999)", audit:"2026-11"},
    {tag:"tech", kind:"cyborg", feat:"After Obi-Wan cut him in half he survived and built spider-like mechanical legs, later replaced with humanoid cybernetic legs.", source:"https://www.starwars.com/databank/darth-maul", continuity:"The Clone Wars season 4 ('Brothers') onward", audit:"2026-11"},
  ],
  "starwars:Darth Vader": [
    {tag:"psychic", kind:"telekinesis (Force choke)", feat:"Force-chokes Admiral Motti aboard the Death Star ('I find your lack of faith disturbing'); later chokes Captain Needa and Admiral Ozzel.", source:"https://starwars.fandom.com/wiki/Force_choke", continuity:"A New Hope (1977); The Empire Strikes Back (1980)", audit:"2026-11"},
  ],
  "starwars:Death Trooper": [
    {tag:"tech", kind:"advanced armor (sensor suite, stealth coating)", feat:"Death trooper armor goes beyond standard plating. The helmet has a Neuro-Saav macromotion monitor, multi-frequency targeting and acquisition sensors, and image-intensifying pulse emitters that give 'total situational awareness'. The armor also has a reflec polymer coating that warps sensor signals for stealth ops, and voice scramblers that only other death troopers can decode.", source:"https://starwars.fandom.com/wiki/Death_trooper", continuity:"Rogue One (2016) / canon reference", audit:"2026-11"},
  ],
  "starwars:Droideka": [
    {tag:"tech", kind:"droid + deflector shield", feat:"Destroyer droid that curls into a wheel to roll at speed and encases itself in a personal deflector shield.", source:"https://www.starwars.com/databank/droideka", continuity:"The Phantom Menace (1999)", audit:"2026-11"},
  ],
  "starwars:Emperor Palpatine": [
    {tag:"electric", kind:"Force lightning", feat:"Blasts Luke Skywalker with Force lightning in the Death Star II throne room; also attacks Mace Windu with it and unleashes a lightning storm over Exegol.", source:"https://starwars.fandom.com/wiki/Force_lightning", continuity:"Return of the Jedi (1983); Revenge of the Sith (2005); The Rise of Skywalker (2019)", audit:"2026-11"},
  ],
  "starwars:Enfys Nest": [
    {tag:"flight", kind:"mount (swoop bike)", feat:"Leads the swoop-riding Cloud-Riders in the airborne attack on the Vandor conveyex, attaching tow cables to the coaxium car from swoops.", source:"https://starwars.fandom.com/wiki/Enfys_Nest", continuity:"Solo: A Star Wars Story (2018)", audit:"2026-11"},
  ],
  "starwars:Ezra Bridger": [
    {tag:"psychic", kind:"creature telepathy / telekinesis", feat:"Forms a Force connection with fyrnocks and, tapping the dark side, summons the mother fyrnock to attack the Inquisitor at Fort Anaxes; later connects with the purrgil through the Force; telekinetically hurls Kallus and his troops against a wall.", source:"https://starwars.fandom.com/wiki/Ezra_Bridger", continuity:"Star Wars Rebels ('Gathering Forces', 'The Call')", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"Flies the Phantom with Kanan on a sweep over Geonosis.", source:"https://starwars.fandom.com/wiki/Ezra_Bridger", continuity:"Star Wars Rebels ('Ghosts of Geonosis')", audit:"2026-11"},
  ],
  "starwars:Fennec Shand": [
    {tag:"stealth", kind:"stealth assassination", feat:"In The Book of Boba Fett 'Chapter 7: In the Name of Honor' she slips into the Pykes' guarded hideout and kills nine people in about a minute, showing herself only once on purpose. She then hangs Mayor Mok Shaiz and stabs the Pyke boss in the back. TV Tropes files this under Stealth Expert.", source:"https://tvtropes.org/pmwiki/pmwiki.php/Recap/TheBookOfBobaFettS1E7InTheNameOfHonor", continuity:"The Book of Boba Fett 'Chapter 7: In the Name of Honor'", audit:"2026-11"},
  ],
  "starwars:General Grievous": [
    {tag:"flight", kind:"pilot", feat:"Flees the crashed Malevolence in his personal starfighter Soulless One and pursues the Twilight with vulture droids; escapes Bothawui in it.", source:"https://starwars.fandom.com/wiki/Grievous", continuity:"The Clone Wars ('Destroy Malevolence' and others)", audit:"2026-11"},
  ],
  "starwars:Gonk Droid": [
    {tag:"tech", kind:"droid", feat:"GNK power droid that trundles about recharging vehicles and machinery.", source:"https://www.starwars.com/databank/gonk-droid", continuity:"Films and series", audit:"2026-11"},
  ],
  "starwars:Grand Inquisitor": [
    {tag:"psychic", kind:"mind trick / telekinesis", feat:"Uses mind tricks and dark-side powers while interrogating the captured Kanan Jarrus with Tarkin; at Fort Anaxes uses the Force to repel attacking fyrnocks.", source:"https://starwars.fandom.com/wiki/Mind_trick", continuity:"Star Wars Rebels season 1 ('Rebel Resolve'/'Fire Across the Galaxy'; 'Gathering Forces')", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"Pursues the Spectres in his TIE Advanced v1 alongside a squadron of TIE fighters.", source:"https://starwars.archivum.wiki/article/gathering_forces", continuity:"Star Wars Rebels 'Gathering Forces'", audit:"2026-11"},
  ],
  "starwars:IG-11": [
    {tag:"tech", kind:"droid", feat:"An IG-series assassin droid programmed to follow Bounty Hunters Guild protocols, with built-in fail-safes against capture.", source:"https://www.starwars.com/databank/ig-11", continuity:"The Mandalorian season 1", audit:"2026-11"},
  ],
  "starwars:IG-88": [
    {tag:"tech", kind:"droid", feat:"A battered chrome war droid turned bounty hunter.", source:"https://www.starwars.com/databank/ig-88", continuity:"The Empire Strikes Back (1980)", audit:"2026-11"},
  ],
  "starwars:Jango Fett": [
    {tag:"tech", kind:"gadgets / jetpack", feat:"Z-6 jetpack, backpack rocket launcher, retractable wrist blades, snare and flamethrower.", source:"https://www.starwars.com/databank/jango-fett", continuity:"Attack of the Clones (2002)", audit:"2026-11"},
    {tag:"fire", kind:"weapon flamethrower", feat:"Carries a wrist flamethrower (StarWars.com databank weapons list, Attack of the Clones).", source:"https://www.starwars.com/databank/jango-fett", continuity:"Star Wars: Attack of the Clones (2002)", limitation:"Weapon-based (wrist flamethrower); counts under the 2026-11-09 Mandalorian-kit ruling.", audit:"2026-11"},
  ],
  "starwars:Jar Jar Binks": [
    {tag:"aquatic", kind:"amphibious", feat:"Lives comfortably on land and underwater; leads Qui-Gon and Obi-Wan to the underwater city Otoh Gunga and through Naboo's watery core by bongo; flees underwater on Rodia.", source:"https://starwars.fandom.com/wiki/Jar_Jar_Binks", continuity:"The Phantom Menace (1999); The Clone Wars 'Bombad Jedi'", audit:"2026-11"},
  ],
  "starwars:K-2SO": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "undercover", "feat": "In Rogue One the reprogrammed Imperial droid guides Jyn and Cassian through the Scarif complex with a map pulled from a lone KX droid, knocks out the vault technician, takes over the vault computer, and sends stormtroopers chasing fake 'rebels'.", "scene": "Rogue One (2016): Scarif Citadel infiltration", "source": "https://starwars.fandom.com/wiki/Jyn_Erso", "continuity": "Star Wars canon: Rogue One (2016)", "limitation": "Undercover as an Imperial droid, not moving unseen", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "audit": "2026-12"},
    {tag:"tech", kind:"droid", feat:"Reprogrammed Imperial KX-series security droid serving the Rebel Alliance.", source:"https://starwars.fandom.com/wiki/K-2SO", continuity:"Rogue One (2016); Andor", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"Helps Cassian fly the U-wing to Eadu and pilots the stolen Imperial cargo shuttle to Scarif with Bodhi Rook.", source:"https://starwars.fandom.com/wiki/K-2SO", continuity:"Rogue One (2016)", audit:"2026-11"},
  ],
  "starwars:Kanan Jarrus": [
    {tag:"psychic", kind:"mind trick / telekinesis", feat:"Mind-tricks the stormtroopers guarding 'Luminara Unduli's' cell on Stygeon Prime; Force-pushes Agent Kallus at the Tarkintown medcenter and stormtroopers aboard Senator Tural's ship.", source:"https://starwars.fandom.com/wiki/Kanan_Jarrus", continuity:"Star Wars Rebels (e.g. 'Rise of the Old Masters')", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"Pilots the Ghost through the Ibaar blockade and steals the Inquisitor's TIE fighter, shooting down pursuers during the Sovereign escape.", source:"https://starwars.fandom.com/wiki/Kanan_Jarrus", continuity:"Star Wars Rebels ('Fire Across the Galaxy' and others)", audit:"2026-11"},
  ],
  "starwars:Kit Fisto": [
    {tag:"psychic", kind:"telekinesis", feat:"Force-pushes General Grievous over during their duel in Grievous's lair; also knocks over a droid with a Force push in the Geonosis arena.", source:"https://starwars.fandom.com/wiki/Kit_Fisto", continuity:"The Clone Wars 'Lair of Grievous'; Attack of the Clones", audit:"2026-11"},
    {tag:"aquatic", kind:"amphibious", feat:"Amphibious Nautolan who swims through Mon Cala's deep sea with ease, fighting battle droids and Quarren underwater and duelling Riff Tamson in the water.", source:"https://starwars.fandom.com/wiki/Kit_Fisto", continuity:"The Clone Wars 'Water War'; 'Gungan Attack'", audit:"2026-11"},
  ],
  "starwars:Kylo Ren": [
    {tag:"psychic", kind:"telekinesis / mind probe", feat:"In the Supremacy throne room he uses the Force to turn and ignite the lightsaber beside Snoke, killing him; on Starkiller Base he struggles telekinetically with Rey over the Skywalker lightsaber.", source:"https://starwars.fandom.com/wiki/Telekinesis", continuity:"The Force Awakens (2015); The Last Jedi (2017)", audit:"2026-11"},
  ],
  "starwars:Leia Organa": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "undercover", "feat": "In Return of the Jedi she disguises herself as the bounty hunter Boushh and gets into Jabba's palace with Chewbacca as her 'prisoner', then frees Han from carbonite.", "scene": "Return of the Jedi (1983): the Boushh disguise in Jabba's palace", "source": "https://starwars.fandom.com/wiki/Leia_Organa", "continuity": "Star Wars canon: Return of the Jedi (1983)", "limitation": "Undercover identity; Jabba discovers her after the rescue", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "audit": "2026-12"},
    {tag:"psychic", kind:"telekinesis (self)", feat:"Blown into space when the Raddus bridge is destroyed, she uses the Force to pull herself back to the cruiser.", source:"https://starwars.com/news/from-a-certain-point-of-view-what-is-the-best-scene-in-star-wars-the-last-jedi", continuity:"The Last Jedi (2017)", audit:"2026-11"},
    {tag:"flight", kind:"self-flight (Force levitation)", feat:"After the Raddus bridge is destroyed she drifts in space and uses the Force to move herself back to the cruiser.", source:"https://starwars.com/news/from-a-certain-point-of-view-what-is-the-best-scene-in-star-wars-the-last-jedi", continuity:"The Last Jedi (2017)", limitation:"One instance, in zero gravity", audit:"2026-11"},
  ],
  "starwars:Luke Skywalker": [
    {tag:"psychic", kind:"mind trick / telekinesis", feat:"Uses a Jedi mind trick on Bib Fortuna at Jabba's Palace to get an audience with Jabba; later crushes a Dark Trooper telekinetically aboard Gideon's cruiser.", source:"https://starwars.fandom.com/wiki/Mind_trick", continuity:"Return of the Jedi (1983); The Mandalorian 'Chapter 16: The Rescue'", audit:"2026-11"},
  ],
  "starwars:Mace Windu": [
    {tag:"psychic", kind:"telekinesis / mind trick", feat:"Force-pushes Todo 360 into a ventilation shaft where it explodes, and joins Kenobi and Skywalker in a combined mind trick that forces Cad Bane to talk.", source:"https://starwars.fandom.com/wiki/Mace_Windu", continuity:"The Clone Wars season 2 (holocron heist / 'Children of the Force' arc)", audit:"2026-11"},
  ],
  "starwars:Moff Gideon": [
    {tag:"flight", kind:"pilot", feat:"Flies an outland TIE fighter in the attack on Nevarro until Din Djarin brings it down.", source:"https://starwars.fandom.com/wiki/Gideon", continuity:"The Mandalorian 'Chapter 8: Redemption'", audit:"2026-11"},
  ],
  "starwars:Obi-Wan Kenobi": [
    {tag:"psychic", kind:"mind trick", feat:"Mind-tricks the stormtroopers at the Mos Eisley checkpoint into letting the landspeeder pass ('these aren't the droids...').", source:"https://starwars.fandom.com/wiki/Mind_trick", continuity:"A New Hope (1977)", audit:"2026-11"},
  ],
  "starwars:Omega": [
    {tag:"flight", kind:"pilot", feat:"Takes flying lessons aboard the Havoc Marauder from Tech on Pabu, inventing the sharp maneuver she names the 'Tech Turn'.", source:"https://starwars.fandom.com/wiki/Tech", continuity:"The Bad Batch season 2", audit:"2026-11"},
  ],
  "starwars:Plo Koon": [
    {tag:"psychic", kind:"telekinesis", feat:"Uses the Force to pull Boba Fett back toward him during the standoff on Florrum; with Ahsoka holds the Endurance wreckage steady on Vanqor.", source:"https://starwars.fandom.com/wiki/Plo_Koon", continuity:"The Clone Wars 'Lethal Trackdown'; 'R2 Come Home'", audit:"2026-11"},
  ],
  "starwars:Qui-Gon Jinn": [
    {tag:"psychic", kind:"mind trick", feat:"Uses a Jedi mind trick on Boss Nass in Otoh Gunga to obtain a bongo sub to reach Theed (it fails on Watto later).", source:"https://starwars.fandom.com/wiki/Mind_trick", continuity:"The Phantom Menace (1999)", audit:"2026-11"},
  ],
  "starwars:Rancor": [
    {tag:"giants", kind:"already giant", feat:"Jabba's pit rancor is a towering beast about 5 m tall that nearly devours Luke Skywalker.", source:"https://www.starwars.com/databank/rancor", continuity:"Return of the Jedi (1983)", audit:"2026-11"},
  ],
  "starwars:Reva": [
    {tag:"psychic", kind:"mind probe / telekinesis", feat:"Probes the mind of con artist Haja Estree on Daiyu to learn Kenobi's escape route; later lifts an explosive with the Force and throws it at a fleeing airspeeder at Fortress Inquisitorius.", source:"https://starwars.fandom.com/wiki/Reva_Sevander", continuity:"Obi-Wan Kenobi (2022) Part II; Part IV", audit:"2026-11"},
  ],
  "starwars:Rey": [
    {tag:"psychic", kind:"mind trick / telekinesis", feat:"Uses a Jedi mind trick on a stormtrooper guard on Starkiller Base to free herself and make him drop his blaster; she also secures the Skywalker lightsaber telekinetically in the same film.", source:"https://starwars.fandom.com/wiki/Mind_trick", continuity:"The Force Awakens (2015)", audit:"2026-11"},
    {tag:"electric", kind:"Force lightning", feat:"On Pasaana she accidentally unleashes Force lightning that destroys a First Order transport; on Exegol she turns Sidious's lightning back on him.", source:"https://starwars.fandom.com/wiki/Force_lightning", continuity:"The Rise of Skywalker (2019)", audit:"2026-11"},
  ],
  "starwars:Sabine Wren": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "feat": "In Star Wars Rebels she and Chopper hack past the security door to get into the Lothal Imperial Academy and plant charges on a weapons cache. The crew also sneaks into the Lothal Capitol Building through the sewers.", "scene": "Star Wars Rebels (2014–18): Imperial Academy sabotage; sewer route into the Capitol Building", "source": "https://starwars.fandom.com/wiki/Sabine_Wren", "continuity": "Star Wars canon: Star Wars Rebels", "limitation": "A guard raises the alarm at the Academy", "audit": "2026-12"},
    {tag:"tech", kind:"explosives / gadgets", feat:"Weapons/explosives specialist known for her bomb-making and custom Mandalorian armor; uses her explosives repeatedly against the Empire.", source:"https://www.starwars.com/databank/sabine-wren", continuity:"Star Wars Rebels; Ahsoka", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"Takes the helm of the Ghost during the asteroid refinery raid and flies the Phantom to Chopper Base; flies a shuttle through Yarma's atmosphere.", source:"https://starwars.fandom.com/wiki/Sabine_Wren", continuity:"Star Wars Rebels", audit:"2026-11"},
    {tag:"psychic", kind:"telekinesis", feat:"Uses her connection to the Force to call her lightsaber to her hand despite having no natural Force aptitude.", source:"https://www.starwars.com/databank/sabine-wren", continuity:"Ahsoka (2023)", limitation:"Weak, late-trained Force ability", audit:"2026-11"},
  ],
  "starwars:Savage Opress": [
    {tag:"psychic", kind:"telekinesis (Force choke)", feat:"When enraged in Dooku's cabin, lifts and Force-chokes both Dooku and Asajj Ventress at once; uses a Force wave to knock down droids and Jedi.", source:"https://starwars.fandom.com/wiki/Force_choke", continuity:"The Clone Wars season 3 (Nightsisters / Savage Opress arc)", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"Pilots a Punworcca 116-class sloop as Dooku's apprentice and later a hijacked Turtle Tanker to Lotho Minor.", source:"https://starwars.fandom.com/wiki/Savage_Opress", continuity:"The Clone Wars season 3-4", audit:"2026-11"},
  ],
  "starwars:Supreme Leader Snoke": [
    {tag:"psychic", kind:"telepathy / telekinesis / mind probe", feat:"Claims to have bridged Rey's and Kylo Ren's minds with a Force bond; telekinetically drags Rey to him, tosses her across the throne room, and probes her mind for Luke's location.", source:"https://starwars.fandom.com/wiki/Snoke", continuity:"The Last Jedi (2017)", audit:"2026-11"},
    {tag:"electric", kind:"Force lightning", feat:"In the throne room he stops Kylo Ren with a short bolt of Force lightning that knocks him down.", source:"https://starwars.fandom.com/wiki/Snoke", continuity:"The Last Jedi (2017)", audit:"2026-11"},
  ],
  "starwars:Tech": [
    {tag:"tech", kind:"tech specialist", feat:"Clone Force 99's computer and weapons specialist: slices Separatist and Imperial systems, builds an inhibitor-chip scanner, uses an arm terminal and flash bombs.", source:"https://starwars.fandom.com/wiki/Tech", continuity:"The Bad Batch", audit:"2026-11"},
    {tag:"flight", kind:"pilot", feat:"Pilots the Havoc Marauder, e.g. hiding it under a container transport to slip past Corellia's sensors and landing at Coronet City.", source:"https://starwars.fandom.com/wiki/Tech", continuity:"The Bad Batch", audit:"2026-11"},
  ],
  "starwars:The Mandalorian": [
    {tag:"tech", kind:"gadgets / jetpack", feat:"Relies on gadgets: whistling birds that take out four stormtroopers, a whipcord launcher, wrist flamethrower, tracking fob, thermal-vision helmet, and a jetpack he uses to bring down Gideon's TIE fighter.", source:"https://starwars.fandom.com/wiki/Din_Djarin", continuity:"The Mandalorian Chapters 1-8", audit:"2026-11"},
    {tag:"fire", kind:"weapon flamethrower", feat:"Uses his vambrace flamethrower on Jawas, a stormtrooper and reptavians (The Mandalorian Chapters 2, 3 and 7).", source:"https://starwars.fandom.com/wiki/Din_Djarin", continuity:"The Mandalorian (2019-)", limitation:"Weapon-based (vambrace flamethrower); counts under the 2026-11-09 Mandalorian-kit ruling.", audit:"2026-11"},
    {tag:"stealth", kind:"disguised infiltration", feat:"In 'Chapter 15: The Believer' he and Mayfeld hijack an Imperial juggernaut, put on the Imperial uniforms, and drive into the Morak refinery unchallenged, with troopers saluting them. They are exposed only when Din must remove his helmet for a face scan.", source:"https://starwars.fandom.com/wiki/Chapter_15:_The_Believer", continuity:"The Mandalorian S2 'Chapter 15: The Believer'", audit:"2026-11"},
  ],
  "starwars:Watto": [
    {tag:"flight", kind:"self-flight", feat:"Toydarian whose wings let him fly/hover; his wing-flapping is a signature sound in the film.", source:"https://starwars.fandom.com/wiki/Toydarian", continuity:"The Phantom Menace (1999)", audit:"2026-11"},
  ],
  "starwars:Yoda": [
    {tag:"psychic", kind:"telekinesis", feat:"Lifts Luke's sunken X-wing out of the Dagobah swamp with the Force.", source:"https://starwars.fandom.com/wiki/Telekinesis", continuity:"The Empire Strikes Back (1980)", audit:"2026-11"},
  ],
};
/* ---- 2026-11 round 2 (Claude): DC, Middle-earth and Harry Potter re-audit (PR #45 review).
   Replaces the seed-list / description-keyword grants for the PR #42 pools with source-linked records.
   `tags` are the specific ability tags (see CHARACTER_ABILITY_TAG_FAMILIES). Sources are reference pages
   opened and confirmed during the PR #46 lore research; feats cite book chapters or issues where known. */
const CHARACTER_ABILITY_RECORDS_NEW_POOLS = {
  "dc:Superman": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies unaided throughout mainline continuity, routinely catching falling aircraft and flying into space.", "source": "https://en.wikipedia.org/wiki/Superman", "continuity": "DC mainline comics", "limitation": "Weakened by kryptonite and red-sun radiation", "audit": "2026-11-r2"},
    {"tag": "ice", "tags": ["ice-control"], "kind": "ice-control", "feat": "Freeze breath: his super-breath chills targets to freezing, a long-established Kryptonian power.", "source": "https://en.wikipedia.org/wiki/Superman", "continuity": "DC mainline comics", "limitation": "Depends on stored yellow-sun energy", "audit": "2026-11-r2"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "Injuries heal rapidly while his cells absorb yellow-sun radiation.", "source": "https://en.wikipedia.org/wiki/Superman", "continuity": "DC mainline comics", "limitation": "Fails under red sun or kryptonite exposure", "audit": "2026-11-r2"},
  ],
  "dc:Batman": [
    {"tag": "tech", "tags": ["gadgets", "inventor"], "kind": "gadgets", "feat": "Fights with a utility belt, Batarangs, the Batmobile and Batwing, much of it of his own design.", "source": "https://en.wikipedia.org/wiki/Batman", "continuity": "DC mainline comics", "limitation": "No superpowers; equipment-dependent", "audit": "2026-11-r2"},
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "feat": "In Batman: Year One (1987) he stalks Gotham's criminals unseen and slips out of a SWAT siege under cover of a summoned bat swarm.", "source": "https://en.wikipedia.org/wiki/Batman", "continuity": "Batman: Year One (1987)", "audit": "2026-11-r2"},
  ],
  "dc:Wonder Woman": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies unaided in modern continuity, beginning with the post-Crisis relaunch.", "source": "https://en.wikipedia.org/wiki/Wonder_Woman", "continuity": "Wonder Woman vol. 2 (1987) onward", "limitation": "Golden Age Diana used an invisible plane instead", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["magic-item"], "kind": "magic-item", "feat": "Wields the Lasso of Truth and her deflecting bracelets, gifts of the Olympian gods.", "source": "https://en.wikipedia.org/wiki/Wonder_Woman", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Green Lantern (Hal Jordan)": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "His Green Lantern power ring gives him flight and life support in space.", "source": "https://en.wikipedia.org/wiki/Hal_Jordan", "continuity": "DC mainline comics", "limitation": "The ring must be recharged at a power battery", "audit": "2026-11-r2"},
  ],
  "dc:Green Lantern (John Stewart)": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "His Green Lantern power ring gives him flight and life support in space.", "source": "https://en.wikipedia.org/wiki/John_Stewart_(character)", "continuity": "DC mainline comics", "limitation": "The ring must be recharged at a power battery", "audit": "2026-11-r2"},
  ],
  "dc:Aquaman": [
    {"tag": "aquatic", "tags": ["water-breathing", "swimmer"], "kind": "water-breathing", "feat": "Atlantean physiology lets him breathe underwater, survive deep-sea pressure and swim at superhuman speed.", "source": "https://en.wikipedia.org/wiki/Aquaman", "continuity": "DC mainline comics", "limitation": "Weakens after long periods out of water in many eras", "audit": "2026-11-r2"},
    {"tag": "psychic", "tags": ["telepathy"], "kind": "telepathy", "feat": "Communicates telepathically with marine life and summons whales, sharks and other sea creatures to fight beside him.", "source": "https://en.wikipedia.org/wiki/Aquaman", "continuity": "DC mainline comics", "limitation": "Mostly limited to sea life", "audit": "2026-11-r2"},
  ],
  "dc:Mera": [
    {"tag": "aquatic", "tags": ["water-control", "water-breathing"], "kind": "water-control", "feat": "Hydrokinesis: shapes water into hard constructs and tidal waves; breathes underwater.", "source": "https://en.wikipedia.org/wiki/Mera_(character)", "continuity": "DC mainline comics", "limitation": "Needs available water", "audit": "2026-11-r2"},
  ],
  "dc:Cyborg": [
    {"tag": "tech", "tags": ["cyborg"], "kind": "cyborg", "feat": "His body was rebuilt with cybernetics and Mother Box technology after a catastrophic lab accident.", "source": "https://en.wikipedia.org/wiki/Cyborg_(DC_Comics)", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Flies using built-in jets in his cybernetic body.", "source": "https://en.wikipedia.org/wiki/Cyborg_(DC_Comics)", "continuity": "New 52 era onward", "limitation": "Device-based", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["portals"], "kind": "portals", "feat": "Used his Mother Box systems to force Darkseid back through a Boom Tube in Justice League #6 (2012).", "source": "https://en.wikipedia.org/wiki/Cyborg_(DC_Comics)", "continuity": "New 52 Justice League (2012)", "limitation": "Device-based", "audit": "2026-11-r2"},
  ],
  "dc:Martian Manhunter": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies unaided as a Martian.", "source": "https://en.wikipedia.org/wiki/Martian_Manhunter", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
    {"tag": "psychic", "tags": ["telepathy"], "kind": "telepathy", "feat": "Serves as the Justice League's telepathic link, connecting the team's minds in combat.", "source": "https://en.wikipedia.org/wiki/Martian_Manhunter", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
    {"tag": "stealth", "tags": ["invisibility"], "kind": "invisibility", "feat": "Martian physiology lets him turn invisible and intangible.", "source": "https://en.wikipedia.org/wiki/Martian_Manhunter", "continuity": "DC mainline comics", "limitation": "Classic weakness to fire", "audit": "2026-11-r2"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "Recovers from injury by reshaping his malleable Martian body.", "source": "https://en.wikipedia.org/wiki/Martian_Manhunter", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Shazam": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies unaided in his empowered form.", "source": "https://en.wikipedia.org/wiki/Shazam_(DC_Comics)", "continuity": "DC mainline comics", "limitation": "Only while transformed", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Speaks the wizard's name to call down magic lightning that transforms him, drawing on six mythic patrons.", "source": "https://en.wikipedia.org/wiki/Shazam_(DC_Comics)", "continuity": "DC mainline comics", "limitation": "Saying the word again reverts him", "audit": "2026-11-r2"},
    {"tag": "electric", "tags": ["electric-control"], "kind": "electric-control", "feat": "Calls down magic lightning and redirects it against opponents.", "source": "https://en.wikipedia.org/wiki/Shazam_(DC_Comics)", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Black Adam": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies unaided in his empowered form.", "source": "https://en.wikipedia.org/wiki/Black_Adam", "continuity": "DC mainline comics", "limitation": "Only while transformed", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Calls down the wizard's magic lightning with a spoken word, like Shazam.", "source": "https://en.wikipedia.org/wiki/Black_Adam", "continuity": "DC mainline comics", "limitation": "The word can revert him", "audit": "2026-11-r2"},
    {"tag": "electric", "tags": ["electric-control"], "kind": "electric-control", "feat": "Hurls magic lightning at foes; rampaged across the globe in 52's World War III (2006–07).", "source": "https://en.wikipedia.org/wiki/Black_Adam", "continuity": "52 (2006–07)", "audit": "2026-11-r2"},
  ],
  "dc:Hawkgirl": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Flies with Nth-metal wings and harness.", "source": "https://en.wikipedia.org/wiki/Hawkgirl", "continuity": "DC mainline comics", "limitation": "Powers come from Nth-metal gear", "audit": "2026-11-r2"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "Nth metal accelerates her healing.", "source": "https://en.wikipedia.org/wiki/Hawkgirl", "continuity": "DC mainline comics", "limitation": "Device-based", "audit": "2026-11-r2"},
  ],
  "dc:Hawkman": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Flies with Nth-metal wings and belt; first JSA chairman in All-Star Comics #3 (1940).", "source": "https://en.wikipedia.org/wiki/Hawkman", "continuity": "DC mainline comics", "limitation": "Powers come from Nth-metal gear", "audit": "2026-11-r2"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "Nth metal accelerates his healing.", "source": "https://en.wikipedia.org/wiki/Hawkman", "continuity": "DC mainline comics", "limitation": "Device-based", "audit": "2026-11-r2"},
  ],
  "dc:Zatanna": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Casts spells by speaking words backward.", "source": "https://en.wikipedia.org/wiki/Zatanna", "continuity": "DC mainline comics", "limitation": "Gagging her blocks most spells", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Teleports herself with backward-spoken spells.", "source": "https://en.wikipedia.org/wiki/Zatanna", "continuity": "DC mainline comics", "limitation": "Needs her voice", "audit": "2026-11-r2"},
  ],
  "dc:Doctor Fate": [
    {"tag": "magic", "tags": ["magic-item", "spellcaster"], "kind": "magic-item", "feat": "The Helm of Nabu makes its wearer one of Earth's supreme sorcerers; founding JSA member in All-Star Comics #3 (1940).", "source": "https://en.wikipedia.org/wiki/Doctor_Fate", "continuity": "DC mainline comics", "limitation": "Power depends on the Helm", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Flies through the Helm of Nabu's power.", "source": "https://en.wikipedia.org/wiki/Doctor_Fate", "continuity": "DC mainline comics", "limitation": "Helm-dependent", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Teleports through the Helm of Nabu's magic.", "source": "https://en.wikipedia.org/wiki/Doctor_Fate", "continuity": "DC mainline comics", "limitation": "Helm-dependent", "audit": "2026-11-r2"},
  ],
  "dc:John Constantine": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Occult magician who tricked three lords of Hell into curing his cancer in Hellblazer #41–46 (Dangerous Habits, 1991).", "source": "https://en.wikipedia.org/wiki/John_Constantine", "continuity": "Hellblazer (Vertigo)", "limitation": "Physically an ordinary human", "audit": "2026-11-r2"},
  ],
  "dc:Swamp Thing": [
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "Regrows a new plant body from any vegetation after being destroyed.", "source": "https://en.wikipedia.org/wiki/Swamp_Thing", "continuity": "Saga of the Swamp Thing (1984–87)", "limitation": "Weaker away from plant life", "audit": "2026-11-r2"},
  ],
  "dc:The Atom (Ray Palmer)": [
    {"tag": "tech", "tags": ["inventor", "gadgets"], "kind": "inventor", "feat": "Built the white-dwarf-star size-control device he wears; led a tiny people's revolt in Sword of the Atom (1983).", "source": "https://en.wikipedia.org/wiki/Atom_(Ray_Palmer)", "continuity": "DC mainline comics", "limitation": "Powers depend on the device", "audit": "2026-11-r2"},
  ],
  "dc:Firestorm": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies under his own nuclear power.", "source": "https://en.wikipedia.org/wiki/Firestorm_(character)", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "Projects nuclear fire and energy blasts and transmutes matter.", "source": "https://en.wikipedia.org/wiki/Firestorm_(character)", "continuity": "DC mainline comics", "limitation": "Classic versions could not affect organic matter", "audit": "2026-11-r2"},
  ],
  "dc:Mister Miracle": [
    {"tag": "tech", "tags": ["gadgets"], "kind": "gadgets", "feat": "Relies on New God technology: Mother Box and the multi-cube.", "source": "https://en.wikipedia.org/wiki/Mister_Miracle", "continuity": "Jack Kirby's Fourth World (1971) onward", "limitation": "Equipment-dependent", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Flies on aero-discs.", "source": "https://en.wikipedia.org/wiki/Mister_Miracle", "continuity": "Jack Kirby's Fourth World (1971) onward", "limitation": "Device-based", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["portals"], "kind": "portals", "feat": "Mother Box opens Boom Tubes between worlds.", "source": "https://en.wikipedia.org/wiki/Mister_Miracle", "continuity": "Jack Kirby's Fourth World (1971) onward", "limitation": "Device-based", "audit": "2026-11-r2"},
  ],
  "dc:Big Barda": [
    {"tag": "teleport", "tags": ["portals"], "kind": "portals", "feat": "Her Mega-Rod can open Boom Tubes.", "source": "https://en.wikipedia.org/wiki/Big_Barda", "continuity": "Jack Kirby's Fourth World (1971) onward", "limitation": "Device-based", "audit": "2026-11-r2"},
  ],
  "dc:Booster Gold": [
    {"tag": "tech", "tags": ["powered-armor"], "kind": "powered-armor", "feat": "Wears a stolen 25th-century superhero suit with a force field.", "source": "https://en.wikipedia.org/wiki/Booster_Gold", "continuity": "DC mainline comics", "limitation": "Depends on future gear", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Flies using his future technology.", "source": "https://en.wikipedia.org/wiki/Booster_Gold", "continuity": "DC mainline comics", "limitation": "Device-based", "audit": "2026-11-r2"},
  ],
  "dc:Blue Beetle (Jaime Reyes)": [
    {"tag": "tech", "tags": ["powered-armor"], "kind": "powered-armor", "feat": "The alien Reach Scarab fused to his spine forms armor and weapons around him.", "source": "https://en.wikipedia.org/wiki/Jaime_Reyes", "continuity": "Blue Beetle (2006–09) onward", "limitation": "Scarab-dependent", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Flies on scarab wings.", "source": "https://en.wikipedia.org/wiki/Jaime_Reyes", "continuity": "Blue Beetle (2006–09) onward", "limitation": "Scarab-dependent", "audit": "2026-11-r2"},
  ],
  "dc:Red Tornado": [
    {"tag": "tech", "tags": ["robot-or-ai"], "kind": "robot-or-ai", "feat": "An android built by T. O. Morrow who rebelled and joined the Justice League.", "source": "https://en.wikipedia.org/wiki/Red_Tornado", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Generates cyclone winds to fly.", "source": "https://en.wikipedia.org/wiki/Red_Tornado", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Captain Atom": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies on quantum-field energy; led Justice League Europe (1989).", "source": "https://en.wikipedia.org/wiki/Captain_Atom", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
    {"tag": "tech", "tags": ["powered-armor"], "kind": "powered-armor", "feat": "The Captain Atom Project bonded an alien Dilustel shell to Nathaniel Adam. The engineered protective coating contains and channels his quantum energy; he relies on that armor to function safely.", "source": "https://dc.fandom.com/wiki/Nathaniel_Adam_(New_Earth)", "continuity": "DC mainline comics (Nathaniel Adam)", "audit": "2026-11-owner-ruling", "policyRuling": "owner-ruled 2026-11-11 (Garrett): the engineered Dilustel protective containment armor qualifies for Tech Titans under the standing armor policy. This settles eligibility only; it does not verify the feat. Source verification stays open until a specific comic issue or official primary reference is pinned."},
  ],
  "dc:Supergirl (Kara Zor-El)": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies unaided as a Kryptonian under a yellow sun.", "source": "https://en.wikipedia.org/wiki/Supergirl_(Kara_Zor-El)", "continuity": "DC mainline comics", "limitation": "Kryptonite and red-sun weaknesses", "audit": "2026-11-r2"},
    {"tag": "ice", "tags": ["ice-control"], "kind": "ice-control", "feat": "Kryptonian freeze breath.", "source": "https://en.wikipedia.org/wiki/Supergirl_(Kara_Zor-El)", "continuity": "DC mainline comics", "limitation": "Depends on yellow-sun energy", "audit": "2026-11-r2"},
  ],
  "dc:Power Girl": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies unaided as Earth-2's Kryptonian.", "source": "https://en.wikipedia.org/wiki/Power_Girl", "continuity": "DC mainline comics", "limitation": "Kryptonite and red-sun weaknesses", "audit": "2026-11-r2"},
  ],
  "dc:Starfire": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies by converting emotion and solar energy into flight.", "source": "https://en.wikipedia.org/wiki/Starfire_(Koriand%27r)", "continuity": "The New Teen Titans (1980) onward", "limitation": "Needs solar energy", "audit": "2026-11-r2"},
  ],
  "dc:Raven": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Levitates and flies.", "source": "https://en.wikipedia.org/wiki/Raven_(DC_Comics)", "continuity": "The New Teen Titans (1980) onward", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Sorceress who formed the Titans to fight her father Trigon (The New Teen Titans #1–2, 1980).", "source": "https://en.wikipedia.org/wiki/Raven_(DC_Comics)", "continuity": "The New Teen Titans (1980)", "limitation": "Must restrain Trigon's influence", "audit": "2026-11-r2"},
    {"tag": "psychic", "tags": ["telepathy"], "kind": "telepathy", "feat": "Empathic and telepathic sensing of others' minds.", "source": "https://en.wikipedia.org/wiki/Raven_(DC_Comics)", "continuity": "The New Teen Titans (1980) onward", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Teleports by enveloping herself in her raven-shaped soul-self.", "source": "https://en.wikipedia.org/wiki/Raven_(DC_Comics)", "continuity": "The New Teen Titans (1980) onward", "audit": "2026-11-r2"},
    {"tag": "healing", "tags": ["heals-others"], "kind": "heals-others", "feat": "Heals others by absorbing their wounds empathically.", "source": "https://en.wikipedia.org/wiki/Raven_(DC_Comics)", "continuity": "The New Teen Titans (1980) onward", "limitation": "She takes on the pain herself", "audit": "2026-11-r2"},
  ],
  "dc:Beast Boy": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies by shifting into bird forms.", "source": "https://en.wikipedia.org/wiki/Beast_Boy", "continuity": "DC mainline comics", "limitation": "Only in animal forms", "audit": "2026-11-r2"},
    {"tag": "aquatic", "tags": ["swimmer", "water-breathing"], "kind": "swimmer", "feat": "Swims and breathes underwater in fish and whale forms.", "source": "https://en.wikipedia.org/wiki/Beast_Boy", "continuity": "DC mainline comics", "limitation": "Only in animal forms", "audit": "2026-11-r2"},
    {"tag": "giants", "tags": ["size-change"], "kind": "size-change", "feat": "Becomes enormous animals such as elephants and whales.", "source": "https://en.wikipedia.org/wiki/Beast_Boy", "continuity": "DC mainline comics", "limitation": "Limited to animal forms", "audit": "2026-11-r2"},
  ],
  "dc:Catwoman": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "feat": "A professional cat burglar who repeatedly slips past Gotham's security to steal jewels, beginning in Batman: Year One (1987).", "source": "https://en.wikipedia.org/wiki/Catwoman", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Lucius Fox": [
    {"tag": "tech", "tags": ["inventor"], "kind": "inventor", "feat": "Engineering genius who designs much of Batman's equipment at Wayne Enterprises.", "source": "https://en.wikipedia.org/wiki/Lucius_Fox", "continuity": "DC mainline comics", "limitation": "No combat powers", "audit": "2026-11-r2"},
  ],
  "dc:Lex Luthor": [
    {"tag": "tech", "tags": ["powered-armor", "inventor"], "kind": "powered-armor", "feat": "Fights in a powered warsuit of his own design.", "source": "https://en.wikipedia.org/wiki/Lex_Luthor", "continuity": "DC mainline comics", "limitation": "Ordinary human outside the armor", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Flies in his warsuit.", "source": "https://en.wikipedia.org/wiki/Lex_Luthor", "continuity": "DC mainline comics", "limitation": "Armor-dependent", "audit": "2026-11-r2"},
  ],
  "dc:Darkseid": [
    {"tag": "teleport", "tags": ["portals"], "kind": "portals", "feat": "Travels and invades through Boom Tubes; conquered Earth in Final Crisis (2008).", "source": "https://en.wikipedia.org/wiki/Darkseid", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Doomsday": [
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "Engineered on Krypton through repeated death and revival; returns from death adapted to what killed him after Superman #75 (1993).", "source": "https://en.wikipedia.org/wiki/Doomsday_(DC_Comics)", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Brainiac": [
    {"tag": "tech", "tags": ["robot-or-ai"], "kind": "robot-or-ai", "feat": "A Coluan artificial intelligence that operates through robotic bodies; stole Kandor in Action Comics #242 (1958).", "source": "https://en.wikipedia.org/wiki/Brainiac_(character)", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:General Zod": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies unaided as a Kryptonian under a yellow sun.", "source": "https://en.wikipedia.org/wiki/General_Zod", "continuity": "DC mainline comics", "limitation": "Kryptonite and red-sun weaknesses", "audit": "2026-11-r2"},
  ],
  "dc:Bizarro": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies unaided like Superman.", "source": "https://en.wikipedia.org/wiki/Bizarro", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "Breathes flame, the reverse of Superman's freeze breath.", "source": "https://en.wikipedia.org/wiki/Bizarro", "continuity": "DC mainline comics (e.g. Escape from Bizarro World, 2007–08)", "audit": "2026-11-r2"},
    {"tag": "ice", "tags": ["ice-control"], "kind": "ice-control", "feat": "Freeze vision, the reverse of Superman's heat vision.", "source": "https://en.wikipedia.org/wiki/Bizarro", "continuity": "DC mainline comics (e.g. Escape from Bizarro World, 2007–08)", "audit": "2026-11-r2"},
  ],
  "dc:Deathstroke": [
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "His super-soldier enhancement includes an accelerated healing factor.", "source": "https://en.wikipedia.org/wiki/Deathstroke", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Sinestro": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Flies with his yellow power ring; led the Sinestro Corps War (2007).", "source": "https://en.wikipedia.org/wiki/Sinestro", "continuity": "DC mainline comics", "limitation": "Ring must be recharged", "audit": "2026-11-r2"},
  ],
  "dc:Atrocitus": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Flies with his Red Lantern ring.", "source": "https://en.wikipedia.org/wiki/Atrocitus", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Performs blood-magic rituals; founded the Red Lanterns in Final Crisis: Rage of the Red Lanterns (2008).", "source": "https://en.wikipedia.org/wiki/Atrocitus", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Larfleeze": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Flies with the Orange Lantern ring.", "source": "https://en.wikipedia.org/wiki/Larfleeze", "continuity": "Green Lantern: Agent Orange (2009)", "audit": "2026-11-r2"},
  ],
  "dc:Saint Walker": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Flies with his Blue Lantern ring.", "source": "https://en.wikipedia.org/wiki/Saint_Walker", "continuity": "Green Lantern (2008–09)", "audit": "2026-11-r2"},
    {"tag": "healing", "tags": ["heals-others"], "kind": "heals-others", "feat": "Blue Lantern rings can heal others' wounds.", "source": "https://en.wikipedia.org/wiki/Saint_Walker", "continuity": "Green Lantern (2008–09)", "limitation": "Ring-dependent", "audit": "2026-11-r2"},
  ],
  "dc:Black Manta": [
    {"tag": "tech", "tags": ["powered-armor"], "kind": "powered-armor", "feat": "Pressurized armored suit with optic blasts; killed Arthur Jr. in Adventure Comics #452 (1977).", "source": "https://en.wikipedia.org/wiki/Black_Manta", "continuity": "DC mainline comics", "limitation": "Ordinary human outside the suit", "audit": "2026-11-r2"},
    {"tag": "aquatic", "tags": ["swimmer"], "kind": "swimmer", "feat": "Operates and fights in the deep ocean inside his suit.", "source": "https://en.wikipedia.org/wiki/Black_Manta", "continuity": "DC mainline comics", "limitation": "Suit-dependent", "audit": "2026-11-r2"},
  ],
  "dc:Ocean Master": [
    {"tag": "aquatic", "tags": ["water-breathing"], "kind": "water-breathing", "feat": "An Atlantean warrior-king in modern continuity; led Atlantis against the surface in Throne of Atlantis (2012–13).", "source": "https://en.wikipedia.org/wiki/Ocean_Master", "continuity": "New 52 onward", "limitation": "Earlier versions were human", "audit": "2026-11-r2"},
  ],
  "dc:Circe": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Immortal sorceress who transforms people into animals; masterminded War of the Gods (1991).", "source": "https://en.wikipedia.org/wiki/Circe_(DC_Comics)", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Giganta": [
    {"tag": "giants", "tags": ["size-change"], "kind": "size-change", "feat": "Grows to towering giant size; Wonder Woman foe since Wonder Woman #9 (1944).", "source": "https://en.wikipedia.org/wiki/Giganta", "continuity": "DC mainline comics", "limitation": "Strength scales with size", "audit": "2026-11-r2"},
  ],
  "dc:Solomon Grundy": [
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "Returns from death again and again since All-American Comics #61 (1944).", "source": "https://en.wikipedia.org/wiki/Solomon_Grundy_(character)", "continuity": "DC mainline comics", "limitation": "Mind changes with each return", "audit": "2026-11-r2"},
  ],
  "dc:Mr. Freeze": [
    {"tag": "tech", "tags": ["powered-armor"], "kind": "powered-armor", "feat": "Lives in a refrigerated armored suit.", "source": "https://en.wikipedia.org/wiki/Mr._Freeze", "continuity": "DC mainline comics", "limitation": "Must stay at sub-zero temperatures", "audit": "2026-11-r2"},
    {"tag": "ice", "tags": ["ice-weapon"], "kind": "ice-weapon", "feat": "His freeze gun encases targets in ice.", "source": "https://en.wikipedia.org/wiki/Mr._Freeze", "continuity": "DC mainline comics", "limitation": "Weapon-dependent", "audit": "2026-11-r2"},
  ],
  "dc:Clayface": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "shape-shifting impersonation", "stealthMode": "undercover", "feat": "Matt Hagen poses as wealthy Gotham civilians to scout his crimes, and Nightwing and Red Hood find Preston Payne impersonating Red Hood and Batman.", "scene": "DC comics: Hagen's society impersonations; Payne impersonates Red Hood and Batman", "source": "https://en.wikipedia.org/wiki/Clayface", "continuity": "DC mainline comics", "limitation": "Undercover identity, not a scene of moving unseen", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "audit": "2026-12"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "Reforms his living-clay body after damage.", "source": "https://en.wikipedia.org/wiki/Clayface", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Killer Croc": [
    {"tag": "aquatic", "tags": ["swimmer"], "kind": "swimmer", "feat": "Lurks and swims in Gotham's sewers and waterways.", "source": "https://en.wikipedia.org/wiki/Killer_Croc", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "His reptilian condition gives him regenerative healing.", "source": "https://en.wikipedia.org/wiki/Killer_Croc", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Superboy (Conner Kent)": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies unaided as a Kryptonian hybrid clone.", "source": "https://en.wikipedia.org/wiki/Superboy_(Kon-El)", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "telekinesis", "feat": "Tactile telekinesis: moves and breaks objects he touches by force of mind; debuted in Reign of the Supermen (1993).", "source": "https://en.wikipedia.org/wiki/Superboy_(Kon-El)", "continuity": "DC mainline comics", "limitation": "Requires contact", "audit": "2026-11-r2"},
    {"tag": "ice", "tags": ["ice-control"], "kind": "ice-control", "feat": "Ice (arctic) breath, the same freezing super-breath as Superman. It depends on the Superboy version; Conner Kent has it.", "source": "https://en.wikipedia.org/wiki/Conner_Kent", "continuity": "DC mainline comics", "verification": "owner-ruling", "ruling": "Owner ruling (GMAN, editing hub set-mxuxdeh9, 2026-12-19): Arctic / Ice Breath.", "audit": "2026-12-19"},
  ],
  "dc:Jon Kent": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies unaided as Superman's half-Kryptonian son.", "source": "https://en.wikipedia.org/wiki/Jon_Kent_(character)", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Krypto": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies unaided under a yellow sun; debuted in Adventure Comics #210 (1955).", "source": "https://en.wikipedia.org/wiki/Krypto", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Lobo": [
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "Regenerates from a single drop of blood.", "source": "https://en.wikipedia.org/wiki/Lobo_(DC_Comics)", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Etrigan": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Demonic sorcery; bound to Jason Blood since The Demon #1 (1972).", "source": "https://en.wikipedia.org/wiki/Etrigan_the_Demon", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "Breathes hellfire on his enemies, his signature attack since The Demon (1972).", "source": "https://en.wikipedia.org/wiki/Etrigan_the_Demon", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Trigon": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Interdimensional demon lord wielding demonic sorcery; overran Earth in The Terror of Trigon (1984–85).", "source": "https://en.wikipedia.org/wiki/Trigon", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Anti-Monitor": [
    {"tag":"teleport","tags":["teleports-others","dimensional-transport"],"kind":"spatial-manipulation","feat":"In Crisis on Infinite Earths #11–12, Anti-Monitor pulls the surviving Earth into the antimatter universe.","source":"https://www.comics.org/issue/2017071/?display=grid","continuity":"Crisis on Infinite Earths (1985–1986)","limitation":"Campaign eligibility for external dimensional transportation only; independent instantaneous self-teleportation is not established. Do not infer combat blink or evasion.","verification":"owner-ruling","ruling":"owner-ruled 2026-11-26: approved scoped Blink and Miss eligibility; limitations remain in force","audit":"2026-11-26"},
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Floats and flies through space in Crisis on Infinite Earths (1985–86).", "source": "https://en.wikipedia.org/wiki/Anti-Monitor", "continuity": "Crisis on Infinite Earths (1985–86)", "audit": "2026-11-r2"},
  ],
  "dc:The Spectre": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "The Spirit of God's Vengeance wields near-omnipotent supernatural power.", "source": "https://en.wikipedia.org/wiki/Spectre_(DC_Comics)", "continuity": "DC mainline comics", "limitation": "Bound to a human host", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies unaided as a ghostly spirit, as when he faced the Anti-Monitor at the dawn of time (Crisis on Infinite Earths #10, 1986).", "source": "https://en.wikipedia.org/wiki/Spectre_(DC_Comics)", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Appears wherever vengeance is due.", "source": "https://en.wikipedia.org/wiki/Spectre_(DC_Comics)", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Mister Mxyzptlk": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Fifth-dimensional imp whose reality-warping powers act as limitless magic; debuted in Superman #30 (1944).", "source": "https://en.wikipedia.org/wiki/Mister_Mxyzptlk", "continuity": "DC mainline comics", "limitation": "Sent home for 90 days if tricked into saying his name backward", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Appears and vanishes at will.", "source": "https://en.wikipedia.org/wiki/Mister_Mxyzptlk", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Doctor Manhattan": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Levitates and flies.", "source": "https://en.wikipedia.org/wiki/Doctor_Manhattan", "continuity": "Watchmen (1986–87); Doomsday Clock (2017–19)", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport", "teleports-others"], "kind": "self-teleport", "feat": "Teleports himself and others, including to Mars.", "source": "https://en.wikipedia.org/wiki/Doctor_Manhattan", "continuity": "Watchmen (1986–87)", "audit": "2026-11-r2"},
    {"tag": "giants", "tags": ["size-change"], "kind": "size-change", "feat": "Grows to giant size during the Vietnam War.", "source": "https://en.wikipedia.org/wiki/Doctor_Manhattan", "continuity": "Watchmen (1986–87)", "audit": "2026-11-r2"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "Reassembled his body after being disintegrated in the intrinsic-field accident.", "source": "https://en.wikipedia.org/wiki/Doctor_Manhattan", "continuity": "Watchmen (1986–87)", "audit": "2026-11-r2"},
  ],
  "dc:Lucifer Morningstar": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Angelic power that reshapes reality.", "source": "https://en.wikipedia.org/wiki/Lucifer_(DC_Comics)", "continuity": "The Sandman and Lucifer (Vertigo)", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Moves between realms at will.", "source": "https://en.wikipedia.org/wiki/Lucifer_(DC_Comics)", "continuity": "The Sandman and Lucifer (Vertigo)", "audit": "2026-11-r2"},
  ],
  "dc:Dream of the Endless": [
    {"tag": "magic", "tags": ["magic-item"], "kind": "magic-item", "feat": "Wields his helm, pouch of sand and ruby; won back his helm by out-thinking Choronzon in The Sandman #4 (1989).", "source": "https://en.wikipedia.org/wiki/Dream_(character)", "continuity": "The Sandman (Vertigo)", "limitation": "Weakened after his imprisonment", "audit": "2026-11-r2"},
  ],
  "dc:Death of the Endless": [
    {"tag": "magic", "tags": ["innate-magic"], "kind": "innate-magic", "feat": "At Dream's request, Death deliberately lets Hob Gadling live indefinitely. Hob still meets Dream centuries after their first encounter.", "scene": "The Sandman season 1, episode 6, The Sound of Her Wings: the 1389 tavern encounter and later reunions", "source": "https://www.netflix.com/tudum/articles/the-sandman-season-2-cast", "continuity": "Netflix's The Sandman (2022), adapting The Sandman #13", "limitation": "A discretionary reprieve from death. The scene establishes no combat attack.", "verification": "credible", "audit": "2026-12-arcane-assembly"},
  ],
  "dc:Static": [
    {"tag": "electric", "tags": ["electric-control"], "kind": "electric-control", "feat": "Generates and controls electricity and magnetism; debuted in Static #1 (Milestone, 1993).", "source": "https://en.wikipedia.org/wiki/Static_(DC_Comics)", "continuity": "Milestone / DC", "limitation": "Water can short his powers", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Flies by riding a magnetized metal disc.", "source": "https://en.wikipedia.org/wiki/Static_(DC_Comics)", "continuity": "Milestone / DC", "limitation": "Needs a metal disc", "audit": "2026-11-r2"},
  ],
  "dc:Black Lightning": [
    {"tag": "electric", "tags": ["electric-control"], "kind": "electric-control", "feat": "Generates and controls electricity; founding Outsider (1983).", "source": "https://en.wikipedia.org/wiki/Black_Lightning", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:King Shark": [
    {"tag": "aquatic", "tags": ["water-breathing"], "kind": "water-breathing", "feat": "Humanoid shark who breathes and swims underwater.", "source": "https://en.wikipedia.org/wiki/King_Shark", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "Rapid regenerative healing.", "source": "https://en.wikipedia.org/wiki/King_Shark", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "dc:Killer Frost": [
    {"tag": "ice", "tags": ["ice-control"], "kind": "ice-control", "feat": "Absorbs heat and projects ice and freezing blasts; Crystal Frost debuted in Firestorm #3 (1978).", "source": "https://en.wikipedia.org/wiki/Killer_Frost", "continuity": "DC mainline comics", "limitation": "Must absorb heat to survive", "audit": "2026-11-r2"},
  ],
  "dc:Captain Cold": [
    {"tag": "ice", "tags": ["ice-weapon"], "kind": "ice-weapon", "feat": "His cold gun slows molecular motion to freeze targets; debuted in Showcase #8 (1957).", "source": "https://en.wikipedia.org/wiki/Captain_Cold", "continuity": "DC mainline comics", "limitation": "Ordinary human without the gun", "audit": "2026-11-r2"},
    {"tag": "tech", "tags": ["gadgets"], "kind": "gadgets", "feat": "His cold gun slows molecular motion to freeze targets; debuted in Showcase #8 (1957).", "source": "https://en.wikipedia.org/wiki/Captain_Cold", "continuity": "DC mainline comics", "limitation": "Ordinary human without the gun", "audit": "2026-11-r2"},
  ],
  "dc:Gorilla Grodd": [
    {"tag": "psychic", "tags": ["telepathy", "mind-control"], "kind": "telepathy", "feat": "Telepathic gorilla who controls minds; debuted in The Flash #106 (1959).", "source": "https://en.wikipedia.org/wiki/Gorilla_Grodd", "continuity": "DC mainline comics", "limitation": "Strong-willed minds can resist", "audit": "2026-11-r2"},
  ],
  "dc:The Flash (Barry Allen)": [
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "Speed Force metabolism gives him accelerated healing.", "source": "https://en.wikipedia.org/wiki/Barry_Allen", "continuity": "DC mainline comics", "limitation": "Needs huge caloric intake", "audit": "2026-11-r2"},
  ],
  "dc:The Flash (Wally West)": [
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "Speed Force metabolism gives him accelerated healing.", "source": "https://en.wikipedia.org/wiki/Wally_West", "continuity": "DC mainline comics", "audit": "2026-11-r2"},
  ],
  "lotr:Frodo Baggins": [
    {"tag": "stealth", "tags": ["invisibility"], "kind": "invisibility", "feat": "Wears the One Ring to vanish, at the Prancing Pony (FotR I.9) and at Amon Hen (FotR II.10).", "source": "https://lotr.fandom.com/wiki/Frodo_Baggins", "continuity": "The Lord of the Rings", "limitation": "Only while wearing the Ring", "audit": "2026-11-r2"},
  ],
  "lotr:Bilbo Baggins": [
    {"tag": "stealth", "tags": ["invisibility"], "kind": "invisibility", "feat": "Uses the Ring to escape Gollum and the goblins (The Hobbit ch. 5) and to free the dwarves from the Elvenking's halls (ch. 9).", "source": "https://lotr.fandom.com/wiki/Bilbo_Baggins", "continuity": "The Hobbit", "limitation": "Only while wearing the Ring", "audit": "2026-11-r2"},
  ],
  "lotr:Gollum (Sméagol)": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "feat": "Shadows the Fellowship unseen from Moria down the Anduin (FotR II.6–9).", "source": "https://lotr.fandom.com/wiki/Gollum", "continuity": "The Lord of the Rings", "audit": "2026-11-r2"},
    {"tag": "aquatic", "tags": ["swimmer"], "kind": "swimmer", "feat": "Dives into the Forbidden Pool of Henneth Annûn to catch fish (TT IV.6).", "source": "https://lotr.fandom.com/wiki/Gollum", "continuity": "The Lord of the Rings", "audit": "2026-11-r2"},
  ],
  "lotr:Gandalf": [
    {"tag": "magic", "tags": ["spellcaster", "magic-item"], "kind": "spellcaster", "feat": "Wizard whose spells hold doors and break bridges, as at the Bridge of Khazad-dûm (FotR II.5). Bears Narya, the Ring of Fire (RotK Appendix B).", "source": "https://lotr.fandom.com/wiki/Gandalf", "continuity": "The Lord of the Rings", "limitation": "As an Istar, forbidden to match Sauron's power with power", "audit": "2026-11-r2"},
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "Sets trees and wolves alight with a spell of fire in Eregion (FotR II.4).", "source": "https://lotr.fandom.com/wiki/Gandalf", "continuity": "The Lord of the Rings", "audit": "2026-11-r2"},
  ],
  "lotr:Saruman": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Wizard and head of the Istari who imprisons Gandalf atop Orthanc (FotR II.2); his voice is a spellbinding power.", "source": "https://lotr.fandom.com/wiki/Saruman", "continuity": "The Lord of the Rings", "limitation": "Broken staff after TT III.10", "audit": "2026-11-r2"},
  ],
  "lotr:Radagast": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Istari wizard, master of shapes and changes of hue (Unfinished Tales, The Istari).", "source": "https://lotr.fandom.com/wiki/Radagast", "continuity": "Unfinished Tales", "audit": "2026-11-r2"},
  ],
  "lotr:Aragorn": [
    {"tag": "healing", "tags": ["heals-others"], "kind": "heals-others", "feat": "Heals Faramir, Éowyn and Merry with athelas in the Houses of Healing (RotK V.8).", "source": "https://en.wikipedia.org/wiki/Aragorn", "continuity": "The Lord of the Rings", "audit": "2026-11-r2"},
  ],
  "lotr:Elrond": [
    {"tag": "healing", "tags": ["heals-others"], "kind": "heals-others", "feat": "Removes the Morgul-blade splinter from Frodo and heals him (FotR II.1).", "source": "https://lotr.fandom.com/wiki/Elrond", "continuity": "The Lord of the Rings", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["magic-item"], "kind": "magic-item", "feat": "Bears Vilya, mightiest of the Three Rings (RotK Appendix B).", "source": "https://lotr.fandom.com/wiki/Elrond", "continuity": "The Lord of the Rings", "audit": "2026-11-r2"},
  ],
  "lotr:Galadriel": [
    {"tag": "magic", "tags": ["magic-item"], "kind": "magic-item", "feat": "Bears Nenya, the Ring of Adamant, that guards Lothlórien (FotR II.7).", "source": "https://lotr.fandom.com/wiki/Galadriel", "continuity": "The Lord of the Rings", "audit": "2026-11-r2"},
    {"tag": "psychic", "tags": ["telepathy"], "kind": "telepathy", "feat": "Speaks into the minds of the Fellowship (FotR II.7) and converses mind to mind with Elrond and Gandalf (RotK VI.6).", "source": "https://lotr.fandom.com/wiki/Galadriel", "continuity": "The Lord of the Rings", "audit": "2026-11-r2"},
  ],
  "lotr:Treebeard": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant-sized", "feat": "Described as at least fourteen feet tall (TT III.4).", "source": "https://lotr.fandom.com/wiki/Treebeard", "continuity": "The Lord of the Rings", "audit": "2026-11-r2"},
  ],
  "lotr:Sauron": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Overcame Finrod Felagund in a contest of songs of power (Silm. ch. 19) and forged the One Ring.", "source": "https://lotr.fandom.com/wiki/Sauron", "continuity": "The Silmarillion; The Lord of the Rings", "audit": "2026-11-r2"},
    {"tag": "psychic", "tags": ["telepathy"], "kind": "telepathy", "feat": "Dominates and speaks to minds through the palantíri, ensnaring Saruman and Denethor (RotK V.7).", "source": "https://lotr.fandom.com/wiki/Sauron", "continuity": "The Lord of the Rings", "limitation": "Works through the Seeing-stones", "audit": "2026-11-r2"},
  ],
  "lotr:Witch-king of Angmar": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "The sorcerer-king of Angmar breaks the Gate of Minas Tirith with words of power (RotK V.4).", "source": "https://lotr.fandom.com/wiki/Witch-king_of_Angmar", "continuity": "The Lord of the Rings", "audit": "2026-11-r2"},
    {"tag": "stealth", "tags": ["invisibility"], "kind": "invisibility", "feat": "A wraith whose body is invisible; only his robes and crown are seen.", "source": "https://lotr.fandom.com/wiki/Witch-king_of_Angmar", "continuity": "The Lord of the Rings", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["mount"], "kind": "mount", "feat": "Fights from a winged fell beast over the Pelennor Fields (RotK V.6). Owner ruling 2026-11-09: riders who fight from a flying mount count.", "source": "https://lotr.fandom.com/wiki/Witch-king_of_Angmar", "continuity": "The Lord of the Rings", "limitation": "Mount-dependent", "audit": "2026-11-r2"},
  ],
  "lotr:Khamûl the Easterling": [
    {"tag": "stealth", "tags": ["invisibility"], "kind": "invisibility", "feat": "A Ringwraith whose body is invisible; only his robes are seen.", "source": "https://lotr.fandom.com/wiki/Khamûl", "continuity": "The Lord of the Rings; Unfinished Tales", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["mount"], "kind": "mount", "feat": "The Nazgûl ride winged fell beasts in the War of the Ring (TT IV.3, RotK V.4). Owner ruling 2026-11-09: riders who fight from a flying mount count.", "source": "https://lotr.fandom.com/wiki/Khamûl", "continuity": "The Lord of the Rings", "limitation": "Mount-dependent", "audit": "2026-11-r2"},
  ],
  "lotr:Mouth of Sauron": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Described as great in sorcery when he meets the Captains of the West (RotK V.10).", "source": "https://lotr.fandom.com/wiki/Mouth_of_Sauron", "continuity": "The Lord of the Rings", "audit": "2026-11-r2"},
  ],
  "lotr:Durin's Bane": [
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "Wields a whip of flame and wreathes itself in fire at the Bridge of Khazad-dûm (FotR II.5).", "source": "https://lotr.fandom.com/wiki/Durin%27s_Bane", "continuity": "The Lord of the Rings", "audit": "2026-11-r2"},
  ],
  "lotr:Smaug": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies and burns Lake-town (The Hobbit ch. 14).", "source": "https://lotr.fandom.com/wiki/Smaug", "continuity": "The Hobbit", "audit": "2026-11-r2"},
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "Flies and burns Lake-town (The Hobbit ch. 14).", "source": "https://lotr.fandom.com/wiki/Smaug", "continuity": "The Hobbit", "audit": "2026-11-r2"},
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant-sized", "feat": "A great dragon who coils around Erebor's hoard (The Hobbit ch. 12).", "source": "https://lotr.fandom.com/wiki/Smaug", "continuity": "The Hobbit", "audit": "2026-11-r2"},
  ],
  "lotr:Gwaihir": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Great Eagle who carries Gandalf from Orthanc and from Zirakzigil (FotR II.2, TT III.5).", "source": "https://lotr.fandom.com/wiki/Gwaihir", "continuity": "The Lord of the Rings", "audit": "2026-11-r2"},
  ],
  "lotr:Thorondor": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Greatest of the Eagles, wingspan of thirty fathoms; rescued Maedhros from Thangorodrim (Silm. ch. 13).", "source": "https://lotr.fandom.com/wiki/Thorondor", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
  ],
  "lotr:Landroval": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Great Eagle who fights above the Black Gate and carries the hobbits from Mount Doom (RotK V.10, VI.4).", "source": "https://lotr.fandom.com/wiki/Landroval", "continuity": "The Lord of the Rings", "audit": "2026-11-r2"},
  ],
  "lotr:Beorn": [
    {"tag": "giants", "tags": ["size-change"], "kind": "size-change", "feat": "In bear shape at the Battle of Five Armies he seemed to have grown almost to giant-size in his wrath (The Hobbit ch. 18).", "source": "https://lotr.fandom.com/wiki/Beorn", "continuity": "The Hobbit", "limitation": "Only in bear form", "audit": "2026-11-r2"},
  ],
  "lotr:Morgoth (Melkor)": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Original Dark Lord whose power corrupts beings and lands (Silm. ch. 3).", "source": "https://lotr.fandom.com/wiki/Morgoth", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "Commands the fire of Thangorodrim and the Balrogs, spirits of fire (Silm. ch. 18).", "source": "https://lotr.fandom.com/wiki/Morgoth", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant-sized", "feat": "Comes forth to duel Fingolfin like a tower, iron-crowned (Silm. ch. 18).", "source": "https://lotr.fandom.com/wiki/Morgoth", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
  ],
  "lotr:Ungoliant": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "concealing darkness", "feat": "In The Silmarillion she shrouds herself and Melkor in impenetrable darkness so they evade the Valar as they come to the Two Trees, which she then drains.", "scene": "The Silmarillion, ch. 8 'Of the Darkening of Valinor'", "source": "https://en.wikipedia.org/wiki/Ungoliant", "continuity": "The Silmarillion (1977)", "audit": "2026-12"},
    {"tag": "giants", "tags": ["size-change"], "kind": "size-change", "feat": "Swells to a vast shape after draining the Two Trees (Silm. ch. 9).", "source": "https://lotr.fandom.com/wiki/Ungoliant", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
  ],
  "lotr:Oromë": [
    {"tag": "magic", "tags": ["magic-item"], "kind": "magic-item", "feat": "Oromë sounds Valaróma while riding through the unlit lands of Arda. The mountains echo and the shadows of evil flee.", "scene": "The Silmarillion, Quenta Silmarillion chapter 1, Of the Beginning of Days: Oromë's ride across Arda", "source": "https://martijn.coppoolse.com/books/paragraph/55380", "continuity": "Tolkien's The Silmarillion (1977)", "limitation": "The feat uses Valaróma. Melkor's servants regroup after Oromë passes.", "verification": "credible", "audit": "2026-12-arcane-assembly"},
  ],
  "lotr:Finrod Felagund": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Contested Sauron in a duel of songs of power (Silm. ch. 19).", "source": "https://en.wikipedia.org/wiki/Finrod_Felagund", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
  ],
  "lotr:Eärendil": [
    {"tag": "flight", "tags": ["pilot"], "kind": "pilot", "feat": "Sails the ship Vingilot through the heavens bearing a Silmaril; slew Ancalagon from the sky (Silm. ch. 24).", "source": "https://lotr.fandom.com/wiki/Eärendil", "continuity": "The Silmarillion", "limitation": "Ship-dependent", "audit": "2026-11-r2"},
  ],
  "lotr:Elwing": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Borne up by Ulmo in the form of a great white bird, she flies to Eärendil's ship (Silm. ch. 24).", "source": "https://lotr.fandom.com/wiki/Elwing", "continuity": "The Silmarillion", "limitation": "A form given by Ulmo", "audit": "2026-11-r2"},
  ],
  "lotr:Lúthien Tinúviel": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "disguise / infiltration", "feat": "In The Silmarillion she disguises herself as Sauron's vampire Thuringwethil to enter Angband, then sends Morgoth and his whole court into a deep sleep so the Silmaril can be cut from his crown.", "scene": "The Silmarillion, ch. 19 'Of Beren and Lúthien': the infiltration of Angband", "source": "https://en.wikipedia.org/wiki/Beren", "continuity": "The Silmarillion (1977)", "audit": "2026-12"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Sang Morgoth and his court to sleep in Angband (Silm. ch. 19).", "source": "https://lotr.fandom.com/wiki/Lúthien", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
    {"tag": "healing", "tags": ["heals-others"], "kind": "heals-others", "feat": "Healed Beren of Curufin's arrow wound (Silm. ch. 19).", "source": "https://lotr.fandom.com/wiki/Lúthien", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
  ],
  "lotr:Melian": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Her Girdle of enchantment kept Doriath unassailed for centuries (Silm. ch. 10).", "source": "https://lotr.fandom.com/wiki/Melian", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
  ],
  "lotr:Glaurung": [
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "Fire-drake who sacks Nargothrond with flame (Silm. ch. 21).", "source": "https://lotr.fandom.com/wiki/Glaurung", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
    {"tag": "psychic", "tags": ["mind-control"], "kind": "mind-control", "feat": "His spellbinding gaze enslaves Túrin's will and erases Nienor's memory (Silm. ch. 21).", "source": "https://lotr.fandom.com/wiki/Glaurung", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant-sized", "feat": "The great worm whose body spans the ravine of Cabed-en-Aras (Silm. ch. 21).", "source": "https://lotr.fandom.com/wiki/Glaurung", "continuity": "The Silmarillion", "limitation": "Wingless", "audit": "2026-11-r2"},
  ],
  "lotr:Ancalagon the Black": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Greatest of the winged dragons, coming forth with a storm of fire in the War of Wrath (Silm. ch. 24).", "source": "https://lotr.fandom.com/wiki/Ancalagon", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "Greatest of the winged dragons, coming forth with a storm of fire in the War of Wrath (Silm. ch. 24).", "source": "https://lotr.fandom.com/wiki/Ancalagon", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant-sized", "feat": "His fall broke the towers of Thangorodrim (Silm. ch. 24).", "source": "https://lotr.fandom.com/wiki/Ancalagon", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
  ],
  "lotr:Gothmog (Lord of Balrogs)": [
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "Lord of Balrogs, wielding a whip of flame (Silm. ch. 20, 23).", "source": "https://lotr.fandom.com/wiki/Gothmog_(Balrog)", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
  ],
  "lotr:Manwë": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "King of the Valar, lord of winds and the breath of Arda (Silm. Valaquenta).", "source": "https://lotr.fandom.com/wiki/Manwë", "continuity": "The Silmarillion", "limitation": "Valar powers are rarely called magic by Tolkien", "audit": "2026-11-r2"},
  ],
  "lotr:Varda (Elbereth)": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Kindled the stars before the awakening of the Elves (Silm. ch. 3).", "source": "https://lotr.fandom.com/wiki/Varda", "continuity": "The Silmarillion", "limitation": "Valar powers are rarely called magic by Tolkien", "audit": "2026-11-r2"},
  ],
  "lotr:Ulmo": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Lord of Waters who drew Tol Eressëa across the sea as an island-ship (Silm. ch. 5).", "source": "https://lotr.fandom.com/wiki/Ulmo", "continuity": "The Silmarillion", "limitation": "Valar powers are rarely called magic by Tolkien", "audit": "2026-11-r2"},
    {"tag": "aquatic", "tags": ["water-control"], "kind": "water-control", "feat": "Commands all waters and seas (Silm. Valaquenta).", "source": "https://lotr.fandom.com/wiki/Ulmo", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
  ],
  "lotr:Aulë": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Fashioned the Seven Fathers of the Dwarves (Silm. ch. 2).", "source": "https://lotr.fandom.com/wiki/Aulë", "continuity": "The Silmarillion", "limitation": "Valar powers are rarely called magic by Tolkien", "audit": "2026-11-r2"},
  ],
  "lotr:Yavanna": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Sang the Two Trees into being (Silm. ch. 1).", "source": "https://lotr.fandom.com/wiki/Yavanna", "continuity": "The Silmarillion", "limitation": "Valar powers are rarely called magic by Tolkien", "audit": "2026-11-r2"},
  ],
  "lotr:Námo (Mandos)": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Spoke the Doom of the Noldor at Araman (Silm. ch. 9).", "source": "https://lotr.fandom.com/wiki/Mandos", "continuity": "The Silmarillion", "limitation": "Valar powers are rarely called magic by Tolkien", "audit": "2026-11-r2"},
  ],
  "lotr:Vairë": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Weaves all things that have been in time into the tapestries of Mandos (Silm. Valaquenta).", "source": "https://lotr.fandom.com/wiki/Vairë", "continuity": "The Silmarillion", "limitation": "Valar powers are rarely called magic by Tolkien", "audit": "2026-11-r2"},
  ],
  "lotr:Irmo (Lórien)": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Master of visions and dreams (Silm. Valaquenta).", "source": "https://lotr.fandom.com/wiki/Irmo", "continuity": "The Silmarillion", "limitation": "Valar powers are rarely called magic by Tolkien", "audit": "2026-11-r2"},
  ],
  "lotr:Estë": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Valië of rest and healing (Silm. Valaquenta).", "source": "https://lotr.fandom.com/wiki/Estë", "continuity": "The Silmarillion", "limitation": "Valar powers are rarely called magic by Tolkien", "audit": "2026-11-r2"},
    {"tag": "healing", "tags": ["heals-others"], "kind": "heals-others", "feat": "Healer of hurts and of weariness (Silm. Valaquenta).", "source": "https://lotr.fandom.com/wiki/Estë", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
  ],
  "lotr:Nienna": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Her tears watered the mound of the Two Trees as Yavanna sang (Silm. ch. 1).", "source": "https://en.wikipedia.org/wiki/Nienna", "continuity": "The Silmarillion", "limitation": "Valar powers are rarely called magic by Tolkien", "audit": "2026-11-r2"},
    {"tag": "healing", "tags": ["heals-others"], "kind": "heals-others", "feat": "Brings strength to the spirit and turns sorrow to wisdom (Silm. Valaquenta).", "source": "https://en.wikipedia.org/wiki/Nienna", "continuity": "The Silmarillion", "limitation": "Spiritual healing, as with the owner's Echo ruling", "audit": "2026-11-r2"},
  ],
  "lotr:Vána": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Flowers spring up and birds sing at her coming (Silm. Valaquenta).", "source": "https://lotr.fandom.com/wiki/Vána", "continuity": "The Silmarillion", "limitation": "Valar powers are rarely called magic by Tolkien", "audit": "2026-11-r2"},
  ],
  "lotr:Ossë": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Rules the waves of the coasts and raised Númenor from the sea (Silm. Akallabêth).", "source": "https://lotr.fandom.com/wiki/Ossë", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
    {"tag": "aquatic", "tags": ["water-control"], "kind": "water-control", "feat": "Rules the waves of the coasts and raised Númenor from the sea (Silm. Akallabêth).", "source": "https://lotr.fandom.com/wiki/Ossë", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
  ],
  "lotr:Uinen": [
    {"tag": "aquatic", "tags": ["water-control"], "kind": "water-control", "feat": "Calms the seas and restrains Ossë's storms (Silm. Valaquenta).", "source": "https://lotr.fandom.com/wiki/Uinen", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Lady of the Seas whose power restrains Ossë's storms (Silm. Valaquenta).", "source": "https://lotr.fandom.com/wiki/Uinen", "continuity": "The Silmarillion", "limitation": "Maiar powers are rarely called magic by Tolkien", "audit": "2026-11-r2"},
  ],
  "lotr:Arien": [
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "A Maia spirit of fire, untouched by Melkor's heat (Silm. ch. 11).", "source": "https://en.wikipedia.org/wiki/Maiar", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["pilot"], "kind": "pilot", "feat": "Guides the vessel of the Sun across the heavens (Silm. ch. 11).", "source": "https://en.wikipedia.org/wiki/Maiar", "continuity": "The Silmarillion", "audit": "2026-11-r2"},
  ],
  "lotr:Tilion": [
    {"tag": "flight", "tags": ["pilot"], "kind": "pilot", "feat": "Steers the vessel of the Moon across the heavens (Silm. ch. 11).", "source": "https://lotr.fandom.com/wiki/Tilion", "continuity": "The Silmarillion", "limitation": "Wayward course", "audit": "2026-11-r2"},
  ],
  "harrypotter:Harry Potter": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Youngest House Seeker in a century; catches the Snitch on a broom (PS ch. 11).", "source": "https://harrypotter.fandom.com/wiki/Harry_Potter", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Drove off about a hundred Dementors with his Patronus (PoA ch. 21).", "source": "https://harrypotter.fandom.com/wiki/Harry_Potter", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "stealth", "tags": ["invisibility"], "kind": "invisibility", "feat": "Uses the Invisibility Cloak to move unseen through Hogwarts (PS ch. 12 onward).", "source": "https://harrypotter.fandom.com/wiki/Harry_Potter", "continuity": "Harry Potter novels", "limitation": "Cloak-dependent", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport", "teleports-others"], "kind": "self-teleport", "feat": "Apparates from Malfoy Manor to Shell Cottage carrying Griphook (DH ch. 23).", "source": "https://harrypotter.fandom.com/wiki/Harry_Potter", "continuity": "Harry Potter novels", "limitation": "From age 17", "audit": "2026-11-r2"},
  ],
  "harrypotter:Hermione Granger": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "undercover", "feat": "In Deathly Hallows she drinks Polyjuice Potion to pass as Ministry official Mafalda Hopkirk and infiltrate the Ministry of Magic, then uses it again to pose as Bellatrix Lestrange and get into Gringotts.", "scene": "Harry Potter and the Deathly Hallows (2007): Ministry infiltration; Gringotts break-in", "source": "https://harrypotter.fandom.com/wiki/Hermione_Granger", "continuity": "Harry Potter books and films", "limitation": "Polyjuice disguise; at Gringotts she is judged 'too polite' for Bellatrix", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "audit": "2026-12"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Brewed Polyjuice Potion in her second year (CoS ch. 10–12) and masters spells across every subject.", "source": "https://harrypotter.fandom.com/wiki/Hermione_Granger", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "Conjures portable bluebell flames, setting Snape's robes alight (PS ch. 11) and burning back Devil's Snare (PS ch. 16).", "source": "https://harrypotter.fandom.com/wiki/Hermione_Granger", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport", "teleports-others"], "kind": "self-teleport", "feat": "Apparates Harry and Ron from the wedding to Tottenham Court Road (DH ch. 9).", "source": "https://harrypotter.fandom.com/wiki/Hermione_Granger", "continuity": "Harry Potter novels", "limitation": "From age 17", "audit": "2026-11-r2"},
  ],
  "harrypotter:Ron Weasley": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Plays Keeper for Gryffindor on a broom (OotP ch. 19).", "source": "https://harrypotter.fandom.com/wiki/Ronald_Weasley", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Wizard who destroys Slytherin's locket Horcrux (DH ch. 19).", "source": "https://harrypotter.fandom.com/wiki/Ronald_Weasley", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Apparates back to Harry and Hermione's camp guided by the Deluminator (DH ch. 19).", "source": "https://harrypotter.fandom.com/wiki/Ronald_Weasley", "continuity": "Harry Potter novels", "limitation": "From age 17", "audit": "2026-11-r2"},
  ],
  "harrypotter:Albus Dumbledore": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Fought Voldemort to a standstill in the Ministry atrium (OotP ch. 36).", "source": "https://harrypotter.fandom.com/wiki/Albus_Dumbledore", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "Conjures a ring of fire that drives back the Inferi in the cave (HBP ch. 26).", "source": "https://harrypotter.fandom.com/wiki/Albus_Dumbledore", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "stealth", "tags": ["invisibility"], "kind": "invisibility", "feat": "Tells Harry he does not need a cloak to become invisible (PS ch. 12).", "source": "https://harrypotter.fandom.com/wiki/Albus_Dumbledore", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport", "teleports-others"], "kind": "self-teleport", "feat": "Side-along Apparates Harry to Budleigh Babberton (HBP ch. 4).", "source": "https://harrypotter.fandom.com/wiki/Albus_Dumbledore", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Lord Voldemort": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies unaided, without a broom, during the Battle of the Seven Potters (DH ch. 4).", "source": "https://harrypotter.fandom.com/wiki/Tom_Riddle", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Mastered the Dark Arts and created his Horcruxes (HBP ch. 23).", "source": "https://harrypotter.fandom.com/wiki/Tom_Riddle", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "psychic", "tags": ["telepathy", "mind-control"], "kind": "telepathy", "feat": "Legilimens who plants a false vision in Harry's mind to lure him to the Ministry (OotP ch. 34–37).", "source": "https://harrypotter.fandom.com/wiki/Tom_Riddle", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport", "teleports-others"], "kind": "self-teleport", "feat": "Disapparates from the Ministry atrium taking Bellatrix with him (OotP ch. 36).", "source": "https://harrypotter.fandom.com/wiki/Tom_Riddle", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Severus Snape": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies out of a Hogwarts window to escape McGonagall (DH ch. 30).", "source": "https://harrypotter.fandom.com/wiki/Severus_Snape", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Potions master and inventor of Sectumsempra and Levicorpus (HBP).", "source": "https://harrypotter.fandom.com/wiki/Severus_Snape", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "psychic", "tags": ["telepathy"], "kind": "telepathy", "feat": "Legilimens who reads Harry's memories during Occlumency lessons (OotP ch. 24).", "source": "https://harrypotter.fandom.com/wiki/Severus_Snape", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "feat": "Spent years as a double agent inside Voldemort's Death Eaters without detection (DH ch. 33).", "source": "https://harrypotter.fandom.com/wiki/Severus_Snape", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "healing", "tags": ["heals-others"], "kind": "heals-others", "feat": "Heals Draco's Sectumsempra wounds with a sung countercurse (HBP ch. 24).", "source": "https://harrypotter.fandom.com/wiki/Severus_Snape", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Apparates into the lane outside Malfoy Manor with Yaxley (DH ch. 1).", "source": "https://harrypotter.fandom.com/wiki/Severus_Snape", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Minerva McGonagall": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Animates Hogwarts' statues and suits of armor to defend the castle (DH ch. 30).", "source": "https://harrypotter.fandom.com/wiki/Minerva_McGonagall", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Rubeus Hagrid": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant-sized", "feat": "Half-giant described as almost twice as tall as a normal man (PS ch. 1).", "source": "https://harrypotter.fandom.com/wiki/Rubeus_Hagrid", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["pilot"], "kind": "pilot", "feat": "Flies Sirius Black's motorbike, bringing baby Harry to Privet Drive (PS ch. 1) and through the Battle of the Seven Potters (DH ch. 4).", "source": "https://harrypotter.fandom.com/wiki/Rubeus_Hagrid", "continuity": "Harry Potter novels", "limitation": "Vehicle-dependent", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Gives Dudley a pig's tail with his pink umbrella (PS ch. 4).", "source": "https://harrypotter.fandom.com/wiki/Rubeus_Hagrid", "continuity": "Harry Potter novels", "limitation": "Forbidden to do magic after his expulsion", "audit": "2026-11-r2"},
  ],
  "harrypotter:Sirius Black": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Duels Death Eaters at the Department of Mysteries (OotP ch. 35).", "source": "https://harrypotter.fandom.com/wiki/Sirius_Black", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Remus Lupin": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Teaches Harry the Patronus Charm (PoA ch. 12).", "source": "https://en.wikipedia.org/wiki/Remus_Lupin", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:James Potter": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Became an unregistered Animagus and co-created the Marauder's Map as a student (PoA ch. 18).", "source": "https://harrypotter.fandom.com/wiki/James_Potter_I", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "McGonagall calls him an excellent Quidditch player (PS ch. 9).", "source": "https://harrypotter.fandom.com/wiki/James_Potter_I", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
  ],
  "harrypotter:Lily Potter": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Her sacrificial protection made Voldemort's curse rebound (PS ch. 17); praised by Slughorn for Charms and Potions.", "source": "https://harrypotter.fandom.com/wiki/Lily_J._Potter", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Neville Longbottom": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Learned defensive spells in Dumbledore's Army and led the student resistance (DH ch. 29).", "source": "https://harrypotter.fandom.com/wiki/Neville_Longbottom", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Luna Lovegood": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Stuns Alecto Carrow in Ravenclaw Tower (DH ch. 29).", "source": "https://harrypotter.fandom.com/wiki/Luna_Lovegood", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Ginny Weasley": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Plays Chaser and Seeker for Gryffindor (OotP, HBP).", "source": "https://harrypotter.fandom.com/wiki/Ginevra_Weasley", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Known for her Bat-Bogey Hex; fought at the Department of Mysteries (OotP ch. 35).", "source": "https://harrypotter.fandom.com/wiki/Ginevra_Weasley", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Fred Weasley": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Gryffindor Beater; flies out of Hogwarts on his broom defying Umbridge (OotP ch. 29).", "source": "https://harrypotter.fandom.com/wiki/Fred_Weasley", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Inventor of magical joke products (Weasleys' Wizard Wheezes).", "source": "https://harrypotter.fandom.com/wiki/Fred_Weasley", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Apparates around the Burrow after passing his Apparition test (GoF ch. 5).", "source": "https://harrypotter.fandom.com/wiki/Fred_Weasley", "continuity": "Harry Potter novels", "limitation": "From age 17", "audit": "2026-11-r2"},
  ],
  "harrypotter:George Weasley": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Gryffindor Beater; flies out of Hogwarts on his broom defying Umbridge (OotP ch. 29).", "source": "https://harrypotter.fandom.com/wiki/George_Weasley", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Inventor of magical joke products (Weasleys' Wizard Wheezes).", "source": "https://harrypotter.fandom.com/wiki/George_Weasley", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Apparates around the Burrow after passing his Apparition test (GoF ch. 5).", "source": "https://harrypotter.fandom.com/wiki/George_Weasley", "continuity": "Harry Potter novels", "limitation": "From age 17", "audit": "2026-11-r2"},
  ],
  "harrypotter:Molly Weasley": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Kills Bellatrix Lestrange in a duel (DH ch. 36).", "source": "https://harrypotter.fandom.com/wiki/Molly_Weasley", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Arthur Weasley": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Enchanted a Ford Anglia to fly (CoS ch. 3).", "source": "https://harrypotter.fandom.com/wiki/Arthur_Weasley", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Percy Weasley": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Hexes Pius Thicknesse during the Battle of Hogwarts (DH ch. 31).", "source": "https://en.wikipedia.org/wiki/List_of_Harry_Potter_characters", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Bill Weasley": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Gringotts curse-breaker who fought at the Astronomy Tower (HBP ch. 29).", "source": "https://harrypotter.fandom.com/wiki/William_Weasley", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Charlie Weasley": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Wizard who handles dragons in Romania; helped bring dragons for the first Triwizard task (GoF ch. 19).", "source": "https://harrypotter.fandom.com/wiki/Charles_Weasley", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Former Gryffindor Seeker and captain, remembered as good enough to play for England (PS ch. 6).", "source": "https://harrypotter.fandom.com/wiki/Charles_Weasley", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
  ],
  "harrypotter:Draco Malfoy": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Plays Seeker for Slytherin (CoS ch. 7 onward).", "source": "https://en.wikipedia.org/wiki/Draco_Malfoy", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Repairs the Vanishing Cabinet to let Death Eaters into Hogwarts (HBP ch. 27).", "source": "https://en.wikipedia.org/wiki/Draco_Malfoy", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Lucius Malfoy": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Led the Death Eaters at the Department of Mysteries (OotP ch. 35).", "source": "https://harrypotter.fandom.com/wiki/Lucius_Malfoy", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Apparates to the graveyard with the Death Eaters when Voldemort summons them (GoF ch. 33).", "source": "https://harrypotter.fandom.com/wiki/Lucius_Malfoy", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Narcissa Malfoy": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Witch who binds Snape in an Unbreakable Vow (HBP ch. 2).", "source": "https://en.wikipedia.org/wiki/List_of_Harry_Potter_characters", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Bellatrix Lestrange": [
    {"tag":"teleport","tags":["self-teleport","magical-teleport"],"kind":"apparition","feat":"In Harry Potter and the Half-Blood Prince, chapter 2 (Spinner's End), Bellatrix independently Apparates beside the river after Narcissa.","source":"https://www.harrypotterstats.com/books/harry-potter-and-the-half-blood-prince/chapters/spinners-end/","continuity":"Harry Potter and the Half-Blood Prince (2005)","limitation":"Anti-Apparition enchantments can block travel.","verification":"owner-ruling","ruling":"owner-ruled 2026-11-26: approved scoped Blink and Miss eligibility; limitations remain in force","audit":"2026-11-26"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Kills Sirius Black in a duel (OotP ch. 35).", "source": "https://harrypotter.fandom.com/wiki/Bellatrix_Lestrange", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Rodolphus Lestrange": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Tortured the Longbottoms with the Cruciatus Curse (GoF ch. 30).", "source": "https://harrypotter.fandom.com/wiki/Rodolphus_Lestrange", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Barty Crouch Jr.": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Turns the Triwizard Cup into a Portkey (GoF ch. 35).", "source": "https://harrypotter.fandom.com/wiki/Bartemius_Crouch_Junior", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "feat": "Impersonates Alastor Moody at Hogwarts for a whole school year (GoF ch. 35).", "source": "https://harrypotter.fandom.com/wiki/Bartemius_Crouch_Junior", "continuity": "Harry Potter novels", "limitation": "Polyjuice-dependent", "audit": "2026-11-r2"},
  ],
  "harrypotter:Peter Pettigrew": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Blasted a street to fake his death and frame Sirius (PoA ch. 19).", "source": "https://harrypotter.fandom.com/wiki/Peter_Pettigrew", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "feat": "Hid for twelve years as the Weasleys' rat Scabbers (PoA ch. 19).", "source": "https://harrypotter.fandom.com/wiki/Peter_Pettigrew", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Regulus Black": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Young Death Eater who stole Slytherin's locket Horcrux (DH ch. 10).", "source": "https://harrypotter.fandom.com/wiki/Regulus_Black", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Dolores Umbridge": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Witch who casts a Patronus while wearing the locket Horcrux (DH ch. 13).", "source": "https://harrypotter.fandom.com/wiki/Dolores_Umbridge", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Kingsley Shacklebolt": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Duels Voldemort with McGonagall and Slughorn (DH ch. 36).", "source": "https://harrypotter.fandom.com/wiki/Kingsley_Shacklebolt", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Alastor Moody": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Veteran Auror whose magical eye sees through walls and cloaks.", "source": "https://harrypotter.fandom.com/wiki/Alastor_Moody", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Flies a broom with Mundungus Fletcher in the Battle of the Seven Potters (DH ch. 4–5).", "source": "https://harrypotter.fandom.com/wiki/Alastor_Moody", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
  ],
  "harrypotter:Nymphadora Tonks": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "disguise / covert operative", "stealthMode": "undercover", "feat": "Her Metamorphmagus disguises were 'invaluable for espionage': she works as an Order of the Phoenix covert operative inside the Ministry, and she disguises herself as an old woman to escort Harry to King's Cross.", "scene": "Harry Potter and the Order of the Phoenix (2003): Order covert work and disguised escort", "source": "https://harrypotter.fandom.com/wiki/Nymphadora_Tonks", "continuity": "Harry Potter books and films", "limitation": "Shape-shifting disguise, not invisibility", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "audit": "2026-12"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Metamorphmagus Auror who duels Death Eaters (OotP ch. 35).", "source": "https://harrypotter.fandom.com/wiki/Nymphadora_Tonks", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Flies Ron to safety on a broom in the Battle of the Seven Potters (DH ch. 4–5).", "source": "https://harrypotter.fandom.com/wiki/Nymphadora_Tonks", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
  ],
  "harrypotter:Aberforth Dumbledore": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Drives off Dementors in Hogsmeade with his goat Patronus (DH ch. 28).", "source": "https://harrypotter.fandom.com/wiki/Aberforth_Dumbledore", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Gellert Grindelwald": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "undercover", "feat": "In Fantastic Beasts and Where to Find Them he infiltrates MACUSA by taking on the identity of Percival Graves, the President's right-hand man, and mimics his personality and American accent well enough that Seraphina Picquery never suspects him.", "scene": "Fantastic Beasts and Where to Find Them (2016): poses as Percival Graves", "source": "https://harrypotter.fandom.com/wiki/Gellert_Grindelwald", "continuity": "Wizarding World: Fantastic Beasts (2016)", "limitation": "Undercover identity, not a scene of moving unseen", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "audit": "2026-12"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Ruled MACUSA in disguise as Percival Graves (FB1).", "source": "https://harrypotter.fandom.com/wiki/Gellert_Grindelwald", "continuity": "Fantastic Beasts films", "audit": "2026-11-r2"},
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "Rings his Paris rally with blue fire that consumes disloyal Aurors (CoG).", "source": "https://harrypotter.fandom.com/wiki/Gellert_Grindelwald", "continuity": "The Crimes of Grindelwald (2018)", "limitation": "Film continuity", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Apparates as Percival Graves in New York (FB1).", "source": "https://harrypotter.fandom.com/wiki/Gellert_Grindelwald", "continuity": "Fantastic Beasts and Where to Find Them (2016)", "limitation": "Film continuity", "audit": "2026-11-r2"},
  ],
  "harrypotter:Newt Scamander": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Magizoologist whose suitcase holds magically expanded habitats (FB1).", "source": "https://harrypotter.fandom.com/wiki/Newton_Scamander", "continuity": "Fantastic Beasts films", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport", "teleports-others"], "kind": "self-teleport", "feat": "Apparates himself and Jacob out of the bank in New York (FB1).", "source": "https://harrypotter.fandom.com/wiki/Newton_Scamander", "continuity": "Fantastic Beasts and Where to Find Them (2016)", "limitation": "Film continuity", "audit": "2026-11-r2"},
  ],
  "harrypotter:Tina Goldstein": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "MACUSA Auror who helps capture Grindelwald (FB1).", "source": "https://harrypotter.fandom.com/wiki/Porpentina_Goldstein", "continuity": "Fantastic Beasts films", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["teleports-others"], "kind": "teleports-others", "feat": "Side-along Apparates Newt and Jacob in New York (FB1).", "source": "https://harrypotter.fandom.com/wiki/Porpentina_Goldstein", "continuity": "Fantastic Beasts and Where to Find Them (2016)", "limitation": "Film continuity", "audit": "2026-11-r2"},
  ],
  "harrypotter:Queenie Goldstein": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Witch who runs her household with charms (FB1).", "source": "https://harrypotter.fandom.com/wiki/Queenie_Goldstein", "continuity": "Fantastic Beasts films", "audit": "2026-11-r2"},
    {"tag": "psychic", "tags": ["telepathy"], "kind": "telepathy", "feat": "Natural Legilimens who reads strangers' thoughts at a glance (FB1).", "source": "https://harrypotter.fandom.com/wiki/Queenie_Goldstein", "continuity": "Fantastic Beasts films", "limitation": "Overwhelmed by crowds", "audit": "2026-11-r2"},
  ],
  "harrypotter:Credence Barebone": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Splits a mountain with a single wand spell (CoG).", "source": "https://en.wikipedia.org/wiki/Fantastic_Beasts_and_Where_to_Find_Them_(film)", "continuity": "The Crimes of Grindelwald (2018)", "limitation": "Film continuity", "audit": "2026-11-r2"},
  ],
  "harrypotter:Leta Lestrange": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Holds off Grindelwald's blue fire to let her friends escape (CoG).", "source": "https://harrypotter.fandom.com/wiki/Leta_Lestrange", "continuity": "The Crimes of Grindelwald (2018)", "limitation": "Film continuity", "audit": "2026-11-r2"},
  ],
  "harrypotter:Theseus Scamander": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Head Auror who fights Grindelwald's blue fire (CoG).", "source": "https://harrypotter.fandom.com/wiki/Theseus_Scamander", "continuity": "The Crimes of Grindelwald (2018)", "limitation": "Film continuity", "audit": "2026-11-r2"},
  ],
  "harrypotter:Yusuf Kama": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Wizard bound by an Unbreakable Vow who pursues Credence across Paris (CoG).", "source": "https://harrypotter.fandom.com/wiki/Yusuf_Kama", "continuity": "The Crimes of Grindelwald (2018)", "limitation": "Film continuity", "audit": "2026-11-r2"},
  ],
  "harrypotter:Dobby": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Blasts Lucius Malfoy down a staircase with wandless magic (CoS ch. 18).", "source": "https://harrypotter.fandom.com/wiki/Dobby", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport", "teleports-others"], "kind": "self-teleport", "feat": "Apparates Luna, Dean, Ollivander and Griphook out of Malfoy Manor (DH ch. 23).", "source": "https://harrypotter.fandom.com/wiki/Dobby", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "feat": "Secretly tails Draco Malfoy around Hogwarts on Harry's orders (HBP ch. 19).", "source": "https://harrypotter.fandom.com/wiki/Dobby", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Kreacher": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "House-elf magic that escapes Voldemort's Inferi cave (DH ch. 10).", "source": "https://harrypotter.fandom.com/wiki/Kreacher", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Disapparates out of the Inferi cave (DH ch. 10).", "source": "https://harrypotter.fandom.com/wiki/Kreacher", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "feat": "Secretly tails Draco Malfoy around Hogwarts on Harry's orders (HBP ch. 19).", "source": "https://harrypotter.fandom.com/wiki/Kreacher", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Filius Flitwick": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Defeats the Death Eater Dolohov in the final battle (DH ch. 36).", "source": "https://harrypotter.fandom.com/wiki/Filius_Flitwick", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Pomona Sprout": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Herbology professor who raised the Mandrakes that cured the Basilisk's victims (CoS ch. 18).", "source": "https://harrypotter.fandom.com/wiki/Pomona_Sprout", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Horace Slughorn": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Duels Voldemort with McGonagall and Kingsley (DH ch. 36).", "source": "https://harrypotter.fandom.com/wiki/Horace_Slughorn", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Sybill Trelawney": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Seer who spoke the prophecy about Harry and Voldemort (OotP ch. 37).", "source": "https://harrypotter.fandom.com/wiki/Sybill_Trelawney", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Gilderoy Lockhart": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Uses Memory Charms to steal other wizards' deeds (CoS ch. 16).", "source": "https://harrypotter.fandom.com/wiki/Gilderoy_Lockhart", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Quirinus Quirrell": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Lets a troll into Hogwarts and jinxes Harry's broom (PS ch. 10–11).", "source": "https://harrypotter.fandom.com/wiki/Quirinus_Quirrell", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Madam Poppy Pomfrey": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Regrows all the bones in Harry's arm overnight (CoS ch. 10).", "source": "https://en.wikipedia.org/wiki/List_of_Harry_Potter_characters", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "healing", "tags": ["heals-others"], "kind": "heals-others", "feat": "Regrows all the bones in Harry's arm overnight (CoS ch. 10).", "source": "https://en.wikipedia.org/wiki/List_of_Harry_Potter_characters", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Madam Hooch": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Teaches first-years to fly brooms and referees Quidditch from the air (PS ch. 9, 11). Owner ruling: broom flyers count for Skyborne.", "source": "https://en.wikipedia.org/wiki/List_of_Harry_Potter_characters", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "role-based", "feat": "Hogwarts staff witch (PS ch. 9).", "source": "https://en.wikipedia.org/wiki/List_of_Harry_Potter_characters", "continuity": "Harry Potter novels", "limitation": "Role-based: no specific spell scene recorded", "audit": "2026-11-r2"},
  ],
  "harrypotter:Ollivander": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Master wandmaker who explains the Elder Wand's allegiance (DH ch. 24).", "source": "https://harrypotter.fandom.com/wiki/Garrick_Ollivander", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Rita Skeeter": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Witch journalist with a self-writing Quick-Quotes Quill (GoF).", "source": "https://harrypotter.fandom.com/wiki/Rita_Skeeter", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "feat": "Eavesdrops on Hogwarts as an unregistered beetle Animagus (GoF ch. 37).", "source": "https://harrypotter.fandom.com/wiki/Rita_Skeeter", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Cho Chang": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Plays Seeker for Ravenclaw (PoA ch. 13).", "source": "https://harrypotter.fandom.com/wiki/Cho_Chang", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Learns defensive spells in Dumbledore's Army (OotP ch. 18).", "source": "https://harrypotter.fandom.com/wiki/Cho_Chang", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Cedric Diggory": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Plays Seeker and captains Hufflepuff (PoA ch. 9).", "source": "https://harrypotter.fandom.com/wiki/Cedric_Diggory", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Transfigures a rock into a dog to distract his dragon (GoF ch. 20).", "source": "https://harrypotter.fandom.com/wiki/Cedric_Diggory", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Fleur Delacour": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Charms her dragon into a trance in the first task (GoF ch. 20).", "source": "https://en.wikipedia.org/wiki/List_of_Harry_Potter_characters", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Viktor Krum": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Catches the Snitch in the 1994 Quidditch World Cup final (GoF ch. 8).", "source": "https://harrypotter.fandom.com/wiki/Viktor_Krum", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
  ],
  "harrypotter:Madame Maxime": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant-sized", "feat": "As tall as Hagrid (GoF ch. 15).", "source": "https://harrypotter.fandom.com/wiki/Olympe_Maxime", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "role-based", "feat": "Headmistress of the Beauxbatons Academy of Magic (GoF ch. 15).", "source": "https://harrypotter.fandom.com/wiki/Olympe_Maxime", "continuity": "Harry Potter novels", "limitation": "Role-based: no specific spell scene recorded", "audit": "2026-11-r2"},
  ],
  "harrypotter:Oliver Wood": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Gryffindor Keeper and captain who recruited Harry (PS ch. 9).", "source": "https://harrypotter.fandom.com/wiki/Oliver_Wood", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
  ],
  "harrypotter:Dean Thomas": [
    {"tag": "flight", "tags": ["powered-flight"], "kind": "powered-flight", "feat": "Plays Chaser for Gryffindor in his sixth year (HBP).", "source": "https://harrypotter.fandom.com/wiki/Dean_Thomas", "continuity": "Harry Potter novels", "limitation": "Broom-dependent", "audit": "2026-11-r2"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Learns defensive spells in Dumbledore's Army (OotP ch. 18).", "source": "https://harrypotter.fandom.com/wiki/Dean_Thomas", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Vincent Crabbe": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Casts Fiendfyre in the Room of Requirement (DH ch. 31).", "source": "https://harrypotter.fandom.com/wiki/Vincent_Crabbe", "continuity": "Harry Potter novels", "limitation": "Could not control it", "audit": "2026-11-r2"},
  ],
  "harrypotter:Salazar Slytherin": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Hogwarts founder who built the Chamber of Secrets (CoS ch. 9).", "source": "https://harrypotter.fandom.com/wiki/Salazar_Slytherin", "continuity": "Harry Potter novels (legend)", "audit": "2026-11-r2"},
  ],
  "harrypotter:Peeves": [
    {"tag": "stealth", "tags": ["invisibility"], "kind": "invisibility", "feat": "Sneaks up on students while invisible (PS ch. 8).", "source": "https://harrypotter.fandom.com/wiki/Peeves", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Basilisk": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant-sized", "feat": "A giant serpent coiled through the Chamber of Secrets (CoS ch. 17).", "source": "https://harrypotter.fandom.com/wiki/Basilisk", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Aragog": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant-sized", "feat": "An Acromantula the size of a small elephant (CoS ch. 15).", "source": "https://en.wikipedia.org/wiki/List_of_Harry_Potter_characters", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Buckbeak": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Hippogriff who flies Sirius Black to freedom (PoA ch. 21).", "source": "https://en.wikipedia.org/wiki/List_of_Harry_Potter_characters", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Fawkes": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Phoenix who flies into the Chamber and heals Harry with its tears (CoS ch. 17).", "source": "https://harrypotter.fandom.com/wiki/Fawkes", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "healing", "tags": ["heals-others", "self-regeneration"], "kind": "heals-others", "feat": "Phoenix who flies into the Chamber and heals Harry with its tears (CoS ch. 17). Bursts into flame and is reborn from its ashes (CoS ch. 12).", "source": "https://harrypotter.fandom.com/wiki/Fawkes", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "teleport", "tags": ["teleports-others"], "kind": "teleports-others", "feat": "Carries Dumbledore away from the Ministry officials in a flash of fire (OotP ch. 27).", "source": "https://harrypotter.fandom.com/wiki/Fawkes", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Norbert (Norberta)": [
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "The hatchling Norwegian Ridgeback already breathes fire in Hagrid's hut (PS ch. 14).", "source": "https://harrypotter.fandom.com/wiki/Norberta", "continuity": "Harry Potter novels", "limitation": "Baseline is a hatchling", "audit": "2026-11-r2"},
  ],
  "harrypotter:Hungarian Horntail": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Chases Harry around the arena in the first task (GoF ch. 20).", "source": "https://harrypotter.fandom.com/wiki/Hungarian_Horntail", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "Chases Harry around the arena in the first task (GoF ch. 20).", "source": "https://harrypotter.fandom.com/wiki/Hungarian_Horntail", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant-sized", "feat": "A full-grown dragon guarding a clutch of eggs (GoF ch. 20).", "source": "https://harrypotter.fandom.com/wiki/Hungarian_Horntail", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Thestral": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies Harry and his friends to London (OotP ch. 33).", "source": "https://harrypotter.fandom.com/wiki/Thestral", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Hedwig": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Harry's owl who carries his letters (PS onward).", "source": "https://harrypotter.fandom.com/wiki/Hedwig", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Thunderbird (Frank)": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Spreads Obliviating rain over New York in flight (FB1).", "source": "https://harrypotter.fandom.com/wiki/Thunderbird", "continuity": "Fantastic Beasts and Where to Find Them (2016)", "limitation": "Film continuity", "audit": "2026-11-r2"},
  ],
  "harrypotter:Zouwu": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant-sized", "feat": "An elephant-sized magical beast (CoG).", "source": "https://harrypotter.fandom.com/wiki/Zouwu", "continuity": "The Crimes of Grindelwald (2018)", "limitation": "Film continuity", "audit": "2026-11-r2"},
  ],
  "harrypotter:Fluffy": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant-sized", "feat": "A monstrous dog filling the space between floor and ceiling (PS ch. 9).", "source": "https://en.wikipedia.org/wiki/Magical_creatures_in_Harry_Potter", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Seamus Finnigan": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Sets his feather alight in his first Charms lesson (PS ch. 10); stands with the student resistance (DH ch. 29).", "source": "https://harrypotter.fandom.com/wiki/Seamus_Finnigan", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Lavender Brown": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Learns defensive spells in Dumbledore's Army (OotP ch. 18).", "source": "https://en.wikipedia.org/wiki/List_of_Harry_Potter_characters", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Parvati Patil": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Learns defensive spells in Dumbledore's Army (OotP ch. 18).", "source": "https://en.wikipedia.org/wiki/List_of_Harry_Potter_characters", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Padma Patil": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Learns defensive spells in Dumbledore's Army (OotP ch. 18).", "source": "https://harrypotter.fandom.com/wiki/Padma_Patil", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Lee Jordan": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Learns defensive spells in Dumbledore's Army (OotP ch. 18).", "source": "https://en.wikipedia.org/wiki/List_of_Harry_Potter_characters", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Amelia Bones": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Put up a strong fight against Voldemort before he killed her (HBP ch. 1).", "source": "https://harrypotter.fandom.com/wiki/Amelia_Bones", "continuity": "Harry Potter novels", "audit": "2026-11-r2"},
  ],
  "harrypotter:Rufus Scrimgeour": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "role-based", "feat": "Former Head of the Auror Office (HBP ch. 1).", "source": "https://harrypotter.fandom.com/wiki/Rufus_Scrimgeour", "continuity": "Harry Potter novels", "limitation": "Role-based: no specific spell scene recorded", "audit": "2026-11-r2"},
  ],
  "harrypotter:Cornelius Fudge": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "role-based", "feat": "Wizard and Minister for Magic (PoA, GoF, OotP).", "source": "https://harrypotter.fandom.com/wiki/Cornelius_Fudge", "continuity": "Harry Potter novels", "limitation": "Role-based: no specific spell scene recorded", "audit": "2026-11-r2"},
  ],
  "harrypotter:Pius Thicknesse": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "role-based", "feat": "Wizard and Head of Magical Law Enforcement, later puppet Minister (DH ch. 11).", "source": "https://harrypotter.fandom.com/wiki/Pius_Thicknesse", "continuity": "Harry Potter novels", "limitation": "Role-based: no specific spell scene recorded", "audit": "2026-11-r2"},
  ],
  "harrypotter:Karkaroff": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "role-based", "feat": "Former Death Eater who taught the Dark Arts as Durmstrang headmaster (GoF ch. 30).", "source": "https://harrypotter.fandom.com/wiki/Igor_Karkaroff", "continuity": "Harry Potter novels", "limitation": "Role-based: no specific spell scene recorded", "audit": "2026-11-r2"},
  ],
  "harrypotter:Pansy Parkinson": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "role-based", "feat": "Hogwarts-trained Slytherin witch and Inquisitorial Squad member (OotP).", "source": "https://harrypotter.fandom.com/wiki/Pansy_Parkinson", "continuity": "Harry Potter novels", "limitation": "Role-based: no specific spell scene recorded", "audit": "2026-11-r2"},
  ],
  "harrypotter:Gregory Goyle": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "role-based", "feat": "Hogwarts-trained Slytherin wizard (DH ch. 31).", "source": "https://harrypotter.fandom.com/wiki/Gregory_Goyle", "continuity": "Harry Potter novels", "limitation": "Role-based: no specific spell scene recorded", "audit": "2026-11-r2"},
  ],
  "harrypotter:Godric Gryffindor": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "One of the four greatest witches and wizards of the age who founded Hogwarts (CoS ch. 9).", "source": "https://harrypotter.fandom.com/wiki/Godric_Gryffindor", "continuity": "Harry Potter novels (legend)", "audit": "2026-11-r2"},
  ],
  "harrypotter:Rowena Ravenclaw": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "One of the four greatest witches and wizards of the age who founded Hogwarts (CoS ch. 9).", "source": "https://harrypotter.fandom.com/wiki/Rowena_Ravenclaw", "continuity": "Harry Potter novels (legend)", "audit": "2026-11-r2"},
  ],
  "harrypotter:Helga Hufflepuff": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "One of the four greatest witches and wizards of the age who founded Hogwarts (CoS ch. 9).", "source": "https://harrypotter.fandom.com/wiki/Helga_Hufflepuff", "continuity": "Harry Potter novels (legend)", "audit": "2026-11-r2"},
  ],
};
/* Older-pool grants carried over from the pre-audit engine layers (CAMPAIGN_TAGS name list, research
   guides, roster descriptions, Pokémon typing, curated aerial list). Each was reviewed by Claude in
   2026-11 and recorded explicitly here, so the reviewed index no longer depends on running those
   name/keyword matchers. They are NOT source-linked evidence: characterAbilityProvenance() reports them
   as "carry-over" so the UI can distinguish them, and they are the next candidates for sourced records. */
const CHARACTER_ABILITY_CARRYOVER = Object.freeze([
  Object.freeze({"id": "mcu:Iron Man", "tag": "flight", "tags": ["powered-flight"], "origin": "name-list", "basis": "Flies in his repulsor-powered Iron Man armor (Iron Man, 2008 onward)"}),
  Object.freeze({"id": "mcu:Iron Man", "tag": "tech", "tags": ["powered-armor", "inventor"], "origin": "name-list", "basis": "Builds and wears the Iron Man armors (Iron Man, 2008 onward)"}),
  Object.freeze({"id": "mcu:Thor", "tag": "flight", "tags": ["powered-flight"], "origin": "name-list", "basis": "Flies by hurling and holding Mjolnir or Stormbreaker"}),
  Object.freeze({"id": "mcu:Thor", "tag": "electric", "tags": ["electric-control"], "origin": "name-list", "basis": "God of Thunder who summons and channels lightning (Thor: Ragnarok, 2017)"}),
  Object.freeze({"id": "mcu:Hulk", "tag": "healing", "tags": ["self-regeneration"], "origin": "name-list", "basis": "Gamma physiology regenerates wounds"}),
  Object.freeze({"id": "mcu:Hulk", "tag": "giants", "tags": ["giant-sized"], "origin": "name-list", "basis": "Hulk stands roughly 8 to 9 feet tall"}),
  Object.freeze({"id": "mcu:Kate Bishop", "tag": "tech", "tags": ["gadgets"], "origin": "research-guide", "basis": "improvised gadget use"}),
  Object.freeze({"id": "mcu:Doctor Strange", "tag": "flight", "tags": ["powered-flight"], "origin": "research-guide", "basis": "Cloak of Levitation", "source": "https://www.marvel.com/characters/doctor-strange-stephen-strange/on-screen"}),
  Object.freeze({"id": "mcu:Doctor Strange", "tag": "magic", "tags": ["spellcaster"], "origin": "name-list", "basis": "Sorcerer Supreme of the Mystic Arts"}),
  Object.freeze({"id": "mcu:Doctor Strange", "tag": "psychic", "tags": ["telekinesis"], "origin": "research-guide", "basis": "telekinesis", "source": "https://www.marvel.com/characters/doctor-strange-stephen-strange/on-screen"}),
  Object.freeze({"id": "mcu:Doctor Strange", "tag": "teleport", "tags": ["portals", "teleports-others"], "origin": "name-list", "basis": "Opens sling-ring portals for himself and others"}),
  Object.freeze({"id": "mcu:Black Panther", "tag": "tech", "tags": ["powered-armor"], "origin": "name-list", "basis": "Wears the vibranium nanotech Panther Habit"}),
  Object.freeze({"id": "mcu:Captain Marvel", "tag": "flight", "tags": ["natural-flight"], "origin": "name-list", "basis": "Flies unaided on cosmic energy"}),
  Object.freeze({"id": "mcu:Scarlet Witch", "tag": "flight", "tags": ["natural-flight"], "origin": "research-guide", "basis": "flight", "source": "https://www.marvel.com/characters/scarlet-witch-wanda-maximoff/"}),
  Object.freeze({"id": "mcu:Scarlet Witch", "tag": "magic", "tags": ["spellcaster"], "origin": "name-list", "basis": "Chaos-magic sorceress (WandaVision, Doctor Strange in the Multiverse of Madness)"}),
  Object.freeze({"id": "mcu:Scarlet Witch", "tag": "psychic", "tags": ["telekinesis", "mind-control"], "origin": "name-list", "basis": "Telekinesis and mind manipulation (Avengers: Age of Ultron)"}),
  Object.freeze({"id": "mcu:Scarlet Witch", "tag": "teleport", "tags": ["self-teleport"], "origin": "name-list", "basis": "Teleports with chaos magic (Doctor Strange in the Multiverse of Madness)"}),
  Object.freeze({"id": "mcu:Vision", "tag": "flight", "tags": ["natural-flight"], "origin": "name-list", "basis": "Flies unaided as a synthezoid"}),
  Object.freeze({"id": "mcu:Vision", "tag": "tech", "tags": ["robot-or-ai"], "origin": "name-list", "basis": "Synthezoid android created from Ultron's design and J.A.R.V.I.S."}),
  Object.freeze({"id": "mcu:Ant-Man", "tag": "giants", "tags": ["size-change"], "origin": "name-list", "basis": "Grows to Giant-Man size with Pym Particles (Captain America: Civil War)"}),
  Object.freeze({"id": "mcu:The Wasp", "tag": "flight", "tags": ["powered-flight"], "origin": "roster-description", "basis": "Shrinking, flying fighter"}),
  Object.freeze({"id": "mcu:Hank Pym", "tag": "tech", "tags": ["inventor"], "origin": "research-guide", "basis": "advanced technology"}),
  Object.freeze({"id": "mcu:Falcon", "tag": "flight", "tags": ["powered-flight"], "origin": "name-list", "basis": "Flies with the EXO-7 Falcon wing pack"}),
  Object.freeze({"id": "mcu:Falcon", "tag": "tech", "tags": ["gadgets"], "origin": "research-guide", "basis": "drones"}),
  Object.freeze({"id": "mcu:War Machine", "tag": "flight", "tags": ["powered-flight"], "origin": "name-list", "basis": "Flies in the War Machine armor"}),
  Object.freeze({"id": "mcu:War Machine", "tag": "tech", "tags": ["powered-armor"], "origin": "name-list", "basis": "Wears the War Machine powered armor"}),
  Object.freeze({"id": "mcu:Pepper Potts", "tag": "flight", "tags": ["powered-flight"], "origin": "research-guide", "basis": "Rescue armor flight"}),
  Object.freeze({"id": "mcu:Pepper Potts", "tag": "tech", "tags": ["powered-armor"], "origin": "roster-description", "basis": "Rescue armor, CEO"}),
  Object.freeze({"id": "mcu:Howard Stark", "tag": "tech", "tags": ["inventor"], "origin": "roster-description", "basis": "Inventor and industrialist"}),
  Object.freeze({"id": "mcu:Rocket", "tag": "tech", "tags": ["inventor", "gadgets"], "origin": "research-guide", "basis": "Engineering genius"}),
  Object.freeze({"id": "mcu:Groot", "tag": "healing", "tags": ["self-regeneration"], "origin": "name-list", "basis": "Regrows from a cutting after his death (Guardians of the Galaxy, 2014)"}),
  Object.freeze({"id": "mcu:Cosmo the Spacedog", "tag": "psychic", "tags": ["telekinesis", "telepathy"], "origin": "roster-description", "basis": "Telekinetic good girl"}),
  Object.freeze({"id": "mcu:Adam Warlock", "tag": "flight", "tags": ["natural-flight"], "origin": "research-guide", "basis": "Flight"}),
  Object.freeze({"id": "mcu:Shuri", "tag": "tech", "tags": ["inventor"], "origin": "name-list", "basis": "Wakanda's chief technologist who designs the Panther Habits"}),
  Object.freeze({"id": "mcu:Namor", "tag": "flight", "tags": ["natural-flight"], "origin": "roster-description", "basis": "King of Talokan, winged ankles"}),
  Object.freeze({"id": "mcu:Namor", "tag": "aquatic", "tags": ["water-breathing", "swimmer"], "origin": "name-list", "basis": "Talokan king who breathes and fights underwater (Wakanda Forever, 2022)"}),
  Object.freeze({"id": "mcu:Attuma", "tag": "aquatic", "tags": ["water-breathing", "swimmer"], "origin": "research-guide", "basis": "Talokan aquatic conditioning"}),
  Object.freeze({"id": "mcu:Ironheart", "tag": "flight", "tags": ["powered-flight"], "origin": "research-guide", "basis": "flight"}),
  Object.freeze({"id": "mcu:Ironheart", "tag": "tech", "tags": ["powered-armor", "inventor"], "origin": "name-list", "basis": "Builds and wears her own powered armor (Ironheart, 2025)"}),
  Object.freeze({"id": "mcu:Loki", "tag": "magic", "tags": ["spellcaster"], "origin": "name-list", "basis": "Sorcery, illusions and shape-shifting"}),
  Object.freeze({"id": "mcu:Loki", "tag": "teleport", "tags": ["self-teleport"], "origin": "name-list", "basis": "Teleports and travels by hidden paths between realms"}),
  Object.freeze({"id": "mcu:Odin", "tag": "magic", "tags": ["spellcaster"], "origin": "research-guide", "basis": "All-Father sorcery"}),
  Object.freeze({"id": "mcu:Hela", "tag": "healing", "tags": ["self-regeneration"], "origin": "research-guide", "basis": "regeneration"}),
  Object.freeze({"id": "mcu:Zeus", "tag": "electric", "tags": ["electric-control"], "origin": "roster-description", "basis": "God of Thunder (the other one)"}),
  Object.freeze({"id": "mcu:Ultron", "tag": "tech", "tags": ["robot-or-ai"], "origin": "name-list", "basis": "Artificial intelligence in robotic bodies (Avengers: Age of Ultron)"}),
  Object.freeze({"id": "mcu:Vulture", "tag": "flight", "tags": ["powered-flight"], "origin": "roster-description", "basis": "Winged salvage boss"}),
  Object.freeze({"id": "mcu:Mysterio", "tag": "tech", "tags": ["gadgets"], "origin": "research-guide", "basis": "Drone swarms"}),
  Object.freeze({"id": "mcu:Green Goblin", "tag": "flight", "tags": ["powered-flight"], "origin": "research-guide", "basis": "glider flight"}),
  Object.freeze({"id": "mcu:Doc Ock", "tag": "tech", "tags": ["cyborg"], "origin": "roster-description", "basis": "Four mechanical arms"}),
  Object.freeze({"id": "mcu:Electro", "tag": "electric", "tags": ["electric-control"], "origin": "roster-description", "basis": "Living lightning"}),
  Object.freeze({"id": "mcu:Sandman", "tag": "healing", "tags": ["self-regeneration"], "origin": "research-guide", "basis": "regeneration"}),
  Object.freeze({"id": "mcu:Whiplash", "tag": "electric", "tags": ["electric-weapon"], "origin": "roster-description", "basis": "Electric-whip engineer"}),
  Object.freeze({"id": "mcu:Whiplash", "tag": "tech", "tags": ["inventor", "gadgets"], "origin": "roster-description", "basis": "Electric-whip engineer"}),
  Object.freeze({"id": "mcu:Obadiah Stane", "tag": "flight", "tags": ["powered-flight"], "origin": "research-guide", "basis": "flight"}),
  Object.freeze({"id": "mcu:Kaecilius", "tag": "magic", "tags": ["spellcaster"], "origin": "roster-description", "basis": "Rogue sorcerer"}),
  Object.freeze({"id": "mcu:Kaecilius", "tag": "teleport", "tags": ["portals"], "origin": "research-guide", "basis": "Sling Ring portals"}),
  Object.freeze({"id": "mcu:Wong", "tag": "magic", "tags": ["spellcaster"], "origin": "name-list", "basis": "Master of the Mystic Arts and later Sorcerer Supreme"}),
  Object.freeze({"id": "mcu:Wong", "tag": "teleport", "tags": ["portals"], "origin": "research-guide", "basis": "Portal creation"}),
  Object.freeze({"id": "mcu:The Ancient One", "tag": "magic", "tags": ["spellcaster"], "origin": "roster-description", "basis": "Former Sorcerer Supreme"}),
  Object.freeze({"id": "mcu:The Ancient One", "tag": "teleport", "tags": ["portals"], "origin": "research-guide", "basis": "portals"}),
  Object.freeze({"id": "mcu:Mordo", "tag": "magic", "tags": ["spellcaster"], "origin": "roster-description", "basis": "Master of the mystic arts"}),
  Object.freeze({"id": "mcu:Mordo", "tag": "teleport", "tags": ["portals"], "origin": "research-guide", "basis": "Sling Ring portals"}),
  Object.freeze({"id": "mcu:Xu Wenwu", "tag": "flight", "tags": ["powered-flight"], "origin": "research-guide", "basis": "aerial propulsion"}),
  Object.freeze({"id": "mcu:She-Hulk", "tag": "healing", "tags": ["self-regeneration"], "origin": "name-list", "basis": "Gamma physiology heals her rapidly (She-Hulk: Attorney at Law)"}),
  Object.freeze({"id": "mcu:Moon Knight", "tag": "healing", "tags": ["self-regeneration"], "origin": "research-guide", "basis": "self-healing"}),
  Object.freeze({"id": "mcu:Agatha Harkness", "tag": "magic", "tags": ["spellcaster"], "origin": "name-list", "basis": "Witch who drains and casts magic (WandaVision; Agatha All Along)"}),
  Object.freeze({"id": "mcu:Ghost", "tag": "stealth", "tags": ["invisibility", "infiltration"], "origin": "name-list", "basis": "Phases intangibly and unseen to steal technology (Ant-Man and the Wasp)"}),
  Object.freeze({"id": "mcu:Ned Leeds", "tag": "teleport", "tags": ["portals"], "origin": "research-guide", "basis": "Computing and intermittent Sling Ring portals"}),
  Object.freeze({"id": "mcu:Ikaris", "tag": "flight", "tags": ["natural-flight"], "origin": "name-list", "basis": "Flies unaided as an Eternal (Eternals, 2021)"}),
  Object.freeze({"id": "mcu:Monica Rambeau", "tag": "flight", "tags": ["natural-flight", "pilot"], "origin": "roster-description", "basis": "Energy-absorbing pilot"}),
  Object.freeze({"id": "mcu:America Chavez", "tag": "teleport", "tags": ["portals", "teleports-others"], "origin": "name-list", "basis": "Punches star-shaped portals between universes, taking others with her"}),
  Object.freeze({"id": "mcu:Deadpool", "tag": "teleport", "tags": ["self-teleport"], "origin": "name-list", "basis": "Teleports with a time-travel/teleport belt (Deadpool & Wolverine)"}),
  Object.freeze({"id": "mcu:Deadpool", "tag": "healing", "tags": ["self-regeneration"], "origin": "name-list", "basis": "Healing factor regenerates even severed limbs"}),
  Object.freeze({"id": "mcu:Wolverine", "tag": "healing", "tags": ["self-regeneration"], "origin": "name-list", "basis": "Mutant healing factor"}),
  Object.freeze({"id": "mcu:Professor X", "tag": "psychic", "tags": ["telepathy"], "origin": "name-list", "basis": "World's most powerful telepath"}),
  Object.freeze({"id": "mcu:Sentry", "tag": "flight", "tags": ["natural-flight"], "origin": "research-guide", "basis": "flight"}),
  Object.freeze({"id": "mcu:Bill Foster", "tag": "giants", "tags": ["size-change"], "origin": "research-guide", "basis": "Former Goliath giant-size tech"}),
  Object.freeze({"id": "mcu:Jean Grey", "tag": "psychic", "tags": ["telepathy", "telekinesis"], "origin": "name-list", "basis": "Telepath and telekinetic"}),
  Object.freeze({"id": "mcu:Doctor Doom", "tag": "magic", "tags": ["spellcaster"], "origin": "roster-description", "basis": "Armored sorcerer-king of Latveria"}),
  Object.freeze({"id": "mcu:Doctor Doom", "tag": "tech", "tags": ["powered-armor", "inventor"], "origin": "roster-description", "basis": "Armored sorcerer-king of Latveria"}),
  Object.freeze({"id": "mcu:Mister Fantastic", "tag": "tech", "tags": ["inventor"], "origin": "research-guide", "basis": "scientific invention", "source": "https://www.marvel.com/movies/the-fantastic-four-first-steps"}),
  Object.freeze({"id": "mcu:Invisible Woman", "tag": "flight", "tags": ["powered-flight"], "origin": "research-guide", "basis": "flight via constructs", "source": "https://www.marvel.com/movies/the-fantastic-four-first-steps"}),
  Object.freeze({"id": "mcu:Invisible Woman", "tag": "stealth", "tags": ["invisibility"], "origin": "name-list", "basis": "Turns herself invisible (The Fantastic Four: First Steps)"}),
  Object.freeze({"id": "mcu:Human Torch", "tag": "flight", "tags": ["natural-flight"], "origin": "roster-description", "basis": "Flying plasma hothead"}),
  Object.freeze({"id": "mcu:Human Torch", "tag": "fire", "tags": ["fire-control"], "origin": "name-list", "basis": "Bursts into flame and hurls fire (The Fantastic Four: First Steps)"}),
  Object.freeze({"id": "mcu:The Thing", "tag": "flight", "tags": ["pilot"], "origin": "roster-description", "basis": "Rock-skinned brawler and ace pilot"}),
  Object.freeze({"id": "mcu:H.E.R.B.I.E.", "tag": "flight", "tags": ["powered-flight"], "origin": "research-guide", "basis": "Small hovering assistant robot", "source": "https://www.marvel.com/movies/the-fantastic-four-first-steps"}),
  Object.freeze({"id": "mcu:H.E.R.B.I.E.", "tag": "tech", "tags": ["robot-or-ai"], "origin": "roster-description", "basis": "The FF's robot babysitter"}),
  Object.freeze({"id": "mcu:Silver Surfer", "tag": "flight", "tags": ["powered-flight"], "origin": "name-list", "basis": "Flies on her cosmic surfboard"}),
  Object.freeze({"id": "mcu:Galactus", "tag": "giants", "tags": ["giant-sized"], "origin": "name-list", "basis": "Towering cosmic being many stories tall"}),
  Object.freeze({"id": "mcu:Franklin Richards", "tag": "healing", "tags": ["heals-others"], "origin": "research-guide", "basis": "spontaneous resurrection/healing", "source": "https://www.marvel.com/movies/the-fantastic-four-first-steps"}),
  Object.freeze({"id": "toons:Tweety", "tag": "flight", "tags": ["natural-flight"], "origin": "research-guide", "basis": "Small-body flight"}),
  Object.freeze({"id": "toons:Maui", "tag": "flight", "tags": ["natural-flight"], "origin": "research-guide", "basis": "aerial hawk transformation"}),
  Object.freeze({"id": "toons:Maui", "tag": "magic", "tags": ["magic-item"], "origin": "roster-description", "basis": "Demigod with a magic hook"}),
  Object.freeze({"id": "toons:Elsa", "tag": "magic", "tags": ["spellcaster"], "origin": "name-list", "basis": "Innate ice magic (Frozen, 2013)"}),
  Object.freeze({"id": "toons:Elsa", "tag": "ice", "tags": ["ice-control"], "origin": "name-list", "basis": "Creates ice palaces and snow at will (Frozen, 2013)"}),
  Object.freeze({"id": "toons:Frozone", "tag": "flight", "tags": ["glide"], "origin": "research-guide", "basis": "skating/flying along constructed surfaces"}),
  Object.freeze({"id": "toons:Frozone", "tag": "ice", "tags": ["ice-control"], "origin": "name-list", "basis": "Generates ice from moisture in the air (The Incredibles)"}),
  Object.freeze({"id": "toons:WALL-E", "tag": "tech", "tags": ["robot-or-ai"], "origin": "research-guide", "basis": "Robot durability"}),
  Object.freeze({"id": "toons:SpongeBob SquarePants", "tag": "aquatic", "tags": ["water-breathing", "swimmer"], "origin": "name-list", "basis": "Sea sponge who lives in Bikini Bottom under the sea"}),
  Object.freeze({"id": "toons:Patrick Star", "tag": "aquatic", "tags": ["water-breathing", "swimmer"], "origin": "name-list", "basis": "Starfish who lives under the sea in Bikini Bottom"}),
  Object.freeze({"id": "toons:Sandy Cheeks", "tag": "aquatic", "tags": ["swimmer"], "origin": "research-guide", "basis": "underwater suit technology"}),
  Object.freeze({"id": "toons:Mr. Krabs", "tag": "aquatic", "tags": ["water-breathing", "swimmer"], "origin": "name-list", "basis": "Crab who lives under the sea in Bikini Bottom"}),
  Object.freeze({"id": "toons:Optimus Prime", "tag": "tech", "tags": ["robot-or-ai"], "origin": "research-guide", "basis": "Cybertronian robot strength"}),
  Object.freeze({"id": "toons:Zuko", "tag": "fire", "tags": ["fire-control"], "origin": "name-list", "basis": "Firebender (Avatar: The Last Airbender)"}),
  Object.freeze({"id": "toons:Zuko", "tag": "electric", "tags": ["electric-control"], "origin": "research-guide", "basis": "lightning redirection", "source": "https://www.nick.com/fan-hub/avatar"}),
  Object.freeze({"id": "toons:Uncle Iroh", "tag": "electric", "tags": ["electric-control"], "origin": "research-guide", "basis": "lightning redirection", "source": "https://www.nick.com/fan-hub/avatar"}),
  Object.freeze({"id": "toons:Blossom", "tag": "flight", "tags": ["natural-flight"], "origin": "research-guide", "basis": "Extreme flight and speed"}),
  Object.freeze({"id": "toons:Bubbles", "tag": "flight", "tags": ["natural-flight"], "origin": "research-guide", "basis": "High-speed flight"}),
  Object.freeze({"id": "toons:Buttercup", "tag": "flight", "tags": ["natural-flight"], "origin": "research-guide", "basis": "High-speed flight"}),
  Object.freeze({"id": "toons:Professor Utonium", "tag": "tech", "tags": ["inventor"], "origin": "research-guide", "basis": "scientific invention"}),
  Object.freeze({"id": "toons:Mojo Jojo", "tag": "tech", "tags": ["inventor", "robot-or-ai"], "origin": "research-guide", "basis": "robot armies"}),
  Object.freeze({"id": "toons:Dexter", "tag": "tech", "tags": ["inventor", "gadgets"], "origin": "research-guide", "basis": "portable gadgets"}),
  Object.freeze({"id": "toons:Snoopy", "tag": "flight", "tags": ["pilot"], "origin": "roster-description", "basis": "Flying Ace"}),
  Object.freeze({"id": "toons:Rick Sanchez", "tag": "tech", "tags": ["inventor", "gadgets"], "origin": "research-guide", "basis": "gadgets and genius scientific foresight", "source": "https://www.adultswim.com/videos/rick-and-morty/rick-and-morty-prop-process"}),
  Object.freeze({"id": "toons:Rick Sanchez", "tag": "teleport", "tags": ["portals", "teleports-others"], "origin": "research-guide", "basis": "Portal gun", "source": "https://www.adultswim.com/videos/rick-and-morty/rick-and-morty-prop-process"}),
  Object.freeze({"id": "muppets:Thog", "tag": "giants", "tags": ["giant-sized"], "origin": "roster-description", "basis": "Huge blue monster"}),
  Object.freeze({"id": "muppets:Junior Gorg", "tag": "giants", "tags": ["giant-sized"], "origin": "roster-description", "basis": "Giant who chases Fraggles"}),
  Object.freeze({"id": "games:Zelda", "tag": "magic", "tags": ["spellcaster"], "origin": "name-list", "basis": "Uses magic such as Din's Fire and Nayru's Love (Super Smash Bros.)"}),
  Object.freeze({"id": "games:Samus Aran", "tag": "tech", "tags": ["powered-armor"], "origin": "name-list", "basis": "Fights in the Chozo Power Suit"}),
  Object.freeze({"id": "games:Pikachu", "tag": "electric", "tags": ["electric-control"], "origin": "name-list", "basis": "Electric-type Pokémon using Thunderbolt"}),
  Object.freeze({"id": "games:Mewtwo", "tag": "flight", "tags": ["natural-flight"], "origin": "name-list", "basis": "Levitates and flies by psychic power"}),
  Object.freeze({"id": "games:Mewtwo", "tag": "psychic", "tags": ["telekinesis", "telepathy"], "origin": "name-list", "basis": "Psychic-type that speaks telepathically and moves objects with its mind"}),
  Object.freeze({"id": "games:Mewtwo", "tag": "teleport", "tags": ["self-teleport"], "origin": "name-list", "basis": "Uses Teleport (Super Smash Bros.)"}),
  Object.freeze({"id": "games:Mewtwo", "tag": "healing", "tags": ["self-regeneration"], "origin": "name-list", "basis": "Learns Recover in Generation I"}),
  Object.freeze({"id": "games:Ness", "tag": "psychic", "tags": ["telekinesis", "telepathy"], "origin": "roster-description", "basis": "Psychic kid from EarthBound"}),
  Object.freeze({"id": "games:Master Chief", "tag": "tech", "tags": ["powered-armor"], "origin": "name-list", "basis": "Spartan-II in MJOLNIR powered armor (Halo)"}),
  Object.freeze({"id": "games:Spyro", "tag": "fire", "tags": ["fire-control"], "origin": "roster-description", "basis": "Purple fire-breathing dragon"}),
  Object.freeze({"id": "games:Solid Snake", "tag": "stealth", "tags": ["infiltration"], "origin": "name-list", "basis": "Infiltrates Shadow Moses alone and undetected (Metal Gear Solid, 1998)"}),
  Object.freeze({"id": "games:Raiden", "tag": "tech", "tags": ["cyborg"], "origin": "roster-description", "basis": "Cyborg ninja swordsman"}),
  Object.freeze({"id": "games:Sam Fisher", "tag": "stealth", "tags": ["infiltration"], "origin": "name-list", "basis": "Third Echelon infiltrator who moves through the shadows (Splinter Cell)"}),
  Object.freeze({"id": "games:Yennefer", "tag": "magic", "tags": ["spellcaster"], "origin": "roster-description", "basis": "Powerful sorceress"}),
  Object.freeze({"id": "games:Mega Man", "tag": "tech", "tags": ["robot-or-ai"], "origin": "name-list", "basis": "Robot built by Dr. Light"}),
  Object.freeze({"id": "games:Sub-Zero", "tag": "ice", "tags": ["ice-control"], "origin": "name-list", "basis": "Lin Kuei cryomancer who freezes opponents (Mortal Kombat)"}),
  Object.freeze({"id": "games:Raiden (MK)", "tag": "electric", "tags": ["electric-control"], "origin": "roster-description", "basis": "Thunder god, Earthrealm protector"}),
  Object.freeze({"id": "pokemon:Charmander", "tag": "fire", "tags": ["fire-control"], "origin": "name-list", "basis": "Fire-type; learns Ember in Generation I"}),
  Object.freeze({"id": "pokemon:Charmeleon", "tag": "fire", "tags": ["fire-control"], "origin": "name-list", "basis": "Fire-type; learns Ember and Flamethrower in Generation I"}),
  Object.freeze({"id": "pokemon:Charizard", "tag": "flight", "tags": ["natural-flight"], "origin": "name-list", "basis": "Winged Fire/Flying-type that learns Fly"}),
  Object.freeze({"id": "pokemon:Charizard", "tag": "fire", "tags": ["fire-control"], "origin": "name-list", "basis": "Fire-type; learns Flamethrower"}),
  Object.freeze({"id": "pokemon:Squirtle", "tag": "aquatic", "tags": ["swimmer"], "origin": "name-list", "basis": "Water-type; learns Surf and Water Gun in Generation I"}),
  Object.freeze({"id": "pokemon:Wartortle", "tag": "aquatic", "tags": ["swimmer"], "origin": "name-list", "basis": "Water-type; learns Surf in Generation I"}),
  Object.freeze({"id": "pokemon:Blastoise", "tag": "aquatic", "tags": ["swimmer"], "origin": "name-list", "basis": "Water-type; learns Surf and Hydro Pump in Generation I"}),
  Object.freeze({"id": "pokemon:Butterfree", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Beedrill", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Pidgey", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Pidgeotto", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Pidgeot", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Spearow", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Fearow", "tag": "flight", "tags": ["natural-flight"], "origin": "roster-description", "basis": "Long-beaked aerial striker"}),
  Object.freeze({"id": "pokemon:Pikachu", "tag": "electric", "tags": ["electric-control"], "origin": "name-list", "basis": "Electric-type; learns Thunderbolt and Thunder"}),
  Object.freeze({"id": "pokemon:Raichu", "tag": "electric", "tags": ["electric-control"], "origin": "name-list", "basis": "Electric-type; learns Thunderbolt and Thunder"}),
  Object.freeze({"id": "pokemon:Vulpix", "tag": "fire", "tags": ["fire-control"], "origin": "roster-description", "basis": "Six-tailed fire pup"}),
  Object.freeze({"id": "pokemon:Ninetales", "tag": "fire", "tags": ["fire-control"], "origin": "pokemon-type", "basis": "Generation I Fire Types typing"}),
  Object.freeze({"id": "pokemon:Zubat", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Golbat", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Venomoth", "tag": "flight", "tags": ["natural-flight"], "origin": "roster-description", "basis": "Dusty-winged night moth"}),
  Object.freeze({"id": "pokemon:Psyduck", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Golduck", "tag": "aquatic", "tags": ["swimmer"], "origin": "roster-description", "basis": "Swift swimming duck"}),
  Object.freeze({"id": "pokemon:Growlithe", "tag": "fire", "tags": ["fire-control"], "origin": "roster-description", "basis": "Loyal fire puppy"}),
  Object.freeze({"id": "pokemon:Arcanine", "tag": "fire", "tags": ["fire-control"], "origin": "pokemon-type", "basis": "Generation I Fire Types typing"}),
  Object.freeze({"id": "pokemon:Poliwag", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Poliwhirl", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Poliwrath", "tag": "aquatic", "tags": ["swimmer"], "origin": "roster-description", "basis": "Muscular swimming boxer"}),
  Object.freeze({"id": "pokemon:Abra", "tag": "psychic", "tags": ["telekinesis"], "origin": "roster-description", "basis": "Sleepy teleporting psychic"}),
  Object.freeze({"id": "pokemon:Abra", "tag": "teleport", "tags": ["self-teleport"], "origin": "name-list", "basis": "Learns Teleport at level 1 in Generation I"}),
  Object.freeze({"id": "pokemon:Kadabra", "tag": "psychic", "tags": ["telekinesis"], "origin": "roster-description", "basis": "Spoon-bending telepath"}),
  Object.freeze({"id": "pokemon:Alakazam", "tag": "psychic", "tags": ["telekinesis", "telepathy"], "origin": "name-list", "basis": "Psychic-type; learns Psychic and Confusion"}),
  Object.freeze({"id": "pokemon:Tentacool", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Tentacruel", "tag": "aquatic", "tags": ["swimmer"], "origin": "roster-description", "basis": "Many-tentacled sea terror"}),
  Object.freeze({"id": "pokemon:Ponyta", "tag": "fire", "tags": ["fire-control"], "origin": "pokemon-type", "basis": "Generation I Fire Types typing"}),
  Object.freeze({"id": "pokemon:Rapidash", "tag": "fire", "tags": ["fire-control"], "origin": "pokemon-type", "basis": "Generation I Fire Types typing"}),
  Object.freeze({"id": "pokemon:Slowpoke", "tag": "psychic", "tags": ["telekinesis"], "origin": "pokemon-type", "basis": "Generation I Psychic Types typing"}),
  Object.freeze({"id": "pokemon:Slowpoke", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Slowbro", "tag": "psychic", "tags": ["telekinesis"], "origin": "pokemon-type", "basis": "Generation I Psychic Types typing"}),
  Object.freeze({"id": "pokemon:Slowbro", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Magnemite", "tag": "electric", "tags": ["electric-control"], "origin": "pokemon-type", "basis": "Generation I Electric Types typing"}),
  Object.freeze({"id": "pokemon:Magneton", "tag": "electric", "tags": ["electric-control"], "origin": "pokemon-type", "basis": "Generation I Electric Types typing"}),
  Object.freeze({"id": "pokemon:Farfetch'd", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Seel", "tag": "aquatic", "tags": ["swimmer"], "origin": "roster-description", "basis": "Icy-water seal"}),
  Object.freeze({"id": "pokemon:Seel", "tag": "ice", "tags": ["ice-control"], "origin": "pokemon-type", "basis": "Generation I Ice Types typing"}),
  Object.freeze({"id": "pokemon:Dewgong", "tag": "aquatic", "tags": ["swimmer"], "origin": "roster-description", "basis": "Graceful snow-white swimmer"}),
  Object.freeze({"id": "pokemon:Dewgong", "tag": "ice", "tags": ["ice-control"], "origin": "pokemon-type", "basis": "Generation I Ice Types typing"}),
  Object.freeze({"id": "pokemon:Shellder", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Cloyster", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Cloyster", "tag": "ice", "tags": ["ice-control"], "origin": "pokemon-type", "basis": "Generation I Ice Types typing"}),
  Object.freeze({"id": "pokemon:Gastly", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Haunter", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Gengar", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Onix", "tag": "giants", "tags": ["giant-sized"], "origin": "roster-description", "basis": "Giant rock serpent"}),
  Object.freeze({"id": "pokemon:Drowzee", "tag": "psychic", "tags": ["telekinesis"], "origin": "pokemon-type", "basis": "Generation I Psychic Types typing"}),
  Object.freeze({"id": "pokemon:Hypno", "tag": "psychic", "tags": ["telekinesis"], "origin": "pokemon-type", "basis": "Generation I Psychic Types typing"}),
  Object.freeze({"id": "pokemon:Krabby", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Kingler", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Voltorb", "tag": "electric", "tags": ["electric-control"], "origin": "pokemon-type", "basis": "Generation I Electric Types typing"}),
  Object.freeze({"id": "pokemon:Electrode", "tag": "electric", "tags": ["electric-control"], "origin": "pokemon-type", "basis": "Generation I Electric Types typing"}),
  Object.freeze({"id": "pokemon:Exeggcute", "tag": "psychic", "tags": ["telekinesis", "telepathy"], "origin": "roster-description", "basis": "Six-egg psychic cluster"}),
  Object.freeze({"id": "pokemon:Exeggutor", "tag": "psychic", "tags": ["telekinesis"], "origin": "pokemon-type", "basis": "Generation I Psychic Types typing"}),
  Object.freeze({"id": "pokemon:Weezing", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Chansey", "tag": "healing", "tags": ["self-regeneration", "heals-others"], "origin": "name-list", "basis": "Learns Softboiled in Generation I"}),
  Object.freeze({"id": "pokemon:Horsea", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Seadra", "tag": "aquatic", "tags": ["swimmer"], "origin": "roster-description", "basis": "Spiny sea dragon"}),
  Object.freeze({"id": "pokemon:Goldeen", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Seaking", "tag": "aquatic", "tags": ["swimmer"], "origin": "roster-description", "basis": "Horn-butting river swimmer"}),
  Object.freeze({"id": "pokemon:Staryu", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Starmie", "tag": "psychic", "tags": ["telekinesis"], "origin": "roster-description", "basis": "Jeweled psychic star"}),
  Object.freeze({"id": "pokemon:Starmie", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Mr. Mime", "tag": "psychic", "tags": ["telekinesis"], "origin": "pokemon-type", "basis": "Generation I Psychic Types typing"}),
  Object.freeze({"id": "pokemon:Scyther", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Jynx", "tag": "psychic", "tags": ["telekinesis"], "origin": "pokemon-type", "basis": "Generation I Psychic Types typing"}),
  Object.freeze({"id": "pokemon:Jynx", "tag": "ice", "tags": ["ice-control"], "origin": "name-list", "basis": "Ice/Psychic-type; learns Ice Punch and Blizzard"}),
  Object.freeze({"id": "pokemon:Electabuzz", "tag": "electric", "tags": ["electric-control"], "origin": "name-list", "basis": "Electric-type; learns Thunder Punch and Thunder"}),
  Object.freeze({"id": "pokemon:Magmar", "tag": "fire", "tags": ["fire-control"], "origin": "name-list", "basis": "Fire-type; learns Fire Punch and Flamethrower"}),
  Object.freeze({"id": "pokemon:Magikarp", "tag": "aquatic", "tags": ["swimmer"], "origin": "name-list", "basis": "Water-type fish"}),
  Object.freeze({"id": "pokemon:Gyarados", "tag": "aquatic", "tags": ["swimmer"], "origin": "name-list", "basis": "Water/Flying-type sea serpent; learns Surf and Hydro Pump"}),
  Object.freeze({"id": "pokemon:Lapras", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Lapras", "tag": "ice", "tags": ["ice-control"], "origin": "name-list", "basis": "Water/Ice-type; learns Ice Beam and Blizzard"}),
  Object.freeze({"id": "pokemon:Vaporeon", "tag": "aquatic", "tags": ["swimmer"], "origin": "roster-description", "basis": "Water-bending Eevee evolution"}),
  Object.freeze({"id": "pokemon:Jolteon", "tag": "electric", "tags": ["electric-control"], "origin": "name-list", "basis": "Electric-type; learns Thunder Shock and Thunder"}),
  Object.freeze({"id": "pokemon:Flareon", "tag": "fire", "tags": ["fire-control"], "origin": "name-list", "basis": "Fire-type; learns Ember and Flamethrower"}),
  Object.freeze({"id": "pokemon:Omanyte", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Omastar", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Kabuto", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Kabutops", "tag": "aquatic", "tags": ["swimmer"], "origin": "pokemon-type", "basis": "Generation I Water Types typing"}),
  Object.freeze({"id": "pokemon:Aerodactyl", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Articuno", "tag": "ice", "tags": ["ice-control"], "origin": "name-list", "basis": "Legendary Ice/Flying-type; learns Ice Beam and Blizzard"}),
  Object.freeze({"id": "pokemon:Zapdos", "tag": "electric", "tags": ["electric-control"], "origin": "name-list", "basis": "Legendary Electric/Flying-type; learns Thunder"}),
  Object.freeze({"id": "pokemon:Moltres", "tag": "fire", "tags": ["fire-control"], "origin": "name-list", "basis": "Legendary Fire/Flying-type; learns Fire Spin and Flamethrower"}),
  Object.freeze({"id": "pokemon:Dragonite", "tag": "flight", "tags": ["natural-flight"], "origin": "name-list", "basis": "Dragon/Flying-type that flies despite its size; learns Fly"}),
  Object.freeze({"id": "pokemon:Mewtwo", "tag": "flight", "tags": ["natural-flight"], "origin": "name-list", "basis": "Levitates by psychic power"}),
  Object.freeze({"id": "pokemon:Mewtwo", "tag": "psychic", "tags": ["telekinesis", "telepathy"], "origin": "name-list", "basis": "Psychic-type; learns Psychic"}),
  Object.freeze({"id": "pokemon:Mewtwo", "tag": "healing", "tags": ["self-regeneration"], "origin": "name-list", "basis": "Learns Recover in Generation I"}),
  Object.freeze({"id": "pokemon:Mew", "tag": "flight", "tags": ["natural-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: flies or hovers", "source": "https://www.pokem"}),
  Object.freeze({"id": "pokemon:Mew", "tag": "psychic", "tags": ["telekinesis"], "origin": "name-list", "basis": "Psychic-type; learns Psychic by TM"}),
  Object.freeze({"id": "starwars:Luke Skywalker", "tag": "flight", "tags": ["pilot"], "origin": "curated-aerial", "basis": "Curated aerial record: pilots starfighters and other spacecraft", "source": "https://www.starw"}),
  Object.freeze({"id": "starwars:Obi-Wan Kenobi", "tag": "flight", "tags": ["pilot"], "origin": "curated-aerial", "basis": "Curated aerial record: pilots starfighters and other spacecraft", "source": "https://www.starw"}),
  Object.freeze({"id": "starwars:Ahsoka Tano", "tag": "flight", "tags": ["pilot"], "origin": "curated-aerial", "basis": "Curated aerial record: pilots starfighters and other spacecraft", "source": "https://www.starw"}),
  Object.freeze({"id": "starwars:Plo Koon", "tag": "flight", "tags": ["pilot"], "origin": "roster-description", "basis": "Kel Dor master and pilot"}),
  Object.freeze({"id": "starwars:Rey", "tag": "flight", "tags": ["pilot"], "origin": "curated-aerial", "basis": "Curated aerial record: pilots starfighters and other spacecraft", "source": "https://www.starw"}),
  Object.freeze({"id": "starwars:Kylo Ren", "tag": "flight", "tags": ["pilot"], "origin": "curated-aerial", "basis": "Curated aerial record: pilots starfighters and other spacecraft", "source": "https://www.starw"}),
  Object.freeze({"id": "starwars:Darth Vader", "tag": "flight", "tags": ["pilot"], "origin": "curated-aerial", "basis": "Curated aerial record: pilots starfighters and other spacecraft", "source": "https://www.starw"}),
  Object.freeze({"id": "starwars:Darth Vader", "tag": "tech", "tags": ["cyborg"], "origin": "name-list", "basis": "Cybernetic body and life-support armor after Mustafar (Revenge of the Sith)"}),
  Object.freeze({"id": "starwars:General Grievous", "tag": "tech", "tags": ["cyborg"], "origin": "roster-description", "basis": "Four-armed cyborg general"}),
  Object.freeze({"id": "starwars:Han Solo", "tag": "flight", "tags": ["pilot"], "origin": "curated-aerial", "basis": "Curated aerial record: pilots starfighters and other spacecraft", "source": "https://www.starw"}),
  Object.freeze({"id": "starwars:Chewbacca", "tag": "flight", "tags": ["pilot"], "origin": "roster-description", "basis": "Wookiee co-pilot"}),
  Object.freeze({"id": "starwars:Lando Calrissian", "tag": "flight", "tags": ["pilot"], "origin": "curated-aerial", "basis": "Curated aerial record: pilots starfighters and other spacecraft", "source": "https://www.starw"}),
  Object.freeze({"id": "starwars:Wedge Antilles", "tag": "flight", "tags": ["pilot"], "origin": "curated-aerial", "basis": "Curated aerial record: pilots starfighters and other spacecraft", "source": "https://www.starw"}),
  Object.freeze({"id": "starwars:Nien Nunb", "tag": "flight", "tags": ["pilot"], "origin": "roster-description", "basis": "Sullustan co-pilot"}),
  Object.freeze({"id": "starwars:Hera Syndulla", "tag": "flight", "tags": ["pilot"], "origin": "roster-description", "basis": "Ace pilot, Ghost captain"}),
  Object.freeze({"id": "starwars:Poe Dameron", "tag": "flight", "tags": ["pilot"], "origin": "roster-description", "basis": "Best pilot in the Resistance"}),
  Object.freeze({"id": "starwars:R2-D2", "tag": "flight", "tags": ["powered-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: pilots starfighters and other spacecraft", "source": "https://www.starw"}),
  Object.freeze({"id": "starwars:R2-D2", "tag": "tech", "tags": ["robot-or-ai"], "origin": "name-list", "basis": "Astromech droid"}),
  Object.freeze({"id": "starwars:Boba Fett", "tag": "flight", "tags": ["powered-flight", "pilot"], "origin": "curated-aerial", "basis": "Curated aerial record: pilots starfighters and other spacecraft", "source": "https://www.starw"}),
  Object.freeze({"id": "starwars:Jango Fett", "tag": "flight", "tags": ["powered-flight", "pilot"], "origin": "curated-aerial", "basis": "Curated aerial record: pilots starfighters and other spacecraft", "source": "https://www.starw"}),
  Object.freeze({"id": "starwars:The Mandalorian", "tag": "flight", "tags": ["powered-flight", "pilot"], "origin": "curated-aerial", "basis": "Curated aerial record: pilots starfighters and other spacecraft", "source": "https://www.starw"}),
  Object.freeze({"id": "starwars:Bo-Katan Kryze", "tag": "flight", "tags": ["powered-flight"], "origin": "curated-aerial", "basis": "Curated aerial record: pilots starfighters and other spacecraft", "source": "https://www.starw"}),
]);
/* ---- 2026-11 (Claude): Disney characters added to the Cartoons pool.
   Source-linked records for the 31 Disney additions. Characters with no qualifying power (Belle,
   Gaston, Quasimodo, Mufasa, Anna, Snow White and others) have no record, so the generated index
   lists them as []. Records marked "ruling" were uncertain cases the owner approved on 2026-11-10.
   verification (evidence standard, 2026-11-10): "corroborated" = a second, independent source confirms the
   same feat (verifiedBy); "credible" = one source documents a specific feat and scene (community wikis count
   when the entry is specific); "needs-review" = the scene itself is not yet confirmed; "owner-ruling" = granted
   or settled by the owner. Source type alone never
   lowers a rating. formGate records when a power depends on an
   owned item, a stolen item, a wish-granted form or a self-transformation (docs/disney-additions.md). */
const CHARACTER_ABILITY_RECORDS_DISNEY = {
  "toons:Aladdin": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "covert entry", "feat": "Aladdin slips through the throne-room window with Abu while Jasmine distracts Jafar, then moves toward the lamp before Jafar notices him.", "scene": "Aladdin (1992): the throne-room infiltration during the climax", "source": "https://movies.fandom.com/wiki/Aladdin_(1992)/Transcript", "continuity": "Disney's Aladdin (1992)", "limitation": "Jasmine provides the distraction; Jafar eventually spots Aladdin in the reflection of her crown.", "verification": "credible", "audit": "2026-12"},
    {"tag": "flight", "tags": ["mount"], "kind": "mount", "feat": "Rides the Magic Carpet out of the collapsing, lava-filled Cave of Wonders, flies Jasmine around the world, and after Jafar exiles him to a frozen wasteland rides it back to Agrabah to fight Jafar for the lamp.", "source": "https://en.wikipedia.org/wiki/Aladdin_(1992_Disney_film)", "scene": "Aladdin (1992): the Cave of Wonders escape; the 'A Whole New World' flight; the return from the frozen wasteland.", "continuity": "Disney's Aladdin (1992)", "limitation": "Needs Carpet; no flight of his own", "verification": "credible", "audit": "2026-11-disney"},
  ],
  "toons:Genie": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Grants wishes: makes Aladdin a prince, pulls him out of the sea after Jafar's guards throw him in shackled, and turns Jafar into the world's most powerful sorcerer and then a genie. Shapeshifts at will throughout the film.", "source": "https://en.wikipedia.org/wiki/Genie_(Disney)", "verifiedBy": "https://www.imdb.com/title/tt0103639/characters/nm0331906", "scene": "Aladdin (1992), palace climax: Genie's power turns the snake-form Jafar into a genie when Jafar spends his third wish.", "continuity": "Disney's Aladdin (1992)", "limitation": "Cannot kill, make anyone fall in love or bring back the dead; must obey whoever holds the lamp", "verification": "corroborated", "audit": "2026-11-disney"},
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Floats and flies unaided as a jinn; even after being freed, and so weakened, he keeps his shapeshifting, flight and conjuration.", "source": "https://en.wikipedia.org/wiki/Genie_(Disney)", "scene": "Aladdin (1992): floats free of the lamp from his first appearance onward.", "continuity": "Disney's Aladdin films (1992-1996)", "verification": "credible", "audit": "2026-11-disney"},
    {"tag": "giants", "tags": ["size-change"], "kind": "size-change", "feat": "His unlimited shapeshifting includes changing his own size at will, ballooning huge and shrinking tiny in his sight gags.", "source": "https://en.wikipedia.org/wiki/Genie_(Disney)", "continuity": "Disney's Aladdin (1992)", "limitation": "Gag-driven; no single giant-form fight", "ruling": "owner-approved 2026-11-10 (Garrett)", "verification": "owner-ruling", "audit": "2026-11-disney"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Pops in and out of scenes at will, vanishing in a puff and reappearing elsewhere, as part of his phenomenal cosmic power.", "source": "https://en.wikipedia.org/wiki/Genie_(Disney)", "continuity": "Disney's Aladdin (1992)", "ruling": "owner-approved 2026-11-10 (Garrett)", "verification": "owner-ruling", "audit": "2026-11-disney"},
  ],
  "toons:Jafar": [
    {"tag": "magic", "tags": ["spellcaster", "magic-item"], "kind": "spellcaster", "feat": "Grand vizier who works magic through his cobra staff (hypnotising the Sultan); after his second wish he becomes the most powerful sorcerer in the world, sending Aladdin to a frozen wasteland and overpowering Jasmine, Abu and Carpet.", "source": "https://en.wikipedia.org/wiki/Jafar_(Aladdin)", "scene": "Aladdin (1992): the staff hypnosis scenes with the Sultan; the post-wish sorcery in the palace finale.", "continuity": "Disney's Aladdin (1992)", "limitation": "Base magic is the staff; open sorcery came from a wish", "formGate": {"type": "owned-item", "note": "Base Jafar's magic is his cobra staff. Spellcasting without it comes from his second wish."}, "verification": "credible", "audit": "2026-11-disney"},
    {"tag": "psychic", "tags": ["mind-control"], "kind": "mind-control", "feat": "Uses the hypnotic power of his cobra-headed staff to manipulate the Sultan into obeying him, until Aladdin smashes the staff.", "source": "https://en.wikipedia.org/wiki/Jafar_(Aladdin)", "scene": "Aladdin (1992): Jafar hypnotises the Sultan with the staff; Aladdin smashes it and breaks the spell.", "continuity": "Disney's Aladdin (1992)", "limitation": "Works through the staff", "formGate": {"type": "owned-item", "note": "The hypnosis works only through his staff, which he carries as base Jafar."}, "verification": "credible", "audit": "2026-11-disney"},
    {"tag": "giants", "tags": ["size-change"], "kind": "size-change", "feat": "In the palace climax he transforms himself into a giant cobra and crushes Aladdin in his coils, boasting that he is the most powerful being on Earth.", "source": "https://en.wikipedia.org/wiki/Jafar_(Aladdin)", "verifiedBy": "https://www.imdb.com/title/tt0103639/characters/nm0331906", "scene": "Aladdin (1992), palace climax: after Aladdin calls him a snake, Jafar becomes a giant cobra and squeezes him.", "continuity": "Disney's Aladdin (1992)", "limitation": "Cobra form exists only after his second wish", "formGate": {"type": "wish-form", "note": "The cobra form exists only after Genie grants his second wish (most powerful sorcerer)."}, "verification": "corroborated", "audit": "2026-11-disney"},
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-control", "feat": "After his second wish makes him the most powerful sorcerer in the world, he breathes fire at Aladdin in the palace fight (\"I'm just getting warmed up!\") and walks unharmed through his own flames before becoming the giant cobra.", "source": "https://disney.fandom.com/wiki/Jafar", "verifiedBy": "https://tvtropes.org/pmwiki/pmwiki.php/Characters/AladdinAntagonists", "scene": "Aladdin (1992), palace climax, before the cobra transformation.", "continuity": "Disney's Aladdin (1992)", "limitation": "Sorcerer form only", "formGate": {"type": "wish-form", "note": "Only the wish-empowered sorcerer uses fire."}, "verification": "corroborated", "audit": "2026-12-23-jafar"},
  ],
  "toons:Ariel": [
    {"tag": "aquatic", "tags": ["water-breathing", "swimmer"], "kind": "mermaid", "feat": "A mermaid princess of undersea Atlantica; when Prince Eric's ship burns in a storm she swims his unconscious body to shore.", "source": "https://en.wikipedia.org/wiki/The_Little_Mermaid_(1989_film)", "verifiedBy": "https://www.disneyplus.com/en-jp/browse/entity-838ad9b1-0d39-46c8-8304-33978182d3b4", "scene": "The Little Mermaid (1989): Ariel lives under the sea as a mermaid until Ursula's spell; she rescues Eric from the shipwreck.", "continuity": "Disney's The Little Mermaid (1989); Disney+ describes her as a mermaid living under the sea", "verification": "corroborated", "audit": "2026-11-disney"},
  ],
  "toons:Ursula": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Sea witch who turns Ariel human through a magical contract, pulls her voice into a shell, disguises herself as Vanessa, and turns her victims into polyps.", "source": "https://disneyvillains.fandom.com/wiki/Ursula", "officialSource": "https://d23.com/a-to-z/ursula/", "scene": "The Little Mermaid (1989): the 'Poor Unfortunate Souls' contract; the Vanessa disguise.", "continuity": "Disney's The Little Mermaid (1989)", "verification": "credible", "audit": "2026-11-disney"},
    {"tag": "aquatic", "tags": ["water-breathing", "swimmer", "water-control"], "kind": "sea-witch", "feat": "Lives in an undersea lair; with Triton's trident she declares herself ruler of all the ocean, raises a storm and a whirlpool that pulls sunken ships to the surface.", "source": "https://disneyvillains.fandom.com/wiki/Ursula", "verifiedBy": "https://moviemistakes.com/film752/quotes", "officialSource": "https://d23.com/a-to-z/ursula/", "scene": "The Little Mermaid (1989), finale: holding the trident she proclaims that the waves obey her every whim.", "continuity": "Disney's The Little Mermaid (1989)", "limitation": "Water control only with the stolen trident", "formGate": {"type": "stolen-item", "appliesTo": ["water-control"], "note": "Water-breathing and swimming are her own; water control needs Triton's stolen trident."}, "verification": "corroborated", "audit": "2026-11-disney"},
    {"tag": "giants", "tags": ["size-change"], "kind": "size-change", "feat": "Enraged at losing Flotsam and Jetsam, she uses the trident to grow to monstrous size and tower over Ariel and Eric.", "source": "https://en.wikipedia.org/wiki/The_Little_Mermaid_(1989_film)", "scene": "The Little Mermaid (1989), finale: she grows out of the sea after the trident blast kills Flotsam and Jetsam.", "continuity": "Disney's The Little Mermaid (1989)", "limitation": "Needs the stolen trident", "formGate": {"type": "stolen-item", "note": "She grows only by using Triton's stolen trident."}, "verification": "credible", "audit": "2026-11-disney"},
  ],
  "toons:King Triton": [
    {"tag": "aquatic", "tags": ["water-breathing", "swimmer"], "kind": "merman", "feat": "Merman king who rules the undersea kingdom of Atlantica.", "source": "https://en.wikipedia.org/wiki/The_Little_Mermaid_(1989_film)", "verifiedBy": "https://d23.com/a-to-z/king-triton", "scene": "The Little Mermaid (1989): rules Atlantica from his undersea palace.", "continuity": "Disney's The Little Mermaid (1989); D23 calls him ruler of the seas", "verification": "corroborated", "audit": "2026-11-disney"},
    {"tag": "magic", "tags": ["magic-item"], "kind": "magic-item", "feat": "Blasts apart Ariel's grotto of human treasures with his trident, and later uses it to turn her into a human.", "source": "https://en.wikipedia.org/wiki/The_Little_Mermaid_(1989_film)", "scene": "The Little Mermaid (1989): the grotto scene; the closing scene where he makes Ariel human.", "continuity": "Disney's The Little Mermaid (1989)", "limitation": "Power lives in the trident; he gives it up to save Ariel", "formGate": {"type": "owned-item", "note": "The trident is his own and he carries it as base Triton."}, "verification": "credible", "audit": "2026-11-disney"},
  ],
  "toons:Sebastian": [
    {"tag": "aquatic", "tags": ["water-breathing", "swimmer"], "kind": "sea-creature", "feat": "A crab who serves as Triton's court composer in undersea Atlantica and swims after Ariel as her chaperone.", "source": "https://disney.fandom.com/wiki/Sebastian", "verifiedBy": "https://d23.com/a-to-z/sebastian/", "scene": "The Little Mermaid (1989): conducts the concert in Triton's undersea court and follows Ariel as chaperone.", "continuity": "Disney's The Little Mermaid (1989); D23 calls him the crab who is Triton's court composer", "limitation": "Slower swimmer than Ariel and Flounder", "verification": "corroborated", "audit": "2026-11-disney"},
  ],
  "toons:Mushu": [
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-breath", "feat": "Breathes fire, weakly at first, but well enough to burn the feathers off Shan Yu's falcon before it can warn the Huns; also lights the avalanche rocket and fires the skyrocket that kills Shan Yu.", "source": "https://en.wikipedia.org/wiki/Mushu", "scene": "Mulan (1998): the scorched-falcon gag after the avalanche ambush; the palace-roof skyrocket in the finale.", "continuity": "Disney's Mulan (1998)", "limitation": "Small flame; the Great Ancestor doubts he is a real dragon", "verification": "credible", "audit": "2026-11-disney"},
  ],
  "toons:Hades": [
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-body", "feat": "His hair is living flame and he bursts into flames when angry.", "source": "https://disney.fandom.com/wiki/Hades", "verifiedBy": "https://www.nbclosangeles.com/the-scene/sneak-a-peek-at-disneylands-halloween-merch/2414195/", "scene": "Hercules (1997): his head flame flares red whenever he loses his temper; Pegasus blows it out in the finale.", "continuity": "Disney's Hercules (1997)", "limitation": "Pegasus can blow his hair out", "verification": "corroborated", "audit": "2026-11-disney"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Vanishes and reappears in smoke with a snap of his fingers.", "source": "https://disney.fandom.com/wiki/Hades", "scene": "Hercules (1997): smoke exits and entrances (scene not confirmed in the 2026-11-10 review).", "continuity": "Disney's Hercules (1997)", "verification": "credible", "audit": "2026-11-disney"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "divine-power", "feat": "God of the Underworld who wields divine power: conjures fire, teleports in smoke, and holds the souls of the dead in the River Styx.", "source": "https://disney.fandom.com/wiki/Hades", "continuity": "Disney's Hercules (1997)", "ruling": "owner-approved 2026-11-10 (Garrett)", "verification": "owner-ruling", "audit": "2026-11-disney"},
  ],
  "toons:Peter Pan": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies into the Darlings' nursery, teaches the children to fly with Tinker Bell's pixie dust, and after beating Hook flies the pirate ship to London.", "source": "https://en.wikipedia.org/wiki/Peter_Pan_(1953_film)", "continuity": "Disney's Peter Pan (1953)", "limitation": "Relies on pixie dust", "ruling": "owner-settled 2026-11-10 (Garrett)", "verification": "owner-ruling", "audit": "2026-11-disney"},
  ],
  "toons:Maleficent": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "spellcaster", "feat": "Dark fairy who curses the infant Aurora to prick her finger on a spindle, and casts through a staff topped with a glowing orb.", "source": "https://en.wikipedia.org/wiki/Maleficent", "verifiedBy": "https://tcm.com/tcmdb/title/90474/wd", "officialSource": "https://d23.com/a-to-z/maleficent/", "scene": "Sleeping Beauty (1959), christening: she lays the spindle curse on the infant Aurora.", "continuity": "Disney's Sleeping Beauty (1959)", "verification": "corroborated", "audit": "2026-11-disney"},
    {"tag": "giants", "tags": ["size-change"], "kind": "size-change", "feat": "Summons 'all the powers of hell' to transform herself into a huge dragon in front of King Stefan's castle to stop Prince Phillip.", "source": "https://en.wikipedia.org/wiki/Maleficent", "verifiedBy": "https://tcm.com/tcmdb/title/90474/wd", "scene": "Sleeping Beauty (1959), forest of thorns: she becomes a dragon that looms over Phillip.", "continuity": "Disney's Sleeping Beauty (1959)", "limitation": "Slain by the Sword of Truth in dragon form", "formGate": {"type": "self-transformation", "note": "Her own magic turns her into the dragon; no wish or borrowed item."}, "verification": "corroborated", "audit": "2026-11-disney"},
    {"tag": "fire", "tags": ["fire-control"], "kind": "fire-breath", "feat": "In dragon form she breathes fire at Prince Phillip and sets the brush alight during the climax.", "source": "https://en.wikipedia.org/wiki/Maleficent", "verifiedBy": "https://tcm.com/tcmdb/title/90474/wd", "scene": "Sleeping Beauty (1959), forest of thorns: the dragon ignites the brush with her breath.", "continuity": "Disney's Sleeping Beauty (1959)", "limitation": "Dragon form only", "formGate": {"type": "self-transformation", "note": "Fire breath belongs to the dragon form she takes by her own magic."}, "verification": "corroborated", "audit": "2026-11-disney"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Escapes King Stefan's guards by vanishing in a burst of green fire, and later disappears the same way after revealing the sleeping Aurora to the fairies.", "source": "https://tcm.com/tcmdb/title/90474/wd", "verifiedBy": "https://tcm.com/tcmdb/title/90474/wd", "scene": "Sleeping Beauty (1959): leaves the christening in a burst of flame when Stefan orders her seized; vanishes again in the tower.", "continuity": "Disney's Sleeping Beauty (1959)", "verification": "credible", "audit": "2026-11-disney"},
  ],
  "toons:Lumière": [
    {"tag": "fire", "tags": ["fire-weapon"], "kind": "fire-weapon", "feat": "A living candelabra whose candle flames are part of his body; he joins the servants' defense of the castle against Gaston's mob.", "source": "https://disney.fandom.com/wiki/Lumiere", "continuity": "Disney's Beauty and the Beast (1991)", "limitation": "Small flames; LeFou nearly melts him", "ruling": "owner-approved 2026-11-10 (Garrett)", "verification": "owner-ruling", "audit": "2026-11-disney"},
  ],
  "toons:Beast": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant-sized", "feat": "Towers over Belle, Gaston and the villagers; his cursed form is a huge beast that fights off a wolf pack and battles Gaston across the castle rooftops.", "source": "https://en.wikipedia.org/wiki/Beauty_and_the_Beast_(1991_film)", "continuity": "Disney's Beauty and the Beast (1991)", "limitation": "No source states an exact height", "ruling": "owner-approved 2026-11-10 (Garrett)", "verification": "owner-ruling", "audit": "2026-11-disney"},
  ],
  "toons:Esmeralda": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "feat": "Escapes Frollo's guards at the Feast of Fools with a vanishing trick, and later slips out of Notre Dame unseen in disguise with Quasimodo's help.", "source": "https://en.wikipedia.org/wiki/The_Hunchback_of_Notre_Dame_(1996_film)", "continuity": "Disney's The Hunchback of Notre Dame (1996)", "limitation": "Stage illusion and disguise, not invisibility", "ruling": "owner-approved 2026-11-10 (Garrett)", "verification": "owner-ruling", "audit": "2026-11-disney"},
  ],
};
/* ---- 2026-11 round 3 (Claude): disputed areas (DC stealth, new-pool flight and giants).
   Resolves research-queue items that round 2 removed pending a specific scene. Each source page was
   opened and the feat confirmed on it. PR #56 review: each record names its scene; stealth records say
   whether the feat is an undercover identity or moving unseen (stealthMode); Trigon flight went back to
   the queue (no pinned scene).
   Owner rulings 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol; Durin's Bane is a
   giant in every continuity (no film-only limit); a discovered break-in counts (Batgirl); solo riders of a
   flying mount count (Hermione); a species-level Balrog size counts for a named Balrog (Gothmog).
   stealthMode stays as descriptive metadata; no engine code reads it. */
const CHARACTER_ABILITY_RECORDS_ROUND3 = {
  "dc:Nightwing": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "undercover", "feat": "Batman sends him undercover to investigate the spy agency Spyral, where he is designated Agent 37 and reports to Batman in secret code (Grayson #1–4, 2014).", "scene": "Grayson #1–4 (2014): joins Spyral as Agent 37 while secretly reporting to Batman", "source": "https://en.wikipedia.org/wiki/Grayson_(comic_book)", "continuity": "DC mainline comics (New 52)", "limitation": "Undercover identity, not a scene of moving unseen", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "verification": "owner-ruling", "audit": "2026-11-r3"}
  ],
  "dc:Red Hood": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "undetected", "feat": "Breaks into Titans Tower to confront Tim Drake (Teen Titans vol. 3 #29, December 2005) and, at Duela Dent's funeral, hides until every Titan but Donna Troy has left (Countdown).", "scene": "Countdown #43, \"The Funeral\" (September 2007): stays hidden at Duela Dent's funeral; Teen Titans vol. 3 #29: the Titans Tower break-in", "source": "https://en.wikipedia.org/wiki/Jason_Todd", "sceneSource": "https://dcuguide.com/Red_Hood_(Jason_Todd)_Chronology", "continuity": "DC mainline comics (pre-Flashpoint)", "citationNote": "Wikipedia's footnote for the funeral sentence cites Countdown #51; DCU Guide's Red Hood chronology lists the funeral as Countdown #43", "audit": "2026-11-r3"}
  ],
  "dc:Batwoman": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "undercover", "feat": "Infiltrates Arkham Tower, hired on as psychiatrist Dr. Lisa Frow (\"Shadows of the Bat\").", "scene": "\"Shadows of the Bat\" (2021–22): works inside Arkham Tower under the alias Dr. Lisa Frow", "source": "https://en.wikipedia.org/wiki/Batwoman_(Kate_Kane)", "sceneSource": "https://en.wikipedia.org/wiki/Shadows_of_the_Bat", "continuity": "DC mainline comics (Infinite Frontier)", "limitation": "Undercover identity, not a scene of moving unseen", "citationNote": "Same feat, different issue: the Kate Kane article cites Batman: Urban Legends #8–9; the Shadows of the Bat article places it in Detective Comics #1048", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "verification": "owner-ruling", "audit": "2026-11-r3"}
  ],
  "dc:Cassandra Cain": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "unspecified", "feat": "Infiltrates a tournament for hired killers and rescues the captured Red Robin, then fakes his death so he can escape (Red Robin #25, July 2011).", "scene": "Red Robin #25 (July 2011): gets inside the assassination tournament and frees Tim Drake", "source": "https://en.wikipedia.org/wiki/Cassandra_Cain", "continuity": "DC mainline comics (pre-Flashpoint)", "limitation": "Sources say she infiltrates but not whether by disguise or unseen; DC's solicitation casts her as a tournament fighter", "audit": "2026-11-r3"}
  ],
  "dc:Huntress": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "undercover", "feat": "Goes undercover inside Arkham Tower to investigate it, checking in as a patient (Detective Comics #1049, \"The Tower, Part 3\", March 2022).", "scene": "Detective Comics #1049, \"The Tower, Part 3\" (March 2022): undercover in Arkham Tower as a patient", "source": "https://dcuguide.com/Detective_Comics_1049", "sceneSource": "https://en.wikipedia.org/wiki/Shadows_of_the_Bat", "continuity": "DC mainline comics (Infinite Frontier)", "limitation": "Undercover identity, not a scene of moving unseen", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "verification": "owner-ruling", "audit": "2026-11-r3"}
  ],
  "dc:Talia al Ghul": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "undercover", "feat": "Sits on the Wayne Enterprises board as Miranda Tate while secretly loyal to the League of Shadows, until she reveals herself as Talia (The Dark Knight Rises, 2012).", "scene": "The Dark Knight Rises (2012): poses as board member Miranda Tate; reveals herself after Batman beats Bane", "source": "https://chrisnolan.fandom.com/wiki/Miranda_Tate", "continuity": "The Dark Knight trilogy (Nolan films)", "limitation": "Film continuity; undercover identity, not a scene of moving unseen; no comics stealth scene confirmed yet", "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol", "verification": "owner-ruling", "audit": "2026-11-r3"}
  ],
  "dc:Batgirl (Barbara Gordon)": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "infiltration", "stealthMode": "discovered", "feat": "Hacks her way into the Justice Society of America's headquarters and later breaks in, to ask to train under Black Canary; Wildcat catches up with her (Batgirl: Year One, 2003).", "scene": "Batgirl: Year One (2003 miniseries): the JSA headquarters hack and break-in", "source": "https://dc.fandom.com/wiki/Batgirl:_Year_One", "continuity": "DC mainline comics (Batgirl: Year One)", "limitation": "Discovered: Wildcat catches her after the break-in; no issue number on the source page", "ruling": "owner-ruled 2026-11-11 (Garrett): a break-in that is later discovered counts", "verification": "owner-ruling", "audit": "2026-11-r3"}
  ],
  "harrypotter:Hermione Granger": [
    {"tag": "flight", "tags": ["mount"], "kind": "mount", "feat": "Rides her own Thestral from Hogwarts to London to reach the Ministry of Magic (OotP ch. 33).", "scene": "Order of the Phoenix ch. 33: the Thestral flight to the Ministry of Magic", "source": "https://harrypotter.fandom.com/wiki/Hermione_Granger", "continuity": "Harry Potter novels", "limitation": "Needs a Thestral; rides it solo but does not fight from it", "ruling": "owner-ruled 2026-11-11 (Garrett): solo riders of a flying mount count, even without fighting from it", "verification": "owner-ruling", "audit": "2026-11-r3"}
  ],
  "lotr:Gothmog (Lord of Balrogs)": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant-sized", "feat": "Lord of the Balrogs. Tolkien's Lost Tales give a Balrog 'double his stature' against an Elf, about 12 ft.", "source": "https://en.wikipedia.org/wiki/Balrog", "continuity": "Tolkien legendarium", "limitation": "Species-level Balrog size; the 12 ft figure describes the Balrog Glorfindel fights, not Gothmog by name", "ruling": "owner-ruled 2026-11-11 (Garrett): a species-level Balrog size counts for a named Balrog", "verification": "owner-ruling", "audit": "2026-11-r3"}
  ],
  "lotr:Durin's Bane": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant-sized", "feat": "The Balrog that confronts the Fellowship in Moria is at least twenty feet tall in The Fellowship of the Ring (2001).", "scene": "The Fellowship of the Ring (2001 film): the Bridge of Khazad-dûm", "source": "https://lotr.fandom.com/wiki/Durin%27s_Bane", "continuity": "The Lord of the Rings (films and books)", "citationNote": "The Jackson film shows a 20 ft Balrog; Tolkien's text gives no measurement. The owner ruled the giant reading applies in every continuity.", "ruling": "owner-ruled 2026-11-11 (Garrett): a massive giant in every continuity; no film-only limit", "verification": "owner-ruling", "audit": "2026-11-r3"}
  ]
};
const CHARACTER_ABILITY_RECORDS_TELEPORT_SCAN = Object.freeze({
  "harrypotter:Narcissa Malfoy": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "magical-teleport"
      ],
      "kind": "apparition",
      "feat": "Apparates into Spinner's End before Bellatrix in Half-Blood Prince, chapter 2.",
      "source": "https://harrypotter.fandom.com/wiki/Narcissa_Malfoy",
      "continuity": "Half-Blood Prince (novel)",
      "limitation": "Anti-Apparition wards can block travel.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "harrypotter:Remus Lupin": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "magical-teleport"
      ],
      "kind": "apparition",
      "feat": "Explains his precise Apparition onto the doorstep of Grimmauld Place in Deathly Hallows, chapter 11.",
      "source": "https://www.hp-lexicon.org/magic/apparition/",
      "continuity": "Deathly Hallows (novel)",
      "limitation": "Anti-Apparition wards can block travel.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "harrypotter:Kingsley Shacklebolt": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "magical-teleport"
      ],
      "kind": "apparition",
      "feat": "Apparates to the Hog's Head before joining the Battle of Hogwarts in Deathly Hallows.",
      "source": "https://harrypotter.fandom.com/wiki/Kingsley_Shacklebolt",
      "continuity": "Deathly Hallows (novel)",
      "limitation": "Anti-Apparition wards can block travel.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "harrypotter:Sirius Black": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "magical-teleport"
      ],
      "kind": "interpreted-apparition",
      "feat": "In Order of the Phoenix (2007), Sirius arrives with the Order in the Department of Mysteries and strikes Lucius; apparent magical arrival.",
      "source": "https://harrypotter.fandom.com/wiki/Sirius_Black",
      "continuity": "Order of the Phoenix (2007 film)",
      "limitation": "Film-based interpretation accepted for Campaign; the exact transport mechanism is not explicitly named.",
      "verification": "owner-ruling",
      "ruling": "Owner authorized the scoped Campaign additions on 2026-11-26; interpretation and continuity limitations preserved.",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "mcu:Electro": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "electrical-manifestation",
      "feat": "The Amazing Spider-Man 2 power plant fight shows Electro relocating between pylons through electrical manifestation; VFX breakdown explicitly describes teleportation.",
      "source": "https://www.fxguide.com/fxfeatured/super-charged-vfx-the-amazing-spider-man-2/",
      "continuity": "The Amazing Spider-Man 2 (2014); Marvel film multiverse",
      "limitation": "Electrical energy-based relocation, not unrestricted cosmic teleportation.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "games:Sora": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "magical-teleport"
      ],
      "kind": "combat-sleight",
      "feat": "Teleport sleight rematerializes Sora behind his target in Kingdom Hearts: Chain of Memories.",
      "source": "https://www.khwiki.com/Teleport",
      "continuity": "Kingdom Hearts: Chain of Memories",
      "limitation": "Requires the applicable sleight/cards and target.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "games:Sonic the Hedgehog": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "chaos-control",
      "feat": "Escapes Eggman's explosive capsule by using Chaos Control with the fake Chaos Emerald in Sonic Adventure 2.",
      "source": "https://sonic.fandom.com/wiki/Fake_Emerald",
      "continuity": "Sonic Adventure 2 (2001)",
      "limitation": "Requires a Chaos Emerald or compatible imitation; running speed alone does not qualify.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "pokemon:Gengar": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "dimensional-transport"
      ],
      "kind": "mega-evolution",
      "feat": "Mega Gengar's Pokédex describes entering another dimension and appearing wherever it wishes.",
      "source": "https://bulbapedia.bulbagarden.net/wiki/Gengar_(Pok%C3%A9mon)",
      "continuity": "Pokémon Sun and Moon / Ultra Moon Mega Gengar Pokédex",
      "limitation": "Requires Mega Evolution; base Gen I Gengar cannot learn Teleport.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "toons:Bugs Bunny": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "portals",
        "teleports-others"
      ],
      "kind": "crossover-burrow",
      "feat": "In MultiVersus, Bunny Burrow creates paired tunnel entrances that Bugs and teammates can use to teleport.",
      "source": "https://multiversus.wiki.gg/wiki/Bugs_Bunny",
      "continuity": "MultiVersus (2024 crossover game)",
      "limitation": "Crossover-only feat accepted for Campaign; classic-cartoon teleportation not independently established.",
      "verification": "owner-ruling",
      "ruling": "Owner authorized the scoped Campaign additions on 2026-11-26; interpretation and continuity limitations preserved.",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "dc:Perpetua": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "teleports-others",
        "dimensional-transport"
      ],
      "kind": "cosmic-teleport",
      "feat": "Moves between Earth-19 and the Promethean Galaxy of Earth-0 and can transport others in Justice League (2018 series).",
      "source": "https://dc.fandom.com/wiki/Perpetua_(Sixth_Dimension)",
      "continuity": "Justice League (2018 series)",
      "limitation": "Multiversal travel; no combat evasion frequency inferred.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "dc:Circe": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "portals",
        "teleports-others"
      ],
      "kind": "magical-portals",
      "feat": "Prime Earth Circe teleports herself long distances and opens magical doorways for others; New Earth Circe crosses Earth and Olympus.",
      "source": "https://dc.fandom.com/wiki/Circe_(Prime_Earth)",
      "continuity": "DC Prime Earth Justice League Dark comics",
      "limitation": "Magic-dependent; travel and combat use are separate.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "dc:Swamp Thing": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "chloroportation",
      "feat": "Transfers consciousness through the Green and regrows his body in distant vegetation rather than traversing the intervening distance.",
      "source": "https://dc.fandom.com/wiki/Alec_Holland_(Prime_Earth)",
      "continuity": "DC Prime Earth Swamp Thing comics",
      "limitation": "Requires accessible plant life and connection to the Green; not conventional physical blink.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "dc:Trigon": [
    {
      "tag": "teleport",
      "tags": [
        "portals",
        "teleports-others",
        "dimensional-transport"
      ],
      "kind": "dimensional-portals",
      "feat": "Creates interdimensional portals and summons beings from other worlds, as documented in his Prime Earth power profile.",
      "source": "https://dc.fandom.com/wiki/Trigon_(Prime_Earth)",
      "continuity": "DC Prime Earth comics",
      "limitation": "Portal and external transport grant; no unrestricted self-blink inferred.",
      "verification": "needs-review",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "dc:Dream of the Endless": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "dream-realm-teleport",
      "feat": "New Earth Dream's power profile lists teleportation, consistent with his travel between the Dreaming and other realms.",
      "source": "https://dc.fandom.com/wiki/Dream_(New_Earth)",
      "continuity": "The Sandman (DC New Earth)",
      "limitation": "Dream-realm and supernatural travel; combat timing not established.",
      "verification": "needs-review",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "dc:Ares (DC)": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "divine-teleport",
      "feat": "Appears before Diana in Belgium after travelling from Britain in Wonder Woman (2017); New Earth Ares also has a documented teleportation power.",
      "source": "https://dcextendeduniverse.fandom.com/wiki/Ares",
      "continuity": "Wonder Woman (2017); DC film continuity",
      "limitation": "Divine teleportation; no unlimited combat use inferred.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "games:Bowser": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "magic-teleport",
      "feat": "Teleports across the battlefield in his second Super Mario 64 battle and away from Star Reactor in Super Mario Galaxy.",
      "source": "https://www.mariowiki.com/King_Koopa",
      "continuity": "Super Mario 64; Super Mario Galaxy",
      "limitation": "Specific magical movement, not merely a high-speed dash.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "games:Dante": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "air-trick",
      "feat": "Trickster Air Trick in Devil May Cry 5 relocates Dante directly above a targeted enemy.",
      "source": "https://bkbrent.com/dmc5/dante/",
      "continuity": "Devil May Cry 5 (2019)",
      "limitation": "Targeted Trickster move; does not imply long-distance travel.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "games:Ryu": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "ashura-senku",
      "feat": "Evil Ryu uses Ashura Senku teleport in Super Street Fighter IV: Arcade Edition.",
      "source": "https://streetfighter.fandom.com/wiki/Ashura_Senku",
      "continuity": "Super Street Fighter IV: Arcade Edition",
      "limitation": "Requires Evil Ryu form; no baseline Ryu teleportation claimed.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "mcu:Thor": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "portals",
        "teleports-others"
      ],
      "kind": "bifrost",
      "feat": "Uses Stormbreaker to summon the Bifrost and arrive in Wakanda with Rocket and Groot in Avengers: Infinity War.",
      "source": "https://en.wikipedia.org/wiki/Thor_(Marvel_Cinematic_Universe)",
      "continuity": "Avengers: Infinity War (2018)",
      "limitation": "Requires Stormbreaker for this feat.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "mcu:Odin": [
    {
      "tag": "teleport",
      "tags": [
        "portals",
        "teleports-others"
      ],
      "kind": "dark-magic-bifrost",
      "feat": "Sends Thor to Earth through dark magic when the Bifrost bridge is destroyed, as referenced in The Avengers.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Odin",
      "continuity": "The Avengers (2012)",
      "limitation": "External transport through dark magic; no independent self-blink inferred.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "mcu:Cassandra Nova": [
    {
      "tag": "teleport",
      "tags": [
        "portals",
        "teleports-others",
        "dimensional-transport"
      ],
      "kind": "sling-ring-portal",
      "feat": "Opens a portal from the Void to Earth-10005 for Deadpool and Wolverine in Deadpool & Wolverine.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Inter-Dimensional_Portal",
      "continuity": "Deadpool & Wolverine (2024)",
      "limitation": "Requires acquired sling ring; no innate teleportation claimed.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "mcu:Doctor Doom": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "mental-teleporter",
      "feat": "Doom's mental teleporter device allows him to instantly relocate himself and what he carries.",
      "source": "https://marvel.fandom.com/wiki/Mental_Teleporter_(Doctor_Doom)",
      "continuity": "Marvel Comics Earth-616",
      "limitation": "Device-dependent; no MCU film feat claimed.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "harrypotter:Winky": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "magical-teleport"
      ],
      "kind": "house-elf-apparition",
      "feat": "Winky's documented house-elf powers include Apparition and Disapparition despite ordinary wizard anti-Apparition restrictions.",
      "source": "https://harrypotter.fandom.com/wiki/Winky",
      "continuity": "Harry Potter novels, house-elf magic",
      "limitation": "Species-based documented power; no individual on-page teleport scene located.",
      "verification": "needs-review",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "harrypotter:Yusuf Kama": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "magical-teleport",
        "teleports-others"
      ],
      "kind": "apparition",
      "feat": "Apparates away from Grindelwald's black fire while rescuing Nagini in Fantastic Beasts: The Crimes of Grindelwald.",
      "source": "https://harrypotter.fandom.com/wiki/Yusuf_Kama",
      "continuity": "Fantastic Beasts: The Crimes of Grindelwald (2018)",
      "limitation": "Magical transport, including side-along rescue.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "harrypotter:Bill Weasley": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "magical-teleport"
      ],
      "kind": "apparition",
      "feat": "Bill Weasley Apparates to the Quidditch World Cup campsite in Goblet of Fire, chapter 7.",
      "source": "https://www.sparknotes.com/lit/potter4/section4/",
      "continuity": "Goblet of Fire (novel)",
      "limitation": "Anti-Apparition wards can block travel.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "harrypotter:Percy Weasley": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "magical-teleport"
      ],
      "kind": "apparition",
      "feat": "Percy Weasley Apparates to the Quidditch World Cup campsite in Goblet of Fire, chapter 7.",
      "source": "https://www.sparknotes.com/lit/potter4/section4/",
      "continuity": "Goblet of Fire (novel)",
      "limitation": "Anti-Apparition wards can block travel.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ],
  "harrypotter:Charlie Weasley": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "magical-teleport"
      ],
      "kind": "apparition",
      "feat": "Charlie Weasley Apparates to the Quidditch World Cup campsite in Goblet of Fire, chapter 7.",
      "source": "https://www.sparknotes.com/lit/potter4/section4/",
      "continuity": "Goblet of Fire (novel)",
      "limitation": "Anti-Apparition wards can block travel.",
      "verification": "credible",
      "audit": "2026-11-26-teleport-scan"
    }
  ]
});
/* ---- 2026-12 Force gods batch (Claude): Star Wars additions requested by Garrett (2026-12-08).
   Canon plus Legends, each record names its depiction. Sources are the StarWars Fandom (Wookieepedia)
   pages opened during research. Revan and Bane are deliberately not tagged: no specific, sourced
   power feat was confirmed, and a missing record is not a ruling that they lack the power. */
const CHARACTER_ABILITY_RECORDS_FORCE_GODS = {
  "starwars:Abeloth": [
    {"tag": "psychic", "tags": ["telekinesis", "mind-control"], "kind": "telekinesis / possession", "feat": "Suspends Vestara Khai in the air, throws her into a cavern wall and repels attackers with a Force wave; possesses Callista Ming, Akanah and Dyon Stadd, sharing her Force essence among several bodies.", "source": "https://starwars.fandom.com/wiki/Abeloth", "continuity": "Star Wars Legends: Fate of the Jedi novels", "limitation": "Possession works through hosts she has taken or shared her essence with", "verification": "credible", "audit": "2026-12-force-gods"},
    {"tag": "electric", "tags": ["electric-control"], "kind": "Force lightning", "feat": "Strikes Vestara Khai with Force lightning; Khai deflects it back at her.", "source": "https://starwars.fandom.com/wiki/Abeloth", "continuity": "Star Wars Legends: Fate of the Jedi novels", "verification": "credible", "audit": "2026-12-force-gods"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "Heals herself by feeding on the fear of Pydyr's population.", "source": "https://starwars.fandom.com/wiki/Abeloth", "continuity": "Star Wars Legends: Fate of the Jedi novels", "limitation": "Fed by fear and Force essence rather than constant", "verification": "credible", "audit": "2026-12-force-gods"}
  ],
  "starwars:The Father": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Sprouts wings from his back and flies to his fighting children.", "source": "https://starwars.fandom.com/wiki/Father_(Mortis)", "continuity": "The Clone Wars season 3 Mortis arc ('Overlords', 'Altar of Mortis', 'Ghosts of Mortis')", "verification": "credible", "audit": "2026-12-force-gods"},
    {"tag": "psychic", "tags": ["telekinesis", "mind-control"], "kind": "Force push / memory purge", "feat": "Unleashes a Force push that sends the Son and the Daughter flying out of a window, and purges Anakin's memories by touching his head with one finger.", "source": "https://starwars.fandom.com/wiki/Father_(Mortis)", "continuity": "The Clone Wars season 3 Mortis arc", "verification": "credible", "audit": "2026-12-force-gods"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "self-teleport", "feat": "Teleports instantly while testing Anakin on Mortis.", "source": "https://starwars.fandom.com/wiki/Father_(Mortis)", "continuity": "The Clone Wars season 3 Mortis arc", "limitation": "Powers tied to the realm of Mortis", "verification": "credible", "audit": "2026-12-force-gods"}
  ],
  "starwars:The Son": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies without his gargoyle form.", "source": "https://starwars.fandom.com/wiki/Son", "continuity": "The Clone Wars 'Altar of Mortis'", "verification": "credible", "audit": "2026-12-force-gods"},
    {"tag": "electric", "tags": ["electric-control"], "kind": "Force lightning", "feat": "Uses red Force lightning on his Father.", "source": "https://starwars.fandom.com/wiki/Son", "continuity": "The Clone Wars 'Altar of Mortis'", "verification": "credible", "audit": "2026-12-force-gods"},
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "telekinesis / Force push", "feat": "Wields telekinesis and Force push; also shows Anakin a vision of his future in the Well of the Dark Side.", "source": "https://starwars.fandom.com/wiki/Son", "continuity": "The Clone Wars 'Altar of Mortis' and 'Ghosts of Mortis'", "verification": "credible", "audit": "2026-12-force-gods"}
  ],
  "starwars:The Daughter": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "Flies in her griffin form.", "source": "https://starwars.fandom.com/wiki/Daughter", "continuity": "The Clone Wars season 3 Mortis arc", "verification": "credible", "audit": "2026-12-force-gods"},
    {"tag": "healing", "tags": ["heals-others"], "kind": "life transfer", "feat": "In her final moments she drains her remaining life force into Ahsoka Tano, using Anakin as a conduit, and restores Ahsoka to life.", "source": "https://starwars.fandom.com/wiki/Daughter", "continuity": "The Clone Wars 'Ghosts of Mortis'", "limitation": "One-time sacrifice that cost her life", "verification": "credible", "audit": "2026-12-force-gods"},
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "telekinesis / Force push", "feat": "Lifts her brother into the air and holds him in place; one Force push knocks the Son out of his gargoyle form.", "source": "https://starwars.fandom.com/wiki/Daughter", "continuity": "The Clone Wars season 3 Mortis arc", "verification": "credible", "audit": "2026-12-force-gods"}
  ],
  "starwars:Exar Kun": [
    {"tag": "psychic", "tags": ["telekinesis", "mind-control"], "kind": "telekinesis / domination", "feat": "Pulls his lightsaber to his hand, rips the Dark Holocron from Odan-Urr's grasp and flings Sylvar away; dominates Chancellor Sidrona's mind and makes him repeat his pronouncement.", "source": "https://starwars.fandom.com/wiki/Exar_Kun/Legends", "continuity": "Star Wars Legends: Tales of the Jedi comics (Dark Lords of the Sith, The Sith War)", "verification": "credible", "audit": "2026-12-force-gods"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "Sith sorcery / alchemy", "feat": "Uses Sith magic to freeze the Senate onlookers, and Sith alchemy to create terentateks and battle hydras.", "source": "https://starwars.fandom.com/wiki/Exar_Kun/Legends", "continuity": "Star Wars Legends: Tales of the Jedi comics (The Sith War #3, Dark Lords of the Sith #5)", "verification": "credible", "audit": "2026-12-force-gods"}
  ],
  "starwars:Starkiller": [
    {"tag": "psychic", "tags": ["telekinesis", "mind-control"], "kind": "telekinesis / mind trick", "feat": "Hurls debris and furniture in the duel with Rahm Kota, Force-chokes enemies, and on Kashyyyk puts one trooper to sleep and convinces another he is authorized to be there.", "source": "https://starwars.fandom.com/wiki/Galen_Marek", "continuity": "Star Wars Legends: The Force Unleashed (game, novel, comic)", "verification": "credible", "audit": "2026-12-force-gods"},
    {"tag": "electric", "tags": ["electric-control"], "kind": "Force lightning", "feat": "Kills a rancor with a bolt on the way to the Felucian village and redirects Palpatine's lightning back at him on the Death Star.", "source": "https://starwars.fandom.com/wiki/Galen_Marek", "continuity": "Star Wars Legends: The Force Unleashed", "verification": "credible", "audit": "2026-12-force-gods"},
    {"tag": "flight", "tags": ["pilot"], "kind": "pilot", "feat": "Described as a skilled pilot; flies the Rogue Shadow to Felucia and takes over piloting for the trip.", "source": "https://starwars.fandom.com/wiki/Galen_Marek", "continuity": "Star Wars Legends: The Force Unleashed", "limitation": "Pilot only; his Force jumps and leaps are not flight", "verification": "credible", "audit": "2026-12-force-gods"}
  ],
  "starwars:Darth Plagueis": [
    {"tag": "healing", "tags": ["heals-others"], "kind": "keeping others from death", "feat": "Palpatine says Plagueis could influence midi-chlorians to create life and keep the ones he cared about from dying.", "source": "https://starwars.fandom.com/wiki/Darth_Plagueis", "continuity": "Revenge of the Sith (2005); The Star Wars Book", "limitation": "Reported by Palpatine, not shown on screen in the sources reviewed; Plagueis could not save himself", "verification": "needs-review", "audit": "2026-12-force-gods"}
  ],
  "starwars:Darth Nihilus": [
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "telekinesis", "feat": "Possesses vast telekinetic abilities in addition to feeding on the Force energy of the planet Katarr.", "source": "https://www.comicvine.gamespot.com/darth-nihilus/4005-47874/", "continuity": "Star Wars Legends: Knights of the Old Republic II: The Sith Lords", "verification": "credible", "audit": "2026-12-force-gods"}
  ]
};
/* ---- 2026-12 Celestials batch (Claude): MCU additions requested by Garrett (2026-12-08). Every Celestial is about 2000 feet tall per Comic Vine; only that size is tagged. */
const CHARACTER_ABILITY_RECORDS_CELESTIALS = {
  "mcu:Arishem the Judge": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant size", "feat": "Each Celestial stands about 2000 feet; Exitar is 20,000 feet tall.", "source": "https://comicvine.gamespot.com/arishem-the-judge/4005-32857/", "continuity": "Marvel Comics: Celestials (Eternals, Fourth Host)", "verification": "credible", "audit": "2026-12-celestials"}
  ],
  "mcu:Tiamut the Dreaming Celestial": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant size", "feat": "Each Celestial stands about 2000 feet; Exitar is 20,000 feet tall.", "source": "https://comicvine.gamespot.com/arishem-the-judge/4005-32857/", "continuity": "Marvel Comics: Celestials (Eternals, Fourth Host)", "verification": "credible", "audit": "2026-12-celestials"}
  ],
  "mcu:Eson the Searcher": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant size", "feat": "Each Celestial stands about 2000 feet; Exitar is 20,000 feet tall.", "source": "https://comicvine.gamespot.com/arishem-the-judge/4005-32857/", "continuity": "Marvel Comics: Celestials (Eternals, Fourth Host)", "verification": "credible", "audit": "2026-12-celestials"}
  ],
  "mcu:Exitar the Exterminator": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant size", "feat": "Each Celestial stands about 2000 feet; Exitar is 20,000 feet tall.", "source": "https://comicvine.gamespot.com/arishem-the-judge/4005-32857/", "continuity": "Marvel Comics: Celestials (Eternals, Fourth Host)", "verification": "credible", "audit": "2026-12-celestials"}
  ],
  "mcu:Nezarr the Calculator": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant size", "feat": "Each Celestial stands about 2000 feet; Exitar is 20,000 feet tall.", "source": "https://comicvine.gamespot.com/arishem-the-judge/4005-32857/", "continuity": "Marvel Comics: Celestials (Eternals, Fourth Host)", "verification": "credible", "audit": "2026-12-celestials"}
  ],
  "mcu:Ziran the Tester": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant size", "feat": "Each Celestial stands about 2000 feet; Exitar is 20,000 feet tall.", "source": "https://comicvine.gamespot.com/arishem-the-judge/4005-32857/", "continuity": "Marvel Comics: Celestials (Eternals, Fourth Host)", "verification": "credible", "audit": "2026-12-celestials"}
  ],
  "mcu:Jemiah the Analyzer": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant size", "feat": "Each Celestial stands about 2000 feet; Exitar is 20,000 feet tall.", "source": "https://comicvine.gamespot.com/arishem-the-judge/4005-32857/", "continuity": "Marvel Comics: Celestials (Eternals, Fourth Host)", "verification": "credible", "audit": "2026-12-celestials"}
  ],
  "mcu:Gammenon the Gatherer": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant size", "feat": "Each Celestial stands about 2000 feet; Exitar is 20,000 feet tall.", "source": "https://comicvine.gamespot.com/arishem-the-judge/4005-32857/", "continuity": "Marvel Comics: Celestials (Eternals, Fourth Host)", "verification": "credible", "audit": "2026-12-celestials"}
  ],
  "mcu:Hargen the Measurer": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant size", "feat": "Each Celestial stands about 2000 feet; Exitar is 20,000 feet tall.", "source": "https://comicvine.gamespot.com/arishem-the-judge/4005-32857/", "continuity": "Marvel Comics: Celestials (Eternals, Fourth Host)", "verification": "credible", "audit": "2026-12-celestials"}
  ],
  "mcu:Oneg the Prober": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant size", "feat": "Each Celestial stands about 2000 feet; Exitar is 20,000 feet tall.", "source": "https://comicvine.gamespot.com/arishem-the-judge/4005-32857/", "continuity": "Marvel Comics: Celestials (Eternals, Fourth Host)", "verification": "credible", "audit": "2026-12-celestials"}
  ],
  "mcu:Tefral the Surveyor": [
    {"tag": "giants", "tags": ["giant-sized"], "kind": "giant size", "feat": "Each Celestial stands about 2000 feet; Exitar is 20,000 feet tall.", "source": "https://comicvine.gamespot.com/arishem-the-judge/4005-32857/", "continuity": "Marvel Comics: Celestials (Eternals, Fourth Host)", "verification": "credible", "audit": "2026-12-celestials"}
  ]
};
/* ---- 2026-12 Street Fighter batch (Claude): eight characters added at Garrett's request (2026-12-08).
   Sources are the Street Fighter Wiki pages opened during research. Characters not listed here have no
   sourced ability record; a missing record is not a ruling that they lack the power. */
const CHARACTER_ABILITY_RECORDS_STREET_FIGHTER = {
  "games:Ken Masters": [
    {"tag": "fire", "tags": ["fire-control"], "kind": "v-trigger fire", "feat": "Heat Rush channels flames through Ken's whole body, turning his Hadoken into the Shakunetsu Hadoken and adding flames to his Tatsumaki Senpukyaku and Shoryuken.", "source": "https://streetfighter.fandom.com/wiki/Heat_Rush", "continuity": "Street Fighter V", "limitation": "Temporary V-Trigger state", "verification": "credible", "audit": "2026-12-street-fighter"}
  ],
  "games:Akuma": [
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "ashura-senku", "feat": "Ashura Senku: Akuma glides to another spot and cannot be hit during the glide, so it works as a teleport.", "source": "https://streetfighter.fandom.com/wiki/Ashura_Senku", "continuity": "Super Street Fighter II Turbo through Street Fighter 6", "verification": "credible", "audit": "2026-12-street-fighter"}
  ],
  "games:Dhalsim": [
    {"tag": "fire", "tags": ["fire-control"], "kind": "yoga-fire", "feat": "Breathes a small fireball that burns the opponent (Yoga Fire).", "source": "https://streetfighter.fandom.com/wiki/Yoga_Fire", "continuity": "Street Fighter II through Street Fighter V", "verification": "credible", "audit": "2026-12-street-fighter"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "teleport", "feat": "In Street Fighter V he teleports to the other side of the opponent for crossups.", "source": "https://streetfighter.fandom.com/wiki/Yoga_Fire", "continuity": "Street Fighter V", "verification": "credible", "audit": "2026-12-street-fighter"}
  ],
  "games:Blanka": [
    {"tag": "electric", "tags": ["electric-control"], "kind": "electric-thunder", "feat": "Electric Thunder sends several thousand volts through his body, shocking anyone who touches him.", "source": "https://streetfighter.fandom.com/wiki/Electric_Thunder", "continuity": "Street Fighter II through Street Fighter 6", "limitation": "Close range only; he cannot move while it is active and it does not stop projectiles", "verification": "credible", "audit": "2026-12-street-fighter"}
  ],
};
/* ---- 2026-12 Mortal Kombat batch (Claude): eight characters added at Garrett's request (2026-12-08).
   Sources are the Mortal Kombat Wiki pages opened during research. A missing record is not a ruling that a character lacks the power. */
const CHARACTER_ABILITY_RECORDS_MORTAL_KOMBAT = {
  "games:Kitana": [
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "pixie-dust-teleport", "feat": "Pixie Dust Teleport: Kitana teleports, with a brief flight.", "source": "https://mortalkombat.fandom.com/wiki/Kitana", "continuity": "Mortal Kombat series", "verification": "credible", "audit": "2026-12-mortal-kombat"}
  ],
  "games:Kano": [
    {"tag": "tech", "tags": ["cyborg"], "kind": "cybernetic-eye", "feat": "Has a cybernetic eye implant with an Eye Laser, used from Deadly Alliance through Mortal Kombat X.", "source": "https://mortalkombat.fandom.com/wiki/Kano", "continuity": "Mortal Kombat series", "limitation": "Implant-dependent", "verification": "credible", "audit": "2026-12-mortal-kombat"}
  ],
  "games:Sonya Blade": [
    {"tag": "tech", "tags": ["gadgets"], "kind": "drone", "feat": "Calls in a drone in the Special Forces variation of Mortal Kombat X and a sentry gun in Mortal Kombat 11.", "source": "https://mortalkombat.fandom.com/wiki/Sonya_Blade", "continuity": "Mortal Kombat X and Mortal Kombat 11", "limitation": "Equipment-dependent", "verification": "credible", "audit": "2026-12-mortal-kombat"}
  ],
  "games:Jax": [
    {"tag": "tech", "tags": ["cyborg"], "kind": "bionic-arms", "feat": "Bionic armor plating covers both of his arms from Mortal Kombat 3 on.", "source": "https://mortalkombat.fandom.com/wiki/Jax_Briggs", "continuity": "Mortal Kombat series", "limitation": "Struggles without his enhancers in some depictions", "verification": "credible", "audit": "2026-12-mortal-kombat"}
  ],
  "games:Motaro": [
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "teleport", "feat": "Teleport: Motaro vanishes and reappears behind his opponent (Mortal Kombat 3 onward).", "source": "https://neoencyclopedia.fandom.com/wiki/Motaro", "continuity": "Mortal Kombat series", "limitation": "Can be interrupted before he reappears in Armageddon", "verification": "credible", "audit": "2026-12-mortal-kombat"}
  ],
  "games:Shang Tsung": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "sorcery", "feat": "Outworld sorcerer who steals souls, morphs into his opponents and conjures Flaming Skulls.", "source": "https://mortalkombat.fandom.com/wiki/Shang_Tsung", "continuity": "Mortal Kombat series", "limitation": "Withers without souls", "verification": "credible", "audit": "2026-12-mortal-kombat"}
  ]
};
/* ---- 2026-12 Campaign disposition rulings (Claude): yes decisions from data/campaign-dispositions/*.cjs that had no runtime grant.
   Each feat restates that record's rationale; the source is the first citation it names. Generated once from the ledger, then maintained by hand. */
const CHARACTER_ABILITY_RECORDS_CAMPAIGN_DISPOSITIONS = {
  "mcu:Arishem the Judge": [
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "campaign-ruling", "feat": "All Celestials are linked by quantum telepathy in the Celestial Pathology section, which gives Arishem a documented mental link.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Cinematic Universe (Eternals 2021) and Marvel Comics (Eternals 1976 series, Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "campaign-ruling", "feat": "Arishem was revived after the Beyonders' attack and again after the Horde, in addition to the species' instant limb regeneration.", "source": "https://marvel.fandom.com/wiki/Arishem_(Earth-616)", "continuity": "Marvel Cinematic Universe (Eternals 2021) and Marvel Comics (Eternals 1976 series, Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "mcu:Tiamut the Dreaming Celestial": [
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "campaign-ruling", "feat": "All Celestials are linked by quantum telepathy in the Celestial Pathology section, which gives Tiamut a documented mental link.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Cinematic Universe (Eternals 2021) and Marvel Comics (the Dreaming Celestial storyline)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "campaign-ruling", "feat": "Celestials regenerate lost limbs and are revived by brethren per the Celestials page, and Tiamut is a Celestial who was buried and later rejoined the Uni-Mind.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Cinematic Universe (Eternals 2021) and Marvel Comics (the Dreaming Celestial storyline)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "mcu:Eson the Searcher": [
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "campaign-ruling", "feat": "All Celestials are linked by quantum telepathy in the Celestial Pathology section, which gives Eson a documented mental link.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host) and the Marvel Cinematic Universe (Guardians of the Galaxy 2014 recording)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "campaign-ruling", "feat": "Celestials can instantly regenerate lost limbs and be revived by their brethren per the Nigh-Absolute Immortality section, so Eson is a healer of self.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host) and the Marvel Cinematic Universe (Guardians of the Galaxy 2014 recording)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "mcu:Exitar the Exterminator": [
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "campaign-ruling", "feat": "All Celestials are linked by quantum telepathy in the Celestial Pathology section, which gives Exitar a documented mental link.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Thor, Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "campaign-ruling", "feat": "Celestials can instantly regenerate lost limbs and be revived by their brethren per the Nigh-Absolute Immortality section, so Exitar is a healer of self.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Thor, Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "mcu:Nezarr the Calculator": [
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "campaign-ruling", "feat": "All Celestials are linked by quantum telepathy in the Celestial Pathology section, which gives Nezarr a documented mental link.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host, Thor #300)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "campaign-ruling", "feat": "In Thor #300 Nezarr lost an arm fighting Odin in Destroyer armor and regenerated it instantly, a specific feat on top of the species' regeneration.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host, Thor #300)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "mcu:Ziran the Tester": [
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "campaign-ruling", "feat": "All Celestials are linked by quantum telepathy in the Celestial Pathology section, which gives Ziran a documented mental link.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "campaign-ruling", "feat": "Celestials can instantly regenerate lost limbs and be revived by their brethren per the Nigh-Absolute Immortality section, so Ziran is a healer of self.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "mcu:Jemiah the Analyzer": [
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "campaign-ruling", "feat": "All Celestials are linked by quantum telepathy in the Celestial Pathology section, which gives Jemiah a documented mental link.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "campaign-ruling", "feat": "Celestials can instantly regenerate lost limbs and be revived by their brethren per the Nigh-Absolute Immortality section, so Jemiah is a healer of self.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "mcu:Gammenon the Gatherer": [
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "campaign-ruling", "feat": "All Celestials are linked by quantum telepathy in the Celestial Pathology section, which gives Gammenon a documented mental link.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "campaign-ruling", "feat": "Celestials can instantly regenerate lost limbs and be revived by their brethren per the Nigh-Absolute Immortality section, so Gammenon is a healer of self.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "mcu:Hargen the Measurer": [
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "campaign-ruling", "feat": "All Celestials are linked by quantum telepathy in the Celestial Pathology section, which gives Hargen a documented mental link.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "campaign-ruling", "feat": "Celestials can instantly regenerate lost limbs and be revived by their brethren per the Nigh-Absolute Immortality section, so Hargen is a healer of self.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "mcu:Oneg the Prober": [
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "campaign-ruling", "feat": "All Celestials are linked by quantum telepathy in the Celestial Pathology section, which gives Oneg a documented mental link.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "campaign-ruling", "feat": "Celestials can instantly regenerate lost limbs and be revived by their brethren per the Nigh-Absolute Immortality section, so Oneg is a healer of self.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "mcu:Tefral the Surveyor": [
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "campaign-ruling", "feat": "All Celestials are linked by quantum telepathy in the Celestial Pathology section, which gives Tefral a documented mental link.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "campaign-ruling", "feat": "Celestials can instantly regenerate lost limbs and be revived by their brethren per the Nigh-Absolute Immortality section, so Tefral is a healer of self.", "source": "https://marvel.fandom.com/wiki/Celestials", "continuity": "Marvel Comics (Fourth Host)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "games:Johnny Cage": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "campaign-ruling", "feat": "The page says his green shadow afterimages, dashes and kicks come from the magic of the Mediterranean war cult he descends from, and Forceball is a supernatural blast; Mortal Kombat 1 swaps this for a Hype meter.", "source": "https://mortalkombat.fandom.com/wiki/Johnny_Cage", "continuity": "Mortal Kombat series (Midway and NetherRealm games, 1992-2023) and its comics", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "games:Kitana": [
    {"tag": "flight", "tags": ["glide"], "kind": "campaign-ruling", "feat": "The powers section says she can fly to an extent, and Air Float (MKX, MK11) lifts her while airborne, which counts as a glide for Skyborne.", "source": "https://mortalkombat.fandom.com/wiki/Kitana", "continuity": "Mortal Kombat series (Midway and NetherRealm games, 1992-2023) and its comics, Edenian princess", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "campaign-ruling", "feat": "She uses Edenian wind magic through her war fans to raise tornadoes, and in Mortal Kombat 1 she charges them to lay wind traps.", "source": "https://mortalkombat.fandom.com/wiki/Kitana", "continuity": "Mortal Kombat series (Midway and NetherRealm games, 1992-2023) and its comics, Edenian princess", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "games:Kano": [
    {"tag": "fire", "tags": ["fire-weapon"], "kind": "campaign-ruling", "feat": "Molotov Cocktail sets an area ablaze and the enhanced Chemical Burn lights an opponent with a lighter, which are fire weapons.", "source": "https://mortalkombat.fandom.com/wiki/Kano", "continuity": "Mortal Kombat series (Midway and NetherRealm games, 1992-2023) and its comics, Black Dragon mercenary with cybernetic eye and heart", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "games:Shang Tsung": [
    {"tag": "fire", "tags": ["fire-control"], "kind": "campaign-ruling", "feat": "He fires flaming skulls, conjures a fiery cobra and uses fire pools, and the page ties him to fire.", "source": "https://mortalkombat.fandom.com/wiki/Shang_Tsung", "continuity": "Mortal Kombat series (Midway and NetherRealm games, 1992-2023) and its comics, soul-stealing sorcerer", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "campaign-ruling", "feat": "He creates portals and uses fire pools to teleport (Mortal Kombat vs. DC Universe), digs underground to reappear, and swaps places with foes.", "source": "https://mortalkombat.fandom.com/wiki/Shang_Tsung", "continuity": "Mortal Kombat series (Midway and NetherRealm games, 1992-2023) and its comics, soul-stealing sorcerer", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "campaign-ruling", "feat": "Soul Steal and Soul Well restore his health, and stolen souls keep his body from aging.", "source": "https://mortalkombat.fandom.com/wiki/Shang_Tsung", "continuity": "Mortal Kombat series (Midway and NetherRealm games, 1992-2023) and its comics, soul-stealing sorcerer", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "games:Goro": [
    {"tag": "fire", "tags": ["fire-control"], "kind": "campaign-ruling", "feat": "He is tied to the element of fire, shooting fireballs from his arms and mouth and breathing flame.", "source": "https://mortalkombat.fandom.com/wiki/Goro", "continuity": "Mortal Kombat series (Midway and NetherRealm games, 1992-2023) and its comics, four-armed Shokan prince", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "giants", "tags": ["giant-sized"], "kind": "campaign-ruling", "feat": "Goro is a towering four-armed Shokan whose stop-motion model stands near the Predator's height, the series' standard giant boss.", "source": "https://mortalkombat.fandom.com/wiki/Goro", "continuity": "Mortal Kombat series (Midway and NetherRealm games, 1992-2023) and its comics, four-armed Shokan prince", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "games:Shao Kahn": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "campaign-ruling", "feat": "Powers and Abilities credits soul absorption and soul theft through portals, and he revived Goro and Mileena (Trilogy); Dark Priest enchants his hammer, and he taught Skarlet Blood Magik.", "source": "https://mortalkombat.fandom.com/wiki/Shao_Kahn", "continuity": "Emperor of Outworld across the Mortal Kombat games (1993-2023, original timeline) and the MK comics", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "campaign-ruling", "feat": "He enslaved the thousands of souls that make up Ermac, and in the Battlewave comic he hypnotized and brainwashed Sonya; Powers and Abilities also lists lifting and throwing foes at range.", "source": "https://mortalkombat.fandom.com/wiki/Shao_Kahn", "continuity": "Emperor of Outworld across the Mortal Kombat games (1993-2023, original timeline) and the MK comics", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "teleport", "tags": ["self-teleport"], "kind": "campaign-ruling", "feat": "He uses portals to reach realms' souls and enters and exits Mortal Kombat 11 fights through green portals, which fits the portals tag.", "source": "https://mortalkombat.fandom.com/wiki/Shao_Kahn", "continuity": "Emperor of Outworld across the Mortal Kombat games (1993-2023, original timeline) and the MK comics", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "campaign-ruling", "feat": "He healed and revived Goro and revived Mileena in Mortal Kombat Trilogy, and Ridicule healed him in Deception and Armageddon.", "source": "https://mortalkombat.fandom.com/wiki/Shao_Kahn", "continuity": "Emperor of Outworld across the Mortal Kombat games (1993-2023, original timeline) and the MK comics", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "games:Akuma": [
    {"tag": "aquatic", "tags": ["swimmer"], "kind": "campaign-ruling", "feat": "In Street Fighter III: 3rd Strike he stays underwater under heavy pressure for long periods and destroys sunken ship ruins, which counts as a swimmer.", "source": "https://streetfighter.fandom.com/wiki/Akuma", "continuity": "Street Fighter series (Capcom games 1994-2023), Street Fighter Alpha: The Animation and UDON comics", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "fire", "tags": ["fire-control"], "kind": "campaign-ruling", "feat": "The Gou Hadoken and Shakunetsu Hadoken are fire-based fireballs.", "source": "https://streetfighter.fandom.com/wiki/Akuma", "continuity": "Street Fighter series (Capcom games 1994-2023), Street Fighter Alpha: The Animation and UDON comics", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "games:Cammy": [
    {"tag": "tech", "tags": ["gadgets"], "kind": "campaign-ruling", "feat": "Her Delta Red and Delta Blue gear, including holsters and utility belts, and her submachine-gun Cannon Spike weapons are documented gadgets.", "source": "https://streetfighter.fandom.com/wiki/Cammy", "continuity": "Street Fighter series (Capcom games 1993-2023), Street Fighter II: The Animated Movie and UDON comics", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "stealth", "tags": ["infiltration"], "kind": "campaign-ruling", "feat": "She is a covert operative for Delta Red and Delta Blue and a former Shadaloo assassin, and in Street Fighter 6 World Tour she tails the Avatar while blending into a crowd.", "source": "https://streetfighter.fandom.com/wiki/Cammy", "continuity": "Street Fighter series (Capcom games 1993-2023), Street Fighter II: The Animated Movie and UDON comics", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "games:Dhalsim": [
    {"tag": "flight", "tags": ["glide"], "kind": "campaign-ruling", "feat": "He uses a slow floating jump, Street Fighter V gives him the Yoga Float V-Skill, and in Street Fighter 6 he levitates, which counts as a glide for Skyborne.", "source": "https://streetfighter.fandom.com/wiki/Dhalsim", "continuity": "Street Fighter series (Capcom games 1991-2023), Street Fighter II V, the Street Fighter animated series and UDON comics", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "magic", "tags": ["spellcaster"], "kind": "campaign-ruling", "feat": "He is a yoga master whose fire, teleport and levitation come from mystic yoga, and the page cites a blessing from Agni and kundalini as possible sources.", "source": "https://streetfighter.fandom.com/wiki/Dhalsim", "continuity": "Street Fighter series (Capcom games 1991-2023), Street Fighter II V, the Street Fighter animated series and UDON comics", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "campaign-ruling", "feat": "Alpha 3 says he uses mind control powers to seek answers, and his spiritual powers made Cammy aware of Shadaloo's control.", "source": "https://streetfighter.fandom.com/wiki/Dhalsim", "continuity": "Street Fighter series (Capcom games 1991-2023), Street Fighter II V, the Street Fighter animated series and UDON comics", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "starwars:The Son": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "campaign-ruling", "feat": "He enters secure structures and starships unhindered and appears and disappears without alerting others.", "source": "https://starwars.fandom.com/wiki/Son", "continuity": "Star Wars Canon (The Clone Wars season 3, Mortis arc)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "starwars:Darth Revan": [
    {"tag": "electric", "tags": ["electric-control"], "kind": "campaign-ruling", "feat": "His Force lightning was lethal to the point of Force storm and he caught and redirected lightning with tutaminis.", "source": "https://hero.fandom.com/wiki/Revan", "continuity": "Star Wars Legends (Knights of the Old Republic games, The Old Republic, the Revan novel)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "tech", "tags": ["gadgets"], "kind": "campaign-ruling", "feat": "He built a Sith empire on the Star Forge, commanding it to produce his fleet, and wore armor and his iconic mask.", "source": "https://hero.fandom.com/wiki/Revan", "continuity": "Star Wars Legends (Knights of the Old Republic games, The Old Republic, the Revan novel)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "healing", "tags": ["heals-others"], "kind": "campaign-ruling", "feat": "The sources describe him as skilled in Force healing and able to recover from injuries rapidly.", "source": "https://hero.fandom.com/wiki/Revan", "continuity": "Star Wars Legends (Knights of the Old Republic games, The Old Republic, the Revan novel)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "starwars:Darth Bane": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "campaign-ruling", "feat": "He spent his life rediscovering Sith sorcery and alchemy and used Freedon Nadd's holocron to learn the dark side.", "source": "https://comicbook.com/comics/news/10-star-wars-legends-force-users-wreck-canon-luke-skywalker-mara-jade-darth-revan/", "continuity": "Star Wars Legends (Darth Bane novel trilogy)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "campaign-ruling", "feat": "He unleashes Force waves that send orbalisks flying and knock back five guards and a table.", "source": "https://comicvine.com/darth-bane/4005-44794/", "continuity": "Star Wars Legends (Darth Bane novel trilogy)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "electric", "tags": ["electric-control"], "kind": "campaign-ruling", "feat": "He fires Force lightning and nearly dies from his own lightning in Rule of Two.", "source": "https://www.tvtropes.org/pmwiki/pmwiki.php/Literature/DarthBane", "continuity": "Star Wars Legends (Darth Bane novel trilogy)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "starwars:Darth Plagueis": [
    {"tag": "magic", "tags": ["spellcaster"], "kind": "campaign-ruling", "feat": "He is believed to have perfected Sith alchemy, which the Wookieepedia calls magical dark side techniques.", "source": "https://starwars.fandom.com/wiki/Darth_Plagueis/Legends", "continuity": "Star Wars Canon (Revenge of the Sith mention) and Legends (Darth Plagueis novel)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "psychic", "tags": ["telekinesis"], "kind": "campaign-ruling", "feat": "He uses mind tricks, Force illusions and pushed a youngling to his death with the Force.", "source": "https://starwars.fandom.com/wiki/Darth_Plagueis/Legends", "continuity": "Star Wars Canon (Revenge of the Sith mention) and Legends (Darth Plagueis novel)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "electric", "tags": ["electric-control"], "kind": "campaign-ruling", "feat": "He absorbed blaster bolts and redirected them as Force lightning.", "source": "https://starwars.fandom.com/wiki/Darth_Plagueis/Legends", "continuity": "Star Wars Canon (Revenge of the Sith mention) and Legends (Darth Plagueis novel)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "stealth", "tags": ["infiltration"], "kind": "campaign-ruling", "feat": "He stowed away in a cargo container, posed as an accountant and hid his powers from the Jedi.", "source": "https://starwars.fandom.com/wiki/Darth_Plagueis/Legends", "continuity": "Star Wars Canon (Revenge of the Sith mention) and Legends (Darth Plagueis novel)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "starwars:Exar Kun": [
    {"tag": "tech", "tags": ["inventor"], "kind": "campaign-ruling", "feat": "He invented the double-bladed lightsaber and used a cortosis-woven battle suit, a Sith amulet and the Dark Reaper.", "source": "https://starwars.fandom.com/wiki/Exar_Kun/Legends", "continuity": "Star Wars Legends (Tales of the Jedi comics, Jedi Search and Dark Apprentice novels)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ],
  "starwars:Starkiller": [
    {"tag": "tech", "tags": ["gadgets"], "kind": "campaign-ruling", "feat": "He uses the Rogue Shadow with its cloaking device and wields lightsabers.", "source": "https://starwars.fandom.com/wiki/Galen_Marek", "continuity": "Star Wars Legends (The Force Unleashed games, novel and comics)", "verification": "credible", "audit": "2026-12-campaign-dispositions"},
    {"tag": "stealth", "tags": ["infiltration"], "kind": "campaign-ruling", "feat": "He moves through ducts and sewers and uses the Rogue Shadow's cloak to avoid detection.", "source": "https://starwars.fandom.com/wiki/Galen_Marek", "continuity": "Star Wars Legends (The Force Unleashed games, novel and comics)", "verification": "credible", "audit": "2026-12-campaign-dispositions"}
  ]
};
/* ---- 2026-12 X-Men batch (Claude): MCU additions requested by Garrett (2026-12-10). Sources are the Wikipedia pages cited in the research batch. A missing record is not a ruling that a character lacks the power. */
const CHARACTER_ABILITY_RECORDS_XMEN = {
  "mcu:Storm": [
    {
      "tag": "electric",
      "tags": [
        "electric-control"
      ],
      "kind": "electric-control",
      "feat": "Controls lightning as part of her weather control.",
      "source": "https://en.wikipedia.org/wiki/Storm_(Marvel_Comics)",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen"
    },
    {
      "tag": "ice",
      "tags": [
        "ice-control"
      ],
      "kind": "ice-control",
      "feat": "Summons blizzards and controls temperature.",
      "source": "https://en.wikipedia.org/wiki/Storm_(Marvel_Comics)",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen"
    },
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Summons wind currents strong enough to lift herself or others.",
      "source": "https://en.wikipedia.org/wiki/Storm_(Marvel_Comics)",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen"
    }
  ],
  "mcu:Rogue": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Gains flight from the absorbed Carol Danvers powers.",
      "source": "https://en.wikipedia.org/wiki/Rogue_(Marvel_Comics)",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen",
      "limitation": "Flight comes from absorbed Carol Danvers powers"
    }
  ],
  "mcu:Nightcrawler": [
    {"tag": "stealth", "tags": ["infiltration"], "kind": "shadow camouflage", "feat": "His indigo fur lets him become nearly invisible in shadows; Wikipedia lists 'camouflage in shadows' among his abilities. In X2 (2003) he teleports into the White House and attacks the President.", "scene": "X2 (2003): White House attack; Marvel comics: shadow camouflage", "source": "https://en.wikipedia.org/wiki/Nightcrawler_(character)", "sceneSource": "https://en.wikipedia.org/wiki/X2_(film)", "continuity": "Marvel Comics (Earth-616); X2 (2003)", "limitation": "Shadow camouflage only works in darkness", "audit": "2026-12"},
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "teleports-others"
      ],
      "kind": "self-teleport",
      "feat": "Teleports himself and carries passengers by stepping through another dimension.",
      "source": "https://en.wikipedia.org/wiki/Nightcrawler_(character)",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen",
      "limitation": "Short range; passengers exhaust both"
    }
  ],
  "mcu:Magneto": [
    {
      "tag": "electric",
      "tags": [
        "electric-control"
      ],
      "kind": "electric-control",
      "feat": "Controls electromagnetic fields and fires electromagnetic pulses.",
      "source": "https://en.wikipedia.org/wiki/Magneto_(Marvel_Comics)",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen"
    },
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies using the electromagnetic energy around Earth.",
      "source": "https://en.wikipedia.org/wiki/Magneto_(Marvel_Comics)",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen"
    }
  ],
  "mcu:Mystique": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "Infiltrates offices and organizations by shapeshifting into other people.",
      "source": "https://en.wikipedia.org/wiki/Mystique_(Marvel_Comics)",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen",
      "limitation": "Accelerated healing, not regeneration of lost limbs"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Has accelerated healing.",
      "source": "https://en.wikipedia.org/wiki/Mystique_(Marvel_Comics)",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen",
      "limitation": "Accelerated healing, not regeneration of lost limbs"
    }
  ],
  "mcu:Sabretooth": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Healing factor regenerates damaged tissue and grants immunity to most poisons and diseases.",
      "source": "https://en.wikipedia.org/wiki/Sabretooth_(character)",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen",
      "limitation": "Disabled by Scrambler and the Muramasa Blade"
    }
  ],
  "mcu:Apocalypse": [
    {
      "tag": "giants",
      "tags": ["size-change"],
      "kind": "size-change",
      "feat": "Apocalypse appears at giant size, towering over X-Factor when they reach his lunar chamber.",
      "scene": "X-Factor #67 (1991), Endgame Part 3: Lunar Opposition, final scene",
      "source": "https://comicvine.gamespot.com/x-factor-67-endgame-part-3-lunar-opposition/4000-34316/",
      "continuity": "Marvel Comics, Earth-616",
      "audit": "2026-12"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Regenerates from fatal injuries by controlling the atoms of his body.",
      "source": "https://en.wikipedia.org/wiki/Apocalypse_(Marvel_Comics)",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen",
      "limitation": "Listed among his powers on the page; no individual feat is named"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "Teleportation is listed among his powers.",
      "source": "https://en.wikipedia.org/wiki/Apocalypse_(Marvel_Comics)",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen",
      "limitation": "Listed among his powers on the page; no individual feat is named"
    },
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flight is listed among his powers.",
      "source": "https://en.wikipedia.org/wiki/Apocalypse_(Marvel_Comics)",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen",
      "limitation": "Listed among his powers on the page; no individual feat is named"
    },
    {
      "tag": "psychic",
      "tags": [
        "telekinesis",
        "telepathy"
      ],
      "kind": "telekinesis",
      "feat": "Telekinesis and telepathy are listed among his powers.",
      "source": "https://en.wikipedia.org/wiki/Apocalypse_(Marvel_Comics)",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen",
      "limitation": "Listed among his powers on the page; no individual feat is named"
    }
  ],
  "mcu:Juggernaut": [
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "His power comes from the Crimson Gem of Cyttorak, a mystical gem.",
      "source": "https://en.wikipedia.org/wiki/Juggernaut_(Marvel_Comics)",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen",
      "limitation": "Power depends on the gem"
    }
  ],
  "mcu:Mister Sinister": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Healing factor and regeneration from Apocalypse's genetic alteration.",
      "source": "https://en.wikipedia.org/wiki/Mister_Sinister",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen",
      "limitation": "Powers declined in later stories"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy",
        "telekinesis"
      ],
      "kind": "telepathy",
      "feat": "Telepathy and telekinesis gained from other mutants' genetic material.",
      "source": "https://en.wikipedia.org/wiki/Mister_Sinister",
      "continuity": "Marvel Comics: X-Men franchise",
      "verification": "credible",
      "audit": "2026-12-xmen",
      "limitation": "Powers declined in later stories"
    }
  ]
};
const CHARACTER_ABILITY_RECORDS_KNULL = {
  "mcu:Knull": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight",
        "mount"
      ],
      "kind": "natural-flight",
      "feat": "Flight is a named power in the Marvel Wiki Powers section, and he rides symbiote dragons into battle (Venom vol. 4 #12).",
      "source": "https://marvel.fandom.com/wiki/Knull_(Earth-616)",
      "continuity": "Marvel Comics Earth-616 (Venom 2018 series, King in Black)",
      "verification": "credible",
      "audit": "2026-12-knull",
      "limitation": "Flies under his own power; the dragons are separate symbiotes"
    },
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "Symbiote Domination: his hive mind took control of symbiote-bonded Avengers and X-Men in King in Black #1.",
      "source": "https://marvel.fandom.com/wiki/Knull_(Earth-616)",
      "continuity": "Marvel Comics Earth-616 (Venom 2018 series, King in Black)",
      "verification": "credible",
      "audit": "2026-12-knull",
      "limitation": "Works through symbiotes; freed codices can infiltrate the hive mind"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Regenerative Healing Factor is a named power on the Marvel Wiki page, and he returned after his destruction in King in Black #5.",
      "source": "https://marvel.fandom.com/wiki/Knull_(Earth-616)",
      "continuity": "Marvel Comics Earth-616 (Venom 2018 series, King in Black)",
      "verification": "credible",
      "audit": "2026-12-knull",
      "limitation": "Self-healing only; the Enigma Force's Uni-Power destroyed him outright"
    }
  ]
};
const CHARACTER_ABILITY_RECORDS_GHOST_RIDER = {
  "mcu:Ghost Rider (Johnny Blaze)": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "He transforms a launching rocket with hellfire and rides it into space to reach Galactus (Ghost Rider vs. Galactus #1, 2025).",
      "source": "https://vengeanceunbound.blogspot.com/2026/02/ghost-rider-vs-galactus-2025-1.html",
      "continuity": "Marvel Comics Earth-616: Ghost Rider vs. Galactus #1 (2025)",
      "verification": "credible",
      "audit": "2026-12-ghost-rider",
      "limitation": "Vehicle-dependent: rides what his hellfire transforms"
    },
    {
      "tag": "magic",
      "tags": [
        "spellcaster"
      ],
      "kind": "spellcaster",
      "feat": "Casts a five-point mystical gateway spell that carries the Thunderbolts to Hell (Thunderbolts vol. 3 #20.NOW); the Marvel Wiki lists Magic among his powers.",
      "source": "https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-616)",
      "continuity": "Marvel Comics Earth-616: Thunderbolts (2012-2014)",
      "verification": "credible",
      "audit": "2026-12-ghost-rider",
      "limitation": "Spells are not his specialty; this one backfired"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "soul-reading gaze",
      "feat": "The Penance Stare forces the guilty to relive every pain they caused and has pulled identities and information out of victims (Ghost Rider Annual vol. 2 #1; Ghost Rider vol. 10 #17).",
      "source": "https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-616)",
      "continuity": "Marvel Comics Earth-616 Johnny Blaze (Ghost Rider, 1972-2025)",
      "verification": "credible",
      "audit": "2026-12-ghost-rider",
      "limitation": "Fails on the remorseless and the soulless (Hulk, Galactus); blocked if his eye sockets are covered"
    },
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "Projects hellfire from his eyes, mouth, hands and chest as fireballs, waves and explosions, and absorbs any fire (Marvel Super-Heroes vol. 2 #11).",
      "source": "https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-616)",
      "continuity": "Marvel Comics Earth-616 Johnny Blaze (Ghost Rider, 1972-2025)",
      "verification": "credible",
      "audit": "2026-12-ghost-rider",
      "limitation": "Hellfire burns the soul first; blessed foes resist it"
    },
    {
      "tag": "teleport",
      "tags": [
        "portals",
        "teleports-others"
      ],
      "kind": "gateway spell",
      "feat": "His mystical gateway spell transports him and the Thunderbolts from Earth to Hell (Thunderbolts vol. 3 #20.NOW).",
      "source": "https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-616)",
      "continuity": "Marvel Comics Earth-616: Thunderbolts (2012-2014)",
      "verification": "credible",
      "audit": "2026-12-ghost-rider",
      "limitation": "Misfired: it was meant to bring Mercy to them"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Regrows lost limbs and his skull with hellfire, recovering even from Zadkiel's heavenly weapons (Ghost Rider vol. 6 #25).",
      "source": "https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-616)",
      "continuity": "Marvel Comics Earth-616 Johnny Blaze (Ghost Rider, 1972-2025)",
      "verification": "credible",
      "audit": "2026-12-ghost-rider",
      "limitation": "Self-healing only; Heaven-forged weapons can still mutilate him"
    },
    {
      "tag": "giants",
      "tags": [
        "size-change"
      ],
      "kind": "size-change",
      "feat": "Grows until he is comparable in size to Galactus (Ghost Rider vs. Galactus #1, 2025); also grew in Uncanny Avengers Annual #1.",
      "source": "https://vengeanceunbound.blogspot.com/2026/02/ghost-rider-vs-galactus-2025-1.html",
      "continuity": "Marvel Comics Earth-616: Ghost Rider vs. Galactus #1 (2025)",
      "verification": "credible",
      "audit": "2026-12-ghost-rider",
      "limitation": "Temporary growth; his normal height is 6 ft 2 in"
    }
  ]
};
const CHARACTER_ABILITY_RECORDS_DECEMBER_ROSTER = {
  "mcu:Blade": [
    {
      "tag": "tech",
      "kind": "gadgets",
      "feat": "Uses a bionic hand after losing his own, alongside specialized vampire-hunting equipment.",
      "source": "https://www.mightyavengers.net/glossary/characters/blade",
      "continuity": "Marvel Comics Earth-616 Eric Brooks, the adult Daywalker",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "His dhampir recovery is finite. The base profile uses his katana and regular equipment."
    },
    {
      "tag": "stealth",
      "kind": "infiltration",
      "feat": "Operates under the Ronin disguise during his undercover inquiry into the Deathwalkers in Mighty Avengers.",
      "source": "https://marvel.fandom.com/wiki/Eric_Brooks_(Earth-616)",
      "continuity": "Marvel Comics Earth-616 Eric Brooks, the adult Daywalker",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "His dhampir recovery is finite. The base profile uses his katana and regular equipment."
    },
    {
      "tag": "healing",
      "kind": "self-regeneration",
      "feat": "Dhampir physiology gives him documented recuperative powers beyond ordinary human healing.",
      "source": "https://www.mightyavengers.net/glossary/characters/blade",
      "continuity": "Marvel Comics Earth-616 Eric Brooks, the adult Daywalker",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "His dhampir recovery is finite. The base profile uses his katana and regular equipment."
    }
  ],
  "actionmovies:Connor MacLeod": [
    {
      "tag": "healing",
      "kind": "self-regeneration",
      "feat": "His first fatal battlefield wound closes and he revives, establishing the Immortals’ supernatural recovery.",
      "source": "https://catalog.afi.com/Film/57357-",
      "continuity": "Highlander (1986), Christopher Lambert’s adult Immortal before the Prize",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Decapitation can end his immortality. Quickening is a transfer after a duel, with no repeatable ranged lightning attack established."
    }
  ],
  "mcu:Vulcan": [
    {
      "tag": "flight",
      "kind": "natural-flight",
      "feat": "Controls electromagnetic and gravity fields to propel himself through air and space.",
      "source": "https://uncannyxmen.net/characters/vulcan",
      "continuity": "Marvel Comics Earth-616 Gabriel Summers after Deadly Genesis, including his tenure as Shi’ar Majestor",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Can manipulate an opponent’s energy. A direct physical rush can beat him, as Gladiator showed, and unstable emotions cost him composure."
    },
    {
      "tag": "electric",
      "kind": "electric-control",
      "feat": "Amplifies electrical fields into controlled discharges as part of his documented energy spectrum.",
      "source": "https://uncannyxmen.net/characters/vulcan",
      "continuity": "Marvel Comics Earth-616 Gabriel Summers after Deadly Genesis, including his tenure as Shi’ar Majestor",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Can manipulate an opponent’s energy. A direct physical rush can beat him, as Gladiator showed, and unstable emotions cost him composure."
    }
  ],
  "mcu:Surtur": [
    {
      "tag": "flight",
      "kind": "natural-flight",
      "feat": "Earth-616 Powers explicitly gives him levitation and high-speed aerial movement.",
      "source": "https://marvel.fandom.com/wiki/Surtur_(Earth-616)",
      "continuity": "Marvel Comics Earth-616 fire giant; the rekindled Thor: Ragnarok depiction is a separate form",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Odin can oppose him and Twilight can be turned on him. Extreme cold can cancel his fire under the right conditions, as with Ymir."
    },
    {
      "tag": "magic",
      "kind": "spellcaster",
      "feat": "Uses arcane powers to summon his enchanted blade and open passages within the Nine Worlds.",
      "source": "https://marvel.fandom.com/wiki/Surtur_(Earth-616)",
      "continuity": "Marvel Comics Earth-616 fire giant; the rekindled Thor: Ragnarok depiction is a separate form",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Odin can oppose him and Twilight can be turned on him. Extreme cold can cancel his fire under the right conditions, as with Ymir."
    },
    {
      "tag": "fire",
      "kind": "fire-control",
      "feat": "Creates and controls intense heat and flames through his living flame physiology.",
      "source": "https://marvel.fandom.com/wiki/Surtur_(Earth-616)",
      "continuity": "Marvel Comics Earth-616 fire giant; the rekindled Thor: Ragnarok depiction is a separate form",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Odin can oppose him and Twilight can be turned on him. Extreme cold can cancel his fire under the right conditions, as with Ymir."
    },
    {
      "tag": "teleport",
      "kind": "portals",
      "feat": "Opens interdimensional portals connecting locations in the Nine Worlds.",
      "source": "https://marvel.fandom.com/wiki/Surtur_(Earth-616)",
      "continuity": "Marvel Comics Earth-616 fire giant; the rekindled Thor: Ragnarok depiction is a separate form",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Odin can oppose him and Twilight can be turned on him. Extreme cold can cancel his fire under the right conditions, as with Ymir."
    },
    {
      "tag": "giants",
      "kind": "size-change",
      "feat": "Earth-616 depicts him at enormous scale and explicitly gives him the power to alter his size.",
      "source": "https://marvel.fandom.com/wiki/Surtur_(Earth-616)",
      "continuity": "Marvel Comics Earth-616 fire giant; the rekindled Thor: Ragnarok depiction is a separate form",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Odin can oppose him and Twilight can be turned on him. Extreme cold can cancel his fire under the right conditions, as with Ymir."
    }
  ],
  "dc:Kilowog": [
    {
      "tag": "flight",
      "kind": "powered-flight",
      "feat": "A Green Lantern power ring provides powered flight through atmosphere and space.",
      "source": "https://dcuguide.com/Green_Lantern_Power_Rings",
      "continuity": "DC Comics mainstream Kilowog, primarily New Earth Green Lantern Corps",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Power-ring constructs depend on concentration and charge. His natural strength survives ring loss but cannot replace its shields and ranged reach."
    },
    {
      "tag": "psychic",
      "kind": "telepathy",
      "feat": "Bolovaxian physiology lets him communally link minds with his own people; it does not control opponents.",
      "source": "https://dc.fandom.com/wiki/Kilowog_(New_Earth)",
      "continuity": "DC Comics mainstream Kilowog, primarily New Earth Green Lantern Corps",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Power-ring constructs depend on concentration and charge. His natural strength survives ring loss but cannot replace its shields and ranged reach."
    },
    {
      "tag": "tech",
      "kind": "gadgets",
      "feat": "The Guardians’ rechargeable power ring makes his combat constructs and protective field.",
      "source": "https://dcuguide.com/Green_Lantern_Power_Rings",
      "continuity": "DC Comics mainstream Kilowog, primarily New Earth Green Lantern Corps",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Power-ring constructs depend on concentration and charge. His natural strength survives ring loss but cannot replace its shields and ranged reach."
    },
    {
      "tag": "giants",
      "kind": "natural-giant",
      "feat": "The New Earth physical profile lists Kilowog at 8 ft 3 in, above the Giants threshold.",
      "source": "https://dc.fandom.com/wiki/Kilowog_(New_Earth)",
      "continuity": "DC Comics mainstream Kilowog, primarily New Earth Green Lantern Corps",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Power-ring constructs depend on concentration and charge. His natural strength survives ring loss but cannot replace its shields and ranged reach."
    }
  ],
  "mcu:Gladiator (Marvel)": [
    {
      "tag": "flight",
      "kind": "natural-flight",
      "feat": "Strontian augmentation gives him self-powered flight and survival in vacuum.",
      "source": "https://uncannyxmen.net/characters/gladiator",
      "continuity": "Marvel Comics Earth-616 Kallark of the Shi’ar, including his tenure as Majestor",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Loss of confidence reduces Strontian output. Heat vision remains a targeted attack requiring a clear line."
    },
    {
      "tag": "ice",
      "kind": "ice-control",
      "feat": "His augmented lung capacity produces freezing breath, expressly listed in his powers.",
      "source": "https://uncannyxmen.net/characters/gladiator",
      "continuity": "Marvel Comics Earth-616 Kallark of the Shi’ar, including his tenure as Majestor",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Loss of confidence reduces Strontian output. Heat vision remains a targeted attack requiring a clear line."
    }
  ],
  "mcu:Wonder Man": [
    {
      "tag": "flight",
      "kind": "powered-flight",
      "feat": "Early comics show him flying on a jet harness, while later ionic control lets him fly under his own power.",
      "source": "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/",
      "continuity": "Marvel Comics Earth-616 Simon Williams in his corporeal ionic-empowered state",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Energy disruption can destabilize Simon. His pacifist choices can limit willingness to attack, and his strength is the base offense."
    },
    {
      "tag": "tech",
      "kind": "gadgets",
      "feat": "His original combat flight depends on Stark’s shoulder-mounted jet equipment.",
      "source": "https://comicbookrealm.com/report/character/905/wonder%2Bman",
      "continuity": "Marvel Comics Earth-616 Simon Williams in his corporeal ionic-empowered state",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Energy disruption can destabilize Simon. His pacifist choices can limit willingness to attack, and his strength is the base offense."
    },
    {
      "tag": "healing",
      "kind": "self-regeneration",
      "feat": "Simon can recover or reconstitute through his ionic physiology, as in the post-death Avengers return.",
      "source": "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/",
      "continuity": "Marvel Comics Earth-616 Simon Williams in his corporeal ionic-empowered state",
      "verification": "credible",
      "audit": "2026-12-roster",
      "limitation": "Energy disruption can destabilize Simon. His pacifist choices can limit willingness to attack, and his strength is the base offense."
    }
  ]
};
const CHARACTER_ABILITY_RECORDS_ANIME = {
  "anime:Goku": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies by Bukūjutsu ki flight, learned while training under Kami before the 23rd tournament, and fights in the air from the Saiyan saga on (Dragon Ball Wiki: Goku, techniques).",
      "source": "https://dragonball.fandom.com/wiki/Goku",
      "continuity": "Akira Toriyama and Toyotarou canon: Dragon Ball, Dragon Ball Z, Dragon Ball Super (manga and anime), the Battle of Gods to Super Hero films and Dragon Ball Daim",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "Read Krillin's memories by touching his head when he reached Namek, and he locks on to people by sensing their ki (Dragon Ball ch. 285; Dragon Ball Wiki: Goku, Namek saga).",
      "source": "https://dragonball.fandom.com/wiki/Goku",
      "continuity": "Akira Toriyama and Toyotarou canon: Dragon Ball, Dragon Ball Z, Dragon Ball Super (manga and anime), the Battle of Gods to Super Hero films and Dragon Ball Daim",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "Instant Transmission, learned on Yardrat, moves him instantly to any ki he senses; he used it to carry Cell to King Kai's planet (Dragon Ball ch. 412).",
      "source": "https://dragonball.fandom.com/wiki/Instant_Transmission",
      "continuity": "Akira Toriyama and Toyotarou canon: Dragon Ball, Dragon Ball Z, Dragon Ball Super (manga and anime), the Battle of Gods to Super Hero films and Dragon Ball Daim",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    }
  ],
  "anime:Frieza": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies and hovers in every battle on Namek and Earth, and he crossed space under his own power (Dragon Ball Wiki: Frieza, Abilities).",
      "source": "https://dragonball.fandom.com/wiki/Frieza",
      "continuity": "Akira Toriyama and Toyotarou canon: Dragon Ball Z (Namek and Trunks arcs), Resurrection 'F', Dragon Ball Super (Tournament of Power, Granolah arc) and the Super",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "psychic",
      "tags": [
        "telekinesis"
      ],
      "kind": "telekinesis",
      "feat": "Uses telekinesis to hurl Goku and lift and throw boulders on Namek, listed as one of his powers (Dragon Ball ch. 320-325; Dragon Ball Wiki: Frieza).",
      "source": "https://dragonball.fandom.com/wiki/Frieza",
      "continuity": "Akira Toriyama and Toyotarou canon: Dragon Ball Z (Namek and Trunks arcs), Resurrection 'F', Dragon Ball Super (Tournament of Power, Granolah arc) and the Super",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    }
  ],
  "anime:Piccolo": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies by ki in every battle from the Saiyan saga on, and he taught Gohan to fly (Dragon Ball Wiki: Piccolo, Abilities).",
      "source": "https://dragonball.fandom.com/wiki/Piccolo",
      "continuity": "Akira Toriyama canon: Piccolo Jr. from the 23rd tournament through Dragon Ball Z, Dragon Ball Super and Dragon Ball Super: Super Hero (2022)",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "Uses Magic Materialization to create clothes, weighted training gear and Gohan's first gi out of nothing (Dragon Ball ch. 205-207; Dragon Ball Wiki: Piccolo).",
      "source": "https://dragonball.fandom.com/wiki/Piccolo",
      "continuity": "Akira Toriyama canon: Piccolo Jr. from the 23rd tournament through Dragon Ball Z, Dragon Ball Super and Dragon Ball Super: Super Hero (2022)",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "Speaks telepathically to Gohan and others and read Kami's and Goku's plans by telepathy (Dragon Ball Wiki: Piccolo, Telepathy).",
      "source": "https://dragonball.fandom.com/wiki/Piccolo",
      "continuity": "Akira Toriyama canon: Piccolo Jr. from the 23rd tournament through Dragon Ball Z, Dragon Ball Super and Dragon Ball Super: Super Hero (2022)",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Namekian regeneration lets him regrow lost arms, as he did after Nappa's attack and against Frieza (Dragon Ball ch. 220, ch. 297).",
      "source": "https://dragonball.fandom.com/wiki/Piccolo",
      "continuity": "Akira Toriyama canon: Piccolo Jr. from the 23rd tournament through Dragon Ball Z, Dragon Ball Super and Dragon Ball Super: Super Hero (2022)",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "giants",
      "tags": [
        "size-change"
      ],
      "kind": "size-change",
      "feat": "His Giant Form makes him tower over the arena against Goku in the 23rd tournament (Dragon Ball ch. 186-188).",
      "source": "https://dragonball.fandom.com/wiki/Piccolo",
      "continuity": "Akira Toriyama canon: Piccolo Jr. from the 23rd tournament through Dragon Ball Z, Dragon Ball Super and Dragon Ball Super: Super Hero (2022)",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    }
  ],
  "anime:Hit": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies to meet Goku and fights in the air during their contract duel (Dragon Ball Super ep. 72; Dragon Ball Wiki: Hit, Abilities).",
      "source": "https://dragonball.fandom.com/wiki/Hit",
      "continuity": "Akira Toriyama and Toyotarou canon: Dragon Ball Super, Universe 6 vs 7 tournament, the hit on Goku and the Tournament of Power (anime and manga)",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "A legendary assassin who strikes unseen: his invisible blows and hidden approach let him kill Goku on contract (Dragon Ball Super ep. 71-72).",
      "source": "https://dragonball.fandom.com/wiki/Hit",
      "continuity": "Akira Toriyama and Toyotarou canon: Dragon Ball Super, Universe 6 vs 7 tournament, the hit on Goku and the Tournament of Power (anime and manga)",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    }
  ],
  "anime:Shenron": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "A serpentine dragon who rises into the sky when summoned and coils in the air above the Dragon Balls (Dragon Ball Wiki: Shenron).",
      "source": "https://dragonball.fandom.com/wiki/Shenron",
      "continuity": "Akira Toriyama canon: Earth's Eternal Dragon from Dragon Ball through Dragon Ball Super and Daima",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "A magical wish-granting dragon created by Kami's Dragon Balls, who restores life and grants wishes by magic (Dragon Ball Wiki: Shenron).",
      "source": "https://dragonball.fandom.com/wiki/Shenron",
      "continuity": "Akira Toriyama canon: Earth's Eternal Dragon from Dragon Ball through Dragon Ball Super and Daima",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "heals-others"
      ],
      "kind": "heals-others",
      "feat": "Restores the dead to life and health, as he did for Goku and for everyone Cell killed (Dragon Ball ch. 216-217, ch. 418).",
      "source": "https://dragonball.fandom.com/wiki/Shenron",
      "continuity": "Akira Toriyama canon: Earth's Eternal Dragon from Dragon Ball through Dragon Ball Super and Daima",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "An enormous serpent dragon who fills the sky above Goku and his friends (Dragon Ball Wiki: Shenron, Appearance).",
      "source": "https://dragonball.fandom.com/wiki/Shenron",
      "continuity": "Akira Toriyama canon: Earth's Eternal Dragon from Dragon Ball through Dragon Ball Super and Daima",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    }
  ],
  "anime:Satoru Gojo": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Uses Limitless to float and fly, hovering over Shibuya and fighting Sukuna in mid-air (Jujutsu Kaisen ch. 89, ch. 225; Jujutsu Kaisen Wiki).",
      "source": "https://jujutsu-kaisen.fandom.com/wiki/Satoru_Gojo",
      "continuity": "Gege Akutami's Jujutsu Kaisen manga (2018-2024), Jujutsu Kaisen 0 and the MAPPA anime",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "magic",
      "tags": [
        "spellcaster"
      ],
      "kind": "spellcaster",
      "feat": "A jujutsu sorcerer who casts cursed techniques and a Domain Expansion, Unlimited Void, the series' form of sorcery (Wikipedia: Satoru Gojo, Abilities).",
      "source": "https://en.wikipedia.org/wiki/Satoru_Gojo",
      "continuity": "Gege Akutami's Jujutsu Kaisen manga (2018-2024), Jujutsu Kaisen 0 and the MAPPA anime",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "Uses Blue's attraction to move instantly across Shibuya and between floors, which the wiki calls teleportation (Jujutsu Kaisen ch. 84-89; Jujutsu Kaisen Wiki).",
      "source": "https://jujutsu-kaisen.fandom.com/wiki/Satoru_Gojo",
      "continuity": "Gege Akutami's Jujutsu Kaisen manga (2018-2024), Jujutsu Kaisen 0 and the MAPPA anime",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Mastered Reverse Cursed Technique to heal a slit throat and pierced skull against Toji (Jujutsu Kaisen ch. 75).",
      "source": "https://jujutsu-kaisen.fandom.com/wiki/Satoru_Gojo",
      "continuity": "Gege Akutami's Jujutsu Kaisen manga (2018-2024), Jujutsu Kaisen 0 and the MAPPA anime",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    }
  ],
  "anime:Ichigo Kurosaki": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Soul Reapers stand on spirit particles, and Ichigo runs and fights in mid-air over fake Karakura Town against Aizen (Bleach ch. 391-422; Bleach Wiki).",
      "source": "https://bleach.fandom.com/wiki/Ichigo_Kurosaki",
      "continuity": "Tite Kubo's Bleach manga (2001-2016), anime including Thousand-Year Blood War",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    }
  ],
  "anime:Tobi (Obito Uchiha)": [
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "Used his Sharingan to put the Fourth Mizukage under his control and to control the Nine-Tails (Naruto ch. 503, ch. 600).",
      "source": "https://naruto.fandom.com/wiki/Obito_Uchiha",
      "continuity": "Masashi Kishimoto's Naruto and Naruto Shippuden (manga 1999-2014, anime), from Obito's Kakashi Gaiden childhood to his death in the Fourth Shinobi World War",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "An Uchiha who uses Fire Release: Great Fireball and other fire techniques in the Fourth Shinobi War (Naruto Wiki: Obito, Nature Transformation).",
      "source": "https://naruto.fandom.com/wiki/Obito_Uchiha",
      "continuity": "Masashi Kishimoto's Naruto and Naruto Shippuden (manga 1999-2014, anime), from Obito's Kakashi Gaiden childhood to his death in the Fourth Shinobi World War",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "Slipped into Konoha unseen on the night of Naruto's birth and hid his identity behind the Tobi mask for years (Naruto ch. 500-503).",
      "source": "https://naruto.fandom.com/wiki/Obito_Uchiha",
      "continuity": "Masashi Kishimoto's Naruto and Naruto Shippuden (manga 1999-2014, anime), from Obito's Kakashi Gaiden childhood to his death in the Fourth Shinobi World War",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "teleport",
      "tags": [
        "dimensional-transport"
      ],
      "kind": "dimensional-transport",
      "feat": "Kamui warps him and others instantly to and from its own dimension (Naruto Wiki: Kamui).",
      "source": "https://naruto.fandom.com/wiki/Kamui",
      "continuity": "Masashi Kishimoto's Naruto and Naruto Shippuden (manga 1999-2014, anime), from Obito's Kakashi Gaiden childhood to his death in the Fourth Shinobi World War",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    }
  ],
  "anime:Jinbe": [
    {
      "tag": "aquatic",
      "tags": [
        "water-breathing"
      ],
      "kind": "water-breathing",
      "feat": "A whale shark Fish-Man who breathes under water and controls currents with Fish-Man Jujutsu (One Piece Wiki: Jinbe).",
      "source": "https://onepiece.fandom.com/wiki/Jinbe",
      "continuity": "Eiichiro Oda's One Piece manga and anime, from Impel Down and Marineford through Wano and Egghead, as helmsman of the Straw Hat Pirates",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "He stands 301 cm (about 9 ft 10 in) tall, towering over the Straw Hats (One Piece Wiki: Jinbe).",
      "source": "https://onepiece.fandom.com/wiki/Jinbe",
      "continuity": "Eiichiro Oda's One Piece manga and anime, from Impel Down and Marineford through Wano and Egghead, as helmsman of the Straw Hat Pirates",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    }
  ],
  "anime:Koro-sensei": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies at Mach 20, crossing the world in minutes, as on his trips to Hawaii between classes (Assassination Classroom ch. 1-3).",
      "source": "https://assassinationclassroom.fandom.com/wiki/Koro-sensei",
      "continuity": "Yūsei Matsui's Assassination Classroom manga (2012-2016) and anime",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Regenerates tentacles and wounds almost instantly, a named ability on his wiki page (Assassination Classroom Wiki: Koro-sensei).",
      "source": "https://assassinationclassroom.fandom.com/wiki/Koro-sensei",
      "continuity": "Yūsei Matsui's Assassination Classroom manga (2012-2016) and anime",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    }
  ],
  "anime:Doraemon": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "Flies with the Take-copter, a propeller gadget from his pocket, throughout the manga and films (Wikipedia: Doraemon).",
      "source": "https://en.wikipedia.org/wiki/Doraemon_(character)",
      "continuity": "Fujiko F. Fujio's Doraemon manga (1969-1996), anime series and films",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "tech",
      "tags": [
        "robot-or-ai"
      ],
      "kind": "robot-or-ai",
      "feat": "A 22nd-century robot whose four-dimensional pocket holds futuristic gadgets (Wikipedia: Doraemon).",
      "source": "https://en.wikipedia.org/wiki/Doraemon_(character)",
      "continuity": "Fujiko F. Fujio's Doraemon manga (1969-1996), anime series and films",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    },
    {
      "tag": "teleport",
      "tags": [
        "portals"
      ],
      "kind": "portals",
      "feat": "The Anywhere Door moves him instantly to any place he names (Doraemon Wiki: Anywhere Door).",
      "source": "https://doraemon.fandom.com/wiki/Anywhere_Door",
      "continuity": "Fujiko F. Fujio's Doraemon manga (1969-1996), anime series and films",
      "verification": "credible",
      "audit": "2026-12-anime",
      "limitation": "Reviewed for the Anime pool add; see the research record for limits."
    }
  ]
};
const CHARACTER_ABILITY_RECORDS_MARVEL45 = {
  "mcu:Venom": [
    {
      "tag": "aquatic",
      "tags": [
        "water-breathing"
      ],
      "kind": "water-breathing",
      "feat": "The symbiote filters air so Eddie can survive underwater and in toxic environments (Wikipedia: Eddie Brock, powers).",
      "source": "https://en.wikipedia.org/wiki/Eddie_Brock",
      "continuity": "Eddie Brock as Venom: Marvel Comics Earth-616 from The Amazing Spider-Man #299-300 (1988) through King in Black (2021) and later Venom series, the comics being ",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "The symbiote camouflages him and morphs disguises, and he slips past Spider-Man's spider-sense to ambush him (Wikipedia: Eddie Brock).",
      "source": "https://en.wikipedia.org/wiki/Eddie_Brock",
      "continuity": "Eddie Brock as Venom: Marvel Comics Earth-616 from The Amazing Spider-Man #299-300 (1988) through King in Black (2021) and later Venom series, the comics being ",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His regenerative healing factor repairs damage seemingly without limit; he reformed from charred bones (Marvel Database: Edward Brock).",
      "source": "https://marvel.fandom.com/wiki/Edward_Brock_(Earth-616)",
      "continuity": "Eddie Brock as Venom: Marvel Comics Earth-616 from The Amazing Spider-Man #299-300 (1988) through King in Black (2021) and later Venom series, the comics being ",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    }
  ],
  "mcu:Carnage": [
    {
      "tag": "magic",
      "tags": [
        "spellcaster"
      ],
      "kind": "spellcaster",
      "feat": "He used dark magic from the Darkhold to banish Flash Thompson to the Darkhold Dimension (Carnage, 2023, #4; Marvel.com).",
      "source": "https://www.marvel.com/articles/comics/carnage-symbiote-god-explained",
      "continuity": "Cletus Kasady as Carnage: Marvel Comics Earth-616 from The Amazing Spider-Man #361 (1992) through Absolute Carnage (2019), Extreme Carnage (2021) and Carnage (2",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "From inside the symbiote hive mind he telepathically controlled several symbiotes and corrupted Phage and Agony (Extreme Carnage Alpha #1).",
      "source": "https://www.marvel.com/articles/comics/carnage-symbiote-god-explained",
      "continuity": "Cletus Kasady as Carnage: Marvel Comics Earth-616 from The Amazing Spider-Man #361 (1992) through Absolute Carnage (2019), Extreme Carnage (2021) and Carnage (2",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "The symbiote camouflages him and slips past Spider-Man's spider-sense, letting him strike unseen (Wikipedia: Cletus Kasady).",
      "source": "https://en.wikipedia.org/wiki/Cletus_Kasady",
      "continuity": "Cletus Kasady as Carnage: Marvel Comics Earth-616 from The Amazing Spider-Man #361 (1992) through Absolute Carnage (2019), Extreme Carnage (2021) and Carnage (2",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "The symbiote kept him alive after the Sentry tore him in half and has rebuilt him after repeated deaths (Wikipedia: Cletus Kasady).",
      "source": "https://en.wikipedia.org/wiki/Cletus_Kasady",
      "continuity": "Cletus Kasady as Carnage: Marvel Comics Earth-616 from The Amazing Spider-Man #361 (1992) through Absolute Carnage (2019), Extreme Carnage (2021) and Carnage (2",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    }
  ],
  "mcu:Red Hulk": [
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "Anger makes him radiate rising heat; he melted desert sand into a glass disc dozens of feet across (Hulk vol. 2 #6).",
      "source": "https://en.wikipedia.org/wiki/Red_Hulk",
      "continuity": "General Thaddeus \"Thunderbolt\" Ross as the Red Hulk: Marvel Comics Earth-616 from Hulk (2008) #1, plus Captain America: Brave New World (2025)",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Marvel.com lists a rapid healing factor among the Red Hulk's powers, alongside his gamma durability.",
      "source": "https://www.marvel.com/articles/comics/how-thaddeus-thunderbolt-ross-became-red-hulk-explained",
      "continuity": "General Thaddeus \"Thunderbolt\" Ross as the Red Hulk: Marvel Comics Earth-616 from Hulk (2008) #1, plus Captain America: Brave New World (2025)",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    }
  ],
  "mcu:Mephisto": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "He levitates and rises through the air in his clashes with the Silver Surfer, moving freely without wings.",
      "source": "https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics)",
      "continuity": "Mephisto: Marvel Comics Earth-616 from Silver Surfer #3 (1968) through the Council of Reds (Avengers, 2022-2023), plus Ironheart (2025)",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    },
    {
      "tag": "magic",
      "tags": [
        "spellcaster"
      ],
      "kind": "spellcaster",
      "feat": "He wields vast magic, alters time and reality and rewrote Spider-Man's marriage out of history (One More Day; Wikipedia: Mephisto).",
      "source": "https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics)",
      "continuity": "Mephisto: Marvel Comics Earth-616 from Silver Surfer #3 (1968) through the Council of Reds (Avengers, 2022-2023), plus Ironheart (2025)",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "His powers include illusions and memory manipulation; he tricked the Silver Surfer into believing he was dead (Silver Surfer #133-137).",
      "source": "https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics)",
      "continuity": "Mephisto: Marvel Comics Earth-616 from Silver Surfer #3 (1968) through the Council of Reds (Avengers, 2022-2023), plus Ironheart (2025)",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    },
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "Hellfire is his signature weapon as lord of a fiery Hell, the same infernal fire he bound into Ghost Rider (Marvel.com).",
      "source": "https://www.marvel.com/articles/comics/mephisto-marvel-king-hell-lord-explainer",
      "continuity": "Mephisto: Marvel Comics Earth-616 from Silver Surfer #3 (1968) through the Council of Reds (Avengers, 2022-2023), plus Ironheart (2025)",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "He appears and vanishes at will, crossing between his Hell and Earth to strike deals with his victims (Wikipedia: Mephisto).",
      "source": "https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics)",
      "continuity": "Mephisto: Marvel Comics Earth-616 from Silver Surfer #3 (1968) through the Council of Reds (Avengers, 2022-2023), plus Ironheart (2025)",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "heals-others"
      ],
      "kind": "heals-others",
      "feat": "He healed the dying May Parker in One More Day and regenerates his own body in his domain (Infinity Gauntlet #5).",
      "source": "https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics)",
      "continuity": "Mephisto: Marvel Comics Earth-616 from Silver Surfer #3 (1968) through the Council of Reds (Avengers, 2022-2023), plus Ironheart (2025)",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    },
    {
      "tag": "giants",
      "tags": [
        "size-change"
      ],
      "kind": "size-change",
      "feat": "His powers include size-shifting, and he looms to enormous size over heroes in his own realm (Wikipedia: Mephisto, powers).",
      "source": "https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics)",
      "continuity": "Mephisto: Marvel Comics Earth-616 from Silver Surfer #3 (1968) through the Council of Reds (Avengers, 2022-2023), plus Ironheart (2025)",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    }
  ],
  "mcu:Miles Morales": [
    {
      "tag": "electric",
      "tags": [
        "electric-control"
      ],
      "kind": "electric-control",
      "feat": "His venom strike channels bioelectric energy through his gloves and webbing to paralyze foes, and the mega venom blast bursts outward (Wikipedia: Miles Morales).",
      "source": "https://en.wikipedia.org/wiki/Miles_Morales",
      "continuity": "Miles Morales as Spider-Man: Marvel Comics from Ultimate Fallout #4 (2011), on Earth-616 since Secret Wars (2015); the Spider-Verse films and Insomniac games ar",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He fights with web-shooters, first Peter Parker's from May Parker and later a S.H.I.E.L.D. set (Wikipedia: Miles Morales).",
      "source": "https://en.wikipedia.org/wiki/Miles_Morales",
      "continuity": "Miles Morales as Spider-Man: Marvel Comics from Ultimate Fallout #4 (2011), on Earth-616 since Secret Wars (2015); the Spider-Verse films and Insomniac games ar",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    },
    {
      "tag": "stealth",
      "tags": [
        "invisibility"
      ],
      "kind": "invisibility",
      "feat": "His camouflage matches his surroundings, clothes included, making him effectively invisible (Wikipedia: Miles Morales).",
      "source": "https://en.wikipedia.org/wiki/Miles_Morales",
      "continuity": "Miles Morales as Spider-Man: Marvel Comics from Ultimate Fallout #4 (2011), on Earth-616 since Secret Wars (2015); the Spider-Verse films and Insomniac games ar",
      "verification": "credible",
      "audit": "2026-12-marvel-top45",
      "limitation": "Reviewed for the Marvel top-45 add; see the research record for limits."
    }
  ]
};
const CHARACTER_ABILITY_RECORDS_TOONS45 = {
  "toons:Twilight Sparkle": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "As an alicorn since Magical Mystery Cure she flies on her own wings, and flew against Tirek in Twilight's Kingdom (My Little Pony Wiki).",
      "source": "https://mlp.fandom.com/wiki/Twilight_Sparkle",
      "continuity": "Twilight Sparkle in My Little Pony: Friendship Is Magic (2010-2019), My Little Pony: The Movie (2017) and the IDW comics; the alicorn princess of seasons 4 to 9",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "magic",
      "tags": [
        "spellcaster"
      ],
      "kind": "spellcaster",
      "feat": "The most powerful unicorn spellcaster in Equestria and the Element of Magic, casting levitation, shields and transformation spells (Wikipedia).",
      "source": "https://en.wikipedia.org/wiki/Twilight_Sparkle",
      "continuity": "Twilight Sparkle in My Little Pony: Friendship Is Magic (2010-2019), My Little Pony: The Movie (2017) and the IDW comics; the alicorn princess of seasons 4 to 9",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "Her teleportation spell blinks her across rooms and towns, a signature spell from the first season on (My Little Pony Wiki).",
      "source": "https://mlp.fandom.com/wiki/Twilight_Sparkle",
      "continuity": "Twilight Sparkle in My Little Pony: Friendship Is Magic (2010-2019), My Little Pony: The Movie (2017) and the IDW comics; the alicorn princess of seasons 4 to 9",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ],
  "toons:Rainbow Dash": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "A pegasus who flies at supersonic speed and broke the sound barrier with a Sonic Rainboom (Sonic Rainboom, S1E16).",
      "source": "https://en.wikipedia.org/wiki/Rainbow_Dash",
      "continuity": "Rainbow Dash in My Little Pony: Friendship Is Magic (2010-2019), its film and IDW comics",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ],
  "toons:Flame Princess": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "She flies by propelling herself on her own flames in her fights across Ooo (Adventure Time Wiki: Flame Princess).",
      "source": "https://adventuretime.fandom.com/wiki/Flame_Princess",
      "continuity": "Flame Princess (Phoebe) in Adventure Time (2010-2018) and its continuations",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "A fire elemental whose body is living flame and who throws fireballs; she burned through the Ice Kingdom in Incendium (Adventure Time Wiki).",
      "source": "https://adventuretime.fandom.com/wiki/Flame_Princess",
      "continuity": "Flame Princess (Phoebe) in Adventure Time (2010-2018) and its continuations",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ],
  "toons:Megamind": [
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "He fights with his own inventions: the de-gun, brainbots, a holographic disguise watch and an invisible car (Megamind, 2010).",
      "source": "https://en.wikipedia.org/wiki/Megamind",
      "continuity": "Megamind in Megamind (2010), Megamind: The Button of Doom (2011) and Megamind vs. the Doom Syndicate (2024)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "His holographic watch disguised him as Bernard and as Metro Man, fooling Roxanne and the city (Megamind, 2010).",
      "source": "https://en.wikipedia.org/wiki/Megamind",
      "continuity": "Megamind in Megamind (2010), Megamind: The Button of Doom (2011) and Megamind vs. the Doom Syndicate (2024)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ],
  "toons:Ice King": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "He flies by flapping his beard in many episodes (Adventure Time Wiki: Ice King).",
      "source": "https://adventuretime.fandom.com/wiki/Ice_King",
      "continuity": "Ice King (Simon Petrikov) in Adventure Time (2010-2018) and Adventure Time: Fionna and Cake (2023-)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "His power comes from a magic crown, an enchanted artifact, and he casts ice spells with it (Wikipedia: Ice King).",
      "source": "https://en.wikipedia.org/wiki/Ice_King",
      "continuity": "Ice King (Simon Petrikov) in Adventure Time (2010-2018) and Adventure Time: Fionna and Cake (2023-)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "ice",
      "tags": [
        "ice-control"
      ],
      "kind": "ice-control",
      "feat": "He throws ice bolts and builds ice constructs with the crown's magic (Adventure Time Wiki: Ice King).",
      "source": "https://adventuretime.fandom.com/wiki/Ice_King",
      "continuity": "Ice King (Simon Petrikov) in Adventure Time (2010-2018) and Adventure Time: Fionna and Cake (2023-)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "electric",
      "tags": [
        "electric-control"
      ],
      "kind": "electric-control",
      "feat": "Besides ice, he shoots lightning from his hands with the crown's power in several episodes (Adventure Time Wiki: Ice King, abilities).",
      "source": "https://adventuretime.fandom.com/wiki/Ice_King",
      "continuity": "Ice King (Simon Petrikov) in Adventure Time (2010-2018) and Adventure Time: Fionna and Cake (2023-)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ],
  "toons:Light Fury": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "A Fury-class dragon who flies at great speed, out-flying Toothless in The Hidden World (HTTYD Wiki).",
      "source": "https://howtotrainyourdragon.fandom.com/wiki/Light_Fury",
      "continuity": "The Light Fury in How to Train Your Dragon: The Hidden World (2019) and the Homecoming special (2019)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "She fires plasma blasts, the Fury species' fire, to attack and to cloak herself (HTTYD Wiki: Light Fury).",
      "source": "https://howtotrainyourdragon.fandom.com/wiki/Light_Fury",
      "continuity": "The Light Fury in How to Train Your Dragon: The Hidden World (2019) and the Homecoming special (2019)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "stealth",
      "tags": [
        "invisibility"
      ],
      "kind": "invisibility",
      "feat": "She turns invisible by heating her scales in her own plasma blast and stalks Toothless unseen (The Hidden World, HTTYD Wiki).",
      "source": "https://howtotrainyourdragon.fandom.com/wiki/Light_Fury",
      "continuity": "The Light Fury in How to Train Your Dragon: The Hidden World (2019) and the Homecoming special (2019)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ],
  "toons:Dragon (Shrek)": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "She flies with Shrek and Donkey on her back to crash Fiona's wedding (Shrek, 2001).",
      "source": "https://en.wikipedia.org/wiki/Dragon_(Shrek)",
      "continuity": "Dragon in Shrek (2001), Shrek 2 (2004), Shrek the Third (2007) and Shrek Forever After (2010)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "She breathes fire to guard Fiona's castle and chase Shrek and Donkey (Shrek, 2001).",
      "source": "https://en.wikipedia.org/wiki/Dragon_(Shrek)",
      "continuity": "Dragon in Shrek (2001), Shrek 2 (2004), Shrek the Third (2007) and Shrek Forever After (2010)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "A huge dragon who swallows Farquaad whole and carries Shrek and Donkey on her back (Shrek, 2001).",
      "source": "https://en.wikipedia.org/wiki/Dragon_(Shrek)",
      "continuity": "Dragon in Shrek (2001), Shrek 2 (2004), Shrek the Third (2007) and Shrek Forever After (2010)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ],
  "toons:Shere Khan": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "He stalks his prey silently through the grass before pouncing, as when he hunts Mowgli (Disney Wiki: Shere Khan).",
      "source": "https://disney.fandom.com/wiki/Shere_Khan",
      "continuity": "Shere Khan in Disney's The Jungle Book (1967), The Jungle Book 2 (2003) and TaleSpin (1990-1991)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ],
  "toons:Princess Bubblegum": [
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "The Candy Kingdom's chief scientist, she builds robots, the Gumball Guardians and weapons (Adventure Time Wiki).",
      "source": "https://adventuretime.fandom.com/wiki/Princess_Bubblegum",
      "continuity": "Princess Bonnibel Bubblegum in Adventure Time (2010-2018), Distant Lands (2020-2021) and Fionna and Cake (2023-)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Her gum body regenerates, and she rebuilt herself after losing much of her mass (Adventure Time Wiki: Princess Bubblegum).",
      "source": "https://adventuretime.fandom.com/wiki/Princess_Bubblegum",
      "continuity": "Princess Bonnibel Bubblegum in Adventure Time (2010-2018), Distant Lands (2020-2021) and Fionna and Cake (2023-)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ],
  "toons:Manny (Ice Age)": [
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "A woolly mammoth well over eight feet tall who towers over Sid and Diego (Ice Age Wiki: Manny).",
      "source": "https://iceage.fandom.com/wiki/Manny",
      "continuity": "Manny in the Ice Age films (2002-2016) and The Ice Age Adventures of Buck Wild (2022)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ],
  "toons:The Mask": [
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "His powers come from the Mask of Loki, a magical artifact of the Norse trickster god (The Mask franchise, Wikipedia).",
      "source": "https://en.wikipedia.org/wiki/The_Mask_(franchise)",
      "continuity": "The Mask (Stanley Ipkiss) in The Mask: Animated Series (1995-1997), continuing the 1994 film, and the Dark Horse Mask comics",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "He recovers instantly from being flattened, shot or blown up, with cartoon invulnerability (The Mask: Animated Series).",
      "source": "https://en.wikipedia.org/wiki/The_Mask:_Animated_Series",
      "continuity": "The Mask (Stanley Ipkiss) in The Mask: Animated Series (1995-1997), continuing the 1994 film, and the Dark Horse Mask comics",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ],
  "toons:White Diamond": [
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "She drains a Gem's color with a ray from her eyes and controls it so it mimics her moves and speech (Change Your Mind; Steven Universe Wiki).",
      "source": "https://steven-universe.fandom.com/wiki/White_Diamond",
      "continuity": "White Diamond in Steven Universe (2013-2019), Steven Universe: The Movie (2019) and Steven Universe Future (2019-2020)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "heals-others"
      ],
      "kind": "heals-others",
      "feat": "She can reverse the corruption of Gems, healing them alongside the other Diamonds (Steven Universe Wiki: White Diamond).",
      "source": "https://steven-universe.fandom.com/wiki/White_Diamond",
      "continuity": "White Diamond in Steven Universe (2013-2019), Steven Universe: The Movie (2019) and Steven Universe Future (2019-2020)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "The tallest of the Diamonds, towering over ordinary Gems many times their size (Steven Universe Wiki: White Diamond).",
      "source": "https://steven-universe.fandom.com/wiki/White_Diamond",
      "continuity": "White Diamond in Steven Universe (2013-2019), Steven Universe: The Movie (2019) and Steven Universe Future (2019-2020)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ],
  "toons:Pink Diamond": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "She hid her identity for thousands of years as Rose Quartz, posing as a Quartz soldier even to most Crystal Gems (Steven Universe Wiki).",
      "source": "https://steven-universe.fandom.com/wiki/Pink_Diamond",
      "continuity": "Pink Diamond in Steven Universe (2013-2019), Steven Universe: The Movie (2019) and Steven Universe Future (2019-2020); the Diamond form as the roster default, w",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "heals-others"
      ],
      "kind": "heals-others",
      "feat": "Her tears heal injuries, which Pearl says she used even in Diamond form (Steven Universe Wiki: Pink Diamond).",
      "source": "https://steven-universe.fandom.com/wiki/Pink_Diamond",
      "continuity": "Pink Diamond in Steven Universe (2013-2019), Steven Universe: The Movie (2019) and Steven Universe Future (2019-2020); the Diamond form as the roster default, w",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "Smaller than the other Diamonds, she still towered over standard Gems in her Diamond form (Steven Universe Wiki).",
      "source": "https://steven-universe.fandom.com/wiki/Pink_Diamond",
      "continuity": "Pink Diamond in Steven Universe (2013-2019), Steven Universe: The Movie (2019) and Steven Universe Future (2019-2020); the Diamond form as the roster default, w",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ],
  "toons:Lapis Lazuli": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "She flies on wings made of water and carried Steven through the sky (Steven Universe Wiki: Lapis Lazuli).",
      "source": "https://steven-universe.fandom.com/wiki/Lapis_Lazuli",
      "continuity": "Lapis Lazuli in Steven Universe (2013-2019), Steven Universe: The Movie (2019) and Steven Universe Future (2019-2020)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "aquatic",
      "tags": [
        "water-control"
      ],
      "kind": "water-control",
      "feat": "She controls water at will, raised the entire ocean and held Jasper at the bottom of the sea as Malachite (Steven Universe Wiki).",
      "source": "https://steven-universe.fandom.com/wiki/Lapis_Lazuli",
      "continuity": "Lapis Lazuli in Steven Universe (2013-2019), Steven Universe: The Movie (2019) and Steven Universe Future (2019-2020)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ],
  "toons:The Iron Giant": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "He flies on rocket jets from his feet and flew up to intercept the nuclear missile (The Iron Giant, 1999).",
      "source": "https://en.wikipedia.org/wiki/The_Iron_Giant",
      "continuity": "The Iron Giant in The Iron Giant (1999)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "tech",
      "tags": [
        "robot-or-ai"
      ],
      "kind": "robot-or-ai",
      "feat": "He is an alien war robot with built-in ray weapons and rocket flight (The Iron Giant, 1999).",
      "source": "https://en.wikipedia.org/wiki/The_Iron_Giant",
      "continuity": "The Iron Giant in The Iron Giant (1999)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His scattered parts find each other and reassemble him after the explosion (The Iron Giant, 1999).",
      "source": "https://en.wikipedia.org/wiki/The_Iron_Giant",
      "continuity": "The Iron Giant in The Iron Giant (1999)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "A robot about 50 feet tall (The Iron Giant, 1999) (The Iron Giant, The Iron Giant (1999)).",
      "source": "https://en.wikipedia.org/wiki/The_Iron_Giant",
      "continuity": "The Iron Giant in The Iron Giant (1999)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ],
  "toons:Captain Planet": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "He flies at great speed to every disaster (Captain Planet and the Planeteers).",
      "source": "https://en.wikipedia.org/wiki/Captain_Planet_and_the_Planeteers",
      "continuity": "Captain Planet in Captain Planet and the Planeteers (1990-1992) and The New Adventures of Captain Planet (1993-1996)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "aquatic",
      "tags": [
        "water-control"
      ],
      "kind": "water-control",
      "feat": "He commands water among the combined powers of the five rings and fights in the sea (Captain Planet Wiki).",
      "source": "https://captainplanet.fandom.com/wiki/Captain_Planet",
      "continuity": "Captain Planet in Captain Planet and the Planeteers (1990-1992) and The New Adventures of Captain Planet (1993-1996)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    },
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "He wields the fire ring's power and turns into the elements, fire included (Captain Planet Wiki).",
      "source": "https://captainplanet.fandom.com/wiki/Captain_Planet",
      "continuity": "Captain Planet in Captain Planet and the Planeteers (1990-1992) and The New Adventures of Captain Planet (1993-1996)",
      "verification": "credible",
      "audit": "2026-12-toons-top45",
      "limitation": "Reviewed for the Toons top-45 add; see the research record for limits."
    }
  ]
};
const CHARACTER_ABILITY_RECORDS_MIXED45 = {
  "games:Wario": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "The Jet pot lets him fly across stages in Wario Land: Super Mario Land 3 (Super Mario Wiki: Wario).",
      "source": "https://www.mariowiki.com/Wario",
      "continuity": "Wario across Super Mario Land 2 (1992), the Wario Land series (1994-2008), Wario World (2003), WarioWare (2003-) and Super Smash Bros. (2008-)",
      "verification": "credible",
      "audit": "2026-12-mixed-top45",
      "limitation": "Reviewed for the top-45 add; see the research record for limits."
    },
    {
      "tag": "fire",
      "tags": [
        "fire-weapon"
      ],
      "kind": "fire-weapon",
      "feat": "The Dragon pot lets him breathe fire at enemies in Wario Land: Super Mario Land 3 (Super Mario Wiki: Wario).",
      "source": "https://www.mariowiki.com/Wario",
      "continuity": "Wario across Super Mario Land 2 (1992), the Wario Land series (1994-2008), Wario World (2003), WarioWare (2003-) and Super Smash Bros. (2008-)",
      "verification": "credible",
      "audit": "2026-12-mixed-top45",
      "limitation": "Reviewed for the top-45 add; see the research record for limits."
    }
  ],
  "actionmovies:Hellboy": [
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "He fights with holy relics and charms and wields Excalibur in The Wild Hunt; his Right Hand of Doom is a mystic artifact (Wikipedia: Hellboy).",
      "source": "https://en.wikipedia.org/wiki/Hellboy",
      "continuity": "Hellboy (2004 film, Ron Perlman), its sequel Hellboy II: The Golden Army (2008) and Mike Mignola's Dark Horse comics; the 2019 reboot is not counted; the roster",
      "verification": "credible",
      "audit": "2026-12-mixed-top45",
      "limitation": "Reviewed for the top-45 add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "A healing factor lets him recover quickly from nearly all injuries and makes him immune to disease (Wikipedia: Hellboy).",
      "source": "https://en.wikipedia.org/wiki/Hellboy",
      "continuity": "Hellboy (2004 film, Ron Perlman), its sequel Hellboy II: The Golden Army (2008) and Mike Mignola's Dark Horse comics; the 2019 reboot is not counted; the roster",
      "verification": "credible",
      "audit": "2026-12-mixed-top45",
      "limitation": "Reviewed for the top-45 add; see the research record for limits."
    }
  ],
  "actionmovies:Pennywise": [
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "Its deadlights hypnotise anyone who looks into them, and it casts fear illusions on the Losers (Wikipedia: It (character)).",
      "source": "https://en.wikipedia.org/wiki/It_(character)",
      "continuity": "Pennywise the Dancing Clown in It: Chapter One (2017 film, released as It) and It Chapter Two (2019), with the prequel series It: Welcome to Derry (2025); the 1",
      "verification": "credible",
      "audit": "2026-12-mixed-top45",
      "limitation": "Reviewed for the top-45 add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "It recovers from a bolt gun shot to the head and an impaling in It (2017) and returns whole in Chapter Two (Stephen King Wiki).",
      "source": "https://stephenking.fandom.com/wiki/It_(Creature)",
      "continuity": "Pennywise the Dancing Clown in It: Chapter One (2017 film, released as It) and It Chapter Two (2019), with the prequel series It: Welcome to Derry (2025); the 1",
      "verification": "credible",
      "audit": "2026-12-mixed-top45",
      "limitation": "Reviewed for the top-45 add; see the research record for limits."
    },
    {
      "tag": "giants",
      "tags": [
        "size-change"
      ],
      "kind": "size-change",
      "feat": "It grows into a towering clown-spider hybrid in It Chapter Two (Wikipedia: It (character)).",
      "source": "https://en.wikipedia.org/wiki/It_(character)",
      "continuity": "Pennywise the Dancing Clown in It: Chapter One (2017 film, released as It) and It Chapter Two (2019), with the prequel series It: Welcome to Derry (2025); the 1",
      "verification": "credible",
      "audit": "2026-12-mixed-top45",
      "limitation": "Reviewed for the top-45 add; see the research record for limits."
    }
  ],
  "actionmovies:RoboCop": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "A jetpack lets him fly into battle against the Rehab in RoboCop 3 (Wikipedia: RoboCop 3).",
      "source": "https://en.wikipedia.org/wiki/RoboCop_3",
      "continuity": "RoboCop (Alex Murphy) in RoboCop (1987), RoboCop 2 (1990) and RoboCop 3 (1993), with the comics that continue them (Marvel 1990-1992, Dark Horse RoboCop Versus ",
      "verification": "credible",
      "audit": "2026-12-mixed-top45",
      "limitation": "Reviewed for the top-45 add; see the research record for limits."
    },
    {
      "tag": "tech",
      "tags": [
        "cyborg"
      ],
      "kind": "cyborg",
      "feat": "A cyborg in titanium armor with a targeting system, data spike and Auto-9 built by OCP (Wikipedia: RoboCop (character)).",
      "source": "https://en.wikipedia.org/wiki/RoboCop_(character)",
      "continuity": "RoboCop (Alex Murphy) in RoboCop (1987), RoboCop 2 (1990) and RoboCop 3 (1993), with the comics that continue them (Marvel 1990-1992, Dark Horse RoboCop Versus ",
      "verification": "credible",
      "audit": "2026-12-mixed-top45",
      "limitation": "Reviewed for the top-45 add; see the research record for limits."
    }
  ],
  "actionmovies:Neytiri": [
    {
      "tag": "flight",
      "tags": [
        "mount"
      ],
      "kind": "mount",
      "feat": "Rides her ikran Seze through the skies and into the Battle of the Tree of Souls (Avatar Wiki).",
      "source": "https://james-camerons-avatar.fandom.com/wiki/Neytiri",
      "continuity": "Neytiri in Avatar (2009), Avatar: The Way of Water (2022) and Avatar: Fire and Ash (2025), with the Dark Horse Avatar comics; the roster version is the Avatar (",
      "verification": "credible",
      "audit": "2026-12-mixed-top45",
      "limitation": "Reviewed for the top-45 add; see the research record for limits."
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "A hunter who stalks Jake unseen through the night forest before saving him from the viperwolves (Avatar Wiki).",
      "source": "https://james-camerons-avatar.fandom.com/wiki/Neytiri",
      "continuity": "Neytiri in Avatar (2009), Avatar: The Way of Water (2022) and Avatar: Fire and Ash (2025), with the Dark Horse Avatar comics; the roster version is the Avatar (",
      "verification": "credible",
      "audit": "2026-12-mixed-top45",
      "limitation": "Reviewed for the top-45 add; see the research record for limits."
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "Na'vi like Neytiri stand about three meters tall, well over the eight-foot giants line (Wikipedia: Neytiri).",
      "source": "https://en.wikipedia.org/wiki/Neytiri",
      "continuity": "Neytiri in Avatar (2009), Avatar: The Way of Water (2022) and Avatar: Fire and Ash (2025), with the Dark Horse Avatar comics; the roster version is the Avatar (",
      "verification": "credible",
      "audit": "2026-12-mixed-top45",
      "limitation": "Reviewed for the top-45 add; see the research record for limits."
    }
  ],
  "actionmovies:Snake Eyes": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "Moves silently as a ninja infiltrator; his creed is move with the wind and you will never be heard (Wikipedia: Snake Eyes).",
      "source": "https://en.wikipedia.org/wiki/Snake_Eyes_(G.I._Joe)",
      "continuity": "Snake Eyes (Ray Park) in G.I. Joe: The Rise of Cobra (2009) and G.I. Joe: Retaliation (2013), with the Marvel and IDW G.I. Joe comics; the 2021 Snake Eyes reboo",
      "verification": "credible",
      "audit": "2026-12-mixed-top45",
      "limitation": "Reviewed for the top-45 add; see the research record for limits."
    }
  ],
  "actionmovies:Storm Shadow": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "A ninja assassin trained by the Arashikage clan to strike unseen for Cobra (Wikipedia: Storm Shadow).",
      "source": "https://en.wikipedia.org/wiki/Storm_Shadow_(G.I._Joe)",
      "continuity": "Storm Shadow (Lee Byung-hun) in G.I. Joe: The Rise of Cobra (2009) and G.I. Joe: Retaliation (2013), with the Marvel and IDW G.I. Joe comics; the 2021 Snake Eye",
      "verification": "credible",
      "audit": "2026-12-mixed-top45",
      "limitation": "Reviewed for the top-45 add; see the research record for limits."
    }
  ]
};
const CHARACTER_ABILITY_RECORDS_BLACKORDER = {
  "mcu:Ebony Maw": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "His telekinesis lets him levitate and in effect fly; he hovers through the Greenwich Village fight in Avengers: Infinity War (Marvel.com: Ebony Maw).",
      "source": "https://www.marvel.com/characters/ebony-maw/on-screen",
      "continuity": "Ebony Maw of the Black Order: the MCU films Avengers: Infinity War (2018) and Avengers: Endgame (2019), plus his Marvel Comics Earth-616 depiction from Infinity",
      "verification": "credible",
      "audit": "2026-12-black-order",
      "limitation": "Reviewed for the Black Order add; see the research record for limits."
    },
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "His persuasion takes hold of a person's thoughts; he controlled Doctor Strange into summoning Shuma-Gorath (New Avengers vol. 3 #8; Wikipedia: Ebony Maw).",
      "source": "https://en.wikipedia.org/wiki/Ebony_Maw",
      "continuity": "Ebony Maw of the Black Order: the MCU films Avengers: Infinity War (2018) and Avengers: Endgame (2019), plus his Marvel Comics Earth-616 depiction from Infinity",
      "verification": "credible",
      "audit": "2026-12-black-order",
      "limitation": "Reviewed for the Black Order add; see the research record for limits."
    },
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "The Marvel Database lists fire manipulation among his comics powers, throwing fireballs.",
      "source": "https://marvel.fandom.com/wiki/Ebony_Maw_(Earth-616)",
      "continuity": "Ebony Maw of the Black Order: the MCU films Avengers: Infinity War (2018) and Avengers: Endgame (2019), plus his Marvel Comics Earth-616 depiction from Infinity",
      "verification": "credible",
      "audit": "2026-12-black-order",
      "limitation": "Reviewed for the Black Order add; see the research record for limits."
    },
    {
      "tag": "teleport",
      "tags": [
        "teleports-others"
      ],
      "kind": "teleports-others",
      "feat": "In the comics he teleports the Black Order between locations, across interstellar distances (Marvel.com Black Order; Marvel Database).",
      "source": "https://www.marvel.com/teams-and-groups/black-order/in-comics",
      "continuity": "Ebony Maw of the Black Order: the MCU films Avengers: Infinity War (2018) and Avengers: Endgame (2019), plus his Marvel Comics Earth-616 depiction from Infinity",
      "verification": "credible",
      "audit": "2026-12-black-order",
      "limitation": "Reviewed for the Black Order add; see the research record for limits."
    }
  ],
  "mcu:Corvus Glaive": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "He hid near Shuri's lab in Wakanda, took down the guards unseen and ambushed Vision from behind, as he prefers (Marvel.com: Corvus Glaive).",
      "source": "https://www.marvel.com/characters/corvus-glaive/on-screen",
      "continuity": "Corvus Glaive of the Black Order: the MCU films Avengers: Infinity War (2018) and Avengers: Endgame (2019), plus his Marvel Comics Earth-616 depiction from Infi",
      "verification": "credible",
      "audit": "2026-12-black-order",
      "limitation": "Reviewed for the Black Order add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His glaive grants him immortality: it revived him after Hyperion obliterated him (New Avengers vol. 3 #15; Wikipedia: Corvus Glaive).",
      "source": "https://en.wikipedia.org/wiki/Corvus_Glaive",
      "continuity": "Corvus Glaive of the Black Order: the MCU films Avengers: Infinity War (2018) and Avengers: Endgame (2019), plus his Marvel Comics Earth-616 depiction from Infi",
      "verification": "credible",
      "audit": "2026-12-black-order",
      "limitation": "Reviewed for the Black Order add; see the research record for limits."
    }
  ]
};
const CHARACTER_ABILITY_RECORDS_SPAWN = {
  "games:Spawn": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "His living cape lets him glide and fly; Wikipedia lists flight via the cape and Mortal Kombat 11 gives him the Air Leetha Glide.",
      "source": "https://en.wikipedia.org/wiki/Spawn_(character)",
      "continuity": "Spawn (Al Simmons) of Image Comics: the Spawn comic (1992-) and King Spawn (2021-), plus his guest appearances in Mortal Kombat 11 (2019) and Soulcalibur II (20",
      "verification": "credible",
      "audit": "2026-12-spawn",
      "limitation": "Necroplasm powers draw on a limited supply; see the research record."
    },
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "His powers are Hell's necroplasm granted by Malebolgia, used for blasts, hellfire, conjuring and resurrection; the Mortal Kombat Wiki says the Leetha suit grants magic.",
      "source": "https://en.wikipedia.org/wiki/Spawn_(character)",
      "continuity": "Spawn (Al Simmons) of Image Comics: the Spawn comic (1992-) and King Spawn (2021-), plus his guest appearances in Mortal Kombat 11 (2019) and Soulcalibur II (20",
      "verification": "credible",
      "audit": "2026-12-spawn",
      "limitation": "Necroplasm powers draw on a limited supply; see the research record."
    },
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "CBR lists manipulating the minds and souls of others among his necroplasm powers, beyond the suit's own link to his mind (judgement call).",
      "source": "https://www.cbr.com/spawn-overpowered-90s-icon/",
      "continuity": "Spawn (Al Simmons) of Image Comics: the Spawn comic (1992-) and King Spawn (2021-), plus his guest appearances in Mortal Kombat 11 (2019) and Soulcalibur II (20",
      "verification": "credible",
      "audit": "2026-12-spawn",
      "limitation": "Necroplasm powers draw on a limited supply; see the research record."
    },
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "He summons Hellfire in Mortal Kombat 11 (Soul Shattering War Club, Raising Hell) and CBR notes he can breathe fire.",
      "source": "https://mortalkombat.fandom.com/wiki/Spawn",
      "continuity": "Spawn (Al Simmons) of Image Comics: the Spawn comic (1992-) and King Spawn (2021-), plus his guest appearances in Mortal Kombat 11 (2019) and Soulcalibur II (20",
      "verification": "credible",
      "audit": "2026-12-spawn",
      "limitation": "Necroplasm powers draw on a limited supply; see the research record."
    },
    {
      "tag": "stealth",
      "tags": [
        "invisibility"
      ],
      "kind": "invisibility",
      "feat": "The K7-Leetha suit shapeshifts for camouflage and blends him into his surroundings (CBR), and an amplified Hell Chain turns him invisible in Mortal Kombat 11.",
      "source": "https://www.cbr.com/spawns-cape-powers/",
      "continuity": "Spawn (Al Simmons) of Image Comics: the Spawn comic (1992-) and King Spawn (2021-), plus his guest appearances in Mortal Kombat 11 (2019) and Soulcalibur II (20",
      "verification": "credible",
      "audit": "2026-12-spawn",
      "limitation": "Necroplasm powers draw on a limited supply; see the research record."
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "Wikipedia lists teleportation, and in Mortal Kombat 11 he teleports behind his opponent for the Severed Spine brutality.",
      "source": "https://en.wikipedia.org/wiki/Spawn_(character)",
      "continuity": "Spawn (Al Simmons) of Image Comics: the Spawn comic (1992-) and King Spawn (2021-), plus his guest appearances in Mortal Kombat 11 (2019) and Soulcalibur II (20",
      "verification": "credible",
      "audit": "2026-12-spawn",
      "limitation": "Necroplasm powers draw on a limited supply; see the research record."
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Demonic healing restores severe and internal wounds (CBR; Wikipedia), and he cured Terry Fitzgerald's cancer (TV Tropes).",
      "source": "https://www.cbr.com/spawn-overpowered-90s-icon/",
      "continuity": "Spawn (Al Simmons) of Image Comics: the Spawn comic (1992-) and King Spawn (2021-), plus his guest appearances in Mortal Kombat 11 (2019) and Soulcalibur II (20",
      "verification": "credible",
      "audit": "2026-12-spawn",
      "limitation": "Necroplasm powers draw on a limited supply; see the research record."
    }
  ]
};
/* Catch-up batch 3 (Games part 1, 2026-12-17): grants the 16-tag review found sourced but missing. */
const CHARACTER_ABILITY_RECORDS_CATCHUP_GAMES1 = {
  "games:Alduin": [
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "He raises dead dragons from their burial mounds with a shout (A Blade in the Dark) and calls a meteor storm over Helgen (Unbound), using the Thu'um's power.",
      "source": "https://elderscrolls.fandom.com/wiki/Alduin",
      "continuity": "The Elder Scrolls V: Skyrim and official lore materials",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "He is a colossal dragon, larger than the other dragons of Skyrim, many times the height of a man when he lands at the Throat of the World.",
      "source": "https://elderscrolls.fandom.com/wiki/Alduin_(Skyrim)",
      "continuity": "The Elder Scrolls V: Skyrim and official lore materials",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Aloy": [
    {
      "tag": "fire",
      "tags": [
        "fire-weapon"
      ],
      "kind": "fire-weapon",
      "feat": "She fires fire arrows that set machines and humans ablaze from her bows (Horizon Zero Dawn and Forbidden West).",
      "source": "https://horizon.fandom.com/wiki/Aloy",
      "continuity": "Horizon Zero Dawn, Horizon Forbidden West, and associated comic book tie-ins",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "ice",
      "tags": [
        "ice-weapon"
      ],
      "kind": "ice-weapon",
      "feat": "She fires freeze arrows that make machines brittle (Horizon Zero Dawn and Forbidden West).",
      "source": "https://horizon.fandom.com/wiki/Aloy",
      "continuity": "Horizon Zero Dawn, Horizon Forbidden West, and associated comic book tie-ins",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "She fires shock arrows that stun machines with electricity (Horizon Zero Dawn and Forbidden West).",
      "source": "https://horizon.fandom.com/wiki/Aloy",
      "continuity": "Horizon Zero Dawn, Horizon Forbidden West, and associated comic book tie-ins",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Arbiter": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "His ceremonial combat harness carries personal energy shields and rechargeable active camouflage, and he fights with energy swords and plasma weapons (Halo 2).",
      "source": "https://en.wikipedia.org/wiki/Arbiter_(Halo)",
      "continuity": "Halo series (Halo 2, Halo 3, Halo 5: Guardians, and Halo Escalation comics)",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Bayonetta": [
    {
      "tag": "magic",
      "tags": [
        "spellcaster"
      ],
      "kind": "spellcaster",
      "feat": "An Umbra Witch who summons demons with Wicked Weaves and Enochian chants and slows time with Witch Time (Bayonetta, 2009).",
      "source": "https://bayonetta.fandom.com/wiki/Bayonetta_(character)",
      "continuity": "Bayonetta series (Bayonetta, Bayonetta 2, Bayonetta 3) and associated tie-in media and comic adaptations",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "With Beast Within she turns into a crow and flies (Crow Within, Bayonetta), and Madama Butterfly's wings carry her in flight.",
      "source": "https://bayonetta.fandom.com/wiki/Bayonetta_(character)",
      "continuity": "Bayonetta series (Bayonetta, Bayonetta 2, Bayonetta 3) and associated tie-in media and comic adaptations",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Bowser": [
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "Breathes continuous flame streams, fireball flurries and blue homing flames at Mario throughout the Super Mario series.",
      "source": "https://www.mariowiki.com/Bowser",
      "continuity": "Super Mario main video game series, animated films, and official Nintendo comic series (e.g., Nintendo Adventure Books, Valiant comics)",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "giants",
      "tags": [
        "size-change"
      ],
      "kind": "size-change",
      "feat": "He grows into Giant Bowser after inhaling the Vacuum Mushroom energy in Mario & Luigi: Bowser's Inside Story and towers over castles.",
      "source": "https://www.mariowiki.com/Bowser",
      "continuity": "Super Mario main video game series, animated films, and official Nintendo comic series (e.g., Nintendo Adventure Books, Valiant comics)",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "magic",
      "tags": [
        "spellcaster"
      ],
      "kind": "spellcaster",
      "feat": "He used dark magic to turn the people of the Mushroom Kingdom into blocks and other objects (Super Mario Bros. manual).",
      "source": "https://en.wikipedia.org/wiki/Bowser_(character)",
      "continuity": "Super Mario main video game series, animated films, and official Nintendo comic series (e.g., Nintendo Adventure Books, Valiant comics)",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-control"
      ],
      "kind": "electric-control",
      "feat": "He calls down lightning in Hotel Mario and in the Super Mario Galaxy opening.",
      "source": "https://www.mariowiki.com/Bowser",
      "continuity": "Super Mario main video game series, animated films, and official Nintendo comic series (e.g., Nintendo Adventure Books, Valiant comics)",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Calamity Ganon": [
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "In the Hyrule Castle battle he fires a fireball that sets the arena ablaze and swings a flaming sword (Breath of the Wild).",
      "source": "https://zeldadungeon.net/wiki/Calamity_Ganon_(Boss)",
      "continuity": "The Legend of Zelda: Breath of the Wild and related titles",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "ice",
      "tags": [
        "ice-control"
      ],
      "kind": "ice-control",
      "feat": "He creates ice blocks like Waterblight Ganon during the Hyrule Castle battle (Breath of the Wild).",
      "source": "https://zeldadungeon.net/wiki/Calamity_Ganon_(Boss)",
      "continuity": "The Legend of Zelda: Breath of the Wild and related titles",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-control"
      ],
      "kind": "electric-control",
      "feat": "He summons fields of thunder spikes like Thunderblight Ganon during the Hyrule Castle battle (Breath of the Wild).",
      "source": "https://zeldadungeon.net/wiki/Calamity_Ganon_(Boss)",
      "continuity": "The Legend of Zelda: Breath of the Wild and related titles",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "tech",
      "tags": [
        "robot-or-ai"
      ],
      "kind": "robot-or-ai",
      "feat": "His body is built from stolen Guardian parts and he fires Guardian lasers; his Malice corrupted the whole Guardian army (Breath of the Wild).",
      "source": "https://zeldawiki.wiki/wiki/Calamity_Ganon",
      "continuity": "The Legend of Zelda: Breath of the Wild and related titles",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Charizard": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Charizard flies with its wings and can learn Fly; the Pokédex says it soars into the sky (Pokémon Red and Blue onward).",
      "source": "https://bulbapedia.bulbagarden.net/wiki/Charizard_(Pok%C3%A9mon)",
      "continuity": "Pokémon core video game series and animated adaptations",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "Spits fire hot enough to melt boulders (Red and Blue Pokédex) and can melt 10,000-ton glaciers (Pokémon Stadium).",
      "source": "https://pokemondb.net/pokedex/charizard",
      "continuity": "Pokémon core video game series and animated adaptations",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Chrono": [
    {
      "tag": "healing",
      "tags": [
        "heals-others"
      ],
      "kind": "heals-others",
      "feat": "Crono learns the Life tech, which revives a fallen ally, alongside his Lightning magic (Chrono Trigger).",
      "source": "https://squareenix.fandom.com/wiki/Crono",
      "continuity": "Chrono Series (Chrono Trigger, Chrono Cross, and related comic/manga tie-ins)",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Clank": [
    {
      "tag": "tech",
      "tags": [
        "robot-or-ai"
      ],
      "kind": "robot-or-ai",
      "feat": "Clank is a robot, a defective warbot from Drek's factory on Quartu (Ratchet & Clank, 2002).",
      "source": "https://ratchetandclank.fandom.com/wiki/Warbot_(Drek_Industries)",
      "continuity": "Ratchet & Clank (2002) and its sequels, plus tie-in comic series",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "flight",
      "tags": [
        "glide"
      ],
      "kind": "glide",
      "feat": "The Gadgetron Heli-Pack gives Clank propellers so he glides on his own and lets Ratchet glide and hover (Ratchet & Clank).",
      "source": "https://ratchetandclank.fandom.com/wiki/Heli-Pack",
      "continuity": "Ratchet & Clank (2002) and its sequels, plus tie-in comic series",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "giants",
      "tags": [
        "size-change"
      ],
      "kind": "size-change",
      "feat": "He grows into Giant Clank and fights Drek's giant mech (Ratchet & Clank, 2002).",
      "source": "https://ratchetandclank.fandom.com/wiki/Alonzo_Drek",
      "continuity": "Ratchet & Clank (2002) and its sequels, plus tie-in comic series",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Commander Shepard": [
    {
      "tag": "fire",
      "tags": [
        "fire-weapon"
      ],
      "kind": "fire-weapon",
      "feat": "Engineer and Infiltrator Shepard casts the Incinerate tech power, a burst of fire that burns armor (Mass Effect 2 and 3).",
      "source": "https://masseffect3.wiki.fextralife.com/Classes",
      "continuity": "Mass Effect trilogy (Mass Effect, Mass Effect 2, Mass Effect 3) and associated comic book series",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "stealth",
      "tags": [
        "invisibility"
      ],
      "kind": "invisibility",
      "feat": "Infiltrator Shepard uses the Tactical Cloak to turn invisible before striking (Mass Effect 2 and 3).",
      "source": "https://masseffect3.wiki.fextralife.com/Classes",
      "continuity": "Mass Effect trilogy (Mass Effect, Mass Effect 2, Mass Effect 3) and associated comic book series",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Crash Bandicoot": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "He flies a biplane in the dogfight levels of Crash Bandicoot: Warped (Mad Bombers, Hang'em High).",
      "source": "https://en.wikipedia.org/wiki/Crash_Bandicoot:_Warped",
      "continuity": "Crash Bandicoot series (starting from Crash Bandicoot: Warped) and comic book tie-ins",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Diddy Kong": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "His Rocketbarrel Boost (Barrel Jet) lets him fly in Donkey Kong 64, Super Smash Bros. and Tropical Freeze.",
      "source": "https://mariowiki.com/Rocketbarrel_Boost",
      "continuity": "Donkey Kong Country series, Donkey Kong 64, Super Smash Bros. series, and related comic media",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Doomguy": [
    {
      "tag": "fire",
      "tags": [
        "fire-weapon"
      ],
      "kind": "fire-weapon",
      "feat": "Doom Eternal gives him the Flame Belch, a shoulder flamethrower that sets demons on fire so they drop armor.",
      "source": "https://doomwiki.org/wiki/Flame_Belch",
      "continuity": "Doom series (1993 original through Doom Eternal) and official Doom comic miniseries",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Dovahkiin": [
    {
      "tag": "flight",
      "tags": [
        "mount"
      ],
      "kind": "mount",
      "feat": "With the Bend Will shout he rides and steers dragons through the skies of Solstheim (Skyrim: Dragonborn).",
      "source": "https://elderscrolls.fandom.com/wiki/Dragonborn_(Skyrim)",
      "continuity": "The Elder Scrolls V: Skyrim, official add-ons (Dawnguard, Dragonborn), and related media",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "The Dragonborn can sneak with the Sneak skill and Invisibility spells through the Thieves Guild and Dark Brotherhood questlines (Skyrim).",
      "source": "https://en.uesp.net/wiki/Skyrim:Sneak",
      "continuity": "The Elder Scrolls V: Skyrim, official add-ons (Dawnguard, Dragonborn), and related media",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "healing",
      "tags": [
        "heals-others"
      ],
      "kind": "heals-others",
      "feat": "The Dragonborn can learn Restoration spells such as Healing and Healing Hands to heal self and allies (Skyrim).",
      "source": "https://en.uesp.net/wiki/Skyrim:Restoration",
      "continuity": "The Elder Scrolls V: Skyrim, official add-ons (Dawnguard, Dragonborn), and related media",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Duke Nukem": [
    {
      "tag": "ice",
      "tags": [
        "ice-weapon"
      ],
      "kind": "ice-weapon",
      "feat": "His Freezethrower freezes aliens solid so he can shatter them (Duke Nukem 3D).",
      "source": "https://giantbomb.com/wiki/Games/Duke_Nukem_3D",
      "continuity": "Duke Nukem video game series (Duke Nukem 3D, Duke Nukem Forever, and tie-in comics)",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Ellie": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "She relies on stealth, hiding prone in tall grass to ambush enemies and slipping past patrols (The Last of Us Part II).",
      "source": "https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/TheLastOfUs2",
      "continuity": "The Last of Us video game series and comic adaptations",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Ezio Auditore": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "He flies Leonardo da Vinci's flying machine over Venice to reach the Palazzo Ducale (Assassin's Creed II).",
      "source": "https://assassinscreedwiki.accesstheanimus.com/wiki/Ezio",
      "continuity": "Assassin's Creed franchise (Assassin's Creed II, Brotherhood, Revelations, and tie-in comics)",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Falco Lombardi": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "An ace pilot who flies his Arwing for air support and dogfights in Star Fox 64 and Star Fox: Assault.",
      "source": "https://en.wikipedia.org/wiki/Star_Fox_64",
      "continuity": "Star Fox video game series and tie-in comics",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "His Arwing has a force field and shields and he deflects fire with barrel rolls and the Reflector (Star Fox 64; Super Smash Bros.).",
      "source": "https://en.wikipedia.org/wiki/Star_Fox_64",
      "continuity": "Star Fox video game series and tie-in comics",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Garrus Vakarian": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "His tech powers Overload and Concussive Shot fire electromagnetic pulses and concussive rounds from his omni-tool and gear (Mass Effect 2).",
      "source": "https://masseffect2.wiki.fextralife.com/Garrus+Vakarian",
      "continuity": "Mass Effect trilogy and tie-in comics",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Illidan Stormrage": [
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "As a demon hunter hero in Warcraft III he burns nearby enemies with Immolation, a fel fire aura, and demon hunters wield fel fire.",
      "source": "https://warcraft.wiki.gg/wiki/Demon_Hunter",
      "continuity": "Warcraft video game series (Warcraft III: Reign of Chaos, Warcraft III: The Frozen Throne, World of Warcraft: The Burning Crusade, World of Warcraft: Legion) an",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ],
  "games:Joel Miller": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "The Last of Us is built around stealth: Joel sneaks past and strangles enemies and listens through walls with Listen Mode.",
      "source": "https://en.wikipedia.org/wiki/The_Last_of_Us_(video_game)",
      "continuity": "The Last of Us (video game series, 2013-2020) and television adaptation (HBO, 2023)",
      "verification": "credible",
      "audit": "2026-12-catchup-games1"
    }
  ]
};
/* Founding Action Movies roster (catch-up batch 7, 2026-12-17): sourced Campaign power records. Rulings in data/campaign-dispositions/action-movies-catchup.cjs. */
const CHARACTER_ABILITY_RECORDS_ACTIONMOVIES = {
  "actionmovies:The Professor": [
    {
      "tag": "stealth",
      "tags": [],
      "kind": "field concealment",
      "feat": "The Professor hides among the tall crops near Eamon's farmhouse, where Bourne initially cannot see him.",
      "scene": "The Bourne Identity (2002): Eamon's farmhouse and the field confrontation",
      "source": "https://www.filmsite.org/series-bourne.html",
      "continuity": "The Bourne Identity (2002), Clive Owen's Treadstone operative",
      "audit": "2026-12"
    }
  ],
  "actionmovies:Jason Bourne": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "covert entry",
      "feat": "Bourne gets into Noah Vosen's office without alerting him and leaves with the Blackbriar files.",
      "scene": "The Bourne Ultimatum (2007): the theft of the Blackbriar files from Vosen's office",
      "source": "https://www.sellingyourscreenplay.com/wp-content/uploads/screenplay/scripts/The-Bourne-Ultimatum.pdf#page=80",
      "continuity": "Matt Damon's Bourne film continuity, The Bourne Ultimatum (2007)",
      "audit": "2026-12"
    }
  ],
  "actionmovies:Agent Smith": [
    {
      "tag": "teleport",
      "tags": [
        "digital-manifestation"
      ],
      "kind": "host-transfer",
      "feat": "In The Matrix (1999), Smith abandons a damaged host and manifests in another connected human body; Morpheus explains that Agents can move into and out of connected software.",
      "source": "https://matrix.fandom.com/wiki/Agent",
      "continuity": "The Matrix (1999), base Agent Smith",
      "limitation": "Requires a compatible human host wired into the Matrix. Does not grant physical-world teleportation or automatically transfer to rogue/viral forms.",
      "verification": "owner-ruling",
      "ruling": "owner-ruled 2026-11-26: approved scoped Blink and Miss eligibility; limitations remain in force",
      "audit": "2026-11-26"
    },
    {
      "tag": "tech",
      "tags": [
        "robot-or-ai"
      ],
      "kind": "robot-or-ai",
      "feat": "Smith is an Agent, an artificial-intelligence program created by the Machines to police the Matrix (Wikipedia: Agent Smith).",
      "scene": "The Matrix trilogy (1999-2003): The Matrix Reloaded (2003), Bane",
      "source": "https://en.wikipedia.org/wiki/Agent_Smith",
      "continuity": "The Matrix (1999 film) and sequels",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Jungle Hunter Predator": [
    {
      "tag": "stealth",
      "tags": [
        "invisibility"
      ],
      "kind": "active camouflage",
      "feat": "In Predator (1987) it stalks Dutch's team from the treetops while staying invisible behind its cloaking device. Mac only glimpses its cloaked form, and the cloak stays active until Dutch disables it in the final fight.",
      "scene": "Predator (1987): stalks the rescue team in the jungle while cloaked",
      "source": "https://en.wikipedia.org/wiki/Predator_(film)",
      "continuity": "Predator (1987)",
      "limitation": "Worn cloaking device, not innate; Dutch wounds the Predator and disables the cloak in the final fight.",
      "audit": "2026-12"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "The Predator hunts with a cloaking device, shoulder-mounted plasma caster and wrist computer (Wikipedia: Predator (film)).",
      "scene": "Predator (1987): the jungle hunt",
      "source": "https://en.wikipedia.org/wiki/Predator_(film)",
      "continuity": "Predator (1987 film)",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Dutch Schaefer": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "thermal camouflage",
      "feat": "In Predator (1987) he works out that the mud coating his body hides his body heat, which makes him invisible to the Predator. While it pursues him without seeing him, he uses that invisibility to wound it and knock out its cloaking device.",
      "scene": "Predator (1987): the mud-camouflage ambush",
      "source": "https://en.wikipedia.org/wiki/Predator_(film)",
      "continuity": "Predator (1987)",
      "limitation": "Mud only hides his heat signature from thermal vision",
      "audit": "2026-12"
    }
  ],
  "actionmovies:John Rambo": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "wilderness evasion / ambush",
      "feat": "In First Blood (1982) he slips the police manhunt into the mountains, uses bushcraft traps to take down the pursuing officers one by one, gets close enough to hold Teasle at knifepoint, and then disappears deeper into the woods.",
      "scene": "First Blood (1982): the forest manhunt",
      "source": "https://en.wikipedia.org/wiki/First_Blood",
      "continuity": "Rambo: First Blood (1982)",
      "audit": "2026-12"
    }
  ],
  "actionmovies:Lee": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "night infiltration",
      "feat": "In Enter the Dragon (1973) he sneaks out at night to search Han's island, finds the hidden entrance to the underground drug base, and gets away before the guards can identify him.",
      "scene": "Enter the Dragon (1973): first night infiltration of Han's base",
      "source": "https://en.wikipedia.org/wiki/Enter_the_Dragon",
      "continuity": "Enter the Dragon (1973)",
      "limitation": "On his second infiltration the alarms catch him",
      "audit": "2026-12"
    }
  ],
  "actionmovies:Jen Yu": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "masked theft",
      "feat": "In Crouching Tiger, Hidden Dragon (2000) she sneaks into Sir Te's estate at night as a masked thief, steals the Green Destiny, and escapes Shu Lien across the rooftops.",
      "scene": "Crouching Tiger, Hidden Dragon (2000): night theft of the Green Destiny",
      "source": "https://en.wikipedia.org/wiki/Crouching_Tiger,_Hidden_Dragon",
      "continuity": "Crouching Tiger, Hidden Dragon (2000)",
      "audit": "2026-12"
    },
    {
      "tag": "flight",
      "tags": [
        "glide"
      ],
      "kind": "glide",
      "feat": "Jen jumps off Wudang Mountain and floats softly downward into the mist (Filmsite: Crouching Tiger, Hidden Dragon).",
      "scene": "Crouching Tiger, Hidden Dragon (2000): the ending at Wudang",
      "source": "https://filmsite.org/crouchingtiger.html",
      "continuity": "Crouching Tiger, Hidden Dragon film series (2000)",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Jade Fox": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "stealthMode": "undercover",
      "feat": "In Crouching Tiger, Hidden Dragon (2000), while wanted for murder, she has hidden for years inside Governor Yu's compound by posing as Jen's governess.",
      "scene": "Crouching Tiger, Hidden Dragon (2000): hiding as the governess",
      "source": "https://en.wikipedia.org/wiki/Crouching_Tiger,_Hidden_Dragon",
      "continuity": "Crouching Tiger, Hidden Dragon (2000)",
      "limitation": "Undercover identity, not a scene of moving unseen",
      "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol",
      "audit": "2026-12"
    }
  ],
  "actionmovies:T-1000": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "shape-shifting impersonation",
      "stealthMode": "undercover",
      "feat": "In Terminator 2 (1991) the liquid-metal T-1000 passes as a police officer, imitates a Pescadero State Hospital guard, and takes on Sarah Connor's appearance and voice to lure John out.",
      "scene": "Terminator 2: Judgment Day (1991): police disguise, hospital guard, Sarah impersonation",
      "source": "https://en.wikipedia.org/wiki/Terminator_2:_Judgment_Day",
      "continuity": "Terminator 2: Judgment Day (1991)",
      "limitation": "Mimicry, not invisibility",
      "ruling": "owner-ruled 2026-11-11 (Garrett): undercover-identity feats count for Ghost Protocol",
      "audit": "2026-12"
    },
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "In a hijacked helicopter, the T-1000 pursues John, Sarah and the T-800 (Filmsite: Terminator 2).",
      "scene": "Terminator 2: Judgment Day (1991): the steel mill",
      "source": "https://www.filmsite.org/series-terminator2.html",
      "continuity": "Terminator 2: Judgment Day (1991 film) and Terminator 2 comics",
      "audit": "2026-12-catchup"
    },
    {
      "tag": "tech",
      "tags": [
        "robot-or-ai"
      ],
      "kind": "robot-or-ai",
      "feat": "The T-1000 is a virtually indestructible liquid-metal Terminator (Wikipedia: Terminator 2: Judgment Day, Plot).",
      "scene": "Terminator 2: Judgment Day (1991): the steel mill",
      "source": "https://en.wikipedia.org/wiki/Terminator_2:_Judgment_Day",
      "continuity": "Terminator 2: Judgment Day (1991 film) and Terminator 2 comics",
      "audit": "2026-12-catchup"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "After the liquid nitrogen freeze and a .45 shot, the T-1000's pieces thaw and it reconstitutes itself (Filmsite: Terminator 2).",
      "scene": "Terminator 2: Judgment Day (1991): the steel mill",
      "source": "https://www.filmsite.org/series-terminator2.html",
      "continuity": "Terminator 2: Judgment Day (1991 film) and Terminator 2 comics",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Xerxes": [
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "Zack Snyder's 300 deliberately shows Xerxes as a giant god-king who towers over Leonidas and the Spartans (300 (2006), Wikipedia: 300 (film)).",
      "scene": "300 (2006): the battle of Thermopylae",
      "source": "https://en.wikipedia.org/wiki/300_(film)",
      "continuity": "300 (2006 film) and 300: Rise of an Empire (2014 film)",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Neo": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Neo flies at great speed inside the Matrix, the power he uses to catch the falling Trinity (Wikipedia: Neo (The Matrix)).",
      "scene": "The Matrix trilogy (1999-2003): The Matrix Reloaded (2003), Trinity's fall",
      "source": "https://en.wikipedia.org/wiki/Neo_(The_Matrix)",
      "continuity": "The Matrix (1999 film) and its sequels, plus The Matrix comic series",
      "audit": "2026-12-catchup"
    },
    {
      "tag": "psychic",
      "tags": [
        "telekinesis"
      ],
      "kind": "telekinesis",
      "feat": "At the end of The Matrix Reloaded Neo senses the Sentinels in the real world and destroys them with his mind (Wikipedia: The Matrix Reloaded, Plot).",
      "scene": "The Matrix Reloaded (2003): The Matrix Reloaded (2003), Trinity's fall",
      "source": "https://en.wikipedia.org/wiki/The_Matrix_Reloaded",
      "continuity": "The Matrix (1999 film) and its sequels, plus The Matrix comic series",
      "audit": "2026-12-catchup"
    },
    {
      "tag": "healing",
      "tags": [
        "heals-others"
      ],
      "kind": "heals-others",
      "feat": "In The Matrix Reloaded Neo removes the bullet from Trinity's chest and restarts her heart, bringing her back (Wikipedia: The Matrix Reloaded, Plot).",
      "scene": "The Matrix Reloaded (2003): The Matrix Reloaded (2003), Trinity's fall",
      "source": "https://en.wikipedia.org/wiki/The_Matrix_Reloaded",
      "continuity": "The Matrix (1999 film) and its sequels, plus The Matrix comic series",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Trinity": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "Trinity pilots a Bell 212 helicopter to help rescue Morpheus (Wikipedia: Trinity (The Matrix)).",
      "scene": "The Matrix trilogy (1999-2003): the opening hotel sequence",
      "source": "https://en.wikipedia.org/wiki/Trinity_(The_Matrix)",
      "continuity": "The Matrix (1999 film), The Matrix Reloaded (2003 film), and The Matrix Revolutions (2003 film)",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Hans Gruber": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "Gruber pretends to be an escaped hostage when McClane finds him, hiding that he is the gang's leader (Wikipedia: Die Hard, Plot).",
      "scene": "Die Hard (1988): meeting McClane on the roof level",
      "source": "https://en.wikipedia.org/wiki/Die_Hard",
      "continuity": "Die Hard (1988 film)",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Evelyn Carnahan": [
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "Evelyn reads from the Book of the Dead, which awakens Imhotep, and later uses the Book of Amun-Ra to make him mortal (Wikipedia: The Mummy (1999 film), Plot).",
      "scene": "The Mummy (1999): the final battle at Hamunaptra",
      "source": "https://en.wikipedia.org/wiki/The_Mummy_(1999_film)",
      "continuity": "The Mummy (1999 film) and sequels",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Imhotep": [
    {
      "tag": "magic",
      "tags": [
        "spellcaster"
      ],
      "kind": "spellcaster",
      "feat": "Imhotep conjures a magical sandstorm and unleashes the Plagues of Egypt (Wikipedia: The Mummy (1999 film), Plot).",
      "scene": "The Mummy (1999): the plane crash",
      "source": "https://en.wikipedia.org/wiki/The_Mummy_(1999_film)",
      "continuity": "The Mummy film series (1999-2001)",
      "audit": "2026-12-catchup"
    },
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "Imhotep commands a mind-controlled mob in Cairo (Wikipedia: The Mummy (1999 film), Plot).",
      "scene": "The Mummy (1999): the plane crash",
      "source": "https://en.wikipedia.org/wiki/The_Mummy_(1999_film)",
      "continuity": "The Mummy film series (1999-2001)",
      "audit": "2026-12-catchup"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Imhotep regains his human form and grows stronger by killing the Americans who opened the Book of the Dead (Wikipedia: The Mummy (1999 film), Plot).",
      "scene": "The Mummy (1999): the plane crash",
      "source": "https://en.wikipedia.org/wiki/The_Mummy_(1999_film)",
      "continuity": "The Mummy film series (1999-2001)",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Lucy Pevensie": [
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "Lucy carries the cordial Father Christmas gave her, a magical potion that heals Edmund (Wikipedia: The Lion, the Witch and the Wardrobe (2005), Plot).",
      "scene": "The Lion, the Witch and the Wardrobe (2005): after the Battle of Beruna",
      "source": "https://en.wikipedia.org/wiki/The_Chronicles_of_Narnia:_The_Lion,_the_Witch_and_the_Wardrobe",
      "continuity": "The Chronicles of Narnia: The Lion, the Witch and the Wardrobe (2005 film), Prince Caspian (2008 film), The Voyage of the Dawn Treader (2010 film)",
      "audit": "2026-12-catchup"
    },
    {
      "tag": "healing",
      "tags": [
        "heals-others"
      ],
      "kind": "heals-others",
      "feat": "After the battle Lucy heals Edmund with her cordial (Wikipedia: The Lion, the Witch and the Wardrobe (2005), Plot).",
      "scene": "The Lion, the Witch and the Wardrobe (2005): after the Battle of Beruna",
      "source": "https://en.wikipedia.org/wiki/The_Chronicles_of_Narnia:_The_Lion,_the_Witch_and_the_Wardrobe",
      "continuity": "The Chronicles of Narnia: The Lion, the Witch and the Wardrobe (2005 film), Prince Caspian (2008 film), The Voyage of the Dawn Treader (2010 film)",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Aslan": [
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "Aslan rises from death at the Stone Table through the Deeper Magic and frees the Witch's petrified prisoners (Wikipedia: The Lion, the Witch and the Wardrobe (2005), Plot).",
      "scene": "The Lion, the Witch and the Wardrobe (2005): the Stone Table",
      "source": "https://en.wikipedia.org/wiki/The_Chronicles_of_Narnia:_The_Lion,_the_Witch_and_the_Wardrobe",
      "continuity": "The Chronicles of Narnia: The Lion, the Witch and the Wardrobe (2005 film) and sequels",
      "audit": "2026-12-catchup"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "After Jadis kills him at the Stone Table, Aslan is resurrected (Wikipedia: The Lion, the Witch and the Wardrobe (2005), Plot).",
      "scene": "The Lion, the Witch and the Wardrobe (2005): the Stone Table",
      "source": "https://en.wikipedia.org/wiki/The_Chronicles_of_Narnia:_The_Lion,_the_Witch_and_the_Wardrobe",
      "continuity": "The Chronicles of Narnia: The Lion, the Witch and the Wardrobe (2005 film) and sequels",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:White Witch (Jadis)": [
    {
      "tag": "magic",
      "tags": [
        "spellcaster"
      ],
      "kind": "spellcaster",
      "feat": "Jadis turned Tumnus to stone and cursed Narnia to an eternal winter (Wikipedia: The Lion, the Witch and the Wardrobe (2005), Plot).",
      "scene": "The Lion, the Witch and the Wardrobe (2005): her rule over Narnia",
      "source": "https://en.wikipedia.org/wiki/The_Chronicles_of_Narnia:_The_Lion,_the_Witch_and_the_Wardrobe",
      "continuity": "The Chronicles of Narnia: The Lion, the Witch and the Wardrobe (2005 film) and associated Walden Media film sequels",
      "audit": "2026-12-catchup"
    },
    {
      "tag": "ice",
      "tags": [
        "ice-control"
      ],
      "kind": "ice-control",
      "feat": "Jadis cursed Narnia to an eternal winter with no Christmas (Wikipedia: The Lion, the Witch and the Wardrobe (2005), Plot).",
      "scene": "The Lion, the Witch and the Wardrobe (2005): her rule over Narnia",
      "source": "https://en.wikipedia.org/wiki/The_Chronicles_of_Narnia:_The_Lion,_the_Witch_and_the_Wardrobe",
      "continuity": "The Chronicles of Narnia: The Lion, the Witch and the Wardrobe (2005 film) and associated Walden Media film sequels",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Ethan Hunt": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "In the Kashmir finale Ethan hijacks a helicopter and flies it into Walker's (Wikipedia: Mission: Impossible – Fallout, Plot).",
      "scene": "Mission: Impossible – Fallout (2018): the Kashmir helicopter chase",
      "source": "https://en.wikipedia.org/wiki/Mission:_Impossible_%E2%80%93_Fallout",
      "continuity": "Mission: Impossible – Fallout (2018 film) and franchise sequels/prequels",
      "audit": "2026-12-catchup"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "Ethan poses as the arms buyer John Lark to meet the broker Alanna Mitsopolis (Wikipedia: Mission: Impossible – Fallout, Plot).",
      "scene": "Mission: Impossible – Fallout (2018): the Kashmir helicopter chase",
      "source": "https://en.wikipedia.org/wiki/Mission:_Impossible_%E2%80%93_Fallout",
      "continuity": "Mission: Impossible – Fallout (2018 film) and franchise sequels/prequels",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:August Walker": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "Walker hides that he is the terrorist John Lark while posing as the CIA minder on Ethan's team until the team tricks him into admitting it (Wikipedia: Mission: Impossible – Fallout, Plot).",
      "scene": "Mission: Impossible – Fallout (2018): the Lark reveal",
      "source": "https://en.wikipedia.org/wiki/Mission:_Impossible_%E2%80%93_Fallout",
      "continuity": "Mission: Impossible – Fallout (2018 film)",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Ellen Ripley": [
    {
      "tag": "fire",
      "tags": [
        "fire-weapon"
      ],
      "kind": "fire-weapon",
      "feat": "Ripley burns the Queen's eggs in the hive with a flamethrower (Wikipedia: Aliens (film), Plot).",
      "scene": "Aliens (1986): the hangar fight",
      "source": "https://en.wikipedia.org/wiki/Aliens_(film)",
      "continuity": "Aliens (1986 film) and subsequent film continuity and comic appearances",
      "audit": "2026-12-catchup"
    },
    {
      "tag": "tech",
      "tags": [
        "powered-armor"
      ],
      "kind": "powered-armor",
      "feat": "Ripley fights the Alien Queen in an exosuit cargo loader and expels her into space (Wikipedia: Aliens (film), Plot).",
      "scene": "Aliens (1986): the hangar fight",
      "source": "https://en.wikipedia.org/wiki/Aliens_(film)",
      "continuity": "Aliens (1986 film) and subsequent film continuity and comic appearances",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Bishop": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "Bishop reaches the colony transmitter and remotely pilots the remaining dropship to the surface (Wikipedia: Aliens (film), Plot).",
      "scene": "Aliens (1986): the colony transmitter",
      "source": "https://en.wikipedia.org/wiki/Aliens_(film)",
      "continuity": "Aliens (1986 film) and subsequent sequels",
      "audit": "2026-12-catchup"
    },
    {
      "tag": "tech",
      "tags": [
        "robot-or-ai"
      ],
      "kind": "robot-or-ai",
      "feat": "Bishop is a synthetic android (Wikipedia: Aliens (film), Plot).",
      "scene": "Aliens (1986): the colony transmitter",
      "source": "https://en.wikipedia.org/wiki/Aliens_(film)",
      "continuity": "Aliens (1986 film) and subsequent sequels",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Xenomorph Queen": [
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "The Queen was built as a fourteen-foot puppet and towers over Ripley (Wikipedia: Aliens (film), Production).",
      "scene": "Aliens (1986): the hangar fight",
      "source": "https://en.wikipedia.org/wiki/Aliens_(film)",
      "continuity": "Aliens (1986 film) and Alien film franchise sequels",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Bryan Mills": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "Posing as Jean-Claude, Bryan infiltrates the traffickers' safehouse (Wikipedia: Taken (film), Plot).",
      "scene": "Taken (2008): the traffickers' safehouse",
      "source": "https://en.wikipedia.org/wiki/Taken_(film)",
      "continuity": "Taken (2008 film) and sequels",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Conan": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "Conan goes into Thulsa Doom's temple disguised as a priest (Wikipedia: Conan the Barbarian (1982 film), Plot).",
      "scene": "Conan the Barbarian (1982): the temple of Set",
      "source": "https://en.wikipedia.org/wiki/Conan_the_Barbarian_(1982_film)",
      "continuity": "Conan the Barbarian (1982 film) and sequels",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Subotai": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "With Conan and Valeria, Subotai raids the Tower of the Serpent and helps Conan infiltrate Doom's temple (Wikipedia: Conan the Barbarian (1982 film), Plot).",
      "scene": "Conan the Barbarian (1982): the Tower of the Serpent",
      "source": "https://en.wikipedia.org/wiki/Conan_the_Barbarian_(1982_film)",
      "continuity": "Conan the Barbarian (1982 film)",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Valeria": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "Valeria raids the Tower of the Serpent with Conan and Subotai and helps Conan infiltrate Doom's temple (Wikipedia: Conan the Barbarian (1982 film), Plot).",
      "scene": "Conan the Barbarian (1982): the Battle of the Mounds",
      "source": "https://en.wikipedia.org/wiki/Conan_the_Barbarian_(1982_film)",
      "continuity": "Conan the Barbarian (1982 film)",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Thulsa Doom": [
    {
      "tag": "magic",
      "tags": [
        "spellcaster"
      ],
      "kind": "spellcaster",
      "feat": "Thulsa Doom is a sorcerer who turns into a serpent and shoots a magical snake arrow (Wikipedia: Conan the Barbarian (1982 film), Plot).",
      "scene": "Conan the Barbarian (1982): the Mountain of Power",
      "source": "https://en.wikipedia.org/wiki/Conan_the_Barbarian_(1982_film)",
      "continuity": "Conan the Barbarian (1982 film)",
      "audit": "2026-12-catchup"
    },
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "Doom has a follower leap to her death on his command and tries to entrance Conan at the end (Wikipedia: Conan the Barbarian (1982 film), Plot).",
      "scene": "Conan the Barbarian (1982): the Mountain of Power",
      "source": "https://en.wikipedia.org/wiki/Conan_the_Barbarian_(1982_film)",
      "continuity": "Conan the Barbarian (1982 film)",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Jack Sparrow": [
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "Jack's compass does not point north but to whatever the holder wants most (Pirates of the Caribbean Wiki: Jack Sparrow's compass).",
      "scene": "The Curse of the Black Pearl (2003): the cave of Isla de Muerta",
      "source": "https://pirates.fandom.com/wiki/Jack_Sparrow%27s_compass",
      "continuity": "Pirates of the Caribbean: The Curse of the Black Pearl (2003 film), its sequels, and related comic depictions",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Li Mu Bai": [
    {
      "tag": "flight",
      "tags": [
        "glide"
      ],
      "kind": "glide",
      "feat": "Li Mu Bai fights Jen on the tops of a green bamboo forest (Filmsite: Crouching Tiger, Hidden Dragon).",
      "scene": "Crouching Tiger, Hidden Dragon (2000): the bamboo forest",
      "source": "https://filmsite.org/crouchingtiger.html",
      "continuity": "Crouching Tiger, Hidden Dragon (2000 film), Crouching Tiger, Hidden Dragon: Sword of Destiny (2016 film)",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Yu Shu Lien": [
    {
      "tag": "flight",
      "tags": [
        "glide"
      ],
      "kind": "glide",
      "feat": "Shu Lien chases the masked thief Jen up walls, across buildings and over rooftops (Filmsite: Crouching Tiger, Hidden Dragon).",
      "scene": "Crouching Tiger, Hidden Dragon (2000): the night chase",
      "source": "https://filmsite.org/crouchingtiger.html",
      "continuity": "Crouching Tiger, Hidden Dragon (2000 film) and Crouching Tiger, Hidden Dragon: Sword of Destiny (2016 film)",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:T-800 (Terminator 2)": [
    {
      "tag": "tech",
      "tags": [
        "cyborg"
      ],
      "kind": "cyborg",
      "feat": "The T-800 is a metal endoskeleton covered in living tissue (Wikipedia: Terminator 2: Judgment Day, Plot).",
      "scene": "Terminator 2: Judgment Day (1991): the steel mill",
      "source": "https://en.wikipedia.org/wiki/Terminator_2:_Judgment_Day",
      "continuity": "Terminator 2: Judgment Day (1991 film)",
      "audit": "2026-12-catchup"
    }
  ],
  "actionmovies:Han": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "Han has a metal prosthetic left hand and swaps in a bladed replacement for the final fight (Wikipedia: Enter the Dragon, Plot).",
      "scene": "Enter the Dragon (1973): the hall of mirrors",
      "source": "https://en.wikipedia.org/wiki/Enter_the_Dragon",
      "continuity": "Enter the Dragon (1973 film)",
      "audit": "2026-12-catchup"
    }
  ]
};
const CHARACTER_ABILITY_RECORDS_INVINCIBLE = {
  "invincible:Invincible": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "His powers arrive in #1 with Viltrumite flight; he flies to space, to Thraxa (#25) and through the Viltrumite War (#60-75).",
      "source": "https://imagecomics.fandom.com/wiki/Invincible_(Mark_Grayson)",
      "continuity": "Mark Grayson (Invincible) of Robert Kirkman's Invincible: the comic #1-144 with its Invincible Universe titles and the Prime Video series; the roster Mark is th",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "A Viltrumite-ear frequency drops him (#50)"
    }
  ],
  "invincible:Omni-Man": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies at great speed and across space: he leaves Earth after fighting Mark (#12) and later flies home to Earth from Thraxa.",
      "source": "https://imagecomics.fandom.com/wiki/Nolan_Grayson",
      "continuity": "Nolan Grayson (Omni-Man) of Kirkman's Invincible: the comic #1-144 and its Invincible Universe titles, plus the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "A Viltrumite-ear frequency drops him"
    }
  ],
  "invincible:Thragg": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies between worlds and fights in space and at speed throughout the Viltrumite War and his final war against Earth (#75-76, #115-120).",
      "source": "https://imagecomics.fandom.com/wiki/Thragg",
      "continuity": "Thragg, Grand Regent of the Viltrum Empire, in Kirkman's Invincible comic #11-144 and the Prime Video series (seasons 3-4)",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "A Viltrumite-ear frequency"
    }
  ],
  "invincible:Conquest": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies to Earth from space and fights Mark through the sky and across the surface in #61-64.",
      "source": "https://imagecomics.fandom.com/wiki/Conquest",
      "continuity": "Conquest of Kirkman's Invincible: the comic #61-72 and the Prime Video series (season 3)",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Overconfidence and love of the fight"
    }
  ],
  "invincible:Anissa": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies between worlds and in space, crashing through the Coalition headquarters on Talescria (#74) and saving Monster Girl in space (#113).",
      "source": "https://imagecomics.fandom.com/wiki/Anissa",
      "continuity": "Anissa of Kirkman's Invincible: the comic #44-139 and the Prime Video series (seasons 2-3)",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "A Viltrumite-ear frequency"
    }
  ],
  "invincible:Thaedus": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies in battle on Talescria (#74) and with Mark and Nolan through the planet Viltrum to destroy it (#75).",
      "source": "https://imagecomics.fandom.com/wiki/Thaedus",
      "continuity": "Thaedus of Kirkman's Invincible: the comic #23-75 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "A Viltrumite-ear frequency"
    }
  ],
  "invincible:Kregg": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies in the battles of Talescria (#74) and Viltrum (#75) and across Earth during the Flaxan invasion of London (#94).",
      "source": "https://imagecomics.fandom.com/wiki/Kregg",
      "continuity": "General Kregg of Kirkman's Invincible: the comic #29-144",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "A Viltrumite-ear frequency"
    }
  ],
  "invincible:Kid Omni-Man": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies as Kid Omni-Man from his debut (#51) and fights in space against Lucan (#71).",
      "source": "https://imagecomics.fandom.com/wiki/Oliver_Grayson_II",
      "continuity": "Oliver Grayson as Kid Omni-Man in Kirkman's Invincible: the comic #51-67 (the child era; he becomes Young Omni-Man in #68) and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "A child's temper and recklessness"
    }
  ],
  "invincible:Atom Eve": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies at about 130 mph on her own energy constructs (OHIU #1) and holds a force bubble in space during the Sequid war on Mars (#39-40).",
      "source": "https://imagecomics.fandom.com/wiki/Samantha_Eve_Wilkins",
      "continuity": "Samantha Eve Wilkins (Atom Eve) of Kirkman's Invincible: the comic #2-144, Invincible Presents: Atom Eve and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Mental blocks stop her reshaping living matter"
    },
    {
      "tag": "psychic",
      "tags": [
        "telekinesis"
      ],
      "kind": "telekinesis",
      "feat": "Moves objects by thought: telekinesis is listed among her powers with an issue cite (#113, Image Comics Database: Samantha Eve Wilkins).",
      "source": "https://imagecomics.fandom.com/wiki/Samantha_Eve_Wilkins",
      "continuity": "Samantha Eve Wilkins (Atom Eve) of Kirkman's Invincible: the comic #2-144, Invincible Presents: Atom Eve and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Mental blocks stop her reshaping living matter"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Regenerates from fatal wounds when trauma breaks her mental blocks: Conquest runs her through and she rebuilds her body (#63-64).",
      "source": "https://imagecomics.fandom.com/wiki/Samantha_Eve_Wilkins",
      "continuity": "Samantha Eve Wilkins (Atom Eve) of Kirkman's Invincible: the comic #2-144, Invincible Presents: Atom Eve and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Mental blocks stop her reshaping living matter"
    }
  ],
  "invincible:Allen the Alien": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies through space at close to light speed and at Mach 10 in an atmosphere (OHIU #1), and carried Mark out of the sun's corona (#140).",
      "source": "https://imagecomics.fandom.com/wiki/Allen_the_Alien",
      "continuity": "Allen the Alien of Kirkman's Invincible: the comic #5-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "A single, sensitive eye (#133)"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "Talks mind to mind and reads thoughts: telepathy is among his listed powers from his first fight with Mark (#5; OHIU #1).",
      "source": "https://imagecomics.fandom.com/wiki/Allen_the_Alien",
      "continuity": "Allen the Alien of Kirkman's Invincible: the comic #5-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "A single, sensitive eye (#133)"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Regrew lost limbs and organs within days after an Elia bomb nearly killed him (#128-129).",
      "source": "https://imagecomics.fandom.com/wiki/Allen_the_Alien",
      "continuity": "Allen the Alien of Kirkman's Invincible: the comic #5-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "A single, sensitive eye (#133)"
    }
  ],
  "invincible:Battle Beast": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Heals at an accelerated rate (Battle Beast #7, cited by OHIU) and does not age (#67).",
      "source": "https://imagecomics.fandom.com/wiki/Thokk",
      "continuity": "Thokk (Battle Beast) of Kirkman's Invincible: the comic #19-120, his Invincible Universe mini-series and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Endless battle rage (a curse, #67)"
    }
  ],
  "invincible:The Immortal": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies at escape velocity within seconds and crosses from Switzerland to New Zealand in under four minutes (OHIU #1-2).",
      "source": "https://imagecomics.fandom.com/wiki/The_Immortal",
      "continuity": "The Immortal of Kirkman's Invincible: the comic #7-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Dismemberment leaves him catatonic until reassembled (#121)"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Regrows organs and limbs in days and revives when his severed head is reattached (#9, #13; OHIU #1-2).",
      "source": "https://imagecomics.fandom.com/wiki/The_Immortal",
      "continuity": "The Immortal of Kirkman's Invincible: the comic #7-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Dismemberment leaves him catatonic until reassembled (#121)"
    }
  ],
  "invincible:Robot": [
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "Fights through drones and robot bodies he builds and runs remotely, and built the device that broke the Sequid link (#37, #41).",
      "source": "https://imagecomics.fandom.com/wiki/Rudolph_Conners",
      "continuity": "Rudolph \"Rudy\" Conners (Robot) of Kirkman's Invincible: the comic #2-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "A frail human body behind the machines"
    }
  ],
  "invincible:Rex Splode": [
    {
      "tag": "tech",
      "tags": [
        "cyborg"
      ],
      "kind": "cyborg",
      "feat": "His power came from chemical and cybernetic enhancement as a child spy, and he fights with a cybernetic left hand after #43 (Image Comics Database: Rex Sloan).",
      "source": "https://imagecomics.fandom.com/wiki/Rex_Sloan",
      "continuity": "Rex Sloan (Rex Splode) of Kirkman's Invincible: the comic #2-60, Invincible Presents: Atom Eve & Rex Splode and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Can only charge inorganic matter"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "Raised and trained as a covert operative and assassin for Director Radcliffe (Invincible Presents: Atom Eve & Rex Splode #1-3; OHIU #2).",
      "source": "https://imagecomics.fandom.com/wiki/Rex_Sloan",
      "continuity": "Rex Sloan (Rex Splode) of Kirkman's Invincible: the comic #2-60, Invincible Presents: Atom Eve & Rex Splode and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Can only charge inorganic matter"
    }
  ],
  "invincible:Dupli-Kate": [
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "Her power comes from an ancient emperor's curse on the Cha family line (#25). Judgement call: a magical origin, though she casts no spells.",
      "source": "https://imagecomics.fandom.com/wiki/Kate_Cha",
      "continuity": "Katherine Cha (Dupli-Kate) of Kirkman's Invincible: the comic #2-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Each duplicate is only as tough as an ordinary woman"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "Her duplicates are telepathically linked, sharing what each one sees and knows (OHIU #1, cited by the Image Comics Database: Kate Cha).",
      "source": "https://imagecomics.fandom.com/wiki/Kate_Cha",
      "continuity": "Katherine Cha (Dupli-Kate) of Kirkman's Invincible: the comic #2-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Each duplicate is only as tough as an ordinary woman"
    }
  ],
  "invincible:Monster Girl": [
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "Her monster form is the result of a curse laid on her by a practitioner's grandmother (#25). Judgement call: a magical origin, though she casts no spells.",
      "source": "https://imagecomics.fandom.com/wiki/Amanda",
      "continuity": "Amanda (Monster Girl) of Kirkman's Invincible: the comic #9-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Every change reverses her aging"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Heals when she reverts from monster form (Invincible Universe #6) and regenerates (#116).",
      "source": "https://imagecomics.fandom.com/wiki/Amanda",
      "continuity": "Amanda (Monster Girl) of Kirkman's Invincible: the comic #9-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Every change reverses her aging"
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "Her monster form stands 12 feet tall and weighs 2,800 lb (OHIU #2, cited by the Image Comics Database: Amanda).",
      "source": "https://imagecomics.fandom.com/wiki/Amanda",
      "continuity": "Amanda (Monster Girl) of Kirkman's Invincible: the comic #9-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Every change reverses her aging"
    }
  ],
  "invincible:Shrinking Ray": [
    {
      "tag": "flight",
      "tags": [
        "glide"
      ],
      "kind": "glide",
      "feat": "Sheds mass to drift and fall slowly (OHIU #2). Judgement call: a slow glide counts for flight, as with other gliders.",
      "source": "https://imagecomics.fandom.com/wiki/Shrinking_Ray",
      "continuity": "Raymond (Shrinking Ray) of Kirkman's Invincible: the comic #9-40. The Prime Video series has a woman, Shrinking Rae, in this role; the drafted hero is the comic",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Ordinary human toughness"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "Crept up on Mastermind unseen at six inches tall (#31) and beat Magmaniac by crawling inside his head (#19).",
      "source": "https://imagecomics.fandom.com/wiki/Shrinking_Ray",
      "continuity": "Raymond (Shrinking Ray) of Kirkman's Invincible: the comic #9-40. The Prime Video series has a woman, Shrinking Rae, in this role; the drafted hero is the comic",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Ordinary human toughness"
    }
  ],
  "invincible:Black Samson": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Has an accelerated healing factor (OHIU #1, cited by the Image Comics Database: Markus Grimshaw).",
      "source": "https://imagecomics.fandom.com/wiki/Markus_Grimshaw",
      "continuity": "Markus Grimshaw (Black Samson) of Kirkman's Invincible: the comic #6-112 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "No flight"
    }
  ],
  "invincible:Bulletproof": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies at about 750 mph and into space, though he still needs air (OHIU #1; #88).",
      "source": "https://imagecomics.fandom.com/wiki/Zandale_Randolph",
      "continuity": "Zandale Randolph (Bulletproof) of Kirkman's Invincible: the comic #9-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Drained after full exertion"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Recovered within about two weeks from Battle Beast's beating (#21), an accelerated recovery for the injuries shown.",
      "source": "https://imagecomics.fandom.com/wiki/Zandale_Randolph",
      "continuity": "Zandale Randolph (Bulletproof) of Kirkman's Invincible: the comic #9-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Drained after full exertion"
    }
  ],
  "invincible:Darkwing": [
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "A genius scientist who fights with gadgets and equipment he builds himself (OHIU #1, cited by the Image Comics Database: Darkwing).",
      "source": "https://imagecomics.fandom.com/wiki/Darkwing",
      "continuity": "Darkwing of Kirkman's Invincible: the comic #7 (with flashbacks, #11) and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "An ordinary human body"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "A night vigilante and master of disguise in a city of endless night (OHIU #1, cited by the Image Comics Database: Darkwing).",
      "source": "https://imagecomics.fandom.com/wiki/Darkwing",
      "continuity": "Darkwing of Kirkman's Invincible: the comic #7 (with flashbacks, #11) and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "An ordinary human body"
    }
  ],
  "invincible:War Woman": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies by manipulating gravitons (OHIU #2, cited by the Image Comics Database: War Woman).",
      "source": "https://imagecomics.fandom.com/wiki/War_Woman",
      "continuity": "Holly Haven (War Woman) of Kirkman's Invincible: the comic #7 (and the later relaunch issues) and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "No match for a Viltrumite (#7)"
    }
  ],
  "invincible:Cecil Stedman": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "Runs the GDA's arsenal: teleporters, Reanimen, and the Viltrumite-ear frequency weapon he turned on Mark (#50).",
      "source": "https://imagecomics.fandom.com/wiki/Cecil_Stedman",
      "continuity": "Cecil Stedman of Kirkman's Invincible: Brit: Cold Death #1, the comic to #111 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "An ordinary human body that needs chemical baths for its artificial skin"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "Moves about by the GDA's teleportation device, his preferred way to travel (Image Comics Database: Cecil Stedman). Judgement call: device teleport counts.",
      "source": "https://imagecomics.fandom.com/wiki/Cecil_Stedman",
      "continuity": "Cecil Stedman of Kirkman's Invincible: Brit: Cold Death #1, the comic to #111 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "An ordinary human body that needs chemical baths for its artificial skin"
    }
  ],
  "invincible:Angstrom Levy": [
    {
      "tag": "teleport",
      "tags": [
        "portals"
      ],
      "kind": "portals",
      "feat": "Opens portals to other realities and through them crosses from place to place, sending Mark through a chain of dimensions (#17, #33). Judgement call: portal travel counts.",
      "source": "https://imagecomics.fandom.com/wiki/Angstrom_Levy",
      "continuity": "Angstrom Levy of Kirkman's Invincible: the comic #16-108 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Blind hatred of Mark"
    }
  ],
  "invincible:Dinosaurus": [
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "A genius in dinosaur form who builds bombs and devices, such as the Greenland bomb that floods the world's cities (#99).",
      "source": "https://imagecomics.fandom.com/wiki/David_Anders",
      "continuity": "David Anders (Dinosaurus) of Kirkman's Invincible: the comic #68-100 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "His teeth and claws break on Viltrumite skin (#68, #90-91)"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "Teleports to Los Angeles by technology during his last plan (#99). Judgement call: device teleport counts.",
      "source": "https://imagecomics.fandom.com/wiki/David_Anders",
      "continuity": "David Anders (Dinosaurus) of Kirkman's Invincible: the comic #68-100 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "His teeth and claws break on Viltrumite skin (#68, #90-91)"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Regenerates his wounds when he reverts from the dinosaur to his human form (#91).",
      "source": "https://imagecomics.fandom.com/wiki/David_Anders",
      "continuity": "David Anders (Dinosaurus) of Kirkman's Invincible: the comic #68-100 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "His teeth and claws break on Viltrumite skin (#68, #90-91)"
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "His dinosaur form is a tyrannosaur-sized creature far above the eight-foot line (judgement call from the art; the wiki gives no height).",
      "source": "https://imagecomics.fandom.com/wiki/David_Anders",
      "continuity": "David Anders (Dinosaurus) of Kirkman's Invincible: the comic #68-100 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "His teeth and claws break on Viltrumite skin (#68, #90-91)"
    }
  ],
  "invincible:Powerplex": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies by propelling himself on his own energy bolts (#59). Judgement call: propulsion flight counts.",
      "source": "https://imagecomics.fandom.com/wiki/Scott_Duvall",
      "continuity": "Scott Duvall (Powerplex) of Kirkman's Invincible: the comic #59-94 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Drains if held so he cannot release energy"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-control"
      ],
      "kind": "electric-control",
      "feat": "Releases the energy he absorbs as electric blasts through the bio-therm discs on his suit (#59; Image Comics Database: Scott Duvall).",
      "source": "https://imagecomics.fandom.com/wiki/Scott_Duvall",
      "continuity": "Scott Duvall (Powerplex) of Kirkman's Invincible: the comic #59-94 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Drains if held so he cannot release energy"
    },
    {
      "tag": "tech",
      "tags": [
        "powered-armor"
      ],
      "kind": "powered-armor",
      "feat": "His blasts run through the bio-therm discs of a suit he built as a GDA scientist (#59).",
      "source": "https://imagecomics.fandom.com/wiki/Scott_Duvall",
      "continuity": "Scott Duvall (Powerplex) of Kirkman's Invincible: the comic #59-94 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Drains if held so he cannot release energy"
    }
  ],
  "invincible:Aquarus": [
    {
      "tag": "aquatic",
      "tags": [
        "water-breathing"
      ],
      "kind": "water-breathing",
      "feat": "Amphibious without limit; swims at 63 mph, or 500 mph by supercavitation, and withstands ocean depths (OHIU #1).",
      "source": "https://imagecomics.fandom.com/wiki/Aquarus",
      "continuity": "Aquarus of Kirkman's Invincible: the comic #7 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Weakens out of water: about 4 tons after an hour dry"
    }
  ],
  "invincible:Martian Man": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies by manipulating gravitons (OHIU #2, cited by the Image Comics Database: Martian Man).",
      "source": "https://imagecomics.fandom.com/wiki/Martian_Man",
      "continuity": "Martian Man of Kirkman's Invincible: the comic #7 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Strength only about 2 tons even as a gorilla"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "Talks telepathically with anyone in his line of sight (OHIU #2, cited by the Image Comics Database: Martian Man).",
      "source": "https://imagecomics.fandom.com/wiki/Martian_Man",
      "continuity": "Martian Man of Kirkman's Invincible: the comic #7 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Strength only about 2 tons even as a gorilla"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "Can copy people well enough to fool retina and fingerprint scans (OHIU #2), a power for infiltration.",
      "source": "https://imagecomics.fandom.com/wiki/Martian_Man",
      "continuity": "Martian Man of Kirkman's Invincible: the comic #7 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Strength only about 2 tons even as a gorilla"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Regenerates from injuries (OHIU #2, cited by the Image Comics Database: Martian Man).",
      "source": "https://imagecomics.fandom.com/wiki/Martian_Man",
      "continuity": "Martian Man of Kirkman's Invincible: the comic #7 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Strength only about 2 tons even as a gorilla"
    }
  ],
  "invincible:Green Ghost": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies at high speed in his near-massless state and survives in space (OHIU #1, cited by the Image Comics Database: Green Ghost II).",
      "source": "https://imagecomics.fandom.com/wiki/Green_Ghost_II",
      "continuity": "Green Ghost of Kirkman's Invincible: the comic #7. In the comic he is the second Green Ghost, a man; the Prime Video series has a woman in the role. The drafted",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Only a month of experience"
    }
  ],
  "invincible:Darkwing II": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "Fights with gadgets: explosives, nerve toxins, smoke bombs, bolarangs, a grapple gun and a thin strength exoskeleton (OHIU #1; #21).",
      "source": "https://imagecomics.fandom.com/wiki/Darkwing_II",
      "continuity": "Benjamin Taylor (Darkwing II) of Kirkman's Invincible: the comic #21-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "An ordinary human body"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "Strikes from shadows and smoke and slips away through the Shadowverse (#21, #49).",
      "source": "https://imagecomics.fandom.com/wiki/Darkwing_II",
      "continuity": "Benjamin Taylor (Darkwing II) of Kirkman's Invincible: the comic #21-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "An ordinary human body"
    },
    {
      "tag": "teleport",
      "tags": [
        "dimensional-transport"
      ],
      "kind": "dimensional-transport",
      "feat": "Steps into the Shadowverse through shadows, where a short trip crosses a long distance on Earth (OHIU #1, cited by the Image Comics Database: Darkwing II).",
      "source": "https://imagecomics.fandom.com/wiki/Darkwing_II",
      "continuity": "Benjamin Taylor (Darkwing II) of Kirkman's Invincible: the comic #21-144 and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "An ordinary human body"
    }
  ],
  "invincible:Mauler Twins": [
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "Genius scientists who build cloning machines, robot armies and the memory machine that changed Angstrom Levy (#2, #24).",
      "source": "https://imagecomics.fandom.com/wiki/Mauler",
      "continuity": "The Mauler Twins of Kirkman's Invincible: the comic #2-52 and later issues, Guarding the Globe and the Prime Video series",
      "verification": "credible",
      "audit": "2026-12-invincible",
      "limitation": "Each claims to be the original and they bicker"
    }
  ]
};
const CHARACTER_ABILITY_RECORDS_ANIME_2A = {
  "anime:Vegeta": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies by ki in every battle from the Saiyan saga on, crossing Namek and the Tournament of Power arena in the air (Dragon Ball Wiki: Vegeta).",
      "source": "https://dragonball.fandom.com/wiki/Vegeta",
      "continuity": "Akira Toriyama and Toyotarou canon: Dragon Ball Z, Dragon Ball Super (manga and anime) and Dragon Ball Daima",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "Suppressed his ki to hide from Frieza's soldiers on Namek and hid the Dragon Balls he stole, one in a lake (Dragon Ball Wiki: Vegeta, Namek saga).",
      "source": "https://dragonball.fandom.com/wiki/Vegeta",
      "continuity": "Akira Toriyama and Toyotarou canon: Dragon Ball Z, Dragon Ball Super (manga and anime) and Dragon Ball Daima",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    }
  ],
  "anime:Gohan": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies by ki from the Namek saga on, and later teaches Videl to fly (Dragon Ball Wiki: Gohan, abilities).",
      "source": "https://dragonball.fandom.com/wiki/Gohan",
      "continuity": "Akira Toriyama and Toyotarou canon: Dragon Ball Z, Dragon Ball Super (manga and anime) and Super Hero (2022)",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    }
  ],
  "anime:Cell": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies by ki at the Cell Games and in every fight of the Cell saga (Dragon Ball Wiki: Cell).",
      "source": "https://dragonball.fandom.com/wiki/Cell",
      "continuity": "Akira Toriyama canon: Dragon Ball (manga, Android and Cell sagas) and Dragon Ball Z",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Regenerates lost limbs and half his body thanks to Piccolo's Namekian cells (Dragon Ball Wiki: Cell, abilities).",
      "source": "https://dragonball.fandom.com/wiki/Cell",
      "continuity": "Akira Toriyama canon: Dragon Ball (manga, Android and Cell sagas) and Dragon Ball Z",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    }
  ],
  "anime:Majin Buu": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies across the world destroying cities in the Buu saga and in every later appearance (Dragon Ball Wiki: Majin Buu).",
      "source": "https://dragonball.fandom.com/wiki/Majin_Buu",
      "continuity": "Akira Toriyama and Toyotarou canon: Dragon Ball Z (Buu saga), Dragon Ball Super and Daima",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    },
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "A magical being created by the wizard Bibidi, whose Candy Beam transforms people into sweets (Dragon Ball Wiki: Majin Buu).",
      "source": "https://dragonball.fandom.com/wiki/Majin_Buu",
      "continuity": "Akira Toriyama and Toyotarou canon: Dragon Ball Z (Buu saga), Dragon Ball Super and Daima",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    },
    {
      "tag": "healing",
      "tags": [
        "heals-others"
      ],
      "kind": "heals-others",
      "feat": "Regenerates from almost any damage and healed Mr. Satan and Bee after they were shot (Buu saga; Wikipedia: Majin Buu).",
      "source": "https://en.wikipedia.org/wiki/Majin_Buu",
      "continuity": "Akira Toriyama and Toyotarou canon: Dragon Ball Z (Buu saga), Dragon Ball Super and Daima",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    }
  ],
  "anime:Beerus": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies and hovers in his battles with Goku and Champa (Dragon Ball Wiki: Beerus, abilities).",
      "source": "https://dragonball.fandom.com/wiki/Beerus",
      "continuity": "Toyotarou and Akira Toriyama canon: Dragon Ball Super (manga and anime) from Battle of Gods on, and the Super films",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    }
  ],
  "anime:Broly": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies in his battle with Vegeta, Goku and Gogeta across the Arctic (Dragon Ball Super: Broly, 2018).",
      "source": "https://en.wikipedia.org/wiki/Dragon_Ball_Super:_Broly",
      "continuity": "Dragon Ball Super: Broly (2018) and its Super manga adaptation, plus Super Hero (2022)",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    }
  ],
  "anime:Jiren": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies and hovers over the Tournament of Power arena while fighting Goku (Dragon Ball Wiki: Jiren).",
      "source": "https://dragonball.fandom.com/wiki/Jiren",
      "continuity": "Dragon Ball Super anime and Toyotarou manga, Universe Survival arc (Tournament of Power)",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    }
  ],
  "anime:Future Trunks": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies by ki in the Android saga and against Goku Black and Zamasu (Dragon Ball Wiki: Future Trunks).",
      "source": "https://dragonball.fandom.com/wiki/Future_Trunks",
      "continuity": "Akira Toriyama and Toyotarou canon: the Android and Cell sagas (Dragon Ball manga and Z) and the Future Trunks arc of Dragon Ball Super",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "Pilots Bulma's Time Machine between his ruined future and the present (Android saga; Wikipedia: Trunks).",
      "source": "https://en.wikipedia.org/wiki/Trunks_(Dragon_Ball)",
      "continuity": "Akira Toriyama and Toyotarou canon: the Android and Cell sagas (Dragon Ball manga and Z) and the Future Trunks arc of Dragon Ball Super",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    }
  ],
  "anime:Goku Black": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies in every fight with Trunks, Goku and Vegeta (Dragon Ball Wiki: Goku Black).",
      "source": "https://dragonball.fandom.com/wiki/Goku_Black",
      "continuity": "Dragon Ball Super anime and Toyotarou manga, Future Trunks arc",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    }
  ],
  "anime:Android 18": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies in every fight from the Android saga to the Tournament of Power (Dragon Ball Wiki: Android 18).",
      "source": "https://dragonball.fandom.com/wiki/Android_18",
      "continuity": "Akira Toriyama and Toyotarou canon: the Android and Cell sagas, the Buu saga and Dragon Ball Super",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    },
    {
      "tag": "tech",
      "tags": [
        "cyborg"
      ],
      "kind": "cyborg",
      "feat": "A human-based cyborg built by Dr. Gero with an infinite energy reactor inside her body (Dragon Ball Wiki: Android 18).",
      "source": "https://dragonball.fandom.com/wiki/Android_18",
      "continuity": "Akira Toriyama and Toyotarou canon: the Android and Cell sagas, the Buu saga and Dragon Ball Super",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    }
  ],
  "anime:Krillin": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Flies by ki from the Saiyan saga on, across Namek and in the Tournament of Power (Dragon Ball Wiki: Krillin).",
      "source": "https://dragonball.fandom.com/wiki/Krillin",
      "continuity": "Akira Toriyama and Toyotarou canon: Dragon Ball, Z, Super and Daima",
      "verification": "credible",
      "audit": "2026-12-anime-2a",
      "limitation": "Reviewed for the Anime batch 2A add; see the research record for limits."
    }
  ]
};
/* Star Wars 16-tag catch-up (2026-12-17): grants the review found sourced but missing. */
const CHARACTER_ABILITY_RECORDS_CATCHUP_STARWARS = {
  "starwars:Ahsoka Tano": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "In The Mandalorian 'Chapter 13: The Jedi' she fades into the mist outside Calodan's walls and takes down the Magistrate's hostiles from cover before her open assault.",
      "source": "https://starwars.fandom.com/wiki/Chapter_13:_The_Jedi",
      "continuity": "Star Wars: The Clone Wars, Rebels, The Mandalorian and Ahsoka",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Anakin Skywalker": [
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "Anakin built C-3PO and his own podracer from scrap as a boy on Tatooine (The Phantom Menace), and Wookieepedia records his mechanical aptitude throughout the Clone Wars.",
      "source": "https://starwars.fandom.com/wiki/Anakin_Skywalker",
      "continuity": "Star Wars: The Phantom Menace, Attack of the Clones, Revenge of the Sith and The Clone Wars",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Ezra Bridger": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "In Rebels 'Breaking Ranks' Ezra goes undercover as a cadet in the Imperial academy on Lothal to steal a decoder, hiding his identity among the Imperials.",
      "source": "https://starwars.fandom.com/wiki/Breaking_Ranks",
      "continuity": "Star Wars: Star Wars Rebels (2014-2018) and Ahsoka (2023)",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    },
    {
      "tag": "teleport",
      "tags": [
        "portals"
      ],
      "kind": "portals",
      "feat": "In Rebels 'A World Between Worlds' he reaches through a portal in the World Between Worlds and pulls Ahsoka out of her duel on Malachor, saving her.",
      "source": "https://starwars.fandom.com/wiki/A_World_Between_Worlds",
      "continuity": "Star Wars: Star Wars Rebels (2014-2018) and Ahsoka (2023)",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Luke Skywalker": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "In A New Hope he and Han Solo put on stormtrooper armor to move through the Death Star unchallenged and reach Leia's cell in detention block AA-23.",
      "source": "https://starwars.fandom.com/wiki/Luke_Skywalker",
      "continuity": "Star Wars: the original and sequel trilogies and The Mandalorian",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Obi-Wan Kenobi": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "In A New Hope he slips alone through the Death Star to shut down the tractor beam, using the Force to distract the guards so they never see him.",
      "source": "https://starwars.fandom.com/wiki/Obi-Wan_Kenobi",
      "continuity": "Star Wars: the prequel and original trilogies, The Clone Wars and Obi-Wan Kenobi (2022)",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Bossk": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "Bossk owns and flies the Hound's Tooth, his own starship, in his bounty-hunting career (Wookieepedia: Bossk; Hound's Tooth).",
      "source": "https://starwars.fandom.com/wiki/Bossk",
      "continuity": "Star Wars: The Empire Strikes Back and The Clone Wars",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Wookieepedia's Trandoshan article quotes an ISB file on Bossk: he had his arm torn off and 'has since regenerated that arm', a reptilian regrowth no human has.",
      "source": "https://starwars.fandom.com/wiki/Trandoshan",
      "continuity": "Star Wars: The Empire Strikes Back and The Clone Wars",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Cad Bane": [
    {
      "tag": "fire",
      "tags": [
        "fire-weapon"
      ],
      "kind": "fire-weapon",
      "feat": "His gauntlets carry flamethrowers: he tries to burn Fennec Shand on Bora Vio (The Bad Batch 'Bounty Lost') and scares off Boba's rancor with flame (The Book of Boba Fett 'Chapter 7').",
      "source": "https://starwars.fandom.com/wiki/Cad_Bane",
      "continuity": "Star Wars: The Clone Wars, The Bad Batch and The Book of Boba Fett",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Cobb Vanth": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "In 'Chapter 9: The Marshal' he uses the jetpack on Boba Fett's old armor: he and Din Djarin fly up to fire on the krayt dragon, and he blows up a Mining Collective transport.",
      "source": "https://starwars.fandom.com/wiki/Cobb_Vanth",
      "continuity": "Star Wars: The Mandalorian 'Chapter 9: The Marshal' and The Book of Boba Fett",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    },
    {
      "tag": "tech",
      "tags": [
        "powered-armor"
      ],
      "kind": "powered-armor",
      "feat": "He fights in Boba Fett's old Mandalorian armor with its jetpack and missile, using it against the Mining Collective and the krayt dragon ('Chapter 9: The Marshal').",
      "source": "https://starwars.fandom.com/wiki/Cobb_Vanth",
      "continuity": "Star Wars: The Mandalorian 'Chapter 9: The Marshal' and The Book of Boba Fett",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Moff Gideon": [
    {
      "tag": "tech",
      "tags": [
        "powered-armor"
      ],
      "kind": "powered-armor",
      "feat": "In 'Chapter 24: The Return' he fights in beskar Dark Trooper armor that deflects Din's blaster bolts and lets him hurl Din and Bo-Katan aside.",
      "source": "https://starwars.fandom.com/wiki/Chapter_24:_The_Return",
      "continuity": "Star Wars: The Mandalorian (2019-2023)",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Jabba the Hutt": [
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "Jabba is an enormous Hutt filling his throne dais; Wookieepedia's Legends article notes the fifteen-foot-long, one-ton body built to play him in Return of the Jedi.",
      "source": "https://starwars.fandom.com/wiki/Jabba_Desilijic_Tiure/Legends",
      "continuity": "Star Wars: Return of the Jedi and The Book of Boba Fett",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Admiral Holdo": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "Alone on the Raddus in The Last Jedi she 'had complete control over the massive vessel from her station' and brings it about into the Holdo maneuver ram.",
      "source": "https://starwars.fandom.com/wiki/Amilyn_Holdo",
      "continuity": "Star Wars: The Last Jedi (2017)",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Finn": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "In The Last Jedi he and Rose sneak aboard the Supremacy in First Order uniforms to find the tracker, slipping into the ship unnoticed.",
      "source": "https://starwars.fandom.com/wiki/Finn",
      "continuity": "Star Wars: the sequel trilogy (2015-2019)",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Han Solo": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "In A New Hope he and Luke wear stormtrooper armor to move through the Death Star undetected, escorting Chewbacca as a fake prisoner to the detention block.",
      "source": "https://starwars.fandom.com/wiki/Han_Solo",
      "continuity": "Star Wars: the original trilogy, Solo and The Force Awakens",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Lando Calrissian": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "In Return of the Jedi he infiltrates Jabba's palace disguised as the skiff guard Tamtel Skreej, waiting undercover to help rescue Han.",
      "source": "https://starwars.fandom.com/wiki/Lando_Calrissian",
      "continuity": "Star Wars: the original trilogy, Solo and The Rise of Skywalker",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Migs Mayfeld": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "In 'Chapter 15: The Believer' he and Din Djarin disguise themselves as juggernaut pilots and drive into the Imperial refinery on Morak unchallenged.",
      "source": "https://starwars.fandom.com/wiki/Migs_Mayfeld",
      "continuity": "Star Wars: The Mandalorian seasons 1-2",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Padmé Amidala": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "In The Phantom Menace she poses as the handmaiden Padmé while her decoy Sabé plays the queen, hiding her identity from the Trade Federation and the Jedi.",
      "source": "https://starwars.fandom.com/wiki/Padm%C3%A9_Amidala",
      "continuity": "Star Wars: the prequel trilogy and The Clone Wars",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Rose Tico": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "In The Last Jedi she and Finn sneak aboard the Supremacy disguised in First Order uniforms to disable the hyperspace tracker.",
      "source": "https://starwars.fandom.com/wiki/Rose_Tico",
      "continuity": "Star Wars: The Last Jedi and The Rise of Skywalker",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Enfys Nest": [
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "Her electroripper staff runs a current of energy through a coil to shred metal (Wookieepedia: Enfys Nest, Equipment), an electrically powered weapon.",
      "source": "https://starwars.fandom.com/wiki/Enfys_Nest",
      "continuity": "Star Wars: Solo (2018)",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Kuiil": [
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "He rebuilt and reprogrammed the wrecked IG-11 'despite little remaining of the neural harness' (Wookieepedia: Kuiil; 'Chapter 7: The Reckoning'), an inventor's feat.",
      "source": "https://starwars.fandom.com/wiki/Kuiil",
      "continuity": "Star Wars: The Mandalorian season 1",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ],
  "starwars:Wampa": [
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "Wampas stand 2.5 to 3 meters tall (Wookieepedia: Wampa, Biology and appearance), above the eight-foot line; Luke hangs upside down in its Hoth cave.",
      "source": "https://starwars.fandom.com/wiki/Wampa",
      "continuity": "Star Wars: The Empire Strikes Back (1980)",
      "verification": "credible",
      "audit": "2026-12-catchup-starwars-tags"
    }
  ]
};
/* Owner rulings from the editing hub's ruling challenges (players challenged a Campaign verdict; GMAN
   approved it in the hub on 2026-12-20). One record per approved challenge; see docs/EDITING_HUB.md. */
const CHARACTER_ABILITY_RECORDS_EDITING_HUB = {
  "mcu:Doctor Strange": [
    {"tag": "healing", "tags": ["self-regeneration"], "kind": "self-regeneration", "feat": "Stabbed by Wolverine's claws, Strange casts the Gorgerell self-healing spell from the Scroll of Melsalam on himself and carries on (New Avengers vol. 2 #2, 2010).", "source": "https://uncannyxmen.net/comics/issue/new-avengers-2nd-series-2", "continuity": "Marvel Comics Earth-616", "limitation": "Needs a spell; not a passive healing factor", "verification": "owner-ruling", "ruling": "Owner ruling (GMAN, 2026-12-22): Doctor Strange's self-healing spell counts for The Medics.", "audit": "2026-12-22-owner"},
  ],
  "mcu:Odin": [
    {"tag": "electric", "tags": ["electric-control"], "kind": "electric-control", "feat": "Odin's command of the Odinforce lets him generate lightning, control storms and project destructive energy blasts (Thor comics depiction of the All-Father).", "source": "https://marvel.fandom.com/wiki/Odin_Borson_(Earth-616)", "continuity": "Marvel comics (Thor), Odin Borson of Earth-616", "verification": "owner-ruling", "ruling": "Owner ruling (GMAN, editing hub change set set-mxxnx3qi, 2026-12-21): the Odinforce counts as electric.", "audit": "2026-12-21-hub"},
  ],
  "toons:Maui": [
    {"tag": "aquatic", "tags": ["swimmer"], "kind": "swimmer", "feat": "In Moana 2 (2024), Maui transforms into Shark Maui and dives into the ocean; later Shark Maui launches from the sea and bites a threatening storm tentacle.", "source": "https://www.thinkmovies.it/wp-content/uploads/2024/12/moana-2-read-the-screenplay.pdf", "continuity": "Moana 2 (2024), screenplay", "verification": "owner-ruling", "ruling": "Owner ruling (GMAN, ruling challenge approved in the editing hub, set-mxvh63u3, 2026-12-20).", "audit": "2026-12-20-hub"},
  ],
  "games:Samus Aran": [
    {"tag": "electric", "tags": ["electric-weapon"], "kind": "electric-weapon", "feat": "In Metroid Prime, Samus can acquire and fire the Wave Beam; Nintendo's Metroid Prime Trilogy manual describes its shots as delivering electric shocks that can immobilize enemies.", "source": "https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/Wii_Metroid_Prime_Trilogy?_a=DATC1RAAZAA0", "continuity": "Metroid Prime (2002), Metroid Prime Trilogy manual", "verification": "owner-ruling", "ruling": "Owner ruling (GMAN, ruling challenge approved in the editing hub, set-mxvh7548, 2026-12-20).", "audit": "2026-12-20-hub"},
  ],
  "mcu:The Watcher": [
    {"tag": "magic", "tags": ["innate-magic"], "kind": "innate-magic", "feat": "In What If...? season 1, episode 9, the Watcher gathers heroes from different universes and relocates Natasha Romanoff to a universe that lost its Black Widow.", "source": "https://www.sideshow.com/blog/recap-what-if-episode-9", "continuity": "What If...? (2021), season 1 episode 9", "verification": "owner-ruling", "ruling": "Owner ruling (GMAN, ruling challenge approved in the editing hub, set-mxvh7i1i, 2026-12-20).", "audit": "2026-12-20-hub"},
  ],
  "harrypotter:Zouwu": [
    {"tag": "magic", "tags": ["innate-magic"], "kind": "innate-magic", "feat": "In Fantastic Beasts: The Crimes of Grindelwald, the Zouwu escapes the French Ministry of Magic with Newt and reaches Pere Lachaise Cemetery in a single magically powered leap.", "source": "https://assets.scriptslug.com/live/pdf/scripts/fantastic-beasts-the-crimes-of-grindelwald-2018.pdf?v=1729114906", "continuity": "Fantastic Beasts: The Crimes of Grindelwald (2018), screenplay", "verification": "owner-ruling", "ruling": "Owner ruling (GMAN, ruling challenge approved in the editing hub, set-mxvh83dh, 2026-12-20).", "audit": "2026-12-20-hub"},
  ],
  "lotr:Tulkas": [
    {"tag": "magic", "tags": ["innate-magic"], "kind": "innate-magic", "feat": "Tulkas manifests in a visible bodily form (the Valaquenta gives him golden hair and beard); the Ainulindale explains that the Valar's bodies are voluntarily assumed forms they can put aside while remaining present but imperceptible.", "source": "https://tolkiengateway.net/wiki/Tulkas", "continuity": "The Silmarillion (1977): Ainulindale and Valaquenta", "verification": "owner-ruling", "ruling": "Owner ruling (GMAN, ruling challenge approved in the editing hub, set-mxvh9t3w, 2026-12-20).", "audit": "2026-12-20-hub"},
  ],
  "starwars:Darth Vader": [
    {"tag": "magic", "tags": ["innate-magic"], "kind": "innate-magic", "feat": "In Star Wars: Episode IV - A New Hope, Darth Vader uses the Force to choke Admiral Motti without physical contact, releasing him when Tarkin intervenes.", "source": "https://www.starwars.com/news/darth-vader-kylo-ren-grandfather-grandson", "continuity": "Star Wars: Episode IV - A New Hope (1977)", "verification": "owner-ruling", "ruling": "Owner ruling (GMAN, ruling challenge approved in the editing hub, set-mxvhaa6r, 2026-12-20).", "audit": "2026-12-20-hub"},
  ],
  "harrypotter:Lord Voldemort": [
    {"tag": "stealth", "tags": ["invisibility"], "kind": "invisibility", "feat": "In Harry Potter and the Deathly Hallows, chapter 24 'The Wandmaker', Voldemort casts a Disillusionment Charm on himself before robbing Dumbledore's tomb; it conceals him so completely he cannot see himself.", "source": "https://harrypotter.fandom.com/wiki/Disillusionment_Charm", "continuity": "Harry Potter and the Deathly Hallows (2007), ch. 24", "verification": "owner-ruling", "ruling": "Owner ruling (GMAN, ruling challenge approved in the editing hub, set-mxvhc1dw, 2026-12-20).", "audit": "2026-12-20-hub"},
  ],
  "harrypotter:Bloody Baron": [
    {"tag": "stealth", "tags": ["invisibility"], "kind": "invisibility", "feat": "Owner ruling: no direct stealth feat by the Bloody Baron is established; in Philosopher's Stone, chapter 16, Harry impersonates him under the Invisibility Cloak and convinces Peeves that the Baron is invisible.", "source": "https://harrypotter.fandom.com/wiki/Bloody_Baron", "continuity": "Harry Potter and the Philosopher's Stone (1997), ch. 16", "verification": "owner-ruling", "ruling": "Owner ruling (GMAN, ruling challenge approved in the editing hub, set-mxvhc7vs, 2026-12-20).", "audit": "2026-12-20-hub"},
  ],
  "muppets:Big Bird": [
    {"tag": "flight", "tags": ["natural-flight"], "kind": "natural-flight", "feat": "In Sesame Street episode 0521, 'Big Bird's alphabet show' (April 23, 1973), Big Bird inflates himself like a balloon and floats upward; later he takes off to demonstrate the letter F, flying offscreen before he crashes down.", "source": "https://www.youtube.com/watch?v=5UC2_gkdUBw", "continuity": "Sesame Street episode 0521 (1973)", "verification": "owner-ruling", "ruling": "Owner ruling (GMAN, ruling challenge approved in the editing hub, set-mxvhfv7r, 2026-12-20).", "audit": "2026-12-20-hub"},
  ],
  "dc:Lucifer Morningstar": [
    {"tag": "psychic", "tags": ["telepathy", "telekinesis"], "kind": "telepathy-and-telekinesis", "feat": "Enters the mind of a dying man (Lucifer #4, 2000) and flings knives at attackers by telekinesis; telepathy is one of the common powers of an archangel.", "source": "https://dc.fandom.com/wiki/Lucifer_Morningstar_(New_Earth)", "continuity": "The Sandman and Lucifer (Vertigo)", "limitation": "The knife scene is cited without an issue number", "audit": "2026-12-23-mind-games"},
  ],
  "dc:Mister Mxyzptlk": [
    {"tag": "psychic", "tags": ["mind-control"], "kind": "memory-alteration", "feat": "Erases Lois Lane's memory of her son Jon and brainwashes himself into believing he is Clark Kent (Superman Reborn, Action Comics #975, 2017); wiped Superman's identity from Lex Luthor's mind (Superman/Batman #23).", "source": "https://dc.fandom.com/wiki/Action_Comics_Vol_1_975", "continuity": "DC mainline comics", "limitation": "Works through his reality-warping magic; no telepathy is documented", "audit": "2026-12-23-mind-games"},
  ],
  "dc:Anti-Monitor": [
    {"tag": "psychic", "tags": ["mind-control"], "kind": "mind-control", "feat": "Takes control of Harbinger through a Shadow Demon that merges with one of her duplicates, and makes her kill the Monitor (Crisis on Infinite Earths #4, 1985).", "source": "https://en.wikipedia.org/wiki/Harbinger_(DC_Comics)", "continuity": "Crisis on Infinite Earths (1985–86)", "limitation": "The control runs through a Shadow Demon he commands; a direct telepathy claim (Crisis #2) rests on a fan feat list only", "audit": "2026-12-23-mind-games"},
  ],
  "games:Arthas Menethil": [
    {"tag": "teleport", "tags": ["magical-teleport"], "kind": "magical-teleport", "feat": "In Warcraft III: Reign of Chaos, Human chapter 5 'March of the Scourge', Arthas can use a Scroll of Town Portal to teleport himself and nearby troops to a friendly town hall.", "source": "https://classic.battle.net/war3/basics/townportalscrolls.shtml", "continuity": "Warcraft III: Reign of Chaos (2002)", "verification": "owner-ruling", "ruling": "Owner ruling (GMAN, ruling challenge approved in the editing hub, set-mxvhh821, 2026-12-20).", "audit": "2026-12-20-hub"},
  ],
};
/* Hourly campaign check, DC, first 52 characters and their 18 forms (2026-12-24): sourced grants the review found missing. */
const CHARACTER_ABILITY_RECORDS_VERIFY_DC_1 = {
  "dc:Alfred Pennyworth": [
    {
      "tag": "psychic",
      "tags": [
        "telekinesis"
      ],
      "kind": "telekinesis",
      "feat": "Revived by Brandon Crawford as the Outsider, he gained superhuman powers including telekinesis and turned them on Batman and Robin.",
      "source": "https://en.wikipedia.org/wiki/Alfred_Pennyworth",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "Only while he was the Outsider",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "He single-handedly builds, programs and maintains much of Batman's most advanced technology, the Batcomputer included.",
      "source": "https://en.wikipedia.org/wiki/Alfred_Pennyworth",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "A former British intelligence officer who worked undercover in occupied France, he still uses acting, disguise and voice mimicry in the field.",
      "source": "https://en.wikipedia.org/wiki/Alfred_Pennyworth",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Anti-Monitor": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "When his body is destroyed he regenerates in the Sixth Dimension, as shown in Justice League vol. 4 #19-22.",
      "source": "https://en.wikipedia.org/wiki/Anti-Monitor",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized",
        "size-change"
      ],
      "kind": "giant-sized",
      "feat": "His size changes drastically by story and is ranked just slightly larger than Galactus, far above the eight-foot line.",
      "source": "https://www.ranker.com/list/biggest-comic-book-characters/zack-howe",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Aquaman": [
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "He wields the enchanted Tridents of Neptune and Poseidon, and his divine empowerment includes limited magical powers.",
      "source": "https://en.wikipedia.org/wiki/Aquaman",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-control",
        "electric-weapon"
      ],
      "kind": "electric-control",
      "feat": "The Trident of Poseidon lets him summon thunder and lightning, and as an Avatar of the Blue he generates bolts of lightning.",
      "source": "https://en.wikipedia.org/wiki/Aquaman",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Ares (DC)": [
    {
      "tag": "magic",
      "tags": [
        "innate-magic",
        "spellcaster"
      ],
      "kind": "innate-magic",
      "feat": "An Olympian god with dark magic, including necromancy and an undead army once he becomes God of the Dead.",
      "source": "https://en.wikipedia.org/wiki/Ares_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "psychic",
      "tags": [
        "telekinesis"
      ],
      "kind": "telekinesis",
      "feat": "He commands any weapon or armor by telekinesis and manipulates mortals toward war.",
      "source": "https://en.wikipedia.org/wiki/Ares_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Violence itself restores him: acts of war and bloodshed heal the wounds he has taken.",
      "source": "https://en.wikipedia.org/wiki/Ares_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Atrocitus": [
    {
      "tag": "tech",
      "tags": [
        "gadgets",
        "inventor"
      ],
      "kind": "gadgets",
      "feat": "He built an improvised cosmic divining rod from stolen gun parts, and fights with a rechargeable power ring.",
      "source": "https://en.wikipedia.org/wiki/Atrocitus",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Bane": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Venom raises him to superhuman levels and gives him accelerated healing on top of its strength.",
      "source": "https://en.wikipedia.org/wiki/Bane_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "While dosed with Venom",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Batgirl (Barbara Gordon)": [
    {
      "tag": "tech",
      "tags": [
        "gadgets",
        "inventor"
      ],
      "kind": "gadgets",
      "feat": "A master hacker who as Oracle runs a private information network, and a gadget user whose cowl carries infrared vision.",
      "source": "https://en.wikipedia.org/wiki/Barbara_Gordon",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Batman": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "He flies his own aircraft, from the Batgyro in Detective Comics #31 (1939) to the later Batplane and Batwing.",
      "source": "https://en.wikipedia.org/wiki/Batplane",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Batwoman": [
    {
      "tag": "flight",
      "tags": [
        "glide"
      ],
      "kind": "glide",
      "feat": "Her cape of composite nanotube material has a gliding function as well as weighted, sharpened edges.",
      "source": "https://en.wikipedia.org/wiki/Kate_Kane",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "The DEO built tasers into her gauntlets and gloves as permanent upgrades to the suit.",
      "source": "https://en.wikipedia.org/wiki/Kate_Kane",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "Her suit carries encrypted radio, GPS and biotelemetry, thermal imaging in the cowl and hard-light projectors in the gauntlets.",
      "source": "https://en.wikipedia.org/wiki/Kate_Kane",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Beast Boy": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His healing factor closes bullet wounds, burns and broken bones in seconds.",
      "source": "https://en.wikipedia.org/wiki/Beast_Boy",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Big Barda": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "The Mega-Rod she carries enables her to fly as well as to fire energy.",
      "source": "https://en.wikipedia.org/wiki/Big_Barda",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets",
        "powered-armor"
      ],
      "kind": "gadgets",
      "feat": "She fights in Apokoliptian battle armor with the Mega-Rod, a device that fires energy and alters gravity.",
      "source": "https://en.wikipedia.org/wiki/Big_Barda",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Bizarro": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Green kryptonite heals and strengthens his body, much as yellow sunlight does for Superman.",
      "source": "https://en.wikipedia.org/wiki/Bizarro",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Black Adam": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "magical-teleport"
      ],
      "kind": "self-teleport",
      "feat": "The Power of Aten gives him a limited gift of teleportation, taking him to and from the Rock of Eternity with a thought.",
      "source": "https://en.wikipedia.org/wiki/Black_Adam",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "heals-others"
      ],
      "kind": "heals-others",
      "feat": "In 52 #23 he saves the dying, paralyzed Amon by bestowing part of his own power on him.",
      "source": "https://en.wikipedia.org/wiki/Black_Adam",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Black Canary": [
    {
      "tag": "flight",
      "tags": [
        "glide"
      ],
      "kind": "glide",
      "feat": "She can glide and propel herself across long distances by screaming downward with the Canary Cry.",
      "source": "https://en.wikipedia.org/wiki/Black_Canary",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "The original Black Canary posed as a criminal to infiltrate gangs, and the second is skilled in covert operations.",
      "source": "https://en.wikipedia.org/wiki/Black_Canary",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Black Lightning": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He began with a technologically advanced power belt that generated his force field and electrical bolts.",
      "source": "https://en.wikipedia.org/wiki/Black_Lightning",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Black Manta": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "He is a trained helicopter pilot as well as a submarine captain.",
      "source": "https://dc.fandom.com/wiki/David_Hyde_(Prime_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "His gauntlets give an electric shock strong enough to stun an Atlantean, and he has used a taser on Mera.",
      "source": "https://dc.fandom.com/wiki/David_Hyde_(Prime_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "The armor works as camouflage in dark water, letting him close on Atlantean targets unseen.",
      "source": "https://dc.fandom.com/wiki/David_Hyde_(Prime_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Blue Beetle (Jaime Reyes)": [
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "He ends his fight with Blur by shocking the speedster into unconsciousness.",
      "source": "https://dc.fandom.com/wiki/Jaime_Reyes_(Prime_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "dimensional-transport"
      ],
      "kind": "self-teleport",
      "feat": "The scarab teleports him away after Brother Eye falls and later uses a dimensional mode of transport to bring him home.",
      "source": "https://en.wikipedia.org/wiki/Blue_Beetle_(Jaime_Reyes)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Brainiac": [
    {
      "tag": "psychic",
      "tags": [
        "telepathy",
        "telekinesis",
        "mind-control"
      ],
      "kind": "telepathy",
      "feat": "He has telepathy and telekinesis, and in Superman: Doomed he takes hold of eight billion minds.",
      "source": "https://en.wikipedia.org/wiki/Brainiac_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His body regenerates from severe damage, shown in Superman #93.",
      "source": "https://en.wikipedia.org/wiki/Brainiac_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Captain Atom": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration",
        "heals-others"
      ],
      "kind": "self-regeneration",
      "feat": "His skin recovers at an accelerated rate, and in Jenny Sparks (2024) he uses his powers to heal people's diseases.",
      "source": "https://dc.fandom.com/wiki/Nathaniel_Adam_(New_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Cheetah": [
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "Her powers are mystical, granted by the plant god Urzkartaga through the Cheetah spirit.",
      "source": "https://en.wikipedia.org/wiki/Cheetah_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Circe": [
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "Mind control is one of her magical powers, used to bend other people to her will.",
      "source": "https://en.wikipedia.org/wiki/Circe_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "She throws purple fire from her hands as one of her attack spells.",
      "source": "https://en.wikipedia.org/wiki/Circe_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "She lived among Wonder Woman's friends in disguise as the lawyer Donna Milton.",
      "source": "https://en.wikipedia.org/wiki/Circe_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Commissioner James Gordon": [
    {
      "tag": "tech",
      "tags": [
        "powered-armor"
      ],
      "kind": "powered-armor",
      "feat": "After Bruce Wayne's apparent death he becomes Batman in a mecha-style armored suit.",
      "source": "https://en.wikipedia.org/wiki/James_Gordon_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "During his time as Batman",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Cyborg": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His technological parts rebuild themselves after destruction, and his damaged flesh regenerates around them.",
      "source": "https://dc.fandom.com/wiki/Victor_Stone_(Prime_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Darkseid": [
    {
      "tag": "psychic",
      "tags": [
        "telepathy",
        "telekinesis"
      ],
      "kind": "telepathy",
      "feat": "He telepathically invades John Constantine's mind from another dimension, and also has telekinesis.",
      "source": "https://dc.fandom.com/wiki/Uxas_(Prime_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "He regenerates his eyes after Wonder Woman and Aquaman impale both of them.",
      "source": "https://dc.fandom.com/wiki/Uxas_(Prime_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized",
        "size-change"
      ],
      "kind": "giant-sized",
      "feat": "Listed at 8 ft 9 in and 1,815 lb, and able to adjust his size at will.",
      "source": "https://www.ranker.com/list/biggest-comic-book-characters/zack-howe",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Deadshot": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He fights in a battlesuit with wrist-mounted guns and a high-tech targeting sight over his right eye.",
      "source": "https://en.wikipedia.org/wiki/Deadshot",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Deathstroke": [
    {
      "tag": "tech",
      "tags": [
        "powered-armor",
        "gadgets"
      ],
      "kind": "powered-armor",
      "feat": "The Ikon Suit's gravity sheath hardens where it is struck and stores kinetic energy, and his staff fires bolts of energy.",
      "source": "https://dc.fandom.com/wiki/Slade_Wilson_(Prime_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Doctor Manhattan": [
    {
      "tag": "psychic",
      "tags": [
        "telekinesis"
      ],
      "kind": "telekinesis",
      "feat": "He moves objects without touching them, a telekinesis the source names outright.",
      "source": "https://en.wikipedia.org/wiki/Doctor_Manhattan",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Doomsday": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "He spontaneously develops the power of flight during his fight with Steel.",
      "source": "https://en.wikipedia.org/wiki/Doomsday_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "Gained by adaptation in that story",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "dimensional-transport"
      ],
      "kind": "self-teleport",
      "feat": "He warps from place to place in the Phantom Zone and later teleports between it and Earth at will.",
      "source": "https://dc.fandom.com/wiki/Doomsday_(Prime_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "A later version stands 8 ft 10 in and weighs over 900 lb, up from about 7 ft in his debut.",
      "source": "https://www.ranker.com/list/biggest-comic-book-characters/zack-howe",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Dream of the Endless": [
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "He traps Alex Burgess's mind in a nightmare of eternal waking and floods Richard Madoc's mind with too many ideas.",
      "source": "https://en.wikipedia.org/wiki/List_of_The_Sandman_characters",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Etrigan": [
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "Jason Blood, the man he shares a body with, has limited telepathy and precognition.",
      "source": "https://en.wikipedia.org/wiki/Etrigan_the_Demon",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "Through his human host Jason Blood",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "ice",
      "tags": [
        "ice-control"
      ],
      "kind": "ice-control",
      "feat": "He has cryokinesis as well as pyrokinesis, letting him manipulate both ice and fire.",
      "source": "https://en.wikipedia.org/wiki/Etrigan_the_Demon",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His healing factor can handle an incredible amount of damage.",
      "source": "https://en.wikipedia.org/wiki/Etrigan_the_Demon",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Firestorm": [
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "Jason Rusch, as Firestorm, reaches John Stewart telepathically and sifts through his mind.",
      "source": "https://en.wikipedia.org/wiki/Firestorm_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "The Firestorm Matrix lets its users regenerate lost or damaged tissue.",
      "source": "https://en.wikipedia.org/wiki/Firestorm_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:General Zod": [
    {
      "tag": "ice",
      "tags": [
        "ice-control"
      ],
      "kind": "ice-control",
      "feat": "He has freeze breath along with the rest of the Kryptonian powers.",
      "source": "https://en.wikipedia.org/wiki/General_Zod",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "A yellow sun gives him accelerated healing on top of invulnerability.",
      "source": "https://en.wikipedia.org/wiki/General_Zod",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Giganta": [
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "Her growth is described as magical in nature, since Black Alice can copy it.",
      "source": "https://en.wikipedia.org/wiki/Giganta",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Gorilla Grodd": [
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "A scientific genius who mastered Gorilla City's advanced technology and builds his own inventions.",
      "source": "https://en.wikipedia.org/wiki/Gorilla_Grodd",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Green Arrow": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "He owned and flew his own airplane, the Arrowplane, and still knows how to fly several kinds of planes.",
      "source": "https://dc.fandom.com/wiki/Oliver_Queen_(New_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He uses high-tech equipment and specialty arrows, from explosive tips and flash grenades to tear gas and kryptonite.",
      "source": "https://en.wikipedia.org/wiki/Green_Arrow",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Green Lantern (Hal Jordan)": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He wields the Guardians' rechargeable power ring, which the game already counts as technology for Kilowog.",
      "source": "https://en.wikipedia.org/wiki/Hal_Jordan",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "heals-others",
        "self-regeneration"
      ],
      "kind": "heals-others",
      "feat": "He heals the paralyzed John Stewart so he can walk again, and his ring gives limited cellular regeneration.",
      "source": "https://dc.fandom.com/wiki/Hal_Jordan_(New_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Green Lantern (John Stewart)": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He wields the Guardians' rechargeable power ring, which the game already counts as technology for Kilowog.",
      "source": "https://en.wikipedia.org/wiki/John_Stewart_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Harley Quinn": [
    {
      "tag": "aquatic",
      "tags": [
        "water-breathing"
      ],
      "kind": "water-breathing",
      "feat": "In Harley Quinn vol. 1 #30 she gains the ability to breathe underwater.",
      "source": "https://en.wikipedia.org/wiki/Harley_Quinn",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Hawkman": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "As the Thanagarian officer Katar Hol he carries alien technology that his human incarnation lacked.",
      "source": "https://en.wikipedia.org/wiki/Hawkman",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "The Katar Hol version",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:John Constantine": [
    {
      "tag": "teleport",
      "tags": [
        "magical-teleport",
        "self-teleport"
      ],
      "kind": "magical-teleport",
      "feat": "He magically teleports away from trouble in his New 52 appearances.",
      "source": "https://en.wikipedia.org/wiki/John_Constantine",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "The demon blood in his veins gives him some power to heal his injuries.",
      "source": "https://en.wikipedia.org/wiki/John_Constantine",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Joker": [
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "His lethal joy buzzer conducts a million volts of electricity into anyone who shakes his hand.",
      "source": "https://en.wikipedia.org/wiki/Joker_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "He works in disguise, from the Red Hood helmet of his origin to a false identity in later Batman stories.",
      "source": "https://en.wikipedia.org/wiki/Joker_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Exposure to dionesium lets him regenerate from mortal injuries in Batman: Endgame.",
      "source": "https://en.wikipedia.org/wiki/Joker_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "Through dionesium in that story",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Jon Kent": [
    {
      "tag": "ice",
      "tags": [
        "ice-control"
      ],
      "kind": "ice-control",
      "feat": "His super-breath projects freezing blasts that make large amounts of ice, first shown in Superman vol. 4 #10.",
      "source": "https://dc.fandom.com/wiki/Jonathan_Samuel_Kent_(Prime_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-control"
      ],
      "kind": "electric-control",
      "feat": "He releases stored solar energy as electricity, firing blasts from his hands and lightning from his whole body.",
      "source": "https://dc.fandom.com/wiki/Jonathan_Samuel_Kent_(Prime_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Accelerated healing is one of the Kryptonian powers he inherits from his father.",
      "source": "https://en.wikipedia.org/wiki/Jon_Kent_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ]
};
/* Hourly campaign check, DC, 50 more characters and 18 forms (2026-12-24): sourced grants the review found missing. */
const CHARACTER_ABILITY_RECORDS_VERIFY_DC_2 = {
  "dc:Killer Frost": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "She rides freezing winds of her own making and can propel herself through the air.",
      "source": "https://en.wikipedia.org/wiki/Killer_Frost",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:King Shark": [
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "Son of the Shark God, he has a mystical nature that lets his bite pierce even Kryptonian skin.",
      "source": "https://en.wikipedia.org/wiki/King_Shark",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Krypto": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Under a yellow sun he recovers from injuries at an accelerated rate.",
      "source": "https://en.wikipedia.org/wiki/Krypto",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Larfleeze": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He fights with an orange power ring and battery, the same kind of Lantern device the game counts as technology.",
      "source": "https://en.wikipedia.org/wiki/Larfleeze",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Lobo": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "He flies through space on the Space Hog, the space bike he designed himself.",
      "source": "https://en.wikipedia.org/wiki/Lobo_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "A genius in his own field, he designed and built the Space Hog and makes his own weapons.",
      "source": "https://en.wikipedia.org/wiki/Lobo_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Lucifer Morningstar": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "He has the powers common to the archangels, flight on his angelic wings included.",
      "source": "https://en.wikipedia.org/wiki/Lucifer_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "In violence he prefers fire and light as weapons, often drawing down the burning matter of a star.",
      "source": "https://en.wikipedia.org/wiki/Lucifer_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "heals-others"
      ],
      "kind": "heals-others",
      "feat": "He can bring back from death anyone he has himself killed, restoring them to life.",
      "source": "https://en.wikipedia.org/wiki/Lucifer_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "Works only on those he has slain",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Mera": [
    {
      "tag": "magic",
      "tags": [
        "spellcaster"
      ],
      "kind": "spellcaster",
      "feat": "Several versions tie her power to mystical forces and call her a sorceress, including a teacher at Atlantis's Conservatory of Sorcery in Young Justice.",
      "source": "https://en.wikipedia.org/wiki/Mera_(comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "Some depictions only; other comics treat her power as inborn",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Mister Miracle": [
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "His gloves fire concussive blasts and generate enormous electric power.",
      "source": "https://en.wikipedia.org/wiki/Mister_Miracle",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "In the New 52 he has a limited healing factor, and his Mother Box can sustain a host past fatal injuries.",
      "source": "https://en.wikipedia.org/wiki/Mister_Miracle",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Mister Mxyzptlk": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "He goes undercover in human identities, posing as Ben DeRoy and even as Clark Kent himself.",
      "source": "https://en.wikipedia.org/wiki/Mister_Mxyzptlk",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Nightwing": [
    {
      "tag": "flight",
      "tags": [
        "glide"
      ],
      "kind": "glide",
      "feat": "His third Nightwing costume, from October 1995, has wings in the arms that let him glide.",
      "source": "https://en.wikipedia.org/wiki/Dick_Grayson",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "As Agent 37 he used Spyral's Hypnos implants to hypnotize people who looked into his eye.",
      "source": "https://dc.fandom.com/wiki/Richard_Grayson_(Prime_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "Only with the Spyral implants",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "His escrima sticks can give off high voltages of electricity.",
      "source": "https://dc.fandom.com/wiki/Richard_Grayson_(Prime_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He carries dozens of modified batarangs, line launchers, gas capsules and a mask with night vision and radio.",
      "source": "https://en.wikipedia.org/wiki/Dick_Grayson",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Peacemaker": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight",
        "pilot"
      ],
      "kind": "powered-flight",
      "feat": "He uses a jetpack and flies a personal fighter jet armed with missiles and machine guns.",
      "source": "https://dc.fandom.com/wiki/Christopher_Smith_(New_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "His helmets carry devices such as a deafening sonic burst, and he fights with high-tech weapons.",
      "source": "https://dc.fandom.com/wiki/Christopher_Smith_(New_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Penguin": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "One of his umbrellas opens into a miniature helicopter that carries him away.",
      "source": "https://en.wikipedia.org/wiki/Penguin_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "fire",
      "tags": [
        "fire-weapon"
      ],
      "kind": "fire-weapon",
      "feat": "One of his signature trick umbrellas is a working flamethrower he uses in fights.",
      "source": "https://en.wikipedia.org/wiki/Penguin_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "His umbrellas hide guns, blades, gas sprayers and a flying rotor, a full set of signature gadgets.",
      "source": "https://en.wikipedia.org/wiki/Penguin_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Perpetua": [
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "Her Crisis Energy draws on the hidden forces of the universe, Chaos Magic among them.",
      "source": "https://villains.fandom.com/wiki/Perpetua",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized",
        "size-change"
      ],
      "kind": "size-change",
      "feat": "She grows from ordinary height to the size of several planets.",
      "source": "https://dc.fandom.com/wiki/Perpetua_(Sixth_Dimension)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Plastic Man": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "He regenerates and reassembles his body even after being shattered into pieces.",
      "source": "https://en.wikipedia.org/wiki/Plastic_Man",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "giants",
      "tags": [
        "size-change",
        "giant-sized"
      ],
      "kind": "size-change",
      "feat": "He can stretch himself into a titan the size of a skyscraper.",
      "source": "https://en.wikipedia.org/wiki/Plastic_Man",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Poison Ivy": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "She worked undercover at S.T.A.R. Labs under the name Paula Irving.",
      "source": "https://en.wikipedia.org/wiki/Poison_Ivy_(character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Power Girl": [
    {
      "tag": "psychic",
      "tags": [
        "telekinesis"
      ],
      "kind": "telekinesis",
      "feat": "The Lazarus rains gave her new psychic abilities, and she has also shown telekinesis.",
      "source": "https://en.wikipedia.org/wiki/Power_Girl",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "Later stories, after the Lazarus rains",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "ice",
      "tags": [
        "ice-control"
      ],
      "kind": "ice-control",
      "feat": "Freeze breath is one of her Kryptonian powers, and she uses it to shatter her gravity shackles.",
      "source": "https://en.wikipedia.org/wiki/Power_Girl",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Red Hood": [
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "He summons the All-Blades, magical swords formed from his own soul, learned from the All-Caste.",
      "source": "https://en.wikipedia.org/wiki/Jason_Todd",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He works with advanced computer equipment and gadgetry obtained from Kord Industries and LexCorp.",
      "source": "https://en.wikipedia.org/wiki/Jason_Todd",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Red Robin (Tim Drake)": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "His New 52 Red Robin costume has rocket-powered wings, designed by Static, that let him fly.",
      "source": "https://en.wikipedia.org/wiki/Tim_Drake",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "A skilled hacker with rocket wings, a collapsible staff and a belt of gadgets.",
      "source": "https://en.wikipedia.org/wiki/Tim_Drake",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Red Tornado": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His android body repairs itself from anything short of catastrophic damage.",
      "source": "https://en.wikipedia.org/wiki/Red_Tornado",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Reverse-Flash (Eobard Thawne)": [
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "He absorbs a person's memories by touch and can hypnotize people by whispering at hyperspeed.",
      "source": "https://en.wikipedia.org/wiki/Eobard_Thawne",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-control"
      ],
      "kind": "electric-control",
      "feat": "The lightning he gives off disrupts and fries electronics around him.",
      "source": "https://en.wikipedia.org/wiki/Eobard_Thawne",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Riddler": [
    {
      "tag": "tech",
      "tags": [
        "gadgets",
        "inventor"
      ],
      "kind": "gadgets",
      "feat": "Skilled in engineering and technology, he builds elaborate deathtraps and carries a question-mark staff full of devices and weapons.",
      "source": "https://en.wikipedia.org/wiki/Riddler",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Robin (Damian Wayne)": [
    {
      "tag": "flight",
      "tags": [
        "glide"
      ],
      "kind": "glide",
      "feat": "His yellow para-cape gives him the ability to glide down from rooftops.",
      "source": "https://en.wikipedia.org/wiki/Damian_Wayne",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He wears a utility belt stocked with gadgets similar to Batman's own.",
      "source": "https://en.wikipedia.org/wiki/Damian_Wayne",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Saint Walker": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He wears a blue power ring, the same kind of Lantern device the game counts as technology.",
      "source": "https://en.wikipedia.org/wiki/Saint_Walker",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Shazam": [
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "In the New 52 his spells include control of fire, and in the Darkseid War the Fires of H'ronmeer let him create flame.",
      "source": "https://en.wikipedia.org/wiki/Captain_Marvel_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "New 52 and Darkseid War stories",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "magical-teleport",
        "self-teleport"
      ],
      "kind": "magical-teleport",
      "feat": "He teleports to and from the Rock of Eternity with a single thought.",
      "source": "https://en.wikipedia.org/wiki/Captain_Marvel_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "To and from the Rock of Eternity",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "The Power of Zeus enhances his healing as well as his magic and strength.",
      "source": "https://en.wikipedia.org/wiki/Captain_Marvel_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Sinestro": [
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "He subjugates John Stewart's consciousness to seize control of his body.",
      "source": "https://en.wikipedia.org/wiki/Sinestro",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He fights with a yellow power ring that works like the Green Lanterns' rings, which the game counts as technology.",
      "source": "https://en.wikipedia.org/wiki/Sinestro",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Static": [
    {
      "tag": "tech",
      "tags": [
        "inventor",
        "gadgets"
      ],
      "kind": "inventor",
      "feat": "A talented inventor, he rides a flying disc and designed Red Robin's rocket wings.",
      "source": "https://en.wikipedia.org/wiki/Static_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "By drawing in a large amount of energy his body heals itself, even from otherwise lethal wounds.",
      "source": "https://en.wikipedia.org/wiki/Static_(DC_Comics)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Supergirl (Kara Zor-El)": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "When something does manage to hurt her, she can heal almost instantaneously.",
      "source": "https://en.wikipedia.org/wiki/Supergirl_(Kara_Zor-El)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Swamp Thing": [
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "His rebirth gave him an added elemental governance over fire.",
      "source": "https://dc.fandom.com/wiki/Alec_Holland_(New_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "Later stories",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "giants",
      "tags": [
        "size-change",
        "giant-sized"
      ],
      "kind": "size-change",
      "feat": "He has grown to an enormous height to battle a corrupted opponent.",
      "source": "https://dc.fandom.com/wiki/Alec_Holland_(New_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:The Atom (Ray Palmer)": [
    {
      "tag": "flight",
      "tags": [
        "glide"
      ],
      "kind": "glide",
      "feat": "He reduces his mass until he glides on air currents and can almost be said to fly.",
      "source": "https://en.wikipedia.org/wiki/Atom_(Ray_Palmer)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "He shrinks out of sight to enter and investigate places nobody else could reach.",
      "source": "https://en.wikipedia.org/wiki/Atom_(Ray_Palmer)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "digital-manifestation",
        "self-teleport"
      ],
      "kind": "digital-manifestation",
      "feat": "He dials a number and rides the telephone line to the other end in seconds.",
      "source": "https://en.wikipedia.org/wiki/Atom_(Ray_Palmer)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "Needs a phone line",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:The Spectre": [
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "He intrudes on a person's mind or soul and fills it with illusions and hallucinations.",
      "source": "https://en.wikipedia.org/wiki/Spectre_(DC_Comics_character)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "giants",
      "tags": [
        "size-change",
        "giant-sized"
      ],
      "kind": "size-change",
      "feat": "He grows his astral body to a size bigger than a solar system.",
      "source": "https://comicvine.gamespot.com/app.php/spectre/4005-2361/",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Trigon": [
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "He spews hellfire from his mouth and makes it erupt from the ground.",
      "source": "https://comicvine.gamespot.com/app.php/trigon/4005-5310/",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His regeneration is strong enough to rebuild his body from absolutely nothing.",
      "source": "https://comicvine.gamespot.com/app.php/trigon/4005-5310/",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized",
        "size-change"
      ],
      "kind": "giant-sized",
      "feat": "He changes size with his state of mind and has stood as tall as a skyscraper.",
      "source": "https://comicvine.gamespot.com/app.php/trigon/4005-5310/",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Vixen": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Through the spirits of birds and insects she can fly, glide and hover.",
      "source": "https://comicvine.gamespot.com/app.php/vixen/29-2551/",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "Her Tantu Totem was made by the spider god Anansi and gives its wearer the powers of the animal kingdom.",
      "source": "https://comicvine.gamespot.com/app.php/vixen/29-2551/",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "aquatic",
      "tags": [
        "swimmer"
      ],
      "kind": "swimmer",
      "feat": "She channels swimming animals such as the dolphin and the crocodile to move through water.",
      "source": "https://hero.fandom.com/wiki/Vixen",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-control"
      ],
      "kind": "electric-control",
      "feat": "She channels the electric eel through her totem to use its electricity.",
      "source": "https://hero.fandom.com/wiki/Vixen",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Channeling the axolotl she regrows a lost hand, and with the flatworm she rebuilds her body.",
      "source": "https://comicvine.gamespot.com/app.php/vixen/29-2551/",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Wonder Woman": [
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "Amazon training gave her limited telepathy, and she can commune with all animals.",
      "source": "https://en.wikipedia.org/wiki/Wonder_Woman",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon",
        "electric-control"
      ],
      "kind": "electric-weapon",
      "feat": "She channels the lightning of Zeus through her bracelets against enemies.",
      "source": "https://en.wikipedia.org/wiki/Wonder_Woman",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "invisibility"
      ],
      "kind": "invisibility",
      "feat": "She flies a silent, invisible plane that answers to her mental commands.",
      "source": "https://en.wikipedia.org/wiki/Wonder_Woman",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "limitation": "The Invisible Plane",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Her bond with the earth lets her heal at an accelerated rate while she touches the planet.",
      "source": "https://en.wikipedia.org/wiki/Wonder_Woman",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Zatanna": [
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "She erases memories and alters minds by magic, as revealed in Identity Crisis.",
      "source": "https://en.wikipedia.org/wiki/Zatanna",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "aquatic",
      "tags": [
        "water-control"
      ],
      "kind": "water-control",
      "feat": "Even with her powers reduced she can manipulate the natural forces of earth, air, water and wind.",
      "source": "https://en.wikipedia.org/wiki/Zatanna",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Shot in the throat, she writes a curing spell in her own blood and heals herself in Detective Comics #833.",
      "source": "https://en.wikipedia.org/wiki/Zatanna",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "dc:Zoom (Hunter Zolomon)": [
    {
      "tag": "electric",
      "tags": [
        "electric-control"
      ],
      "kind": "electric-control",
      "feat": "He projects the lightning that his time manipulation generates.",
      "source": "https://dc.fandom.com/wiki/Hunter_Zolomon_(New_Earth)",
      "continuity": "DC Comics: any comic depiction of the character, with later series and adaptations counted the same",
      "audit": "2026-12-24-verify"
    }
  ]
};
/* Hourly campaign check, Marvel, first 43 characters and 21 forms (2026-12-24): sourced grants the review found missing. */
const CHARACTER_ABILITY_RECORDS_VERIFY_MCU_1 = {
  "mcu:Abomination": [
    {
      "tag": "aquatic",
      "tags": [
        "water-breathing"
      ],
      "kind": "water-breathing",
      "feat": "His mutated body has gills, so he can breathe and keep fighting underwater.",
      "source": "https://en.wikipedia.org/wiki/Abomination_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Adam Warlock": [
    {
      "tag": "magic",
      "tags": [
        "spellcaster"
      ],
      "kind": "spellcaster",
      "feat": "He gained proficiency in magic and fights with quantum magic in his later comics.",
      "source": "https://en.wikipedia.org/wiki/Adam_Warlock",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "He forms a cocoon that regenerates his injuries and brings him back from death.",
      "source": "https://en.wikipedia.org/wiki/Adam_Warlock",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Happens inside the cocoon, not in the middle of a fight",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Agatha Harkness": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "She fights Wanda in the sky high above Westview in the WandaVision finale.",
      "source": "https://www.marvel.com/articles/tv-shows/wandavision-episode-9-recap",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "In the comics she shows powerful telepathy and wipes Wanda's memory of her children.",
      "source": "https://en.wikipedia.org/wiki/Agatha_Harkness",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "teleports-others"
      ],
      "kind": "magical-teleport",
      "feat": "In the comics she teleports herself to Captain America and carries herself, Sharon Carter and Shuri to an enemy's lair.",
      "source": "https://en.wikipedia.org/wiki/Agatha_Harkness",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Ajak": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Like the other Eternals, Ajak flies under her own cosmic power.",
      "source": "https://en.wikipedia.org/wiki/Ajak",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "In the comics Ajak has the Eternal ability to teleport herself from place to place.",
      "source": "https://en.wikipedia.org/wiki/Ajak",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:America Chavez": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "In the comics she has the power of flight alongside her strength.",
      "source": "https://en.wikipedia.org/wiki/America_Chavez",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Ant-Man": [
    {
      "tag": "flight",
      "tags": [
        "mount"
      ],
      "kind": "mount",
      "feat": "He rides flying carpenter ants, Ant-thony above all, to travel and to escape from jail.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Ant-Man",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "His cybernetic helmet gives him simple telepathic communication with insects, and he commands ants with it.",
      "source": "https://en.wikipedia.org/wiki/Ant-Man_(Scott_Lang)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Works on insects, not on people",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "In the comics he mounts an electric disruptor in his helmet as an offensive weapon.",
      "source": "https://en.wikipedia.org/wiki/Ant-Man_(Scott_Lang)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Apocalypse": [
    {
      "tag": "magic",
      "tags": [
        "spellcaster"
      ],
      "kind": "spellcaster",
      "feat": "In the Krakoa era he takes up magic and advises the Excalibur team as its sorcerer.",
      "source": "https://en.wikipedia.org/wiki/Apocalypse_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "cyborg"
      ],
      "kind": "cyborg",
      "feat": "He merged his body with Celestial technology, which augments his mutant powers.",
      "source": "https://en.wikipedia.org/wiki/Apocalypse_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Ayo": [
    {
      "tag": "tech",
      "tags": [
        "powered-armor"
      ],
      "kind": "powered-armor",
      "feat": "In the comics she and Aneka take a pair of prototype armored suits and fight as the Midnight Angels.",
      "source": "https://en.wikipedia.org/wiki/Ayo_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Beast": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "He pilots the X-Men's jet on their mission in X-Men: First Class.",
      "source": "https://en.wikipedia.org/wiki/Beast_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "An electronics expert, he repairs Cerebro and builds devices that save the X-Men.",
      "source": "https://en.wikipedia.org/wiki/Beast_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Bill Foster": [
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "He designed and built the Quantum Energy Chamber that keeps Ava Starr alive.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Bill_Foster",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Black Panther": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "He is a trained pilot who takes over a jumbo jet through his Kimoyo card and lands it safely in a river.",
      "source": "https://marvel.fandom.com/wiki/T%27Challa_(Earth-616)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "In the comics he carries a teleportation device as part of his standard gear.",
      "source": "https://marvel.fandom.com/wiki/T%27Challa_(Earth-616)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Device; its range is never stated",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "The heart-shaped herb gives him enhanced healing and very efficient recovery.",
      "source": "https://marvel.fandom.com/wiki/T%27Challa_(Earth-616)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Black Widow": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "She pilots a Quinjet to Stuttgart in The Avengers and flies one again in later films.",
      "source": "https://en.wikipedia.org/wiki/Natasha_Romanoff_(Marvel_Cinematic_Universe)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "Her Widow's Bite bracelets fire electric shocks of up to 30,000 volts.",
      "source": "https://en.wikipedia.org/wiki/Black_Widow_(Natasha_Romanova)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "Her bracelets hide a shock weapon, a swing line and tear gas pellets.",
      "source": "https://en.wikipedia.org/wiki/Black_Widow_(Natasha_Romanova)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Bruce Banner": [
    {
      "tag": "tech",
      "tags": [
        "inventor",
        "powered-armor"
      ],
      "kind": "inventor",
      "feat": "He builds advanced machines called Bannertech and fights in Stark's Hulkbuster armor in Wakanda.",
      "source": "https://en.wikipedia.org/wiki/Hulk",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Captain America": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "The super-soldier serum strengthens his body's natural self-healing, and he recovers quickly from grave wounds.",
      "source": "https://en.wikipedia.org/wiki/Captain_America",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Captain Carter": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "The Captain Carter of Earth-838 flies with a jetpack in her fight with the Scarlet Witch.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Captain_Carter/Earth-838",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "The Earth-838 Captain Carter carries a jetpack that lets her keep up with the Scarlet Witch.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Captain_Carter/Earth-838",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "A British special operations agent, she slips into Castle de Krake and a Hydra train on secret missions.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Captain_Carter",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Captain Marvel": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "She has a regenerative healing factor that lets her recover faster than normal.",
      "source": "https://en.wikipedia.org/wiki/Carol_Danvers",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Cassandra Nova": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "She takes over her brother's body and lives as Charles Xavier, hidden even from other telepaths.",
      "source": "https://en.wikipedia.org/wiki/Cassandra_Nova",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "She manipulates her own body to heal herself rapidly after an injury.",
      "source": "https://en.wikipedia.org/wiki/Cassandra_Nova",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Cyclops": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "He is an expert pilot of fixed-wing aircraft and flies the X-Men's jet, a skill he shares with his father.",
      "source": "https://en.wikipedia.org/wiki/Cyclops_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "His ruby-quartz visor has adjustable openings that control how wide and how hard his beams fire.",
      "source": "https://en.wikipedia.org/wiki/Cyclops_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Darcy Lewis": [
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "She brings down Thor with a taser when he first lands on Earth.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Darcy_Lewis",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "An expert hacker, she breaks into S.W.O.R.D.'s systems and finds the hidden files on Vision.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Darcy_Lewis",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Daredevil": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "His billy club is a multi-purpose weapon and tool disguised as a blind man's cane.",
      "source": "https://en.wikipedia.org/wiki/Daredevil_(Marvel_Comics_character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "heals-others",
      "feat": "Training with Stick and the Chaste, he learned chi techniques to heal himself and others.",
      "source": "https://comicvine.gamespot.com/daredevil/4005-24694/",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Slow meditation technique",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Deadpool": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He carries personal teleporters and a device that projects holographic disguises.",
      "source": "https://en.wikipedia.org/wiki/Deadpool",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Doc Ock": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "He takes over Peter Parker's body and lives undercover as him, passing even the Avengers' tests.",
      "source": "https://en.wikipedia.org/wiki/Superior_Spider-Man",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Doctor Doom": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "His powered armor gives him flight along with strength and weapons.",
      "source": "https://en.wikipedia.org/wiki/Doctor_Doom",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "The alien Ovoids taught him to move his mind into another person's body through eye contact.",
      "source": "https://en.wikipedia.org/wiki/Doctor_Doom",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Needs eye contact",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "His armor delivers lethal electric shocks to anyone who touches him.",
      "source": "https://en.wikipedia.org/wiki/Doctor_Doom",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "heals-others"
      ],
      "kind": "heals-others",
      "feat": "Healing is among the magical abilities he has mastered, next to energy projection and travel between dimensions.",
      "source": "https://en.wikipedia.org/wiki/Doctor_Doom",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Doctor Strange": [
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "One of his strongest attack spells projects fire from his hands.",
      "source": "https://www.cbr.com/doctor-stranges-greatest-powers-and-abilities/?view=all",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Drax": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "In his original comic form Drax flies under his own power and fires energy blasts.",
      "source": "https://en.wikipedia.org/wiki/Drax_the_Destroyer",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "His first body; he lost it when he was reborn in 2004",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "The original Drax also had telepathy, next to his flight and energy blasts.",
      "source": "https://en.wikipedia.org/wiki/Drax_the_Destroyer",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "His first body",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "He heals at an accelerated rate, on top of his great strength and toughness.",
      "source": "https://en.wikipedia.org/wiki/Drax_the_Destroyer",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Druig": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "He manipulates gravity to fly, as other Eternals do in the comics.",
      "source": "https://en.wikipedia.org/wiki/Druig",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "He shares the power to teleport that many Eternals have in the comics.",
      "source": "https://en.wikipedia.org/wiki/Druig",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Echo": [
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "In the comics she mystically sees spoken words as universal echoes that show a person's hidden truth.",
      "source": "https://en.wikipedia.org/wiki/Echo_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "In the comics she becomes host of the Phoenix Force and is empowered by its cosmic fire.",
      "source": "https://en.wikipedia.org/wiki/Echo_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Only while she hosts the Phoenix Force",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "She works undercover and hides her identity and gender completely as the first Ronin.",
      "source": "https://en.wikipedia.org/wiki/Echo_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Ego": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "He slowly rebuilds himself from a few surviving particles after he is destroyed.",
      "source": "https://en.wikipedia.org/wiki/Ego_the_Living_Planet",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Elektra": [
    {
      "tag": "psychic",
      "tags": [
        "telepathy",
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "In the comics her telepathy creates illusions in other people's minds and lets her possess their bodies.",
      "source": "https://en.wikipedia.org/wiki/Elektra_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Erik Selvig": [
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "He builds the machine that opens a portal over New York and the devices used against Malekith.",
      "source": "https://en.wikipedia.org/wiki/Erik_Selvig",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "teleports-others",
        "portals"
      ],
      "kind": "teleports-others",
      "feat": "He develops teleportation devices with Jane Foster and Darcy Lewis and uses them on Malekith's army.",
      "source": "https://en.wikipedia.org/wiki/Erik_Selvig",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Works through machines he has to set up",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Falcon": [
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "In the comics he is always linked by mind with his falcon Redwing and can reach other birds the same way.",
      "source": "https://en.wikipedia.org/wiki/Falcon_(comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Works on birds, not on people",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Galactus": [
    {
      "tag": "psychic",
      "tags": [
        "telepathy",
        "telekinesis"
      ],
      "kind": "telekinesis",
      "feat": "The Power Cosmic gives him both telepathy and telekinesis on a cosmic scale.",
      "source": "https://en.wikipedia.org/wiki/Galactus",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "He builds massive starships and the robots called Punishers to his own designs.",
      "source": "https://en.wikipedia.org/wiki/Galactus",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "teleports-others"
      ],
      "kind": "teleports-others",
      "feat": "He teleports objects across space with the Power Cosmic whenever he wishes.",
      "source": "https://en.wikipedia.org/wiki/Galactus",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "heals-others"
      ],
      "kind": "heals-others",
      "feat": "He can bring the dead back to life with the Power Cosmic, as few beings can.",
      "source": "https://en.wikipedia.org/wiki/Galactus",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Gambit": [
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "He has a hypnotic charm that quietly influences other people's minds.",
      "source": "https://en.wikipedia.org/wiki/Gambit_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "At full power he heals himself by charging his own cells, and even restores his blinded eyes.",
      "source": "https://en.wikipedia.org/wiki/Gambit_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Gamora": [
    {
      "tag": "tech",
      "tags": [
        "cyborg"
      ],
      "kind": "cyborg",
      "feat": "Thanos rebuilt her with cybernetic enhancements that raise her strength, speed and healing.",
      "source": "https://en.wikipedia.org/wiki/Gamora",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "She has a regenerative healing factor that lets her recover quickly.",
      "source": "https://en.wikipedia.org/wiki/Gamora",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Ghost": [
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "The Ghost of the comics invented guns that fire bursts of electricity.",
      "source": "https://en.wikipedia.org/wiki/Ghost_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "digital-manifestation"
      ],
      "kind": "digital-manifestation",
      "feat": "The Ghost of the comics uses a special phone together with the phasing power to reach any place in the world.",
      "source": "https://en.wikipedia.org/wiki/Ghost_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Needs the phone built by the Tinkerer",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Gilgamesh": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "He flies at great speed, a power he shares with most Eternals.",
      "source": "https://en.wikipedia.org/wiki/Gilgamesh_(comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His control over his own body regenerates damaged or destroyed tissue.",
      "source": "https://en.wikipedia.org/wiki/Gilgamesh_(comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Gorr the God Butcher": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "The Necrosword forms wings that carry him at extreme speed through the air and space.",
      "source": "https://en.wikipedia.org/wiki/Gorr_the_God_Butcher",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Needs the Necrosword",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "He wields the cursed god-killing Necrosword, which lets him command shadows and create monsters.",
      "source": "https://en.wikipedia.org/wiki/Thor:_Love_and_Thunder",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Grandmaster": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "He levitates and travels through space unaided by any ship or device.",
      "source": "https://en.wikipedia.org/wiki/Grandmaster_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He uses exotic alien devices, starships included, and a melting stick in Thor: Ragnarok.",
      "source": "https://en.wikipedia.org/wiki/Grandmaster_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "He teleports across space, time and other dimensions by cosmic power.",
      "source": "https://en.wikipedia.org/wiki/Grandmaster_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration",
        "heals-others"
      ],
      "kind": "self-regeneration",
      "feat": "He regenerates any damage to himself and can heal a person on the verge of death.",
      "source": "https://en.wikipedia.org/wiki/Grandmaster_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ]
};
/* Hourly campaign check, Marvel, 43 more characters and 20 forms (2026-12-24): sourced grants the review found missing. */
const CHARACTER_ABILITY_RECORDS_VERIFY_MCU_2 = {
  "mcu:Green Goblin": [
    {
      "tag": "fire",
      "tags": [
        "fire-weapon"
      ],
      "kind": "fire-weapon",
      "feat": "His incendiary pumpkin bombs melt through thick steel, and his glider carries a flamethrower.",
      "source": "https://en.wikipedia.org/wiki/Green_Goblin",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "His gloves channel pulsed discharges of electricity of nearly 10,000 volts.",
      "source": "https://en.wikipedia.org/wiki/Green_Goblin",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "The Goblin formula lets him regenerate damaged tissue and organs.",
      "source": "https://en.wikipedia.org/wiki/Green_Goblin",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Groot": [
    {
      "tag": "giants",
      "tags": [
        "size-change"
      ],
      "kind": "size-change",
      "feat": "He can add mass at great speed and grows to colossal size inside the Babel Spire.",
      "source": "https://en.wikipedia.org/wiki/Groot",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:H.E.R.B.I.E.": [
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "The robot's body contains electricity generators as well as lasers.",
      "source": "https://en.wikipedia.org/wiki/H.E.R.B.I.E.",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Hank Pym": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "As Yellowjacket, and later as the Wasp, he flies on artificial wings.",
      "source": "https://en.wikipedia.org/wiki/Hank_Pym",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "He invented the cybernetic helmet that links its wearer to insects by simple telepathy.",
      "source": "https://en.wikipedia.org/wiki/Ant-Man_(Scott_Lang)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Works on insects, not on people",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "As the first Ant-Man he shrinks to insect size on classified missions for S.H.I.E.L.D.",
      "source": "https://en.wikipedia.org/wiki/Hank_Pym_(Marvel_Cinematic_Universe)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "giants",
      "tags": [
        "giant-sized"
      ],
      "kind": "giant-sized",
      "feat": "As Giant-Man he uses his size-changing formula to grow to about twelve feet tall.",
      "source": "https://en.wikipedia.org/wiki/Hank_Pym",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Happy Hogan": [
    {
      "tag": "tech",
      "tags": [
        "powered-armor"
      ],
      "kind": "powered-armor",
      "feat": "In the comics he puts on the Iron Man armor himself and is hurt while fighting in it.",
      "source": "https://en.wikipedia.org/wiki/Happy_Hogan_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Borrowed armor",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Hawkeye": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "He flies the Sky-Cycle, an anti-gravity bike, to get around and to fight from.",
      "source": "https://en.wikipedia.org/wiki/Hawkeye_(Clint_Barton)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "giants",
      "tags": [
        "size-change"
      ],
      "kind": "size-change",
      "feat": "In the comics he takes Hank Pym's growth formula and fights as the giant Goliath.",
      "source": "https://en.wikipedia.org/wiki/Goliath_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Only while he used the growth formula",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Heimdall": [
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "He fights with an enchanted uru sword and can channel vast magical energies with the Odinpower.",
      "source": "https://en.wikipedia.org/wiki/Heimdall_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "fire",
      "tags": [
        "fire-weapon"
      ],
      "kind": "fire-weapon",
      "feat": "His sword can project the blue flame of countless cosmic suns.",
      "source": "https://en.wikipedia.org/wiki/Heimdall_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Hela": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "Levitation is one of her powers as long as she wears her cloak.",
      "source": "https://en.wikipedia.org/wiki/Hela_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Needs her cloak",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "She has vast mystical powers as the goddess of death and manipulates dark magic.",
      "source": "https://en.wikipedia.org/wiki/Hela_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "magical-teleport",
      "feat": "She travels nearly anywhere in the Nine Worlds in an instant.",
      "source": "https://en.wikipedia.org/wiki/Hela_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Hercules": [
    {
      "tag": "flight",
      "tags": [
        "mount"
      ],
      "kind": "mount",
      "feat": "The Griffin becomes his steed and carries him through the air over the city.",
      "source": "https://en.wikipedia.org/wiki/Hercules_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "His godly power flows from a divine Olympian source, as the son of the sky god Zeus.",
      "source": "https://en.wikipedia.org/wiki/Hercules_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Like his fellow Olympians he recovers from injuries with superhuman speed.",
      "source": "https://en.wikipedia.org/wiki/Hercules_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Howard Stark": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "Peggy Carter calls him the best civilian pilot she has ever seen, and he flies Steve Rogers behind enemy lines.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Howard_Stark",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Hulk": [
    {
      "tag": "aquatic",
      "tags": [
        "water-breathing"
      ],
      "kind": "water-breathing",
      "feat": "His body adapts by growing tissue that lets him breathe underwater.",
      "source": "https://en.wikipedia.org/wiki/Hulk",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Ikaris": [
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "He can scan the surface thoughts of any mind that is weaker than his own.",
      "source": "https://en.wikipedia.org/wiki/Ikaris",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "He can teleport himself by mental power, although he prefers not to.",
      "source": "https://en.wikipedia.org/wiki/Ikaris",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His control over his own body lets him regenerate any injured or missing tissue.",
      "source": "https://en.wikipedia.org/wiki/Ikaris",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Iron Fist": [
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "The Iron Fist is a mystical force won from the dragon Shou-Lao in the city of K'un-Lun.",
      "source": "https://en.wikipedia.org/wiki/Iron_Fist_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "He fuses his mind with another person's by telepathy when he looks into their eyes.",
      "source": "https://en.wikipedia.org/wiki/Iron_Fist_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Needs eye contact",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Iron Man": [
    {
      "tag": "aquatic",
      "tags": [
        "swimmer"
      ],
      "kind": "swimmer",
      "feat": "He built the deep-sea Hydro Armor for fighting and working under water.",
      "source": "https://en.wikipedia.org/wiki/Iron_Man%27s_armor",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Needs the Hydro Armor",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "He built the Stealth Armor to slip into a guarded fortress in East Germany.",
      "source": "https://en.wikipedia.org/wiki/Iron_Man%27s_armor",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Needs the Stealth Armor",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Ironheart": [
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "In her own streaming series her rebuilt suit of armor is powered by magic.",
      "source": "https://en.wikipedia.org/wiki/Ironheart_(miniseries)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Only the rebuilt suit of the series",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Janet van Dyne": [
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "She can speak to insects by telepathy and control them, although she rarely does.",
      "source": "https://en.wikipedia.org/wiki/Wasp_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Works on insects, not on people",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "Her stings release her body's own bio-electric energy in powerful bursts.",
      "source": "https://en.wikipedia.org/wiki/Wasp_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "giants",
      "tags": [
        "size-change"
      ],
      "kind": "size-change",
      "feat": "She also grows to giant size, gaining strength with her height.",
      "source": "https://en.wikipedia.org/wiki/Wasp_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Jessica Jones": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "In the comics she can fly, and flew quite well in her early years as a hero.",
      "source": "https://en.wikipedia.org/wiki/Jessica_Jones",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Her body heals injuries faster and more completely than a normal person's body does.",
      "source": "https://en.wikipedia.org/wiki/Jessica_Jones",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:John Walker": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "In the comics his shield takes shape by mental command through a relay, and he has worn guards that fire energy.",
      "source": "https://en.wikipedia.org/wiki/U.S._Agent",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Juggernaut": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "He heals so fast that stab wounds through his eyes close almost at once.",
      "source": "https://en.wikipedia.org/wiki/Juggernaut_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Kang the Conqueror": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "He often stands on a flying hover-pad during battle and steers it through the air.",
      "source": "https://marvel.fandom.com/wiki/Nathaniel_Richards_(Kang)_(Earth-6311)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "By flexing his muscles he sends a powerful electric shock through his armor.",
      "source": "https://marvel.fandom.com/wiki/Nathaniel_Richards_(Kang)_(Earth-6311)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "His machines teleport him away from danger and carry him through time and space at will.",
      "source": "https://en.wikipedia.org/wiki/Kang_the_Conqueror",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Works through his machines",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Kate Bishop": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "She breaks into the Secret Avengers' base to take back her bow and goes undercover as Madame Masque.",
      "source": "https://en.wikipedia.org/wiki/Kate_Bishop",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Kingo": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His Eternal body has a healing factor that rapidly regenerates damaged tissue.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Kingo",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Kingpin": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "His walking stick hides a laser strong enough to destroy a handgun, and it also sprays sleeping gas.",
      "source": "https://en.wikipedia.org/wiki/Kingpin_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Kitty Pryde": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "She is a trained pilot who can fly both piston-engine and jet aircraft.",
      "source": "https://en.wikipedia.org/wiki/Kitty_Pryde",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "She has a unique ability to wield the magical Soulsword of her friend Magik.",
      "source": "https://en.wikipedia.org/wiki/Kitty_Pryde",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Only when she carries the Soulsword",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "She walks through walls without a sound and has been trained in ninja stealth.",
      "source": "https://en.wikipedia.org/wiki/Kitty_Pryde",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Loki": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "In the comics he can use his magic to fly through the air at great speed.",
      "source": "https://en.wikipedia.org/wiki/Loki_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "He takes over Hawkeye's and Erik Selvig's minds with the scepter in The Avengers.",
      "source": "https://en.wikipedia.org/wiki/Loki_(Marvel_Cinematic_Universe)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Through the scepter",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "ice",
      "tags": [
        "ice-weapon"
      ],
      "kind": "ice-weapon",
      "feat": "He wields the Casket of Ancient Winters, the Frost Giants' weapon of endless cold.",
      "source": "https://en.wikipedia.org/wiki/Loki_(Marvel_Cinematic_Universe)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Needs the Casket",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Luke Cage": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "The experiment that changed him lets him heal three times as fast as a normal person.",
      "source": "https://en.wikipedia.org/wiki/Luke_Cage",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:M'Baku": [
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "In the comics the rite of the white gorilla mystically gives him its strength and speed.",
      "source": "https://en.wikipedia.org/wiki/M%27Baku",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Magneto": [
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "On rare occasions he has read dreams, probed minds and given commands by telepathy.",
      "source": "https://en.wikipedia.org/wiki/Magneto_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Rarely shown",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "A scientific genius, he has built weapons, space stations and other advanced machines.",
      "source": "https://en.wikipedia.org/wiki/Magneto_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "invisibility"
      ],
      "kind": "invisibility",
      "feat": "He can turn himself invisible by bending the light around his own body.",
      "source": "https://en.wikipedia.org/wiki/Magneto_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "portals",
        "self-teleport",
        "teleports-others"
      ],
      "kind": "portals",
      "feat": "He makes wormholes and safely teleports himself and others through them.",
      "source": "https://en.wikipedia.org/wiki/Magneto_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Makkari": [
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "In the comics Makkari has telepathic powers until contact with Tiamut burns them out.",
      "source": "https://en.wikipedia.org/wiki/Makkari_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Lost in the 2021 series",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Mantis": [
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "She shows the power of pyrokinesis, control over fire, in Annihilation: Conquest.",
      "source": "https://en.wikipedia.org/wiki/Mantis_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "One comic series",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "She heals her own injuries faster through sheer force of will.",
      "source": "https://en.wikipedia.org/wiki/Mantis_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Maria Hill": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "She disguises herself as a Hydra guard to free Captain America and his friends.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Maria_Hill",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Miek": [
    {
      "tag": "tech",
      "tags": [
        "powered-armor"
      ],
      "kind": "powered-armor",
      "feat": "She moves and fights in a robotic exoskeleton fitted with blades.",
      "source": "https://en.wikipedia.org/wiki/Miek",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Mister Sinister": [
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "He is a master of genetics who perfected cloning and brings back fallen agents with it.",
      "source": "https://en.wikipedia.org/wiki/Mister_Sinister",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "He changes shape to live among his targets, as a boy in an orphanage and as the elderly Dr. Essex.",
      "source": "https://en.wikipedia.org/wiki/Mister_Sinister",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ]
};
/* Hourly campaign check, Marvel, 39 characters and 15 forms (Mole Man to Sprite) (2026-12-24): sourced grants the review found missing. */
const CHARACTER_ABILITY_RECORDS_VERIFY_MCU_3 = {
  "mcu:Mole Man": [
    {
      "tag": "fire",
      "tags": [
        "fire-weapon"
      ],
      "kind": "fire-weapon",
      "feat": "One of the weapons built into his fighting staves is a flamethrower.",
      "source": "https://en.wikipedia.org/wiki/Mole_Man",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "His fighting staves also carry a built-in electrical blaster for shocking his enemies.",
      "source": "https://en.wikipedia.org/wiki/Mole_Man",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He is a genius whose machines and Deviant weapons are centuries beyond normal science.",
      "source": "https://en.wikipedia.org/wiki/Mole_Man",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Monica Rambeau": [
    {
      "tag": "aquatic",
      "tags": [
        "swimmer"
      ],
      "kind": "swimmer",
      "feat": "A former harbor patrol lieutenant and ship captain, she is a trained swimmer.",
      "source": "https://en.wikipedia.org/wiki/Monica_Rambeau",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-control"
      ],
      "kind": "electric-control",
      "feat": "She can turn herself into electricity and strike as a massive bolt of lightning.",
      "source": "https://en.wikipedia.org/wiki/Monica_Rambeau",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "invisibility"
      ],
      "kind": "invisibility",
      "feat": "Many of her energy forms are invisible, and she can slip past people unseen.",
      "source": "https://en.wikipedia.org/wiki/Monica_Rambeau",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Moon Knight": [
    {
      "tag": "flight",
      "tags": [
        "glide",
        "pilot"
      ],
      "kind": "glide",
      "feat": "He glides on rising air with his cape and pilots a helicopter called the Mooncopter.",
      "source": "https://en.wikipedia.org/wiki/Moon_Knight",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "He is the avatar of the Egyptian moon god Khonshu, who grants him his powers.",
      "source": "https://en.wikipedia.org/wiki/Moon_Knight",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He uses high-tech gear such as a truncheon that fires a grappling hook and extends to a staff.",
      "source": "https://en.wikipedia.org/wiki/Moon_Knight",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "He gathers information on the street undercover as the cab driver Jake Lockley.",
      "source": "https://en.wikipedia.org/wiki/Moon_Knight",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Mordo": [
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "He is especially skilled at hypnosis and mesmerism and takes over a servant's mind that way.",
      "source": "https://en.wikipedia.org/wiki/Baron_Mordo",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "invisibility",
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "His astral form is invisible to most beings, and he has gone undercover as Sir Clive Bentley.",
      "source": "https://en.wikipedia.org/wiki/Baron_Mordo",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Ms. Marvel": [
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "On screen a magical bangle from her great-grandmother unlocks her hard-light powers.",
      "source": "https://en.wikipedia.org/wiki/Ms._Marvel_(Kamala_Khan)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Through the bangle",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "She changes her looks to pass as other people and joins a program run by Orchis undercover.",
      "source": "https://en.wikipedia.org/wiki/Ms._Marvel_(Kamala_Khan)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "In the comics she has a healing factor strong enough to close bullet wounds.",
      "source": "https://en.wikipedia.org/wiki/Ms._Marvel_(Kamala_Khan)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Mysterio": [
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "After his return from death he draws real magical power from Cyttorak for a time.",
      "source": "https://en.wikipedia.org/wiki/Mysterio",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Only in later comics",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "Electric coils hidden inside his cape shock anyone who touches it in a fight.",
      "source": "https://en.wikipedia.org/wiki/Mysterio",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "He hides his movements in a cloak of mist and lives under false identities such as Dr. Rinehart.",
      "source": "https://en.wikipedia.org/wiki/Mysterio",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "In the Sinister War comic he teleports away and takes Mary Jane with him.",
      "source": "https://en.wikipedia.org/wiki/Mysterio",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Shown once",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Mystique": [
    {
      "tag": "flight",
      "tags": [
        "glide"
      ],
      "kind": "glide",
      "feat": "She can grow wings, or flatten her body so thin that she glides on the wind.",
      "source": "https://en.wikipedia.org/wiki/Mystique_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "Posing as the mutant Surge, she uses a device that gives her an electrical charge.",
      "source": "https://en.wikipedia.org/wiki/Mystique_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Only with the device",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "She uses gadgets and a stealth ship that can cloak itself, and she knows the latest weaponry.",
      "source": "https://en.wikipedia.org/wiki/Mystique_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Nakia": [
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "In the comics a magical ritual at the Altar of Resurrection gives her superhuman strength and speed.",
      "source": "https://en.wikipedia.org/wiki/Nakia_(comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Comics only",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Namor": [
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "He wields the mystical Trident of Neptune, a relic of his kingdom.",
      "source": "https://en.wikipedia.org/wiki/Namor",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Needs the Trident",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "He has a telepathic rapport with every form of life in the sea.",
      "source": "https://en.wikipedia.org/wiki/Namor",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Works on sea life, not on people",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-control"
      ],
      "kind": "electric-control",
      "feat": "Like an electric eel he can charge the air around him with electricity.",
      "source": "https://en.wikipedia.org/wiki/Namor",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Nebula": [
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "In the comics she teleports with the Infinity Union and with a magical axe.",
      "source": "https://en.wikipedia.org/wiki/Nebula_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Needs the relics",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Her implants repair broken bones and wounds that would otherwise kill her.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Nebula",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Ned Leeds": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "In the comics he rides a flying glider during his time as the Hobgoblin.",
      "source": "https://en.wikipedia.org/wiki/Ned_Leeds",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Comics only, as the Hobgoblin",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "He uses a Sling Ring on screen, and in the comics he studies chaos magic with Baron Mordo.",
      "source": "https://en.wikipedia.org/wiki/Ned_Leeds",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "As the Hobgoblin in the comics he wears gloves that give electric shocks.",
      "source": "https://en.wikipedia.org/wiki/Ned_Leeds",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Comics only, as the Hobgoblin",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He builds the Spidey Tracker and helps Peter with computers during missions.",
      "source": "https://en.wikipedia.org/wiki/Ned_Leeds",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "In the comics the Goblin formula gives him a low-level rapid healing factor.",
      "source": "https://en.wikipedia.org/wiki/Ned_Leeds",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Comics only, as the Hobgoblin",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Nick Fury": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "He is trained to operate aircraft as well as ships and land vehicles.",
      "source": "https://en.wikipedia.org/wiki/Nick_Fury",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He uses S.H.I.E.L.D. equipment such as lifelike robot doubles of himself.",
      "source": "https://en.wikipedia.org/wiki/Nick_Fury",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Nightcrawler": [
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "He carries the Hopesword, a mystical blade that has become a part of him.",
      "source": "https://en.wikipedia.org/wiki/Nightcrawler_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He wears an image inducer, a holographic device that lets him pass as a normal human.",
      "source": "https://en.wikipedia.org/wiki/Nightcrawler_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Odin": [
    {
      "tag": "flight",
      "tags": [
        "mount"
      ],
      "kind": "mount",
      "feat": "He rides the eight-legged horse Sleipnir and sails the flying ship Skipbladnir.",
      "source": "https://en.wikipedia.org/wiki/Odin_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy",
        "mind-control"
      ],
      "kind": "telepathy",
      "feat": "He speaks to other Asgardians by telepathy and has hypnotized humans.",
      "source": "https://en.wikipedia.org/wiki/Odin_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "He regenerates his body and power during the deep Odinsleep.",
      "source": "https://en.wikipedia.org/wiki/Odin_(Marvel_Comics)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Needs the Odinsleep",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Okoye": [
    {
      "tag": "flight",
      "tags": [
        "pilot",
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "She is an expert pilot, and the Midnight Angel armor lets her fly by its own thrusters.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Okoye",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "She strikes the ground with her spear and electrocutes an enemy in the casino fight.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Okoye",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "powered-armor"
      ],
      "kind": "powered-armor",
      "feat": "She wears the high-tech Midnight Angel armor that Shuri built.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Okoye",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Peggy Carter": [
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "She carries spy gadgets such as a camera pen and a lipstick with a sleeping drug.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Peggy_Carter",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Pepper Potts": [
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Extremis healed her after a two-hundred-foot fall, and her comics implant speeds healing too.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Pepper_Potts",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Phastos": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "In the comics he uses cosmic energy to fly, as other Eternals do.",
      "source": "https://en.wikipedia.org/wiki/Phastos",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "In the comics his control of cosmic energy also lets him teleport himself.",
      "source": "https://en.wikipedia.org/wiki/Phastos",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His Eternal body regenerates damaged tissue far faster than a human body.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Phastos",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Phil Coulson": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "He flies his car Lola, a red 1962 Corvette with hover engines.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Phil_Coulson",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He uses a gun made from the Destroyer and an artificial hand that projects an energy shield.",
      "source": "https://en.wikipedia.org/wiki/Phil_Coulson",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "He poses as a United Nations agent to enter a guarded site in Russia.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Phil_Coulson",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Professor X": [
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "He invented Cerebro, the machine that finds mutants all over the world.",
      "source": "https://en.wikipedia.org/wiki/Professor_X",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "invisibility"
      ],
      "kind": "invisibility",
      "feat": "He bends other people's perception so that he seems to be invisible.",
      "source": "https://en.wikipedia.org/wiki/Professor_X",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Red Guardian": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "In the comics he is an expert pilot chosen to test the MiG-15 fighter jet.",
      "source": "https://en.wikipedia.org/wiki/Red_Guardian",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He throws a disc from his belt that magnetic force brings back to his hand.",
      "source": "https://en.wikipedia.org/wiki/Red_Guardian",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "He lives undercover in Ohio for three years as the father of a false family.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Red_Guardian",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His super-soldier body has a healing factor that mends bruises at an astounding rate.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Red_Guardian",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Red Skull": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "He is an accomplished pilot who flies the Triebfluegel and the giant bomber Valkyrie.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Red_Skull",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "In the comics his clone gains powerful telepathy from the brain of Charles Xavier.",
      "source": "https://en.wikipedia.org/wiki/Red_Skull",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Only in one period of the comics",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He arms himself and his soldiers with weapons powered by the Tesseract.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Red_Skull",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "He works his way into the American government disguised as the politician Dell Rusk.",
      "source": "https://en.wikipedia.org/wiki/Red_Skull",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His enhanced metabolism makes his body recover and heal faster than normal.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Red_Skull",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Rocket": [
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "He sticks electric disks on the Ravagers' heads and electrocutes the whole group.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Rocket_Raccoon",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Rogue": [
    {
      "tag": "fire",
      "tags": [
        "fire-control"
      ],
      "kind": "fire-control",
      "feat": "She absorbs the powers of Sunfire for good when he is dying, and burns with them for years.",
      "source": "https://marvel.fandom.com/wiki/Rogue_(Anna_Marie)_(Earth-616)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Absorbed from Sunfire",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "She is saved from a deadly wound when Wolverine lets her absorb his healing power.",
      "source": "https://uncannyxmen.net/comics/issue/uncanny-x-men-1st-series-173",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Absorbed from Wolverine",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Ronan the Accuser": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "His Universal Weapon carries him through the air and even through hyperspace.",
      "source": "https://en.wikipedia.org/wiki/Ronan_the_Accuser",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "ice",
      "tags": [
        "ice-weapon"
      ],
      "kind": "ice-weapon",
      "feat": "His gauntlets create cold strong enough to freeze living beings into suspended animation.",
      "source": "https://en.wikipedia.org/wiki/Ronan_the_Accuser",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "He fights with the most advanced technology of the Kree, built into his armor and hammer.",
      "source": "https://en.wikipedia.org/wiki/Ronan_the_Accuser",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "invisibility"
      ],
      "kind": "invisibility",
      "feat": "His armor can surround him with a field that makes him completely invisible.",
      "source": "https://en.wikipedia.org/wiki/Ronan_the_Accuser",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "His Universal Weapon can teleport him across the vast distances between the stars.",
      "source": "https://en.wikipedia.org/wiki/Ronan_the_Accuser",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Sabretooth": [
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "A former covert agent, he stalks so quietly that his prey rarely reacts before he leaps.",
      "source": "https://en.wikipedia.org/wiki/Sabretooth_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Scarlet Witch": [
    {
      "tag": "healing",
      "tags": [
        "heals-others"
      ],
      "kind": "heals-others",
      "feat": "In the comics she brings Wonder Man and her brother Quicksilver back from death.",
      "source": "https://en.wikipedia.org/wiki/Scarlet_Witch",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Sentry": [
    {
      "tag": "psychic",
      "tags": [
        "mind-control"
      ],
      "kind": "mind-control",
      "feat": "He erases all memory of himself from the mind of nearly everyone on Earth.",
      "source": "https://en.wikipedia.org/wiki/Sentry_(Robert_Reynolds)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport"
      ],
      "kind": "self-teleport",
      "feat": "He is able to teleport himself from place to place in a blinding flash of light.",
      "source": "https://en.wikipedia.org/wiki/Sentry_(Robert_Reynolds)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "He dies and regenerates again and again, even inside the sun.",
      "source": "https://en.wikipedia.org/wiki/Sentry_(Robert_Reynolds)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Sersi": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "In the comics she lifts herself with her mind and flies at high speed.",
      "source": "https://marvel.fandom.com/wiki/Sersi_(Earth-616)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy",
        "telekinesis"
      ],
      "kind": "telepathy",
      "feat": "In the comics she reads minds and projects her thoughts into others.",
      "source": "https://marvel.fandom.com/wiki/Sersi_(Earth-616)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "teleports-others"
      ],
      "kind": "self-teleport",
      "feat": "In the comics she teleports herself and others over long distances, although she dislikes it.",
      "source": "https://marvel.fandom.com/wiki/Sersi_(Earth-616)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "Her Eternal metabolism gives her a healing factor that rapidly regenerates tissue.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Sersi",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Shang-Chi": [
    {
      "tag": "flight",
      "tags": [
        "powered-flight"
      ],
      "kind": "powered-flight",
      "feat": "The Ten Rings that he wears on his arms allow him to levitate and to fly.",
      "source": "https://en.wikipedia.org/wiki/Shang-Chi",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Needs the Ten Rings",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "He masters the Ten Rings, mystical weapons that are thousands of years old.",
      "source": "https://en.wikipedia.org/wiki/Shang-Chi",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy"
      ],
      "kind": "telepathy",
      "feat": "He controls the rings by thought and speaks with the spirits of his relatives through a psychic bond.",
      "source": "https://en.wikipedia.org/wiki/Shang-Chi",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Family bond and the rings only",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "tech",
      "tags": [
        "gadgets"
      ],
      "kind": "gadgets",
      "feat": "Tony Stark builds him repulsor-powered nunchaku and gauntlets that focus his chi.",
      "source": "https://en.wikipedia.org/wiki/Shang-Chi",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "giants",
      "tags": [
        "size-change"
      ],
      "kind": "size-change",
      "feat": "Once in the comics he grows to the size of a giant with Pym Particles.",
      "source": "https://en.wikipedia.org/wiki/Shang-Chi",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Only with Pym Particles",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:She-Hulk": [
    {
      "tag": "flight",
      "tags": [
        "pilot"
      ],
      "kind": "pilot",
      "feat": "She is a skilled pilot and drives a car that was rebuilt to fly.",
      "source": "https://en.wikipedia.org/wiki/She-Hulk",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Shuri": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "In the comics she turns herself into a great dark bird or a whole flock of birds.",
      "source": "https://en.wikipedia.org/wiki/Shuri_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Comics, in bird form",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "magic",
      "tags": [
        "innate-magic"
      ],
      "kind": "innate-magic",
      "feat": "Her journey to the spirit world of the Djalia gives her supernatural abilities in the comics.",
      "source": "https://en.wikipedia.org/wiki/Shuri_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Comics",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Sif": [
    {
      "tag": "magic",
      "tags": [
        "magic-item"
      ],
      "kind": "magic-item",
      "feat": "She wields an enchanted sword that cuts open gateways to other worlds.",
      "source": "https://en.wikipedia.org/wiki/Sif_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "teleport",
      "tags": [
        "self-teleport",
        "teleports-others"
      ],
      "kind": "self-teleport",
      "feat": "She can teleport herself and others between Earth and Asgard.",
      "source": "https://en.wikipedia.org/wiki/Sif_(character)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Smart Hulk": [
    {
      "tag": "tech",
      "tags": [
        "inventor"
      ],
      "kind": "inventor",
      "feat": "He invents a device that heals his arm and holds back the Hulk's form.",
      "source": "https://en.wikipedia.org/wiki/Hulk_(Marvel_Cinematic_Universe)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Spider-Man": [
    {
      "tag": "flight",
      "tags": [
        "glide"
      ],
      "kind": "glide",
      "feat": "He glides over the water on the web wings that are built into his suit.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Spider-Man",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "limitation": "Glides, does not fly",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "electric",
      "tags": [
        "electric-weapon"
      ],
      "kind": "electric-weapon",
      "feat": "His web-shooters can fire electrified webs that shock a target.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Spider-Man",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "stealth",
      "tags": [
        "infiltration"
      ],
      "kind": "infiltration",
      "feat": "He sneaks aboard the Staten Island ferry unseen to spy on a weapons deal.",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Spider-Man",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "healing",
      "tags": [
        "self-regeneration"
      ],
      "kind": "self-regeneration",
      "feat": "His fast metabolism heals injuries faster and more completely than a normal body.",
      "source": "https://hero.fandom.com/wiki/Spider-Man_(Marvel_Cinematic_Universe)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ],
  "mcu:Sprite": [
    {
      "tag": "flight",
      "tags": [
        "natural-flight"
      ],
      "kind": "natural-flight",
      "feat": "In the comics Sprite can levitate through the air and lift others too.",
      "source": "https://en.wikipedia.org/wiki/Sprite_(Eternal)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    },
    {
      "tag": "psychic",
      "tags": [
        "telepathy",
        "mind-control",
        "telekinesis"
      ],
      "kind": "telepathy",
      "feat": "In the comics Sprite has vast telepathy and makes the Eternals forget who they are.",
      "source": "https://en.wikipedia.org/wiki/Sprite_(Eternal)",
      "continuity": "Marvel: the Marvel Cinematic Universe, other Marvel films and series, and any comic depiction of the character, counted the same",
      "audit": "2026-12-24-verify"
    }
  ]
};
const CHARACTER_ABILITIES = (() => {
  const merged = {};
  for (const block of [CHARACTER_ABILITY_RECORDS_CURATED, CHARACTER_ABILITY_RECORDS_AUDIT, CHARACTER_ABILITY_RECORDS_NEW_POOLS, CHARACTER_ABILITY_RECORDS_DISNEY, CHARACTER_ABILITY_RECORDS_ROUND3, CHARACTER_ABILITY_RECORDS_TELEPORT_SCAN, CHARACTER_ABILITY_RECORDS_FORCE_GODS, CHARACTER_ABILITY_RECORDS_CELESTIALS, CHARACTER_ABILITY_RECORDS_STREET_FIGHTER, CHARACTER_ABILITY_RECORDS_MORTAL_KOMBAT, CHARACTER_ABILITY_RECORDS_CAMPAIGN_DISPOSITIONS, CHARACTER_ABILITY_RECORDS_XMEN, CHARACTER_ABILITY_RECORDS_KNULL, CHARACTER_ABILITY_RECORDS_GHOST_RIDER, CHARACTER_ABILITY_RECORDS_DECEMBER_ROSTER, CHARACTER_ABILITY_RECORDS_ANIME, CHARACTER_ABILITY_RECORDS_MARVEL45, CHARACTER_ABILITY_RECORDS_TOONS45, CHARACTER_ABILITY_RECORDS_MIXED45, CHARACTER_ABILITY_RECORDS_BLACKORDER, CHARACTER_ABILITY_RECORDS_SPAWN, CHARACTER_ABILITY_RECORDS_CATCHUP_GAMES1, CHARACTER_ABILITY_RECORDS_ACTIONMOVIES, CHARACTER_ABILITY_RECORDS_INVINCIBLE, CHARACTER_ABILITY_RECORDS_ANIME_2A, CHARACTER_ABILITY_RECORDS_CATCHUP_STARWARS, CHARACTER_ABILITY_RECORDS_EDITING_HUB, CHARACTER_ABILITY_RECORDS_VERIFY_DC_1, CHARACTER_ABILITY_RECORDS_VERIFY_DC_2, CHARACTER_ABILITY_RECORDS_VERIFY_MCU_1, CHARACTER_ABILITY_RECORDS_VERIFY_MCU_2, CHARACTER_ABILITY_RECORDS_VERIFY_MCU_3]) {
    for (const [id, facts] of Object.entries(block)) {
      const list = merged[id] || (merged[id] = []);
      // The first record for a tag is authoritative; audit records only add missing tags.
      for (const f of facts) if (!list.some(x => x.tag === f.tag)) list.push(Object.freeze(f));
    }
  }
  for (const id of Object.keys(merged)) Object.freeze(merged[id]);
  return Object.freeze(merged);
})();
/* Powers the live engine currently grants that the audit disputes. Data only: the engine in
   data/campaign-eligibility.js must opt in to honor verdict 'incorrect' (see docs/character-ability-audit.md).
   verdict 'incorrect' = audit found no canonical support; excluded from CHARACTER_ABILITY_TAGS.
   verdict 'ruling'    = defensible but depends on a design decision; kept in the index. */
const CHARACTER_ABILITY_DISPUTES = Object.freeze([
    {id:"lotr:Éowyn", tag:"magic", verdict:"incorrect", reason:"Granted only by the description keyword match on 'Witch-king' in 'Shieldmaiden who confronts the Witch-king'. Éowyn is a mortal warrior of Rohan; she slays the Witch-king with a blade and Merry's barrow-blade, and casts no spells.", source:"https://tolkiengateway.net/wiki/%C3%89owyn"},
    {id:"mcu:The Thing", tag:"giants", verdict:"incorrect", reason:"Granted by the CAMPAIGN_TAGS name list. In Fantastic Four: First Steps Ben Grimm is a bulky rock man of roughly human height; no source describes him as giant or able to grow.", source:"https://www.marvel.com/movies/the-fantastic-four-first-steps"},
  {id:"toons:Garfield", tag:"stealth", verdict:"incorrect", reason:"Granted only by the research-guide phrase \"cat stealth when motivated\", a stereotype rather than a documented feat. Garfield is characterized as lazy and sarcastic, not stealthy.", source:"https://en.wikipedia.org/wiki/Garfield_(character)"},
  {id:"toons:Popeye", tag:"healing", verdict:"incorrect", reason:"Granted by the guide phrase \"cartoon regeneration\". Spinach is consistently a source of strength, not healing or regeneration; no healing feat was found.", source:"https://popeye.fandom.com/wiki/Popeye"},
  {id:"pokemon:Mr. Mime", tag:"stealth", verdict:"incorrect", reason:"Granted because the roster blurb \"Invisible-wall performer\" matched the invisibility pattern. Mr. Mime creates invisible walls; no Pokédex entry says it hides or becomes invisible.", source:"https://pokemondb.net/pokedex/mr-mime"},
  {id:"mcu:Vision", tag:"psychic", verdict:"incorrect", reason:"Owner ruling 2026-11-09: Vision does not qualify for Mind Games despite the Mind Stone. Granted by name list. Mind Stone Vision shows no telepathy or telekinesis in the MCU; the only mind-power scene is the Hex Vision (no Mind Stone) freeing Norm in WandaVision episode 5.", source:"https://comicbook.com/tv-shows/news/wandavision-vison-mind-stone-powers-explained-spoilers"},
  {id:"starwars:IG-88", tag:"stealth", verdict:"incorrect", reason:"Granted because the roster blurb \"Assassin droid\" matched the assassin pattern. The StarWars.com databank describes a chrome war droid turned bounty hunter; no stealth feat was found.", source:"https://www.starwars.com/databank/ig-88"},
  {id:"mcu:Hawkeye", tag:"stealth", verdict:"incorrect", reason:"Granted by name list. Owner ruling 2026-11-09: Ghost Protocol needs a documented stealth or invisibility feat; a role or job title is not enough. MCU sources show sniper perches and marksmanship, no unseen infiltration.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Clint_Barton"},
  {id:"mcu:Gamora", tag:"stealth", verdict:"incorrect", reason:"Granted by research-guide text. Owner ruling 2026-11-09: Ghost Protocol needs a documented stealth or invisibility feat; a role or job title is not enough. Her Orb \"surprise\" theft becomes an open fight; Thanos training her in stealth is backstory, not a feat.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Gamora"},
  {id:"mcu:Valentina Allegra de Fontaine", tag:"stealth", verdict:"incorrect", reason:"Granted by research-guide text. Owner ruling 2026-11-09: Ghost Protocol needs a documented stealth or invisibility feat; a role or job title is not enough. On screen she operates openly; the infiltration feats are comics-only.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Valentina_Allegra_de_Fontaine"},
  {id:"mcu:Bullseye", tag:"stealth", verdict:"incorrect", reason:"Granted because \"Assassin\" is in his roster blurb. Owner ruling 2026-11-09: Ghost Protocol needs a documented stealth or invisibility feat; a role or job title is not enough. Sources show open attacks and marksmanship only.", source:"https://www.marvel.com/articles/tv-shows/meet-agent-poindexter-from-marvel-s-daredevil"},
  {id:"toons:Master Splinter", tag:"stealth", verdict:"incorrect", reason:"Granted because \"Ninja\" is in his roster blurb. Owner ruling 2026-11-09: Ghost Protocol needs a documented stealth or invisibility feat; a role or job title is not enough. Only general \"lives in the shadows\" descriptions were found; restore with a specific scene.", source:"https://tmnt2012series.fandom.com/wiki/Master_Splinter"},
  {id:"games:Scorpion", tag:"stealth", verdict:"incorrect", reason:"Granted because \"ninja\" is in his roster blurb. Owner ruling 2026-11-09: Ghost Protocol needs a documented stealth or invisibility feat; a role or job title is not enough. His documented powers are hellfire and teleportation (both now evidenced separately).", source:"https://en.wikipedia.org/wiki/Scorpion_(Mortal_Kombat)"},
  {id:"games:Widowmaker", tag:"stealth", verdict:"incorrect", reason:"Granted because \"assassin\" is in her roster blurb. Owner ruling 2026-11-09: Ghost Protocol needs a documented stealth or invisibility feat; a role or job title is not enough. Her kit has no cloak or stealth ability; in lore Sombra handles infiltration.", source:"https://overwatch.fandom.com/wiki/Widowmaker"},
  {id:"games:Donkey Kong", tag:"giants", verdict:"incorrect", reason:"Granted by name list. Owner ruling 2026-11-09: Giant Problems counts about 8 ft or taller. Only his weight (800 lb, Donkey Kong 64) is documented, never his height; restore if a height of 8 ft or more is found.", source:"https://www.mariowiki.com/Donkey_Kong"},
  {id:"pokemon:Snorlax", tag:"giants", verdict:"incorrect", reason:"Granted by the CAMPAIGN_TAGS name list. Owner ruling 2026-11-09: Giant Problems is about 8 ft or taller with a documented size. Snorlax's Pokédex height is 2.1 m (6 ft 11 in).", source:"https://pokemondb.net/pokedex/snorlax", audit:"2026-11-r2"},
  {id:"dc:Firestorm", tag:"tech", verdict:"incorrect", reason:"Seed-list grant. Firestorm's powers are nuclear transmutation from a fused human pair, not technology or armor.", source:"https://en.wikipedia.org/wiki/Firestorm_(character)", audit:"2026-11-r2"},
  {id:"dc:Captain Atom", tag:"tech", verdict:"ruling", reason:"Owner clarification: Tech Titans accepts extraordinary armor and engineered protective equipment. The Project Atom Dilustel covering is a bonded protective containment shell, not merely the alien biology of an unmodified character. Qualifies as powered armor.", source:"https://www.dc.com/blog/2025/01/03/a-periodic-post-the-elements-of-the-dc-universe", audit:"2026-11-owner-ruling"},
  {id:"dc:Amanda Waller", tag:"tech", verdict:"incorrect", reason:"Seed-list grant. Waller is a government operator with no technology or armor of her own; running Task Force X is a role.", source:"https://en.wikipedia.org/wiki/Amanda_Waller", audit:"2026-11-r2"},
  {id:"dc:Harley Quinn", tag:"stealth", verdict:"incorrect", reason:"Seed-list grant. Owner ruling 2026-11-09: Ghost Protocol needs a documented stealth feat. Harley's documented skills are gymnastics and open mallet combat.", source:"https://en.wikipedia.org/wiki/Harley_Quinn", audit:"2026-11-r2"},
  {id:"dc:Deadshot", tag:"stealth", verdict:"incorrect", reason:"Seed-list grant from the 'assassin' role. Owner ruling 2026-11-09: a role is not a stealth feat; Deadshot's documented skill is marksmanship.", source:"https://en.wikipedia.org/wiki/Deadshot", audit:"2026-11-r2"},
  {id:"dc:Ra's al Ghul", tag:"stealth", verdict:"incorrect", reason:"Seed-list grant from 'League of Assassins'. Owner ruling 2026-11-09: leading assassins is a role; no personal stealth feat was found.", source:"https://en.wikipedia.org/wiki/Ra%27s_al_Ghul", audit:"2026-11-r2"},
  {id:"dc:Ocean Master", tag:"magic", verdict:"incorrect", reason:"Granted by the old roster description 'Atlantean sorcerer'. Orm's sorcery came from a demonic pact in some 1990s stories only; modern continuity has none.", source:"https://en.wikipedia.org/wiki/Ocean_Master", audit:"2026-11-r2"},
  {id:"dc:Doctor Manhattan", tag:"magic", verdict:"incorrect", reason:"Seed-list grant. Doctor Manhattan's powers are quantum and physical (Watchmen); nothing in the source is magic or sorcery.", source:"https://en.wikipedia.org/wiki/Doctor_Manhattan", audit:"2026-11-r2"},
  {id:"lotr:Galadriel", tag:"healing", verdict:"incorrect", reason:"Seed-list grant. Tolkien gives Galadriel no healing feat; her powers are Nenya, foresight and mind-speech.", source:"https://lotr.fandom.com/wiki/Galadriel", audit:"2026-11-r2"},
  {id:"lotr:Tulkas", tag:"magic", verdict:"ruling", reason:"Owner ruling (GMAN, editing hub ruling challenge set-mxvh9t3w, 2026-12-20) overturns the 2026-11-r2 'incorrect' verdict: Tulkas is a Vala, a divine spirit who takes a bodily form at will, which the owner counts as innate magic. The earlier audit read his raw strength as non-magical.", source:"https://tolkiengateway.net/wiki/Tulkas", audit:"2026-12-20-hub"},
  {id:"lotr:Nessa", tag:"magic", verdict:"incorrect", reason:"Seed-list grant. Nessa is known only for speed and dance.", source:"https://lotr.fandom.com/wiki/Nessa", audit:"2026-11-r2"},
  {id:"lotr:Tilion", tag:"magic", verdict:"incorrect", reason:"Seed-list grant. Tilion is a hunter who steers the Moon; no sorcery is described.", source:"https://lotr.fandom.com/wiki/Tilion", audit:"2026-11-r2"},
  {id:"lotr:Arien", tag:"magic", verdict:"incorrect", reason:"Seed-list grant. Arien is a spirit of fire who guides the Sun; she qualifies for fire and Skyborne, but no sorcery is described.", source:"https://en.wikipedia.org/wiki/Maiar", audit:"2026-11-r2"},
  {id:"harrypotter:Norbert (Norberta)", tag:"flight", verdict:"incorrect", reason:"Seed-list grant. The baseline Norbert is a hatchling shipped to Romania in a crate (PS ch. 14); it is never shown flying.", source:"https://harrypotter.fandom.com/wiki/Norberta", audit:"2026-11-r2"},
  {id:"harrypotter:Norbert (Norberta)", tag:"giants", verdict:"incorrect", reason:"Seed-list grant. The baseline Norbert is a hatchling that fits in a crate (PS ch. 14), not an 8 ft creature.", source:"https://harrypotter.fandom.com/wiki/Norberta", audit:"2026-11-r2"},
]);
/* Plausible powers that are NOT granted yet: evidence is missing, version-dependent, or the
   challenge meaning needs a design ruling. Never treat this list as eligibility. */
const CHARACTER_ABILITY_RESEARCH_QUEUE = Object.freeze([
    {id:"mcu:Smart Hulk", tag:"healing", note:"Counter-evidence: Smart Hulk's arm, injured by the Snap in Endgame, never healed by itself. In She-Hulk ep 1 he needed an inhibitor and then Jen's synthesized blood to 'completely heal his arm'. No positive regeneration scene found for the Smart Hulk form.", source:"https://www.marvel.com/articles/tv-shows/she-hulk-episode-1-recap"},
  {id:"mcu:Gorr the God Butcher", tag:"healing", note:"Wiki says the Necrosword grants a regenerative healing factor, but I found no specific on-screen healing scene.", source:"https://marvelcinematicuniverse.fandom.com/wiki/Gorr"},
  {id:"toons:Edna Mode", tag:"tech", note:"She makes the tech for others; no source shows her personally relying on gadgets or armor. Designer is a job title, so this is the owner's call. Leaning no.", source:"https://en.wikipedia.org/wiki/Edna_Mode"},
  {id:"muppets:Bernice", tag:"flight", note:"The source never shows her flying (its only flying reference is a different bird). Not confirmed.", source:"https://muppet.fandom.com/wiki/Bernice"},
  {id:"muppets:Slimey the Worm", tag:"flight", note:"He is a crew member and astronaut, but no source shows him piloting. Under the brief, riding a spacecraft is not flight unless he pilots it.", source:"https://www.deseret.com/1997/12/24/19353239/sesame-street-worm-to-embark-on-space-odyssey"},
  {id:"muppets:Uncle Deadly", tag:"stealth", note:"He lurks as a phantom, but no source shows invisibility or notable stealth. Lean no.", source:"https://toughpigs.com/the-resurrection-of-uncle-deadly/"},
  {id:"muppets:Uncle Deadly", tag:"magic", note:"The source describes no supernatural powers (no vanishing, no spells). Lean no.", source:"https://toughpigs.com/the-resurrection-of-uncle-deadly/"},
  {id:"muppets:Gonzo", tag:"flight", note:"Both are involuntary or passenger gags, not flight or piloting. Lean no.", source:"https://tvtropes.org/pmwiki/pmwiki.php/Film/TheMuppetMovie"},
  {id:"muppets:The Count", tag:"magic", note:"Vampire traits, but no spellcasting or bat-transformation sourced. Lean no for magic (see the psychic proposal below).", source:"https://muppet.fandom.com/wiki/Count_von_Count"},
  {id:"pokemon:Zubat", tag:"stealth", note:"Cave-dwelling/nocturnal is not stealth; no positive evidence found.", source:"https://pokemondb.net/pokedex/zubat"},
  {id:"pokemon:Gengar", tag:"magic", note:"Curse-casting may count as supernatural sorcery; designer ruling (parallel to Ninetales curse).", source:"https://pokemondb.net/pokedex/gengar"},
  {id:"pokemon:Slowpoke", tag:"healing", note:"Passive tail regrowth; designer to decide if this is enough for self-regeneration.", source:"https://pokemondb.net/pokedex/slowpoke"},
  {id:"games:Captain Falcon", tag:"fire", note:"Flames are a Smash attack effect, not a fire-control power; F-Zero canon shows no fire powers. Owner decision needed.", source:"https://www.ssbwiki.com/Captain_Falcon_(SSBU)"},
  {id:"games:Dr. Wily", tag:"flight", note:"The page calls it a teleporting escape pod but does not say it flies or hovers.", source:"https://megaman.fandom.com/wiki/Wily_Capsule"},
  {id:"games:Heihachi Mishima", tag:"electric", note:"Tekken 'electric' moves are named techniques with spark effects; no confirmed lightning-control feat found.", source:"https://tekken.fandom.com/wiki/Heihachi_Mishima"},
  {id:"games:Calamity Ganon", tag:"flight", note:"No explicit flight or levitation feat on the page.", source:"https://zeldawiki.wiki/wiki/Calamity_Ganon"},
  {id:"games:Jinx", tag:"electric", note:"The page never calls Zap! electric and lists its damage as physical.", source:"https://wiki.leagueoflegends.com/en-us/Jinx"},
  {id:"starwars:Maz Kanata", tag:"psychic", note:"Force-sensitive ('I am no Jedi, but I know the Force') and senses others/changes of fortune, but those sensing claims come from the novelization and Visual Dictionary; no on-screen telekinesis, telepathy or mind trick found. Needs designer ruling on whether Force-sensing counts as empathic.", source:"https://starwars.fandom.com/wiki/Maz_Kanata"},
  {id:"starwars:Mace Windu", tag:"flight", note:"Wookieepedia article (first 100k chars) describes no scene of Windu piloting or flying; he rides gunships and creatures only.", source:"https://starwars.fandom.com/wiki/Mace_Windu"},
  {id:"starwars:Padmé Amidala", tag:"flight", note:"Source says she was fully capable of piloting her star skiff but often delegated to Typho or C-3PO, and does not confirm she flew it to Mustafar. No specific piloting scene confirmed.", source:"https://starwars.archivum.wiki/article/j-type_star_skiff"},
  {id:"starwars:Captain Rex", tag:"flight", note:"Wookieepedia/databank pages for Rex could not be fetched; the Y-wing escape with Ahsoka (Clone Wars S7) does not say who flew. No confirmed piloting scene."},
  {id:"starwars:Asajj Ventress", tag:"magic", note:"Canon text shows her receiving Nightsister magick (healing ritual, invisibility ichor enchanted by Talzin) but not casting it herself.", source:"https://starwars.fandom.com/wiki/Asajj_Ventress"},
  {id:"starwars:Fennec Shand", tag:"tech", note:"Her lower abdomen was replaced with cybernetics to save her life (The Book of Boba Fett), but she is not shown relying on them as a capability.", source:"https://starwars.fandom.com/wiki/Fennec_Shand"},
  {id:"toons:Master Splinter", tag:"stealth", note:"Only general descriptions were found: the 2012 wiki credits his stealth to speed ('get past his enemies like Dogpound') and says he lived 'in the shadows'. The 2003 Turtlepedia page shows him teaching 'ninjutsu powers of stealth and secrecy' and sensing invisible foes. No specific scene of him sneaking or infiltrating was found. The 1987 and 2012 Turtlepedia Splinter pages could not be fetched. Leaning toward 'role (sensei) only' unless a scene turns up.", source:"https://tmnt2012series.fandom.com/wiki/Master_Splinter"},
  {id:"starwars:Bo-Katan Kryze", tag:"fire", note:"Not found. Her Wookieepedia arsenal is WESTAR-35 pistols, dart launchers, gauntlet blades and a grappling line, with no flamethrower. The Flamethrower and ZX flame projector articles list Jango, Boba, Gar Saxon, Cad Bane and others but not her (the ZX article names her only as the person fighting Saxon). Her thrown explosives are not described as incendiary. Leaning toward rejected.", source:"https://starwars.fandom.com/wiki/Bo-Katan_Kryze"},
  {id:"starwars:Sabine Wren", tag:"fire", note:"Not found. Her full Wookieepedia article shows explosives (thermal paint, thermal detonators, smoke grenades, blowing up an AT-DP) but no flamethrower or fire use. The Flamethrower article does not list her. Explosions are not commanding fire, so leaning toward rejected.", source:"https://starwars.fandom.com/wiki/Sabine_Wren"},
  {id:"starwars:Captain Phasma", tag:"tech", note:"No advanced capabilities documented. Her armor is stormtrooper-style armor forged from salvaged chromium, which reflects radiation and deflects weak bolts but 'served primarily as a symbol'. There are no sensors or powered systems, so it fails the owner's ruling. Leaning toward rejected.", source:"https://starwars.fandom.com/wiki/Phasma"},
  {id:"starwars:Stormtrooper", tag:"tech", note:"The canon armor does list a HUD, an integrated comlink, motion sensors, vision processing for darkness and smoke, air filtration and a temperature-regulating body glove. But this is standard rank-and-file kit, which the owner ruled a poor fit, and no on-screen reliance was found. Leaning toward rejected.", source:"https://starwars.fandom.com/wiki/Stormtrooper_armor"},
  {id:"games:Marcus Fenix", tag:"tech", note:"The Gears wiki calls COG armor a 'personal body protection system' with a power pack for ID lights and helmet filters. It lists no strength assist, HUD, sensors or comms, so it is standard-issue armor and fails the armor ruling. Untested alternative: his use of the Hammer of Dawn targeting device (an orbital weapon) might qualify as a signature gadget. This was not researched here.", source:"https://gearsofwar.fandom.com/wiki/COG_Armor"},
  {id:"muppets:Sweetums", tag:"giants", note:"No documented height. Muppet Wiki only says he 'towers above his human and Muppet co-stars'. The Muppet Key Substack profile and searches for 'feet tall' turned up no measurement.", source:"https://muppet.fandom.com/wiki/Sweetums"},
  {id:"muppets:Mr. Snuffleupagus", tag:"giants", note:"No documented height. Documented size facts: he weighs 1,000 lb (Episode 1606), wears a 65 triple-G shoe, and the costume needs two performers and must be stored hung from the ceiling. Grunge, Mental Floss and Dictionary.com give no height either; Grunge gives a 6-ft minimum for the performer, not the character.", source:"https://muppet.fandom.com/wiki/Mr._Snuffleupagus"},
  {id:"muppets:Big Mean Carl", tag:"giants", note:"No documented height. ToughPigs calls him 'massive', a 'gigantic messy creature' and a 'giant monster', which are qualitative only.", source:"https://www.toughpigs.com/?p=52374"},
  {id:"mcu:The Watcher", tag:"giants", note:"No documented height. The Wikipedia MCU article gives no size or scale. An earlier pass found the same on the MCU wiki (Uatu). Would need an on-screen scale scene.", source:"https://en.wikipedia.org/wiki/Watcher_(Marvel_Cinematic_Universe)"},
  {id:"games:Donkey Kong", tag:"giants", note:"No documented height. Super Mario Wiki gives only his weight, 800 lb (363 kg), from Donkey Kong 64's talking Microphone, plus 'big, tall, with lots of muscles'. Other Kongs (Chunky, Sumo) are larger. If no height turns up, the current giants grant is doubtful (see the earlier games dispute).", source:"https://www.mariowiki.com/Donkey_Kong"},
  {id:"dc:Robin (Damian Wayne)", tag:"stealth", note:"Round 3: Wikipedia says he evades a Titans/Bat-family search after quitting Teen Titans (2020), but names no issue; dc.com Teen Titans #46 confirms only that he left. Needs that evasion scene confirmed on a page naming the issue (Teen Titans 2016 #45–47 or Annual #2).", source:"https://en.wikipedia.org/wiki/Damian_Wayne"},
  {id:"dc:Red Robin (Tim Drake)", tag:"stealth", note:"Round 3: no named stealth scene on Wikipedia; the Arkhamverse wiki lists only a generic Stealth ability. Candidate: the 'Alvin Draper' undercover identity in Robin vol. 2, needs a page describing the story.", source:"https://en.wikipedia.org/wiki/Tim_Drake"},
  {id:"dc:Deathstroke", tag:"stealth", note:"Round 3: Wikipedia's infiltration scenes are Terra's (Judas Contract) or Rose's; Infinite Crisis #1 has a Secret Society group ambush from a hidden warehouse (not a personal stealth feat). Young Justice ambushes never say he went unseen. Needs a scene of Slade himself infiltrating undetected.", source:"https://en.wikipedia.org/wiki/Deathstroke"},
  {id:"dc:Swamp Thing", tag:"magic", note:"Seed-list grant removed: he is an elemental of the Green, not a sorcerer. Needs an owner ruling on whether elemental beings count for Arcane Assembly.", source:"https://en.wikipedia.org/wiki/Swamp_Thing", audit:"2026-11-r2"},
  {id:"dc:Darkseid", tag:"flight", note:"Round 3: only the Wikipedia infobox lists Flight; no article text, DC Database (Prime Earth) or dc.com page describes him flying or levitating. His documented movement is teleportation and Boom Tubes.", source:"https://en.wikipedia.org/wiki/Darkseid"},
  {id:"dc:Trigon", tag:"flight", note:"Round 3, re-queued after PR #56 review: Wikipedia lists flight only in a power summary ('can fly, generate energy blasts, teleport') and names no issue, story or episode. Needs a scene where Trigon himself flies or levitates.", source:"https://en.wikipedia.org/wiki/Trigon_(comics)"},
  {id:"dc:Trigon", tag:"psychic", note:"Seed-list grant removed pending a documented telepathy scene.", source:"https://en.wikipedia.org/wiki/Trigon", audit:"2026-11-r2"},
  {id:"dc:The Spectre", tag:"healing", note:"Seed-list grant removed pending a documented healing scene.", source:"https://en.wikipedia.org/wiki/Spectre_(DC_Comics)", audit:"2026-11-r2"},
  {id:"dc:Doctor Fate", tag:"psychic", note:"Telepathy appears in some eras; a specific scene is needed.", source:"https://en.wikipedia.org/wiki/Doctor_Fate", audit:"2026-11-r2"},
  {id:"lotr:Quickbeam", tag:"giants", note:"Round 3: Tolkien Gateway gives only 'Tall'; no page states a height or size comparison for Quickbeam. Treebeard's 14 ft does not carry over.", source:"https://tolkiengateway.net/wiki/Quickbeam"},

  {id:"lotr:Melian", tag:"psychic", note:"Seed-list grant removed pending a telepathy scene; her documented powers are enchantment and foresight.", source:"https://lotr.fandom.com/wiki/Melian", audit:"2026-11-r2"},
  {id:"lotr:Melian", tag:"healing", note:"Seed-list grant removed pending a healing scene.", source:"https://lotr.fandom.com/wiki/Melian", audit:"2026-11-r2"},
  {id:"harrypotter:Albus Dumbledore", tag:"psychic", note:"Seed-list grant removed pending a specific on-page Legilimency scene; Wizarding World materials call him a skilled Legilimens.", source:"https://harrypotter.fandom.com/wiki/Albus_Dumbledore", audit:"2026-11-r2"},
  {id:"harrypotter:Albus Dumbledore", tag:"healing", note:"Seed-list grant removed pending a scene of Dumbledore healing someone.", source:"https://harrypotter.fandom.com/wiki/Albus_Dumbledore", audit:"2026-11-r2"},
  {id:"harrypotter:Lord Voldemort", tag:"fire", note:"The fire-serpent duel is a film scene; book support for Voldemort commanding fire was not confirmed.", source:"https://harrypotter.fandom.com/wiki/Tom_Riddle", audit:"2026-11-r2"},
  {id:"harrypotter:Minerva McGonagall", tag:"teleport", note:"Apparition is standard for adult wizards, but no on-page McGonagall Apparition was confirmed.", source:"https://harrypotter.fandom.com/wiki/Minerva_McGonagall", audit:"2026-11-r2"},
  {id:"harrypotter:Alastor Moody", tag:"teleport", note:"No on-page Apparition by Moody was confirmed.", source:"https://harrypotter.fandom.com/wiki/Alastor_Moody", audit:"2026-11-r2"},
  {id:"harrypotter:Nymphadora Tonks", tag:"teleport", note:"No on-page Apparition by Tonks was confirmed.", source:"https://harrypotter.fandom.com/wiki/Nymphadora_Tonks", audit:"2026-11-r2"},
  {id:"harrypotter:Winky", tag:"magic", note:"House-elves use magic, but no specific spell by Winky was confirmed.", source:"https://en.wikipedia.org/wiki/List_of_Harry_Potter_characters", audit:"2026-11-r2"},
  {id:"harrypotter:Obscurus", tag:"magic", note:"An Obscurus is raw dark magic, not a spellcaster or item. Needs an owner ruling.", source:"https://harrypotter.fandom.com/wiki/Obscurus", audit:"2026-11-r2"},
  {id:"harrypotter:Fawkes", tag:"fire", note:"A phoenix bursts into flame and travels in fire, but no scene of Fawkes directing fire at anything was confirmed.", source:"https://harrypotter.fandom.com/wiki/Fawkes", audit:"2026-11-r2"},
]);
/* Specific ability tags agreed with the Campaign engine (PR #44). Each family's broad tag is kept in
   the index for compatibility, and every broad tag a character holds comes with at least one specific
   tag from its own family. Elemental families are separate, so an ice feat can never prove fire. */
const CHARACTER_ABILITY_TAG_FAMILIES = Object.freeze({
  flight: Object.freeze(['natural-flight', 'powered-flight', 'glide', 'pilot', 'mount']),
  magic: Object.freeze(['spellcaster', 'magic-item', 'innate-magic']),
  psychic: Object.freeze(['telepathy', 'telekinesis', 'mind-control']),
  aquatic: Object.freeze(['water-breathing', 'swimmer', 'water-control']),
  fire: Object.freeze(['fire-control', 'fire-weapon']),
  ice: Object.freeze(['ice-control', 'ice-weapon']),
  electric: Object.freeze(['electric-control', 'electric-weapon']),
  tech: Object.freeze(['powered-armor', 'robot-or-ai', 'cyborg', 'gadgets', 'inventor']),
  stealth: Object.freeze(['invisibility', 'infiltration']),
  teleport: Object.freeze(['self-teleport', 'portals', 'teleports-others', 'magical-teleport', 'digital-manifestation', 'dimensional-transport']),
  healing: Object.freeze(['self-regeneration', 'heals-others']),
  giants: Object.freeze(['giant-sized', 'size-change']),
});
const CHARACTER_ABILITY_BROAD_TAG = Object.freeze(Object.fromEntries(Object.entries(CHARACTER_ABILITY_TAG_FAMILIES)
  .flatMap(([broad, list]) => [[broad, broad], ...list.map(t => [t, broad])])));
/* BEGIN GENERATED ABILITY INDEX (node tools/ability-audit.cjs --write-index).
   Every roster character is listed, so [] means "audited: no qualifying power", not "unknown".
   Each broad Campaign power id is followed by its specific tags (CHARACTER_ABILITY_TAG_FAMILIES).
   Derived only from CHARACTER_ABILITIES evidence and CHARACTER_ABILITY_CARRYOVER, minus incorrect
   disputes; characterAbilityProvenance() tells the two apart. Challenge criteria read this index. */
const CHARACTER_ABILITY_TAGS = Object.freeze({
  nba: Object.freeze({
    "Michael Jordan": [],
    "LeBron James": [],
    "Kareem Abdul-Jabbar": [],
    "Magic Johnson": [],
    "Bill Russell": [],
    "Wilt Chamberlain": [],
    "Larry Bird": [],
    "Tim Duncan": [],
    "Shaquille O'Neal": [],
    "Kobe Bryant": [],
    "Stephen Curry": [],
    "Kevin Durant": [],
    "Hakeem Olajuwon": [],
    "Giannis Antetokounmpo": [],
    "Nikola Jokić": [],
    "Oscar Robertson": [],
    "Jerry West": [],
    "Moses Malone": [],
    "Dirk Nowitzki": [],
    "Kevin Garnett": [],
    "Charles Barkley": [],
    "Karl Malone": [],
    "Julius Erving": [],
    "Elgin Baylor": [],
    "Allen Iverson": [],
    "Dwyane Wade": [],
    "Steve Nash": [],
    "Chris Paul": [],
    "Isiah Thomas": [],
    "John Stockton": [],
    "Scottie Pippen": [],
    "David Robinson": [],
    "Patrick Ewing": [],
    "Kawhi Leonard": [],
    "James Harden": [],
    "Russell Westbrook": [],
    "Kevin McHale": [],
    "George Mikan": [],
    "Bob Pettit": [],
    "John Havlicek": [],
    "Rick Barry": [],
    "Dominique Wilkins": [],
    "Clyde Drexler": [],
    "Gary Payton": [],
    "Jason Kidd": [],
    "Ray Allen": [],
    "Reggie Miller": [],
    "Paul Pierce": [],
    "Dwight Howard": [],
    "Yao Ming": [],
    "Dennis Rodman": [],
    "Ben Wallace": [],
    "Dikembe Mutombo": [],
    "Manute Bol": [],
    "Spud Webb": [],
    "Muggsy Bogues": [],
    "Tony Parker": [],
    "Manu Ginóbili": [],
    "Vince Carter": [],
    "Tracy McGrady": [],
    "Carmelo Anthony": [],
    "Chris Bosh": [],
    "Pau Gasol": [],
    "Anthony Davis": [],
    "Joel Embiid": [],
    "Luka Dončić": [],
    "Damian Lillard": [],
    "Kyrie Irving": [],
    "Jayson Tatum": [],
    "Klay Thompson": [],
    "Draymond Green": [],
    "Jimmy Butler": [],
    "Paul George": [],
    "Bill Walton": [],
    "Wes Unseld": [],
    "Willis Reed": [],
    "Dave Cowens": [],
    "Bob Cousy": [],
    "Pete Maravich": [],
    "Walt Frazier": [],
    "Earl Monroe": [],
    "George Gervin": [],
    "Bernard King": [],
    "Adrian Dantley": [],
    "Alex English": [],
    "James Worthy": [],
    "Robert Parish": [],
    "Alonzo Mourning": [],
    "Shawn Kemp": [],
    "Blake Griffin": [],
    "Amar'e Stoudemire": [],
    "Chris Webber": [],
    "Kevin Love": [],
    "Ja Morant": [],
    "Zion Williamson": [],
    "Shai Gilgeous-Alexander": [],
    "Victor Wembanyama": [],
    "Rudy Gobert": [],
    "Kyle Lowry": [],
    "Rasheed Wallace": [],
    "Derrick Rose": [],
    "Robert Horry": [],
    "Dennis Johnson": [],
    "Sam Jones": [],
    "Hal Greer": [],
    "Nate Archibald": [],
    "Dave Bing": [],
    "Lenny Wilkens": [],
    "Tim Hardaway": [],
    "Penny Hardaway": [],
    "Grant Hill": [],
    "Rajon Rondo": [],
    "Andre Iguodala": [],
    "Bill Laimbeer": [],
    "Devin Booker": [],
    "Anthony Edwards": [],
    "Elvin Hayes": [],
    "Bob McAdoo": [],
    "Nate Thurmond": [],
    "Phil Jackson": [],
    "Red Auerbach": [],
    "Gregg Popovich": [],
    "Pat Riley": [],
    "Steve Kerr": [],
    "Erik Spoelstra": [],
    "Chuck Daly": [],
    "Red Holzman": [],
    "Larry Brown": [],
    "Doc Rivers": [],
    "Jerry Sloan": [],
    "Don Nelson": [],
    "Tom Thibodeau": [],
    "Rick Carlisle": [],
    "Mike D'Antoni": [],
  }),
  mcu: Object.freeze({
    "Iron Man": ["flight", "powered-flight", "aquatic", "swimmer", "tech", "powered-armor", "inventor", "stealth", "infiltration"],
    "Captain America": ["stealth", "infiltration", "healing", "self-regeneration"],
    "Thor": ["flight", "powered-flight", "electric", "electric-control", "teleport", "self-teleport", "portals", "teleports-others"],
    "Hulk": ["aquatic", "water-breathing", "healing", "self-regeneration", "giants", "giant-sized"],
    "Bruce Banner": ["tech", "powered-armor", "inventor"],
    "Smart Hulk": ["tech", "inventor", "giants", "giant-sized"],
    "Black Widow": ["flight", "pilot", "electric", "electric-weapon", "tech", "gadgets", "stealth", "infiltration"],
    "Hawkeye": ["flight", "pilot", "tech", "gadgets", "giants", "size-change"],
    "Kate Bishop": ["tech", "gadgets", "stealth", "infiltration"],
    "Spider-Man": ["flight", "glide", "electric", "electric-weapon", "tech", "powered-armor", "gadgets", "stealth", "infiltration", "healing", "self-regeneration"],
    "Doctor Strange": ["flight", "powered-flight", "magic", "spellcaster", "psychic", "telekinesis", "fire", "fire-control", "teleport", "portals", "teleports-others", "healing", "self-regeneration"],
    "Black Panther": ["flight", "pilot", "tech", "powered-armor", "stealth", "infiltration", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Captain Marvel": ["flight", "natural-flight", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Scarlet Witch": ["flight", "natural-flight", "magic", "spellcaster", "psychic", "telekinesis", "mind-control", "teleport", "self-teleport", "healing", "heals-others"],
    "Vision": ["flight", "natural-flight", "tech", "robot-or-ai"],
    "Ant-Man": ["flight", "mount", "psychic", "telepathy", "electric", "electric-weapon", "tech", "powered-armor", "gadgets", "stealth", "infiltration", "giants", "size-change"],
    "The Wasp": ["flight", "powered-flight", "tech", "powered-armor", "gadgets", "inventor"],
    "Janet van Dyne": ["flight", "powered-flight", "psychic", "telepathy", "electric", "electric-weapon", "tech", "powered-armor", "inventor", "healing", "heals-others", "giants", "size-change"],
    "Hank Pym": ["flight", "powered-flight", "psychic", "telepathy", "tech", "inventor", "stealth", "infiltration", "giants", "giant-sized"],
    "Falcon": ["flight", "powered-flight", "psychic", "telepathy", "tech", "gadgets"],
    "Winter Soldier": ["tech", "cyborg", "stealth", "infiltration"],
    "War Machine": ["flight", "powered-flight", "tech", "powered-armor"],
    "Pepper Potts": ["flight", "powered-flight", "tech", "powered-armor", "healing", "self-regeneration"],
    "Howard Stark": ["flight", "pilot", "tech", "inventor"],
    "Happy Hogan": ["tech", "powered-armor"],
    "Star-Lord": ["flight", "powered-flight", "pilot", "tech", "gadgets"],
    "Gamora": ["tech", "cyborg", "healing", "self-regeneration"],
    "Drax": ["flight", "natural-flight", "psychic", "telepathy", "healing", "self-regeneration"],
    "Rocket": ["flight", "pilot", "electric", "electric-weapon", "tech", "gadgets", "inventor"],
    "Groot": ["healing", "self-regeneration", "giants", "size-change"],
    "Mantis": ["psychic", "telepathy", "mind-control", "fire", "fire-control", "healing", "self-regeneration"],
    "Nebula": ["flight", "pilot", "electric", "electric-control", "tech", "cyborg", "stealth", "infiltration", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Yondu": ["flight", "powered-flight", "pilot", "tech", "cyborg", "gadgets"],
    "Cosmo the Spacedog": ["psychic", "telepathy", "telekinesis"],
    "Adam Warlock": ["flight", "natural-flight", "magic", "spellcaster", "healing", "self-regeneration"],
    "Taserface": [],
    "Okoye": ["flight", "powered-flight", "pilot", "electric", "electric-weapon", "tech", "powered-armor", "stealth", "infiltration"],
    "Ayo": ["tech", "powered-armor"],
    "Shuri": ["flight", "natural-flight", "magic", "innate-magic", "tech", "inventor"],
    "M'Baku": ["magic", "innate-magic"],
    "Nakia": ["magic", "innate-magic", "stealth", "infiltration"],
    "Killmonger": ["tech", "powered-armor", "stealth", "infiltration"],
    "Namor": ["flight", "natural-flight", "magic", "magic-item", "psychic", "telepathy", "aquatic", "water-breathing", "swimmer", "electric", "electric-control"],
    "Attuma": ["aquatic", "water-breathing", "swimmer"],
    "Ironheart": ["flight", "powered-flight", "magic", "magic-item", "tech", "powered-armor", "inventor"],
    "Valkyrie": ["flight", "pilot", "mount"],
    "Loki": ["flight", "natural-flight", "magic", "spellcaster", "psychic", "mind-control", "ice", "ice-weapon", "stealth", "infiltration", "teleport", "self-teleport"],
    "Odin": ["flight", "mount", "magic", "spellcaster", "psychic", "telepathy", "mind-control", "electric", "electric-control", "teleport", "portals", "teleports-others", "healing", "self-regeneration"],
    "Hela": ["flight", "natural-flight", "magic", "innate-magic", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Heimdall": ["magic", "magic-item", "psychic", "telepathy", "fire", "fire-weapon", "teleport", "portals", "teleports-others"],
    "Sif": ["magic", "magic-item", "teleport", "self-teleport", "teleports-others"],
    "Korg": [],
    "Hercules": ["flight", "mount", "magic", "innate-magic", "healing", "self-regeneration"],
    "Zeus": ["electric", "electric-control"],
    "Gorr the God Butcher": ["flight", "natural-flight", "magic", "magic-item", "teleport", "self-teleport"],
    "Thanos": ["teleport", "portals"],
    "Ultron": ["tech", "robot-or-ai"],
    "Red Skull": ["flight", "pilot", "psychic", "telepathy", "tech", "gadgets", "stealth", "infiltration", "healing", "self-regeneration"],
    "Vulture": ["flight", "powered-flight"],
    "Mysterio": ["magic", "innate-magic", "electric", "electric-weapon", "tech", "gadgets", "stealth", "infiltration", "teleport", "self-teleport"],
    "Green Goblin": ["flight", "powered-flight", "fire", "fire-weapon", "electric", "electric-weapon", "tech", "gadgets", "healing", "self-regeneration"],
    "Doc Ock": ["tech", "cyborg", "stealth", "infiltration"],
    "Electro": ["flight", "natural-flight", "electric", "electric-control", "teleport", "self-teleport"],
    "Sandman": ["flight", "natural-flight", "healing", "self-regeneration", "giants", "size-change"],
    "Kang the Conqueror": ["flight", "pilot", "electric", "electric-weapon", "tech", "powered-armor", "teleport", "self-teleport"],
    "Ego": ["flight", "natural-flight", "psychic", "telekinesis", "mind-control", "healing", "self-regeneration", "giants", "giant-sized", "size-change"],
    "Ronan the Accuser": ["flight", "powered-flight", "ice", "ice-weapon", "tech", "gadgets", "stealth", "invisibility", "teleport", "self-teleport"],
    "Abomination": ["aquatic", "water-breathing", "healing", "self-regeneration", "giants", "giant-sized"],
    "Whiplash": ["electric", "electric-weapon", "tech", "gadgets", "inventor"],
    "Obadiah Stane": ["flight", "powered-flight", "tech", "powered-armor", "inventor"],
    "The Collector": [],
    "Grandmaster": ["flight", "natural-flight", "tech", "gadgets", "teleport", "self-teleport", "healing", "self-regeneration", "heals-others"],
    "Kaecilius": ["magic", "spellcaster", "teleport", "portals"],
    "Wong": ["magic", "spellcaster", "teleport", "portals"],
    "The Ancient One": ["magic", "spellcaster", "teleport", "portals"],
    "Mordo": ["magic", "spellcaster", "psychic", "mind-control", "stealth", "invisibility", "infiltration", "teleport", "portals"],
    "Shang-Chi": ["flight", "powered-flight", "magic", "magic-item", "psychic", "telepathy", "tech", "gadgets", "giants", "size-change"],
    "Xu Wenwu": ["flight", "powered-flight"],
    "Katy": [],
    "Ms. Marvel": ["magic", "magic-item", "stealth", "infiltration", "teleport", "self-teleport", "healing", "self-regeneration"],
    "She-Hulk": ["flight", "pilot", "healing", "self-regeneration"],
    "Moon Knight": ["flight", "glide", "pilot", "magic", "magic-item", "tech", "gadgets", "stealth", "infiltration", "healing", "self-regeneration"],
    "Yelena Belova": ["stealth", "infiltration"],
    "Red Guardian": ["flight", "pilot", "tech", "gadgets", "stealth", "infiltration", "healing", "self-regeneration"],
    "Taskmaster": [],
    "John Walker": ["tech", "gadgets"],
    "Zemo": ["stealth", "infiltration"],
    "Sharon Carter": ["stealth", "infiltration"],
    "Agatha Harkness": ["flight", "natural-flight", "magic", "spellcaster", "psychic", "telepathy", "teleport", "self-teleport", "teleports-others"],
    "Nick Fury": ["flight", "pilot", "tech", "gadgets", "stealth", "infiltration"],
    "Maria Hill": ["stealth", "infiltration"],
    "Phil Coulson": ["flight", "pilot", "tech", "gadgets", "stealth", "infiltration"],
    "Peggy Carter": ["tech", "gadgets", "stealth", "infiltration"],
    "Jimmy Woo": [],
    "Darcy Lewis": ["electric", "electric-weapon", "tech", "gadgets"],
    "Ghost": ["electric", "electric-weapon", "tech", "powered-armor", "stealth", "invisibility", "infiltration", "teleport", "digital-manifestation"],
    "Ned Leeds": ["flight", "pilot", "magic", "magic-item", "electric", "electric-weapon", "tech", "gadgets", "teleport", "portals", "healing", "self-regeneration"],
    "MJ": [],
    "Aunt May": [],
    "Ikaris": ["flight", "natural-flight", "psychic", "telepathy", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Thena": [],
    "Makkari": ["psychic", "telepathy"],
    "Gilgamesh": ["flight", "natural-flight", "healing", "self-regeneration"],
    "Ajak": ["flight", "natural-flight", "psychic", "telepathy", "teleport", "self-teleport", "healing", "heals-others"],
    "Kingo": ["healing", "self-regeneration"],
    "Druig": ["flight", "natural-flight", "psychic", "mind-control", "teleport", "self-teleport"],
    "Phastos": ["flight", "natural-flight", "tech", "inventor", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Sersi": ["flight", "natural-flight", "psychic", "telepathy", "telekinesis", "teleport", "self-teleport", "teleports-others", "healing", "self-regeneration"],
    "Sprite": ["flight", "natural-flight", "psychic", "telepathy", "telekinesis", "mind-control", "stealth", "invisibility"],
    "Monica Rambeau": ["flight", "natural-flight", "pilot", "aquatic", "swimmer", "electric", "electric-control", "stealth", "invisibility", "teleport", "self-teleport"],
    "America Chavez": ["flight", "natural-flight", "teleport", "portals", "teleports-others"],
    "Echo": ["magic", "innate-magic", "fire", "fire-control", "stealth", "infiltration", "healing", "heals-others"],
    "Kingpin": ["tech", "gadgets"],
    "Daredevil": ["tech", "gadgets", "healing", "self-regeneration"],
    "Jessica Jones": ["flight", "natural-flight", "healing", "self-regeneration"],
    "Luke Cage": ["healing", "self-regeneration"],
    "Iron Fist": ["magic", "innate-magic", "psychic", "telepathy", "healing", "self-regeneration", "heals-others"],
    "The Punisher": [],
    "Deadpool": ["tech", "gadgets", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Wolverine": ["healing", "self-regeneration"],
    "Professor X": ["psychic", "telepathy", "tech", "inventor", "stealth", "invisibility"],
    "Cassandra Nova": ["psychic", "telepathy", "telekinesis", "stealth", "infiltration", "teleport", "portals", "teleports-others", "dimensional-transport", "healing", "self-regeneration"],
    "Elektra": ["psychic", "telepathy", "mind-control", "stealth", "infiltration"],
    "Miek": ["tech", "powered-armor"],
    "Sentry": ["flight", "natural-flight", "psychic", "mind-control", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Valentina Allegra de Fontaine": [],
    "Bill Foster": ["tech", "inventor", "giants", "size-change"],
    "Jean Grey": ["flight", "natural-flight", "psychic", "telepathy", "telekinesis"],
    "Doctor Doom": ["flight", "powered-flight", "magic", "spellcaster", "psychic", "mind-control", "electric", "electric-weapon", "tech", "powered-armor", "inventor", "teleport", "self-teleport", "healing", "heals-others"],
    "Mister Fantastic": ["tech", "inventor"],
    "Invisible Woman": ["flight", "powered-flight", "psychic", "telekinesis", "stealth", "invisibility"],
    "Human Torch": ["flight", "natural-flight", "fire", "fire-control"],
    "The Thing": ["flight", "pilot"],
    "H.E.R.B.I.E.": ["flight", "powered-flight", "electric", "electric-weapon", "tech", "robot-or-ai"],
    "Silver Surfer": ["flight", "powered-flight"],
    "Galactus": ["psychic", "telepathy", "telekinesis", "tech", "inventor", "teleport", "teleports-others", "healing", "heals-others", "giants", "giant-sized"],
    "Mole Man": ["fire", "fire-weapon", "electric", "electric-weapon", "tech", "gadgets"],
    "Franklin Richards": ["healing", "heals-others"],
    "Stick": [],
    "The Watcher": ["magic", "innate-magic", "psychic", "telekinesis", "stealth", "infiltration", "teleport", "teleports-others"],
    "Arishem the Judge": ["psychic", "telekinesis", "healing", "self-regeneration", "giants", "giant-sized"],
    "Tiamut the Dreaming Celestial": ["psychic", "telekinesis", "healing", "self-regeneration", "giants", "giant-sized"],
    "Eson the Searcher": ["psychic", "telekinesis", "healing", "self-regeneration", "giants", "giant-sized"],
    "Exitar the Exterminator": ["psychic", "telekinesis", "healing", "self-regeneration", "giants", "giant-sized"],
    "Nezarr the Calculator": ["psychic", "telekinesis", "healing", "self-regeneration", "giants", "giant-sized"],
    "Ziran the Tester": ["psychic", "telekinesis", "healing", "self-regeneration", "giants", "giant-sized"],
    "Jemiah the Analyzer": ["psychic", "telekinesis", "healing", "self-regeneration", "giants", "giant-sized"],
    "Gammenon the Gatherer": ["psychic", "telekinesis", "healing", "self-regeneration", "giants", "giant-sized"],
    "Hargen the Measurer": ["psychic", "telekinesis", "healing", "self-regeneration", "giants", "giant-sized"],
    "Oneg the Prober": ["psychic", "telekinesis", "healing", "self-regeneration", "giants", "giant-sized"],
    "Tefral the Surveyor": ["psychic", "telekinesis", "healing", "self-regeneration", "giants", "giant-sized"],
    "Cyclops": ["flight", "pilot", "tech", "gadgets"],
    "Storm": ["flight", "natural-flight", "ice", "ice-control", "electric", "electric-control"],
    "Rogue": ["flight", "natural-flight", "fire", "fire-control", "healing", "self-regeneration"],
    "Beast": ["flight", "pilot", "tech", "inventor"],
    "Nightcrawler": ["magic", "magic-item", "tech", "gadgets", "stealth", "infiltration", "teleport", "self-teleport", "teleports-others"],
    "Gambit": ["psychic", "mind-control", "stealth", "infiltration", "healing", "self-regeneration"],
    "Kitty Pryde": ["flight", "pilot", "magic", "magic-item", "stealth", "infiltration"],
    "Magneto": ["flight", "natural-flight", "psychic", "telepathy", "electric", "electric-control", "tech", "inventor", "stealth", "invisibility", "teleport", "self-teleport", "portals", "teleports-others"],
    "Mystique": ["flight", "glide", "electric", "electric-weapon", "tech", "gadgets", "stealth", "infiltration", "healing", "self-regeneration"],
    "Sabretooth": ["stealth", "infiltration", "healing", "self-regeneration"],
    "Apocalypse": ["flight", "natural-flight", "magic", "spellcaster", "psychic", "telepathy", "telekinesis", "tech", "cyborg", "teleport", "self-teleport", "healing", "self-regeneration", "giants", "size-change"],
    "Juggernaut": ["magic", "magic-item", "healing", "self-regeneration"],
    "Mister Sinister": ["psychic", "telepathy", "telekinesis", "tech", "inventor", "stealth", "infiltration", "healing", "self-regeneration"],
    "Captain Carter": ["flight", "powered-flight", "tech", "gadgets", "stealth", "infiltration"],
    "Erik Selvig": ["tech", "inventor", "teleport", "portals", "teleports-others"],
    "Bullseye": [],
    "Blade": ["tech", "cyborg", "gadgets", "stealth", "infiltration", "healing", "self-regeneration"],
    "Vulcan": ["flight", "natural-flight", "electric", "electric-control"],
    "Surtur": ["flight", "natural-flight", "magic", "spellcaster", "fire", "fire-control", "teleport", "portals", "giants", "giant-sized", "size-change"],
    "Gladiator (Marvel)": ["flight", "natural-flight", "ice", "ice-control"],
    "Wonder Man": ["flight", "natural-flight", "tech", "gadgets", "healing", "self-regeneration"],
    "Knull": ["flight", "natural-flight", "mount", "psychic", "mind-control", "healing", "self-regeneration"],
    "Ghost Rider (Johnny Blaze)": ["flight", "pilot", "magic", "spellcaster", "psychic", "telepathy", "fire", "fire-control", "teleport", "portals", "teleports-others", "healing", "self-regeneration", "giants", "size-change"],
    "Venom": ["aquatic", "water-breathing", "stealth", "infiltration", "healing", "self-regeneration"],
    "Carnage": ["magic", "spellcaster", "psychic", "telepathy", "stealth", "infiltration", "healing", "self-regeneration"],
    "Red Hulk": ["fire", "fire-control", "healing", "self-regeneration"],
    "Mephisto": ["flight", "natural-flight", "magic", "spellcaster", "psychic", "telepathy", "fire", "fire-control", "teleport", "self-teleport", "healing", "heals-others", "giants", "size-change"],
    "Colossus": [],
    "Miles Morales": ["electric", "electric-control", "tech", "gadgets", "stealth", "invisibility"],
    "Ebony Maw": ["flight", "natural-flight", "psychic", "mind-control", "fire", "fire-control", "teleport", "teleports-others"],
    "Proxima Midnight": [],
    "Corvus Glaive": ["stealth", "infiltration", "healing", "self-regeneration"],
    "Cull Obsidian": [],
  }),
  toons: Object.freeze({
    "Bugs Bunny": ["teleport", "self-teleport", "portals", "teleports-others"],
    "Daffy Duck": ["flight", "pilot"],
    "Road Runner": [],
    "Wile E. Coyote": ["tech", "gadgets"],
    "Tasmanian Devil": [],
    "Lola Bunny": [],
    "Porky Pig": [],
    "Speedy Gonzales": [],
    "Sylvester": [],
    "Tweety": ["flight", "natural-flight"],
    "Foghorn Leghorn": [],
    "Yosemite Sam": [],
    "Marvin the Martian": ["flight", "pilot", "tech", "gadgets"],
    "Pepé Le Pew": [],
    "Elmer Fudd": [],
    "Michigan J. Frog": [],
    "Mickey Mouse": ["magic", "spellcaster"],
    "Minnie Mouse": [],
    "Donald Duck": [],
    "Goofy": [],
    "Pluto": [],
    "Hercules": ["flight", "mount"],
    "Phil": [],
    "Mulan": ["stealth", "infiltration"],
    "Simba": [],
    "Baloo": [],
    "Tarzan": [],
    "Moana": ["aquatic", "swimmer"],
    "Maui": ["flight", "natural-flight", "magic", "magic-item", "aquatic", "swimmer"],
    "Elsa": ["magic", "spellcaster", "ice", "ice-control"],
    "Stitch": ["flight", "pilot", "tech", "gadgets"],
    "Aladdin": ["flight", "mount", "stealth", "infiltration"],
    "Jasmine": [],
    "Genie": ["flight", "natural-flight", "magic", "spellcaster", "teleport", "self-teleport", "giants", "size-change"],
    "Jafar": ["magic", "spellcaster", "magic-item", "psychic", "mind-control", "fire", "fire-control", "giants", "size-change"],
    "Ariel": ["aquatic", "water-breathing", "swimmer"],
    "Ursula": ["magic", "spellcaster", "aquatic", "water-breathing", "swimmer", "water-control", "giants", "size-change"],
    "King Triton": ["magic", "magic-item", "aquatic", "water-breathing", "swimmer"],
    "Sebastian": ["aquatic", "water-breathing", "swimmer"],
    "Belle": [],
    "Beast": ["giants", "giant-sized"],
    "Gaston": [],
    "Lumière": ["fire", "fire-weapon"],
    "Quasimodo": [],
    "Esmeralda": ["stealth", "infiltration"],
    "Frollo": [],
    "Phoebus": [],
    "Scar": [],
    "Mufasa": [],
    "Timon": [],
    "Pumbaa": [],
    "Mushu": ["fire", "fire-control"],
    "Shan Yu": [],
    "Hades": ["magic", "spellcaster", "fire", "fire-control", "teleport", "self-teleport"],
    "Anna": [],
    "Olaf": [],
    "Lilo": [],
    "Peter Pan": ["flight", "natural-flight"],
    "Captain Hook": [],
    "Maleficent": ["magic", "spellcaster", "fire", "fire-control", "teleport", "self-teleport", "giants", "size-change"],
    "Snow White": [],
    "Cinderella": [],
    "Buzz Lightyear": ["flight", "glide"],
    "Woody": [],
    "Mr. Incredible": [],
    "Elastigirl": ["flight", "pilot"],
    "Dash": [],
    "Violet": ["stealth", "invisibility"],
    "Frozone": ["flight", "glide", "ice", "ice-control"],
    "Edna Mode": [],
    "Sulley": [],
    "Mike Wazowski": [],
    "Lightning McQueen": [],
    "Remy": ["stealth", "infiltration"],
    "WALL-E": ["flight", "powered-flight", "tech", "robot-or-ai"],
    "Shrek": [],
    "Donkey": [],
    "Puss in Boots": [],
    "Po": [],
    "Master Shifu": [],
    "Tigress": [],
    "SpongeBob SquarePants": ["aquatic", "water-breathing", "swimmer", "healing", "self-regeneration"],
    "Patrick Star": ["aquatic", "water-breathing", "swimmer", "healing", "self-regeneration"],
    "Sandy Cheeks": ["aquatic", "swimmer", "tech", "gadgets", "inventor"],
    "Squidward": ["aquatic", "swimmer"],
    "Mr. Krabs": ["aquatic", "water-breathing", "swimmer"],
    "Plankton": ["aquatic", "swimmer", "tech", "gadgets", "inventor"],
    "Homer Simpson": [],
    "Bart Simpson": [],
    "Lisa Simpson": [],
    "Marge Simpson": [],
    "Fred Flintstone": [],
    "Barney Rubble": [],
    "Scooby-Doo": [],
    "Shaggy": [],
    "Velma": [],
    "Fred Jones": [],
    "Yogi Bear": [],
    "Popeye": [],
    "Bluto": [],
    "Optimus Prime": ["tech", "robot-or-ai"],
    "Megatron": ["flight", "natural-flight", "tech", "robot-or-ai"],
    "Leonardo": ["stealth", "infiltration"],
    "Raphael": ["stealth", "infiltration"],
    "Michelangelo": ["stealth", "infiltration"],
    "Donatello": ["tech", "inventor", "stealth", "infiltration"],
    "Master Splinter": [],
    "Aang": ["flight", "glide", "aquatic", "swimmer", "water-control", "fire", "fire-control", "ice", "ice-control", "giants", "size-change"],
    "Toph Beifong": [],
    "Zuko": ["fire", "fire-control", "electric", "electric-control"],
    "Uncle Iroh": ["fire", "fire-control", "electric", "electric-control"],
    "Katara": ["aquatic", "water-control", "ice", "ice-control", "healing", "self-regeneration", "heals-others"],
    "Sokka": [],
    "Blossom": ["flight", "natural-flight", "ice", "ice-control"],
    "Bubbles": ["flight", "natural-flight"],
    "Buttercup": ["flight", "natural-flight"],
    "Professor Utonium": ["tech", "inventor"],
    "Mojo Jojo": ["tech", "robot-or-ai", "inventor"],
    "Johnny Bravo": [],
    "Dexter": ["tech", "gadgets", "inventor"],
    "Courage the Cowardly Dog": [],
    "Snoopy": ["flight", "pilot"],
    "Charlie Brown": [],
    "Lucy van Pelt": [],
    "Peppermint Patty": [],
    "Garfield": [],
    "Tom": [],
    "Jerry": [],
    "Bandit": [],
    "Bluey": [],
    "Hank Hill": [],
    "Bob Belcher": [],
    "Rick Sanchez": ["flight", "pilot", "tech", "gadgets", "inventor", "teleport", "portals", "teleports-others"],
    "Morty": ["teleport", "portals"],
    "Twilight Sparkle": ["flight", "natural-flight", "magic", "spellcaster", "teleport", "self-teleport"],
    "Rainbow Dash": ["flight", "natural-flight"],
    "Pinkie Pie": [],
    "Flame Princess": ["flight", "natural-flight", "fire", "fire-control"],
    "Megamind": ["tech", "inventor", "stealth", "infiltration"],
    "Ice King": ["flight", "natural-flight", "magic", "magic-item", "ice", "ice-control", "electric", "electric-control"],
    "Light Fury": ["flight", "natural-flight", "fire", "fire-control", "stealth", "invisibility"],
    "Dragon (Shrek)": ["flight", "natural-flight", "fire", "fire-control", "giants", "giant-sized"],
    "Shere Khan": ["stealth", "infiltration"],
    "Princess Bubblegum": ["tech", "inventor", "healing", "self-regeneration"],
    "Manny (Ice Age)": ["giants", "giant-sized"],
    "The Mask": ["magic", "magic-item", "healing", "self-regeneration"],
    "White Diamond": ["psychic", "mind-control", "healing", "heals-others", "giants", "giant-sized"],
    "Pink Diamond": ["stealth", "infiltration", "healing", "heals-others", "giants", "giant-sized"],
    "Lapis Lazuli": ["flight", "natural-flight", "aquatic", "water-control"],
    "Amethyst": [],
    "The Iron Giant": ["flight", "powered-flight", "tech", "robot-or-ai", "healing", "self-regeneration", "giants", "giant-sized"],
    "Captain Planet": ["flight", "natural-flight", "aquatic", "water-control", "fire", "fire-control"],
  }),
  muppets: Object.freeze({
    "Kermit the Frog": [],
    "Miss Piggy": [],
    "Fozzie Bear": [],
    "Gonzo": [],
    "Animal": ["giants", "size-change"],
    "Swedish Chef": [],
    "Rowlf the Dog": [],
    "Beaker": [],
    "Dr. Bunsen Honeydew": ["tech", "gadgets", "inventor"],
    "Statler": [],
    "Waldorf": [],
    "Sam Eagle": ["flight", "natural-flight"],
    "Pepe the King Prawn": [],
    "Scooter": [],
    "Rizzo the Rat": [],
    "Robin the Frog": [],
    "Camilla the Chicken": [],
    "Dr. Teeth": [],
    "Floyd Pepper": [],
    "Janice": [],
    "Zoot": [],
    "Lips": [],
    "Lew Zealand": [],
    "Crazy Harry": [],
    "Sweetums": [],
    "Uncle Deadly": [],
    "Link Hogthrob": ["flight", "pilot"],
    "Dr. Julius Strangepork": [],
    "Marvin Suggs": [],
    "Mahna Mahna": [],
    "Bobo the Bear": [],
    "Clifford": [],
    "Walter": [],
    "Constantine": [],
    "Johnny Fiama": [],
    "Sal Minella": [],
    "Spa'am": [],
    "Bean Bunny": [],
    "Beauregard": [],
    "Thog": ["giants", "giant-sized"],
    "Big Mean Carl": [],
    "Doglion": [],
    "Seymour": [],
    "The Newsman": [],
    "Pops": [],
    "Hilda": [],
    "Annie Sue": [],
    "Big Bird": ["flight", "natural-flight", "giants", "giant-sized"],
    "Mr. Snuffleupagus": [],
    "Cookie Monster": [],
    "Elmo": [],
    "Oscar the Grouch": [],
    "Grover": ["flight", "natural-flight"],
    "The Count": ["psychic", "mind-control"],
    "Bert": [],
    "Ernie": [],
    "Abby Cadabby": ["flight", "natural-flight", "magic", "spellcaster", "teleport", "self-teleport"],
    "Zoe": [],
    "Rosita": [],
    "Telly Monster": [],
    "Herry Monster": [],
    "Prairie Dawn": [],
    "Baby Bear": [],
    "Curly Bear": [],
    "Two-Headed Monster": [],
    "Guy Smiley": [],
    "Mr. Johnson": [],
    "Slimey the Worm": [],
    "Honkers": [],
    "Murray Monster": [],
    "Frazzle": [],
    "Gladys the Cow": [],
    "Sherlock Hemlock": [],
    "Roosevelt Franklin": [],
    "Barkley": [],
    "Hoots the Owl": ["flight", "natural-flight"],
    "Little Bird": ["flight", "natural-flight"],
    "Bernice": [],
    "Forgetful Jones": [],
    "Ji-Young": [],
    "Lefty the Salesman": [],
    "The Amazing Mumford": ["magic", "spellcaster"],
    "Grundgetta": [],
    "Bruno the Trashman": [],
    "Gobo Fraggle": [],
    "Wembley Fraggle": [],
    "Boober Fraggle": [],
    "Mokey Fraggle": [],
    "Red Fraggle": [],
    "Uncle Traveling Matt": [],
    "Sprocket": [],
    "Doc": [],
    "Junior Gorg": ["giants", "giant-sized"],
    "Pa Gorg": ["giants", "giant-sized"],
    "Ma Gorg": ["giants", "giant-sized"],
    "Cotterpin Doozer": [],
    "Marjory the Trash Heap": ["magic", "spellcaster", "psychic", "telepathy", "teleport", "teleports-others"],
    "Philo and Gunge": [],
    "Cantus": ["magic", "spellcaster"],
    "Emmet Otter": [],
    "Ma Otter": [],
  }),
  games: Object.freeze({
    "Mario": ["flight", "natural-flight", "fire", "fire-control", "ice", "ice-control", "giants", "size-change"],
    "Luigi": ["fire", "fire-control", "tech", "gadgets"],
    "Princess Peach": ["flight", "natural-flight", "healing", "heals-others"],
    "Bowser": ["flight", "natural-flight", "magic", "spellcaster", "fire", "fire-control", "electric", "electric-control", "teleport", "self-teleport", "giants", "size-change"],
    "Yoshi": ["flight", "natural-flight", "fire", "fire-control"],
    "Toad": ["fire", "fire-control"],
    "Donkey Kong": [],
    "Diddy Kong": ["flight", "powered-flight"],
    "Link": ["flight", "mount", "magic", "spellcaster", "aquatic", "swimmer", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control", "teleport", "self-teleport"],
    "Zelda": ["magic", "spellcaster", "psychic", "telepathy", "teleport", "self-teleport"],
    "Ganondorf": ["flight", "natural-flight", "magic", "spellcaster", "electric", "electric-control", "teleport", "self-teleport"],
    "Samus Aran": ["flight", "pilot", "ice", "ice-control", "electric", "electric-weapon", "tech", "powered-armor"],
    "Kirby": ["flight", "natural-flight", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control"],
    "King Dedede": ["flight", "natural-flight", "giants", "size-change"],
    "Meta Knight": ["flight", "natural-flight", "teleport", "self-teleport"],
    "Pikachu": ["electric", "electric-control"],
    "Charizard": ["flight", "natural-flight", "fire", "fire-control"],
    "Mewtwo": ["flight", "natural-flight", "psychic", "telepathy", "telekinesis", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Ash Ketchum": [],
    "Professor Oak": [],
    "Jigglypuff": [],
    "Fox McCloud": ["flight", "pilot", "tech", "gadgets"],
    "Falco Lombardi": ["flight", "pilot", "tech", "gadgets"],
    "Captain Falcon": [],
    "Ness": ["psychic", "telepathy", "telekinesis", "fire", "fire-control", "electric", "electric-control", "teleport", "self-teleport", "healing", "self-regeneration", "heals-others"],
    "Marth": [],
    "Sonic the Hedgehog": ["flight", "natural-flight", "teleport", "self-teleport"],
    "Tails": ["flight", "natural-flight", "tech", "gadgets", "inventor"],
    "Knuckles": ["flight", "glide"],
    "Dr. Eggman": ["flight", "pilot", "tech", "gadgets", "inventor"],
    "Shadow the Hedgehog": ["teleport", "self-teleport"],
    "Amy Rose": [],
    "Master Chief": ["flight", "pilot", "tech", "powered-armor"],
    "Cortana": ["tech", "robot-or-ai"],
    "Arbiter": ["tech", "gadgets", "stealth", "invisibility"],
    "Marcus Fenix": [],
    "Kratos": ["flight", "glide", "magic", "spellcaster", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control"],
    "Atreus": ["magic", "spellcaster", "electric", "electric-control"],
    "Nathan Drake": [],
    "Sully": [],
    "Joel Miller": ["stealth", "infiltration"],
    "Ellie": ["stealth", "infiltration"],
    "Aloy": ["flight", "mount", "fire", "fire-weapon", "ice", "ice-weapon", "electric", "electric-weapon", "tech", "gadgets", "stealth", "infiltration"],
    "Ratchet": ["flight", "pilot", "tech", "gadgets", "inventor"],
    "Clank": ["flight", "glide", "tech", "robot-or-ai", "giants", "size-change"],
    "Sly Cooper": ["stealth", "invisibility", "infiltration"],
    "Crash Bandicoot": ["flight", "pilot"],
    "Dr. Neo Cortex": ["flight", "powered-flight", "tech", "gadgets", "inventor"],
    "Spyro": ["flight", "glide", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control"],
    "Lara Croft": ["stealth", "infiltration"],
    "Solid Snake": ["stealth", "infiltration"],
    "Big Boss": ["stealth", "infiltration"],
    "Raiden": ["tech", "cyborg", "stealth", "infiltration"],
    "Sam Fisher": ["stealth", "infiltration"],
    "Ezio Auditore": ["flight", "pilot", "stealth", "infiltration"],
    "Altaïr": ["stealth", "infiltration"],
    "Geralt of Rivia": ["magic", "spellcaster", "psychic", "mind-control", "fire", "fire-control"],
    "Yennefer": ["magic", "spellcaster", "teleport", "portals"],
    "Ciri": ["magic", "spellcaster", "teleport", "self-teleport"],
    "Dovahkiin": ["flight", "mount", "magic", "spellcaster", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control", "stealth", "infiltration", "healing", "heals-others"],
    "Alduin": ["flight", "natural-flight", "magic", "innate-magic", "fire", "fire-control", "ice", "ice-control", "giants", "giant-sized"],
    "Commander Shepard": ["psychic", "telekinesis", "fire", "fire-weapon", "tech", "cyborg", "stealth", "invisibility"],
    "Garrus Vakarian": ["tech", "gadgets"],
    "Mordin Solus": [],
    "GLaDOS": ["tech", "robot-or-ai"],
    "Chell": ["tech", "gadgets", "teleport", "portals"],
    "Gordon Freeman": ["tech", "powered-armor", "gadgets"],
    "Alyx Vance": ["tech", "gadgets"],
    "Doomguy": ["fire", "fire-weapon", "tech", "powered-armor"],
    "Duke Nukem": ["flight", "powered-flight", "ice", "ice-weapon"],
    "Pac-Man": [],
    "Blinky": [],
    "Ms. Pac-Man": [],
    "Q*bert": [],
    "Wreck-It Ralph": [],
    "Mega Man": ["fire", "fire-weapon", "ice", "ice-weapon", "electric", "electric-weapon", "tech", "robot-or-ai"],
    "Dr. Wily": ["tech", "inventor", "teleport", "self-teleport"],
    "Dr. Light": ["tech", "inventor"],
    "Ryu": ["fire", "fire-control", "teleport", "self-teleport"],
    "Chun-Li": [],
    "M. Bison": ["flight", "natural-flight", "psychic", "mind-control", "teleport", "self-teleport"],
    "Guile": ["flight", "pilot"],
    "Scorpion": ["fire", "fire-control", "teleport", "self-teleport"],
    "Sub-Zero": ["ice", "ice-control"],
    "Raiden (MK)": ["flight", "natural-flight", "electric", "electric-control", "teleport", "self-teleport"],
    "Liu Kang": ["fire", "fire-control"],
    "Jin Kazama": ["flight", "natural-flight"],
    "Heihachi Mishima": [],
    "Cloud Strife": ["magic", "spellcaster"],
    "Sephiroth": ["flight", "natural-flight", "magic", "spellcaster", "teleport", "self-teleport"],
    "Tifa Lockhart": [],
    "Aerith Gainsborough": ["magic", "spellcaster", "healing", "heals-others"],
    "Sora": ["flight", "glide", "magic", "spellcaster", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control", "teleport", "self-teleport", "magical-teleport", "healing", "self-regeneration", "heals-others"],
    "Chrono": ["magic", "spellcaster", "electric", "electric-control", "healing", "heals-others"],
    "Dante": ["flight", "natural-flight", "fire", "fire-weapon", "electric", "electric-control", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Leon S. Kennedy": [],
    "Jill Valentine": [],
    "Albert Wesker": ["healing", "self-regeneration"],
    "Pyramid Head": [],
    "Steve": ["flight", "glide"],
    "Creeper": ["stealth", "infiltration"],
    "Calamity Ganon": ["magic", "spellcaster", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control", "tech", "robot-or-ai", "giants", "giant-sized"],
    "Isabelle": [],
    "Tom Nook": [],
    "Rayman": ["flight", "glide"],
    "Ezreal": ["magic", "spellcaster", "teleport", "self-teleport"],
    "Jinx": ["tech", "gadgets", "inventor"],
    "Tracer": ["tech", "gadgets", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Winston": ["electric", "electric-weapon", "tech", "inventor"],
    "Reinhardt": ["fire", "fire-control", "tech", "powered-armor"],
    "Illidan Stormrage": ["flight", "natural-flight", "magic", "spellcaster", "fire", "fire-control"],
    "Arthas Menethil": ["magic", "spellcaster", "ice", "ice-control", "teleport", "magical-teleport", "healing", "heals-others"],
    "Thrall": ["magic", "spellcaster", "electric", "electric-control", "healing", "self-regeneration"],
    "Jim Raynor": ["tech", "powered-armor"],
    "Sarah Kerrigan": ["psychic", "telepathy", "telekinesis", "stealth", "invisibility", "healing", "self-regeneration"],
    "Widowmaker": [],
    "Agent 47": ["stealth", "infiltration"],
    "Bayonetta": ["flight", "natural-flight", "magic", "spellcaster"],
    "Ken Masters": ["fire", "fire-control"],
    "Akuma": ["aquatic", "swimmer", "fire", "fire-control", "teleport", "self-teleport"],
    "Cammy": ["tech", "gadgets", "stealth", "infiltration"],
    "Zangief": [],
    "Dhalsim": ["flight", "glide", "magic", "spellcaster", "psychic", "telekinesis", "fire", "fire-control", "teleport", "self-teleport"],
    "Sagat": [],
    "Blanka": ["electric", "electric-control"],
    "Sakura Kasugano": [],
    "Johnny Cage": ["magic", "spellcaster"],
    "Kitana": ["flight", "glide", "magic", "spellcaster", "teleport", "self-teleport"],
    "Kano": ["fire", "fire-weapon", "tech", "cyborg"],
    "Sonya Blade": ["tech", "gadgets"],
    "Jax": ["tech", "cyborg"],
    "Shang Tsung": ["magic", "spellcaster", "fire", "fire-control", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Goro": ["fire", "fire-control", "giants", "giant-sized"],
    "Shao Kahn": ["magic", "spellcaster", "psychic", "telekinesis", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Motaro": ["teleport", "self-teleport"],
    "Wario": ["flight", "powered-flight", "fire", "fire-weapon"],
    "Spawn": ["flight", "powered-flight", "magic", "innate-magic", "psychic", "mind-control", "fire", "fire-control", "stealth", "invisibility", "teleport", "self-teleport", "healing", "self-regeneration"],
  }),
  pokemon: Object.freeze({
    "Bulbasaur": [],
    "Ivysaur": [],
    "Venusaur": [],
    "Charmander": ["fire", "fire-control"],
    "Charmeleon": ["fire", "fire-control"],
    "Charizard": ["flight", "natural-flight", "fire", "fire-control"],
    "Squirtle": ["aquatic", "swimmer", "ice", "ice-control"],
    "Wartortle": ["aquatic", "swimmer", "ice", "ice-control"],
    "Blastoise": ["aquatic", "swimmer", "ice", "ice-control"],
    "Caterpie": [],
    "Metapod": [],
    "Butterfree": ["flight", "natural-flight", "psychic", "telekinesis", "teleport", "self-teleport"],
    "Weedle": [],
    "Kakuna": [],
    "Beedrill": ["flight", "natural-flight"],
    "Pidgey": ["flight", "natural-flight"],
    "Pidgeotto": ["flight", "natural-flight"],
    "Pidgeot": ["flight", "natural-flight"],
    "Rattata": ["ice", "ice-control", "electric", "electric-control"],
    "Raticate": ["ice", "ice-control", "electric", "electric-control"],
    "Spearow": ["flight", "natural-flight"],
    "Fearow": ["flight", "natural-flight"],
    "Ekans": ["stealth", "infiltration"],
    "Arbok": [],
    "Pikachu": ["electric", "electric-control"],
    "Raichu": ["electric", "electric-control"],
    "Sandshrew": [],
    "Sandslash": [],
    "Nidoran♀": ["ice", "ice-control", "electric", "electric-control"],
    "Nidorina": ["ice", "ice-control", "electric", "electric-control"],
    "Nidoqueen": ["aquatic", "swimmer", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control"],
    "Nidoran♂": ["ice", "ice-control", "electric", "electric-control"],
    "Nidorino": ["ice", "ice-control", "electric", "electric-control"],
    "Nidoking": ["aquatic", "swimmer", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control"],
    "Clefairy": ["psychic", "telekinesis", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control", "teleport", "self-teleport"],
    "Clefable": ["psychic", "telekinesis", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control", "teleport", "self-teleport"],
    "Vulpix": ["fire", "fire-control"],
    "Ninetales": ["magic", "spellcaster", "psychic", "mind-control", "fire", "fire-control"],
    "Jigglypuff": ["psychic", "telekinesis", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control", "teleport", "self-teleport"],
    "Wigglytuff": ["psychic", "telekinesis", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control", "teleport", "self-teleport"],
    "Zubat": ["flight", "natural-flight"],
    "Golbat": ["flight", "natural-flight"],
    "Oddish": [],
    "Gloom": [],
    "Vileplume": [],
    "Paras": [],
    "Parasect": [],
    "Venonat": ["psychic", "telekinesis"],
    "Venomoth": ["flight", "natural-flight", "psychic", "telekinesis", "teleport", "self-teleport"],
    "Diglett": [],
    "Dugtrio": [],
    "Meowth": ["electric", "electric-control"],
    "Persian": ["electric", "electric-control"],
    "Psyduck": ["psychic", "telekinesis", "aquatic", "swimmer", "ice", "ice-control"],
    "Golduck": ["psychic", "telekinesis", "aquatic", "swimmer", "ice", "ice-control"],
    "Mankey": ["electric", "electric-control"],
    "Primeape": ["electric", "electric-control"],
    "Growlithe": ["fire", "fire-control"],
    "Arcanine": ["fire", "fire-control", "teleport", "self-teleport"],
    "Poliwag": ["psychic", "telekinesis", "mind-control", "aquatic", "swimmer", "ice", "ice-control"],
    "Poliwhirl": ["psychic", "telekinesis", "mind-control", "aquatic", "swimmer", "ice", "ice-control"],
    "Poliwrath": ["psychic", "telekinesis", "mind-control", "aquatic", "swimmer", "ice", "ice-control"],
    "Abra": ["psychic", "telekinesis", "electric", "electric-control", "teleport", "self-teleport"],
    "Kadabra": ["psychic", "telekinesis", "electric", "electric-control", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Alakazam": ["psychic", "telepathy", "telekinesis", "electric", "electric-control", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Machop": ["fire", "fire-control"],
    "Machoke": ["fire", "fire-control"],
    "Machamp": ["fire", "fire-control"],
    "Bellsprout": [],
    "Weepinbell": [],
    "Victreebel": [],
    "Tentacool": ["aquatic", "swimmer", "ice", "ice-control"],
    "Tentacruel": ["aquatic", "swimmer", "ice", "ice-control"],
    "Geodude": ["fire", "fire-control"],
    "Graveler": ["fire", "fire-control"],
    "Golem": ["fire", "fire-control"],
    "Ponyta": ["fire", "fire-control"],
    "Rapidash": ["fire", "fire-control"],
    "Slowpoke": ["psychic", "telekinesis", "aquatic", "swimmer", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control", "teleport", "self-teleport"],
    "Slowbro": ["psychic", "telekinesis", "aquatic", "swimmer", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control", "teleport", "self-teleport"],
    "Magnemite": ["flight", "natural-flight", "electric", "electric-control", "teleport", "self-teleport"],
    "Magneton": ["flight", "natural-flight", "electric", "electric-control", "teleport", "self-teleport"],
    "Farfetch'd": ["flight", "natural-flight"],
    "Doduo": ["flight", "natural-flight"],
    "Dodrio": ["flight", "natural-flight"],
    "Seel": ["aquatic", "swimmer", "ice", "ice-control"],
    "Dewgong": ["aquatic", "swimmer", "ice", "ice-control"],
    "Grimer": ["fire", "fire-control", "electric", "electric-control"],
    "Muk": ["fire", "fire-control", "electric", "electric-control"],
    "Shellder": ["aquatic", "swimmer", "ice", "ice-control", "teleport", "self-teleport"],
    "Cloyster": ["aquatic", "swimmer", "ice", "ice-control", "teleport", "self-teleport"],
    "Gastly": ["flight", "natural-flight", "psychic", "telekinesis", "mind-control", "electric", "electric-control", "stealth", "invisibility", "infiltration"],
    "Haunter": ["flight", "natural-flight", "psychic", "telekinesis", "mind-control", "electric", "electric-control", "stealth", "infiltration"],
    "Gengar": ["flight", "natural-flight", "psychic", "telekinesis", "mind-control", "electric", "electric-control", "stealth", "infiltration", "teleport", "self-teleport", "dimensional-transport"],
    "Onix": ["giants", "giant-sized"],
    "Drowzee": ["psychic", "telekinesis", "electric", "electric-control", "teleport", "self-teleport"],
    "Hypno": ["psychic", "telekinesis", "electric", "electric-control", "teleport", "self-teleport"],
    "Krabby": ["aquatic", "swimmer", "ice", "ice-control"],
    "Kingler": ["aquatic", "swimmer", "ice", "ice-control"],
    "Voltorb": ["electric", "electric-control", "teleport", "self-teleport"],
    "Electrode": ["electric", "electric-control", "teleport", "self-teleport"],
    "Exeggcute": ["psychic", "telepathy", "telekinesis", "teleport", "self-teleport"],
    "Exeggutor": ["psychic", "telekinesis", "teleport", "self-teleport"],
    "Cubone": ["fire", "fire-control", "ice", "ice-control"],
    "Marowak": ["fire", "fire-control", "ice", "ice-control"],
    "Hitmonlee": [],
    "Hitmonchan": ["fire", "fire-control", "ice", "ice-control", "electric", "electric-control"],
    "Lickitung": ["aquatic", "swimmer", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control"],
    "Koffing": ["flight", "natural-flight", "fire", "fire-control", "electric", "electric-control"],
    "Weezing": ["flight", "natural-flight", "fire", "fire-control", "electric", "electric-control"],
    "Rhyhorn": ["fire", "fire-control", "electric", "electric-control"],
    "Rhydon": ["aquatic", "swimmer", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control"],
    "Chansey": ["psychic", "telekinesis", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control", "teleport", "self-teleport", "healing", "self-regeneration", "heals-others"],
    "Tangela": [],
    "Kangaskhan": ["aquatic", "swimmer", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control"],
    "Horsea": ["aquatic", "swimmer", "ice", "ice-control"],
    "Seadra": ["aquatic", "swimmer", "ice", "ice-control"],
    "Goldeen": ["aquatic", "swimmer", "ice", "ice-control"],
    "Seaking": ["aquatic", "swimmer", "ice", "ice-control"],
    "Staryu": ["psychic", "telekinesis", "aquatic", "swimmer", "ice", "ice-control", "electric", "electric-control", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Starmie": ["psychic", "telekinesis", "aquatic", "swimmer", "ice", "ice-control", "electric", "electric-control", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Mr. Mime": ["psychic", "telekinesis", "electric", "electric-control", "teleport", "self-teleport"],
    "Scyther": ["flight", "natural-flight"],
    "Jynx": ["psychic", "telekinesis", "ice", "ice-control", "teleport", "self-teleport"],
    "Electabuzz": ["psychic", "telekinesis", "electric", "electric-control", "teleport", "self-teleport"],
    "Magmar": ["psychic", "telekinesis", "fire", "fire-control", "teleport", "self-teleport"],
    "Pinsir": [],
    "Tauros": ["fire", "fire-control", "ice", "ice-control", "electric", "electric-control"],
    "Magikarp": ["aquatic", "swimmer"],
    "Gyarados": ["aquatic", "swimmer", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control", "giants", "giant-sized"],
    "Lapras": ["psychic", "telepathy", "aquatic", "swimmer", "ice", "ice-control", "electric", "electric-control"],
    "Ditto": [],
    "Eevee": [],
    "Vaporeon": ["aquatic", "swimmer", "ice", "ice-control", "stealth", "invisibility"],
    "Jolteon": ["electric", "electric-control"],
    "Flareon": ["fire", "fire-control"],
    "Porygon": ["psychic", "telekinesis", "ice", "ice-control", "electric", "electric-control", "tech", "robot-or-ai", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Omanyte": ["aquatic", "swimmer", "ice", "ice-control"],
    "Omastar": ["aquatic", "swimmer", "ice", "ice-control"],
    "Kabuto": ["aquatic", "swimmer", "ice", "ice-control"],
    "Kabutops": ["aquatic", "swimmer", "ice", "ice-control"],
    "Aerodactyl": ["flight", "natural-flight", "fire", "fire-control"],
    "Snorlax": ["psychic", "telekinesis", "aquatic", "swimmer", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control"],
    "Articuno": ["flight", "natural-flight", "ice", "ice-control"],
    "Zapdos": ["flight", "natural-flight", "electric", "electric-control"],
    "Moltres": ["flight", "natural-flight", "fire", "fire-control"],
    "Dratini": ["aquatic", "swimmer", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control"],
    "Dragonair": ["flight", "natural-flight", "aquatic", "swimmer", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control"],
    "Dragonite": ["flight", "natural-flight", "aquatic", "swimmer", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control"],
    "Mewtwo": ["flight", "natural-flight", "psychic", "telepathy", "telekinesis", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Mew": ["flight", "natural-flight", "psychic", "telekinesis", "aquatic", "swimmer", "fire", "fire-control", "ice", "ice-control", "electric", "electric-control", "stealth", "invisibility", "teleport", "self-teleport", "healing", "self-regeneration", "heals-others"],
  }),
  starwars: Object.freeze({
    "Luke Skywalker": ["flight", "pilot", "psychic", "telekinesis", "mind-control", "stealth", "infiltration"],
    "Yoda": ["psychic", "telekinesis"],
    "Obi-Wan Kenobi": ["flight", "pilot", "psychic", "mind-control", "stealth", "infiltration"],
    "Anakin Skywalker": ["flight", "pilot", "psychic", "telekinesis", "tech", "inventor"],
    "Mace Windu": ["psychic", "telekinesis", "mind-control"],
    "Qui-Gon Jinn": ["psychic", "mind-control"],
    "Ahsoka Tano": ["flight", "pilot", "psychic", "telepathy", "telekinesis", "stealth", "infiltration"],
    "Plo Koon": ["flight", "pilot", "psychic", "telekinesis"],
    "Kit Fisto": ["psychic", "telekinesis", "aquatic", "water-breathing", "swimmer"],
    "Aayla Secura": ["psychic", "telekinesis"],
    "Kanan Jarrus": ["flight", "pilot", "psychic", "telekinesis", "mind-control"],
    "Ezra Bridger": ["flight", "pilot", "psychic", "telepathy", "telekinesis", "stealth", "infiltration", "teleport", "portals"],
    "Cal Kestis": ["psychic", "telekinesis", "mind-control"],
    "Grogu": ["psychic", "telekinesis", "healing", "heals-others"],
    "Rey": ["flight", "pilot", "psychic", "telekinesis", "mind-control", "electric", "electric-control", "healing", "heals-others"],
    "Kylo Ren": ["flight", "pilot", "psychic", "telepathy", "telekinesis", "healing", "heals-others"],
    "Leia Organa": ["flight", "natural-flight", "psychic", "telekinesis", "stealth", "infiltration"],
    "Padmé Amidala": ["stealth", "infiltration"],
    "Darth Vader": ["flight", "pilot", "magic", "innate-magic", "psychic", "telekinesis", "tech", "cyborg"],
    "Emperor Palpatine": ["psychic", "telekinesis", "electric", "electric-control"],
    "Darth Maul": ["flight", "pilot", "psychic", "telepathy", "telekinesis", "tech", "cyborg"],
    "Count Dooku": ["flight", "pilot", "psychic", "telekinesis", "electric", "electric-control"],
    "General Grievous": ["flight", "pilot", "tech", "cyborg"],
    "Asajj Ventress": ["flight", "pilot", "psychic", "telekinesis", "stealth", "invisibility", "infiltration"],
    "Savage Opress": ["flight", "pilot", "psychic", "telekinesis"],
    "Grand Inquisitor": ["flight", "pilot", "psychic", "telekinesis", "mind-control"],
    "Reva": ["psychic", "telepathy", "telekinesis"],
    "Supreme Leader Snoke": ["psychic", "telepathy", "telekinesis", "electric", "electric-control"],
    "Han Solo": ["flight", "pilot", "stealth", "infiltration"],
    "Chewbacca": ["flight", "pilot"],
    "Lando Calrissian": ["flight", "pilot", "stealth", "infiltration"],
    "Wedge Antilles": ["flight", "pilot"],
    "Nien Nunb": ["flight", "pilot"],
    "Admiral Ackbar": ["aquatic", "water-breathing", "swimmer"],
    "Mon Mothma": [],
    "Bail Organa": [],
    "Jyn Erso": ["stealth", "infiltration"],
    "Cassian Andor": ["flight", "pilot", "stealth", "infiltration"],
    "K-2SO": ["flight", "pilot", "tech", "robot-or-ai", "stealth", "infiltration"],
    "Chirrut Îmwe": [],
    "Baze Malbus": [],
    "Saw Gerrera": [],
    "Hera Syndulla": ["flight", "pilot"],
    "Sabine Wren": ["flight", "pilot", "psychic", "telekinesis", "tech", "gadgets", "stealth", "infiltration"],
    "Zeb Orrelios": [],
    "Chopper": ["tech", "robot-or-ai"],
    "Poe Dameron": ["flight", "pilot"],
    "Finn": ["stealth", "infiltration"],
    "Rose Tico": ["stealth", "infiltration"],
    "Admiral Holdo": ["flight", "pilot"],
    "Maz Kanata": [],
    "R2-D2": ["flight", "powered-flight", "tech", "robot-or-ai"],
    "C-3PO": ["tech", "robot-or-ai"],
    "BB-8": ["tech", "robot-or-ai"],
    "IG-11": ["tech", "robot-or-ai", "healing", "heals-others"],
    "Gonk Droid": ["tech", "robot-or-ai"],
    "Battle Droid": ["tech", "robot-or-ai"],
    "Droideka": ["tech", "robot-or-ai"],
    "Grand Moff Tarkin": [],
    "Grand Admiral Thrawn": [],
    "Director Krennic": [],
    "Moff Gideon": ["flight", "pilot", "tech", "powered-armor"],
    "Stormtrooper": [],
    "Death Trooper": ["tech", "powered-armor"],
    "Captain Phasma": [],
    "General Hux": [],
    "Boba Fett": ["flight", "powered-flight", "pilot", "fire", "fire-weapon", "tech", "gadgets", "stealth", "infiltration"],
    "Jango Fett": ["flight", "powered-flight", "pilot", "fire", "fire-weapon", "tech", "gadgets"],
    "The Mandalorian": ["flight", "powered-flight", "pilot", "fire", "fire-weapon", "tech", "gadgets", "stealth", "infiltration"],
    "Bo-Katan Kryze": ["flight", "powered-flight", "tech", "gadgets"],
    "Cad Bane": ["flight", "powered-flight", "pilot", "fire", "fire-weapon", "tech", "gadgets", "stealth", "infiltration"],
    "Fennec Shand": ["stealth", "infiltration"],
    "Aurra Sing": [],
    "Bossk": ["flight", "pilot", "healing", "self-regeneration"],
    "IG-88": ["tech", "robot-or-ai"],
    "Greedo": [],
    "Cara Dune": [],
    "Cobb Vanth": ["flight", "powered-flight", "tech", "powered-armor"],
    "Greef Karga": [],
    "Kuiil": ["tech", "inventor"],
    "Migs Mayfeld": ["stealth", "infiltration"],
    "Captain Rex": ["tech", "gadgets"],
    "Commander Cody": [],
    "Hunter": [],
    "Wrecker": [],
    "Tech": ["flight", "pilot", "tech", "gadgets", "inventor"],
    "Crosshair": [],
    "Omega": ["flight", "pilot"],
    "Qi'ra": [],
    "Tobias Beckett": [],
    "Dryden Vos": [],
    "Enfys Nest": ["flight", "mount", "electric", "electric-weapon"],
    "Jabba the Hutt": ["giants", "giant-sized"],
    "Rancor": ["giants", "giant-sized"],
    "Wampa": ["giants", "giant-sized"],
    "Wicket": [],
    "Jar Jar Binks": ["aquatic", "water-breathing", "swimmer"],
    "Watto": ["flight", "natural-flight"],
    "Abeloth": ["psychic", "telekinesis", "mind-control", "electric", "electric-control", "healing", "self-regeneration"],
    "The Father": ["flight", "natural-flight", "psychic", "telekinesis", "mind-control", "teleport", "self-teleport"],
    "The Son": ["flight", "natural-flight", "psychic", "telekinesis", "electric", "electric-control", "stealth", "infiltration"],
    "The Daughter": ["flight", "natural-flight", "psychic", "telekinesis", "healing", "heals-others"],
    "Darth Revan": ["electric", "electric-control", "tech", "gadgets", "healing", "heals-others"],
    "Darth Bane": ["magic", "spellcaster", "psychic", "telekinesis", "electric", "electric-control"],
    "Darth Plagueis": ["magic", "spellcaster", "psychic", "telekinesis", "electric", "electric-control", "stealth", "infiltration", "healing", "heals-others"],
    "Darth Nihilus": ["psychic", "telekinesis"],
    "Exar Kun": ["magic", "spellcaster", "psychic", "telekinesis", "mind-control", "tech", "inventor"],
    "Starkiller": ["flight", "pilot", "psychic", "telekinesis", "mind-control", "electric", "electric-control", "tech", "gadgets", "stealth", "infiltration"],
  }),
  dc: Object.freeze({
    "Superman": ["flight", "natural-flight", "ice", "ice-control", "healing", "self-regeneration"],
    "Batman": ["flight", "pilot", "tech", "gadgets", "inventor", "stealth", "infiltration"],
    "Wonder Woman": ["flight", "natural-flight", "magic", "magic-item", "psychic", "telepathy", "electric", "electric-control", "electric-weapon", "stealth", "invisibility", "healing", "self-regeneration"],
    "The Flash (Barry Allen)": ["healing", "self-regeneration"],
    "The Flash (Wally West)": ["healing", "self-regeneration"],
    "Green Lantern (Hal Jordan)": ["flight", "powered-flight", "tech", "gadgets", "healing", "self-regeneration", "heals-others"],
    "Green Lantern (John Stewart)": ["flight", "powered-flight", "tech", "gadgets"],
    "Aquaman": ["magic", "magic-item", "psychic", "telepathy", "aquatic", "water-breathing", "swimmer", "electric", "electric-control", "electric-weapon"],
    "Mera": ["magic", "spellcaster", "aquatic", "water-breathing", "water-control"],
    "Cyborg": ["flight", "powered-flight", "tech", "cyborg", "teleport", "portals", "healing", "self-regeneration"],
    "Martian Manhunter": ["flight", "natural-flight", "psychic", "telepathy", "stealth", "invisibility", "healing", "self-regeneration"],
    "Shazam": ["flight", "natural-flight", "magic", "spellcaster", "fire", "fire-control", "electric", "electric-control", "teleport", "self-teleport", "magical-teleport", "healing", "self-regeneration"],
    "Black Adam": ["flight", "natural-flight", "magic", "spellcaster", "electric", "electric-control", "teleport", "self-teleport", "magical-teleport", "healing", "heals-others"],
    "Green Arrow": ["flight", "pilot", "tech", "gadgets"],
    "Black Canary": ["flight", "glide", "stealth", "infiltration"],
    "Hawkgirl": ["flight", "powered-flight", "healing", "self-regeneration"],
    "Hawkman": ["flight", "powered-flight", "tech", "gadgets", "healing", "self-regeneration"],
    "Zatanna": ["magic", "spellcaster", "psychic", "mind-control", "aquatic", "water-control", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Doctor Fate": ["flight", "powered-flight", "magic", "spellcaster", "magic-item", "teleport", "self-teleport"],
    "John Constantine": ["magic", "spellcaster", "teleport", "self-teleport", "magical-teleport", "healing", "self-regeneration"],
    "Swamp Thing": ["fire", "fire-control", "teleport", "self-teleport", "healing", "self-regeneration", "giants", "giant-sized", "size-change"],
    "The Atom (Ray Palmer)": ["flight", "glide", "tech", "gadgets", "inventor", "stealth", "infiltration", "teleport", "self-teleport", "digital-manifestation"],
    "Firestorm": ["flight", "natural-flight", "psychic", "telepathy", "fire", "fire-control", "healing", "self-regeneration"],
    "Plastic Man": ["stealth", "infiltration", "healing", "self-regeneration", "giants", "giant-sized", "size-change"],
    "Mister Miracle": ["flight", "powered-flight", "electric", "electric-weapon", "tech", "gadgets", "teleport", "portals", "healing", "self-regeneration"],
    "Big Barda": ["flight", "powered-flight", "tech", "powered-armor", "gadgets", "teleport", "portals"],
    "Booster Gold": ["flight", "powered-flight", "tech", "powered-armor"],
    "Blue Beetle (Jaime Reyes)": ["flight", "powered-flight", "electric", "electric-weapon", "tech", "powered-armor", "teleport", "self-teleport", "dimensional-transport"],
    "Red Tornado": ["flight", "natural-flight", "tech", "robot-or-ai", "healing", "self-regeneration"],
    "Captain Atom": ["flight", "natural-flight", "tech", "powered-armor", "healing", "self-regeneration", "heals-others"],
    "Vixen": ["flight", "natural-flight", "magic", "magic-item", "aquatic", "swimmer", "electric", "electric-control", "healing", "self-regeneration"],
    "Supergirl (Kara Zor-El)": ["flight", "natural-flight", "ice", "ice-control", "healing", "self-regeneration"],
    "Power Girl": ["flight", "natural-flight", "psychic", "telekinesis", "ice", "ice-control"],
    "Starfire": ["flight", "natural-flight"],
    "Raven": ["flight", "natural-flight", "magic", "spellcaster", "psychic", "telepathy", "teleport", "self-teleport", "healing", "heals-others"],
    "Beast Boy": ["flight", "natural-flight", "aquatic", "water-breathing", "swimmer", "healing", "self-regeneration", "giants", "size-change"],
    "Nightwing": ["flight", "glide", "psychic", "mind-control", "electric", "electric-weapon", "tech", "gadgets", "stealth", "infiltration"],
    "Robin (Damian Wayne)": ["flight", "glide", "tech", "gadgets"],
    "Red Robin (Tim Drake)": ["flight", "powered-flight", "tech", "gadgets"],
    "Red Hood": ["magic", "magic-item", "tech", "gadgets", "stealth", "infiltration"],
    "Batgirl (Barbara Gordon)": ["tech", "gadgets", "inventor", "stealth", "infiltration"],
    "Batwoman": ["flight", "glide", "electric", "electric-weapon", "tech", "gadgets", "stealth", "infiltration"],
    "Cassandra Cain": ["stealth", "infiltration"],
    "Catwoman": ["stealth", "infiltration"],
    "Harley Quinn": ["aquatic", "water-breathing"],
    "Huntress": ["stealth", "infiltration"],
    "Alfred Pennyworth": ["psychic", "telekinesis", "tech", "inventor", "stealth", "infiltration"],
    "Lucius Fox": ["tech", "inventor"],
    "Commissioner James Gordon": ["tech", "powered-armor"],
    "Joker": ["electric", "electric-weapon", "stealth", "infiltration", "healing", "self-regeneration"],
    "Lex Luthor": ["flight", "powered-flight", "tech", "powered-armor", "inventor"],
    "Darkseid": ["psychic", "telepathy", "telekinesis", "teleport", "portals", "healing", "self-regeneration", "giants", "giant-sized", "size-change"],
    "Doomsday": ["flight", "natural-flight", "teleport", "self-teleport", "dimensional-transport", "healing", "self-regeneration", "giants", "giant-sized"],
    "Brainiac": ["psychic", "telepathy", "telekinesis", "mind-control", "tech", "robot-or-ai", "healing", "self-regeneration"],
    "General Zod": ["flight", "natural-flight", "ice", "ice-control", "healing", "self-regeneration"],
    "Bizarro": ["flight", "natural-flight", "fire", "fire-control", "ice", "ice-control", "healing", "self-regeneration"],
    "Deathstroke": ["tech", "powered-armor", "gadgets", "healing", "self-regeneration"],
    "Reverse-Flash (Eobard Thawne)": ["psychic", "mind-control", "electric", "electric-control"],
    "Zoom (Hunter Zolomon)": ["electric", "electric-control"],
    "Sinestro": ["flight", "powered-flight", "psychic", "mind-control", "tech", "gadgets"],
    "Atrocitus": ["flight", "powered-flight", "magic", "spellcaster", "tech", "gadgets", "inventor"],
    "Larfleeze": ["flight", "powered-flight", "tech", "gadgets"],
    "Saint Walker": ["flight", "powered-flight", "tech", "gadgets", "healing", "heals-others"],
    "Black Manta": ["flight", "pilot", "aquatic", "swimmer", "electric", "electric-weapon", "tech", "powered-armor", "stealth", "infiltration"],
    "Ocean Master": ["aquatic", "water-breathing"],
    "Cheetah": ["magic", "innate-magic"],
    "Ares (DC)": ["magic", "spellcaster", "innate-magic", "psychic", "telekinesis", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Circe": ["magic", "spellcaster", "psychic", "mind-control", "fire", "fire-control", "stealth", "infiltration", "teleport", "self-teleport", "portals", "teleports-others"],
    "Giganta": ["magic", "innate-magic", "giants", "size-change"],
    "Solomon Grundy": ["healing", "self-regeneration"],
    "Poison Ivy": ["stealth", "infiltration"],
    "Mr. Freeze": ["ice", "ice-weapon", "tech", "powered-armor"],
    "Riddler": ["tech", "gadgets", "inventor"],
    "Penguin": ["flight", "powered-flight", "fire", "fire-weapon", "tech", "gadgets"],
    "Bane": ["healing", "self-regeneration"],
    "Ra's al Ghul": [],
    "Talia al Ghul": ["stealth", "infiltration"],
    "Scarecrow": [],
    "Clayface": ["stealth", "infiltration", "healing", "self-regeneration"],
    "Killer Croc": ["aquatic", "swimmer", "healing", "self-regeneration"],
    "Two-Face": [],
    "Deadshot": ["tech", "gadgets"],
    "Peacemaker": ["flight", "powered-flight", "pilot", "tech", "gadgets"],
    "Amanda Waller": [],
    "Superboy (Conner Kent)": ["flight", "natural-flight", "psychic", "telekinesis", "ice", "ice-control"],
    "Jon Kent": ["flight", "natural-flight", "ice", "ice-control", "electric", "electric-control", "healing", "self-regeneration"],
    "Krypto": ["flight", "natural-flight", "healing", "self-regeneration"],
    "Lobo": ["flight", "pilot", "tech", "inventor", "healing", "self-regeneration"],
    "Etrigan": ["magic", "spellcaster", "psychic", "telepathy", "fire", "fire-control", "ice", "ice-control", "healing", "self-regeneration"],
    "Trigon": ["magic", "spellcaster", "fire", "fire-control", "teleport", "portals", "teleports-others", "dimensional-transport", "healing", "self-regeneration", "giants", "giant-sized", "size-change"],
    "Anti-Monitor": ["flight", "natural-flight", "psychic", "mind-control", "teleport", "teleports-others", "dimensional-transport", "healing", "self-regeneration", "giants", "giant-sized", "size-change"],
    "The Spectre": ["flight", "natural-flight", "magic", "spellcaster", "psychic", "mind-control", "teleport", "self-teleport", "giants", "giant-sized", "size-change"],
    "Mister Mxyzptlk": ["magic", "spellcaster", "psychic", "mind-control", "stealth", "infiltration", "teleport", "self-teleport"],
    "Doctor Manhattan": ["flight", "natural-flight", "psychic", "telekinesis", "teleport", "self-teleport", "teleports-others", "healing", "self-regeneration", "giants", "size-change"],
    "Lucifer Morningstar": ["flight", "natural-flight", "magic", "spellcaster", "psychic", "telepathy", "telekinesis", "fire", "fire-control", "teleport", "self-teleport", "healing", "heals-others"],
    "Dream of the Endless": ["magic", "magic-item", "psychic", "mind-control", "teleport", "self-teleport"],
    "Death of the Endless": ["magic", "innate-magic"],
    "Perpetua": ["magic", "innate-magic", "teleport", "self-teleport", "teleports-others", "dimensional-transport", "giants", "giant-sized", "size-change"],
    "Static": ["flight", "powered-flight", "electric", "electric-control", "tech", "gadgets", "inventor", "healing", "self-regeneration"],
    "Black Lightning": ["electric", "electric-control", "tech", "gadgets"],
    "King Shark": ["magic", "innate-magic", "aquatic", "water-breathing", "healing", "self-regeneration"],
    "Killer Frost": ["flight", "natural-flight", "ice", "ice-control"],
    "Captain Cold": ["ice", "ice-weapon", "tech", "gadgets"],
    "Gorilla Grodd": ["psychic", "telepathy", "mind-control", "tech", "inventor"],
    "Kilowog": ["flight", "natural-flight", "psychic", "telepathy", "tech", "gadgets", "giants", "giant-sized"],
  }),
  lotr: Object.freeze({
    "Frodo Baggins": ["stealth", "invisibility"],
    "Samwise Gamgee": [],
    "Meriadoc Brandybuck": [],
    "Peregrin Took": [],
    "Bilbo Baggins": ["stealth", "invisibility"],
    "Gollum (Sméagol)": ["aquatic", "swimmer", "stealth", "infiltration"],
    "Gandalf": ["magic", "spellcaster", "magic-item", "fire", "fire-control"],
    "Saruman": ["magic", "spellcaster"],
    "Radagast": ["magic", "spellcaster"],
    "Aragorn": ["healing", "heals-others"],
    "Boromir": [],
    "Faramir": ["stealth", "infiltration"],
    "Denethor II": [],
    "Arwen Undómiel": [],
    "Elrond": ["magic", "magic-item", "healing", "heals-others"],
    "Galadriel": ["magic", "magic-item", "psychic", "telepathy"],
    "Celeborn": [],
    "Legolas": [],
    "Gimli": [],
    "Thranduil": [],
    "Glorfindel": [],
    "Círdan the Shipwright": [],
    "Gil-galad": [],
    "Celebrimbor": [],
    "Isildur": [],
    "Elendil": [],
    "Anárion": [],
    "Théoden": [],
    "Éowyn": [],
    "Éomer": [],
    "Gríma Wormtongue": [],
    "Treebeard": ["giants", "giant-sized"],
    "Quickbeam": [],
    "Sauron": ["magic", "spellcaster", "psychic", "telepathy"],
    "Witch-king of Angmar": ["flight", "mount", "magic", "spellcaster", "stealth", "invisibility"],
    "Khamûl the Easterling": ["flight", "mount", "stealth", "invisibility"],
    "Mouth of Sauron": ["magic", "spellcaster"],
    "Shelob": ["giants", "giant-sized"],
    "Durin's Bane": ["fire", "fire-control", "giants", "giant-sized"],
    "Smaug": ["flight", "natural-flight", "fire", "fire-control", "giants", "giant-sized"],
    "Gwaihir": ["flight", "natural-flight"],
    "Thorondor": ["flight", "natural-flight"],
    "Landroval": ["flight", "natural-flight"],
    "Thorin Oakenshield": [],
    "Balin": [],
    "Dwalin": [],
    "Dáin II Ironfoot": [],
    "Glóin": [],
    "Bard the Bowman": [],
    "Beorn": ["giants", "size-change"],
    "Azog": [],
    "Bolg": [],
    "Uglúk": [],
    "Shagrat": [],
    "Gorbag": [],
    "Troll Chieftain": [],
    "Morgoth (Melkor)": ["magic", "spellcaster", "fire", "fire-control", "giants", "giant-sized"],
    "Ungoliant": ["stealth", "infiltration", "giants", "size-change"],
    "Fëanor": [],
    "Fingolfin": [],
    "Finwë": [],
    "Finarfin": [],
    "Maedhros": [],
    "Maglor": [],
    "Celegorm": [],
    "Caranthir": [],
    "Curufin": [],
    "Amrod": [],
    "Amras": [],
    "Finrod Felagund": ["magic", "spellcaster"],
    "Turgon": [],
    "Aredhel": [],
    "Idril Celebrindal": [],
    "Tuor": [],
    "Eärendil": ["flight", "pilot"],
    "Elwing": ["flight", "natural-flight"],
    "Dior Eluchíl": [],
    "Lúthien Tinúviel": ["magic", "spellcaster", "stealth", "infiltration", "healing", "heals-others"],
    "Beren Erchamion": [],
    "Húrin Thalion": [],
    "Túrin Turambar": [],
    "Nienor Níniel": [],
    "Thingol": [],
    "Melian": ["magic", "spellcaster"],
    "Beleg Cúthalion": [],
    "Mablung": [],
    "Huan the Hound": [],
    "Carcharoth": ["giants", "giant-sized"],
    "Glaurung": ["psychic", "mind-control", "fire", "fire-control", "giants", "giant-sized"],
    "Ancalagon the Black": ["flight", "natural-flight", "fire", "fire-control", "giants", "giant-sized"],
    "Gothmog (Lord of Balrogs)": ["fire", "fire-control", "giants", "giant-sized"],
    "Ecthelion of the Fountain": [],
    "Ar-Pharazôn": [],
    "Tar-Míriel": [],
    "Amandil": [],
    "Tar-Palantir": [],
    "Tar-Aldarion": [],
    "Manwë": ["magic", "spellcaster"],
    "Varda (Elbereth)": ["magic", "spellcaster"],
    "Ulmo": ["magic", "spellcaster", "aquatic", "water-control"],
    "Aulë": ["magic", "spellcaster"],
    "Yavanna": ["magic", "spellcaster"],
    "Námo (Mandos)": ["magic", "spellcaster"],
    "Vairë": ["magic", "spellcaster"],
    "Irmo (Lórien)": ["magic", "spellcaster"],
    "Estë": ["magic", "spellcaster", "healing", "heals-others"],
    "Nienna": ["magic", "spellcaster", "healing", "heals-others"],
    "Oromë": ["magic", "magic-item"],
    "Vána": ["magic", "spellcaster"],
    "Tulkas": ["magic", "innate-magic"],
    "Nessa": [],
    "Ossë": ["magic", "spellcaster", "aquatic", "water-control"],
    "Uinen": ["magic", "spellcaster", "aquatic", "water-control"],
    "Arien": ["flight", "pilot", "fire", "fire-control"],
    "Tilion": ["flight", "pilot"],
  }),
  harrypotter: Object.freeze({
    "Harry Potter": ["flight", "powered-flight", "magic", "spellcaster", "stealth", "invisibility", "teleport", "self-teleport", "teleports-others"],
    "Hermione Granger": ["flight", "mount", "magic", "spellcaster", "fire", "fire-control", "stealth", "infiltration", "teleport", "self-teleport", "teleports-others"],
    "Ron Weasley": ["flight", "powered-flight", "magic", "spellcaster", "teleport", "self-teleport"],
    "Albus Dumbledore": ["magic", "spellcaster", "fire", "fire-control", "stealth", "invisibility", "teleport", "self-teleport", "teleports-others"],
    "Lord Voldemort": ["flight", "natural-flight", "magic", "spellcaster", "psychic", "telepathy", "mind-control", "stealth", "invisibility", "teleport", "self-teleport", "teleports-others"],
    "Severus Snape": ["flight", "natural-flight", "magic", "spellcaster", "psychic", "telepathy", "stealth", "infiltration", "teleport", "self-teleport", "healing", "heals-others"],
    "Minerva McGonagall": ["magic", "spellcaster"],
    "Rubeus Hagrid": ["flight", "pilot", "magic", "spellcaster", "giants", "giant-sized"],
    "Sirius Black": ["magic", "spellcaster", "teleport", "self-teleport", "magical-teleport"],
    "Remus Lupin": ["magic", "spellcaster", "teleport", "self-teleport", "magical-teleport"],
    "James Potter": ["flight", "powered-flight", "magic", "spellcaster"],
    "Lily Potter": ["magic", "spellcaster"],
    "Neville Longbottom": ["magic", "spellcaster"],
    "Luna Lovegood": ["magic", "spellcaster"],
    "Ginny Weasley": ["flight", "powered-flight", "magic", "spellcaster"],
    "Fred Weasley": ["flight", "powered-flight", "magic", "spellcaster", "teleport", "self-teleport"],
    "George Weasley": ["flight", "powered-flight", "magic", "spellcaster", "teleport", "self-teleport"],
    "Molly Weasley": ["magic", "spellcaster"],
    "Arthur Weasley": ["magic", "spellcaster"],
    "Percy Weasley": ["magic", "spellcaster", "teleport", "self-teleport", "magical-teleport"],
    "Bill Weasley": ["magic", "spellcaster", "teleport", "self-teleport", "magical-teleport"],
    "Charlie Weasley": ["flight", "powered-flight", "magic", "spellcaster", "teleport", "self-teleport", "magical-teleport"],
    "Draco Malfoy": ["flight", "powered-flight", "magic", "spellcaster"],
    "Lucius Malfoy": ["magic", "spellcaster", "teleport", "self-teleport"],
    "Narcissa Malfoy": ["magic", "spellcaster", "teleport", "self-teleport", "magical-teleport"],
    "Bellatrix Lestrange": ["magic", "spellcaster", "teleport", "self-teleport", "magical-teleport"],
    "Rodolphus Lestrange": ["magic", "spellcaster"],
    "Barty Crouch Jr.": ["magic", "spellcaster", "stealth", "infiltration"],
    "Peter Pettigrew": ["magic", "spellcaster", "stealth", "infiltration"],
    "Regulus Black": ["magic", "spellcaster"],
    "Dolores Umbridge": ["magic", "spellcaster"],
    "Kingsley Shacklebolt": ["magic", "spellcaster", "teleport", "self-teleport", "magical-teleport"],
    "Alastor Moody": ["flight", "powered-flight", "magic", "spellcaster"],
    "Nymphadora Tonks": ["flight", "powered-flight", "magic", "spellcaster", "stealth", "infiltration"],
    "Aberforth Dumbledore": ["magic", "spellcaster"],
    "Gellert Grindelwald": ["magic", "spellcaster", "fire", "fire-control", "stealth", "infiltration", "teleport", "self-teleport"],
    "Newt Scamander": ["magic", "spellcaster", "teleport", "self-teleport", "teleports-others"],
    "Tina Goldstein": ["magic", "spellcaster", "teleport", "teleports-others"],
    "Queenie Goldstein": ["magic", "spellcaster", "psychic", "telepathy"],
    "Jacob Kowalski": [],
    "Credence Barebone": ["magic", "spellcaster"],
    "Leta Lestrange": ["magic", "spellcaster"],
    "Theseus Scamander": ["magic", "spellcaster"],
    "Yusuf Kama": ["magic", "spellcaster", "teleport", "self-teleport", "teleports-others", "magical-teleport"],
    "Seraphina Picquery": [],
    "Nagini": [],
    "Dobby": ["magic", "spellcaster", "stealth", "infiltration", "teleport", "self-teleport", "teleports-others"],
    "Kreacher": ["magic", "spellcaster", "stealth", "infiltration", "teleport", "self-teleport"],
    "Winky": ["teleport", "self-teleport", "magical-teleport"],
    "Griphook": [],
    "Filius Flitwick": ["magic", "spellcaster"],
    "Pomona Sprout": ["magic", "spellcaster"],
    "Horace Slughorn": ["magic", "spellcaster"],
    "Sybill Trelawney": ["magic", "spellcaster"],
    "Gilderoy Lockhart": ["magic", "spellcaster"],
    "Quirinus Quirrell": ["magic", "spellcaster"],
    "Argus Filch": [],
    "Madam Poppy Pomfrey": ["magic", "spellcaster", "healing", "heals-others"],
    "Madam Hooch": ["flight", "powered-flight", "magic", "spellcaster"],
    "Ollivander": ["magic", "spellcaster"],
    "Rita Skeeter": ["magic", "spellcaster", "stealth", "infiltration"],
    "Cornelius Fudge": ["magic", "spellcaster"],
    "Rufus Scrimgeour": ["magic", "spellcaster"],
    "Pius Thicknesse": ["magic", "spellcaster"],
    "Amelia Bones": ["magic", "spellcaster"],
    "Cho Chang": ["flight", "powered-flight", "magic", "spellcaster"],
    "Cedric Diggory": ["flight", "powered-flight", "magic", "spellcaster"],
    "Fleur Delacour": ["magic", "spellcaster"],
    "Viktor Krum": ["flight", "powered-flight"],
    "Karkaroff": ["magic", "spellcaster"],
    "Madame Maxime": ["magic", "spellcaster", "giants", "giant-sized"],
    "Oliver Wood": ["flight", "powered-flight"],
    "Seamus Finnigan": ["magic", "spellcaster"],
    "Dean Thomas": ["flight", "powered-flight", "magic", "spellcaster"],
    "Lavender Brown": ["magic", "spellcaster"],
    "Parvati Patil": ["magic", "spellcaster"],
    "Padma Patil": ["magic", "spellcaster"],
    "Lee Jordan": ["magic", "spellcaster"],
    "Pansy Parkinson": ["magic", "spellcaster"],
    "Vincent Crabbe": ["magic", "spellcaster"],
    "Gregory Goyle": ["magic", "spellcaster"],
    "Salazar Slytherin": ["magic", "spellcaster"],
    "Godric Gryffindor": ["magic", "spellcaster"],
    "Rowena Ravenclaw": ["magic", "spellcaster"],
    "Helga Hufflepuff": ["magic", "spellcaster"],
    "The Grey Lady (Helena Ravenclaw)": [],
    "Nearly Headless Nick": [],
    "Bloody Baron": ["stealth", "invisibility"],
    "Moaning Myrtle": [],
    "Peeves": ["stealth", "invisibility"],
    "Basilisk": ["giants", "giant-sized"],
    "Aragog": ["giants", "giant-sized"],
    "Buckbeak": ["flight", "natural-flight"],
    "Fawkes": ["flight", "natural-flight", "teleport", "teleports-others", "healing", "self-regeneration", "heals-others"],
    "Norbert (Norberta)": ["fire", "fire-control"],
    "Hungarian Horntail": ["flight", "natural-flight", "fire", "fire-control", "giants", "giant-sized"],
    "Thestral": ["flight", "natural-flight"],
    "Dementor": [],
    "Hedwig": ["flight", "natural-flight"],
    "Crookshanks": [],
    "Niffler": [],
    "Bowtruckle (Pickett)": [],
    "Thunderbird (Frank)": ["flight", "natural-flight"],
    "Zouwu": ["magic", "innate-magic", "giants", "giant-sized"],
    "Obscurus": [],
    "Fluffy": ["giants", "giant-sized"],
  }),
  anime: Object.freeze({
    "Goku": ["flight", "natural-flight", "psychic", "telepathy", "teleport", "self-teleport"],
    "Saitama": [],
    "Satoru Gojo": ["flight", "natural-flight", "magic", "spellcaster", "teleport", "self-teleport", "healing", "self-regeneration"],
    "Frieza": ["flight", "natural-flight", "psychic", "telekinesis"],
    "Ichigo Kurosaki": ["flight", "natural-flight"],
    "Piccolo": ["flight", "natural-flight", "magic", "innate-magic", "psychic", "telepathy", "healing", "self-regeneration", "giants", "size-change"],
    "Tobi (Obito Uchiha)": ["psychic", "mind-control", "fire", "fire-control", "stealth", "infiltration", "teleport", "dimensional-transport"],
    "Hit": ["flight", "natural-flight", "stealth", "infiltration"],
    "Jinbe": ["aquatic", "water-breathing", "giants", "giant-sized"],
    "Shenron": ["flight", "natural-flight", "magic", "innate-magic", "healing", "heals-others", "giants", "giant-sized"],
    "Koro-sensei": ["flight", "natural-flight", "healing", "self-regeneration"],
    "Doraemon": ["flight", "powered-flight", "tech", "robot-or-ai", "teleport", "portals"],
    "Vegeta": ["flight", "natural-flight", "stealth", "infiltration"],
    "Gohan": ["flight", "natural-flight"],
    "Cell": ["flight", "natural-flight", "healing", "self-regeneration"],
    "Majin Buu": ["flight", "natural-flight", "magic", "innate-magic", "healing", "heals-others"],
    "Beerus": ["flight", "natural-flight"],
    "Broly": ["flight", "natural-flight"],
    "Jiren": ["flight", "natural-flight"],
    "Future Trunks": ["flight", "natural-flight", "tech", "gadgets"],
    "Goku Black": ["flight", "natural-flight"],
    "Android 18": ["flight", "natural-flight", "tech", "cyborg"],
    "Krillin": ["flight", "natural-flight"],
    "Master Roshi": [],
  }),
  invincible: Object.freeze({
    "Invincible": ["flight", "natural-flight"],
    "Omni-Man": ["flight", "natural-flight"],
    "Thragg": ["flight", "natural-flight"],
    "Conquest": ["flight", "natural-flight"],
    "Anissa": ["flight", "natural-flight"],
    "Thaedus": ["flight", "natural-flight"],
    "Kregg": ["flight", "natural-flight"],
    "Kid Omni-Man": ["flight", "natural-flight"],
    "Atom Eve": ["flight", "natural-flight", "psychic", "telekinesis", "healing", "self-regeneration"],
    "Allen the Alien": ["flight", "natural-flight", "psychic", "telepathy", "healing", "self-regeneration"],
    "Battle Beast": ["healing", "self-regeneration"],
    "The Immortal": ["flight", "natural-flight", "healing", "self-regeneration"],
    "Robot": ["tech", "inventor"],
    "Rex Splode": ["tech", "cyborg", "stealth", "infiltration"],
    "Dupli-Kate": ["magic", "innate-magic", "psychic", "telepathy"],
    "Monster Girl": ["magic", "innate-magic", "healing", "self-regeneration", "giants", "giant-sized"],
    "Shrinking Ray": ["flight", "glide", "stealth", "infiltration"],
    "Black Samson": ["healing", "self-regeneration"],
    "Bulletproof": ["flight", "natural-flight", "healing", "self-regeneration"],
    "Darkwing": ["tech", "inventor", "stealth", "infiltration"],
    "War Woman": ["flight", "natural-flight"],
    "Cecil Stedman": ["tech", "gadgets", "teleport", "self-teleport"],
    "Angstrom Levy": ["teleport", "portals"],
    "Dinosaurus": ["tech", "inventor", "teleport", "self-teleport", "healing", "self-regeneration", "giants", "giant-sized"],
    "Powerplex": ["flight", "natural-flight", "electric", "electric-control", "tech", "powered-armor"],
    "Red Rush": [],
    "Aquarus": ["aquatic", "water-breathing"],
    "Martian Man": ["flight", "natural-flight", "psychic", "telepathy", "stealth", "infiltration", "healing", "self-regeneration"],
    "Green Ghost": ["flight", "natural-flight"],
    "Darkwing II": ["tech", "gadgets", "stealth", "infiltration", "teleport", "dimensional-transport"],
    "Mauler Twins": ["tech", "inventor"],
  }),
  actionmovies: Object.freeze({
    "Achilles": [],
    "Hector": [],
    "Paris": [],
    "Agamemnon": [],
    "Leonidas": [],
    "Gorgo": [],
    "Xerxes": ["giants", "giant-sized"],
    "Stelios": [],
    "Conan": ["stealth", "infiltration"],
    "Thulsa Doom": ["magic", "spellcaster", "psychic", "mind-control"],
    "Valeria": ["stealth", "infiltration"],
    "Subotai": ["stealth", "infiltration"],
    "Aslan": ["magic", "innate-magic", "healing", "self-regeneration"],
    "White Witch (Jadis)": ["magic", "spellcaster", "ice", "ice-control"],
    "Peter Pevensie": [],
    "Lucy Pevensie": ["magic", "magic-item", "healing", "heals-others"],
    "John Wick": [],
    "Viggo Tarasov": [],
    "Iosef Tarasov": [],
    "Ms. Perkins": [],
    "John Rambo": ["stealth", "infiltration"],
    "Sheriff Will Teasle": [],
    "Colonel Sam Trautman": [],
    "Deputy Art Galt": [],
    "Dutch Schaefer": ["stealth", "infiltration"],
    "Jungle Hunter Predator": ["tech", "gadgets", "stealth", "invisibility"],
    "Dillon": [],
    "Billy Sole": [],
    "Ellen Ripley": ["fire", "fire-weapon", "tech", "powered-armor"],
    "Dwayne Hicks": [],
    "Xenomorph Queen": ["giants", "giant-sized"],
    "Bishop": ["flight", "pilot", "tech", "robot-or-ai"],
    "Robin of Locksley": [],
    "Sheriff of Nottingham": [],
    "Azeem": [],
    "Guy of Gisborne": [],
    "Maximus Decimus Meridius": [],
    "Commodus": [],
    "Proximo": [],
    "Lucilla": [],
    "William Wallace": [],
    "Robert the Bruce": [],
    "King Edward I": [],
    "Murron MacClannough": [],
    "Nathan Algren": [],
    "Katsumoto": [],
    "Ujio": [],
    "Colonel Bagley": [],
    "Max Rockatansky": [],
    "Imperator Furiosa": [],
    "Immortan Joe": [],
    "Nux": [],
    "T-800 (Terminator 2)": ["tech", "cyborg"],
    "T-1000": ["flight", "pilot", "tech", "robot-or-ai", "stealth", "infiltration", "healing", "self-regeneration"],
    "Sarah Connor": [],
    "John Connor (1991)": [],
    "John McClane": [],
    "Hans Gruber": ["stealth", "infiltration"],
    "Karl Vreski": [],
    "Al Powell": [],
    "Neo": ["flight", "natural-flight", "psychic", "telekinesis", "healing", "heals-others"],
    "Trinity": ["flight", "pilot"],
    "Morpheus": [],
    "Agent Smith": ["tech", "robot-or-ai", "teleport", "digital-manifestation"],
    "The Bride (Beatrix Kiddo)": [],
    "O-Ren Ishii": [],
    "Gogo Yubari": [],
    "Vernita Green": [],
    "Yu Shu Lien": ["flight", "glide"],
    "Li Mu Bai": ["flight", "glide"],
    "Jen Yu": ["flight", "glide", "stealth", "infiltration"],
    "Jade Fox": ["stealth", "infiltration"],
    "Lee": ["stealth", "infiltration"],
    "Han": ["tech", "gadgets"],
    "Roper": [],
    "Williams": [],
    "Bryan Mills": ["stealth", "infiltration"],
    "Kim Mills": [],
    "Marko Hoxha": [],
    "Lenore Mills": [],
    "Jason Bourne": ["stealth", "infiltration"],
    "Marie Kreutz": [],
    "Alexander Conklin": [],
    "The Professor": ["stealth", "infiltration"],
    "Ethan Hunt": ["flight", "pilot", "stealth", "infiltration"],
    "August Walker": ["stealth", "infiltration"],
    "Ilsa Faust": [],
    "Solomon Lane": [],
    "Rick O'Connell": [],
    "Evelyn Carnahan": ["magic", "magic-item"],
    "Imhotep": ["magic", "spellcaster", "psychic", "mind-control", "healing", "self-regeneration"],
    "Ardeth Bay": [],
    "Jack Sparrow": ["magic", "magic-item"],
    "Hector Barbossa": [],
    "Will Turner": [],
    "Elizabeth Swann": [],
    "Rama": [],
    "Mad Dog": [],
    "Andi": [],
    "Tama Riyadi": [],
    "Connor MacLeod": ["healing", "self-regeneration", "heals-others"],
    "Hellboy": ["magic", "magic-item", "healing", "self-regeneration"],
    "Pennywise": ["psychic", "mind-control", "healing", "self-regeneration", "giants", "size-change"],
    "Frankenstein's Monster": [],
    "RoboCop": ["flight", "powered-flight", "tech", "cyborg"],
    "Neytiri": ["flight", "mount", "stealth", "infiltration", "giants", "giant-sized"],
    "Snake Eyes": ["stealth", "infiltration"],
    "Storm Shadow": ["stealth", "infiltration"],
  }),
});
/* END GENERATED ABILITY INDEX */
// Source-linked records for Action Movies, which is not yet in the legacy generated audit index.
// This narrow supplemental grant must not imply that the entire pool has been audited.
const CHARACTER_ABILITY_SUPPLEMENTAL = Object.freeze({
  // The founding Action Movies records moved to CHARACTER_ABILITY_RECORDS_ACTIONMOVIES (catch-up batch 7, 2026-12-17).
});
function characterAbilityEvidence(candidate, tag) {
  if (!candidate || !candidate.pool || !candidate.n) return null;
  const broad = CHARACTER_ABILITY_BROAD_TAG[tag] || tag;
  return (CHARACTER_ABILITIES[candidate.pool + ':' + candidate.n] || CHARACTER_ABILITY_SUPPLEMENTAL[candidate.pool + ':' + candidate.n] || []).find(x => x.tag === broad) || null;
}
/* Evidence standard (owner, 2026-11-10): the question is whether a grant is accurate, not who published the
   source. A specific, well-documented community entry (Wikipedia, Fandom, TV Tropes, Comic Vine) is credible
   evidence, the same as an official source with clear feats. Data only: nothing here changes eligibility.

   Source type is descriptive. Every cited host is classified once so the audit can report what kinds of
   source the roster rests on, and so a typo'd or unknown host is caught. It never lowers a rating. */
const CHARACTER_ABILITY_SOURCE_TIERS = Object.freeze({
  // official: the rights holder or its licensed publications
  'starwars.com':'official', 'marvel.com':'official', 'd23.com':'official', 'disneyplus.com':'official',
  'pixar.com':'official', 'in.portal-pokemon.com':'official', 'classic.battle.net':'official', 'csassets.nintendo.com':'official', 'primagames.com':'official', 'netflix.com':'official',
  // game-data: values reproduced mechanically from the games (learnsets, Pokédex text)
  'pokemondb.net':'game-data',
  // dialogue: screenplays and transcribed dialogue of the work itself
  'imsdb.com':'dialogue', 'sellingyourscreenplay.com':'dialogue', 'assets.scriptslug.com':'dialogue', 'thinkmovies.it':'dialogue', 'imdb.com':'dialogue', 'moviemistakes.com':'dialogue',
  // editorial: professionally edited press, film reference and academic publications
  'syfy.com':'editorial', 'comicbook.com':'editorial', 'thewrap.com':'editorial', 'themarysue.com':'editorial', 'tcm.com':'editorial',
  'nbclosangeles.com':'editorial', 'journals.le.ac.uk':'editorial',
  'sideshow.com':'editorial',
  'catalog.afi.com':'editorial', 'imfdb.org':'editorial', 'cbr.com':'editorial', 'gamesradar.com':'editorial', 'filmsite.org':'editorial',
  // community: open-edit wikis, fan sites and guide aggregators
  'en.wikipedia.org':'community', 'tvtropes.org':'community', 'comicvine.gamespot.com':'community', 'comicvine.com':'community',
  'mariowiki.com':'community', 'zeldawiki.wiki':'community', 'strategywiki.org':'community', 'wikirby.com':'community',
  'ssbwiki.com':'community', 'halopedia.org':'community', 'theportalwiki.com':'community',
  'wiki.leagueoflegends.com':'community', 'en.uesp.net':'community', 'warcraft.wiki.gg':'community',
  'wikibound.info':'community', 'looneytuneswiki.com':'community', 'doomwiki.org':'community', 'raymanpc.com':'community',
  'starwars.archivum.wiki':'community', 'thewitcher3.wiki.fextralife.com':'community', 'masseffect2.wiki.fextralife.com':'community', 'masseffect3.wiki.fextralife.com':'community', 'zeldadungeon.net':'community', 'assassinscreedwiki.accesstheanimus.com':'community', 'giantbomb.com':'editorial', 'game8.co':'community',
  'gamerguides.com':'community', 'comicbasics.com':'community', 'fortressofsolitude.co.za':'community',
  'ranker.com':'community', 'autoassembly.org.uk':'community', 'dcuguide.com':'community', 'minecraft.wiki':'community',
  'mightyavengers.net':'community', 'uncannyxmen.net':'community', 'comicbookrealm.com':'community',
  'harrypotterstats.com':'community', 'comics.org':'community', 'vengeanceunbound.blogspot.com':'community',
  'hp-lexicon.org':'community', 'fxguide.com':'editorial', 'khwiki.com':'community', 'bulbapedia.bulbagarden.net':'game-data', 'multiversus.wiki.gg':'community', 'bkbrent.com':'community', 'sparknotes.com':'editorial',
  'silmarillionwritersguild.org':'community', 'tolkiengateway.net':'community', 'vimeo.com':'community', 'youtube.com':'community', 'martijn.coppoolse.com':'community',
});
const CHARACTER_ABILITY_SOURCE_TYPES = Object.freeze(['official', 'game-data', 'dialogue', 'editorial', 'community']);
/* Source type for one URL: a listed host, any *.fandom.com wiki ('community'), or null when unclassified. */
function characterAbilitySourceTier(url) {
  let host;
  try { host = new URL(url).hostname.replace(/^www\./, ''); } catch { return null; }
  if (CHARACTER_ABILITY_SOURCE_TIERS[host]) return CHARACTER_ABILITY_SOURCE_TIERS[host];
  return /(^|\.)fandom\.com$/.test(host) ? 'community' : null;
}
/* Feat-evidence URLs. officialSource is left out on purpose: it confirms who a character is, not a feat. */
const CHARACTER_ABILITY_FEAT_URL_FIELDS = Object.freeze(['source', 'verifiedBy', 'dialogueSource', 'speciesSource']);
function characterAbilityFeatUrls(record) {
  return CHARACTER_ABILITY_FEAT_URL_FIELDS.flatMap(k => [].concat(record?.[k] || []));
}
/* Sites and owners. Distinct hostnames show only that two websites were cited, not that they report
   independently or agree. For corroboration we also fold sites that share one editorial voice into one owner:
   the Disney-owned official sites, and GameSpot with its Comic Vine wiki. Separate Fandom wikis are separate
   volunteer communities and stay distinct. */
const CHARACTER_ABILITY_SOURCE_OWNERS = Object.freeze({
  'disney.com':'disney', 'd23.com':'disney', 'disneyplus.com':'disney', 'starwars.com':'disney', 'marvel.com':'disney',
  'pixar.com':'disney', 'comicvine.gamespot.com':'gamespot', 'comicvine.com':'gamespot', 'gamespot.com':'gamespot',
});
function characterAbilitySourceOwner(url) {
  let host;
  try { host = new URL(url).hostname.replace(/^www\./, ''); } catch { return null; }
  return CHARACTER_ABILITY_SOURCE_OWNERS[host] || host;
}
function characterAbilityIndependentSources(record) {
  return new Set(characterAbilityFeatUrls(record).map(characterAbilitySourceOwner).filter(Boolean)).size;
}
/* Corroboration is a reviewed marker, never inferred from a URL count: a reviewer recorded the scene (record.scene)
   and a verifiedBy source, from a different owner than the main source, that was checked to describe that same feat. */
function characterAbilityHasReviewedAgreement(record) {
  if (!record?.verifiedBy || String(record.scene || '').length < 20) return false;
  const main = characterAbilitySourceOwner(record.source);
  return [].concat(record.verifiedBy).some(u => { const o = characterAbilitySourceOwner(u); return o && o !== main; });
}
/* Traceability: does the record point at where the feat happens? Yes when it names a scene, cites an occurrence in the
   feat (a work, year, chapter, issue, episode or quoted title), or its continuity names a specific work or run rather
   than an umbrella ("DC mainline comics", "Sonic series", or none) and the feat is more than a bare label. Word count
   alone and the mere presence of a URL field never count. This is automated documentation triage, not a fact-check: it says the claim can be checked, not that it
   has been. */
const CHARACTER_ABILITY_FEAT_CITATION = /\([^)]*\d[^)]*\)|\([^)]*[A-Z][^)]*\)|#\d|\b(ch|chapter|ep|episode|season|issue|vol|book)\.?\s*\d|['‘"“][A-Z][^'’"”]{2,}['’"”]|\b([Ii]n|[Aa]t|[Dd]uring) (the )?[A-Z][\w'’-]+/;
function characterAbilityUmbrellaContinuity(continuity) {
  const c = String(continuity ?? '').trim();
  if (!c || c === 'undefined') return true;
  if (/\d{4}|season|vol\./i.test(c)) return false;
  return /mainline|\bseries\b|^films and series$|trilogies|^milestone|^sesame street$|novels$|^the sandman and lucifer/i.test(c);
}
function characterAbilityFeatIsSpecific(record) {
  if (!record) return false;
  if (String(record.scene || '').length >= 20) return true;
  const feat = String(record.feat || '').trim();
  if (CHARACTER_ABILITY_FEAT_CITATION.test(feat)) return true;
  // A specific work or run makes the claim traceable only if the feat says something: a bare label such as
  // "Levitates and flies." stays untraceable wherever it is set. (Length is a floor here, never enough alone.)
  return !characterAbilityUmbrellaContinuity(record.continuity) && feat.split(/\s+/).length >= 5;
}
/* How well a record supports its grant. Every status below is still granted unless the reviewed index says
   otherwise; the label says what has been checked and what, if anything, is worth checking.
   'owner-ruling'  granted or settled by the owner. Final.
   'investigate'   accounts contradict, continuities are mixed, or the interpretation is disputed (record.conflict).
   'corroborated'  a reviewer confirmed that an independent second source describes the same feat (reviewed marker).
   'credible'      documentation is complete: a traceable, specific claim from a source of any type. Automated triage
                   unless a reviewer set the label; it is not a statement that the feat was fact-checked.
   'needs-review'  an actual gap: no traceable occurrence, or a reviewer could not confirm the scene.
   An explicit record.verification from a hand review wins over the derived label, except that a recorded conflict
   always surfaces as 'investigate' unless the owner has ruled, and 'corroborated' must carry the reviewed marker. */
const CHARACTER_ABILITY_STATUSES = Object.freeze(['owner-ruling', 'corroborated', 'credible', 'needs-review', 'investigate']);
function characterAbilityVerification(record) {
  if (!record) return null;
  if (record.verification === 'owner-ruling') return 'owner-ruling';
  if (record.conflict) return 'investigate';
  if (record.verification === 'corroborated') return characterAbilityHasReviewedAgreement(record) ? 'corroborated' : 'credible';
  if (record.verification) return record.verification;
  if (characterAbilityHasReviewedAgreement(record)) return 'corroborated';
  return characterAbilityFeatIsSpecific(record) ? 'credible' : 'needs-review';
}
/* Who checked it: 'owner', 'review' (a person set the label), or 'automated' (derived by the rules above only). */
function characterAbilityCheckedBy(record) {
  if (!record) return null;
  if (record.verification === 'owner-ruling') return 'owner';
  return record.verification ? 'review' : 'automated';
}
/* Why a grant needs a look, in the owner's terms. null when nothing is outstanding. */
function characterAbilityReviewReason(record) {
  const v = characterAbilityVerification(record);
  if (v === 'investigate') return 'conflict';
  if (v !== 'needs-review') return null;
  return record.verification === 'needs-review' ? 'unconfirmed-scene' : 'untraceable';
}
/* Why a character holds a tag (broad or specific): {basis:'evidence', record, verification} for a source-linked
   record, {basis:'carry-over', record, verification:'unsourced'} for a reviewed pre-audit grant without a
   source-linked feat, or null when
   the reviewed index does not grant it (including every disputed grant). */
function characterAbilityProvenance(candidate, tag) {
  const tags = characterAbilityTags(candidate);
  if (!tags || !tags.includes(tag)) return null;
  const broad = CHARACTER_ABILITY_BROAD_TAG[tag] || tag;
  const record = characterAbilityEvidence(candidate, broad);
  if (record) return { basis: 'evidence', record, verification: characterAbilityVerification(record) };
  const id = candidate.pool + ':' + candidate.n;
  const carried = CHARACTER_ABILITY_CARRYOVER.find(x => x.id === id && x.tag === broad);
  return carried ? { basis: 'carry-over', record: carried, verification: 'unsourced' } : null;
}
/* Reviewed power tags for a roster character, e.g. ['flight','tech']. Returns null for a
   character outside the audited roster (unknown), and [] for audited non-powered characters. */
function characterAbilityTags(candidate) {
  if (!candidate || !candidate.pool || !candidate.n) return null;
  const tags = CHARACTER_ABILITY_TAGS[candidate.pool]?.[candidate.n];
  if (Array.isArray(tags)) return tags.slice();
  const supplemental = CHARACTER_ABILITY_SUPPLEMENTAL[candidate.pool + ':' + candidate.n];
  return supplemental ? [...new Set(supplemental.flatMap(f => [f.tag, ...f.tags]))] : null;
}
if (typeof module !== 'undefined' && module.exports) module.exports = {
  CHARACTER_ABILITIES, CHARACTER_ABILITY_DISPUTES, CHARACTER_ABILITY_RESEARCH_QUEUE,
  CHARACTER_ABILITY_TAGS, CHARACTER_ABILITY_TAG_FAMILIES, CHARACTER_ABILITY_BROAD_TAG, CHARACTER_ABILITY_CARRYOVER,
  characterAbilityEvidence, characterAbilityTags, characterAbilityProvenance,
  CHARACTER_ABILITY_SOURCE_TIERS, CHARACTER_ABILITY_SOURCE_TYPES, CHARACTER_ABILITY_STATUSES, CHARACTER_ABILITY_FEAT_URL_FIELDS,
  CHARACTER_ABILITY_SOURCE_OWNERS, characterAbilitySourceTier, characterAbilitySourceOwner, characterAbilityFeatUrls,
  characterAbilityIndependentSources, characterAbilityHasReviewedAgreement, characterAbilityUmbrellaContinuity,
  characterAbilityFeatIsSpecific, characterAbilityVerification, characterAbilityCheckedBy, characterAbilityReviewReason
};
