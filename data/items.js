// Draft Anything V3: equippable items (issue #725, pillar 5; owner decisions 2026-12-11).
//
// One random item roll per side per fight. The side may equip it on any one drafted hero or decline.
// Every hero can use every item: there are no universe, class, species, morality, strength or
// worthiness restrictions, and no rerolls.
//
// Two kinds of statement live in this file and they are kept apart on purpose:
//   * CANON  (universe, continuity, users, basis, evidence): what the sources say about the object.
//   * GAME   (effect, effectText, limits, weight): arena tuning chosen for this game. These numbers are
//            not research claims and nothing in the sources supports a cross-universe result.
//
// Pool eligibility is about the item's own history: it is in the pool when it is ordinarily unbound
// (issued, found, brewed, mined) or has a genuinely shared history of holders. Personal signature
// gear stays with its owner and is listed in EXCLUDED with the reason.
(function(root){
'use strict';

const V='https://';
// verified: 'search' = the URL was returned by a web search on 2026-12-11; 'unchecked' = a standard
// reference URL that was not opened in this pass. The primary work in `ref` is the evidence either way.
const src=(id,ref,url,supports,verified='search')=>({id,ref,url:V+url,supports,verified});

// Physical delivery, as the combat resolver names it: plain attacks are 'physical'.
const PHYSICAL=['physical','melee','tech','toxin'];
// Powers that need no aim (the resolver's own list): a wearer who cannot be seen can still be hit by them.
const UNAIMED=['reality','cosmic','magic','psychic','control','time'];
const ORCS_AND_SPIDERS=['lotr:azog','lotr:bolg','lotr:ugluk','lotr:lurtz','lotr:shagrat','lotr:gorbag','lotr:shelob','lotr:ungoliant'];
const KRYPTONIANS=['dc:superman','dc:supergirl-kara-zor-el','dc:power-girl','dc:general-zod','dc:superboy-conner-kent','dc:krypto','dc:bizarro','dc:doomsday'];

const STONE_NOTE='One of six Infinity Stones. A drafted form that already holds it, or a Gauntlet that contains it, reserves it before the roll.';
const CATALOG=[
  {id:'power-stone',artifacts:['infinity-stone:power'],name:'Power Stone',kind:'artifact',universe:'Marvel',continuity:'Marvel Cinematic Universe films',
    basis:'shared',users:['Ronan the Accuser','Star-Lord and the Guardians (shared grip)','Thanos','Eson the Searcher (recording)'],
    evidence:[src('gotg','Guardians of the Galaxy (2014): the Orb changes hands five times; Ronan sets it in his hammer; the Guardians share its power','en.wikipedia.org/wiki/Infinity_Stones','Holders of the Power Stone and that it destroys most who touch it')],
    effect:{strike:{share:.30,every:1},drain:{rate:.03,from:2}},
    effectText:'Every blow that lands hits much harder. The stone burns its holder a little each round.',
    best:'opponents it can finish quickly, before the burn adds up',
    limits:'The burn never finishes the holder on its own. A knockout blow gains nothing.',intrinsic:STONE_NOTE+' Adds to the hero\'s own attacks; their signature move is unchanged.',weight:.6},
  {id:'space-stone',artifacts:['infinity-stone:space'],name:'Space Stone (Tesseract)',kind:'artifact',universe:'Marvel',continuity:'Marvel Cinematic Universe films',
    basis:'shared',users:['Red Skull and HYDRA','S.H.I.E.L.D.','Loki','Thanos'],
    evidence:[src('tess','Captain America: The First Avenger (2011), The Avengers (2012), Avengers: Infinity War (2018)','en.wikipedia.org/wiki/Infinity_Stones','The Tesseract passes between HYDRA, S.H.I.E.L.D., Loki, Asgard and Thanos and opens portals')],
    effect:{evade:{every:4}},
    effectText:'Every fourth blow aimed at the holder is slipped through a fold in space.',
    best:'single heavy hitters whose every blow matters',
    limits:'A slipped blow still grazes. Outright finishers are not slipped.',intrinsic:STONE_NOTE,weight:.6},
  {id:'mind-stone',artifacts:['infinity-stone:mind'],name:'Mind Stone',kind:'artifact',universe:'Marvel',continuity:'Marvel Cinematic Universe films',
    basis:'shared',users:['Loki (in the scepter)','Ultron','Vision','Thanos'],
    evidence:[src('mind','The Avengers (2012), Avengers: Age of Ultron (2015), Avengers: Infinity War (2018)','whatculture.com/film/mcu-what-happened-to-everyone-who-held-the-mind-stone','The stone moves from Loki\'s scepter to Ultron, Vision and Thanos')],
    effect:{strike:{share:.35,every:3},armor:{share:.35,against:['psychic','control']}},
    effectText:'Every third blow carries a blast from the stone, and attacks on the mind are blunted.',
    best:'psychics and mind controllers',
    limits:'Does nothing against ordinary weapons.',intrinsic:STONE_NOTE+' Vision keeps his own Mind Stone move; the roll never hands out a second one.',weight:.6},
  {id:'reality-stone',artifacts:['infinity-stone:reality'],name:'Reality Stone (Aether)',kind:'artifact',universe:'Marvel',continuity:'Marvel Cinematic Universe films',
    basis:'shared',users:['Malekith','Jane Foster (host)','The Collector','Thanos'],
    evidence:[src('aether','Thor: The Dark World (2013), Avengers: Infinity War (2018)','en.wikipedia.org/wiki/Infinity_Stones','The Aether bonds to Jane Foster, is taken by Malekith, stored with the Collector and taken by Thanos')],
    effect:{ward:{share:.30},drain:{rate:.015,from:3}},
    effectText:'Reality bends around the holder and swallows the first blows. Hosting it slowly sickens them.',
    best:'teams that hit hardest in the opening rounds',
    limits:'The protection is a fixed amount and does not refill.',intrinsic:STONE_NOTE+' Sits on top of the hero\'s own shields, which keep working as before.',weight:.6},
  {id:'time-stone',artifacts:['infinity-stone:time'],name:'Time Stone (Eye of Agamotto)',kind:'artifact',universe:'Marvel',continuity:'Marvel Cinematic Universe films',
    basis:'shared',users:['Agamotto','The Ancient One','Doctor Strange','Thanos'],
    evidence:[src('eye','Doctor Strange (2016), Avengers: Infinity War (2018), Avengers: Endgame (2019)','en.wikipedia.org/wiki/Infinity_Stones','Kept by the Masters of the Mystic Arts in the Eye of Agamotto; used by Strange and Thanos to reverse events')],
    effect:{save:{share:.35}},
    effectText:'Once in the fight, the blow that would knock the holder out is rewound and they fight on.',
    best:'opponents who rely on one knockout blow',
    limits:'Works once. It does not undo an outright finisher.',intrinsic:STONE_NOTE,weight:.6},
  {id:'soul-stone',artifacts:['infinity-stone:soul'],name:'Soul Stone',kind:'artifact',universe:'Marvel',continuity:'Marvel Cinematic Universe films',
    basis:'shared',users:['Thanos','Hawkeye and the Avengers (time heist)','Red Skull (keeper, not holder)'],
    evidence:[src('vormir','Avengers: Infinity War (2018), Avengers: Endgame (2019): Vormir','en.wikipedia.org/wiki/Infinity_Stones','Won on Vormir by Thanos and later by Clint Barton; no fixed owner')],
    effect:{lifesteal:{share:.20}},
    effectText:'Part of every wound the holder deals comes back to them as health.',
    best:'long fights, in the hands of a hero who deals a lot of damage',
    limits:'Never heals above full health.',intrinsic:STONE_NOTE+' The game does not model the sacrifice it demands in the films.',weight:.6},
  {id:'ten-rings',artifacts:['ten-rings'],name:'The Ten Rings',kind:'weapon',universe:'Marvel',continuity:'Marvel Cinematic Universe films',
    basis:'shared',users:['Xu Wenwu (about a thousand years)','Shang-Chi'],
    evidence:[src('rings','Shang-Chi and the Legend of the Ten Rings (2021)','collider.com/shang-chi-ten-rings-powers-origin-explained/','Unknown origin; Wenwu found them and Shang-Chi takes command of them in the final duel'),
      src('rings-owner','Owner example in issue #725, pillar 5','en.wikipedia.org/wiki/Features_of_the_Marvel_Cinematic_Universe','Listed among MCU objects with more than one bearer')],
    effect:{strike:{share:.18,every:1},regen:{rate:.01}},
    effectText:'The rings fly with every blow, and their bearer does not tire: a little health returns each round.',
    best:'long fights of many small blows',
    limits:'The bonus is modest on each blow.',intrinsic:'Reserved when Xu Wenwu or Shang-Chi is drafted: their own ring moves stay theirs.',weight:1},
  {id:'pym-particles',artifacts:[],name:'Pym Particles',kind:'accessory',universe:'Marvel',continuity:'Marvel Cinematic Universe films',
    basis:'unbound',users:['Hank Pym','Scott Lang','Hope van Dyne','Janet van Dyne','The Avengers (time heist)'],
    evidence:[src('pym','Ant-Man (2015), Avengers: Endgame (2019): vials are issued to the whole team','en.wikipedia.org/wiki/Features_of_the_Marvel_Cinematic_Universe','A manufactured substance used by anyone with a regulator')],
    effect:{evade:{every:5},strike:{share:.25,every:3}},
    effectText:'The holder shrinks out of the way of every fifth blow and grows into every third of their own.',
    best:'opponents who attack often',
    limits:'A slipped blow still grazes.',intrinsic:'A supply, not a unique object: heroes who already shrink keep their own moves.',weight:1},
  {id:'one-ring',artifacts:['one-ring'],name:'The One Ring',kind:'artifact',universe:'Middle-earth',continuity:'The Hobbit and The Lord of the Rings (books)',
    basis:'shared',users:['Sauron','Isildur','Déagol','Gollum','Bilbo Baggins','Frodo Baggins','Samwise Gamgee'],
    evidence:[src('bearers','The Lord of the Rings, The Shadow of the Past and The Council of Elrond','tolkiengateway.net/wiki/Ring-bearers','The line of Ring-bearers from Sauron to Sam')],
    effect:{evade:{every:3,aimedOnly:true},drain:{rate:.02,from:2}},
    effectText:'The wearer fades from sight: every third aimed blow misses them. The Ring wears them down each round.',
    best:'fighters who must aim: blades, guns and fists, not sorcery',
    limits:'Powers that need no aim (magic, mind, reality) still find the wearer. The burden never finishes them on its own.',
    intrinsic:'Reserved when a drafted form already bears it (Frodo, Bilbo, Gollum, Isildur, Sauron with the One Ring).',weight:1},
  {id:'mithril-coat',artifacts:['mithril-coat'],name:'Mithril coat',kind:'armor',universe:'Middle-earth',continuity:'The Hobbit and The Lord of the Rings (books)',
    basis:'shared',users:['Made for a young elf-prince','Thorin (owner of the hoard)','Bilbo Baggins','Frodo Baggins'],
    evidence:[src('mithril','The Hobbit, Not at Home; The Fellowship of the Ring, The Ring Goes South and The Bridge of Khazad-dûm','tolkiengateway.net/wiki/Mithril-coat','Given by Thorin to Bilbo and by Bilbo to Frodo; turns a spear thrust in Moria')],
    effect:{armor:{share:.35,against:['physical','melee','toxin'],nativeMax:true}},
    effectText:'A coat of dwarf-mail as light as a feather: blades, spear-thrusts and stings do far less.',
    best:'blades, spears and poison',
    limits:'Does nothing against spells, powers or energy weapons. Tops up to its own level over armour the hero already wears; it does not stack.',intrinsic:'Does not stack with armour the hero already wears: the better of the two counts.',weight:1},
  {id:'sting',artifacts:['sting'],name:'Sting',kind:'weapon',universe:'Middle-earth',continuity:'The Hobbit and The Lord of the Rings (books)',
    basis:'shared',users:['Forged in Gondolin','Bilbo Baggins','Frodo Baggins','Samwise Gamgee'],
    evidence:[src('sting','The Hobbit, Roast Mutton and Flies and Spiders; The Two Towers, Shelob\'s Lair','tolkiengateway.net/wiki/Sting','An Elvish blade found in a troll-hoard and carried by three hobbits in turn')],
    effect:{strike:{share:.15,every:1,on:'standard'},bane:{versus:ORCS_AND_SPIDERS,share:.35}},
    effectText:'The hero\'s ordinary attacks bite deeper, and the blade glows blue and bites far deeper against orcs and great spiders.',
    best:'orcs and great spiders',
    limits:'Adds nothing to a signature move, except against orcs and spiders.',intrinsic:'A side weapon: the hero keeps their own weapon and signature.',weight:1},
  {id:'darksaber',artifacts:['darksaber'],name:'Darksaber',kind:'weapon',universe:'Star Wars',continuity:'Canon (The Clone Wars, Rebels, The Mandalorian)',
    basis:'shared',users:['Tarre Vizsla','Pre Vizsla','Maul','Sabine Wren','Bo-Katan Kryze','Moff Gideon','Din Djarin'],
    evidence:[src('darksaber','The Clone Wars (The Mandalore Plot), Rebels (Trials of the Darksaber), The Mandalorian seasons 1 to 3','starwars.com/news/what-is-the-darksaber','Passed by combat or gift through at least seven holders')],
    effect:{strike:{share:.20,every:1,on:'standard'},trophy:{step:.12,cap:.36}},
    effectText:'The hero\'s ordinary attacks become lightsaber cuts. The blade is won in combat: each opponent its holder knocks out makes every later cut stronger.',
    best:'teams of weaker heroes it can cut down one after another',
    limits:'Adds nothing to a signature move. The growth stops after three knockouts.',intrinsic:'Reserved when Bo-Katan Kryze or Moff Gideon is drafted, whose own move is the Darksaber.',weight:1},
  {id:'beskar-armor',artifacts:[],name:'Beskar armour',kind:'armor',universe:'Star Wars',continuity:'Canon (The Mandalorian)',
    basis:'unbound',users:['Mandalorian warriors in general','Din Djarin','Bo-Katan Kryze','Boba Fett'],
    evidence:[src('beskar','The Mandalorian, Chapter 3: The Sin: beskar is forged into armour for whoever earns it','starwars.com/news/mandalorian-history','Mandalorian iron is a material worked into armour for many wearers')],
    effect:{armor:{share:.30,against:['tech','elemental','physical'],nativeMax:true}},
    effectText:'Mandalorian iron shrugs off blaster bolts, energy blades, fire and ordinary blows.',
    best:'blasters, energy weapons and fire',
    limits:'Does nothing against magic or powers of the mind. Tops up to its own level over armour the hero already wears; it does not stack.',intrinsic:'Does not stack with armour the hero already wears: the better of the two counts.',weight:1},
  {id:'elder-wand',artifacts:['elder-wand'],name:'Elder Wand',kind:'weapon',universe:'Wizarding World',continuity:'Harry Potter (books)',
    basis:'shared',users:['Antioch Peverell','Emeric the Evil','Egbert the Egregious','Gregorovitch','Gellert Grindelwald','Albus Dumbledore','Draco Malfoy (master)','Lord Voldemort (holder)','Harry Potter'],
    evidence:[src('wand','Harry Potter and the Deathly Hallows, The Tale of the Three Brothers and The Wandmaker','www.harrypotter.com/features/everything-we-know-about-the-elder-wand','A bloody trail of masters across centuries')],
    effect:{strike:{share:.35,every:1,on:'signature'}},
    effectText:'The most powerful wand ever made: the hero\'s signature moves, and only those, hit much harder.',
    best:'anyone, in the hands of a hero who fights with a signature power',
    limits:'Adds nothing to ordinary attacks.',
    intrinsic:'Reserved when a drafted form already holds it (the four "with Elder Wand" forms).',weight:1},
  {id:'sword-of-gryffindor',artifacts:['sword-of-gryffindor'],name:'Sword of Gryffindor',kind:'weapon',universe:'Wizarding World',continuity:'Harry Potter (books)',
    basis:'shared',users:['Godric Gryffindor','Harry Potter','Ron Weasley','Albus Dumbledore','Griphook','Neville Longbottom'],
    evidence:[src('sword','Chamber of Secrets, The Heir of Slytherin; Deathly Hallows, The Silver Doe and The Battle of Hogwarts','www.harrypotter.com/writing-by-jk-rowling/the-sword-of-gryffindor','Goblin-made; has presented itself to several wielders and was taken by Griphook')],
    effect:{strike:{share:.08,every:1,on:'standard',ramp:{step:.04,cap:.32}}},
    effectText:'Goblin silver takes in what makes it stronger: each ordinary attack that lands makes the next one hit a little harder.',
    best:'tough opponents who take many blows to bring down',
    limits:'Starts small and stops growing after six blows. Adds nothing to a signature move.',
    intrinsic:'A side weapon: the hero keeps their own weapon and signature.',weight:1},
  {id:'felix-felicis',artifacts:[],name:'Felix Felicis',kind:'accessory',universe:'Wizarding World',continuity:'Harry Potter (books)',
    basis:'unbound',users:['Horace Slughorn (brewer)','Harry Potter','Ron Weasley','Hermione Granger','Ginny Weasley','Neville Longbottom'],
    evidence:[src('felix','Half-Blood Prince, Felix Felicis and Flight of the Prince','en.wikipedia.org/wiki/Magical_objects_in_Harry_Potter','A brewed potion: Slughorn gives Harry a vial and Harry shares it out before the battle of the Astronomy Tower','unchecked')],
    effect:{evade:{every:2,untilRound:6}},
    effectText:'Liquid luck: for the first six rounds the drinker is in the fight, every second blow aimed at the drinker goes astray.',
    best:'teams that strike fast in the first six rounds',
    limits:'Wears off after round six.',intrinsic:'A potion, not a unique object.',weight:1},
  {id:'helmet-of-fate',artifacts:['helmet-of-fate'],name:'Helmet of Fate',kind:'relic',universe:'DC',continuity:'DC comics (main continuity)',
    basis:'shared',users:['Kent Nelson','Eric and Linda Strauss','Inza Nelson','Hector Hall','Kent V. Nelson','Khalid Nassour'],
    evidence:[src('fate','More Fun Comics #55 (1940) onward; JSA (1999) for Hector Hall; Doctor Fate (2015) for Khalid Nassour','dc.fandom.com/wiki/Helmet_of_Fate','The helmet makes whoever wears it Doctor Fate; it has had many hosts')],
    effect:{ward:{share:.20},strike:{share:.20,every:3}},
    effectText:'Nabu\'s wards swallow the first blows and every third strike carries the magic of Order.',
    best:'opening attacks, with steady magic behind its wearer after that',
    limits:'The protection is a fixed amount and does not refill.',intrinsic:'Reserved when Doctor Fate is drafted: the helmet is already on his head.',weight:1},
  {id:'kryptonite',artifacts:[],name:'Kryptonite',kind:'relic',universe:'DC',continuity:'DC comics (main continuity)',
    basis:'unbound',users:['Lex Luthor','Batman','Metallo','anyone who finds a piece'],
    evidence:[src('kryptonite','Superman #61 (1949) onward; The Dark Knight Returns; Batman keeps a ring of it','en.wikipedia.org/wiki/Kryptonite','A mineral, not a possession: it weakens Kryptonians and is harmless to most others','unchecked')],
    effect:{strike:{share:.60,every:1,versus:KRYPTONIANS}},
    effectText:'Against a Kryptonian, every blow the holder lands hits far harder. Against anyone else it is a green rock.',
    best:'Kryptonians such as Superman, Supergirl and Zod',
    limits:'Only matters when the other side drafted a Kryptonian.',intrinsic:'A mineral, not a unique object. A Kryptonian handed it gains nothing and is not harmed by carrying it in this game.',weight:1},
  {id:'super-star',artifacts:[],name:'Super Star',kind:'accessory',universe:'Super Mario',continuity:'Super Mario games',
    basis:'unbound',users:['Mario','Luigi','Peach','Toad','Yoshi','every Mario Kart racer'],
    evidence:[src('star','Super Mario Bros. (1985) onward; Mario Kart series','www.mariowiki.com/Super_Star','An item anyone can pick up for a few seconds of invincibility','unchecked')],
    effect:{ward:{share:.40,untilRound:3}},
    effectText:'Brief invincibility: a large amount of harm simply bounces off in the first three rounds the holder is in the fight.',
    best:'the very first exchanges of the fight',
    limits:'Gone after round three, used or not.',intrinsic:'A pick-up, not a unique object. Starman Mario and Super Star Luigi keep their own forms.',weight:1},
  {id:'chaos-emerald',artifacts:[],name:'Chaos Emerald',kind:'relic',universe:'Sonic the Hedgehog',continuity:'Sonic games',
    basis:'shared',users:['Sonic','Shadow','Knuckles','Tails','Dr. Eggman'],
    evidence:[src('emerald','Sonic the Hedgehog (1991) onward; Sonic Adventure 2 (Chaos Control with a single emerald)','sonic.fandom.com/wiki/Chaos_Emerald','Seven gems that heroes and villains fight over and use in turn','unchecked')],
    effect:{strike:{share:.04,every:1,tempo:{step:.03,cap:.28}},evade:{every:6}},
    effectText:'A single emerald quickens the holder: every sixth blow against them is outrun, and their own blows hit harder the longer the fight goes on.',
    best:'opponents who drag the fight out',
    limits:'Weak at the start. The speed stops building after eight rounds.',intrinsic:'One of seven like gems, so it is not treated as unique.',weight:1},
  {id:'energy-sword',artifacts:[],name:'Energy sword',kind:'weapon',universe:'Halo',continuity:'Halo games',
    basis:'unbound',users:['Sangheili warriors in general','The Arbiter','Master Chief'],
    evidence:[src('sword-halo','Halo 2 (2004) onward: the sword is a standard weapon any player character can pick up','www.halopedia.org/Energy_sword','Standard-issue Sangheili weapon, also wielded by humans','unchecked')],
    effect:{strike:{share:.10,every:1,on:'standard'},lunge:{share:.45}},
    effectText:'A plasma blade made for the lunge: the first blow the hero lands on each opponent hits far harder, and ordinary attacks after that a little harder.',
    best:'teams of many heroes: every new opponent takes a lunge',
    limits:'One lunge per opponent.',intrinsic:'Standard issue, not a unique object. The Arbiter keeps his own sword move.',weight:1},
  {id:'green-destiny',artifacts:['green-destiny'],name:'Green Destiny',kind:'weapon',universe:'Action Movies',continuity:'Crouching Tiger, Hidden Dragon (2000)',
    basis:'shared',users:['Li Mu Bai','Sir Te (keeper)','Jen Yu','Yu Shu Lien'],
    evidence:[src('destiny','Crouching Tiger, Hidden Dragon (2000): Li Mu Bai gives the sword away, Jen steals it, Shu Lien fights for it','en.wikipedia.org/wiki/Crouching_Tiger,_Hidden_Dragon','The plot is the sword changing hands','unchecked')],
    effect:{strike:{share:.12,every:1,on:'standard'},sunder:{step:.04,cap:.20}},
    effectText:'A four-hundred-year-old blade that cuts other weapons apart: each ordinary attack that lands leaves that opponent hitting a little more weakly for the rest of the fight.',
    best:'heavy hitters, whose blows it whittles down',
    limits:'The weakening on one opponent stops at a fifth. Adds little damage of its own.',intrinsic:'A side weapon: the hero keeps their own weapon and signature.',weight:1},
  {id:'spinach',artifacts:[],name:'Can of spinach',kind:'accessory',universe:'Cartoons',continuity:'Popeye theatrical cartoons',
    basis:'unbound',users:['Popeye','Bluto (on occasion)','Olive Oyl (on occasion)'],
    evidence:[src('spinach','Popeye the Sailor theatrical shorts (Fleischer and Famous Studios)','en.wikipedia.org/wiki/Popeye','Anyone who eats the spinach gets the strength','unchecked')],
    effect:{burst:{below:.5,blows:4,share:.6}},
    effectText:'Saved for when it counts: the first time the hero drops below half health they eat the spinach, and their next four blows hit far harder.',
    best:'opponents who get the hero below half health without finishing them',
    limits:'One can. Nothing happens while the hero is above half health.',intrinsic:'Food, not a unique object. Popeye keeps his own spinach move.',weight:1},
  // ---- Added on the owner's list of 2026-12-11 (second batch). Mjolnir and the assembled Gauntlet are
  // in the pool by his later instruction, which replaces their earlier exclusion.
  {id:'green-lantern-ring',artifacts:[],name:'Green Lantern power ring',kind:'accessory',universe:'DC',continuity:'DC Comics, Green Lantern titles',
    basis:'shared',users:['Abin Sur','Hal Jordan','John Stewart','Guy Gardner','Kyle Rayner'],
    evidence:[src('glring','Showcase #22 (1959) onward: Abin Sur\'s ring passes to Hal Jordan; the Corps issues a ring to each sector\'s Lantern','en.wikipedia.org/wiki/Green_Lantern','Rings are issued by the Guardians and pass from bearer to bearer')],
    effect:{ward:{share:.15,recharge:.03},strike:{share:.20,every:2}},
    effectText:'Hard-light constructs take blows and put green force behind every second strike. Willpower rebuilds the shield a little each round.',
    best:'opponents who chip away slowly while the shield rebuilds',
    limits:'The shield never grows past its starting size.',intrinsic:'Corps issue, one of thousands, so it is never reserved. A Lantern on the team keeps their own ring and moves.',weight:1},
  {id:'silmaril',artifacts:['silmaril'],name:'The Silmarils',kind:'artifact',universe:'Middle-earth',continuity:'The Silmarillion',
    basis:'shared',users:['Fëanor','Morgoth (in the Iron Crown)','Beren and Lúthien','Dior','Elwing','Eärendil','Maedhros','Maglor'],
    evidence:[src('silmaril','The Silmarillion: Fëanor makes the three jewels, Morgoth steals them, Beren and Lúthien recover one, and it passes to Dior, Elwing and Eärendil','tolkiengateway.net/wiki/Silmarils','The line of holders and that the jewels burn hands that have no right to them')],
    effect:{armor:{share:.25,against:['magic','cosmic','reality']},strike:{share:.20,every:2},drain:{rate:.01,from:2}},
    effectText:'The light of the Two Trees blunts spells and powers and puts holy fire behind every second blow. All three jewels together: they scorch the hand that holds them.',
    best:'sorcerers and cosmic powers',
    limits:'Does nothing against ordinary weapons. The burn never finishes the holder on its own.',intrinsic:'All three jewels, as Fëanor made them. A drafted Morgoth, Fëanor, Beren, Lúthien, Eärendil, Maedhros or Maglor reserves it. Anyone may hold them here; the burn is the game\'s nod to the story.',weight:.6},
  {id:'evenstar',artifacts:['evenstar'],name:'Light of the Evenstar',kind:'relic',universe:'Middle-earth',continuity:'The Lord of the Rings film trilogy (2001 to 2003)',
    basis:'shared',users:['Arwen','Aragorn'],
    evidence:[src('evenstar','The Fellowship of the Ring (2001) and The Two Towers (2002): Arwen gives Aragorn her pendant; it calls him back after the warg attack','tolkiengateway.net/wiki/The_Evenstar_(The_Lord_of_the_Rings:_The_Two_Towers_scene)','The pendant is a film object given by Arwen to Aragorn')],
    effect:{save:{share:.25},regen:{rate:.015}},
    effectText:'Arwen\'s grace mends the bearer a little each round and, once, calls them back from the blow that would end their fight.',
    best:'slow, grinding fights',
    limits:'The rescue works once and does not undo an outright finisher.',intrinsic:'One pendant. A drafted Arwen or Aragorn reserves it.',weight:1},
  {id:'super-soldier-serum',artifacts:[],name:'Super-soldier serum',kind:'accessory',universe:'Marvel',continuity:'Marvel Cinematic Universe',
    basis:'unbound',users:['Steve Rogers','Red Skull','Isaiah Bradley','Bucky Barnes','John Walker','the Flag Smashers'],
    evidence:[src('serum','Captain America: The First Avenger (2011), The Falcon and the Winter Soldier (2021)','en.wikipedia.org/wiki/Steve_Rogers_(Marvel_Cinematic_Universe)','Erskine\'s serum and later copies are given to many people')],
    effect:{vigor:{share:.15},strike:{share:.15,every:1,on:'standard'}},
    effectText:'Peak human and then some: the hero enters with more health and their ordinary attacks hit harder.',
    best:'anyone, on a hero who fights hand to hand',
    limits:'Adds nothing to a signature move.',intrinsic:'A dose, not a unique object. A hero who already had the serum keeps their own strength and gains this on top as a game rule.',weight:1},
  {id:'heart-shaped-herb',artifacts:[],name:'Wakandan heart-shaped herb',kind:'accessory',universe:'Marvel',continuity:'Marvel Cinematic Universe',
    basis:'shared',users:['T\'Challa','Killmonger','Shuri','earlier Black Panthers'],
    evidence:[src('herb','Black Panther (2018) and Black Panther: Wakanda Forever (2022): T\'Challa, Killmonger and Shuri each take the herb','en.wikipedia.org/wiki/Black_Panther_(film)','The herb gives the Black Panther\'s strength to whoever takes it')],
    effect:{strike:{share:.20,every:1,on:'standard'},armor:{share:.15,against:PHYSICAL}},
    effectText:'The purple herb grants the Panther\'s strength: ordinary attacks hit harder and weapons bite less deep.',
    best:'fighters with blades, fists and guns',
    limits:'Adds nothing to a signature move. Does nothing against spells and powers.',intrinsic:'A dose, not a unique object. A Black Panther on the team keeps their own powers.',weight:1},
  {id:'palantir',artifacts:['palantir'],name:'Palantír',kind:'relic',universe:'Middle-earth',continuity:'The Lord of the Rings',
    basis:'shared',users:['Saruman','Denethor','Sauron','Peregrin Took','Aragorn'],
    evidence:[src('palantir','The Two Towers and The Return of the King: the Orthanc-stone passes from Saruman to Pippin to Aragorn; Denethor uses the stone of Minas Tirith','tolkiengateway.net/wiki/Palant%C3%ADri','The seeing-stones and who looked into them')],
    effect:{evade:{every:4,aimedOnly:true},strike:{share:.15,every:3},drain:{rate:.01,from:3}},
    effectText:'The seeing-stone shows what the enemy will do: every fourth aimed blow is foreseen and every third strike finds its opening. Looking too long wears on the mind.',
    best:'fighters who must aim their blows',
    limits:'A foreseen blow still grazes. Powers that need no aim are not foreseen.',intrinsic:'One of seven stones, treated as one object. A drafted Saruman or Denethor reserves it.',weight:1},
  {id:'super-mushroom',artifacts:[],name:'Super Mushroom',kind:'accessory',universe:'Super Mario',continuity:'Super Mario series',
    basis:'unbound',users:['Mario','Luigi','Peach','Toad','anyone who touches one'],
    evidence:[src('mushroom','Super Mario Bros. (1985) onward: the mushroom makes whoever takes it grow','www.mariowiki.com/Super_Mushroom','The Super Mushroom\'s effect and that any player character can use it')],
    effect:{vigor:{share:.25}},
    effectText:'The hero grows: they enter the fight with a quarter more health.',
    best:'opponents who deal damage in small amounts',
    limits:'Health only. It adds nothing to attacks.',intrinsic:'An ordinary power-up, not a unique object. Mario\'s own forms are unchanged.',weight:1},
  {id:'poison-mushroom',artifacts:[],name:'Poison Mushroom',kind:'accessory',universe:'Super Mario',continuity:'Super Mario series',target:'enemy',
    basis:'unbound',users:['Mario and Luigi (as victims)','any fighter hit by one in Super Smash Bros.'],
    evidence:[src('poison','Super Mario Bros.: The Lost Levels (1986) onward; Super Smash Bros. series: it harms or shrinks whoever touches it','www.mariowiki.com/Poison_Mushroom','The Poison Mushroom hurts or shrinks the one who takes it')],
    effect:{sap:{share:.18},weaken:{share:.15}},
    effectText:'Use it on one opposing hero: they shrink, entering the fight with less health and landing lighter blows.',
    best:'the other team\'s strongest front-line hero',
    limits:'One opponent only. It cannot knock anyone out by itself.',intrinsic:'An ordinary item, not a unique object. It is the only item used on the other team.',weight:1},
  {id:'pandoras-box',artifacts:['pandoras-box'],name:'Pandora\'s Box',kind:'artifact',universe:'God of War',continuity:'God of War (2005) and God of War III (2010), after the Greek myth',
    basis:'shared',users:['Pandora (myth)','Zeus (sealed it)','Kratos'],
    evidence:[src('box','God of War (2005): Kratos opens the Box and gains the power to kill a god; God of War III (2010): the evils it held and the hope left inside','en.wikipedia.org/wiki/God_of_War_(2005_video_game)','Kratos retrieves and opens Pandora\'s Box'),
      src('myth','Hesiod, Works and Days: the jar releases evils on the world and hope remains inside','en.wikipedia.org/wiki/Pandora%27s_box','The myth of the jar: evils loosed, hope remaining')],
    effect:{strike:{share:.30,every:2},drain:{rate:.03,from:1},save:{share:.20}},
    effectText:'Opening it grants god-killing power on every second blow and looses evils that eat at the opener each round. Hope is still at the bottom: once, it keeps them standing.',
    best:'opponents it can beat before the evils take their toll',
    limits:'The evils never finish the opener on their own. The rescue works once and does not undo an outright finisher.',intrinsic:'One box. A drafted Kratos keeps his own moves; it is not reserved, because no drafted form carries it.',weight:.6},
  {id:'mjolnir',artifacts:['mjolnir'],name:'Mjolnir',kind:'weapon',universe:'Marvel',continuity:'Marvel Cinematic Universe films',
    basis:'shared',users:['Thor','Odin','Vision','Captain America','Jane Foster','Hela (caught and broke it)'],
    evidence:[src('mjolnir','Thor (2011), Avengers: Age of Ultron (2015), Avengers: Endgame (2019), Thor: Love and Thunder (2022)','en.wikipedia.org/wiki/Thor_(Marvel_Cinematic_Universe)','Mjolnir is lifted by Vision, Captain America and Jane Foster as well as Thor')],
    effect:{strike:{share:.30,every:2},stun:{every:2,share:.4}},
    effectText:'Every second blow lands with the hammer and its lightning, and leaves that opponent\'s next blow much weaker.',
    best:'a single heavy hitter, whose next blow it weakens',
    limits:'A knockout blow gains nothing. The stun covers one blow.',intrinsic:'One hammer. A drafted Thor or Worthy Captain America reserves it. In this game anyone can lift it: the owner ruled out worthiness checks.',weight:.6},
  {id:'infinity-gauntlet',artifacts:['infinity-gauntlet'],name:'Infinity Gauntlet',kind:'artifact',universe:'Marvel',continuity:'Marvel Cinematic Universe films',
    basis:'shared',users:['Thanos','Hulk (Stark\'s gauntlet)','Tony Stark (Stark\'s gauntlet)'],
    evidence:[src('gauntlet','Avengers: Infinity War (2018) and Avengers: Endgame (2019): Thanos, Hulk and Stark each use all six stones and each is maimed or killed by it','en.wikipedia.org/wiki/Infinity_Stones','Who wielded the assembled stones and what it cost them')],
    effect:{strike:{share:.35,every:1},ward:{share:.25},save:{share:.30},drain:{rate:.05,from:1}},
    effectText:'All six stones at once: every blow hits far harder, reality shields the wearer and time rewinds one knockout. Wearing it burns the wearer badly every round.',
    best:'everything, for as long as its wearer can stand it',
    limits:'The burn never finishes the wearer on its own. The rescue works once.',intrinsic:'Contains all six Infinity Stones, so it is never rolled when any stone is already on the field, and no stone is rolled beside it.',weight:.2},
  {id:'lightsaber',artifacts:[],name:'Lightsaber',kind:'weapon',universe:'Star Wars',continuity:'Star Wars films',
    basis:'unbound',users:['Han Solo (on Hoth)','Finn','General Grievous','many Jedi and Sith'],
    evidence:[src('saber','The Empire Strikes Back (1980): Han cuts open the tauntaun with Luke\'s saber; The Force Awakens (2015): Finn fights with one; Revenge of the Sith (2005): Grievous','www.starwars.com/databank/finn','Characters without the Force have fought with lightsabers')],
    effect:{strike:{share:.20,every:1,on:'standard'},armor:{share:.10,against:['tech']}},
    effectText:'The hero\'s ordinary attacks become lightsaber cuts, and the blade bats away some blaster fire and gadgets.',
    best:'gadget users and blaster fire',
    limits:'Adds nothing to a signature move. No Force powers come with it.',intrinsic:'A common weapon, not a unique object. A Jedi or Sith on the team keeps their own saber and moves.',weight:1},
  {id:'noisy-cricket',artifacts:[],name:'The Noisy Cricket',kind:'weapon',universe:'Men in Black',continuity:'Men in Black (1997)',
    basis:'unbound',users:['Agent J','Agent K (issues it)'],
    evidence:[src('cricket','Men in Black (1997): K hands J the tiny pistol; its blast throws J backwards','en.wikipedia.org/wiki/Men_in_Black_(1997_film)','The Noisy Cricket is agency equipment with a huge blast and recoil')],
    effect:{strike:{share:.60,every:4,recoil:.04}},
    effectText:'A tiny pistol with an enormous blast: every fourth blow hits far harder than it has any right to, and the kick knocks its holder about.',
    best:'tough opponents, with a hero healthy enough to take the kick',
    limits:'Fires on every fourth blow only. The recoil never finishes the holder on its own.',intrinsic:'Agency equipment, not a unique object.',weight:1},
  {id:'infinity-ray',artifacts:['infinity-ray'],name:'Infinity Ray',kind:'weapon',universe:'Invincible',continuity:'Invincible (Image Comics and the Prime Video series)',
    basis:'unbound',users:['Space Racer'],
    evidence:[src('ray','Invincible, the Viltrumite War: its blasts pass through anything, kill Viltrumites and help to destroy the planet Viltrum','imagecomics.fandom.com/wiki/Space_Racer','What the gun does, and that only Space Racer can fire it in the story')],
    effect:{strike:{share:.55,every:3,pierce:true}},
    effectText:'Every third blow is a shot that nothing stops: it hits much harder, and no item can soften it.',
    best:'opponents hiding behind shields, wards and armour items',
    limits:'Fires on every third blow only. It gets past items, not past an opponent\'s own powers.',intrinsic:'One gun. A drafted Space Racer reserves it. In the story only he can fire it; here anyone can, at the owner\'s request (2027-01-02).',weight:.6},
  {id:'aku-aku-mask',artifacts:['aku-aku'],name:'Aku Aku mask',kind:'relic',universe:'Crash Bandicoot',continuity:'Crash Bandicoot series',
    basis:'shared',users:['Crash Bandicoot','Coco Bandicoot'],
    evidence:[src('aku','Crash Bandicoot (1996) onward: the mask takes a hit for Crash; a third mask makes him briefly invincible','en.wikipedia.org/wiki/Crash_Bandicoot_(video_game)','Aku Aku masks shield the player from damage')],
    effect:{ward:{share:.25}},
    effectText:'The spirit mask floats beside the hero and takes the first blows for them.',
    best:'opponents who open with their biggest blow',
    limits:'The protection is a fixed amount and does not refill.',intrinsic:'One guardian mask. A drafted Crash Bandicoot reserves it.',weight:1},
];

// Signature gear that stays out of the pool, with the reason. The Lasso of Truth is the owner's own
// example (issue #725). Mjolnir was excluded at first and added to the pool by the owner later the same day.
const EXCLUDED=Object.freeze([
  {name:'Lasso of Truth',reason:'Owner example (#725): Wonder Woman\'s signature gear.'},
  {name:'Stormbreaker',reason:'Forged for Thor.'},
  {name:'Captain America\'s shield',reason:'Personal signature gear even though it was later handed on.'},
  {name:'Iron Man armour',reason:'Built by and for Tony Stark.'},
  {name:'Master Sword',reason:'Link\'s signature weapon; it chooses its hero.'},
  {name:'Andúril / Narsil',reason:'The heirloom of Elendil\'s line; Aragorn\'s and Elendil\'s signature sword.'},
  {name:'Glamdring',reason:'Gandalf\'s signature sword in the roster\'s continuity.'},
  {name:'Blade of Olympus, BFG 9000, Triton\'s trident',reason:'Each is the recorded signature move of a drafted character.'},
  {name:'Pokémon held items',reason:'Waiting on the offline Pokémon research.'},
]);

// Composite artifacts: an identity that contains others.
const CONTAINS=Object.freeze({'infinity-gauntlet':['infinity-stone:power','infinity-stone:space','infinity-stone:mind','infinity-stone:reality','infinity-stone:time','infinity-stone:soul']});
// Artifacts a drafted form already carries. `form` limits the entry to that exact form name;
// without it every form of that roster id counts. Read from the forms' own recorded moves on main.
const INTRINSIC=Object.freeze([
  {id:'mcu:thanos',form:'Infinity Gauntlet Thanos',artifacts:['infinity-gauntlet']},
  {id:'mcu:black-panther',form:'Black Panther with Infinity Gauntlet',artifacts:['infinity-gauntlet']},
  {id:'mcu:vision',artifacts:['infinity-stone:mind']},
  {id:'mcu:red-skull',artifacts:['infinity-stone:space']},
  {id:'mcu:eson-the-searcher',artifacts:['infinity-stone:power']},
  {id:'mcu:xu-wenwu',artifacts:['ten-rings']},
  {id:'mcu:shang-chi',artifacts:['ten-rings']},
  {id:'lotr:sauron',form:'Sauron with the One Ring',artifacts:['one-ring']},
  {id:'lotr:frodo-baggins',artifacts:['one-ring']},
  {id:'lotr:bilbo-baggins',artifacts:['one-ring']},
  {id:'lotr:gollum-smeagol',form:'Gollum (Sméagol)',artifacts:['one-ring']},
  {id:'lotr:isildur',artifacts:['one-ring']},
  {id:'harrypotter:harry-potter',form:'Harry Potter with Elder Wand',artifacts:['elder-wand']},
  {id:'harrypotter:albus-dumbledore',form:'Dumbledore with Elder Wand',artifacts:['elder-wand']},
  {id:'harrypotter:lord-voldemort',form:'Voldemort with Elder Wand',artifacts:['elder-wand']},
  {id:'harrypotter:gellert-grindelwald',form:'Grindelwald with Elder Wand',artifacts:['elder-wand']},
  {id:'starwars:bo-katan-kryze',artifacts:['darksaber']},
  {id:'starwars:moff-gideon',artifacts:['darksaber']},
  {id:'dc:doctor-fate',artifacts:['helmet-of-fate']},
  {id:'mcu:thor',artifacts:['mjolnir']},
  {id:'mcu:captain-america',form:'Worthy Captain America',artifacts:['mjolnir']},
  {id:'lotr:morgoth-melkor',artifacts:['silmaril']},{id:'lotr:feanor',artifacts:['silmaril']},{id:'lotr:beren-erchamion',artifacts:['silmaril']},
  {id:'lotr:luthien-tinuviel',artifacts:['silmaril']},{id:'lotr:earendil',artifacts:['silmaril']},{id:'lotr:maedhros',artifacts:['silmaril']},{id:'lotr:maglor',artifacts:['silmaril']},
  {id:'lotr:arwen-undomiel',artifacts:['evenstar']},{id:'lotr:aragorn',artifacts:['evenstar']},
  {id:'lotr:saruman',artifacts:['palantir']},{id:'lotr:denethor-ii',artifacts:['palantir']},
  {id:'games:crash-bandicoot',artifacts:['aku-aku']},
  {id:'invincible:space-racer',artifacts:['infinity-ray']},
]);

const byId=new Map(CATALOG.map(item=>[item.id,item]));
const get=id=>byId.get(id)||null;
// Every identity an artifact stands for, including what a composite contains. Two artifacts clash when
// these sets overlap, so a stone blocks the Gauntlet that holds it and the Gauntlet blocks its stones,
// while two different stones never block each other.
function expand(identities){
  const out=new Set();
  for(const id of identities||[]){out.add(id);for(const part of CONTAINS[id]||[])out.add(part);}
  return out;
}
const identitiesOf=item=>expand(item?.artifacts||[]);
const candidatesOf=roster=>Array.isArray(roster)?roster.filter(Boolean):Object.values(roster||{}).filter(Boolean);
// Identities already on the field in the drafted forms of every side.
function reserved(rosters){
  const held=[];
  for(const roster of rosters||[])for(const c of candidatesOf(roster)){
    for(const entry of INTRINSIC)if(entry.id===c.id&&(!entry.form||entry.form===c.n))held.push(...entry.artifacts);
  }
  return expand(held);
}
const clash=(item,taken)=>[...identitiesOf(item)].some(id=>taken.has(id));
function legalPool(rosters,takenItems=[],catalog=CATALOG){
  const taken=reserved(rosters);
  const used=new Set();
  for(const id of takenItems){const item=typeof id==='string'?get(id)||catalog.find(x=>x.id===id):id;if(!item)continue;used.add(item.id);for(const x of identitiesOf(item))taken.add(x);}
  return catalog.filter(item=>!used.has(item.id)&&!clash(item,taken));
}

// A private seeded stream (xmur3 + mulberry32), so a roll never touches the fight's own dice.
function stream(seed){
  let h=1779033703^String(seed).length;
  for(let i=0;i<String(seed).length;i++){h=Math.imul(h^String(seed).charCodeAt(i),3432918353);h=h<<13|h>>>19;}
  h=Math.imul(h^(h>>>16),2246822507);h=Math.imul(h^(h>>>13),3266489909);let t=(h^=h>>>16)>>>0;
  return()=>{t=(t+0x6d2b79f5)>>>0;let x=Math.imul(t^(t>>>15),1|t);x^=x+Math.imul(x^(x>>>7),61|x);return((x^(x>>>14))>>>0)/4294967296;};
}
function draw(pool,rng){
  if(!pool.length)return null;
  const total=pool.reduce((sum,item)=>sum+(item.weight||1),0);
  let roll=rng()*total;
  for(const item of pool){roll-=item.weight||1;if(roll<0)return item;}
  return pool[pool.length-1];
}
// One roll per side for one fight. `seed` names the fight; the same seed and rosters always give the
// same rolls, so a reload or a replay cannot change them. `fixed[side]` keeps a roll that was already
// revealed (a string id, or null for "nothing was available"); only undefined sides are rolled.
// The sides roll in a seeded order and the second never sees an item that shares an identity with the first.
// An exhausted pool gives that side null: no item this fight, no substitute and no second roll.
function rollFight(seed,rosters,options={}){
  // `reserve` lists further teams whose own gear must stay out of the pool (the second rival of a two-fight finale).
  const catalog=options.catalog||CATALOG,fixed=options.fixed||[],all=[...rosters,...(options.reserve||[])];
  const rolls=rosters.map((_,side)=>fixed[side]===undefined?undefined:fixed[side]);
  const order=rosters.map((_,side)=>side);
  if(stream(seed+':item-order')()<.5)order.reverse();
  for(const side of order){
    if(rolls[side]!==undefined)continue;
    const pool=legalPool(all,rolls.filter(Boolean),catalog);
    rolls[side]=draw(pool,stream(seed+':item:'+side))?.id??null;
  }
  return rolls;
}
// Is this decision legal for this fight? Returns '' when it is, otherwise the reason. `roster` is the team
// the item is used on: the side's own team, or the other team for an item with target:'enemy'.
function illegal(decision,roster,rosters,otherItems=[]){
  if(!decision||decision.id==null)return '';
  const item=get(decision.id);
  if(!item)return 'unknown item';
  if(clash(item,reserved(rosters)))return 'already carried by a drafted hero';
  for(const other of otherItems){const o=get(other);if(o&&(o.id===item.id||clash(item,identitiesOf(o))))return 'already in this fight';}
  if(decision.hero!=null&&!candidatesOf(roster).some(c=>c.id===decision.hero))return item.target==='enemy'?'that hero is not on the other team':'hero is not on this team';
  return '';
}
// ---- Roles, durations and best users (owner design, approved 2026-12-11) ---------------------------
// The same item does a different job by where its holder stands: on a Tank, on a Damage dealer, or on
// the Commander, where it changes the army the Commander leads and not the heroes. `duration` says
// whether it is a steady bonus, one big moment, or a job that changes by role. `best` names the kinds
// of hero who get more from it (data/item-users.js buckets, never lists of characters); `less` names
// the kinds who already have what it gives. Everyone may still use everything.
// A role entry is [effect, text]; a null effect means the item's own `effect` above. The Commander
// entry is [effect on the Commander in a last stand, army effect, text].
const ARM_ALL=['physical','melee','tech','toxin','energy','elemental'];
const ORC_ARMIES=['angband-host','morgul-host','moria-orcs'];
const ROLE_RULES={
  'power-stone':{duration:'single',best:['heavy'],less:['nosignature'],
    tank:[{nova:{below:.5,share:.22}},'Single use. The first time the holder drops below half health, a shockwave hits every enemy in the fight.'],
    damage:[{strike:{share:2,uses:1,on:'signature',orFirst:true}},'Single use. The holder\'s first signature move lands at triple force (their first blow, if they have no signature move).'],
    commander:[null,{charge:1.6},'Each company\'s first charge hits much harder.']},
  'space-stone':{duration:'single',best:['teleporter'],bestUses:true,
    tank:[{save:{share:.35,scope:'team',others:true}},'Single use. Once, a teammate about to be knocked out is pulled through a fold in space and fights on.'],
    damage:[{strike:{share:1.2,uses:1}},'Single use. The holder\'s first blow comes from behind the enemy line at more than double force.'],
    commander:[null,{defense:.12},'The army slips out of the worst of every exchange and loses fewer troops.']},
  'mind-stone':{duration:'single',best:['psychic'],bestUses:true,
    tank:[{nullify:{uses:1,min:.2,scope:'team',resist:['robot','psychic']}},'Single use. The first heavy blow aimed at anyone on the team is stopped: its attacker is made to hold back. Robots and psychics cannot be made to.'],
    damage:[{nullify:{uses:1,min:.15,turn:true,resist:['robot','psychic']}},'Single use. The first heavy blow aimed at the holder is turned onto one of the attacker\'s own teammates. Robots and psychics cannot be turned.'],
    commander:[null,{fear:{strikes:3,share:.6}},'The enemy army hesitates: its first three attacks do far less.']},
  'reality-stone':{duration:'single',best:['spellcaster'],
    tank:[{nullify:{uses:1,on:'signature'}},'Single use. The first signature move aimed at the holder is unmade.'],
    damage:[{strike:{share:.9,uses:1,pierce:true}},'Single use. The holder\'s first blow lands at nearly double force, and no item can soften it.'],
    commander:[null,{attack:.1,defense:.1},'The ground itself favours the army: it hits harder and loses fewer troops.']},
  'time-stone':{duration:'single',best:['spellcaster'],less:['selfhealer'],
    tank:[{save:{share:.35,scope:'tanks'}},'Single use. Once, the knockout of the holder or of the other tank is rewound.'],
    damage:[null,'Single use. Once, the blow that would knock the holder out is rewound and they fight on.'],
    commander:[null,{defense:.18},'The army\'s worst moments are rewound: clearly fewer losses.']},
  'soul-stone':{duration:'single',
    tank:[{inherit:{share:.2,cap:2}},'When a teammate falls, the holder takes on part of their strength: more health and harder blows for the rest of the fight, twice at most.'],
    damage:[{feast:{uses:1},lifesteal:{share:.08}},'Single use. The holder\'s first knockout restores them to full health. A little of every wound they deal comes back too.'],
    commander:[null,{attack:.08,defense:.08},'The fallen strengthen the living: the army hits a little harder and holds a little better.']},
  'ten-rings':{duration:'role',best:['martial'],
    tank:[{armor:{share:.15,all:true},regen:{rate:.01}},'The rings circle as a guard: every blow lands a little lighter, and a little health returns each round.'],
    damage:[null,'The rings fly with every blow, and their bearer does not tire: a little health returns each round.'],
    commander:[null,{attack:.1},'The army drills under the rings and hits harder.']},
  'pym-particles':{duration:'role',best:['sizechanger'],less:['giant'],
    tank:[{vigor:{share:.3}},'The holder grows giant and enters the fight with much more health.'],
    damage:[null,'The holder shrinks out of the way of every fifth blow and grows into every third of their own.'],
    commander:[null,{noSupport:true},'The enemy army\'s support piece (walker, tank or beast) is shrunk and takes no part in the battle.']},
  'one-ring':{duration:'cost',best:['stealth'],
    tank:[null,'The wearer fades from sight: every third aimed blow misses them. The Ring wears them down each round.'],
    damage:[{evade:{every:3,aimedOnly:true},strike:{share:.25,perRound:true},drain:{rate:.02,from:2}},'The wearer fades from sight: every third aimed blow misses, and their first blow each round comes from hiding. The Ring wears them down each round.'],
    commander:[{drain:{rate:.02,from:1}},{attack:.18},'The army is dominated and hits clearly harder. The Ring wears the Commander down.']},
  'mithril-coat':{duration:'permanent',best:['small'],less:['armoured'],
    tank:[null,'A coat of dwarf-mail as light as a feather: blades, spear-thrusts and stings do far less.'],
    damage:[{armor:{share:.2,against:['physical','melee','toxin'],nativeMax:true}},'Dwarf-mail under the tunic: blades, spear-thrusts and stings do less.'],
    commander:[{armor:{share:.35,against:['physical','melee','toxin'],nativeMax:true}},null,'No army effect. The Commander is much harder to bring down in a last stand.']},
  'sting':{duration:'permanent',best:['blade','small'],
    tank:[{alert:{share:.4}},'The blade glows when enemies come: the first blow from each new attacker lands much lighter.'],
    damage:[null,'Ordinary attacks bite deeper, and far deeper against orcs and great spiders.'],
    commander:[null,{attack:.03,versus:{ids:ORC_ARMIES,attack:.3}},'The army is warned: it hits far harder against orc armies.']},
  'darksaber':{duration:'permanent',best:['blade'],
    tank:[{armor:{share:.3,against:['tech','energy','elemental']},strike:{share:.1,every:1,on:'standard'}},'The black blade parries blasters, energy weapons and fire, and adds a little to ordinary attacks.'],
    damage:[null,'Ordinary attacks become lightsaber cuts, and each opponent its holder knocks out makes every later cut stronger.'],
    commander:[null,{attack:.12},'The army rallies to the blade and hits harder.']},
  // "Unarmoured heroes gain a lot" is the ordinary case here: it is the armoured and invulnerable who gain little.
  'beskar-armor':{duration:'permanent',less:['armoured'],
    tank:[{armor:{share:.4,against:ARM_ALL,nativeMax:true}},'Mandalorian iron: lightsabers, blasters, energy weapons, fire and ordinary blows do far less.'],
    damage:[{armor:{share:.22,against:ARM_ALL,nativeMax:true}},'Beskar plates: lightsabers, blasters, fire and ordinary blows do less.'],
    commander:[null,{ranged:.25},'The front rank is plated: the army loses fewer troops to ranged fire.']},
  'elder-wand':{duration:'permanent',best:['spellcaster'],half:true,less:['nosignature'],
    tank:[{ward:{share:.2},armor:{share:.25,against:['magic','psychic','reality']}},'The wand strengthens every ward: the first blows are swallowed and spells and powers land lighter.'],
    damage:[null,'The most powerful wand ever made: the hero\'s signature moves, and only those, hit much harder.'],
    commander:[null,null,'No army effect: the wand answers to one master.']},
  'sword-of-gryffindor':{duration:'role',best:['blade'],
    tank:[{harden:{step:.04,cap:.32}},'Goblin silver takes in what makes it stronger: each blow taken hardens the holder\'s guard a little more.'],
    damage:[null,'Each ordinary attack that lands makes the next one hit a little harder.'],
    commander:[null,{attack:.14,defense:.1},'Inspiration: the army hits harder and holds its nerve.']},
  'felix-felicis':{duration:'single',
    tank:[null,'Liquid luck for six rounds: every second blow aimed at the drinker goes astray.'],
    damage:[{strike:{share:.25,every:1,untilRound:6},evade:{every:4,untilRound:6}},'Liquid luck for six rounds: the drinker\'s blows find weak points, and every fourth blow aimed at them goes astray.'],
    commander:[null,{opening:3},'The first clash goes your way: the enemy\'s first three attacks on the army cost it nothing.']},
  'helmet-of-fate':{duration:'role',best:['spellcaster'],
    tank:[{ward:{share:.22,scope:'tanks'}},'Nabu\'s wards cover both tanks and swallow the first blows aimed at either.'],
    damage:[{strike:{share:.25,every:3},ward:{share:.1}},'Every third strike carries the magic of Order, behind a light ward.'],
    commander:[null,{defense:.1},'The army is warded and loses fewer troops.']},
  'kryptonite':{duration:'permanent',
    tank:[{repel:{versus:KRYPTONIANS,share:.5}},'Kryptonians who strike the holder are weakened: their blows land at half force. Against anyone else it is a green rock.'],
    damage:[null,'Against a Kryptonian, every blow the holder lands hits far harder. Against anyone else it is a green rock.'],
    commander:[{repel:{versus:KRYPTONIANS,share:.5}},null,'No army effect. Kryptonians who reach the Commander are weakened.']},
  'super-star':{duration:'single',
    tank:[{ward:{share:.4,untilRound:3,thorns:.05}},'Invincible for three rounds: a large amount of harm bounces off, and whoever hits the holder is hurt by it.'],
    damage:[{ward:{share:.3,untilRound:3},strike:{share:.3,every:1,untilRound:3}},'Invincible for three rounds: harm bounces off and the holder runs straight through, hitting harder.'],
    commander:[null,{opening:4},'The army\'s first charge is untouchable: the enemy\'s first four attacks on it cost it nothing.']},
  'chaos-emerald':{duration:'permanent',best:['speedster'],
    tank:[{evade:{every:4}},'Quickened: every fourth blow aimed at the holder is outrun.'],
    damage:[null,'The holder\'s blows hit harder the longer the fight goes on, and every sixth blow against them is outrun.'],
    commander:[null,{charge:1.3,attack:.05},'The army moves faster: every company\'s first charge hits harder.']},
  'energy-sword':{duration:'permanent',best:['blade'],
    tank:[{alert:{share:.3},riposte:{share:.5}},'The first blow from each new attacker is met with a counter-lunge: it lands lighter and the attacker is cut in return.'],
    damage:[null,'The first blow the hero lands on each opponent hits far harder, and ordinary attacks after that a little harder.'],
    commander:[null,{charge:1.5},'One elite charge: every company\'s first charge hits much harder.']},
  'green-destiny':{duration:'permanent',best:['blade','martial'],
    tank:[{disarm:{step:.05,cap:.25}},'It cuts other weapons apart: everyone who hits the holder hits a little more weakly afterwards.'],
    damage:[null,'Each ordinary attack that lands leaves that opponent hitting a little more weakly for the rest of the fight.'],
    commander:[null,{commandCut:.08},'The enemy Commander is out-duelled: their army fights worse under them.']},
  'spinach':{duration:'single',best:['powerless'],
    tank:[{brace:{below:.5,blows:4,share:.6}},'Single use. The first time the hero drops below half health they eat the spinach and cannot be moved: the next four blows land far lighter.'],
    damage:[null,'Single use. The first time the hero drops below half health they eat the spinach, and their next four blows hit far harder.'],
    commander:[null,{attack:.1},'The troops get their greens: the army hits harder.']},
  'green-lantern-ring':{duration:'role',best:['powerless'],
    tank:[{ward:{share:.25,recharge:.04,scope:'tanks'}},'Shield constructs and bubbles cover the holder and the other tank, and willpower rebuilds them each round.'],
    damage:[null,'Hard-light constructs put green force behind every second strike, behind a light shield that rebuilds.'],
    commander:[null,{ranged:.3},'A green dome over the troops: the army loses far fewer to ranged fire.']},
  'silmaril':{duration:'cost',
    tank:[{armor:{share:.3,against:['magic','cosmic','reality','psychic'],scope:'tanks'},drain:{rate:.01,from:2}},'Holy light blunts spells and powers aimed at either tank. The jewels scorch the hand that holds them.'],
    damage:[null,'The light of the Two Trees blunts spells and powers and puts holy fire behind every second blow. The jewels scorch the hand that holds them.'],
    commander:[{drain:{rate:.02,from:1}},{attack:.25,defense:.2},'A hallowed army: the biggest army boost of any item, to its attack and its defence. The jewels scorch the Commander.']},
  'evenstar':{duration:'permanent',less:['selfhealer'],
    tank:[null,'Arwen\'s grace mends the bearer a little each round and, once, calls them back from the blow that would end their fight.'],
    damage:[null,'Arwen\'s grace mends the bearer a little each round and, once, calls them back from the blow that would end their fight.'],
    commander:[null,{defense:.12},'The army\'s wounded return to the line: it loses fewer troops.']},
  'super-soldier-serum':{duration:'permanent',best:['powerless'],less:['mighty'],
    tank:[{vigor:{share:.25}},'Peak human and then some: the hero enters with much more health.'],
    damage:[{vigor:{share:.1},strike:{share:.2,every:1,on:'standard'}},'Peak human and then some: a little more health and harder ordinary attacks.'],
    commander:[{vigor:{share:.2},strike:{share:.15,every:1,on:'standard'}},null,'No army effect (one dose). The Commander fights better in a last stand.']},
  'heart-shaped-herb':{duration:'permanent',best:['powerless'],less:['mighty'],
    tank:[{armor:{share:.25,against:['physical','melee','tech','toxin']},vigor:{share:.1}},'The Panther\'s strength: weapons bite less deep and the hero enters with a little more health.'],
    damage:[{strike:{share:.25,every:1,on:'standard'},armor:{share:.1,against:['physical','melee','tech','toxin']}},'The Panther\'s strength: ordinary attacks hit harder and weapons bite a little less deep.'],
    commander:[null,{attack:.05,bonusFor:{ids:['dora-milaje'],attack:.25,defense:.15}},'The army hits a little harder, and far harder and steadier if it is the Dora Milaje.']},
  'palantir':{duration:'role',best:['psychic'],
    tank:[{evade:{every:3,aimedOnly:true},drain:{rate:.01,from:3}},'The seeing-stone shows what is coming: every third aimed blow is foreseen. Looking too long wears on the mind.'],
    damage:[{strike:{share:.25,every:3},drain:{rate:.01,from:3}},'The seeing-stone shows the opening: every third strike hits harder. Looking too long wears on the mind.'],
    commander:[{drain:{rate:.015,from:1}},{noDoctrine:true},'Strongest here: the Commander sees the enemy plan, and the enemy army loses its fighting style for the battle. Looking wears on the Commander.']},
  'super-mushroom':{duration:'permanent',best:['small'],less:['giant'],
    tank:[{vigor:{share:.25}},'The hero grows: they enter the fight with a quarter more health.'],
    damage:[{vigor:{share:.2},strike:{share:.08,every:1}},'The hero grows: more health and a little more reach behind every blow.'],
    commander:[null,null,'No army effect.']},
  'poison-mushroom':{duration:'single',less:['giant'],
    tank:[{sap:{share:.25}},'Used on an enemy tank: they shrink and enter the fight with much less health.'],
    damage:[{sap:{share:.12},weaken:{share:.22}},'Used on an enemy damage dealer: they shrink, with less health and lighter blows.'],
    commander:[{sap:{share:.15}},{commandCut:.12},'Used on the enemy Commander: their army fights worse under them.']},
  'pandoras-box':{duration:'single',
    tank:[{wrath:{share:.2}},'Single use. The box opens when its holder falls, and the evils inside hit every enemy in the fight.'],
    damage:[{strike:{share:.45,every:1,untilRound:4},drain:{rate:.04,from:5},save:{share:.2}},'Opened at the start: god-killing power for four rounds, then the evils eat at the opener. Hope is at the bottom: once, it keeps them standing.'],
    commander:[null,{fear:{strikes:6,share:.4}},'Fear grips the enemy army: its first six attacks do much less.']},
  'mjolnir':{duration:'role',best:['lightning','flyer'],
    tank:[{shock:{every:2,share:.4}},'Lightning guard: every second attacker who hits the holder is stunned, and their next blow is much weaker.'],
    damage:[null,'Every second blow lands with the hammer and its lightning, and leaves that opponent\'s next blow much weaker.'],
    commander:[null,{kills:{every:2,n:1}},'A storm over the battlefield: lightning strikes enemy troops through the battle.']},
  'infinity-gauntlet':{duration:'single',best:['giant'],
    tank:[{aegis:{rounds:1},drain:{rate:.03,from:2}},'Single use. For the holder\'s first round, reality shields the whole team: no blow does real harm. Wearing it burns the wearer each round after.'],
    damage:[{snap:{share:.5,cost:.4}},'Single use, the snap: every enemy in the fight loses half their health, and the wearer is badly burned.'],
    commander:[{snap:{share:0,cost:.6}},{snap:.5},'The snap: half the enemy army is gone before the battle starts. The Commander barely survives it.']},
  'lightsaber':{duration:'permanent',best:['blade','telekinetic'],
    tank:[{armor:{share:.3,against:['tech','energy']},strike:{share:.08,every:1,on:'standard'}},'The blade bats away blaster fire, energy weapons and gadgets, and adds a little to ordinary attacks.'],
    damage:[null,'The hero\'s ordinary attacks become lightsaber cuts, and the blade bats away some blaster fire and gadgets.'],
    commander:[null,null,'No army effect.']},
  'noisy-cricket':{duration:'permanent',best:['marksman','heavy'],
    tank:[{parry:{every:3,share:.6}},'The blast knocks attackers back: every third blow aimed at the holder lands far lighter.'],
    damage:[null,'Every fourth blow hits far harder than it has any right to, and the kick knocks its holder about.'],
    commander:[null,null,'No army effect.']},
  'infinity-ray':{duration:'permanent',best:['marksman'],
    tank:[{riposte:{share:.35},strike:{share:.3,every:3,pierce:true}},'The first time each new attacker strikes the holder, a shot answers them. Every third blow hits harder, and no item can soften it.'],
    damage:[null,'Every third blow is a shot that nothing stops: it hits much harder, and no item can soften it.'],
    commander:[null,{attack:.1,noSupport:true},'One shot goes straight through the enemy\'s support piece (walker, tank or beast), which takes no part in the battle, and the army hits harder.']},
  'aku-aku-mask':{duration:'charges',
    tank:[{block:{charges:3,scope:'tanks'}},'Three charges: the mask takes the first three blows aimed at the holder or at the other tank.'],
    damage:[{block:{charges:2}},'Two charges: the mask takes the first two blows aimed at the holder.'],
    commander:[null,null,'No army effect.']},
};
// "Most effective against", as approved in the owner's item tracker (2026-12-11).
const AGAINST={'power-stone':'high-health tanks','space-stone':'flanking armies and ambushers','mind-stone':'brutes with no mental defence',
  'reality-stone':'armour, shields and wards','time-stone':'teams that rely on one knockout blow','soul-stone':'long fights with many knockouts',
  'ten-rings':'long fights of many small blows','pym-particles':'single heavy hitters','one-ring':'fighters who must aim','mithril-coat':'blades, spears and poison',
  'sting':'orcs and great spiders','darksaber':'teams of weaker heroes','beskar-armor':'lightsabers, blasters, energy weapons and fire','elder-wand':'anyone',
  'sword-of-gryffindor':'tough opponents','felix-felicis':'teams that strike fast early','helmet-of-fate':'magic users','kryptonite':'Kryptonians',
  'super-star':'teams that open with their biggest blows','chaos-emerald':'opponents who drag the fight out','energy-sword':'teams of many heroes',
  'green-destiny':'heavy hitters and weapon users','spinach':'opponents who wound but do not finish','green-lantern-ring':'opponents who chip away slowly',
  'silmaril':'sorcerers and cosmic powers','evenstar':'slow, grinding fights','super-soldier-serum':'anyone','heart-shaped-herb':'blades, fists and guns',
  'palantir':'fighters who must aim, and armies with a strong fighting style','super-mushroom':'opponents who deal damage in small amounts',
  'poison-mushroom':'the other team\'s strongest front-line hero','pandoras-box':'opponents it can beat before the evils take their toll',
  'mjolnir':'a single heavy hitter','infinity-gauntlet':'everything','lightsaber':'gadget users and blaster fire','noisy-cricket':'tough opponents','infinity-ray':'shields, wards and armour items',
  'aku-aku-mask':'opponents who open with their biggest blow'};
const DURATION_TEXT={permanent:'Lasts the whole battle',cost:'Lasts the whole battle, at a cost',single:'Single use',role:'Lasts the whole battle, job by position',charges:'A few charges'};
const BEST_MULT=1.5,LESS_MULT=.4,OTHERS_MULT=.5;
// The army numbers in ROLE_RULES are relative sizes; this turns them into shares of the army's blows and losses.
const ARMY_SCALE=3.5;
const users=()=>root?.DA_ITEM_USERS||(typeof require==='function'?(()=>{try{return require('./item-users.js');}catch{return null;}})():null);
// Which job a hero in this position does with an item.
const roleOf=pos=>pos?.coach||pos?.id==='cmd'?'commander':pos?.tank?'tank':'damage';
// How well this hero fits the item: 'best', 'less' or ''. Buckets only; never a list of characters.
function fitOf(item,cand){
  const rule=ROLE_RULES[item?.id],U=users();
  if(!rule||!U||!cand)return '';
  if((rule.less||[]).some(b=>U.inBucket(cand,b)))return 'less';
  if((rule.best||[]).some(b=>U.inBucket(cand,b)))return 'best';
  return rule.half?'half':'';
}
// The bucket that decided the fit, for the card's plain-language line.
function fitBucket(item,cand,fit){
  const rule=ROLE_RULES[item?.id],U=users();
  if(!rule||!U||(fit!=='best'&&fit!=='less'))return '';
  return (rule[fit]||[]).find(b=>U.inBucket(cand,b))||'';
}
// Bigger or smaller by fit. Costs (drain, recoil, the snap's price) and counts are never scaled.
function scaled(effect,m,extraUse){
  if(m===1)return effect;
  const out={};
  for(const [k,v] of Object.entries(effect)){
    if(k==='drain'||!v||typeof v!=='object'){out[k]=v;continue;}
    const c={...v};
    // The snap takes half whoever wears it; a giant or a cosmic being only survives the burn better.
    if(k==='snap'){if(m>1)c.cost=c.cost/m;out[k]=c;continue;}
    // A best user of a one-moment item gets a second moment, not a bigger one.
    if(extraUse&&m>1&&(typeof c.uses==='number'||k==='save')){c.uses=(c.uses||1)+1;out[k]=c;continue;}
    for(const f of ['share','step','cap'])if(typeof c[f]==='number')c[f]*=m;
    if(k==='regen'&&typeof c.rate==='number')c.rate*=m;
    if(k==='ward'&&typeof c.recharge==='number')c.recharge*=m;
    out[k]=c;
  }
  return out;
}
// What an item does for one hero in one position: {role, effect, text, army, fit}.
function jobFor(item,pos,cand){
  const rule=ROLE_RULES[item?.id],role=roleOf(pos);
  if(!item)return null;
  if(!rule)return {role,effect:item.effect,text:item.effectText,army:null,fit:''};
  const entry=rule[role],fit=fitOf(item,cand),m=fit==='best'?BEST_MULT:fit==='less'?LESS_MULT:fit==='half'?OTHERS_MULT:1;
  const base=role==='commander'?entry[0]||{}:entry[0]||item.effect;
  return {role,effect:scaled(base,m,rule.bestUses),text:entry[entry.length-1],army:role==='commander'?entry[1]:null,fit:fit==='half'?'':fit,mult:m,
    bucket:fitBucket(item,cand,fit),base:role!=='commander'&&!entry[0]};
}
// For the card: every job of an item, and who uses it best.
function describe(item){
  const rule=ROLE_RULES[item?.id],U=users();
  if(!rule)return null;
  const names=list=>(list||[]).map(b=>U?U.label(b):b);
  return {duration:rule.duration,durationText:DURATION_TEXT[rule.duration],tank:rule.tank[1],damage:rule.damage[1],commander:rule.commander[2],
    army:!!rule.commander[1],best:names(rule.best),less:names(rule.less),half:!!rule.half,against:AGAINST[item.id]||item.best};
}
// The army side of a Commander's item, read by army-beta/battle.js when the battle starts. Returns one
// entry per side: what that side's army enjoys and what an enemy item has done to it. An item used on
// the enemy Commander (the Poison Mushroom) lands on that Commander's own army. `forceIds` are the two
// army ids, for the items that favour or hunt a particular army.
function armyEffects(teams,forceIds=[]){
  const blank=()=>({attack:0,defense:0,ranged:0,charge:1,opening:0,edge:0,storm:null,feared:null,unsupported:false,undoctrined:false,snapped:0,stats:null,sources:[]});
  const mods=[blank(),blank()];
  let any=false;
  teams.forEach((team,side)=>{
    if(team)delete team.itemArmy;
    const d=team?.item,item=d&&get(d.id);
    if(!item||d.hero==null)return;
    const on=item.target==='enemy'?1-side:side,foe=1-side;
    const row=(teams[on]?.rows||[]).find(r=>r.cand&&r.cand.id===d.hero);
    if(!row||roleOf(row.pos)!=='commander')return;
    const a=jobFor(item,row.pos,row.cand)?.army;
    if(!a)return;
    any=true;
    const stats={added:0,prevented:0,uses:0,text:ROLE_RULES[item.id].commander[2]};
    team.itemArmy=stats;
    const mine=mods[side],theirs=mods[foe],K=ARMY_SCALE;
    mine.stats=stats;mine.sources.push(item.name);
    mine.attack+=K*((a.attack||0)+(a.versus&&a.versus.ids.includes(forceIds[foe])?a.versus.attack:0)+(a.bonusFor&&a.bonusFor.ids.includes(forceIds[side])?a.bonusFor.attack:0));
    mine.defense+=K*((a.defense||0)+(a.bonusFor&&a.bonusFor.ids.includes(forceIds[side])?a.bonusFor.defense:0));
    mine.ranged+=K*(a.ranged||0);
    if(a.charge)mine.charge=a.charge;
    if(a.opening)mine.opening=a.opening;
    if(a.kills)mine.storm={...a.kills,stats};
    if(a.fear)theirs.feared={...a.fear,left:a.fear.strikes,stats};
    if(a.noSupport){theirs.unsupported=true;theirs.by=stats;}
    if(a.noDoctrine){theirs.undoctrined=true;theirs.by=stats;}
    if(a.commandCut){theirs.edge-=a.commandCut;stats.uses++;}
    if(a.snap){theirs.snapped=a.snap;theirs.snapBy=stats;}
  });
  return any?mods:null;
}

const DEFENSIVE=['armor','ward','save','evade','block','nullify','alert','harden','repel','parry','brace','disarm','shock','aegis'];
// The CPU plays by the same rules: one roll, one drafted hero of its own, or decline. It weighs every
// hero it could give the item to by the job the item would do there and by how well the hero fits it,
// and declines only an item that can do nothing in this fight.
function cpuEquip(itemId,rows,enemyRoster,options={}){
  const item=get(itemId);
  if(!item)return {id:itemId??null,hero:null};
  // An item used on the other team goes on their first front-line hero.
  if(item.target==='enemy'){const foe=candidatesOf(enemyRoster)[0];return {id:item.id,hero:foe?foe.id:null};}
  const foes=candidatesOf(enemyRoster);
  const useless=e=>{const keys=Object.keys(e||{});if(!keys.length)return true;
    return keys.every(k=>(k==='strike'||k==='repel'||k==='bane')&&e[k].versus&&!foes.some(c=>e[k].versus.includes(c.id)));};
  const order=(a,b)=>b.score-a.score||(Number(b.row.fit)||0)-(Number(a.row.fit)||0)||String(a.row.cand.id).localeCompare(String(b.row.cand.id));
  const scored=rows.filter(r=>r.cand&&!r.pos?.bench).map(row=>{
    const job=jobFor(item,row.pos,row.cand);
    // Without armies the Commander never fights.
    if(job.role==='commander')return {row,score:options.army===false?0:job.army&&options.army?1.4:useless(job.effect)?0:.2};
    if(useless(job.effect))return {row,score:0};
    const protective=Object.keys(job.effect).every(k=>DEFENSIVE.includes(k)||k==='regen'||k==='vigor'||k==='drain');
    // A shield belongs at the front, a weapon with the damage dealers.
    return {row,score:(job.mult||1)*(protective===(job.role==='tank')?1.3:1)};
  }).sort(order);
  const pick=scored[0]&&scored[0].score>0?scored[0].row:null;
  return {id:item.id,hero:pick?pick.cand.id:null};
}

// ---- Combat layer -------------------------------------------------------------------------------
// attach() is called once by resolveBrawlCombat. It never edits a fighter's own kit: every effect is
// applied in the four hooks below, on top of what the hero already does, and uses no dice.
function attach(teams,fighters,log){
  const decisions=teams.map(team=>team?.item||null);
  if(!decisions.some(Boolean))return null;
  const rosters=teams.map(team=>(team?.rows||[]).filter(r=>r.cand).map(r=>r.cand));
  const rowOf=(side,id)=>(teams[side]?.rows||[]).find(r=>r.cand&&r.cand.id===id)||null;
  // `carried`: a hero's own item. `cursed`: an item the other team used on them (they can have both).
  const records=[],carried=new Map(),cursed=new Map();
  decisions.forEach((decision,side)=>{
    if(!decision)return;
    const item=get(decision.id);
    const others=decisions.filter((d,i)=>i<side&&d?.id!=null&&d.hero!=null).map(d=>d.id);
    const onEnemy=item?.target==='enemy',on=onEnemy?1-side:side;
    const why=illegal(decision,rosters[on]||[],rosters,others);
    const hero=(rosters[on]||[]).find(c=>c.id===decision.hero)||null;
    const row=hero?rowOf(on,hero.id):null;
    const job=item&&hero&&!why?jobFor(item,row?.pos,hero):null;
    const record={side,itemId:decision.id??null,name:item?.name||'',kind:item?.kind||'',universe:item?.universe||'',
      heroId:hero&&!why?hero.id:null,heroName:hero&&!why?hero.n:'',onEnemy,declined:decision.id!=null&&decision.hero==null,
      exhausted:decision.id==null,void:why,effectText:job?.text||item?.effectText||'',role:job?.role||'',fit:job?.fit||'',
      duration:ROLE_RULES[item?.id]?.duration||'',army:job?.army?(teams[side].itemArmy||null):null,
      fought:false,triggers:0,firstRound:0,lastRound:0,added:0,prevented:0,cost:0,healed:0,saved:0,timeline:[]};
    records.push(record);
    // A Commander's item works through the army from the first moment, long before any last stand.
    if(record.army)log({round:0,type:'item',side:on,fighter:hero.id,item:item.id,name:item.name,effect:'army',amount:0,say:job.text,...(onEnemy?{onEnemy:true}:{})});
    if(job)(onEnemy?cursed:carried).set(on+'|'+hero.id,{item,record,effect:job.effect,f:null,hits:0,taken:0,ward:null,wardMax:0,saved:0,from:0,seen:new Set(),logged:0,
      plain:!!users()?.inBucket(hero,'nosignature'),ramped:0,kos:0,met:new Set(),faced:new Set(),burstLeft:0,burstUsed:false,used:{},charges:0,braceLeft:0,inherited:0,lastRound:-1});
  });
  const gearOf=f=>f?carried.get(f.side+'|'+f.id)||null:null;
  const curseOf=f=>f?cursed.get(f.side+'|'+f.id)||null:null;
  const hindered=new Map(); // side|id -> {stun, sunder} left on a fighter by an opponent's item
  const candOf=f=>(rosters[f.side]||[]).find(c=>c.id===f.id)||null;
  const resists=(f,buckets)=>{const U=users(),c=candOf(f);return !!(U&&c&&buckets.some(b=>U.inBucket(c,b)));};
  const standing=side=>fighters[side].filter(x=>x.hp>0&&!String(x.id).startsWith('army-resistance:'));
  // Items whose protection reaches teammates: the holder must be in the fight and on their feet.
  const coverFor=target=>[...carried.values()].filter(g=>g.f&&g.f!==target&&g.f.side===target.side&&g.f.hp>0);
  const covers=(scope,g,target)=>scope==='team'||(scope==='tanks'&&target.tank&&g.f.tank);
  function note(g,f,round,effect,amount,extra){
    const r=g.record;
    r.triggers++;if(!r.firstRound)r.firstRound=round;r.lastRound=round;
    if(r.timeline.length<12)r.timeline.push({round,effect,amount});
    // The replay animates every trigger (up to a cap per item); totals are in the report.
    const key=effect+'|'+(extra?.say||'');
    if(!g.seen.has(key)||g.logged<60){g.seen.add(key);g.logged++;log({round,type:'item',side:f.side,fighter:f.id,item:g.item.id,name:g.item.name,effect,amount,hp:f.hp,...(g.f&&g.f!==f&&!g.record.onEnemy?{holder:g.f.id}:{}),...(g.record.onEnemy?{onEnemy:true}:{}),...extra});}
  }
  // Harm an item deals outside a blow (a shockwave, the snap, a counter-cut). It never knocks anyone out.
  function scorch(g,victim,amount){
    const lost=Math.max(0,Math.min(victim.hp-1,Math.round(amount)));
    if(lost>0){victim.hp-=lost;g.record.added+=lost;}
    return lost;
  }
  function blast(g,f,round,share,say,ofHolder){
    let total=0;
    for(const foe of standing(1-f.side))total+=scorch(g,foe,(ofHolder?f.maxHp:foe.maxHp)*share);
    note(g,f,Math.max(1,round),'burst',total,{say});
  }
  function join(f,round=0){
    const c=curseOf(f);
    if(c&&!c.record.fought){
      c.record.fought=true;c.f=f;
      log({round,type:'item',side:f.side,fighter:f.id,item:c.item.id,name:c.item.name,effect:'equip',amount:0,hp:f.hp,onEnemy:true});
      const sap=c.effect.sap;
      if(sap&&f.hp>1){
        const lost=Math.min(f.hp-1,Math.max(1,Math.round(f.maxHp*sap.share)));
        f.maxHp=Math.max(1,f.maxHp-lost);f.hp-=lost;c.record.sapped=(c.record.sapped||0)+lost;note(c,f,Math.max(1,round),'sap',lost);
      }
    }
    const g=gearOf(f);
    if(!g||g.record.fought)return;
    g.record.fought=true;g.f=f;
    // Round limits count from the round the holder enters, so a late Commander or Reinforcement still gets them.
    g.from=Math.max(0,round-1);
    const e=g.effect;
    let grown=0;
    if(e.vigor){grown=Math.max(1,Math.round(f.maxHp*e.vigor.share));f.maxHp+=grown;f.hp+=grown;g.record.healed+=grown;}
    if(e.ward)g.ward=g.wardMax=Math.round(f.maxHp*e.ward.share);
    if(e.block)g.charges=e.block.charges;
    log({round,type:'item',side:f.side,fighter:f.id,item:g.item.id,name:g.item.name,effect:'equip',amount:0,hp:f.hp});
    if(grown)note(g,f,Math.max(1,round),'vigor',grown);
    // The snap: every enemy in the fight loses a share of the health they have, and the wearer pays for it.
    if(e.snap){
      if(e.snap.share>0){let total=0;for(const foe of standing(1-f.side))total+=scorch(g,foe,foe.hp*e.snap.share);note(g,f,Math.max(1,round),'burst',total,{say:'snaps: every enemy is hurt'});}
      if(f.hp>1){const price=Math.min(f.hp-1,Math.round(f.hp*e.snap.cost));f.hp-=price;g.record.cost+=price;note(g,f,Math.max(1,round),'drain',price,{say:'burns its wearer'});}
    }
  }
  for(const team of fighters)for(const f of team)join(f,0);
  // Start of a round: what the item costs its holder.
  function round(n){
    for(const team of fighters)for(const f of team){
      const g=gearOf(f);
      if(!g)continue;
      const drain=g.effect.drain,regen=g.effect.regen,recharge=g.effect.ward?.recharge;
      if(recharge&&f.hp>0&&g.record.fought&&g.ward<g.wardMax)g.ward=Math.min(g.wardMax,g.ward+Math.max(1,Math.round(f.maxHp*recharge)));
      if(regen&&f.hp>0&&f.hp<f.maxHp){const back=Math.min(f.maxHp-f.hp,Math.max(1,Math.round(f.maxHp*regen.rate)));f.hp+=back;g.record.healed+=back;note(g,f,n,'regen',back);}
      if(!drain||f.hp<=1||n<drain.from)continue;
      const amount=Math.min(f.hp-1,Math.max(1,Math.round(f.maxHp*drain.rate)));
      f.hp-=amount;g.record.cost+=amount;note(g,f,n,'drain',amount);
    }
  }
  // One guard's share of a blow. `own` is the target's own item; a teammate's item only lends what reaches them.
  function guard(g,own,f,target,incoming,ctx){
    const e=g.effect,holder=g.f,who={attacker:f.id};
    const lend=p=>own||(p&&p.scope&&covers(p.scope,g,target))||(p&&p.others&&p.scope&&covers(p.scope,g,target));
    const take=(amount,effect,say)=>{const cut=Math.min(incoming-1,Math.round(amount));if(cut>0){incoming-=cut;g.record.prevented+=cut;note(g,own?target:holder,ctx.round,effect,cut,{...who,...(say?{say}:{})});}return cut;};
    const sinceIn=ctx.round-g.from;
    if(e.aegis&&sinceIn<=e.aegis.rounds&&incoming>1)take(incoming-1,'ward','shields the whole team');
    if(incoming<=1)return incoming;
    const n=e.nullify;
    if(n&&lend(n.scope?n:null)&&(g.used.nullify||0)<n.uses&&(!n.on||ctx.signature)&&(!n.min||incoming>=target.maxHp*n.min)&&!(n.resist&&resists(f,n.resist))){
      g.used.nullify=(g.used.nullify||0)+1;
      const stopped=take(incoming-1,'evade',n.turn?'turns the blow on the attacker\'s own side':n.on?'unmakes the blow':'stops the blow');
      if(n.turn){const mate=standing(f.side).filter(x=>x!==f).sort((a,b)=>b.hp-a.hp)[0];if(mate)scorch(g,mate,stopped);}
    }
    if(incoming<=1)return incoming;
    if(e.block&&lend(e.block)&&g.charges>0){g.charges--;take(incoming-1,'ward','takes the blow');}
    if(incoming<=1||!own&&!e.ward?.scope&&!e.armor?.scope)return incoming;
    if(own){
      g.taken++;
      const aimed=!(ctx.signature&&UNAIMED.includes(ctx.domain));
      if(e.evade&&g.taken%e.evade.every===0&&(!e.evade.untilRound||sinceIn<=e.evade.untilRound)&&(!e.evade.aimedOnly||aimed))take(incoming-1,'evade');
      const key=f.side+'|'+f.id,fresh=!g.faced.has(f.id);
      g.faced.add(f.id);
      if(e.alert&&fresh&&incoming>1)take(incoming*e.alert.share,'armor','was ready for the blow');
      if(e.riposte&&fresh){const back=scorch(g,f,incoming*e.riposte.share);if(back)note(g,target,ctx.round,'strike',back,{target:f.id,say:'cuts back at the attacker'});}
      if(e.repel&&e.repel.versus.includes(f.id)&&incoming>1)take(incoming*e.repel.share,'armor','weakens the blow');
      if(e.parry&&g.taken%e.parry.every===0&&incoming>1)take(incoming*e.parry.share,'armor','knocks the attacker back');
      if(e.harden&&incoming>1){const share=Math.min(e.harden.cap,e.harden.step*(g.taken-1));if(share>0)take(incoming*share,'armor','has hardened');}
      if(e.brace){
        if(!g.used.brace&&target.hp<=target.maxHp*e.brace.below){g.used.brace=1;g.braceLeft=e.brace.blows;note(g,target,ctx.round,'burst',0,{say:'makes them immovable'});}
        if(g.braceLeft>0&&incoming>1){g.braceLeft--;take(incoming*e.brace.share,'armor','holds firm');}
      }
      if(e.disarm){const h=hindered.get(key)||{};const next=Math.min(e.disarm.cap,(h.sunder?.share||0)+e.disarm.step);if(!h.sunder||next>h.sunder.share)note(g,target,ctx.round,'sunder',0,{target:f.id});h.sunder={share:Math.max(next,h.sunder?.share||0),by:g};hindered.set(key,h);}
      if(e.shock&&g.taken%e.shock.every===0){const h=hindered.get(key)||{};h.stun={share:e.shock.share,by:g};hindered.set(key,h);note(g,target,ctx.round,'stun',0,{target:f.id});}
    }
    if(e.armor&&lend(e.armor)&&(e.armor.all||e.armor.against.includes(ctx.domain))&&incoming>1){
      const native=e.armor.nativeMax?Math.max(Number(target.armorPhysicalGuard)||0,Number(target.wornArmor)||0):0;
      take(incoming*Math.max(0,e.armor.share-native),'armor');
    }
    if(e.ward&&lend(e.ward)&&g.ward>0&&(!e.ward.untilRound||sinceIn<=e.ward.untilRound)&&incoming>1){
      const caught=Math.min(g.ward,incoming-1);
      g.ward-=caught;take(caught,'ward',own?'':'covers a teammate');
      if(e.ward.thorns&&own){const back=scorch(g,f,f.maxHp*e.ward.thorns);if(back)note(g,target,ctx.round,'strike',back,{target:f.id,say:'bounces the attacker off'});}
    }
    return incoming;
  }
  // A blow has landed and its damage is settled; the items of both parties adjust it.
  function strike(f,target,incoming,ctx){
    // A blow the army layer stopped outright (a guarded Commander) never reaches the hero or the item.
    if(ctx.finisher||incoming<=0)return incoming;
    const a=gearOf(f),t=gearOf(target),w=curseOf(f);
    if(w?.effect.weaken&&incoming>1){
      const less=Math.min(incoming-1,Math.max(1,Math.round(incoming*w.effect.weaken.share)));
      incoming-=less;w.record.prevented+=less;note(w,f,ctx.round,'weaken',less,{target:target.id});
    }
    // What an opponent's item has done to this attacker: a stun (one blow) or sundering (lasting).
    const hurt=hindered.get(f.side+'|'+f.id);
    if(hurt&&incoming>1){
      if(hurt.stun){const less=Math.min(incoming-1,Math.round(incoming*hurt.stun.share));incoming-=less;hurt.stun.by.record.prevented+=less;hurt.stun=null;}
      if(hurt.sunder&&incoming>1){const less=Math.min(incoming-1,Math.round(incoming*hurt.sunder.share));incoming-=less;hurt.sunder.by.record.prevented+=less;}
    }
    let pierce=false;
    if(a){
      a.hits++;
      const e=a.effect,s=e.strike;
      let share=0,twist='';
      const firstThisRound=a.lastRound!==ctx.round;a.lastRound=ctx.round;
      if(s&&a.hits%(s.every||1)===0&&(s.on!=='standard'||!ctx.signature)&&(s.on!=='signature'||ctx.signature||(s.orFirst&&a.plain))&&(!s.versus||s.versus.includes(target.id))
        &&(!s.uses||(a.used.strike||0)<s.uses)&&(!s.untilRound||ctx.round-a.from<=s.untilRound)&&(!s.perRound||firstThisRound)){
        share=s.share;
        if(s.uses){a.used.strike=(a.used.strike||0)+1;twist='once';}
        if(s.pierce)pierce=true;
        // Sword of Gryffindor: grows with each blow it lands. Darksaber: grows with each knockout.
        if(s.ramp){share=Math.min(s.ramp.cap,s.share+s.ramp.step*a.ramped);a.ramped++;}
        // Chaos Emerald: builds with every round its holder has been in the fight.
        if(s.tempo)share=Math.min(s.tempo.cap,s.share+s.tempo.step*Math.max(0,ctx.round-a.from-1));
      }
      if(share&&e.trophy&&a.kos){share+=Math.min(e.trophy.cap,e.trophy.step*a.kos);twist='trophy';}
      if(e.inherit&&a.inherited)share+=e.inherit.share*a.inherited;
      if(e.bane&&e.bane.versus.includes(target.id)){share+=e.bane.share;twist='bane';}
      if(e.lunge&&!a.met.has(target.id)){a.met.add(target.id);share+=e.lunge.share;twist='lunge';}
      if(e.burst){
        if(!a.burstUsed&&f.hp<=f.maxHp*e.burst.below){a.burstUsed=true;a.burstLeft=e.burst.blows;note(a,f,ctx.round,'burst',0);}
        if(a.burstLeft>0){a.burstLeft--;share+=e.burst.share;twist='burst';}
      }
      if(share>0){
        const bonus=Math.max(1,Math.round(incoming*share));
        incoming+=bonus;a.record.added+=bonus;note(a,f,ctx.round,'strike',bonus,{target:target.id,...(twist?{twist}:{})});
        if(s?.recoil&&f.hp>1){const kick=Math.min(f.hp-1,Math.max(1,Math.round(f.maxHp*s.recoil)));f.hp-=kick;a.record.cost+=kick;}
      }
      const key=target.side+'|'+target.id;
      if(e.stun&&a.hits%e.stun.every===0){const h=hindered.get(key)||{};h.stun={share:e.stun.share,by:a};hindered.set(key,h);note(a,f,ctx.round,'stun',0,{target:target.id});}
      if(e.sunder&&!ctx.signature){const h=hindered.get(key)||{};const next=Math.min(e.sunder.cap,(h.sunder?.share||0)+e.sunder.step);if(!h.sunder||next>h.sunder.share)note(a,f,ctx.round,'sunder',0,{target:target.id});h.sunder={share:next,by:a};hindered.set(key,h);}
    }
    // The Reality Stone's one blow cannot be softened by any item.
    if(pierce)return incoming;
    if(t)incoming=guard(t,true,f,target,incoming,ctx);
    for(const g of coverFor(target))if(incoming>1)incoming=guard(g,false,f,target,incoming,ctx);
    return incoming;
  }
  // After the damage is taken: what the attacker's item gives back, and the rescues.
  function settle(f,target,dealt,ctx){
    const a=gearOf(f),t=gearOf(target);
    const steal=a?.effect.lifesteal;
    if(steal&&dealt>0&&f.hp>0&&f.hp<f.maxHp){
      const back=Math.min(f.maxHp-f.hp,Math.max(1,Math.round(dealt*steal.share)));
      f.hp+=back;a.record.healed+=back;note(a,f,ctx.round,'lifesteal',back,{target:target.id});
    }
    // The Power Stone on a tank: the first time its holder is driven below half, everything nearby pays.
    const nova=t?.effect.nova;
    if(nova&&!t.used.nova&&target.hp>0&&target.hp<=target.maxHp*nova.below){t.used.nova=1;blast(t,target,ctx.round,nova.share,'bursts in a shockwave',true);}
    if(target.hp===0&&!ctx.finisher){
      // One rescue: the target's own item first, then a teammate's item that reaches them.
      const rescuers=[t&&t.effect.save&&!t.effect.save.others?t:null,...coverFor(target).filter(g=>g.effect.save?.scope&&covers(g.effect.save.scope,g,target))].filter(g=>g&&g.saved<(g.effect.save.uses||1));
      const g=rescuers[0];
      if(g){
        g.saved++;target.hp=Math.max(1,Math.round(target.maxHp*g.effect.save.share));
        g.record.saved=target.hp;note(g,target,ctx.round,'save',target.hp,{attacker:f.id});
      }
    }
    if(target.hp===0){
      // Pandora's Box on a tank opens as its holder falls.
      if(t?.effect.wrath&&!t.used.wrath){t.used.wrath=1;blast(t,target,ctx.round,t.effect.wrath.share,'opens as its holder falls');}
      // The Soul Stone on a tank: a fallen teammate's strength passes to the holder.
      for(const g of coverFor(target)){
        const inh=g.effect.inherit;
        if(!inh||g.inherited>=inh.cap)continue;
        g.inherited++;
        const more=Math.max(1,Math.round(g.f.maxHp*inh.share));g.f.maxHp+=more;g.f.hp+=more;g.record.healed+=more;
        note(g,g.f,ctx.round,'vigor',more,{say:'takes on a fallen teammate\'s strength'});
      }
      if(a&&dealt>0){
        if(a.effect.trophy){a.kos++;note(a,f,ctx.round,'trophy',0,{target:target.id});}
        const feast=a.effect.feast;
        if(feast&&(a.used.feast||0)<feast.uses&&f.hp>0&&f.hp<f.maxHp){a.used.feast=(a.used.feast||0)+1;const back=f.maxHp-f.hp;f.hp=f.maxHp;a.record.healed+=back;note(a,f,ctx.round,'lifesteal',back,{target:target.id,say:'restores them to full health'});}
      }
    }
  }
  const fighterReport=f=>{const g=gearOf(f);return g?{item:g.item.id,itemName:g.item.name}:{};};
  return {join,round,strike,settle,fighterReport,report:()=>records.map(r=>({...r,army:r.army?{...r.army}:null,timeline:r.timeline.slice()}))};
}

// Catalog self-check, used by the tests and safe to run in the page.
function validateCatalog(catalog=CATALOG){
  const kinds=new Set(['weapon','armor','accessory','relic','artifact']),seen=new Set();
  for(const item of catalog){
    if(!item.id||seen.has(item.id))throw new Error('Duplicate or missing item id: '+item.id);
    seen.add(item.id);
    if(!kinds.has(item.kind)||!item.name||!item.universe||!item.continuity)throw new Error('Incomplete item: '+item.id);
    if(!['unbound','shared'].includes(item.basis)||!Array.isArray(item.users)||item.users.length<(item.basis==='shared'?2:1))throw new Error('Missing users or basis: '+item.id);
    if(!item.evidence?.length||!item.evidence.every(e=>e.ref&&e.supports&&new URL(e.url).protocol==='https:'))throw new Error('Missing evidence: '+item.id);
    if(!item.effectText||!item.limits||!item.best||!item.intrinsic||!Object.keys(item.effect||{}).length)throw new Error('Missing effect, limits or intrinsic-gear note: '+item.id);
    if(!Array.isArray(item.artifacts))throw new Error('Missing artifact identities: '+item.id);
    const rule=ROLE_RULES[item.id];
    if(catalog===CATALOG){
      if(!rule||!DURATION_TEXT[rule.duration])throw new Error('Missing role rules or duration: '+item.id);
      for(const role of ['tank','damage','commander']){const entry=rule[role];if(!Array.isArray(entry)||typeof entry[entry.length-1]!=='string'||entry.length!==(role==='commander'?3:2))throw new Error('Missing '+role+' job: '+item.id);}
    }
  }
  return true;
}

const VERSION='2027-01-02a';
const api={VERSION,CATALOG,EXCLUDED,INTRINSIC,CONTAINS,get,identitiesOf,reserved,legalPool,rollFight,illegal,cpuEquip,attach,validateCatalog,stream,ROLE_RULES,roleOf,fitOf,jobFor,describe,armyEffects};
if(root)root.DA_ITEMS=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:typeof globalThis!=='undefined'?globalThis:null);
