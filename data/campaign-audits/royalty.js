/* Roster-wide audit for the "royalty" Campaign challenge. Standard: docs/campaign-audited-challenges.md.
   Record per identity ('pool:Name' or 'pool:Name|Form'): ['yes', feat naming its depiction, https source] or ['no', reason].
   The challenge stays out of the rotation until every live identity has a record
   (check with: node tools/campaign-audited-challenges.cjs). */
(function(root){
'use strict';
(root.DA_CAMPAIGN_TAG_AUDITS=root.DA_CAMPAIGN_TAG_AUDITS||{})['royalty']={
 "mcu:Blade": ["no", "The depiction centers on dhampir senses and recovery, close-range blade skill, firearms and the bionic hand and describes a fighter’s role separate from a reigning or hereditary royal title.", "https://www.mightyavengers.net/glossary/characters/blade"],
 "actionmovies:Connor MacLeod": ["no", "The depiction centers on close-range swordsmanship and immortal recovery, with the quickening transferring after a duel and describes a fighter’s role separate from a reigning or hereditary royal title.", "https://catalog.afi.com/Film/57357-"],
 "mcu:Vulcan": ["yes", "As the Shi’ar Majestor in War of Kings, Gabriel holds the throne and commands the Imperial Guard.", "https://uncannyxmen.net/characters/vulcan"],
 "mcu:Surtur": ["yes", "As ruler of Muspelheim, Surtur leads his fire demons in the invasion of Asgard.", "https://avengers.toys/encyclopedia/characters/surtur/"],
 "dc:Kilowog": ["no", "The depiction centers on will-shaped hard-light offense and shields driven by a corps ring and backed by bolovaxian strength and describes a fighter’s role separate from a reigning or hereditary royal title.", "https://dc.fandom.com/wiki/Kilowog_(New_Earth)"],
 "mcu:Gladiator (Marvel)": ["yes", "Kallark becomes Majestor, the reigning ruler of the Shi’ar, after War of Kings.", "https://uncannyxmen.net/characters/gladiator"],
 "mcu:Wonder Man": ["no", "The depiction centers on ionic augmentation and super-strength with early jet-assisted flight and describes a fighter’s role separate from a reigning or hereditary royal title.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Blade|Switchblade": ["no", "The depiction centers on darkhold-enabled absorption and physical attacks against the supernatural and describes a fighter’s role separate from a reigning or hereditary royal title.", "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/"],
 "mcu:Blade|Varnae-Possessed Blade": ["no", "The depiction centers on vampiric sorcery, a ritual with the living darkhold, and the bloodcoven offensive and describes a fighter’s role separate from a reigning or hereditary royal title.", "https://marvel.fandom.com/wiki/Blood_Hunt"],
 "mcu:Blade|Blade Knight": ["no", "The depiction centers on sword and crescent weapons backed by khonshu’s avatar mantle and describes a fighter’s role separate from a reigning or hereditary royal title.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/"],
 "actionmovies:Connor MacLeod|Dark Quickening": ["no", "The depiction centers on dark quickening sword frenzy and describes a fighter’s role separate from a reigning or hereditary royal title.", "https://highlander.fandom.com/wiki/Highlander_(comics)"],
 "actionmovies:Connor MacLeod|Winner of the Prize": ["no", "The depiction centers on swordsmanship with prize awareness and describes a fighter’s role separate from a reigning or hereditary royal title.", "https://www.imdb.com/title/tt0091203/plotsummary/"],
 "actionmovies:Connor MacLeod|Sorcerer’s Quickening": ["no", "The depiction centers on inherited illusion sorcery paired with centuries of sword dueling and describes a fighter’s role separate from a reigning or hereditary royal title.", "https://www.imdb.com/title/tt0110027/faq/"],
 "mcu:Vulcan|Kid Vulcan": ["no", "The depiction centers on trainee energy burst and describes a fighter’s role separate from a reigning or hereditary royal title.", "https://www.mightyavengers.net/character-related-topics/death-chart-events"],
 "mcu:Surtur|Eternal Flame Surtur": ["yes", "The revived form is the same ruler of Muspelheim, restored through his crown.", "https://avengers.toys/encyclopedia/characters/surtur/"],
 "dc:Kilowog|Dark Lantern": ["no", "The depiction centers on dark lantern’s revenge and describes a fighter’s role separate from a reigning or hereditary royal title.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame"],
 "mcu:Gladiator (Marvel)|Captain Universe Gladiator": ["yes", "Kallark becomes Majestor, the reigning ruler of the Shi’ar, after War of Kings.", "https://uncannyxmen.net/characters/gladiator"],
 "mcu:Wonder Man|Pure Ionic Wonder Man": ["no", "The depiction centers on ionic energy discharge and describes a fighter’s role separate from a reigning or hereditary royal title.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Wonder Man|Zombie Wonder Man": ["no", "The depiction centers on undead ionic rush and describes a fighter’s role separate from a reigning or hereditary royal title.", "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)"],
 "anime:Goku": ["no", "He is a low-class Saiyan warrior's son, Bardock's, with no royal title; Vegeta is the Saiyan prince."],
 "anime:Goku|Great Ape": ["no", "He is a low-class Saiyan warrior's son, Bardock's, with no royal title; Vegeta is the Saiyan prince."],
 "anime:Goku|Super Saiyan": ["no", "He is a low-class Saiyan warrior's son, Bardock's, with no royal title; Vegeta is the Saiyan prince."],
 "anime:Goku|Super Saiyan 4": ["no", "He is a low-class Saiyan warrior's son, Bardock's, with no royal title; Vegeta is the Saiyan prince."],
 "anime:Goku|Super Saiyan Blue": ["no", "He is a low-class Saiyan warrior's son, Bardock's, with no royal title; Vegeta is the Saiyan prince."],
 "anime:Goku|Ultra Instinct": ["no", "He is a low-class Saiyan warrior's son, Bardock's, with no royal title; Vegeta is the Saiyan prince."],
 "anime:Frieza": ["yes", "Emperor of the universe and son of King Cold, he rules the Planet Trade Organization as Lord Frieza (Wikipedia: Frieza).", "https://en.wikipedia.org/wiki/Frieza"],
 "anime:Frieza|Golden Frieza": ["yes", "Emperor of the universe and son of King Cold, he rules the Planet Trade Organization as Lord Frieza (Wikipedia: Frieza).", "https://en.wikipedia.org/wiki/Frieza"],
 "anime:Frieza|Black Frieza": ["yes", "Emperor of the universe and son of King Cold, he rules the Planet Trade Organization as Lord Frieza (Wikipedia: Frieza).", "https://en.wikipedia.org/wiki/Frieza"],
 "anime:Piccolo": ["no", "He is the reborn heir of the self-proclaimed Demon King, but he never rules or holds a throne himself."],
 "anime:Piccolo|Orange Piccolo": ["no", "He is the reborn heir of the self-proclaimed Demon King, but he never rules or holds a throne himself."],
 "anime:Hit": ["no", "A hired assassin who works on contract for whoever pays him, with no royal title of any kind."],
 "anime:Shenron": ["no", "He serves the summoner; he holds no royal title."],
 "anime:Saitama": ["no", "A C-Class (later B-Class) professional hero with no royal title by birth or reign."],
 "anime:Satoru Gojo": ["no", "Head of the Gojo clan, a sorcerer family, not a royal title."],
 "anime:Ichigo Kurosaki": ["no", "His father Isshin came from the Shiba noble clan, a noble family rather than royalty, and Ichigo holds no royal title."],
 "anime:Ichigo Kurosaki|Bankai (Tensa Zangetsu)": ["no", "His father Isshin came from the Shiba noble clan, a noble family rather than royalty, and Ichigo holds no royal title."],
 "anime:Ichigo Kurosaki|Vasto Lorde Ichigo": ["no", "His father Isshin came from the Shiba noble clan, a noble family rather than royalty, and Ichigo holds no royal title."],
 "anime:Ichigo Kurosaki|Mugetsu (Final Getsuga Tenshō)": ["no", "His father Isshin came from the Shiba noble clan, a noble family rather than royalty, and Ichigo holds no royal title."],
 "anime:Tobi (Obito Uchiha)": ["no", "A member of the Uchiha clan, a ninja family of Konoha, not royalty."],
 "anime:Tobi (Obito Uchiha)|Ten-Tails Jinchūriki Obito": ["no", "A member of the Uchiha clan, a ninja family of Konoha, not royalty."],
 "anime:Jinbe": ["no", "Former captain and Warlord, but no royal title; he serves Queen Otohime's kingdom rather than ruling it."],
 "anime:Koro-sensei": ["no", "A homeroom teacher and former assassin, with no royal title."],
 "anime:Doraemon": ["no", "A robot companion to Nobita, with no royal title."]
};
})(typeof window!=='undefined'?window:globalThis);
