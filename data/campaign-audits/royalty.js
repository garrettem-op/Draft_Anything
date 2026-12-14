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
};
})(typeof window!=='undefined'?window:globalThis);
