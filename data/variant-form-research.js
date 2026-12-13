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

// Ghost Rider (Johnny Blaze) (2026-12-12). Each line restates the matching entry in data/campaign-dispositions/mcu-ghost-rider.cjs.
yes('mcu:Ghost Rider (Johnny Blaze)','King of Hell','magic','The Damnation Stare judges demons and sends them back to Hell, and he exorcises a Spirit of Vengeance from Danny Ketch (Ghost Rider vol. 9 #2).','https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-616)');
yes('mcu:Ghost Rider (Johnny Blaze)','King of Hell','psychic','As King he senses sin across a city and judges souls with the Damnation Stare, sharpening the base Penance Stare.','https://marvel.fandom.com/wiki/Ghost_Rider_Vol_9_1');
yes('mcu:Ghost Rider (Johnny Blaze)','King of Hell','teleport','He drops through a portal from Hell to Earth to hunt escaped demons in Ghost Rider (2019) #1.','https://marvel.fandom.com/wiki/Ghost_Rider_Vol_9_1');
no('mcu:Ghost Rider (Johnny Blaze)','King of Hell','mortal','The supernatural ruler of a Hell dimension bonded to a Spirit of Vengeance, not an ordinary human.','https://www.marvel.com/articles/comics/how-johnny-blaze-became-the-king-of-hell');
yes('mcu:Ghost Rider (Johnny Blaze)','King of Hell','red','Owner ruling 2026-12-12: Johnny Blaze is red; the King of Hell keeps the same blazing hellfire skull, now with crown-like horns.','https://marvel.fandom.com/wiki/Ghost_Rider_Vol_9_1');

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
const frozen=Object.freeze(records);
if(typeof module!=='undefined'&&module.exports)module.exports=frozen;
if(root)root.DA_VARIANT_FORM_RESEARCH=frozen;
})(typeof window!=='undefined'?window:null);
