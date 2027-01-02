/* Story roles: the part each character plays in their own story, one label per character.
 *
 * Owner request (GMAN, 2026-12-27): list the villains, and heroes follow by deduction, plus three more groups:
 *  - villain:  works against the heroes for most of their story.
 *  - antihero: fights for their own reasons or by a hero's enemy's methods, or changes sides.
 *  - support:  Support Staff. Trainers, masters, teachers, coaches and guides, and those who equip or run the team.
 *  - observer: Observers. Non-combatants and bystanders.
 *  - hero:     everyone not listed below, wild Pokémon and Muppets included.
 * Support Staff who are also shown fighting as heroes, such as Yoda and Gandalf, count as both (owner ruling
 * 2026-12-27): they are listed under support and again in alsoHero.
 * NBA players and coaches have no story role (owner ruling 2026-11-19: NBA runs on its own terms).
 *
 * Editorial labels, not sourced research. A label is about the character's usual side, not one storyline, and a form
 * keeps its base character's label. The roles are the membership for the cross-universe bonds in
 * data/fight-chemistry.js.
 */
(function (root) {
  'use strict';
  const ROLES = Object.freeze({
    hero: 'Heroes', villain: 'Villains', antihero: 'Anti-heroes', support: 'Support Staff', observer: 'Observers',
  });
  const members = {
    villain: {
      rangers: [
        "Rita Repulsa", "Lord Zedd", "Goldar", "Scorpina", "Ivan Ooze", "King Mondo", "Divatox",
      ],
      mcu: [
        "Taserface", "Killmonger", "Attuma", "Hela", "Gorr the God Butcher", "Thanos", "Ultron", "Red Skull",
        "Vulture", "Mysterio", "Green Goblin", "Doc Ock", "Electro", "Sandman", "Kang the Conqueror", "Ego",
        "Ronan the Accuser", "Abomination", "Whiplash", "Obadiah Stane", "The Collector", "Grandmaster", "Kaecilius",
        "Mordo", "Xu Wenwu", "Zemo", "Agatha Harkness", "Ikaris", "Kingpin", "Cassandra Nova",
        "Valentina Allegra de Fontaine", "Doctor Doom", "Galactus", "Mole Man", "Arishem the Judge",
        "Tiamut the Dreaming Celestial", "Eson the Searcher", "Exitar the Exterminator", "Nezarr the Calculator",
        "Ziran the Tester", "Jemiah the Analyzer", "Gammenon the Gatherer", "Hargen the Measurer", "Oneg the Prober",
        "Tefral the Surveyor", "Magneto", "Mystique", "Sabretooth", "Apocalypse", "Juggernaut", "Mister Sinister",
        "Bullseye", "Vulcan", "Surtur", "Knull", "Carnage", "Mephisto", "Ebony Maw", "Proxima Midnight",
        "Corvus Glaive", "Cull Obsidian", "Dweller-in-Darkness", "Dormammu", "Annihilus",
        "Aldrich Killian",
      ],
      dc: [
        "Joker", "Lex Luthor", "Darkseid", "Doomsday", "Brainiac", "General Zod", "Bizarro", "Deathstroke",
        "Reverse-Flash (Eobard Thawne)", "Zoom (Hunter Zolomon)", "Sinestro", "Atrocitus", "Larfleeze", "Black Manta",
        "Ocean Master", "Cheetah", "Ares (DC)", "Circe", "Giganta", "Solomon Grundy", "Poison Ivy", "Mr. Freeze",
        "Riddler", "Penguin", "Bane", "Ra's al Ghul", "Talia al Ghul", "Scarecrow", "Clayface", "Killer Croc",
        "Two-Face", "Deadshot", "Amanda Waller", "Trigon", "Anti-Monitor", "Mister Mxyzptlk", "Perpetua", "King Shark",
        "Killer Frost", "Captain Cold", "Gorilla Grodd",
      ],
      starwars: [
        "Kylo Ren", "Darth Vader", "Emperor Palpatine", "Darth Maul", "Count Dooku", "General Grievous",
        "Savage Opress", "Grand Inquisitor", "Reva", "Supreme Leader Snoke", "Battle Droid", "Droideka",
        "Grand Moff Tarkin", "Grand Admiral Thrawn", "Director Krennic", "Moff Gideon", "Stormtrooper",
        "Death Trooper", "Captain Phasma", "General Hux", "Jango Fett", "Cad Bane", "Aurra Sing", "Bossk", "IG-88",
        "Greedo", "Dryden Vos", "Jabba the Hutt", "Rancor", "Wampa", "Abeloth", "The Son", "Darth Bane",
        "Darth Plagueis", "Darth Nihilus", "Exar Kun",
      ],
      toons: [
        "Wile E. Coyote", "Yosemite Sam", "Marvin the Martian", "Elmer Fudd", "Jafar", "Ursula", "Gaston", "Frollo",
        "Scar", "Shan Yu", "Hades", "Captain Hook", "Maleficent", "Plankton", "Bluto", "Megatron", "Mojo Jojo",
        "Ice King", "Shere Khan", "White Diamond",
      ],
      games: [
        "Bowser", "Ganondorf", "King Dedede", "Dr. Eggman", "Dr. Neo Cortex", "Alduin", "GLaDOS", "Blinky", "Dr. Wily",
        "M. Bison", "Heihachi Mishima", "Sephiroth", "Albert Wesker", "Pyramid Head", "Creeper", "Calamity Ganon",
        "Arthas Menethil", "Sarah Kerrigan", "Widowmaker", "Akuma", "Sagat", "Kano", "Shang Tsung", "Goro",
        "Shao Kahn", "Motaro", "Jinx",
      ],
      muppets: [
        "Uncle Deadly", "Constantine", "Spa'am", "Junior Gorg", "Pa Gorg", "Ma Gorg", "Lefty the Salesman",
      ],
      anime: [
        "Frieza", "Tobi (Obito Uchiha)", "Cell", "Majin Buu", "Goku Black",
      ],
      invincible: [
        "Thragg", "Conquest", "Anissa", "Kregg", "Angstrom Levy", "Dinosaurus", "Powerplex", "Mauler Twins",
      ],
      theboys: [
        "Homelander", "The Deep", "Black Noir", "Black Noir II", "Stormfront", "Victoria Neuman", "Firecracker", "Translucent", "Crimson Countess", "Gunpowder", "Mindstorm", "Tek Knight", "Oh Father", "Cipher", "Stan Edgar",
      ],
      lotr: [
        "Saruman", "Gríma Wormtongue", "Sauron", "Witch-king of Angmar", "Khamûl the Easterling", "Mouth of Sauron",
        "Shelob", "Durin's Bane", "Smaug", "Azog", "Bolg", "Lurtz", "Uglúk", "Shagrat", "Gorbag", "Troll Chieftain",
        "Morgoth (Melkor)", "Ungoliant", "Carcharoth", "Glaurung", "Ancalagon the Black", "Gothmog (Lord of Balrogs)",
        "Ar-Pharazôn",
        "Wulf", "Freca", "General Targg", "Lord Thorne", "Shank", "Wrot",
      ],
      harrypotter: [
        "Lord Voldemort", "Lucius Malfoy", "Bellatrix Lestrange", "Rodolphus Lestrange", "Barty Crouch Jr.",
        "Peter Pettigrew", "Dolores Umbridge", "Gellert Grindelwald", "Nagini", "Gilderoy Lockhart",
        "Quirinus Quirrell", "Pius Thicknesse", "Karkaroff", "Pansy Parkinson", "Vincent Crabbe", "Gregory Goyle",
        "Salazar Slytherin", "Basilisk", "Aragog", "Dementor", "Obscurus", "Hungarian Horntail",
      ],
      actionmovies: [
        "Agamemnon", "Xerxes", "Thulsa Doom", "White Witch (Jadis)", "Viggo Tarasov", "Iosef Tarasov", "Ms. Perkins",
        "Sheriff Will Teasle", "Deputy Art Galt", "Jungle Hunter Predator", "Xenomorph Queen", "Sheriff of Nottingham",
        "Guy of Gisborne", "Commodus", "King Edward I", "Colonel Bagley", "Immortan Joe", "T-1000", "Hans Gruber",
        "Karl Vreski", "Agent Smith", "O-Ren Ishii", "Gogo Yubari", "Vernita Green", "Jade Fox", "Han", "Marko Hoxha",
        "Alexander Conklin", "The Professor", "August Walker", "Solomon Lane", "Imhotep", "Hector Barbossa", "Mad Dog",
        "Tama Riyadi", "Pennywise",
      ],
      pokemon: [
        "Ekans", "Arbok", "Koffing", "Weezing", "Meowth",
      ],
    },
    antihero: {
      mcu: [
        "Winter Soldier", "Yondu", "Namor", "Loki", "Moon Knight", "Yelena Belova", "Taskmaster", "John Walker",
        "Sharon Carter", "Ghost", "Druig", "The Punisher", "Deadpool", "Wolverine", "Elektra", "Sentry",
        "Silver Surfer", "Gambit", "Blade", "Ghost Rider (Johnny Blaze)", "Venom", "Red Hulk", "Nebula",
      ],
      dc: [
        "Black Adam", "John Constantine", "Red Hood", "Catwoman", "Harley Quinn", "Huntress", "Peacemaker", "Lobo",
        "Etrigan", "The Spectre", "Lucifer Morningstar",
      ],
      starwars: [
        "Asajj Ventress", "Saw Gerrera", "Boba Fett", "The Mandalorian", "Fennec Shand", "Cara Dune", "Migs Mayfeld",
        "Crosshair", "Qi'ra", "Tobias Beckett", "Enfys Nest", "Darth Revan", "Starkiller", "Greef Karga", "Han Solo",
        "Dash Rendar",
      ],
      toons: [
        "Shrek", "Zuko", "Rick Sanchez", "Megamind", "The Mask", "Flame Princess", "Lapis Lazuli",
      ],
      games: [
        "Meta Knight", "Shadow the Hedgehog", "Arbiter", "Kratos", "Joel Miller", "Sly Cooper", "Big Boss", "Dante",
        "Scorpion", "Illidan Stormrage", "Agent 47", "Bayonetta", "Spawn", "Wario", "Jin Kazama", "Cloud Strife",
        "Mewtwo",
      ],
      muppets: [
        "Oscar the Grouch",
      ],
      anime: [
        "Vegeta", "Hit", "Beerus", "Broly", "Kurama",
      ],
      invincible: [
        "Omni-Man", "Battle Beast", "Darkwing II", "Robot",
      ],
      theboys: [
        "Billy Butcher", "A-Train", "Soldier Boy", "Sister Sage", "Lamplighter", "Cate Dunlap", "Sam Riordan", "Golden Boy",
      ],
      lotr: [
        "Gollum (Sméagol)", "Denethor II", "Fëanor", "Maedhros", "Maglor", "Celegorm", "Caranthir", "Curufin", "Amrod",
        "Amras", "Túrin Turambar",
      ],
      harrypotter: [
        "Severus Snape", "Draco Malfoy", "Narcissa Malfoy", "Regulus Black", "Credence Barebone", "Kreacher",
      ],
      actionmovies: [
        "Godzilla", "Achilles", "Conan", "John Wick", "John Rambo", "Max Rockatansky", "The Bride (Beatrix Kiddo)", "Jen Yu",
        "Jack Sparrow", "Storm Shadow", "Ilsa Faust", "Frankenstein's Monster", "Proximo", "Imperator Furiosa",
      ],
      pokemon: [
        "Mewtwo",
      ],
    },
    support: {
      rangers: ["Zordon", "Alpha 5"],
      mcu: [
        "Pepper Potts", "Happy Hogan", "Howard Stark", "Hank Pym", "Nick Fury", "Maria Hill", "The Ancient One",
        "Professor X", "Stick", "Ajak", "H.E.R.B.I.E.",
      ],
      dc: [
        "Alfred Pennyworth", "Lucius Fox", "Commissioner James Gordon",
      ],
      starwars: [
        "Yoda", "Admiral Ackbar", "Maz Kanata", "C-3PO", "Kuiil", "The Father",
      ],
      toons: [
        "Phil", "Sebastian", "Mushu", "Mufasa", "Edna Mode", "Master Shifu", "Master Splinter", "Uncle Iroh",
        "Professor Utonium",
      ],
      games: [
        "Toad", "Professor Oak", "Cortana", "Sully", "Mordin Solus", "Dr. Light",
      ],
      muppets: [
        "Scooter", "Dr. Bunsen Honeydew", "Beaker", "Cantus", "Marjory the Trash Heap", "Doc", "Hoots the Owl",
      ],
      anime: [
        "Master Roshi", "Koro-sensei",
      ],
      invincible: [
        "Cecil Stedman",
      ],
      theboys: [
        "Grace Mallory",
      ],
      lotr: [
        "Gandalf", "Radagast", "Elrond", "Círdan the Shipwright", "Celebrimbor", "Melian",
      ],
      harrypotter: [
        "Albus Dumbledore", "Minerva McGonagall", "Rubeus Hagrid", "Remus Lupin", "Filius Flitwick", "Pomona Sprout",
        "Horace Slughorn", "Sybill Trelawney", "Madam Poppy Pomfrey", "Madam Hooch", "Ollivander", "Madame Maxime",
        "Fawkes", "Rowena Ravenclaw", "Helga Hufflepuff", "Dobby",
      ],
      actionmovies: [
        "Colonel Sam Trautman", "Morpheus", "Al Powell",
      ],
    },
    observer: {
      mcu: [
        "Jimmy Woo", "Darcy Lewis", "Ned Leeds", "MJ", "Aunt May", "Erik Selvig", "The Watcher",
      ],
      dc: [
        "Dream of the Endless", "Death of the Endless", "Doctor Manhattan",
      ],
      starwars: [
        "Mon Mothma", "Bail Organa", "Watto", "Gonk Droid",
      ],
      toons: [
        "Michigan J. Frog", "Lumière", "Squidward", "Mr. Krabs", "Marge Simpson", "Lisa Simpson", "Homer Simpson",
        "Bart Simpson", "Charlie Brown", "Lucy van Pelt", "Peppermint Patty", "Garfield", "Bandit", "Bluey",
        "Hank Hill", "Bob Belcher", "Remy", "Johnny Bravo",
      ],
      games: [
        "Isabelle", "Tom Nook",
      ],
      muppets: [
        "Statler", "Waldorf", "The Newsman", "Pops", "Hilda", "Beauregard", "Camilla the Chicken", "Mr. Johnson",
        "Guy Smiley", "Slimey the Worm", "Bernice", "Little Bird", "Bruno the Trashman", "Sam Eagle", "Johnny Fiama",
        "Prairie Dawn", "Grundgetta", "Philo and Gunge", "Ma Otter", "Forgetful Jones", "Annie Sue", "Lips", "Zoot",
        "Marvin Suggs",
      ],
      anime: [
        "Shenron",
      ],
      lotr: [
        "Vairë", "Nienna", "Estë", "Irmo (Lórien)", "Námo (Mandos)", "Nienor Níniel", "Tar-Míriel",
      ],
      harrypotter: [
        "Rita Skeeter", "Cornelius Fudge", "Argus Filch", "Griphook", "Winky", "The Grey Lady (Helena Ravenclaw)",
        "Nearly Headless Nick", "Bloody Baron", "Moaning Myrtle", "Peeves", "Jacob Kowalski",
      ],
      actionmovies: [
        "Murron MacClannough", "Kim Mills", "Lenore Mills", "Marie Kreutz", "Lucilla",
      ],
    },
  };
  // Support Staff who are Heroes too.
  const alsoHero = {
    mcu: ["Professor X", "The Ancient One", "Nick Fury", "Hank Pym", "Ajak"],
    starwars: ["Yoda"],
    toons: ["Master Splinter", "Master Shifu", "Uncle Iroh"],
    games: ["Mordin Solus"],
    anime: ["Master Roshi"],
    lotr: ["Gandalf", "Radagast", "Elrond"],
    harrypotter: [
      "Albus Dumbledore", "Minerva McGonagall", "Rubeus Hagrid", "Remus Lupin", "Filius Flitwick", "Dobby",
    ],
    actionmovies: ["Morpheus"],
  };
  const both = new Set(Object.entries(alsoHero).flatMap(([pool, names]) => names.map(n => pool + ':' + n)));
  const index = new Map();
  for (const [role, pools] of Object.entries(members))
    for (const [pool, names] of Object.entries(pools))
      for (const name of names) index.set(pool + ':' + name, role);
  // c: a roster candidate ({ pool, n }, plus variantBase for a form). Returns its main ROLES key, or null for the NBA.
  function roleOf(c) {
    if (!c || c.pool === 'nba') return null;
    return index.get(c.pool + ':' + (c.variantBase || c.n)) || 'hero';
  }
  // Every role a character counts as: [] for the NBA, ['support', 'hero'] for those in alsoHero.
  function rolesOf(c) {
    const role = roleOf(c);
    if (!role) return [];
    return both.has(c.pool + ':' + (c.variantBase || c.n)) ? [role, 'hero'] : [role];
  }
  const api = { ROLES, members, alsoHero, roleOf, rolesOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.DA_STORY_ROLES = api;
})(typeof window !== 'undefined' ? window : globalThis);
