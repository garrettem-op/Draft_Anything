/* Explicit, universe-scoped Campaign trait classifications.
   These determine *existing* campaign themes (women, kids, mortal, red)
   without guessing gender, youth or powers from character names or stats.
   Additional power themes use the separate verified offline evidence engine. */
(function(g){
 const raw={
  women:{
    anime:'Android 18',
    invincible:'Anissa|Atom Eve|Dupli-Kate|Monster Girl|War Woman',
    dc:'Wonder Woman|Mera|Black Canary|Hawkgirl|Zatanna|Big Barda|Vixen|Supergirl (Kara Zor-El)|Power Girl|Starfire|Raven|Batgirl (Barbara Gordon)|Batwoman|Cassandra Cain|Catwoman|Harley Quinn|Huntress|Amanda Waller|Cheetah|Circe|Giganta|Poison Ivy|Killer Frost|Death of the Endless|Perpetua',
    lotr:'Arwen Undómiel|Galadriel|Lúthien Tinúviel|Melian|Elwing|Idril Celebrindal|Aredhel|Nienor Níniel|Éowyn|Tar-Míriel|Ungoliant|Varda (Elbereth)|Vairë|Yavanna|Estë|Nienna|Vána|Nessa|Uinen|Arien',
    harrypotter:'Hermione Granger|Minerva McGonagall|Lily Potter|Luna Lovegood|Ginny Weasley|Molly Weasley|Narcissa Malfoy|Bellatrix Lestrange|Dolores Umbridge|Nymphadora Tonks|Tina Goldstein|Queenie Goldstein|Leta Lestrange|Seraphina Picquery|Nagini|Winky|Pomona Sprout|Sybill Trelawney|Madam Poppy Pomfrey|Madam Hooch|Rita Skeeter|Amelia Bones|Cho Chang|Fleur Delacour|Madame Maxime|Lavender Brown|Parvati Patil|Padma Patil|Pansy Parkinson|Rowena Ravenclaw|Helga Hufflepuff|The Grey Lady (Helena Ravenclaw)|Moaning Myrtle'
  },
  kids:{
    invincible:'Invincible|Kid Omni-Man|Atom Eve|Rex Splode',
    anime:'Ichigo Kurosaki',
    dc:'Shazam|Robin (Damian Wayne)|Red Robin (Tim Drake)|Blue Beetle (Jaime Reyes)|Superboy (Conner Kent)|Jon Kent|Static|Beast Boy|Raven|Supergirl (Kara Zor-El)',
    harrypotter:'Harry Potter|Hermione Granger|Ron Weasley|Neville Longbottom|Luna Lovegood|Ginny Weasley|Fred Weasley|George Weasley|Draco Malfoy|Regulus Black|Cho Chang|Cedric Diggory|Seamus Finnigan|Dean Thomas|Lavender Brown|Parvati Patil|Padma Patil|Lee Jordan|Pansy Parkinson|Vincent Crabbe|Gregory Goyle|Oliver Wood'
  },
  mortal:{
    invincible:'Robot|Darkwing|Cecil Stedman',
    dc:'Batman|Green Arrow|Nightwing|Robin (Damian Wayne)|Red Robin (Tim Drake)|Red Hood|Batgirl (Barbara Gordon)|Batwoman|Cassandra Cain|Catwoman|Harley Quinn|Huntress|Alfred Pennyworth|Lucius Fox|Commissioner James Gordon|Joker|Lex Luthor|Riddler|Penguin|Talia al Ghul|Scarecrow|Two-Face|Deadshot|Peacemaker|Amanda Waller',
    lotr:'Frodo Baggins|Samwise Gamgee|Meriadoc Brandybuck|Peregrin Took|Bilbo Baggins|Aragorn|Boromir|Faramir|Denethor II|Théoden|Éowyn|Éomer|Gríma Wormtongue|Gimli|Thorin Oakenshield|Balin|Dwalin|Dáin II Ironfoot|Glóin|Bard the Bowman|Beren Erchamion|Húrin Thalion|Túrin Turambar|Nienor Níniel|Ar-Pharazôn|Elendil|Isildur|Anárion|Amandil',
    harrypotter:'Jacob Kowalski|Argus Filch'
  },
  red:{
    anime:'Jiren',
    invincible:'Omni-Man|Kid Omni-Man|War Woman|Dinosaurus|Red Rush',
    dc:'Superman|Supergirl (Kara Zor-El)|The Flash (Barry Allen)|The Flash (Wally West)|Shazam|Robin (Damian Wayne)|Red Hood|Atrocitus|Harley Quinn',
    lotr:'Smaug',
    harrypotter:'Fawkes'
  }
 };

 // Cross-universe trait review: the same four rules apply to every talent pool.
 // Universe-scoped keys prevent characters with the same name inheriting each other's traits.
 const expanded={
 women:{
   mcu:"Cosmo the Spacedog|Proxima Midnight",
   harrypotter:"Hedwig|Norbert (Norberta)",
   lotr:"Shelob",
   muppets:"Miss Piggy|Camilla the Chicken|Janice|Hilda|Annie Sue|Gladys the Cow|Abby Cadabby|Zoe|Rosita|Prairie Dawn|Curly Bear|Bernice|Ji-Young|Grundgetta|Mokey Fraggle|Red Fraggle|Ma Gorg|Cotterpin Doozer|Ma Otter",
   games:"Princess Peach|Zelda|Samus Aran|Amy Rose|Cortana|Ellie|Aloy|Lara Croft|Yennefer|Ciri|Jill Valentine|Tifa Lockhart|Aerith Gainsborough|Chun-Li|Cammy|Sakura Kasugano|Kitana|Sonya Blade|Ms. Pac-Man|Bayonetta|Isabelle|Jinx|Tracer|Widowmaker|Sarah Kerrigan|Chell|Alyx Vance|GLaDOS",
   toons:"Lola Bunny|Minnie Mouse|Mulan|Moana|Elsa|Anna|Ariel|Ursula|Belle|Esmeralda|Lilo|Snow White|Cinderella|Maleficent|Jasmine|Violet|Elastigirl|Edna Mode|Tigress|Sandy Cheeks|Marge Simpson|Lisa Simpson|Velma|Katara|Toph Beifong|Blossom|Bubbles|Buttercup|Lucy van Pelt|Peppermint Patty|Bluey|Twilight Sparkle|Rainbow Dash|Pinkie Pie|Flame Princess|Light Fury|Dragon (Shrek)|Princess Bubblegum|White Diamond|Pink Diamond|Lapis Lazuli|Amethyst",
   pokemon:"Nidoran♀|Nidorina|Nidoqueen|Kangaskhan|Jynx|Chansey",
   starwars:"Leia Organa|Padmé Amidala|Rey|Ahsoka Tano|Aayla Secura|Asajj Ventress|Reva|Jyn Erso|Mon Mothma|Hera Syndulla|Sabine Wren|Rose Tico|Admiral Holdo|Maz Kanata|Bo-Katan Kryze|Fennec Shand|Aurra Sing|Cara Dune|Captain Phasma|Omega|Qi'ra|Enfys Nest|Abeloth|The Daughter"
 },
 kids:{
   mcu:"Miles Morales",
   muppets:"Elmo|Abby Cadabby|Zoe|Baby Bear|Robin the Frog|Curly Bear|Ji-Young|Little Bird",
   games:"Atreus|Ellie|Ness|Ash Ketchum|Link|Amy Rose|Chrono",
   toons:"Dash|Violet|Bluey|Bart Simpson|Lisa Simpson|Morty|Blossom|Bubbles|Buttercup|Aang|Katara|Toph Beifong|Sokka|Zuko|Lilo|Charlie Brown|Lucy van Pelt|Peppermint Patty|Peter Pan|Dexter|Flame Princess",
   starwars:"Grogu|Omega|Ezra Bridger|Wicket"
 },
 mortal:{
   games:"Nathan Drake|Sully|Joel Miller|Ellie|Lara Croft|Sam Fisher|Ezio Auditore|Altaïr|Leon S. Kennedy|Jill Valentine|Aloy|Chell|Alyx Vance|Zangief|Ash Ketchum|Big Boss|Dr. Eggman|Dr. Light|Dr. Neo Cortex|Dr. Wily|Duke Nukem|Falco Lombardi|Fox McCloud|Garrus Vakarian|Gordon Freeman|Isabelle|Jim Raynor|Jinx",
   toons:"Mulan|Moana|Phil|Tarzan|Shaggy|Velma|Fred Jones|Hank Hill|Bob Belcher|Sokka|Marge Simpson|Lisa Simpson|Bart Simpson|Charlie Brown|Peppermint Patty|Anna|Lilo|Aladdin|Jasmine|Belle|Gaston|Frollo|Phoebus|Cinderella|Snow White|Captain Hook",
   starwars:"Han Solo|Lando Calrissian|Wedge Antilles|Nien Nunb|Admiral Ackbar|Mon Mothma|Bail Organa|Padmé Amidala|Jyn Erso|Cassian Andor|Saw Gerrera|Baze Malbus|Hera Syndulla|Sabine Wren|Poe Dameron|Finn|Rose Tico|Admiral Holdo|Grand Moff Tarkin|Grand Admiral Thrawn|Director Krennic|Moff Gideon|Stormtrooper|Death Trooper|Captain Phasma|General Hux|Boba Fett|Jango Fett|The Mandalorian|Bo-Katan Kryze|Cad Bane|Fennec Shand|Aurra Sing|Greedo|Cara Dune|Cobb Vanth|Greef Karga|Kuiil|Migs Mayfeld|Captain Rex|Commander Cody|Qi'ra|Tobias Beckett|Enfys Nest|Dryden Vos|Omega|Wicket|Jar Jar Binks"
 },
 red:{
   mcu:"Iron Man|Spider-Man|Scarlet Witch|Vision|Red Guardian|Red Skull|Daredevil|Deadpool|Human Torch|Star-Lord|Arishem the Judge|Ghost Rider (Johnny Blaze)|Vulcan|Surtur|Gladiator (Marvel)|Wonder Man|Carnage|Red Hulk|Mephisto|Miles Morales|Magneto",
   toons:"Lightning McQueen|Mr. Incredible|Elastigirl|Blossom|Optimus Prime|Raphael|Mickey Mouse|Minnie Mouse|Yosemite Sam|Mr. Krabs|Mushu|Sebastian|Ariel|Lisa Simpson",
   muppets:"Animal|Elmo|Red Fraggle|Frazzle",
   games:"Mario|Knuckles|Diddy Kong|Amy Rose|Blinky|Dante|M. Bison|Shao Kahn|Wreck-It Ralph|Ken Masters|Shang Tsung|Zangief|Spawn|Dr. Eggman",
   pokemon:"Charmeleon|Krabby|Kingler|Magmar|Voltorb|Electrode|Paras|Parasect|Vileplume|Jynx|Flareon",
   starwars:"Darth Maul",
   dc:"Red Robin (Tim Drake)|Batwoman"
 }
 };
// Action Movies (PR #70): identity, age and no-powers classifications scoped to the drafted film.
 // mortal is deliberately conservative: anyone with superhuman, supernatural, synthetic or simulation-dependent
 // feats in that film is left out (Matrix cast, wuxia leads, cursed pirates, Thulsa Doom, Xerxes, Narnia's
 // Aslan and Jadis, Terminators, Bishop, Predator, Xenomorph Queen, Imhotep) pending the #71 power research.
 const actionMovies={
  women:"Gorgo|Valeria|White Witch (Jadis)|Lucy Pevensie|Ms. Perkins|Ellen Ripley|Xenomorph Queen|Lucilla|Murron MacClannough|Imperator Furiosa|Sarah Connor|Trinity|The Bride (Beatrix Kiddo)|O-Ren Ishii|Gogo Yubari|Vernita Green|Yu Shu Lien|Jen Yu|Jade Fox|Kim Mills|Lenore Mills|Marie Kreutz|Ilsa Faust|Evelyn Carnahan|Elizabeth Swann|Neytiri",
  kids:"Peter Pevensie|Lucy Pevensie|John Connor (1991)|Kim Mills|Gogo Yubari",
  mortal:"Achilles|Hector|Paris|Agamemnon|Leonidas|Gorgo|Stelios|Conan|Valeria|Subotai|Peter Pevensie|Lucy Pevensie|John Wick|Viggo Tarasov|Iosef Tarasov|Ms. Perkins|John Rambo|Sheriff Will Teasle|Colonel Sam Trautman|Deputy Art Galt|Dutch Schaefer|Dillon|Billy Sole|Ellen Ripley|Dwayne Hicks|Robin of Locksley|Sheriff of Nottingham|Azeem|Guy of Gisborne|Maximus Decimus Meridius|Commodus|Proximo|Lucilla|William Wallace|Robert the Bruce|King Edward I|Murron MacClannough|Nathan Algren|Katsumoto|Ujio|Colonel Bagley|Max Rockatansky|Imperator Furiosa|Immortan Joe|Nux|Sarah Connor|John Connor (1991)|John McClane|Hans Gruber|Karl Vreski|Al Powell|The Bride (Beatrix Kiddo)|O-Ren Ishii|Gogo Yubari|Vernita Green|Lee|Han|Roper|Williams|Bryan Mills|Kim Mills|Marko Hoxha|Lenore Mills|Jason Bourne|Marie Kreutz|Alexander Conklin|The Professor|Ethan Hunt|August Walker|Ilsa Faust|Solomon Lane|Rick O'Connell|Evelyn Carnahan|Ardeth Bay|Will Turner|Elizabeth Swann|Rama|Mad Dog|Andi|Tama Riyadi|Snake Eyes|Storm Shadow",
  red:"Hellboy"
 };
 for(const [trait,names] of Object.entries(actionMovies))(expanded[trait]||={}).actionmovies=names;

 for(const [trait,groups] of Object.entries(expanded)){
   raw[trait]||={};
   for(const [pool,entries] of Object.entries(groups))
     raw[trait][pool]=[raw[trait][pool],entries].filter(Boolean).join('|');
 }

 g.DA_NEW_POOL_TRAITS=Object.fromEntries(Object.entries(raw).map(([trait,byPool])=>[
   trait,Object.fromEntries(Object.entries(byPool).map(([pool,names])=>[pool,new Set(names.split('|'))]))
 ]));

 const sourceNotes=Object.freeze({
   'mortal:lotr:Troll Chieftain':{reason:'At the Black Gate in The Return of the King, the Mordor Troll Chieftain who duels Aragorn has strength and toughness beyond human limits.',url:'https://assets.warhammer-community.com/eng_17-r8unyf5oeb-ahddbuvldc.pdf#page=6',excluded:true},
   'mortal:mcu:Daredevil':{reason:'In the Daredevil series, Matt Murdock uses superhuman senses gained after his childhood accident to detect people and track their movements.',url:'https://www.disneyplus.com/browse/entity-b03f0bdc-ebd5-44df-a16a-1a180a88873a',excluded:true},
   "red:mcu:Magneto":{"reason": "Magneto's classic costume, worn since The X-Men #1 (1963), is a red bodysuit and red helmet with a purple cape and belt; he returns to the red and purple armor in Resurrection of Magneto #4 (2024).", "url": "https://uncannyxmen.net/characters/magneto/costume-gallery"},
   "red:mcu:Vulcan":{"reason": "The adult Shi’ar portrayal uses a prominent red section in the red-and-black Vulcan costume.", "url": "https://uncannyxmen.net/characters/vulcan"},
   "red:mcu:Surtur":{"reason": "The fire giant’s body and horned silhouette are dominated by red and orange living flame.", "url": "https://marvel.fandom.com/wiki/Surtur_(Earth-616)"},
   "red:mcu:Gladiator (Marvel)":{"reason": "Kallark’s Imperial Guard uniform features an expansive red torso and red cape.", "url": "https://uncannyxmen.net/characters/gladiator"},
   "red:mcu:Wonder Man":{"reason": "His classic Avengers look has memorable red upper-body details and eyewear, and the red-jacket costume makes red a dominant design color.", "url": "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"},

   'kids:games:Link':{reason:'Nintendo documents teenage Link in Ocarina of Time. Owner ruling 2026-12-03 accepts the standard roster Link and his armor-only Ancient Hero form for Young Guns; this is a game classification, not an exact age claim for every incarnation.',url:'https://www.nintendo.com/us/amiibo/detail/link-ocarina-of-time-amiibo-30th-anniversary-series/'},
   'kids:dc:Power Girl':{reason:'The standard Earth-2 Kara Zor-L is depicted as an adult Justice Society veteran, not a teenage incarnation.',url:'https://comicvine.gamespot.com/power-girl/4005-4915/',excluded:true},
   "kids:dc:Supergirl (Kara Zor-El)":{reason:"DC's 2016 main-continuity Supergirl writer identifies Kara Zor-El as sixteen years old in the DC Universe.",url:"https://www.dc.com/blog/2016/08/11/karas-back-steve-orlando-takes-supergirl-to-new-heights"},
   'kids:dc:Shazam':{reason:'Billy Batson is a teenage boy who magically transforms into the adult superhero Shazam.',url:'https://www.dc.com/characters/shazam'},
   'women:mcu:Cosmo the Spacedog':{reason:'Cosmo is depicted as a female talking dog in Guardians of the Galaxy Vol. 3.'},
   'women:harrypotter:Hedwig':{reason:'Hedwig is explicitly the female snowy owl belonging to Harry Potter.'},
   'women:harrypotter:Norbert (Norberta)':{reason:'The dragon is confirmed female and renamed Norberta in Deathly Hallows.'},
   'women:lotr:Shelob':{reason:'Shelob is a female spider referred to as she in The Two Towers.'},
   "red:mcu:Arishem the Judge":{reason:"Arishem's Eternals design is red: the LEGO model of the film Celestial is dark red and pink over a black frame, and the concept art article identifies him by his head and red color.",url:"https://www.brickfanatics.com/lego-marvel-76155-in-arishems-shadow-review"},
   "red:mcu:Ghost Rider (Johnny Blaze)":{reason:"Owner ruling (GMAN, 2026-12-12): Johnny Blaze qualifies for Seeing Red; his signature image is a skull and Hellcycle wreathed in blazing red-orange hellfire.",url:"https://en.wikipedia.org/wiki/Ghost_Rider_(Johnny_Blaze)"},
   "red:games:Shang Tsung":{reason:"From Deadly Alliance on he wears a heavy red uniform, and the 2011 and Mortal Kombat 11 robes are crimson with gold trim.",url:"https://mortalkombat.fandom.com/wiki/Shang_Tsung"},
   "red:games:Ken Masters":{reason:"His signature design is a bright red gi with a black belt in the Street Fighter II era and the 1994 film, with red accents in later outfits.",url:"https://streetfighter.fandom.com/wiki/Ken_Masters"},
   "red:games:Zangief":{reason:"He wears red wrestling trunks with gold trim in Street Fighter II, a red cloak from Alpha 2, a red suit in Street Fighter V and red-and-white tights in Street Fighter 6.",url:"https://streetfighter.fandom.com/wiki/Zangief"},
   "mortal:games:Zangief":{reason:"The page describes a huge scarred bodybuilder and strongman who wrestles bears, with no superhuman powers listed.",url:"https://streetfighter.fandom.com/wiki/Zangief"},
   'red:games:Shao Kahn':{reason:'Shao Kahn wears a red cape, red shoulder armor and red shin guards.'},
   "kids:games:Amy Rose":{"reason": "Sega lists Amy Rose as 12 years old in her official profile across the modern Sonic games.", "url": "https://sonic.fandom.com/wiki/Amy_Rose"},
   "mortal:games:Ash Ketchum":{"reason": "An ordinary human boy whose battles are fought by his Pokémon, with no superpower of his own in the anime.", "url": "https://en.wikipedia.org/wiki/Ash_Ketchum"},
   "mortal:games:Big Boss":{"reason": "A human soldier whose edge is CQC, marksmanship and survival training, with no superhuman powers.", "url": "https://en.wikipedia.org/wiki/Big_Boss_(Metal_Gear)"},
   "kids:games:Chrono":{"reason": "Crono is a 17-year-old boy from Truce at the start of Chrono Trigger (1995).", "url": "https://squareenix.fandom.com/wiki/Crono"},
   "mortal:games:Dr. Eggman":{"reason": "An ordinary human scientist with a 300 IQ who fights through robots and mechs, with no superhuman powers.", "url": "https://en.wikipedia.org/wiki/Doctor_Eggman"},
   "red:games:Dr. Eggman":{"reason": "His signature look is a red jacket with a black-and-yellow trim and goggles, red since Sonic Adventure (1998).", "url": "https://en.wikipedia.org/wiki/Doctor_Eggman"},
   "mortal:games:Dr. Light":{"reason": "An elderly human roboticist who builds Mega Man and his upgrade capsules, with no powers of his own.", "url": "https://en.wikipedia.org/wiki/List_of_Mega_Man_characters"},
   "mortal:games:Dr. Neo Cortex":{"reason": "A human mad scientist who avoids physical fights and relies on his ray gun, inventions and mutants (Crash Bandicoot series).", "url": "https://en.wikipedia.org/wiki/Doctor_Neo_Cortex"},
   "mortal:games:Dr. Wily":{"reason": "An elderly human scientist who fights through Robot Masters and machines and grovels when defeated.", "url": "https://en.wikipedia.org/wiki/List_of_Mega_Man_characters"},
   "mortal:games:Duke Nukem":{"reason": "An ordinary human action hero who relies on guns, explosives and a jetpack, with no superpowers.", "url": "https://en.wikipedia.org/wiki/Duke_Nukem"},
   "mortal:games:Falco Lombardi":{"reason": "An ordinary pilot, an anthropomorphic falcon with no superpowers, who fights with his Arwing and blaster.", "url": "https://en.wikipedia.org/wiki/Star_Fox_64"},
   "mortal:games:Fox McCloud":{"reason": "An ordinary pilot, an anthropomorphic fox with no superpowers, who fights with the Arwing, Landmaster and a blaster.", "url": "https://en.wikipedia.org/wiki/Star_Fox_64"},
   "mortal:games:Garrus Vakarian":{"reason": "An ordinary turian soldier with no biotics or superhuman powers, whose edge is marksmanship and tech gear.", "url": "https://masseffect2.wiki.fextralife.com/Garrus+Vakarian"},
   "mortal:games:Gordon Freeman":{"reason": "An ordinary human physicist whose protection is the HEV suit and whose weapons are a crowbar, guns and the Gravity Gun.", "url": "https://en.wikipedia.org/wiki/Gordon_Freeman"},
   "mortal:games:Isabelle":{"reason": "A shih tzu town secretary with no superpowers, who fights in Smash with everyday tools.", "url": "https://en.wikipedia.org/wiki/Isabelle_(Animal_Crossing)"},
   "mortal:games:Jim Raynor":{"reason": "An ordinary human former marshal whose edge is powered combat armor, firearms and command, with no psionic powers.", "url": "https://starcraft.fandom.com/wiki/Jim_Raynor"},
   "mortal:games:Jinx":{"reason": "An ordinary human criminal from Zaun whose threat is her homemade guns and explosives, with no superpowers.", "url": "https://wikiwand.com/en/articles/Jinx_(League_of_Legends)"},
   'red:games:Blinky':{reason:'Blinky is PAC-MAN’s red ghost.',url:'https://www.namcogames.com/_guides/User_Guide_-_PAC-MAN_Plus_by_Namco.pdf'},
   'red:muppets:Red Fraggle':{reason:'Red Fraggle has a distinct red/orange signature design.',url:'https://www.henson.com/fraggle-rock/'},
   'red:muppets:Elmo':{reason:'Elmo is a red-furred Sesame Street Muppet.',url:'https://www.sesameworkshop.org/characters'},
   'red:lotr:Glaurung':{reason:'Glaurung is described as golden, not red.',url:'https://tolkiengateway.net/wiki/Glaurung',excluded:true},
   'red:games:Scorpion':{reason:'Scorpion’s signature design is yellow, not red.',url:'https://www.mortalkombat.com/',excluded:true},
   "kids:starwars:Wicket":{reason:"Wookieepedia calls Wicket 'still a young Ewok' in his story, and in Return of the Jedi and the Ewok films he is a youngster, played by an eleven-year-old Warwick Davis.",url:"https://starwars.fandom.com/wiki/Wicket_Wystri_Warrick"},
   "mortal:starwars:Dryden Vos":{reason:"Dryden Vos is a Near-Human crime lord whose only weapons are kinetite blades and his Crimson Dawn guards; he shows no superhuman ability in Solo.",url:"https://starwars.fandom.com/wiki/Dryden_Vos"},
   "mortal:starwars:Omega":{reason:"Omega is a pure, unaltered clone of Jango Fett with none of Clone Force 99's mutations; she fights with an energy bow and her wits (The Bad Batch).",url:"https://starwars.fandom.com/wiki/Omega"},
   "mortal:starwars:Wicket":{reason:"Wicket is an Ewok scout who fights with a spear and sling and has no superhuman ability, the same standard used for Kuiil and Nien Nunb.",url:"https://starwars.fandom.com/wiki/Wicket_Wystri_Warrick"},
   "mortal:starwars:Jar Jar Binks":{reason:"Jar Jar is a Gungan whose only edges are swimming and luck; like Admiral Ackbar he has no superhuman ability, so he counts as a mortal.",url:"https://starwars.fandom.com/wiki/Jar_Jar_Binks"},
   'red:starwars:Savage Opress':{reason:'Savage Opress has yellow and black markings, not red.',url:'https://www.starwars.com/databank/savage-opress',excluded:true},
   'red:pokemon:Charmander':{reason:'Charmander is orange, not red.',url:'https://www.pokemon.com/us/pokedex/charmander',excluded:true},
   // Base women verdicts for the Ghost Rider forms of existing characters (2026-12-12): a form inherits its base's women ruling.
   'women:mcu:Doctor Strange':{reason:'Stephen Strange is a man, referred to as he in the films and comics.',url:'https://en.wikipedia.org/wiki/Doctor_Strange',excluded:true},
   'women:mcu:Black Panther':{reason:"T'Challa, King of Wakanda, is a man.",url:'https://en.wikipedia.org/wiki/Black_Panther_(character)',excluded:true},
   'women:mcu:Hawkeye':{reason:'Clint Barton is a man.',url:'https://en.wikipedia.org/wiki/Clint_Barton',excluded:true},
   'women:mcu:Falcon':{reason:'Sam Wilson is a man.',url:'https://en.wikipedia.org/wiki/Sam_Wilson_(Marvel_Cinematic_Universe)',excluded:true},
   'women:mcu:The Punisher':{reason:'Frank Castle is a man.',url:'https://en.wikipedia.org/wiki/Punisher',excluded:true},
   'women:mcu:Phil Coulson':{reason:'Phil Coulson is a man.',url:'https://en.wikipedia.org/wiki/Phil_Coulson',excluded:true},
   // Base women verdict for Genie Jafar (2026-12-23): a form inherits its base's women ruling.
   'women:toons:Jafar':{reason:'Jafar, the grand vizier of Agrabah, is a man in Aladdin (1992) and its sequels.',url:'https://en.wikipedia.org/wiki/Jafar_(Disney)',excluded:true}
 });
 g.DA_CAMPAIGN_TRAIT_EVIDENCE=(candidate,trait)=>{
   if(!candidate?.pool||!candidate?.n||!trait)return null;
   const note=sourceNotes[trait+':'+candidate.pool+':'+candidate.n];
   if(note?.excluded)return {allowed:false,...note,trait,pool:candidate.pool,name:candidate.n};
   if(!g.DA_NEW_POOL_TRAITS?.[trait]?.[candidate.pool]?.has(candidate.n))return null;
   return {allowed:true,trait,pool:candidate.pool,name:candidate.n,
     reason:note?.reason||'Curated '+trait+' classification for this universe.',
     source:note?.url||'built-in-campaign-traits'};
 };
 g.DA_NEW_POOL_HAS_TRAIT=(candidate,trait)=>g.DA_CAMPAIGN_TRAIT_EVIDENCE(candidate,trait)?.allowed===true;
})(window);
