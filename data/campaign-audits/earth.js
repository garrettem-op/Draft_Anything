/* Roster-wide audit for the "earth" Campaign challenge. Standard: docs/campaign-audited-challenges.md.
   Record per identity ('pool:Name' or 'pool:Name|Form'): ['yes', feat naming its depiction, https source] or ['no', reason].
   The challenge stays out of the rotation until every live identity has a record
   (check with: node tools/campaign-audited-challenges.cjs). */
(function(root){
'use strict';
(root.DA_CAMPAIGN_TAG_AUDITS=root.DA_CAMPAIGN_TAG_AUDITS||{})['earth']={
 "mcu:Blade": ["no", "The documented offense uses dhampir senses and recovery, close-range blade skill, firearms and the bionic hand. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://www.mightyavengers.net/glossary/characters/blade"],
 "actionmovies:Connor MacLeod": ["no", "The documented offense uses close-range swordsmanship and immortal recovery, with the quickening transferring after a duel. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://catalog.afi.com/Film/57357-"],
 "mcu:Vulcan": ["no", "The documented offense uses concussive energy, discharges of light, heat and electricity, shielding and absorption. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://uncannyxmen.net/characters/vulcan"],
 "mcu:Surtur": ["no", "The documented offense uses living flame, arcane travel, physical might and the forged twilight sword. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://marvel.fandom.com/wiki/Surtur_(Earth-616)"],
 "dc:Kilowog": ["no", "The documented offense uses will-shaped hard-light offense and shields driven by a corps ring and backed by bolovaxian strength. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://dc.fandom.com/wiki/Kilowog_(New_Earth)"],
 "mcu:Gladiator (Marvel)": ["no", "The documented offense uses confidence-sensitive strontian force, flight, focused heat vision and freezing breath. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://uncannyxmen.net/characters/gladiator"],
 "mcu:Wonder Man": ["no", "The documented offense uses ionic augmentation and super-strength with early jet-assisted flight. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Blade|Switchblade": ["no", "The documented offense uses darkhold-enabled absorption and physical attacks against the supernatural. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/"],
 "mcu:Blade|Varnae-Possessed Blade": ["no", "The documented offense uses vampiric sorcery, a ritual with the living darkhold, and the bloodcoven offensive. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://marvel.fandom.com/wiki/Blood_Hunt"],
 "mcu:Blade|Blade Knight": ["no", "The documented offense uses sword and crescent weapons backed by khonshu’s avatar mantle. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/"],
 "actionmovies:Connor MacLeod|Dark Quickening": ["no", "The documented offense uses dark quickening sword frenzy. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://highlander.fandom.com/wiki/Highlander_(comics)"],
 "actionmovies:Connor MacLeod|Winner of the Prize": ["no", "The documented offense uses swordsmanship with prize awareness. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://www.imdb.com/title/tt0091203/plotsummary/"],
 "actionmovies:Connor MacLeod|Sorcerer’s Quickening": ["no", "The documented offense uses inherited illusion sorcery paired with centuries of sword dueling. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://www.imdb.com/title/tt0110027/faq/"],
 "mcu:Vulcan|Kid Vulcan": ["no", "The documented offense uses trainee energy burst. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://www.mightyavengers.net/character-related-topics/death-chart-events"],
 "mcu:Surtur|Eternal Flame Surtur": ["no", "The documented offense uses ragnarok sword slam. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://avengers.toys/encyclopedia/characters/surtur/"],
 "dc:Kilowog|Dark Lantern": ["no", "The documented offense uses dark lantern’s revenge. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame"],
 "mcu:Gladiator (Marvel)|Captain Universe Gladiator": ["no", "The documented offense uses temporary uni-power augmentation and high-speed interception. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://uncannyxmen.net/characters/gladiator/biography/page/0/1"],
 "mcu:Wonder Man|Pure Ionic Wonder Man": ["no", "The documented offense uses ionic energy discharge. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Wonder Man|Zombie Wonder Man": ["no", "The documented offense uses undead ionic rush. Incidental impact on the ground does not grant active manipulation of soil or rock.", "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)"],
 "anime:Goku": ["no", "His techniques are ki, martial arts and teleportation; he has no power over earth, stone or sand."],
 "anime:Goku|Great Ape": ["no", "His techniques are ki, martial arts and teleportation; he has no power over earth, stone or sand."],
 "anime:Goku|Super Saiyan": ["no", "His techniques are ki, martial arts and teleportation; he has no power over earth, stone or sand."],
 "anime:Goku|Super Saiyan 4": ["no", "His techniques are ki, martial arts and teleportation; he has no power over earth, stone or sand."],
 "anime:Goku|Super Saiyan Blue": ["no", "His techniques are ki, martial arts and teleportation; he has no power over earth, stone or sand."],
 "anime:Goku|Ultra Instinct": ["no", "His techniques are ki, martial arts and teleportation; he has no power over earth, stone or sand."],
 "anime:Frieza": ["no", "He has no power over earth or stone; destroying a planet with a Death Ball is ki, not earth control."],
 "anime:Frieza|Golden Frieza": ["no", "He has no power over earth or stone; destroying a planet with a Death Ball is ki, not earth control."],
 "anime:Frieza|Black Frieza": ["no", "He has no power over earth or stone; destroying a planet with a Death Ball is ki, not earth control."],
 "anime:Piccolo": ["no", "He has no power over earth, stone or sand."],
 "anime:Piccolo|Orange Piccolo": ["no", "He has no power over earth, stone or sand."],
 "anime:Hit": ["no", "His kit is time manipulation and pressure-point strikes, with no power over earth, stone or sand."],
 "anime:Shenron": ["no", "His only acts are wishes and resurrections; he has no power over earth, stone or sand."],
 "anime:Saitama": ["no", "He has no earth control; craters from his punches are force."],
 "anime:Satoru Gojo": ["no", "His techniques act on space itself; he has no power over earth, stone or sand."],
 "anime:Ichigo Kurosaki": ["no", "His powers are spiritual energy and swordsmanship, with no control of earth, stone or sand."],
 "anime:Ichigo Kurosaki|Bankai (Tensa Zangetsu)": ["no", "His powers are spiritual energy and swordsmanship, with no control of earth, stone or sand."],
 "anime:Ichigo Kurosaki|Vasto Lorde Ichigo": ["no", "His powers are spiritual energy and swordsmanship, with no control of earth, stone or sand."],
 "anime:Ichigo Kurosaki|Mugetsu (Final Getsuga Tenshō)": ["no", "His powers are spiritual energy and swordsmanship, with no control of earth, stone or sand."],
 "anime:Tobi (Obito Uchiha)": ["no", "His elements are fire and wood, not earth."],
 "anime:Tobi (Obito Uchiha)|Ten-Tails Jinchūriki Obito": ["no", "His elements are fire and wood, not earth."],
 "anime:Jinbe": ["no", "He controls water with Fish-Man Jujutsu, not earth, stone or sand."],
 "anime:Koro-sensei": ["no", "His kit is speed, tentacles and regeneration, with no earth or stone control."],
 "anime:Doraemon": ["no", "He has no power over earth, stone or sand of his own."]
};
})(typeof window!=='undefined'?window:globalThis);
