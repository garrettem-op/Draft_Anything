/* Roster-wide audit for the "gunslinger" Campaign challenge. Standard: docs/campaign-audited-challenges.md.
   Record per identity ('pool:Name' or 'pool:Name|Form'): ['yes', feat naming its depiction, https source] or ['no', reason].
   The challenge stays out of the rotation until every live identity has a record
   (check with: node tools/campaign-audited-challenges.cjs). */
(function(root){
'use strict';
(root.DA_CAMPAIGN_TAG_AUDITS=root.DA_CAMPAIGN_TAG_AUDITS||{})['gunslinger']={
 "mcu:Blade": ["yes", "His equipment includes firearms loaded for vampire hunts alongside his stake and sword arsenal.", "https://marvel.fandom.com/wiki/Eric_Brooks_(Earth-616)"],
 "actionmovies:Connor MacLeod": ["no", "The featured combat kit is close-range swordsmanship and immortal recovery, with the quickening transferring after a duel, and its attack source is ramírez’s katana outside firearm marksmanship.", "https://catalog.afi.com/Film/57357-"],
 "mcu:Vulcan": ["no", "The featured combat kit is concussive energy, discharges of light, heat and electricity, shielding and absorption, and its attack source is omega energy reversal outside firearm marksmanship.", "https://uncannyxmen.net/characters/vulcan"],
 "mcu:Surtur": ["no", "The featured combat kit is living flame, arcane travel, physical might and the forged twilight sword, and its attack source is twilight sword conflagration outside firearm marksmanship.", "https://marvel.fandom.com/wiki/Surtur_(Earth-616)"],
 "dc:Kilowog": ["no", "The featured combat kit is will-shaped hard-light offense and shields driven by a corps ring and backed by bolovaxian strength, and its attack source is green lantern construct barrage outside firearm marksmanship.", "https://dc.fandom.com/wiki/Kilowog_(New_Earth)"],
 "mcu:Gladiator (Marvel)": ["no", "The featured combat kit is confidence-sensitive strontian force, flight, focused heat vision and freezing breath, and its attack source is strontian heat vision outside firearm marksmanship.", "https://uncannyxmen.net/characters/gladiator"],
 "mcu:Wonder Man": ["no", "The featured combat kit is ionic augmentation and super-strength with early jet-assisted flight, and its attack source is ionic-powered haymaker outside firearm marksmanship.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Blade|Switchblade": ["no", "The featured combat kit is darkhold-enabled absorption and physical attacks against the supernatural, and its attack source is darkhold power harvest outside firearm marksmanship.", "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/"],
 "mcu:Blade|Varnae-Possessed Blade": ["no", "The featured combat kit is vampiric sorcery, a ritual with the living darkhold, and the bloodcoven offensive, and its attack source is first vampire’s ritual assault outside firearm marksmanship.", "https://marvel.fandom.com/wiki/Blood_Hunt"],
 "mcu:Blade|Blade Knight": ["no", "The featured combat kit is sword and crescent weapons backed by khonshu’s avatar mantle, and its attack source is khonshu’s crescent blade outside firearm marksmanship.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/"],
 "actionmovies:Connor MacLeod|Dark Quickening": ["no", "The featured combat kit is dark quickening sword frenzy, and its attack source is dark quickening sword frenzy outside firearm marksmanship.", "https://highlander.fandom.com/wiki/Highlander_(comics)"],
 "actionmovies:Connor MacLeod|Winner of the Prize": ["no", "The featured combat kit is swordsmanship with prize awareness, and its attack source is swordsmanship with prize awareness outside firearm marksmanship.", "https://www.imdb.com/title/tt0091203/plotsummary/"],
 "actionmovies:Connor MacLeod|Sorcerer’s Quickening": ["no", "The featured combat kit is inherited illusion sorcery paired with centuries of sword dueling, and its attack source is nakano’s illusion feint outside firearm marksmanship.", "https://www.imdb.com/title/tt0110027/faq/"],
 "mcu:Vulcan|Kid Vulcan": ["no", "The featured combat kit is trainee energy burst, and its attack source is trainee energy burst outside firearm marksmanship.", "https://www.mightyavengers.net/character-related-topics/death-chart-events"],
 "mcu:Surtur|Eternal Flame Surtur": ["no", "The featured combat kit is ragnarok sword slam, and its attack source is ragnarok sword slam outside firearm marksmanship.", "https://avengers.toys/encyclopedia/characters/surtur/"],
 "dc:Kilowog|Dark Lantern": ["no", "The featured combat kit is dark lantern’s revenge, and its attack source is dark lantern’s revenge outside firearm marksmanship.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame"],
 "mcu:Gladiator (Marvel)|Captain Universe Gladiator": ["no", "The featured combat kit is temporary uni-power augmentation and high-speed interception, and its attack source is uni-power intercept outside firearm marksmanship.", "https://uncannyxmen.net/characters/gladiator/biography/page/0/1"],
 "mcu:Wonder Man|Pure Ionic Wonder Man": ["no", "The featured combat kit is ionic energy discharge, and its attack source is ionic energy discharge outside firearm marksmanship.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Wonder Man|Zombie Wonder Man": ["no", "The featured combat kit is undead ionic rush, and its attack source is undead ionic rush outside firearm marksmanship.", "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)"],
 "anime:Goku": ["no", "He fights with fists, ki blasts and a staff and never fires a firearm in combat."],
 "anime:Goku|Great Ape": ["no", "He fights with fists, ki blasts and a staff and never fires a firearm in combat."],
 "anime:Goku|Super Saiyan": ["no", "He fights with fists, ki blasts and a staff and never fires a firearm in combat."],
 "anime:Goku|Super Saiyan 4": ["no", "He fights with fists, ki blasts and a staff and never fires a firearm in combat."],
 "anime:Goku|Super Saiyan Blue": ["no", "He fights with fists, ki blasts and a staff and never fires a firearm in combat."],
 "anime:Goku|Ultra Instinct": ["no", "He fights with fists, ki blasts and a staff and never fires a firearm in combat."],
 "anime:Frieza": ["no", "He fires Death Beams from his fingertip, a power of his own body, and never shoots a handheld gun."],
 "anime:Frieza|Golden Frieza": ["no", "He fires Death Beams from his fingertip, a power of his own body, and never shoots a handheld gun."],
 "anime:Frieza|Black Frieza": ["no", "He fires Death Beams from his fingertip, a power of his own body, and never shoots a handheld gun."],
 "anime:Piccolo": ["no", "He fires ki from his fingers and never uses a firearm."],
 "anime:Piccolo|Orange Piccolo": ["no", "He fires ki from his fingers and never uses a firearm."],
 "anime:Hit": ["no", "He kills with his hands and time technique, never a firearm."],
 "anime:Shenron": ["no", "A wish-granting dragon who never takes part in a fight, so he never fires a gun."],
 "anime:Saitama": ["no", "He fights only with his fists and never fires a gun in any battle."],
 "anime:Satoru Gojo": ["no", "He fights with cursed techniques and his fists and never fires a gun."],
 "anime:Ichigo Kurosaki": ["no", "He fights with his sword Zangetsu and never fires a gun."],
 "anime:Ichigo Kurosaki|Bankai (Tensa Zangetsu)": ["no", "He fights with his sword Zangetsu and never fires a gun."],
 "anime:Ichigo Kurosaki|Vasto Lorde Ichigo": ["no", "He fights with his sword Zangetsu and never fires a gun."],
 "anime:Ichigo Kurosaki|Mugetsu (Final Getsuga Tenshō)": ["no", "He fights with his sword Zangetsu and never fires a gun."],
 "anime:Tobi (Obito Uchiha)": ["no", "Naruto's ninja world has no firearms, and he fights with ninjutsu and a war fan."],
 "anime:Tobi (Obito Uchiha)|Ten-Tails Jinchūriki Obito": ["no", "Naruto's ninja world has no firearms, and he fights with ninjutsu and a war fan."],
 "anime:Jinbe": ["no", "He fights bare-handed with Fish-Man Karate and never fires a gun."],
 "anime:Koro-sensei": ["no", "He dodges students' guns but fires none himself."],
 "anime:Doraemon": ["no", "His Air Cannon is worn on his arm like a tube; he fights with gadgets rather than a gun."]
};
})(typeof window!=='undefined'?window:globalThis);
