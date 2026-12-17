/* Individually scoped Campaign decisions for documented alternate forms.
 * The form is identified by BOTH original universe/character and exact title.
 * These are not inherited blindly from baseline combatant tags.
 * All other tags remain pending until specifically assessed.
 */
(function(root){
'use strict';
const records=Object.create(null);
function yes(id,name,tag,reason,source){
 const key=id+'|'+name; (records[key]??={})[tag]={decision:'yes',reason,source};
}
function unverified(id,name,tag,reason,source){
 const key=id+'|'+name; (records[key]??={})[tag]={decision:'unverified',reason,source};
}
function no(id,name,tag,reason,source){
 const key=id+'|'+name; (records[key]??={})[tag]={decision:'no',reason,source};
}
const poke='https://www.pokemon.com/pokedex/';
const galar='https://swordshield.pokemon.com/en-us/pokemon-galar-region/gigantamax-snorlax/';
const sonic='https://sonic.sega.jp/SonicChannel/character/supersonic.html';
const sonicManual='https://manuals.sega.com/wp-content/uploads/2022/06/SM_Sonic_Origin_En_220617.pdf';

no('mcu:Sentry','The Void (Sentry)','magic','In Marvel Earth-616, the Void is Bob Reynolds’s dark alter ego after his transformation by serum. Dark Avengers #13 opens with Angel of Death imagery, while #14 shows Osborn’s duplicate serum reactivating the Void. The Siege form’s darkness and mental attacks are powers of that alter ego.','https://share.marvel.com/comics/discover/2463/sentry');

// Contrasts are material: a regular Snorlax is under eight feet, but Gigantamax Snorlax is 114+ feet.
yes('pokemon:Snorlax','Gigantamax Snorlax','giants','Official Gigantamax Snorlax height is 114 ft 10 in+, explicitly far beyond the challenge threshold.',galar);
yes('pokemon:Vulpix','Alolan Vulpix','ice','Alolan Vulpix is Ice type and freezes prey with extremely cold breath.','https://sg.portal-pokemon.com/pokedex/0037_1/');
no('pokemon:Vulpix','Alolan Vulpix','fire','Alolan Vulpix is an Ice-type regional form, unlike the Fire-type Kantonian form.','https://www.pokemon.com/br/pokedex/0037');
yes('pokemon:Ninetales','Alolan Ninetales','ice','Alolan Ninetales uses freezing attacks and has Ice/Fairy typing.','https://unite.pokemon.com/en-us/pokemon/alolan-ninetales/');
no('pokemon:Ninetales','Alolan Ninetales','fire','The Alolan form is explicitly Ice/Fairy, unlike the Fire-type Kantonian form.','https://www.pokemon.com/uk/pokedex/ninetales');
yes('games:Sonic the Hedgehog','Super Sonic','flight','SEGA explicitly describes the Chaos Emerald-powered Super Sonic transformation as capable of flight.',sonic);
yes('games:Sonic the Hedgehog','Hyper Sonic','flight','The Hyper form is obtained using Super Emeralds and retains aerial Super Sonic transformation abilities.',sonicManual);
yes('games:Shadow the Hedgehog','Super Shadow','flight','The Chaos Emerald powered Super Shadow form flies in the final battle with Devil Doom.','Sonic the Hedgehog (2005) · The Last Way');
yes('games:Mario','Fire Mario','fire','Fire Flower transformation permits Mario to throw fireballs.','Super Mario Bros. (1985)');
yes('games:Mario','Ice Mario','ice','Ice Flower form enables Mario to throw iceballs that freeze enemies.','New Super Mario Bros. Wii (2009)');
yes('games:Mario','Mega Mario','giants','Mega Mushroom makes Mario enormous relative to his standard size.','New Super Mario Bros. (2006)');
yes('games:Mario','Tanooki Mario','flight','Tanooki Suit grants sustained tail-powered glide and flight when charged.','Super Mario Bros. 3 (1988)');
yes('games:Luigi','Ice Luigi','ice','Ice Flower transforms Luigi into an iceball-throwing character.','New Super Mario Bros. Wii (2009)');
yes('games:Bowser','Giga Bowser','giants','Giga Bowser is an enormous transformed form compared with the baseline fighter.','Super Smash Bros. Melee (2001)');
yes('games:Bowser','Fury Bowser','fire','Fury Bowser fires enormous flame attacks in the Bowser Fury confrontation.','Super Mario 3D World + Bowser’s Fury (2021)');
yes('games:Bowser','Fury Bowser','giants','Fury Bowser is a giant kaiju-sized transformation.','Super Mario 3D World + Bowser’s Fury (2021)');
yes('games:Charizard','Mega Charizard X','fire','Mega Charizard X retains flame breath, shown in its mega form.',poke+'charizard');
yes('games:Charizard','Mega Charizard X','flight','Mega Charizard X retains functional wings and flight.',poke+'charizard');
yes('games:Charizard','Mega Charizard Y','fire','Mega Charizard Y is a Fire/Flying mega evolution with enhanced flame attacks.',poke+'charizard');
yes('games:Charizard','Mega Charizard Y','flight','Mega Charizard Y is a Fire/Flying mega evolution with functional winged flight.',poke+'charizard');
yes('games:Mewtwo','Mega Mewtwo X','psychic','Mega Mewtwo X remains a Psychic-type Pokémon and uses psychic techniques.',poke+'mewtwo');
yes('games:Mewtwo','Mega Mewtwo Y','psychic','Mega Mewtwo Y remains a Psychic-type Pokémon and uses psychic techniques.',poke+'mewtwo');
yes('pokemon:Mewtwo','Mega Mewtwo X','psychic','Mega Mewtwo X retains the Psychic type and psychic powers.',poke+'mewtwo');
yes('pokemon:Mewtwo','Mega Mewtwo Y','psychic','Mega Mewtwo Y retains the Psychic type and psychic powers.',poke+'mewtwo');
for(const id of ['pokemon:Charizard']){
 for(const name of ['Mega Charizard X','Mega Charizard Y','Gigantamax Charizard']){
  yes(id,name,'fire','This Charizard form retains flame-producing attacks.',poke+'charizard');
  yes(id,name,'flight','This form retains Charizard’s functional flying wings and aerial combat.',poke+'charizard');
 }
 yes(id,'Gigantamax Charizard','giants','Gigantamax produces a towering, stadium-scale enlargement.','Pokémon Sword and Shield (2019)');
}
for(const [id,name,src] of [
 ['pokemon:Venusaur','Gigantamax Venusaur',poke+'venusaur'],
 ['pokemon:Blastoise','Gigantamax Blastoise',poke+'blastoise'],
 ['pokemon:Pikachu','Gigantamax Pikachu',poke+'pikachu'],
 ['pokemon:Eevee','Gigantamax Eevee',poke+'eevee'],
 ['pokemon:Gengar','Gigantamax Gengar',poke+'gengar'],
 ['pokemon:Machamp','Gigantamax Machamp',poke+'machamp'],
 ['pokemon:Lapras','Gigantamax Lapras',poke+'lapras'],
 ['pokemon:Kingler','Gigantamax Kingler',poke+'kingler'],
 ['pokemon:Butterfree','Gigantamax Butterfree',poke+'butterfree'],
 ['pokemon:Meowth','Gigantamax Meowth',poke+'meowth']
]){
 yes(id,name,'giants','Gigantamax dramatically enlarges the Pokémon beyond eight feet.',src);
}
for(const [id,name] of [['pokemon:Butterfree','Gigantamax Butterfree'],['pokemon:Pidgeot','Mega Pidgeot'],['pokemon:Beedrill','Mega Beedrill'],['pokemon:Pinsir','Mega Pinsir'],['pokemon:Aerodactyl','Mega Aerodactyl']]){
 yes(id,name,'flight','This transformed species has functional wings or mega-evolution flight capabilities.',poke+id.split(':')[1].toLowerCase());
}
yes('pokemon:Lapras','Gigantamax Lapras','aquatic','Lapras retains its aquatic nature and water-based attacks while Gigantamaxed.',poke+'lapras');
yes('pokemon:Kingler','Gigantamax Kingler','aquatic','Kingler retains its aquatic crab physiology while Gigantamaxed.',poke+'kingler');
yes('pokemon:Pikachu','Gigantamax Pikachu','electric','Gigantamax Pikachu retains its electrical abilities and G-Max Volt Crash.',poke+'pikachu');
yes('pokemon:Raichu','Alolan Raichu','electric','Alolan Raichu remains Electric type.',poke+'raichu');
yes('pokemon:Raichu','Alolan Raichu','psychic','Alolan Raichu is Electric/Psychic rather than standard pure Electric.',poke+'raichu');
for(const [id,name] of [['pokemon:Sandshrew','Alolan Sandshrew'],['pokemon:Sandslash','Alolan Sandslash']])
 yes(id,name,'ice','Alolan form is an Ice/Steel species with freezing abilities.',poke+id.split(':')[1].toLowerCase());
yes('pokemon:Marowak','Alolan Marowak','fire','Alolan Marowak wields a flaming spectral bone; its type is Fire/Ghost.',poke+'marowak');
yes('pokemon:Exeggutor','Alolan Exeggutor','giants','Alolan Exeggutor stands more than 30 feet tall with an elongated neck.',poke+'exeggutor');
yes('pokemon:Alakazam','Mega Alakazam','psychic','Mega Alakazam retains potent psychic abilities.',poke+'alakazam');
yes('pokemon:Slowbro','Mega Slowbro','psychic','Mega Slowbro remains Water/Psychic and possesses Psychic-type powers.',poke+'slowbro');
yes('pokemon:Slowbro','Galarian Slowbro','psychic','Galarian Slowbro retains the Psychic type alongside Poison.',poke+'slowbro');

for(const name of ['Bleeding Edge Iron Man','Model Prime Iron Man','Superior Iron Man','Godbuster Iron Man','Nanotech Mark L']){
 yes('mcu:Iron Man',name,'tech','This Iron Man form is built around advanced engineered armor and onboard weapon systems.','Marvel Comics · '+name);
}
yes('mcu:Captain America','Worthy Captain America','electric','Steve Rogers summons lightning while wielding Mjolnir in the Battle of Earth.','Avengers: Endgame (2019)');
yes('mcu:Captain America','Worthy Captain America','magic','Mjolnir is an enchanted Asgardian weapon used in this form.','Avengers: Endgame (2019)');
yes('mcu:Thor','Rune King Thor','magic','Runic ascension and runic workings are the defining power of this form.','Thor (1998) #84–85');
yes('mcu:Scarlet Witch','House of M Scarlet Witch','magic','Chaos magic performs the large-scale reality rewrite in House of M.','House of M (2005) #7–8');
yes('mcu:Doctor Doom','God Emperor Doom','magic','God Emperor Doom uses his own sorcery with stolen Beyonders’ power.','Secret Wars (2015)');
yes('mcu:Doctor Doom','Sorcerer Supreme Doctor Doom','magic','Doctor Doom is depicted wielding Sorcerer Supreme-class spellcasting.','Marvel Comics · Sorcerer Supreme Doom');
yes('mcu:Hulk','Immortal Hulk','healing','The Immortal Hulk storyline explicitly gives resurrection and regenerative return through the Green Door.','The Immortal Hulk (2018)');
yes('mcu:Spider-Man','Iron Spider','tech','Iron Spider is a technologically advanced armored suit with mechanical legs.','Avengers: Infinity War (2018)');
yes('mcu:Thanos','Infinity Gauntlet Thanos','teleport','With the six Infinity Gems the Gauntlet can instantly relocate its wielder through space.','The Infinity Gauntlet (1991)');
yes('mcu:Ultron','Infinity Ultron','tech','Ultron remains an engineered AI inhabiting synthetic technology even in the Infinity Stone form.','What If...? (2021), episode 8');
yes('dc:Batman','Hellbat Armor Batman','tech','The Hellbat suit is an engineered armor system built for combat against metahuman and cosmic foes.','Batman and Robin (2014) #33–37');
yes('dc:Supergirl (Kara Zor-El)','Red Lantern Supergirl','red','The Red Lantern transformation is visually distinguished by its red Lantern uniform.','Red Lanterns (2014) #28');
yes('dc:Batman','Red Death Batman','red','Red Death is depicted in a distinctive crimson speedster armor.','Dark Nights: Metal (2017)');
yes('dc:Blue Beetle (Jaime Reyes)','Khaji Da Full-Control Beetle','tech','The Khaji Da armor is a fully active alien technological exosuit.','DC Comics · Blue Beetle');
yes('lotr:Gandalf','Gandalf the White','magic','Restored Gandalf uses supernatural Maia power and spells.','The Lord of the Rings · The Two Towers');
yes('lotr:Gandalf','Olórin (Uncloaked Maia)','magic','Olórin is a Maia spirit with supernatural capabilities beyond an ordinary human.','The Silmarillion · Valaquenta');
yes('harrypotter:Albus Dumbledore','Dumbledore with Elder Wand','magic','The Elder Wand is a legendary magical wand wielded by Dumbledore.','Harry Potter and the Deathly Hallows');
yes('harrypotter:Lord Voldemort','Voldemort with Elder Wand','magic','Voldemort attempts curses using the Elder Wand during the Battle of Hogwarts.','Harry Potter and the Deathly Hallows');
yes('harrypotter:Minerva McGonagall','McGonagall (Animagus Cat)','magic','McGonagall’s transformation into a cat is magical Animagus work.','Harry Potter and the Philosopher’s Stone');
yes('harrypotter:Rita Skeeter','Rita Skeeter (Beetle Animagus)','stealth','Rita secretly spies on Hogwarts conversations in unregistered beetle Animagus form.','Harry Potter and the Goblet of Fire');
yes('toons:Mickey Mouse',"Sorcerer's Apprentice Mickey",'magic','Mickey performs supernatural enchantments using his borrowed sorcerer’s hat.','Fantasia (1940)');
yes('toons:Aang','Avatar State Aang','aquatic','Avatar State grants amplified waterbending and water control.','Avatar: The Last Airbender · Book One finale');
yes('toons:Aang','Avatar State Aang','ice','Avatar State can freeze water into large ice structures.','Avatar: The Last Airbender · The Storm');
yes('toons:Elsa','Fifth Spirit Elsa','ice','The Fifth Spirit form preserves Elsa’s powerful ice and snow generation.','Frozen II (2019)');
no('toons:Simba','Adult King Simba','kids','This explicitly is adult Simba, not a child or teenage version.','The Lion King (1994) · adult Simba');
// --- Campaign active-form review, 2026-11-27 (PR #679) ---------------------------------
// Decisions the active-form eligibility work needs where the form differs from its base
// character. Each one cites the story or source that shows the form's ability or appearance.
// Not granted pending review (listed in docs/variant-eligibility-coverage.md): Devastator
// Batman giants (sources give 6'8", below the eight-foot bar), Dreamy Bowser magic and
// Hellverine magic (artifact empowerment / demonic possession, not spellcasting), Phoenix
// Wolverine flight (no specific scene found yet).
const metal='Dark Nights: Metal (2017)';
no('dc:Batman','Red Death Batman','mortal','Bruce Wayne fused with the Speed Force through the Flash; no longer an ordinary human body.',metal+' · Batman: The Red Death #1');
yes('dc:Batman','Dawnbreaker Batman','flight','This Bruce Wayne wields a Green Lantern power ring, which grants flight.',metal+' · Batman: The Dawnbreaker #1');
no('dc:Batman','Dawnbreaker Batman','mortal','Green Lantern ring powers; not an ordinary human.',metal+' · Batman: The Dawnbreaker #1');
no('dc:Batman','Dawnbreaker Batman','red','Black and green Lantern design; no red-dominant costume.',metal+' · Batman: The Dawnbreaker #1');
no('dc:Batman','Devastator Batman','mortal','Bruce injected himself with the Doomsday virus and became a Doomsday-like hybrid.','https://bleedingcool.com/collectibles/mcfarlane-toys-flashback-dc-multiverse-batman-devastator');
no('dc:Batman','Murder Machine Batman','mortal','Bruce merged with Cyborg technology and the Alfred AI; a cybernetic body.',metal+' · Batman: The Murder Machine #1');
yes('dc:Batman','The Darkest Knight','flight','The Batman Who Laughs takes Doctor Manhattan\u2019s powers, including flight.','Dark Nights: Death Metal (2020)');
yes('dc:Batman','The Darkest Knight','teleport','Doctor Manhattan\u2019s powers include instantaneous teleportation.','Dark Nights: Death Metal (2020)');
no('dc:Batman','The Darkest Knight','mortal','Manhattan-class cosmic powers; not an ordinary human.','Dark Nights: Death Metal (2020)');
yes('dc:Superman','Superman Blue','electric','Superman\u2019s electric energy-being transformation projects and manipulates electricity.','Superman (1987) #123\u2013125 (1997)');
no('dc:Superman','Superman Blue','red','The energy form wears a blue-and-white containment suit with no red.','Superman (1987) #123 (1997)');
yes('mcu:Odin','Odin in Destroyer Armor','electric','Earth-616 Odin calls down lightning to strike one of Thug Thatcher’s men in Journey into Mystery #89. Thor #300 depicts the same Odin operating the Destroyer armor, so the form qualifies through Odin’s own lightning ability.','https://marvel.fandom.com/wiki/Journey_Into_Mystery_Vol_1_89');
yes('mcu:Odin','Odin in Destroyer Armor','giants','Odin enters the Destroyer and absorbs the life forces of Asgard, growing to a colossal size to fight the Celestials.','https://en.wikipedia.org/wiki/Destroyer_(Thor)');
yes('mcu:Spider-Man','Cosmic Spider-Man (Captain Universe)','flight','As Captain Universe, the Enigma Force lets Spider-Man fly.','The Amazing Spider-Man (1963) #327\u2013329 (1989)');
yes('mcu:Wolverine','Hellverine (Logan)','fire','Possessed by Bagra-ghul, Logan carries Ghost Rider-style hellfire, with flaming claws and skull.','https://www.thepopverse.com/wolverine-hellverine-marvel-ghost-rider');
no('games:Mario','Ice Mario','red','The Ice Flower outfit is white and light blue rather than red.','New Super Mario Bros. Wii (2009)');
no('games:Mario','Cat Mario','red','The Super Bell cat suit is yellow rather than red.','Super Mario 3D World (2013)');
yes('games:Mewtwo','Armored Mewtwo','tech','Giovanni\u2019s engineered armor; owner ruling 2026-11-10: armor alone counts for Tech Titans.','Pok\u00e9mon: The First Movie (1998)');
yes('games:Charizard','Gigantamax Charizard','giants','Same form as the Pok\u00e9mon pool record: Gigantamax produces a towering, stadium-scale enlargement.','Pok\u00e9mon Sword and Shield (2019)');

// Street Fighter additions (2026-12-08). Decisions rest on the Street Fighter Wiki pages cited in each batch record.
yes('games:Ken Masters','Violent Ken','teleport','Violent Ken has a teleport dash, the Rasetsu Kyaku.','https://streetfighter.fandom.com/wiki/Ken_Masters');
yes('games:Akuma','Shin Akuma','teleport','Shin Akuma uses Ashura Senku, a glide that cannot be hit and works as a teleport, in SNK vs. Capcom: SVC Chaos.','https://streetfighter.fandom.com/wiki/Ashura_Senku');
no('games:Akuma','Oni Akuma','teleport','Oni loses Akuma\'s teleport and gets the Rakan Dantojin instead.','https://streetfighter.fandom.com/wiki/Oni');
yes('games:Akuma','Oni Akuma','electric','Oni\'s Shakunetsu Hadoken becomes the electric Gorai Hadoken.','https://streetfighter.fandom.com/wiki/Oni');
no('games:Cammy','Killer Bee','flight','The pilot role is documented only in the Street Fighter animated series; the Killer Bee form comes from the games and the Animated Movie, where no piloting is shown.','https://streetfighter.fandom.com/wiki/Cammy');
yes('games:Sakura Kasugano','Dark Sakura','teleport','Dark Sakura is listed as a user of Ashura Senku, a glide that cannot be hit and works as a teleport.','https://streetfighter.fandom.com/wiki/Ashura_Senku');

// Mortal Kombat additions (2026-12-08). Decisions rest on the Mortal Kombat Wiki pages cited in each batch record.
yes('games:Shang Tsung','Crowned Shang Tsung','magic','Wields Kronika\u2019s Crown, a relic of temporal magic, and keeps his sorcery.','https://mortalkombat.fandom.com/wiki/Kronika%27s_Crown');
yes('games:Jax','Revenant Jax','tech','In the alternate timeline Ermac destroyed his organic arms and he wore metal ones before Sindel killed him and Quan Chi revived him.','https://mortalkombat.fandom.com/wiki/Jax_Briggs');
no('games:Motaro','Minotaur Motaro','mortal','Motaro is an Outworld Centaurian cursed into a Minotaur, not an ordinary human.','https://mortalkombat.fandom.com/wiki/Minotaur');
no('games:Kitana','Revenant Kitana','mortal','A revenant is a revived undead warrior, not an ordinary living human.','https://mortalkombat.fandom.com/wiki/Sonya_Blade');
no('games:Kitana','Kitana Kahn','mortal','Kitana is an Edenian princess, not an ordinary human, and this form is a fusion with General Shao.','https://mortalkombat.fandom.com/wiki/Kitana');
yes('games:Shao Kahn','General Shao','red','Owner ruling (PR #756): the active General Shao form qualifies for Seeing Red, as base Shao Kahn does. The earlier citation (a Gematsu announcement) does not describe the armor color, so the ruling is the evidence.','https://github.com/garrettem-op/Draft_Anything/pull/756');
no('games:Shao Kahn','General Shao','mortal','Shao Kahn is an Outworld ruler, not an ordinary human; the form\u2019s Fatal Blow is titled War God: General Shao.','https://mortalkombat.fandom.com/wiki/Shao_Kahn');
// X-Men additions (2026-12-10). Decision rests on the Avengers vs. X-Men page cited in the batch record.
no('mcu:Cyclops','Phoenix Five Cyclops','mortal','Cyclops hosts a fragment of the Phoenix Force and becomes the Dark Phoenix, so he is no longer an ordinary mortal human.','https://en.wikipedia.org/wiki/Avengers_vs._X-Men');
no('mcu:Gambit','Horseman Death','mortal','Death is Apocalypse\'s Celestial-tech transformation, so Gambit is no longer an ordinary human.','https://en.wikipedia.org/wiki/Gambit_(Marvel_Comics)');
yes('mcu:Juggernaut','Kuurth, Breaker of Stone','magic','Kuurth comes from lifting one of the Worthy\'s Hammers, a mystical source of power.','https://en.wikipedia.org/wiki/Juggernaut_(Marvel_Comics)');
yes('mcu:Juggernaut','Kuurth, Breaker of Stone','giants','In Marvel Earth-616, Uncanny X-Men #543 shows Kuurth at giant scale next to Cyttorak-empowered Colossus during their physical fight, even after Cyttorak withdraws his power from Cain Marko. The panels establish the scale of the hammer form without assigning it an exact height.','https://comicnewbies.com/2015/02/01/colossus-vs-kuurth/');
no('mcu:Juggernaut','Captain Universe','mortal','Captain Universe carries the Uni-Power, a cosmic force, so Marko is not an ordinary human.','https://en.wikipedia.org/wiki/Juggernaut_(Marvel_Comics)');
yes('mcu:Juggernaut','Trion Juggernaut','magic','The thousandfold boost comes from fully accessing the mystical Crimson Gem of Cyttorak.','https://en.wikipedia.org/wiki/Juggernaut_(Marvel_Comics)');
no('mcu:Beast','Cat-Beast','mortal','The feline secondary mutation leaves Hank McCoy a mutant with a cat-like head and feet, not an ordinary human.','https://en.wikipedia.org/wiki/Beast_(Marvel_Comics)');
no('mcu:Kitty Pryde','Black Vortex Kitty','mortal','The Black Vortex gives her cosmic power, so she is not an ordinary mortal human.','https://en.wikipedia.org/wiki/Kitty_Pryde');
no('mcu:Mister Sinister','Dreaming Celestial Sinister','mortal','Merged with the Dreaming Celestial, so he is not an ordinary mortal.','https://en.wikipedia.org/wiki/Mister_Sinister');
no('mcu:Mystique','Radiation Mystique','mortal','Radiation exposure gave her wings, talons and armor, so she is not an ordinary human.','https://en.wikipedia.org/wiki/Mystique_(Marvel_Comics)');
no('mcu:Sabretooth','Weapon X Sabretooth','mortal','Adamantium skeleton and claws on top of his mutation, so he is not an ordinary human.','https://en.wikipedia.org/wiki/Sabretooth_(character)');
// Knull (2026-12-12). Each line restates the matching entry in data/campaign-dispositions/mcu-knull.cjs.
yes('mcu:Knull','King in All','flight','Knull keeps his own flight when he reclaims his King in Black powers, and the Illuminated whose light he took was a flying god of light.','https://marvel.fandom.com/wiki/Knull_(Earth-616)');
yes('mcu:Knull','King in All','psychic','He reclaims his King in Black powers, including the hive mind that controls symbiotes and their hosts, which he turns on Venomworld.','https://en.wikipedia.org/wiki/Queen_in_Black');
yes('mcu:Knull','King in All','healing','His regenerative healing factor is part of the King in Black powers he takes back from Hela.','https://marvel.fandom.com/wiki/Knull_(Earth-616)');
no('mcu:Knull','King in All','mortal','The King in All is a primordial god holding both the God of Light\'s power and the living abyss, not an ordinary human.','https://en.wikipedia.org/wiki/Queen_in_Black');
no('mcu:Knull','King in All','red','Queen in Black draws Knull in white and blue armor once he holds the Illuminated\'s light, not in red.','https://en.wikipedia.org/wiki/Queen_in_Black');
// Spawn Angel Form (Armageddon) (2026-12-17). Each line restates the matching entry in data/campaign-dispositions/games-spawn.cjs.
yes("games:Spawn","Angel Form (Armageddon)","flight","In the Angel Form his cloak and chains become shining white wings, and he takes the war to Heaven's armies in the sky (Spawn Wiki: Spawn).","https://spawn.fandom.com/wiki/Spawn");
yes("games:Spawn","Angel Form (Armageddon)","magic","His powers are Hell's necroplasm granted by Malebolgia, used for blasts, hellfire, conjuring and resurrection; the Mortal Kombat Wiki says the Leetha suit grants magic.","https://en.wikipedia.org/wiki/Spawn_(character)");
yes("games:Spawn","Angel Form (Armageddon)","psychic","CBR lists manipulating the minds and souls of others among his necroplasm powers, beyond the suit's own link to his mind (judgement call).","https://www.cbr.com/spawn-overpowered-90s-icon/");
yes("games:Spawn","Angel Form (Armageddon)","fire","He summons Hellfire in Mortal Kombat 11 (Soul Shattering War Club, Raising Hell) and CBR notes he can breathe fire.","https://mortalkombat.fandom.com/wiki/Spawn");
no("games:Spawn","Angel Form (Armageddon)","stealth","In the Angel Form he wages open war on the armies of Heaven and Hell at world scale; his cloak is gone and he never hides or strikes unseen.","https://spawn.fandom.com/wiki/Spawn");
yes("games:Spawn","Angel Form (Armageddon)","teleport","Wikipedia lists teleportation, and in Mortal Kombat 11 he teleports behind his opponent for the Severed Spine brutality.","https://en.wikipedia.org/wiki/Spawn_(character)");
yes("games:Spawn","Angel Form (Armageddon)","healing","He restored everyone killed in Armageddon to life and erased their memory of the Rapture (Spawn #164; Spawn Wiki and Wikipedia: Spawn).","https://spawn.fandom.com/wiki/Spawn");
no("games:Spawn","Angel Form (Armageddon)","women","Spawn is Al Simmons, a man, referred to as he throughout the comics and Mortal Kombat 11.","https://en.wikipedia.org/wiki/Spawn_(character)");
no("games:Spawn","Angel Form (Armageddon)","red","The Angel Form replaces his red cape and chains with shining white wings, so red no longer marks his look (Spawn Wiki: Spawn).","https://spawn.fandom.com/wiki/Spawn");
no("games:Spawn","Angel Form (Armageddon)","kids","He is an adult, a former Marine lieutenant colonel and CIA assassin when he died.","https://mortalkombat.fandom.com/wiki/Spawn");
no("games:Spawn","Angel Form (Armageddon)","mortal","He is an undead soldier of Hell who returned five years after his death and survives wounds no ordinary human could.","https://tvtropes.org/pmwiki/pmwiki.php/Comicbook/Spawn");
// Marvel top-45 forms (2026-12-14). Each line restates the matching entry in data/campaign-dispositions/mcu-top45.cjs.
yes("mcu:Venom","King in Black","flight","He flew Knull into the core of the Sun after his revival by the God of Light (King in Black #5, Marvel Database: Edward Brock).","https://marvel.fandom.com/wiki/Edward_Brock_(Earth-616)");
yes("mcu:Venom","King in Black","psychic","As King in Black he senses and talks to symbiotes and their hosts through the hive mind and pilots them remotely (Marvel Database).","https://marvel.fandom.com/wiki/Edward_Brock_(Earth-616)");
yes("mcu:Venom","King in Black","aquatic","The symbiote filters air so Eddie can survive underwater and in toxic environments (Wikipedia: Eddie Brock, powers).","https://en.wikipedia.org/wiki/Eddie_Brock");
yes("mcu:Venom","King in Black","stealth","The symbiote camouflages him and morphs disguises, and he slips past Spider-Man's spider-sense to ambush him (Wikipedia: Eddie Brock).","https://en.wikipedia.org/wiki/Eddie_Brock");
yes("mcu:Venom","King in Black","healing","His regenerative healing factor repairs damage seemingly without limit; he reformed from charred bones (Marvel Database: Edward Brock).","https://marvel.fandom.com/wiki/Edward_Brock_(Earth-616)");
no("mcu:Venom","King in Black","women","Eddie Brock is a man in every depiction, from his 1988 debut through King in Black and after.","https://en.wikipedia.org/wiki/Eddie_Brock");
no("mcu:Venom","King in Black","red","Venom is black with a white spider emblem, white eyes and a red tongue; red is a small detail on a black figure.","https://en.wikipedia.org/wiki/Eddie_Brock");
no("mcu:Venom","King in Black","kids","Eddie is a grown reporter, an adult in every comic since his 1988 debut.","https://en.wikipedia.org/wiki/Eddie_Brock");
no("mcu:Venom","King in Black","mortal","Bonded to the symbiote he has superhuman strength and healing, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Eddie_Brock");
// Anime pool forms (2026-12-14). Each line restates the matching entry in data/campaign-dispositions/anime.cjs.
no("anime:Goku","Great Ape","flight","The Great Ape is a heavy ape that leaps and smashes on the ground; Goku never flies in this form, and his flight came years after his tail was gone.","https://dragonball.fandom.com/wiki/Great_Ape");
no("anime:Goku","Great Ape","psychic","The form has no self-control and recognizes no one, so it shows none of the mind-reading or ki-sensing Goku learned later.","https://dragonball.fandom.com/wiki/Great_Ape");
no("anime:Goku","Great Ape","teleport","Instant Transmission came years later on Yardrat, long after his tail was removed; the ape only leaps and stomps.","https://dragonball.fandom.com/wiki/Great_Ape");
yes("anime:Goku","Great Ape","giants","A building-sized ape that towered over Pilaf's castle and the tournament arena (Dragon Ball ch. 21-23 and ch. 52).","https://dragonball.fandom.com/wiki/Great_Ape");
no("anime:Goku","Great Ape","women","Goku is a man, the husband of Chi-Chi and father of Gohan and Goten in every depiction.","https://en.wikipedia.org/wiki/Goku");
no("anime:Goku","Great Ape","red","The Great Ape has brown fur and red eyes; the red eyes are a detail on a brown animal.","https://dragonball.fandom.com/wiki/Great_Ape");
yes("anime:Goku","Great Ape","kids","Goku only takes this form as a child with his tail in Dragon Ball, before his tail is removed for good (Dragon Ball ch. 21-23, ch. 52).","https://dragonball.fandom.com/wiki/Great_Ape");
no("anime:Goku","Great Ape","mortal","He is a Saiyan alien with superhuman strength, flight and ki, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Goku");
yes("anime:Goku","Super Saiyan","flight","Flies by Bukūjutsu ki flight, learned while training under Kami before the 23rd tournament, and fights in the air from the Saiyan saga on (Dragon Ball Wiki: Goku, techniques).","https://dragonball.fandom.com/wiki/Goku");
yes("anime:Goku","Super Saiyan","psychic","Read Krillin's memories by touching his head when he reached Namek, and he locks on to people by sensing their ki (Dragon Ball ch. 285; Dragon Ball Wiki: Goku, Namek saga).","https://dragonball.fandom.com/wiki/Goku");
yes("anime:Goku","Super Saiyan","teleport","Instant Transmission, learned on Yardrat, moves him instantly to any ki he senses; he used it to carry Cell to King Kai's planet (Dragon Ball ch. 412).","https://dragonball.fandom.com/wiki/Instant_Transmission");
no("anime:Goku","Super Saiyan","women","Goku is a man, the husband of Chi-Chi and father of Gohan and Goten in every depiction.","https://en.wikipedia.org/wiki/Goku");
no("anime:Goku","Super Saiyan","red","The form gives him golden hair and a golden aura over the same orange and blue gi.","https://dragonball.fandom.com/wiki/Super_Saiyan");
no("anime:Goku","Super Saiyan","kids","The roster pick is adult Goku of Z and Super; Daima shrinks him for one adventure, but he is still a grown father of two in that story.","https://en.wikipedia.org/wiki/Goku");
no("anime:Goku","Super Saiyan","mortal","He is a Saiyan alien with superhuman strength, flight and ki, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Goku");
yes("anime:Goku","Super Saiyan 4","flight","Flies by Bukūjutsu ki flight, learned while training under Kami before the 23rd tournament, and fights in the air from the Saiyan saga on (Dragon Ball Wiki: Goku, techniques).","https://dragonball.fandom.com/wiki/Goku");
yes("anime:Goku","Super Saiyan 4","psychic","Read Krillin's memories by touching his head when he reached Namek, and he locks on to people by sensing their ki (Dragon Ball ch. 285; Dragon Ball Wiki: Goku, Namek saga).","https://dragonball.fandom.com/wiki/Goku");
yes("anime:Goku","Super Saiyan 4","teleport","Instant Transmission, learned on Yardrat, moves him instantly to any ki he senses; he used it to carry Cell to King Kai's planet (Dragon Ball ch. 412).","https://dragonball.fandom.com/wiki/Instant_Transmission");
no("anime:Goku","Super Saiyan 4","women","Goku is a man, the husband of Chi-Chi and father of Gohan and Goten in every depiction.","https://en.wikipedia.org/wiki/Goku");
yes("anime:Goku","Super Saiyan 4","red","The form covers his body in crimson-red fur with red-rimmed eyes, the defining look of Super Saiyan 4 (Dragon Ball Daima ep. 19).","https://comicbook.com/anime/news/dragon-ball-daima-super-saiyan-4-explained");
no("anime:Goku","Super Saiyan 4","kids","He is still adult Goku inside Daima's child-sized body, and the Super Saiyan 4 body is drawn as a grown man.","https://comicbook.com/anime/news/dragon-ball-daima-super-saiyan-4-explained");
no("anime:Goku","Super Saiyan 4","mortal","He is a Saiyan alien with superhuman strength, flight and ki, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Goku");
yes("anime:Goku","Super Saiyan Blue","flight","Flies by Bukūjutsu ki flight, learned while training under Kami before the 23rd tournament, and fights in the air from the Saiyan saga on (Dragon Ball Wiki: Goku, techniques).","https://dragonball.fandom.com/wiki/Goku");
yes("anime:Goku","Super Saiyan Blue","psychic","Read Krillin's memories by touching his head when he reached Namek, and he locks on to people by sensing their ki (Dragon Ball ch. 285; Dragon Ball Wiki: Goku, Namek saga).","https://dragonball.fandom.com/wiki/Goku");
yes("anime:Goku","Super Saiyan Blue","teleport","Instant Transmission, learned on Yardrat, moves him instantly to any ki he senses; he used it to carry Cell to King Kai's planet (Dragon Ball ch. 412).","https://dragonball.fandom.com/wiki/Instant_Transmission");
no("anime:Goku","Super Saiyan Blue","women","Goku is a man, the husband of Chi-Chi and father of Gohan and Goten in every depiction.","https://en.wikipedia.org/wiki/Goku");
no("anime:Goku","Super Saiyan Blue","red","The form gives him blue hair and a blue aura; Blue Kaio-ken adds a red outline only for a burst.","https://dragonball.fandom.com/wiki/Super_Saiyan_Blue");
no("anime:Goku","Super Saiyan Blue","kids","The roster pick is adult Goku of Z and Super; Daima shrinks him for one adventure, but he is still a grown father of two in that story.","https://en.wikipedia.org/wiki/Goku");
no("anime:Goku","Super Saiyan Blue","mortal","He is a Saiyan alien with superhuman strength, flight and ki, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Goku");
yes("anime:Goku","Ultra Instinct","flight","Flies by Bukūjutsu ki flight, learned while training under Kami before the 23rd tournament, and fights in the air from the Saiyan saga on (Dragon Ball Wiki: Goku, techniques).","https://dragonball.fandom.com/wiki/Goku");
yes("anime:Goku","Ultra Instinct","psychic","Read Krillin's memories by touching his head when he reached Namek, and he locks on to people by sensing their ki (Dragon Ball ch. 285; Dragon Ball Wiki: Goku, Namek saga).","https://dragonball.fandom.com/wiki/Goku");
yes("anime:Goku","Ultra Instinct","teleport","Instant Transmission, learned on Yardrat, moves him instantly to any ki he senses; he used it to carry Cell to King Kai's planet (Dragon Ball ch. 412).","https://dragonball.fandom.com/wiki/Instant_Transmission");
no("anime:Goku","Ultra Instinct","women","Goku is a man, the husband of Chi-Chi and father of Gohan and Goten in every depiction.","https://en.wikipedia.org/wiki/Goku");
no("anime:Goku","Ultra Instinct","red","Ultra Instinct turns his hair and eyes silver over the orange and blue gi.","https://dragonball.fandom.com/wiki/Ultra_Instinct");
no("anime:Goku","Ultra Instinct","kids","The roster pick is adult Goku of Z and Super; Daima shrinks him for one adventure, but he is still a grown father of two in that story.","https://en.wikipedia.org/wiki/Goku");
no("anime:Goku","Ultra Instinct","mortal","He is a Saiyan alien with superhuman strength, flight and ki, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Goku");
yes("anime:Frieza","Golden Frieza","flight","Flies and hovers in every battle on Namek and Earth, and he crossed space under his own power (Dragon Ball Wiki: Frieza, Abilities).","https://dragonball.fandom.com/wiki/Frieza");
yes("anime:Frieza","Golden Frieza","psychic","Uses telekinesis to hurl Goku and lift and throw boulders on Namek, listed as one of his powers (Dragon Ball ch. 320-325; Dragon Ball Wiki: Frieza).","https://dragonball.fandom.com/wiki/Frieza");
no("anime:Frieza","Golden Frieza","women","Frieza is referred to as he throughout Dragon Ball, the son of King Cold.","https://en.wikipedia.org/wiki/Frieza");
no("anime:Frieza","Golden Frieza","red","The form turns his whole body gold with purple plates, a golden look rather than a red one.","https://dragonball.fandom.com/wiki/Golden_Frieza");
no("anime:Frieza","Golden Frieza","kids","He is the adult emperor of an interstellar empire in every depiction.","https://en.wikipedia.org/wiki/Frieza");
no("anime:Frieza","Golden Frieza","mortal","A space tyrant who survives planetary explosions in a vacuum, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Frieza");
yes("anime:Frieza","Black Frieza","flight","Flies and hovers in every battle on Namek and Earth, and he crossed space under his own power (Dragon Ball Wiki: Frieza, Abilities).","https://dragonball.fandom.com/wiki/Frieza");
yes("anime:Frieza","Black Frieza","psychic","Uses telekinesis to hurl Goku and lift and throw boulders on Namek, listed as one of his powers (Dragon Ball ch. 320-325; Dragon Ball Wiki: Frieza).","https://dragonball.fandom.com/wiki/Frieza");
no("anime:Frieza","Black Frieza","women","Frieza is referred to as he throughout Dragon Ball, the son of King Cold.","https://en.wikipedia.org/wiki/Frieza");
no("anime:Frieza","Black Frieza","red","The form turns his whole body black with purple plates, a black look rather than a red one.","https://comicbook.com/anime/news/dragon-ball-super-chapter-87-spoilers-black-frieza-explained");
no("anime:Frieza","Black Frieza","kids","He is the adult emperor of an interstellar empire in every depiction.","https://en.wikipedia.org/wiki/Frieza");
no("anime:Frieza","Black Frieza","mortal","A space tyrant who survives planetary explosions in a vacuum, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Frieza");
yes("anime:Piccolo","Orange Piccolo","flight","Flies by ki in every battle from the Saiyan saga on, and he taught Gohan to fly (Dragon Ball Wiki: Piccolo, Abilities).","https://dragonball.fandom.com/wiki/Piccolo");
yes("anime:Piccolo","Orange Piccolo","magic","Uses Magic Materialization to create clothes, weighted training gear and Gohan's first gi out of nothing (Dragon Ball ch. 205-207; Dragon Ball Wiki: Piccolo).","https://dragonball.fandom.com/wiki/Piccolo");
yes("anime:Piccolo","Orange Piccolo","psychic","Speaks telepathically to Gohan and others and read Kami's and Goku's plans by telepathy (Dragon Ball Wiki: Piccolo, Telepathy).","https://dragonball.fandom.com/wiki/Piccolo");
yes("anime:Piccolo","Orange Piccolo","healing","Namekian regeneration lets him regrow lost arms, as he did after Nappa's attack and against Frieza (Dragon Ball ch. 220, ch. 297).","https://dragonball.fandom.com/wiki/Piccolo");
yes("anime:Piccolo","Orange Piccolo","giants","His Giant Form makes him tower over the arena against Goku in the 23rd tournament (Dragon Ball ch. 186-188).","https://dragonball.fandom.com/wiki/Piccolo");
no("anime:Piccolo","Orange Piccolo","women","Namekians reproduce asexually, but Piccolo is consistently referred to as he and voiced by men.","https://en.wikipedia.org/wiki/Piccolo_(Dragon_Ball)");
no("anime:Piccolo","Orange Piccolo","red","The form turns his green skin orange under the same purple gi.","https://dragonball.fandom.com/wiki/Orange_Piccolo");
no("anime:Piccolo","Orange Piccolo","kids","The roster Piccolo is the adult Z Fighter and Gohan's mentor, grown within a few years of his birth.","https://en.wikipedia.org/wiki/Piccolo_(Dragon_Ball)");
no("anime:Piccolo","Orange Piccolo","mortal","A Namekian alien with ki, regeneration and giant form, nothing like an ordinary human.","https://en.wikipedia.org/wiki/Piccolo_(Dragon_Ball)");
yes("anime:Ichigo Kurosaki","Bankai (Tensa Zangetsu)","flight","Soul Reapers stand on spirit particles, and Ichigo runs and fights in mid-air over fake Karakura Town against Aizen (Bleach ch. 391-422; Bleach Wiki).","https://bleach.fandom.com/wiki/Ichigo_Kurosaki");
no("anime:Ichigo Kurosaki","Bankai (Tensa Zangetsu)","women","Ichigo is a teenage boy, the son of Isshin and brother of Karin and Yuzu.","https://en.wikipedia.org/wiki/Ichigo_Kurosaki");
no("anime:Ichigo Kurosaki","Bankai (Tensa Zangetsu)","red","Tensa Zangetsu dresses him in a long black coat with red trim on the inside, a black look overall.","https://bleach.fandom.com/wiki/Zangetsu_(Ichigo%27s_Zanpakut%C5%8D)");
yes("anime:Ichigo Kurosaki","Bankai (Tensa Zangetsu)","kids","The form belongs to the same 15-year-old high school student, Ichigo during the Soul Society and Arrancar arcs (Wikipedia: Ichigo Kurosaki).","https://bleach.fandom.com/wiki/Zangetsu_(Ichigo%27s_Zanpakut%C5%8D)");
no("anime:Ichigo Kurosaki","Bankai (Tensa Zangetsu)","mortal","A human with Soul Reaper, Hollow and Quincy powers, far from ordinary.","https://en.wikipedia.org/wiki/Ichigo_Kurosaki");
yes("anime:Ichigo Kurosaki","Vasto Lorde Ichigo","flight","Soul Reapers stand on spirit particles, and Ichigo runs and fights in mid-air over fake Karakura Town against Aizen (Bleach ch. 391-422; Bleach Wiki).","https://bleach.fandom.com/wiki/Ichigo_Kurosaki");
yes("anime:Ichigo Kurosaki","Vasto Lorde Ichigo","healing","Regenerated the hole Ulquiorra blew through his chest instantly as a full Hollow (Bleach ch. 350-351).","https://bleach.fandom.com/wiki/Ichigo_Kurosaki");
no("anime:Ichigo Kurosaki","Vasto Lorde Ichigo","women","Ichigo is a teenage boy, the son of Isshin and brother of Karin and Yuzu.","https://en.wikipedia.org/wiki/Ichigo_Kurosaki");
no("anime:Ichigo Kurosaki","Vasto Lorde Ichigo","red","A white Hollow body with red markings on the mask; white is the defining look.","https://bleach.fandom.com/wiki/Ichigo_Kurosaki");
yes("anime:Ichigo Kurosaki","Vasto Lorde Ichigo","kids","The form belongs to the same 15-year-old high school student, Ichigo during the Soul Society and Arrancar arcs (Wikipedia: Ichigo Kurosaki).","https://bleach.fandom.com/wiki/Ichigo_Kurosaki");
no("anime:Ichigo Kurosaki","Vasto Lorde Ichigo","mortal","A human with Soul Reaper, Hollow and Quincy powers, far from ordinary.","https://en.wikipedia.org/wiki/Ichigo_Kurosaki");
yes("anime:Ichigo Kurosaki","Mugetsu (Final Getsuga Tenshō)","flight","Soul Reapers stand on spirit particles, and Ichigo runs and fights in mid-air over fake Karakura Town against Aizen (Bleach ch. 391-422; Bleach Wiki).","https://bleach.fandom.com/wiki/Ichigo_Kurosaki");
no("anime:Ichigo Kurosaki","Mugetsu (Final Getsuga Tenshō)","women","Ichigo is a teenage boy, the son of Isshin and brother of Karin and Yuzu.","https://en.wikipedia.org/wiki/Ichigo_Kurosaki");
no("anime:Ichigo Kurosaki","Mugetsu (Final Getsuga Tenshō)","red","Long black hair, black robes and red chains around his arm; black dominates.","https://bleach.fandom.com/wiki/Mugetsu");
yes("anime:Ichigo Kurosaki","Mugetsu (Final Getsuga Tenshō)","kids","The form belongs to the same 15-year-old high school student, Ichigo during the Soul Society and Arrancar arcs (Wikipedia: Ichigo Kurosaki).","https://bleach.fandom.com/wiki/Mugetsu");
no("anime:Ichigo Kurosaki","Mugetsu (Final Getsuga Tenshō)","mortal","A human with Soul Reaper, Hollow and Quincy powers, far from ordinary.","https://en.wikipedia.org/wiki/Ichigo_Kurosaki");
yes("anime:Tobi (Obito Uchiha)","Ten-Tails Jinchūriki Obito","flight","Flies freely as the Ten-Tails jinchūriki over the battlefield (Naruto ch. 640-645).","https://naruto.fandom.com/wiki/Ten-Tails");
no("anime:Tobi (Obito Uchiha)","Ten-Tails Jinchūriki Obito","psychic","In this form he fights directly with tailed-beast power and controls no one's mind.","https://naruto.fandom.com/wiki/Ten-Tails");
no("anime:Tobi (Obito Uchiha)","Ten-Tails Jinchūriki Obito","fire","The form fights with Truth-Seeking Balls and Six Paths power, not fire techniques.","https://naruto.fandom.com/wiki/Ten-Tails");
no("anime:Tobi (Obito Uchiha)","Ten-Tails Jinchūriki Obito","stealth","As the jinchūriki he fights in plain sight of the whole allied army, without the mask or hiding.","https://naruto.fandom.com/wiki/Ten-Tails");
no("anime:Tobi (Obito Uchiha)","Ten-Tails Jinchūriki Obito","teleport","In this form he fights with Truth-Seeking Balls and flight on the open battlefield rather than warping through Kamui.","https://naruto.fandom.com/wiki/Ten-Tails");
no("anime:Tobi (Obito Uchiha)","Ten-Tails Jinchūriki Obito","women","Obito Uchiha is a man, Kakashi Hatake's former teammate on Team Minato and later the masked Tobi.","https://en.wikipedia.org/wiki/Obito_Uchiha");
no("anime:Tobi (Obito Uchiha)","Ten-Tails Jinchūriki Obito","red","A white body with black markings and red Sharingan eye; white leads the look.","https://naruto.fandom.com/wiki/Ten-Tails");
no("anime:Tobi (Obito Uchiha)","Ten-Tails Jinchūriki Obito","kids","The roster Tobi is the adult masked man of Akatsuki, not child Obito of Kakashi Gaiden.","https://en.wikipedia.org/wiki/Obito_Uchiha");
no("anime:Tobi (Obito Uchiha)","Ten-Tails Jinchūriki Obito","mortal","A Sharingan ninja with Kamui and Hashirama's cells, not an ordinary human.","https://en.wikipedia.org/wiki/Obito_Uchiha");
// Anime batch 2A forms (2026-12-17). Each line restates the matching entry in data/campaign-dispositions/anime-dragon-ball-2a.cjs.
yes("anime:Vegeta","Super Saiyan","flight","Flies by ki in every battle from the Saiyan saga on, crossing Namek and the Tournament of Power arena in the air (Dragon Ball Wiki: Vegeta).","https://dragonball.fandom.com/wiki/Vegeta");
yes("anime:Vegeta","Super Saiyan","stealth","Suppressed his ki to hide from Frieza's soldiers on Namek and hid the Dragon Balls he stole, one in a lake (Dragon Ball Wiki: Vegeta, Namek saga).","https://dragonball.fandom.com/wiki/Vegeta");
no("anime:Vegeta","Super Saiyan","women","Vegeta is a man in every depiction: the Prince of all Saiyans, Bulma's husband and Goku's rival.","https://en.wikipedia.org/wiki/Vegeta");
no("anime:Vegeta","Super Saiyan","red","Blue bodysuit with white gloves and boots and black flame-shaped hair; blue leads his look.","https://en.wikipedia.org/wiki/Vegeta");
no("anime:Vegeta","Super Saiyan","kids","The form belongs to the adult Vegeta of Z and Super; Daima shrinks him for one trip, but he is still Bulma's grown husband in that story.","https://dragonball.fandom.com/wiki/Super_Saiyan");
no("anime:Vegeta","Super Saiyan","mortal","A Saiyan alien with flight, ki and superhuman strength, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Vegeta");
yes("anime:Vegeta","Super Saiyan Blue (Evolved)","flight","Flies by ki in every battle from the Saiyan saga on, crossing Namek and the Tournament of Power arena in the air (Dragon Ball Wiki: Vegeta).","https://dragonball.fandom.com/wiki/Vegeta");
yes("anime:Vegeta","Super Saiyan Blue (Evolved)","stealth","Suppressed his ki to hide from Frieza's soldiers on Namek and hid the Dragon Balls he stole, one in a lake (Dragon Ball Wiki: Vegeta, Namek saga).","https://dragonball.fandom.com/wiki/Vegeta");
no("anime:Vegeta","Super Saiyan Blue (Evolved)","women","Vegeta is a man in every depiction: the Prince of all Saiyans, Bulma's husband and Goku's rival.","https://en.wikipedia.org/wiki/Vegeta");
no("anime:Vegeta","Super Saiyan Blue (Evolved)","red","Blue bodysuit with white gloves and boots and black flame-shaped hair; blue leads his look.","https://en.wikipedia.org/wiki/Vegeta");
no("anime:Vegeta","Super Saiyan Blue (Evolved)","kids","The form belongs to the adult Vegeta of Z and Super; Daima shrinks him for one trip, but he is still Bulma's grown husband in that story.","https://dragonball.fandom.com/wiki/Super_Saiyan_Blue");
no("anime:Vegeta","Super Saiyan Blue (Evolved)","mortal","A Saiyan alien with flight, ki and superhuman strength, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Vegeta");
yes("anime:Vegeta","Ultra Ego","flight","Flies by ki in every battle from the Saiyan saga on, crossing Namek and the Tournament of Power arena in the air (Dragon Ball Wiki: Vegeta).","https://dragonball.fandom.com/wiki/Vegeta");
no("anime:Vegeta","Ultra Ego","stealth","Ultra Ego is a berserker's god state that wants to be hit; he fights it in the open and never hides his power in this form.","https://dragonball.fandom.com/wiki/God_of_Destruction_Power");
no("anime:Vegeta","Ultra Ego","women","Vegeta is a man in every depiction: the Prince of all Saiyans, Bulma's husband and Goku's rival.","https://en.wikipedia.org/wiki/Vegeta");
no("anime:Vegeta","Ultra Ego","red","Purple hair and a purple destroyer aura over the blue bodysuit; purple leads the look.","https://dragonball.fandom.com/wiki/God_of_Destruction_Power");
no("anime:Vegeta","Ultra Ego","kids","The form belongs to the adult Vegeta of Z and Super; Daima shrinks him for one trip, but he is still Bulma's grown husband in that story.","https://dragonball.fandom.com/wiki/God_of_Destruction_Power");
no("anime:Vegeta","Ultra Ego","mortal","A Saiyan alien with flight, ki and superhuman strength, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Vegeta");
yes("anime:Vegeta","Super Saiyan 3","flight","Flies by ki in every battle from the Saiyan saga on, crossing Namek and the Tournament of Power arena in the air (Dragon Ball Wiki: Vegeta).","https://dragonball.fandom.com/wiki/Vegeta");
no("anime:Vegeta","Super Saiyan 3","stealth","In Daima he fights the Tamagami guardians head-on to earn the Dragon Balls, with no hiding in this form.","https://sportskeeda.com/anime/dragon-ball-daima-episode-12-vegeta-turns-super-saiyan-3-majin-duu-defeats-tamagami-one");
no("anime:Vegeta","Super Saiyan 3","women","Vegeta is a man in every depiction: the Prince of all Saiyans, Bulma's husband and Goku's rival.","https://en.wikipedia.org/wiki/Vegeta");
no("anime:Vegeta","Super Saiyan 3","red","Blue bodysuit with white gloves and boots and black flame-shaped hair; blue leads his look.","https://en.wikipedia.org/wiki/Vegeta");
no("anime:Vegeta","Super Saiyan 3","kids","The form belongs to the adult Vegeta of Z and Super; Daima shrinks him for one trip, but he is still Bulma's grown husband in that story.","https://sportskeeda.com/anime/dragon-ball-daima-episode-12-vegeta-turns-super-saiyan-3-majin-duu-defeats-tamagami-one");
no("anime:Vegeta","Super Saiyan 3","mortal","A Saiyan alien with flight, ki and superhuman strength, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Vegeta");
yes("anime:Gohan","Super Saiyan 2","flight","Flies by ki from the Namek saga on, and later teaches Videl to fly (Dragon Ball Wiki: Gohan, abilities).","https://dragonball.fandom.com/wiki/Gohan");
no("anime:Gohan","Super Saiyan 2","women","Gohan is a man in every depiction: Goku's elder son, a scholar and Piccolo's student.","https://en.wikipedia.org/wiki/Gohan");
no("anime:Gohan","Super Saiyan 2","red","Golden hair over a purple Piccolo-style gi; gold leads the look.","https://dragonball.fandom.com/wiki/Super_Saiyan_2");
yes("anime:Gohan","Super Saiyan 2","kids","Gohan reached Super Saiyan 2 at eleven years old at the Cell Games, and the form belongs to that boy (Dragon Ball Wiki: Super Saiyan 2).","https://dragonball.fandom.com/wiki/Super_Saiyan_2");
no("anime:Gohan","Super Saiyan 2","mortal","A half-Saiyan with flight, ki and superhuman strength, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Gohan");
yes("anime:Gohan","Ultimate Gohan","flight","Flies by ki from the Namek saga on, and later teaches Videl to fly (Dragon Ball Wiki: Gohan, abilities).","https://dragonball.fandom.com/wiki/Gohan");
no("anime:Gohan","Ultimate Gohan","women","Gohan is a man in every depiction: Goku's elder son, a scholar and Piccolo's student.","https://en.wikipedia.org/wiki/Gohan");
no("anime:Gohan","Ultimate Gohan","red","In Super he wears Piccolo's purple gi with a red sash and white cloak; purple leads his look.","https://en.wikipedia.org/wiki/Gohan");
no("anime:Gohan","Ultimate Gohan","kids","The roster Gohan is the adult scholar of Dragon Ball Super, Videl's husband and Pan's father.","https://en.wikipedia.org/wiki/Gohan");
no("anime:Gohan","Ultimate Gohan","mortal","A half-Saiyan with flight, ki and superhuman strength, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Gohan");
yes("anime:Gohan","Beast Gohan","flight","Flies by ki from the Namek saga on, and later teaches Videl to fly (Dragon Ball Wiki: Gohan, abilities).","https://dragonball.fandom.com/wiki/Gohan");
no("anime:Gohan","Beast Gohan","women","Gohan is a man in every depiction: Goku's elder son, a scholar and Piccolo's student.","https://en.wikipedia.org/wiki/Gohan");
no("anime:Gohan","Beast Gohan","red","Silver-white hair over a purple gi; his red eyes are a detail on a white-and-purple look.","https://dragonball.fandom.com/wiki/Gohan");
no("anime:Gohan","Beast Gohan","kids","The roster Gohan is the adult scholar of Dragon Ball Super, Videl's husband and Pan's father.","https://en.wikipedia.org/wiki/Gohan");
no("anime:Gohan","Beast Gohan","mortal","A half-Saiyan with flight, ki and superhuman strength, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Gohan");
yes("anime:Cell","Super Perfect Cell","flight","Flies by ki at the Cell Games and in every fight of the Cell saga (Dragon Ball Wiki: Cell).","https://dragonball.fandom.com/wiki/Cell");
yes("anime:Cell","Super Perfect Cell","teleport","Came back from King Kai's planet to the Cell Games with Instant Transmission after regenerating (Dragon Ball Wiki: Cell).","https://dragonball.fandom.com/wiki/Cell");
yes("anime:Cell","Super Perfect Cell","healing","Regenerates lost limbs and half his body thanks to Piccolo's Namekian cells (Dragon Ball Wiki: Cell, abilities).","https://dragonball.fandom.com/wiki/Cell");
no("anime:Cell","Super Perfect Cell","women","Cell is a man in every depiction: Dr. Gero's ultimate bio-android.","https://en.wikipedia.org/wiki/Cell_(Dragon_Ball)");
no("anime:Cell","Super Perfect Cell","red","Green armoured body with black spots and a pale face; green leads his look.","https://en.wikipedia.org/wiki/Cell_(Dragon_Ball)");
no("anime:Cell","Super Perfect Cell","kids","A fully grown bio-android whose perfect form looks like an adult man.","https://en.wikipedia.org/wiki/Cell_(Dragon_Ball)");
no("anime:Cell","Super Perfect Cell","mortal","A bio-android with every great fighter's power and regeneration, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Cell_(Dragon_Ball)");
yes("anime:Majin Buu","Super Buu","flight","Flies across the world destroying cities in the Buu saga and in every later appearance (Dragon Ball Wiki: Majin Buu).","https://dragonball.fandom.com/wiki/Majin_Buu");
yes("anime:Majin Buu","Super Buu","magic","A magical being created by the wizard Bibidi, whose Candy Beam transforms people into sweets (Dragon Ball Wiki: Majin Buu).","https://dragonball.fandom.com/wiki/Majin_Buu");
yes("anime:Majin Buu","Super Buu","healing","Regenerates from almost any damage and healed Mr. Satan and Bee after they were shot (Buu saga; Wikipedia: Majin Buu).","https://en.wikipedia.org/wiki/Majin_Buu");
no("anime:Majin Buu","Super Buu","women","Majin Buu is referred to as he and voiced by men in Japanese and English.","https://en.wikipedia.org/wiki/Majin_Buu");
no("anime:Majin Buu","Super Buu","red","Pink skin with a purple vest, white trousers and gold trim; pink leads his look.","https://en.wikipedia.org/wiki/Majin_Buu");
no("anime:Majin Buu","Super Buu","kids","He behaves like a child but is a millions-of-years-old magical being, not a child.","https://en.wikipedia.org/wiki/Majin_Buu");
no("anime:Majin Buu","Super Buu","mortal","A regenerating magical being with ki, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Majin_Buu");
yes("anime:Majin Buu","Kid Buu","flight","Flies across the world destroying cities in the Buu saga and in every later appearance (Dragon Ball Wiki: Majin Buu).","https://dragonball.fandom.com/wiki/Majin_Buu");
yes("anime:Majin Buu","Kid Buu","magic","A magical being created by the wizard Bibidi, whose Candy Beam transforms people into sweets (Dragon Ball Wiki: Majin Buu).","https://dragonball.fandom.com/wiki/Majin_Buu");
yes("anime:Majin Buu","Kid Buu","teleport","Teleported himself to the Sacred World of the Kai in pursuit of Goku and Vegeta (Dragon Ball Wiki: Kid Buu).","https://dragonball.fandom.com/wiki/Kid_Buu");
yes("anime:Majin Buu","Kid Buu","healing","Regenerates his whole body from small pieces, and only the Spirit Bomb finished him (Dragon Ball Wiki: Kid Buu).","https://dragonball.fandom.com/wiki/Kid_Buu");
no("anime:Majin Buu","Kid Buu","women","Majin Buu is referred to as he and voiced by men in Japanese and English.","https://en.wikipedia.org/wiki/Majin_Buu");
no("anime:Majin Buu","Kid Buu","red","Pink skin with a purple vest, white trousers and gold trim; pink leads his look.","https://en.wikipedia.org/wiki/Majin_Buu");
no("anime:Majin Buu","Kid Buu","kids","Kid Buu is the primordial Buu, a millions-of-years-old magical being, small but not a child.","https://dragonball.fandom.com/wiki/Kid_Buu");
no("anime:Majin Buu","Kid Buu","mortal","A regenerating magical being with ki, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Majin_Buu");
yes("anime:Broly","Legendary Super Saiyan (Full Power)","flight","Flies in his battle with Vegeta, Goku and Gogeta across the Arctic (Dragon Ball Super: Broly, 2018).","https://en.wikipedia.org/wiki/Dragon_Ball_Super:_Broly");
no("anime:Broly","Legendary Super Saiyan (Full Power)","women","Broly is a man in every depiction: a gentle Saiyan raised in exile on Vampa.","https://en.wikipedia.org/wiki/Dragon_Ball_Super:_Broly");
no("anime:Broly","Legendary Super Saiyan (Full Power)","red","Green-gold hair and a green aura on a hulking body; green leads the look.","https://dragonball.fandom.com/wiki/Broly_(Dragon_Ball_Super)");
no("anime:Broly","Legendary Super Saiyan (Full Power)","kids","The roster Broly is the grown man of the 2018 film, not the baby exiled from Planet Vegeta.","https://en.wikipedia.org/wiki/Dragon_Ball_Super:_Broly");
no("anime:Broly","Legendary Super Saiyan (Full Power)","mortal","A Saiyan with near-limitless ki and superhuman strength, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Dragon_Ball_Super:_Broly");
yes("anime:Jiren","Full Power","flight","Flies and hovers over the Tournament of Power arena while fighting Goku (Dragon Ball Wiki: Jiren).","https://dragonball.fandom.com/wiki/Jiren");
no("anime:Jiren","Full Power","women","Jiren is a man in every depiction: Universe 11's strongest Pride Trooper.","https://dragonball.fandom.com/wiki/Jiren");
yes("anime:Jiren","Full Power","red","Wears the red and black Pride Trooper uniform that defines his look throughout the Tournament of Power (Dragon Ball Wiki: Jiren).","https://dragonball.fandom.com/wiki/Jiren");
no("anime:Jiren","Full Power","kids","A grown warrior and Pride Trooper who has trained for many years.","https://dragonball.fandom.com/wiki/Jiren");
no("anime:Jiren","Full Power","mortal","A ki-wielding alien stronger than his universe's God of Destruction, far beyond an ordinary human.","https://dragonball.fandom.com/wiki/Jiren");
yes("anime:Future Trunks","Super Saiyan Rage","flight","Flies by ki in the Android saga and against Goku Black and Zamasu (Dragon Ball Wiki: Future Trunks).","https://dragonball.fandom.com/wiki/Future_Trunks");
yes("anime:Future Trunks","Super Saiyan Rage","tech","Pilots Bulma's Time Machine between his ruined future and the present (Android saga; Wikipedia: Trunks).","https://en.wikipedia.org/wiki/Trunks_(Dragon_Ball)");
no("anime:Future Trunks","Super Saiyan Rage","women","Trunks is a man in every depiction: Vegeta and Bulma's son from a ruined future, a resistance fighter.","https://en.wikipedia.org/wiki/Trunks_(Dragon_Ball)");
no("anime:Future Trunks","Super Saiyan Rage","red","Lavender hair, a blue Capsule Corp jacket and dark clothes; lavender and blue lead his look.","https://en.wikipedia.org/wiki/Trunks_(Dragon_Ball)");
no("anime:Future Trunks","Super Saiyan Rage","kids","The roster Future Trunks is the grown resistance leader of the Cell saga and Super, not his present-day child self.","https://en.wikipedia.org/wiki/Trunks_(Dragon_Ball)");
no("anime:Future Trunks","Super Saiyan Rage","mortal","A half-Saiyan with flight, ki and superhuman strength, far beyond an ordinary human.","https://en.wikipedia.org/wiki/Trunks_(Dragon_Ball)");
yes("anime:Goku Black","Super Saiyan Rosé","flight","Flies in every fight with Trunks, Goku and Vegeta (Dragon Ball Wiki: Goku Black).","https://dragonball.fandom.com/wiki/Goku_Black");
no("anime:Goku Black","Super Saiyan Rosé","women","Goku Black is a man in every depiction: the Supreme Kai apprentice Zamasu living in Goku's stolen body.","https://dragonball.fandom.com/wiki/Goku_Black");
no("anime:Goku Black","Super Saiyan Rosé","red","A black gi with a gray undershirt and a green Potara earring; black and gray lead his look.","https://dragonball.fandom.com/wiki/Goku_Black");
no("anime:Goku Black","Super Saiyan Rosé","kids","A grown Kai apprentice, Zamasu, living inside the adult Goku's stolen body.","https://dragonball.fandom.com/wiki/Goku_Black");
no("anime:Goku Black","Super Saiyan Rosé","mortal","A Kai with a Saiyan body, ki and flight, far beyond an ordinary human.","https://dragonball.fandom.com/wiki/Goku_Black");
no("anime:Master Roshi","MAX Power","women","Roshi is a man in every depiction: the Turtle Hermit, Goku and Krillin's first martial arts teacher.","https://en.wikipedia.org/wiki/Master_Roshi");
no("anime:Master Roshi","MAX Power","red","A Hawaiian shirt in orange and other colours, a turtle shell and sunglasses; red is not his look.","https://en.wikipedia.org/wiki/Master_Roshi");
no("anime:Master Roshi","MAX Power","kids","A centuries-old martial arts master with a long white beard.","https://en.wikipedia.org/wiki/Master_Roshi");
no("anime:Master Roshi","MAX Power","mortal","A human, but one whose Kamehameha destroyed the moon, far beyond an ordinary person.","https://en.wikipedia.org/wiki/Master_Roshi");

// Ghost Rider (Johnny Blaze) (2026-12-12). Each line restates the matching entry in data/campaign-dispositions/mcu-ghost-rider.cjs.
yes('mcu:Ghost Rider (Johnny Blaze)','King of Hell','magic','The Damnation Stare judges demons and sends them back to Hell, and he exorcises a Spirit of Vengeance from Danny Ketch (Ghost Rider vol. 9 #2).','https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-616)');
yes('mcu:Ghost Rider (Johnny Blaze)','King of Hell','psychic','As King he senses sin across a city and judges souls with the Damnation Stare, sharpening the base Penance Stare.','https://marvel.fandom.com/wiki/Ghost_Rider_Vol_9_1');
yes('mcu:Ghost Rider (Johnny Blaze)','King of Hell','teleport','He drops through a portal from Hell to Earth to hunt escaped demons in Ghost Rider (2019) #1.','https://marvel.fandom.com/wiki/Ghost_Rider_Vol_9_1');
no('mcu:Ghost Rider (Johnny Blaze)','King of Hell','mortal','The supernatural ruler of a Hell dimension bonded to a Spirit of Vengeance, not an ordinary human.','https://www.marvel.com/articles/comics/how-johnny-blaze-became-the-king-of-hell');
yes('mcu:Ghost Rider (Johnny Blaze)','King of Hell','red','Owner ruling 2026-12-12: Johnny Blaze is red; the King of Hell keeps the same blazing hellfire skull, now with crown-like horns.','https://marvel.fandom.com/wiki/Ghost_Rider_Vol_9_1');
// Ghost Rider forms of existing characters (2026-12-12): research/option-c/batches/claude-mcu-20261212-ghost-rider-forms.json; full 16-tag records in data/campaign-dispositions/mcu-ghost-rider-forms.cjs.
yes("mcu:The Punisher","Cosmic Ghost Rider","flight","As Galactus's herald he crossed the cosmos for ages on his Hell Cycle, and he rides it between worlds in Thanos vol. 2 #13 and #16: interstellar piloting of a mount.","https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)");
yes("mcu:The Punisher","Cosmic Ghost Rider","magic","He fights with chains forged from the bones of Cyttorak, the Penance and hellfire of a Spirit of Vengeance, and was brought back from death in Imperial Guardians #1.","https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)");
yes("mcu:The Punisher","Cosmic Ghost Rider","psychic","The Power Cosmic gives him telekinesis strong enough to dismantle an entire spaceship (Revenge of the Cosmic Ghost Rider #1), and his Penance reaches into a sinner's soul.","https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)");
yes("mcu:The Punisher","Cosmic Ghost Rider","fire","Hellfire is his main weapon: omnidirectional hellfire blasts, a burning Hell Cycle and a Penance that incinerates sinners whether or not they feel remorse (Thanos vol. 2 #16).","https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)");
yes("mcu:The Punisher","Cosmic Ghost Rider","tech","He took control of Avengers Mountain and its Iron Man armors (Avengers vol. 8 #23) and built a working gun from pieces of Tony Stark's armor (Avengers vol. 8 #24).","https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)");
yes("mcu:The Punisher","Cosmic Ghost Rider","healing","He rebuilt his whole body from his skull in Revenge of the Cosmic Ghost Rider #1 and returned from death in Imperial Guardians #1.","https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)");
yes("mcu:The Punisher","Cosmic Ghost Rider","red","Owner ruling on Johnny Blaze (GMAN, 2026-12-12), extended to every Ghost Rider form: Cosmic Ghost Rider keeps the blazing hellfire skull the ruling counted as red.","https://en.wikipedia.org/wiki/Cosmic_Ghost_Rider");
no("mcu:The Punisher","Cosmic Ghost Rider","mortal","A Spirit of Vengeance host with the Power Cosmic who has rebuilt himself from his skull and returned from death is the opposite of an ordinary human.","https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)");
yes("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","fire","With the Spirit of Vengeance inside him he becomes a flaming-skulled Rider and burns Aida to ashes with hellfire (Agents of S.H.I.E.L.D. 4x22).","https://marvelcinematicuniverse.fandom.com/wiki/Spirit_of_Vengeance");
yes("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","teleport","In World's End he transforms, teleports to Aida and burns her; the MCU Wiki also lists dimensional travel among the Spirit's powers.","https://www.denofgeek.com/tv/agents-of-shield-season-4-episode-22-review-worlds-end/");
yes("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","red","Owner ruling on Johnny Blaze (GMAN, 2026-12-12), extended to every Ghost Rider form: as the Rider Coulson has the same blazing hellfire skull the ruling counted as red.","https://marvelcinematicuniverse.fandom.com/wiki/Spirit_of_Vengeance");
no("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","mortal","While the Spirit holds him he has its invulnerable body and hellfire, so the form is not an ordinary human even though base Coulson is.","https://marvelcinematicuniverse.fandom.com/wiki/Spirit_of_Vengeance");
yes("mcu:Doctor Strange","Damnation Ghost Rider","fire","Mephisto bonded Doctor Strange to a Spirit of Vengeance and made him a Ghost Rider (Damnation, 2018); hellfire projection is the defining power of a Rider.","https://marvel.fandom.com/wiki/Damnation");
yes("mcu:Doctor Strange","Damnation Ghost Rider","healing","As a Spirit of Vengeance host Doctor Strange gains the Riders' regenerative healing factor, the race power that regrows damaged or lost limbs with mystic energy.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
yes("mcu:Doctor Strange","Damnation Ghost Rider","red","Owner ruling on Johnny Blaze (GMAN, 2026-12-12), extended to every Ghost Rider form: Doctor Strange wears the same blazing hellfire skull the ruling counted as red.","https://marvel.fandom.com/wiki/Damnation");
yes("mcu:Captain Marvel","Damnation Ghost Rider","fire","Mephisto bonded Captain Marvel to a Spirit of Vengeance and made her a Ghost Rider (Damnation, 2018); hellfire projection is the defining power of a Rider.","https://marvel.fandom.com/wiki/Damnation");
yes("mcu:Captain Marvel","Damnation Ghost Rider","healing","As a Spirit of Vengeance host Captain Marvel gains the Riders' regenerative healing factor, the race power that regrows damaged or lost limbs with mystic energy.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
yes("mcu:Captain Marvel","Damnation Ghost Rider","red","Owner ruling on Johnny Blaze (GMAN, 2026-12-12), extended to every Ghost Rider form: Captain Marvel wears the same blazing hellfire skull the ruling counted as red.","https://marvel.fandom.com/wiki/Damnation");
yes("mcu:Black Panther","Damnation Ghost Rider","fire","Mephisto bonded Black Panther to a Spirit of Vengeance and made him a Ghost Rider (Damnation, 2018); hellfire projection is the defining power of a Rider.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Black Panther","Damnation Ghost Rider","stealth","As a Ghost Rider Black Panther is a blazing skull leading Mephisto's open assault on the Midnight Sons in the streets of Las Vegas, the opposite of a covert operative.","https://marvel.fandom.com/wiki/Damnation");
yes("mcu:Black Panther","Damnation Ghost Rider","healing","As a Spirit of Vengeance host Black Panther gains the Riders' regenerative healing factor, the race power that regrows damaged or lost limbs with mystic energy.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
yes("mcu:Black Panther","Damnation Ghost Rider","red","Owner ruling on Johnny Blaze (GMAN, 2026-12-12), extended to every Ghost Rider form: Black Panther wears the same blazing hellfire skull the ruling counted as red.","https://marvel.fandom.com/wiki/Damnation");
yes("mcu:Hawkeye","Damnation Ghost Rider","fire","Mephisto bonded Hawkeye to a Spirit of Vengeance and made him a Ghost Rider (Damnation, 2018); hellfire projection is the defining power of a Rider.","https://marvel.fandom.com/wiki/Damnation");
yes("mcu:Hawkeye","Damnation Ghost Rider","healing","As a Spirit of Vengeance host Hawkeye gains the Riders' regenerative healing factor, the race power that regrows damaged or lost limbs with mystic energy.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
yes("mcu:Hawkeye","Damnation Ghost Rider","red","Owner ruling on Johnny Blaze (GMAN, 2026-12-12), extended to every Ghost Rider form: Hawkeye wears the same blazing hellfire skull the ruling counted as red.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Hawkeye","Damnation Ghost Rider","mortal","Bonded to a Spirit of Vengeance Hawkeye has the Rider's superhuman strength, durability and hellfire, so the form is not an ordinary human.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
yes("mcu:Falcon","Damnation Ghost Rider","fire","Mephisto bonded Falcon to a Spirit of Vengeance and made him a Ghost Rider (Damnation, 2018); hellfire projection is the defining power of a Rider.","https://marvel.fandom.com/wiki/Damnation");
yes("mcu:Falcon","Damnation Ghost Rider","healing","As a Spirit of Vengeance host Falcon gains the Riders' regenerative healing factor, the race power that regrows damaged or lost limbs with mystic energy.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
yes("mcu:Falcon","Damnation Ghost Rider","red","Owner ruling on Johnny Blaze (GMAN, 2026-12-12), extended to every Ghost Rider form: Falcon wears the same blazing hellfire skull the ruling counted as red.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Falcon","Damnation Ghost Rider","mortal","Bonded to a Spirit of Vengeance Falcon has the Rider's superhuman strength, durability and hellfire, so the form is not an ordinary human.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
no("mcu:Ghost Rider (Johnny Blaze)","Zombie Ghost Rider","flight","He rides the Hell Cycle with the ground-bound zombie hordes, from Doomstadt to New York; the record gives him no flight.","https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-2149)");
no("mcu:Ghost Rider (Johnny Blaze)","Zombie Ghost Rider","magic","He is a hunger-driven zombie whose listed powers are hellfire and a flaming body; he casts nothing, and he cannot break Castle Doom's magical defenses.","https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-2149)");
no("mcu:Ghost Rider (Johnny Blaze)","Zombie Ghost Rider","psychic","His listed powers are the transformation, hellfire and a flaming body; as a zombie he attacks in hordes and shows no Penance Stare or mental power.","https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-2149)");
no("mcu:Ghost Rider (Johnny Blaze)","Zombie Ghost Rider","teleport","He travels on the Hell Cycle with the horde, from Latveria back to New York; he never teleports.","https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-2149)");
no("mcu:Ghost Rider (Johnny Blaze)","Zombie Ghost Rider","giants","He stays human-sized throughout his appearances; the zombie plague adds hunger and decay, not growth.","https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-2149)");
no("mcu:The Punisher","Cosmic Ghost Rider","aquatic","His fights are in space, on dead worlds and against the Shi'ar, Hela and the Fallen One; his powers are hellfire, the Power Cosmic and chains, with no water or underwater power.","https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)");
no("mcu:The Punisher","Cosmic Ghost Rider","ice","His attacks are hellfire, cosmic energy, the Cyttorak chains and guns; none freezes or chills, and hellfire is the opposite of a cold power.","https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)");
no("mcu:The Punisher","Cosmic Ghost Rider","electric","The Power Cosmic gives him energy blasts, telekinesis and space travel, and his Rider powers are hellfire; no lightning or electrical attack is credited to him.","https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)");
no("mcu:The Punisher","Cosmic Ghost Rider","stealth","He announces himself everywhere with a burning skull and a roaring Hell Cycle and fights head-on, from Thanos's court to the Shi'ar prison break; no covert feat is recorded.","https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)");
no("mcu:The Punisher","Cosmic Ghost Rider","teleport","He travels by Hell Cycle; his trip to the past came from Odin's variant and a Time Stone shard he no longer holds, so he has no teleport of his own.","https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)");
no("mcu:The Punisher","Cosmic Ghost Rider","giants","He fights at human scale on his Hell Cycle; his cosmic battles with the Fallen One and the Cosmic King are won or lost with hellfire and Power Cosmic, not by growing.","https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)");
no("mcu:The Punisher","Cosmic Ghost Rider","women","Cosmic Ghost Rider is Frank Castle, a man, referred to as he in every story since Thanos vol. 2 #13.","https://en.wikipedia.org/wiki/Cosmic_Ghost_Rider");
no("mcu:The Punisher","Cosmic Ghost Rider","kids","He is the adult Frank Castle, a Marine veteran who died fighting Thanos's forces before his deal with Mephisto.","https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)");
no("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","flight","His one fight as the Rider is a ground-level attack on Aida that lasts seconds; he never flies, and the episode gives him no vehicle.","https://www.denofgeek.com/tv/agents-of-shield-season-4-episode-22-review-worlds-end/");
no("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","magic","He casts no spell and wields no magic item: he is a borrowed host for one fight, and the hellfire is counted under fire.","https://marvelcinematicuniverse.fandom.com/wiki/Spirit_of_Vengeance");
no("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","psychic","The single fight is an incineration; no Penance Stare, mind reading or telekinesis is shown while Coulson holds the Spirit.","https://www.denofgeek.com/tv/agents-of-shield-season-4-episode-22-review-worlds-end/");
no("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","aquatic","The form exists for one fight against Aida on land; the Spirit gives hellfire and invulnerability, with no swimming or underwater power.","https://marvelcinematicuniverse.fandom.com/wiki/Spirit_of_Vengeance");
no("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","ice","His only attack in the form is hellfire, the opposite of cold; nothing in the episode freezes or chills.","https://marvelcinematicuniverse.fandom.com/wiki/Spirit_of_Vengeance");
no("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","electric","He burns Aida with hellfire; no lightning or electrical attack is part of the Spirit's power in the episode.","https://marvelcinematicuniverse.fandom.com/wiki/Spirit_of_Vengeance");
no("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","tech","The form adds a supernatural Spirit, not machinery; his prosthetic hand and its shield are base Coulson equipment judged on the base record, not something the Rider adds.","https://marvelcinematicuniverse.fandom.com/wiki/Phil_Coulson%27s_Prosthetic_Hand");
no("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","stealth","He transforms in front of Aida and destroys her in seconds in a head-on attack, with no infiltration or concealment.","https://www.denofgeek.com/tv/agents-of-shield-season-4-episode-22-review-worlds-end/");
no("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","healing","Hosting the Spirit burned out the GH.325 that had kept him alive since his resurrection, leaving him dying (season 5, episode 12): the possession costs him his healing.","https://marvelcinematicuniverse.fandom.com/wiki/Spirit_of_Vengeance");
no("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","giants","He stays human-sized throughout the fight; the Spirit adds hellfire and invulnerability, not growth.","https://www.denofgeek.com/tv/agents-of-shield-season-4-episode-22-review-worlds-end/");
no("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","women","Phil Coulson is a man, referred to as he throughout Agents of S.H.I.E.L.D.","https://marvelcinematicuniverse.fandom.com/wiki/Spirit_of_Vengeance");
no("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","kids","Coulson is a veteran adult S.H.I.E.L.D. director when he makes the deal with the Spirit in season 4.","https://marvelcinematicuniverse.fandom.com/wiki/Spirit_of_Vengeance");
no("mcu:Doctor Strange","Damnation Ghost Rider","aquatic","The War of Damnation is fought on the Las Vegas strip and in Hotel Inferno; the Spirit adds hellfire and a burning skull to Doctor Strange, with no swimming or underwater power.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Doctor Strange","Damnation Ghost Rider","ice","The Spirit's power is hellfire, the opposite of cold; nothing in the Damnation fight gives Doctor Strange a freezing or chilling attack.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
no("mcu:Doctor Strange","Damnation Ghost Rider","electric","Hellfire, strength and the Penance are what the Spirit adds; the lightning-calling Rider is Alejandra Jones, so it is not credited to Doctor Strange.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
no("mcu:Doctor Strange","Damnation Ghost Rider","tech","His tools are the Cloak, the Eye and spells; the Spirit adds hellfire, and nothing in Damnation is a machine or gadget.","https://marvel.fandom.com/wiki/Doctor_Strange:_Damnation_Vol_1_2");
no("mcu:Doctor Strange","Damnation Ghost Rider","stealth","As a Ghost Rider Doctor Strange is a blazing skull leading Mephisto's open assault on the Midnight Sons in the streets of Las Vegas, the opposite of a covert operative.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Doctor Strange","Damnation Ghost Rider","giants","The Damnation Riders fight at human scale against the Midnight Sons and Mephisto; Doctor Strange never grows, and the possession lasts a single event.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Doctor Strange","Damnation Ghost Rider","women","Stephen Strange is a man, referred to as he throughout Damnation.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Doctor Strange","Damnation Ghost Rider","kids","Doctor Strange is an adult Avenger when Mephisto's hotel engulfs the heroes in Las Vegas, and stays an adult through the possession.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Doctor Strange","Damnation Ghost Rider","mortal","Bonded to a Spirit of Vengeance Doctor Strange has the Rider's superhuman strength, durability and hellfire, so the form is not an ordinary human.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
no("mcu:Captain Marvel","Damnation Ghost Rider","magic","Her power is Kree-hybrid energy; the Spirit is a possession by Mephisto, not a spell she casts, and its hellfire is counted under fire.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Captain Marvel","Damnation Ghost Rider","psychic","Her powers are energy absorption, blasts and flight; the Damnation fight gives her no telepathy or telekinesis.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Captain Marvel","Damnation Ghost Rider","aquatic","The War of Damnation is fought on the Las Vegas strip and in Hotel Inferno; the Spirit adds hellfire and a burning skull to Captain Marvel, with no swimming or underwater power.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Captain Marvel","Damnation Ghost Rider","ice","The Spirit's power is hellfire, the opposite of cold; nothing in the Damnation fight gives Captain Marvel a freezing or chilling attack.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
no("mcu:Captain Marvel","Damnation Ghost Rider","electric","Hellfire, strength and the Penance are what the Spirit adds; the lightning-calling Rider is Alejandra Jones, so it is not credited to Captain Marvel.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
no("mcu:Captain Marvel","Damnation Ghost Rider","tech","Her powers are her own Kree-hybrid physiology; the Spirit adds hellfire, and she uses no gadget or armor in Damnation.","https://marvel.fandom.com/wiki/Doctor_Strange:_Damnation_Vol_1_2");
no("mcu:Captain Marvel","Damnation Ghost Rider","stealth","As a Ghost Rider Captain Marvel is a blazing skull leading Mephisto's open assault on the Midnight Sons in the streets of Las Vegas, the opposite of a covert operative.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Captain Marvel","Damnation Ghost Rider","giants","The Damnation Riders fight at human scale against the Midnight Sons and Mephisto; Captain Marvel never grows, and the possession lasts a single event.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Captain Marvel","Damnation Ghost Rider","kids","Captain Marvel is an adult Avenger when Mephisto's hotel engulfs the heroes in Las Vegas, and stays an adult through the possession.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Captain Marvel","Damnation Ghost Rider","mortal","Bonded to a Spirit of Vengeance Captain Marvel has the Rider's superhuman strength, durability and hellfire, so the form is not an ordinary human.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
no("mcu:Black Panther","Damnation Ghost Rider","flight","He fights on foot in the Panther Habit; neither his Wakandan kit nor the Spirit gives him flight in Damnation.","https://marvel.fandom.com/wiki/Doctor_Strange:_Damnation_Vol_1_2");
no("mcu:Black Panther","Damnation Ghost Rider","magic","He casts no spells; the Spirit is a possession by Mephisto, and its hellfire is counted under fire.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Black Panther","Damnation Ghost Rider","psychic","The Damnation fight is a physical brawl with the Midnight Sons; no telepathy or telekinesis is shown from him.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Black Panther","Damnation Ghost Rider","aquatic","The War of Damnation is fought on the Las Vegas strip and in Hotel Inferno; the Spirit adds hellfire and a burning skull to Black Panther, with no swimming or underwater power.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Black Panther","Damnation Ghost Rider","ice","The Spirit's power is hellfire, the opposite of cold; nothing in the Damnation fight gives Black Panther a freezing or chilling attack.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
no("mcu:Black Panther","Damnation Ghost Rider","electric","Hellfire, strength and the Penance are what the Spirit adds; the lightning-calling Rider is Alejandra Jones, so it is not credited to Black Panther.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
no("mcu:Black Panther","Damnation Ghost Rider","teleport","He moves on foot; the only travel in the event is Mephisto's hotel and Strange's doorway, neither his.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Black Panther","Damnation Ghost Rider","giants","The Damnation Riders fight at human scale against the Midnight Sons and Mephisto; Black Panther never grows, and the possession lasts a single event.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Black Panther","Damnation Ghost Rider","women","T'Challa is a man, the King of Wakanda, named among the Avengers Mephisto turned into Ghost Riders.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Black Panther","Damnation Ghost Rider","kids","Black Panther is an adult Avenger when Mephisto's hotel engulfs the heroes in Las Vegas, and stays an adult through the possession.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Black Panther","Damnation Ghost Rider","mortal","Bonded to a Spirit of Vengeance Black Panther has the Rider's superhuman strength, durability and hellfire, so the form is not an ordinary human.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
no("mcu:Hawkeye","Damnation Ghost Rider","flight","Clint Barton fights on foot with a bow; neither his kit nor the Spirit gives him flight in Damnation.","https://marvel.fandom.com/wiki/Doctor_Strange:_Damnation_Vol_1_2");
no("mcu:Hawkeye","Damnation Ghost Rider","magic","He casts no spells; the Spirit is a possession by Mephisto, and its hellfire is counted under fire.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Hawkeye","Damnation Ghost Rider","psychic","He fights with his bow and fists in the brawl with the Midnight Sons; no telepathy or telekinesis is shown from him.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Hawkeye","Damnation Ghost Rider","aquatic","The War of Damnation is fought on the Las Vegas strip and in Hotel Inferno; the Spirit adds hellfire and a burning skull to Hawkeye, with no swimming or underwater power.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Hawkeye","Damnation Ghost Rider","ice","The Spirit's power is hellfire, the opposite of cold; nothing in the Damnation fight gives Hawkeye a freezing or chilling attack.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
no("mcu:Hawkeye","Damnation Ghost Rider","electric","Hellfire, strength and the Penance are what the Spirit adds; the lightning-calling Rider is Alejandra Jones, so it is not credited to Hawkeye.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
no("mcu:Hawkeye","Damnation Ghost Rider","teleport","He moves on foot; the only travel in the event is Mephisto's hotel and Strange's doorway, neither his.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Hawkeye","Damnation Ghost Rider","giants","The Damnation Riders fight at human scale against the Midnight Sons and Mephisto; Hawkeye never grows, and the possession lasts a single event.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Hawkeye","Damnation Ghost Rider","women","Clint Barton is a man, named as Hawkeye among the Avengers Mephisto turned into Ghost Riders.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Hawkeye","Damnation Ghost Rider","kids","Hawkeye is an adult Avenger when Mephisto's hotel engulfs the heroes in Las Vegas, and stays an adult through the possession.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Falcon","Damnation Ghost Rider","magic","He casts no spells; the Spirit is a possession by Mephisto, and its hellfire is counted under fire.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Falcon","Damnation Ghost Rider","psychic","His bond with Redwing is his base link to birds; the Damnation fight shows no telepathy or telekinesis from him.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Falcon","Damnation Ghost Rider","aquatic","The War of Damnation is fought on the Las Vegas strip and in Hotel Inferno; the Spirit adds hellfire and a burning skull to Falcon, with no swimming or underwater power.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Falcon","Damnation Ghost Rider","ice","The Spirit's power is hellfire, the opposite of cold; nothing in the Damnation fight gives Falcon a freezing or chilling attack.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
no("mcu:Falcon","Damnation Ghost Rider","electric","Hellfire, strength and the Penance are what the Spirit adds; the lightning-calling Rider is Alejandra Jones, so it is not credited to Falcon.","https://marvel.fandom.com/wiki/Spirits_of_Vengeance");
no("mcu:Falcon","Damnation Ghost Rider","stealth","As a Ghost Rider Falcon is a blazing skull leading Mephisto's open assault on the Midnight Sons in the streets of Las Vegas, the opposite of a covert operative.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Falcon","Damnation Ghost Rider","teleport","He flies on mechanical wings; the only travel in the event is Mephisto's hotel and Strange's doorway, neither his.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Falcon","Damnation Ghost Rider","giants","The Damnation Riders fight at human scale against the Midnight Sons and Mephisto; Falcon never grows, and the possession lasts a single event.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Falcon","Damnation Ghost Rider","women","Sam Wilson is a man, named as Falcon among the Avengers Mephisto turned into Ghost Riders.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Falcon","Damnation Ghost Rider","kids","Falcon is an adult Avenger when Mephisto's hotel engulfs the heroes in Las Vegas, and stays an adult through the possession.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:The Punisher","Cosmic Ghost Rider","women","Cosmic Ghost Rider is Frank Castle, a man, referred to as he in every story since Thanos vol. 2 #13.","https://en.wikipedia.org/wiki/Cosmic_Ghost_Rider");
no("mcu:Phil Coulson","Ghost Rider (Phil Coulson)","women","Phil Coulson is a man, referred to as he throughout Agents of S.H.I.E.L.D.","https://marvelcinematicuniverse.fandom.com/wiki/Spirit_of_Vengeance");
no("mcu:Doctor Strange","Damnation Ghost Rider","women","Stephen Strange is a man, referred to as he throughout Damnation.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Black Panther","Damnation Ghost Rider","women","T'Challa is a man, the King of Wakanda, named among the Avengers Mephisto turned into Ghost Riders.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Hawkeye","Damnation Ghost Rider","women","Clint Barton is a man, named as Hawkeye among the Avengers Mephisto turned into Ghost Riders.","https://marvel.fandom.com/wiki/Damnation");
no("mcu:Falcon","Damnation Ghost Rider","women","Sam Wilson is a man, named as Falcon among the Avengers Mephisto turned into Ghost Riders.","https://marvel.fandom.com/wiki/Damnation");

// Campaign disposition rulings (2026-12-10). Each record restates the matching entry in data/campaign-dispositions; 'unverified' holds an inherited base grant until the open question is settled.
no("games:Kitana","Kitana Kahn","flight","Neither Mortal Kombat 1 parent has flight: Kitana's Air Float is a Mortal Kombat X and 11 move and Shao's kit is axe strikes.","https://mortalkombat.fandom.com/wiki/Kitana");
no("games:Kitana","Kitana Kahn","teleport","Kitana's teleports are Mortal Kombat 11 moves and General Shao has none of his own, so the Mortal Kombat 1 fusion has no teleport source.","https://mortalkombat.fandom.com/wiki/Kitana");
unverified("games:Kitana","Kitana Kahn","magic","Both parents use magic in Mortal Kombat 1 (Kitana's wind traps, Shao's dark-magic axe), but the page does not describe what the fusion fighter can do.","https://mortalkombat.fandom.com/wiki/Kitana");
yes("games:Kitana","Kitana Kahn","red","The Kitana page describes the Kitana Kahn fusion as red-clad, unlike her blue standard outfits.","https://mortalkombat.fandom.com/wiki/Kitana");
no("games:Shao Kahn","General Shao","teleport","The only teleport in his Mortal Kombat 1 play is Away We Go, which comes from a Kameo partner, and Campaign rules do not count an ally's ability as his own; his own move list has no portal or blink.","https://srk.shib.live/w/Mortal_Kombat_1/General_Shao/Strategy");
no("games:Shao Kahn","General Shao","healing","His Mortal Kombat 1 move list has no heal or revive, and the self-heal in Ridicule and the Goro and Mileena revivals are original-timeline feats of the emperor.","https://www.kamidogu.com/mortal-kombat-1/general-shao");
unverified("games:Shang Tsung","Crowned Shang Tsung","red","His base outfits are crimson from Deadly Alliance on, but the page does not describe the clothing he wears in Aftermath with the Crown.","https://mortalkombat.fandom.com/wiki/Shang_Tsung");
unverified("games:Ken Masters","Violent Ken","red","Ken's red gi is his signature, but the page does not describe what Violent Ken wears or his colors.","https://streetfighter.fandom.com/wiki/Ken_Masters");
unverified("games:Akuma","Shin Akuma","aquatic","The underwater feat belongs to Akuma in Street Fighter III: 3rd Strike, and the page does not show Shin Akuma doing it.","https://streetfighter.fandom.com/wiki/Shin_Akuma");
unverified("games:Akuma","Shin Akuma","fire","The Gou and Shakunetsu Hadoken are fire attacks for Akuma, and the page does not say whether Shin Akuma uses them.","https://streetfighter.fandom.com/wiki/Shin_Akuma");
no("games:Akuma","Oni Akuma","aquatic","Nothing on the Oni page gives him a water ability, and the underwater feat is Akuma's from a different game.","https://streetfighter.fandom.com/wiki/Oni");
no("games:Akuma","Oni Akuma","fire","His limbs glow superheated and he emerges unharmed from lava in his ending, which shows heat resistance and not a fire attack.","https://streetfighter.fandom.com/wiki/Oni");
unverified("games:Cammy","Killer Bee","tech","Delta Red gear and Cannon Spike weapons are documented for Cammy, but the page does not say Killer Bee carries them.","https://streetfighter.fandom.com/wiki/Cammy");

// Owner ruling 2026-12-03: the armor does not change Link's age category.
(records["games:Link|Ancient Hero's Aspect Link"]??={}).kids={
 decision:'yes',
 reason:"Ancient Hero's Aspect is armor worn by Tears of the Kingdom Link, not a separate ancient warrior. Nintendo confirms the sequel takes place shortly after Breath of the Wild but does not establish his exact age; exact canonical age remains unverified. Owner ruling 2026-12-03: this armor-only form qualifies for Young Guns on the same basis as standard Link.",
 source:'https://www.nintendo.com/us/whatsnew/ask-the-developer-vol-9-the-legend-of-zelda-tears-of-the-kingdom-part-1/',
 additionalSource:'https://www.zeldadungeon.net/wiki/Ancient_Hero%27s_Aspect'
};
// December 14 roster forms. Every challenge has a disposition in december-roster.cjs.
no("mcu:Blade", "Switchblade", "women", "An adult male living dhampir with enhanced physiology at human scale. This depiction identifies the fighter as male throughout the cited storyline.", "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/");
no("mcu:Blade", "Switchblade", "red", "A supernatural hunter transformed by the Darkhold instead of the modern red-jacket or tactical look. The defining design in this depiction is outside the predominantly red or distinctly red criterion.", "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/");
no("mcu:Blade", "Switchblade", "kids", "An adult male living dhampir with enhanced physiology at human scale. The roster portrayal is the adult phase of this character’s story.", "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/");
no("mcu:Blade", "Switchblade", "mortal", "An adult male living dhampir with enhanced physiology at human scale. The ordinary-human challenge excludes this documented supernatural or superhuman capability.", "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/");
yes("mcu:Blade", "Switchblade", "magic", "Invokes a Darkhold page and gains explicitly magical power absorption from the resulting transformation.", "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/");
no("mcu:Blade", "Switchblade", "tech", "The defining combat source is darkhold-enabled absorption and physical attacks against the supernatural. The visible weapon or effect is an ordinary tool, magic or physiology outside a powered-tech kit.", "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/");
no("mcu:Blade", "Switchblade", "stealth", "The cited sequence depicts a direct confrontation through darkhold-enabled absorption and physical attacks against the supernatural. Its tactics use engagement at visible range, outside a concealment or infiltration feat.", "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/");
yes("mcu:Blade", "Switchblade", "healing", "Dhampir physiology gives him documented recuperative powers beyond ordinary human healing.", "https://www.mightyavengers.net/glossary/characters/blade");
no("mcu:Blade", "Varnae-Possessed Blade", "women", "An adult male living dhampir with enhanced physiology at human scale. This depiction identifies the fighter as male throughout the cited storyline.", "https://marvel.fandom.com/wiki/Blood_Hunt");
no("mcu:Blade", "Varnae-Possessed Blade", "red", "A black-clad Daywalker vessel visibly transformed by the First Vampire. The defining design in this depiction is outside the predominantly red or distinctly red criterion.", "https://marvel.fandom.com/wiki/Blood_Hunt");
no("mcu:Blade", "Varnae-Possessed Blade", "kids", "An adult male living dhampir with enhanced physiology at human scale. The roster portrayal is the adult phase of this character’s story.", "https://marvel.fandom.com/wiki/Blood_Hunt");
no("mcu:Blade", "Varnae-Possessed Blade", "mortal", "An adult male living dhampir with enhanced physiology at human scale. The ordinary-human challenge excludes this documented supernatural or superhuman capability.", "https://marvel.fandom.com/wiki/Blood_Hunt");
yes("mcu:Blade", "Varnae-Possessed Blade", "magic", "Varnae channels vampiric sorcery in Blade’s body and seeks the living Darkhold to complete his ritual.", "https://marvel.fandom.com/wiki/Blood_Hunt");
no("mcu:Blade", "Varnae-Possessed Blade", "tech", "The defining combat source is vampiric sorcery, a ritual with the living darkhold, and the bloodcoven offensive. The visible weapon or effect is an ordinary tool, magic or physiology outside a powered-tech kit.", "https://marvel.fandom.com/wiki/Blood_Hunt");
no("mcu:Blade", "Varnae-Possessed Blade", "stealth", "The cited sequence depicts a direct confrontation through vampiric sorcery, a ritual with the living darkhold, and the bloodcoven offensive. Its tactics use engagement at visible range, outside a concealment or infiltration feat.", "https://marvel.fandom.com/wiki/Blood_Hunt");
yes("mcu:Blade", "Varnae-Possessed Blade", "healing", "Dhampir physiology gives him documented recuperative powers beyond ordinary human healing.", "https://www.mightyavengers.net/glossary/characters/blade");
no("mcu:Blade", "Blade Knight", "women", "An adult male living dhampir with enhanced physiology at human scale. This depiction identifies the fighter as male throughout the cited storyline.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/");
no("mcu:Blade", "Blade Knight", "red", "White Moon Knight mantle and mask with crescent insignia. The defining design in this depiction is outside the predominantly red or distinctly red criterion.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/");
no("mcu:Blade", "Blade Knight", "kids", "An adult male living dhampir with enhanced physiology at human scale. The roster portrayal is the adult phase of this character’s story.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/");
no("mcu:Blade", "Blade Knight", "mortal", "An adult male living dhampir with enhanced physiology at human scale. The ordinary-human challenge excludes this documented supernatural or superhuman capability.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/");
yes("mcu:Blade", "Blade Knight", "magic", "Khonshu chooses Blade as his avatar and supplies the supernatural Moon Knight mantle.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/");
no("mcu:Blade", "Blade Knight", "tech", "The defining combat source is sword and crescent weapons backed by khonshu’s avatar mantle. The visible weapon or effect is an ordinary tool, magic or physiology outside a powered-tech kit.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/");
no("mcu:Blade", "Blade Knight", "stealth", "The cited sequence depicts a direct confrontation through sword and crescent weapons backed by khonshu’s avatar mantle. Its tactics use engagement at visible range, outside a concealment or infiltration feat.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/");
yes("mcu:Blade", "Blade Knight", "healing", "Dhampir physiology gives him documented recuperative powers beyond ordinary human healing.", "https://www.mightyavengers.net/glossary/characters/blade");
no("actionmovies:Connor MacLeod", "Dark Quickening", "women", "An adult male human-scale Immortal who revives from fatal wounds short of decapitation. This depiction identifies the fighter as male throughout the cited storyline.", "https://highlander.fandom.com/wiki/Highlander_(comics)");
no("actionmovies:Connor MacLeod", "Dark Quickening", "red", "The same Highlander in modern civilian clothing, overtaken by the Kurgan’s influence. The defining design in this depiction is outside the predominantly red or distinctly red criterion.", "https://highlander.fandom.com/wiki/Highlander_(comics)");
no("actionmovies:Connor MacLeod", "Dark Quickening", "kids", "An adult male human-scale Immortal who revives from fatal wounds short of decapitation. The roster portrayal is the adult phase of this character’s story.", "https://highlander.fandom.com/wiki/Highlander_(comics)");
no("actionmovies:Connor MacLeod", "Dark Quickening", "mortal", "An adult male human-scale Immortal who revives from fatal wounds short of decapitation. The ordinary-human challenge excludes this documented supernatural or superhuman capability.", "https://highlander.fandom.com/wiki/Highlander_(comics)");
yes("actionmovies:Connor MacLeod", "Dark Quickening", "healing", "His first fatal battlefield wound closes and he revives, establishing the Immortals’ supernatural recovery.", "https://catalog.afi.com/Film/57357-");
no("actionmovies:Connor MacLeod", "Winner of the Prize", "women", "An adult male at human scale whose Prize grants psychic awareness after his Immortality ends. This depiction identifies the fighter as male throughout the cited storyline.", "https://www.imdb.com/title/tt0091203/plotsummary/");
no("actionmovies:Connor MacLeod", "Winner of the Prize", "red", "A swordsman in a muted coat in modern New York and Highland dress in flashbacks. The defining design in this depiction is outside the predominantly red or distinctly red criterion.", "https://www.imdb.com/title/tt0091203/plotsummary/");
no("actionmovies:Connor MacLeod", "Winner of the Prize", "kids", "An adult male at human scale whose Prize grants psychic awareness after his Immortality ends. The roster portrayal is the adult phase of this character’s story.", "https://www.imdb.com/title/tt0091203/plotsummary/");
no("actionmovies:Connor MacLeod", "Winner of the Prize", "mortal", "Connor can age after the Gathering but acquires worldwide thought awareness. The No Powers Allowed challenge excludes people with that ability.", "https://www.imdb.com/title/tt0091203/plotsummary/");
yes("actionmovies:Connor MacLeod", "Winner of the Prize", "psychic", "Connor describes awareness of people’s thoughts around the world in the film’s closing scene.", "https://www.imdb.com/title/tt0091203/plotsummary/");
no("actionmovies:Connor MacLeod", "Winner of the Prize", "healing", "The film finale gives him the Prize and a mortal life. The unnatural wound recovery belongs to Connor’s pre-Prize Immortal body.", "https://www.imdb.com/title/tt0091203/plotsummary/");
no("actionmovies:Connor MacLeod", "Sorcerer’s Quickening", "women", "An adult male human-scale Immortal who revives from fatal wounds short of decapitation. This depiction identifies the fighter as male throughout the cited storyline.", "https://www.imdb.com/title/tt0110027/faq/");
no("actionmovies:Connor MacLeod", "Sorcerer’s Quickening", "red", "A swordsman in a muted coat in modern New York and Highland dress in flashbacks. The defining design in this depiction is outside the predominantly red or distinctly red criterion.", "https://www.imdb.com/title/tt0110027/faq/");
no("actionmovies:Connor MacLeod", "Sorcerer’s Quickening", "kids", "An adult male human-scale Immortal who revives from fatal wounds short of decapitation. The roster portrayal is the adult phase of this character’s story.", "https://www.imdb.com/title/tt0110027/faq/");
no("actionmovies:Connor MacLeod", "Sorcerer’s Quickening", "mortal", "An adult male human-scale Immortal who revives from fatal wounds short of decapitation. The ordinary-human challenge excludes this documented supernatural or superhuman capability.", "https://www.imdb.com/title/tt0110027/faq/");
yes("actionmovies:Connor MacLeod", "Sorcerer’s Quickening", "magic", "Connor inherits Nakano’s sorcery through Kane’s Quickening at the end of The Final Dimension.", "https://www.imdb.com/title/tt0110027/faq/");
yes("actionmovies:Connor MacLeod", "Sorcerer’s Quickening", "healing", "His first fatal battlefield wound closes and he revives, establishing the Immortals’ supernatural recovery.", "https://catalog.afi.com/Film/57357-");
no("mcu:Vulcan", "Kid Vulcan", "women", "A male teenage mutant with young, human-scale physiology and developing energy output. This depiction identifies the fighter as male throughout the cited storyline.", "https://www.mightyavengers.net/character-related-topics/death-chart-events");
no("mcu:Vulcan", "Kid Vulcan", "red", "Early trainee uniform from Xavier’s improvised Krakoa team. The defining design in this depiction is outside the predominantly red or distinctly red criterion.", "https://www.mightyavengers.net/character-related-topics/death-chart-events");
yes("mcu:Vulcan", "Kid Vulcan", "kids", "Deadly Genesis depicts Kid Vulcan as one of the teenage mutants Xavier secretly recruits for Krakoa.", "https://www.mightyavengers.net/character-related-topics/death-chart-events");
no("mcu:Vulcan", "Kid Vulcan", "mortal", "A male teenage mutant with young, human-scale physiology and developing energy output. The ordinary-human challenge excludes this documented supernatural or superhuman capability.", "https://www.mightyavengers.net/character-related-topics/death-chart-events");
yes("mcu:Vulcan", "Kid Vulcan", "flight", "Controls electromagnetic and gravity fields to propel himself through air and space.", "https://uncannyxmen.net/characters/vulcan");
no("mcu:Vulcan", "Kid Vulcan", "electric", "The signature trainee energy burst works through energy damage. This differs from a lightning strike or an electrical discharge.", "https://www.mightyavengers.net/character-related-topics/death-chart-events");
no("mcu:Surtur", "Eternal Flame Surtur", "women", "The male fire demon restored to enormous size by Loki’s use of the Eternal Flame. This depiction identifies the fighter as male throughout the cited storyline.", "https://avengers.toys/encyclopedia/characters/surtur/");
yes("mcu:Surtur", "Eternal Flame Surtur", "red", "The revived Surtur is rendered in a body of red-orange fire from the Eternal Flame.", "https://avengers.toys/encyclopedia/characters/surtur/");
no("mcu:Surtur", "Eternal Flame Surtur", "kids", "The male fire demon restored to enormous size by Loki’s use of the Eternal Flame. The roster portrayal is the adult phase of this character’s story.", "https://avengers.toys/encyclopedia/characters/surtur/");
no("mcu:Surtur", "Eternal Flame Surtur", "mortal", "The male fire demon restored to enormous size by Loki’s use of the Eternal Flame. The ordinary-human challenge excludes this documented supernatural or superhuman capability.", "https://avengers.toys/encyclopedia/characters/surtur/");
no("mcu:Surtur", "Eternal Flame Surtur", "flight", "The movement depicted in the featured fight is delivered through ragnarok sword slam, with the action staying at ground or sword range.", "https://avengers.toys/encyclopedia/characters/surtur/");
no("mcu:Surtur", "Eternal Flame Surtur", "magic", "Loki triggers the magical restoration from outside. The restored Surtur attacks with his flaming sword and gigantic physical reach.", "https://avengers.toys/encyclopedia/characters/surtur/");
yes("mcu:Surtur", "Eternal Flame Surtur", "fire", "The restored giant is engulfed in fire and drives his blazing sword into Asgard.", "https://avengers.toys/encyclopedia/characters/surtur/");
no("mcu:Surtur", "Eternal Flame Surtur", "teleport", "Ragnarok sword slam is the basis of the depicted fight. Position changes rely on approach and movement through the intervening space.", "https://avengers.toys/encyclopedia/characters/surtur/");
yes("mcu:Surtur", "Eternal Flame Surtur", "giants", "When restored by the Eternal Flame, he rises above Asgard’s palace and towers over Hela.", "https://avengers.toys/encyclopedia/characters/surtur/");
no("dc:Kilowog", "Dark Lantern", "women", "The adult male Bolovaxian’s reanimated spirit, conjured in his giant outline. This depiction identifies the fighter as male throughout the cited storyline.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame");
no("dc:Kilowog", "Dark Lantern", "red", "Dark spectral Lantern presentation with the living Green Lantern uniform displaced. The defining design in this depiction is outside the predominantly red or distinctly red criterion.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame");
no("dc:Kilowog", "Dark Lantern", "kids", "The adult male Bolovaxian’s reanimated spirit, conjured in his giant outline. The roster portrayal is the adult phase of this character’s story.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame");
no("dc:Kilowog", "Dark Lantern", "mortal", "The adult male Bolovaxian’s reanimated spirit, conjured in his giant outline. The ordinary-human challenge excludes this documented supernatural or superhuman capability.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame");
no("dc:Kilowog", "Dark Lantern", "flight", "The movement depicted in the featured fight is delivered through dark lantern’s revenge, with the action staying at ground or sword range.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame");
yes("dc:Kilowog", "Dark Lantern", "magic", "The Brotherhood raises the Dark Lantern through black magic and sends the spirit to exact revenge on Hal.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame");
no("dc:Kilowog", "Dark Lantern", "psychic", "The featured act relies on dark lantern’s revenge. Its influence works through the target’s body or surroundings, outside thought-reading or mental control.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame");
no("dc:Kilowog", "Dark Lantern", "tech", "The defining combat source is dark lantern’s revenge. The visible weapon or effect is an ordinary tool, magic or physiology outside a powered-tech kit.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame");
yes("dc:Kilowog", "Dark Lantern", "giants", "The New Earth physical profile lists Kilowog at 8 ft 3 in, above the Giants threshold.", "https://dc.fandom.com/wiki/Kilowog_(New_Earth)");
no("mcu:Gladiator (Marvel)", "Captain Universe Gladiator", "women", "An adult male Strontian who stands 6 ft 6 in and has extraordinarily dense musculature. This depiction identifies the fighter as male throughout the cited storyline.", "https://uncannyxmen.net/characters/gladiator/biography/page/0/1");
no("mcu:Gladiator (Marvel)", "Captain Universe Gladiator", "red", "The brief Uni-Power form is identified by the cosmic Captain Universe treatment. Seeing Red is assigned to the normal red Imperial Guard design.", "https://uncannyxmen.net/characters/gladiator/biography/page/0/1");
no("mcu:Gladiator (Marvel)", "Captain Universe Gladiator", "kids", "An adult male Strontian who stands 6 ft 6 in and has extraordinarily dense musculature. The roster portrayal is the adult phase of this character’s story.", "https://uncannyxmen.net/characters/gladiator/biography/page/0/1");
no("mcu:Gladiator (Marvel)", "Captain Universe Gladiator", "mortal", "An adult male Strontian who stands 6 ft 6 in and has extraordinarily dense musculature. The ordinary-human challenge excludes this documented supernatural or superhuman capability.", "https://uncannyxmen.net/characters/gladiator/biography/page/0/1");
yes("mcu:Gladiator (Marvel)", "Captain Universe Gladiator", "flight", "Strontian augmentation gives him self-powered flight and survival in vacuum.", "https://uncannyxmen.net/characters/gladiator");
yes("mcu:Gladiator (Marvel)", "Captain Universe Gladiator", "ice", "His augmented lung capacity produces freezing breath, expressly listed in his powers.", "https://uncannyxmen.net/characters/gladiator");
no("mcu:Wonder Man", "Pure Ionic Wonder Man", "women", "An adult male appearing as a human-sized ionic-energy manifestation. This depiction identifies the fighter as male throughout the cited storyline.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/");
no("mcu:Wonder Man", "Pure Ionic Wonder Man", "red", "A glowing purple ionic-energy silhouette in place of Simon’s red outfit. The defining design in this depiction is outside the predominantly red or distinctly red criterion.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/");
no("mcu:Wonder Man", "Pure Ionic Wonder Man", "kids", "An adult male appearing as a human-sized ionic-energy manifestation. The roster portrayal is the adult phase of this character’s story.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/");
no("mcu:Wonder Man", "Pure Ionic Wonder Man", "mortal", "An adult male appearing as a human-sized ionic-energy manifestation. The ordinary-human challenge excludes this documented supernatural or superhuman capability.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/");
yes("mcu:Wonder Man", "Pure Ionic Wonder Man", "flight", "Pure ionic Simon manifests powered flight directly from his body, with no jet harness required.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/");
no("mcu:Wonder Man", "Pure Ionic Wonder Man", "tech", "Simon manifests and flies through direct control of his ionic energy. His earlier Stark flight harness is unnecessary in this form.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/");
yes("mcu:Wonder Man", "Pure Ionic Wonder Man", "healing", "Ionic energy can reconstitute his physical presence after dispersal under documented conditions.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/");
no("mcu:Wonder Man", "Zombie Wonder Man", "women", "An adult male human-scale ionic mutate reanimated by the Marvel Zombies infection. This depiction identifies the fighter as male throughout the cited storyline.", "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)");
no("mcu:Wonder Man", "Zombie Wonder Man", "red", "Decayed, pale-eyed zombie portraying Simon after the outbreak. The defining design in this depiction is outside the predominantly red or distinctly red criterion.", "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)");
no("mcu:Wonder Man", "Zombie Wonder Man", "kids", "An adult male human-scale ionic mutate reanimated by the Marvel Zombies infection. The roster portrayal is the adult phase of this character’s story.", "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)");
no("mcu:Wonder Man", "Zombie Wonder Man", "mortal", "An adult male human-scale ionic mutate reanimated by the Marvel Zombies infection. The ordinary-human challenge excludes this documented supernatural or superhuman capability.", "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)");
no("mcu:Wonder Man", "Zombie Wonder Man", "flight", "The movement depicted in the featured fight is delivered through undead ionic rush, with the action staying at ground or sword range.", "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)");
no("mcu:Wonder Man", "Zombie Wonder Man", "tech", "The defining combat source is undead ionic rush. The visible weapon or effect is an ordinary tool, magic or physiology outside a powered-tech kit.", "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)");
no("mcu:Wonder Man", "Zombie Wonder Man", "healing", "The featured defense is undead body that keeps moving despite trauma. It sustains or protects the fighter during the clash without an active repair feat in this portrayal.", "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)");
const frozen=Object.freeze(records);
if(typeof module!=='undefined'&&module.exports)module.exports=frozen;
if(root)root.DA_VARIANT_FORM_RESEARCH=frozen;
})(typeof window!=='undefined'?window:null);
