/* Roster-wide audit for the "undead" Campaign challenge. Standard: docs/campaign-audited-challenges.md.
   Record per identity ('pool:Name' or 'pool:Name|Form'): ['yes', feat naming its depiction, https source] or ['no', reason].
   The challenge stays out of the rotation until every live identity has a record
   (check with: node tools/campaign-audited-challenges.cjs). */
(function(root){
'use strict';
(root.DA_CAMPAIGN_TAG_AUDITS=root.DA_CAMPAIGN_TAG_AUDITS||{})['undead']={
 "mcu:Blade": ["no", "An adult male living dhampir with enhanced physiology at human scale. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://www.mightyavengers.net/glossary/characters/blade"],
 "actionmovies:Connor MacLeod": ["no", "An adult male human-scale Immortal who revives from fatal wounds short of decapitation. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://catalog.afi.com/Film/57357-"],
 "mcu:Vulcan": ["no", "An adult male, human-scale mutant with an Omega energy-manipulation mutation. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://uncannyxmen.net/characters/vulcan"],
 "mcu:Surtur": ["no", "An ancient male Fire Giant whose ordinary depiction far exceeds the Giants threshold. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://marvel.fandom.com/wiki/Surtur_(Earth-616)"],
 "dc:Kilowog": ["no", "An adult male Bolovaxian, 8 ft 3 in, with innate strength and stamina. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://dc.fandom.com/wiki/Kilowog_(New_Earth)"],
 "mcu:Gladiator (Marvel)": ["no", "An adult male Strontian who stands 6 ft 6 in and has extraordinarily dense musculature. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://uncannyxmen.net/characters/gladiator"],
 "mcu:Wonder Man": ["no", "An adult male human-scale ionic mutate with superhuman strength and durability. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Blade|Switchblade": ["no", "An adult male living dhampir with enhanced physiology at human scale. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/"],
 "mcu:Blade|Varnae-Possessed Blade": ["yes", "Blood Hunt #5: the First Vampire animates and controls Blade’s body as a vampiric vessel.", "https://marvel.fandom.com/wiki/Blood_Hunt"],
 "mcu:Blade|Blade Knight": ["no", "An adult male living dhampir with enhanced physiology at human scale. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/"],
 "actionmovies:Connor MacLeod|Dark Quickening": ["no", "An adult male human-scale Immortal who revives from fatal wounds short of decapitation. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://highlander.fandom.com/wiki/Highlander_(comics)"],
 "actionmovies:Connor MacLeod|Winner of the Prize": ["no", "An adult male at human scale whose Prize grants psychic awareness after his Immortality ends. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://www.imdb.com/title/tt0091203/plotsummary/"],
 "actionmovies:Connor MacLeod|Sorcerer’s Quickening": ["no", "An adult male human-scale Immortal who revives from fatal wounds short of decapitation. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://www.imdb.com/title/tt0110027/faq/"],
 "mcu:Vulcan|Kid Vulcan": ["no", "A male teenage mutant with young, human-scale physiology and developing energy output. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://www.mightyavengers.net/character-related-topics/death-chart-events"],
 "mcu:Surtur|Eternal Flame Surtur": ["no", "The male fire demon restored to enormous size by Loki’s use of the Eternal Flame. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://avengers.toys/encyclopedia/characters/surtur/"],
 "dc:Kilowog|Dark Lantern": ["yes", "In Green Lantern: Legacy the Brotherhood summons the dead Kilowog as the Dark Lantern.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame"],
 "mcu:Gladiator (Marvel)|Captain Universe Gladiator": ["no", "An adult male Strontian who stands 6 ft 6 in and has extraordinarily dense musculature. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://uncannyxmen.net/characters/gladiator/biography/page/0/1"],
 "mcu:Wonder Man|Pure Ionic Wonder Man": ["no", "An adult male appearing as a human-sized ionic-energy manifestation. The featured identity’s power comes from its living or energy-based state, separate from a corpse raised as undead.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Wonder Man|Zombie Wonder Man": ["yes", "The Earth-2149 Simon Williams is the zombified Avenger in the Castle Doomstadt attack.", "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)"],
 "anime:Goku": ["no", "He died twice and trained in Other World while dead, but each time he came back to life as a living person, which the standard excludes."],
 "anime:Goku|Great Ape": ["no", "He died twice and trained in Other World while dead, but each time he came back to life as a living person, which the standard excludes."],
 "anime:Goku|Super Saiyan": ["no", "He died twice and trained in Other World while dead, but each time he came back to life as a living person, which the standard excludes."],
 "anime:Goku|Super Saiyan 4": ["no", "He died twice and trained in Other World while dead, but each time he came back to life as a living person, which the standard excludes."],
 "anime:Goku|Super Saiyan Blue": ["no", "He died twice and trained in Other World while dead, but each time he came back to life as a living person, which the standard excludes."],
 "anime:Goku|Ultra Instinct": ["no", "He died twice and trained in Other World while dead, but each time he came back to life as a living person, which the standard excludes."],
 "anime:Frieza": ["no", "He was sent to Hell and brought back to life by the Dragon Balls as a living tyrant, which the standard excludes."],
 "anime:Frieza|Golden Frieza": ["no", "He was sent to Hell and brought back to life by the Dragon Balls as a living tyrant, which the standard excludes."],
 "anime:Frieza|Black Frieza": ["no", "He was sent to Hell and brought back to life by the Dragon Balls as a living tyrant, which the standard excludes."],
 "anime:Piccolo": ["no", "He died in the Saiyan saga and was wished back to life as a living Namekian."],
 "anime:Piccolo|Orange Piccolo": ["no", "He died in the Saiyan saga and was wished back to life as a living Namekian."],
 "anime:Hit": ["no", "A living assassin; he has not died and returned as a spirit."],
 "anime:Shenron": ["no", "He is a living magical dragon, though he can revive the dead."],
 "anime:Saitama": ["no", "A living human hero who has never died; he is famously hard to even injure."],
 "anime:Satoru Gojo": ["no", "Killed by Sukuna and not brought back as a spirit or undead."],
 "anime:Ichigo Kurosaki": ["no", "A living human with Soul Reaper powers; he is not a dead spirit."],
 "anime:Ichigo Kurosaki|Bankai (Tensa Zangetsu)": ["no", "A living human with Soul Reaper powers; he is not a dead spirit."],
 "anime:Ichigo Kurosaki|Vasto Lorde Ichigo": ["no", "A living boy overtaken by his inner Hollow; he was restored by Orihime, not a dead spirit."],
 "anime:Ichigo Kurosaki|Mugetsu (Final Getsuga Tenshō)": ["no", "A living human with Soul Reaper powers; he is not a dead spirit."],
 "anime:Tobi (Obito Uchiha)": ["no", "He was believed dead but survived; he did not come back as a spirit."],
 "anime:Tobi (Obito Uchiha)|Ten-Tails Jinchūriki Obito": ["no", "He was believed dead but survived; he did not come back as a spirit."],
 "anime:Jinbe": ["no", "A living Fish-Man warrior who has never died."],
 "anime:Koro-sensei": ["no", "A living tentacled being for the whole school year, not a ghost or undead."],
 "anime:Doraemon": ["no", "A working robot, not a ghost or undead creature."]
};
})(typeof window!=='undefined'?window:globalThis);
