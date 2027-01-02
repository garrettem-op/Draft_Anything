/* Researched same-person identity continuity in the explicitly named Variant Surge
 * catalog. This file addresses the "women" challenge only. It does NOT
 * propagate supernatural abilities, physical powers, color, age or equipment
 * from baseline to variants. Species with variable/unknown sex are omitted.
 */
'use strict';
const identities=Object.create(null);
function add(pool,sex,names,reference){
 for(const n of names.split('|').filter(Boolean)){
  const key=pool+':'+n;
  if(identities[key])throw new Error('Duplicate alternate-form gender identity '+key);
  identities[key]={decision:sex==='female'?'yes':'no',identity:sex,reference};
 }
}
add('mcu','female','Jean Grey|Scarlet Witch|Captain Marvel|Kitty Pryde|Mystique',
 'Marvel Comics stories identifying Jean Grey, Wanda Maximoff and Carol Danvers');
add('mcu','male','Gambit|Juggernaut|Beast|Mister Sinister|Sabretooth|Cyclops|Thor|Hulk|Iron Man|Loki|Doctor Strange|Captain America|Spider-Man|Black Panther|War Machine|Falcon|Winter Soldier|Odin|Thanos|Doctor Doom|Wolverine|Sentry|Deadpool|Namor|Adam Warlock|Moon Knight',
 'Marvel Comics / Marvel Studios stories identifying these characters and their alternate forms');
// Ultron is not represented as a female character; his intelligence is an AI.
add('mcu','male','Ultron','Marvel Comics / What If...? Infinity Ultron robotic identity');
// Silver Surfer Black is the Norrin Radd comics incarnation, not the female
// Shalla-Bal portrayed in the new Fantastic Four film. Form-specific, not base.
add('mcu','male','Silver Surfer','Silver Surfer: Black (2019), Norrin Radd');
// Knull is referred to as he in every source; the King in All is the same god.
add('mcu','male','Knull','Queen in Black (2026): Knull as the King in All');
// Anime pool forms (2026-12-14): every base with forms is referred to as he in its series.
add('anime','male','Goku|Frieza|Piccolo|Ichigo Kurosaki|Tobi (Obito Uchiha)','Anime pool research, research/option-c/batches/claude-anime-20261214.json');
// Anime batch 2A forms (2026-12-17): every Dragon Ball base with forms is referred to as he.
add('anime','male','Vegeta|Gohan|Cell|Majin Buu|Broly|Jiren|Future Trunks|Goku Black|Master Roshi','Anime batch 2A research, research/option-c/batches/claude-anime-20261217-dragon-ball-2a.json');
// Johnny Blaze is the same man as King of Hell (Ghost Rider, 2019).
add('mcu','male','Ghost Rider (Johnny Blaze)','Damnation (2018) and Ghost Rider (2019): Johnny Blaze as King of Hell');
// Eddie Brock is the same man as the King in Black (King in Black #5, 2021).
add('mcu','male','Venom','King in Black #5 (2021): Eddie Brock as the King in Black');
// Al Simmons is the same man in the Armageddon Angel Form (Spawn #150-164).
add('games','male','Spawn','Spawn #150-164 (Armageddon): Al Simmons in his Angel Form');
add('games','male','Sun Wukong','Screenshot adds research, research/option-c/batches/claude-games-20261231-beasts.json');
add('actionmovies','male','Godzilla','Screenshot adds research, research/option-c/batches/claude-actionmovies-20261231-beasts.json');
// Mark Grayson is the same man as Emperor Mark (Invincible #141-144).
add('invincible','male','Invincible','Invincible #141-144: Mark Grayson as Emperor of the Viltrum Empire');
// The Boys (2026-12-31): the same people as their regular versions.
add('theboys','male','Homelander|Billy Butcher|Hughie Campbell','The Boys seasons 3-5: the same man with new powers');
add('theboys','female','Kimiko|Emma Meyer','The Boys season 5 and Gen V: the same woman with new powers');
// Ghost Rider forms of existing characters (2026-12-12): Frank Castle (Cosmic Ghost Rider), Phil Coulson and Clint Barton are men.
add('mcu','male','The Punisher|Phil Coulson|Hawkeye','Thanos (vol. 2) #13 (Frank Castle), Agents of S.H.I.E.L.D. 4x22 (Phil Coulson), Doctor Strange: Damnation (2018) (Clint Barton)');

add('dc','female','Wonder Woman|Raven|Supergirl (Kara Zor-El)',
 'DC Comics stories depicting Diana, Raven and Kara in the indicated forms');
add('dc','male','Batman|Superman|The Flash (Barry Allen)|The Flash (Wally West)|Green Lantern (Hal Jordan)|Green Lantern (John Stewart)|Aquaman|Martian Manhunter|Shazam|Beast Boy|Joker|Lex Luthor|Darkseid|Sinestro|Swamp Thing|Blue Beetle (Jaime Reyes)|Deathstroke',
 'DC Comics source identity persists in the specific powered-up or equipment form');

// The Outsider (2026-12-24): Alfred is a man in every story, this one included.
add('dc','male','Alfred Pennyworth','Detective Comics #334-356 (1964-1966)');
add('mcu','male','Ned Leeds','The Amazing Spider-Man #289 and Hobgoblin Lives: Ned Leeds is a man in every story');
add('mcu','male','The Thing','Fear Itself (2011): Ben Grimm is a man in every story');
add('mcu','male','Taserface','Guardians of the Galaxy (1990-1994): Taserface is a man in every story');
add('mcu','male','Red Skull','AXIS (2014): Johann Schmidt is a man in every story');
add('mcu','female','Echo','Avengers (vol. 8) #40-44: Maya Lopez is a woman in every story');
add('dc','male','Commissioner James Gordon','Batman #41-50 (2015-2016): Jim Gordon is a man in every story');
add('games','female','Princess Peach|Zelda|Samus Aran|Bayonetta|Cammy|Sakura Kasugano|Kitana',
 'Nintendo and PlatinumGames portrayals of the named female protagonist in the specified transformation');
add('games','male','Sonic the Hedgehog|Shadow the Hedgehog|Mario|Link|Bowser|Luigi|Ganondorf|Tails|Knuckles|Ryu|Ken Masters|Akuma|Jax|Shang Tsung|Shao Kahn|Motaro|Jin Kazama|Liu Kang|Sephiroth|Dante|Arthas Menethil|Illidan Stormrage|Mega Man|Winston',
 'Named video-game series identity persists through each specified in-game powerup or armor state');
// Kirby deliberately omitted; Japanese source treats sex ambiguously.

add('starwars','female','Ahsoka Tano|Rey',
 'Star Wars series portrayal of Ahsoka Tano and Rey in each listed costume/Force state');
add('starwars','male','Luke Skywalker|Emperor Palpatine|Obi-Wan Kenobi|Darth Vader',
 'Star Wars films, TV and Legends narrative portrayals of each named variant');

add('lotr','male','Gandalf|Sauron|Saruman|Beorn|Morgoth (Melkor)|Gollum (Sméagol)',
 'The Hobbit, Lord of the Rings and Silmarillion descriptions of the named male-presenting identities');

add('harrypotter','female','Minerva McGonagall|Rita Skeeter|Nagini',
 'Harry Potter book series and Fantastic Beasts portrayals of the named female identities in Animagus/Maledictus forms');
add('harrypotter','male','Albus Dumbledore|Lord Voldemort|Severus Snape|Sirius Black|Remus Lupin|Peter Pettigrew|Gellert Grindelwald|Harry Potter|Credence Barebone',
 'Harry Potter and Fantastic Beasts portrayals of the same male characters in the specified form');

add('toons','female','Elsa','Frozen II (2019), Elsa the Fifth Spirit');
add('toons','male','Bugs Bunny|Popeye|Mickey Mouse|Shrek|Simba|Aang|Zuko|Optimus Prime|Megatron|SpongeBob SquarePants|Stitch',
 'The corresponding animated films and television episodes portray these same characters in their altered forms');
// Genie Jafar (2026-12-23): Jafar is a man in Aladdin (1992) and The Return of Jafar (1994).
add('toons','male','Jafar','Aladdin (1992); The Return of Jafar (1994)');
add('toons','male','Ben Tennyson','Ben 10 (2005): the same boy in an alien body, research/option-c/batches/claude-toons-20270102-ben10.json');
add('toons','male','Timmy Turner','The Crimson Chin\'s sidekick, The Fairly OddParents (2001), research/option-c/batches/claude-toons-20270102-chin.json');
add('toons','male','Barnacle Boy','SpongeBob SquarePants, "Mermaid Man and Barnacle Boy V" (2002), research/option-c/batches/claude-toons-20270102-chin.json');
add('mcu','male','Aldrich Killian','Iron Man 3 (2013), the fight on the Norco, research/option-c/batches/claude-mcu-20270102-chin.json');
/** Form-specific decision, not inherited power eligibility. */
function formIdentityFinding(base,form){
 const record=identities[base?.id||base?.pool+':'+base?.n];
 if(!record||!form?.name)return null;
 const source=form.origin||form.continuity||record.reference;
 return {
   decision:record.decision,
   status:'form-identity-reviewed',
   reason:form.name+' is depicted as '+record.identity+' and represents the same character identity as '+base.n+'; the transformation changes powers, form or equipment, not that identity. Grounding: '+record.reference+'.',
   source,
   continuity:form.continuity||''
 };
}
module.exports={identities:Object.freeze(identities),formIdentityFinding};
