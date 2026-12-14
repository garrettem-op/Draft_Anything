/* Roster-wide audit for the "animal" Campaign challenge. Standard: docs/campaign-audited-challenges.md.
   Record per identity ('pool:Name' or 'pool:Name|Form'): ['yes', feat naming its depiction, https source] or ['no', reason].
   The challenge stays out of the rotation until every live identity has a record
   (check with: node tools/campaign-audited-challenges.cjs). */
(function(root){
'use strict';
(root.DA_CAMPAIGN_TAG_AUDITS=root.DA_CAMPAIGN_TAG_AUDITS||{})['animal']={
 "mcu:Blade": ["no", "An adult male living dhampir with enhanced physiology at human scale. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://www.mightyavengers.net/glossary/characters/blade"],
 "actionmovies:Connor MacLeod": ["no", "An adult male human-scale Immortal who revives from fatal wounds short of decapitation. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://catalog.afi.com/Film/57357-"],
 "mcu:Vulcan": ["no", "An adult male, human-scale mutant with an Omega energy-manipulation mutation. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://uncannyxmen.net/characters/vulcan"],
 "mcu:Surtur": ["no", "An ancient male Fire Giant whose ordinary depiction far exceeds the Giants threshold. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://marvel.fandom.com/wiki/Surtur_(Earth-616)"],
 "dc:Kilowog": ["no", "An adult male Bolovaxian, 8 ft 3 in, with innate strength and stamina. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://dc.fandom.com/wiki/Kilowog_(New_Earth)"],
 "mcu:Gladiator (Marvel)": ["no", "An adult male Strontian who stands 6 ft 6 in and has extraordinarily dense musculature. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://uncannyxmen.net/characters/gladiator"],
 "mcu:Wonder Man": ["no", "An adult male human-scale ionic mutate with superhuman strength and durability. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Blade|Switchblade": ["no", "An adult male living dhampir with enhanced physiology at human scale. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/"],
 "mcu:Blade|Varnae-Possessed Blade": ["no", "An adult male living dhampir with enhanced physiology at human scale. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://marvel.fandom.com/wiki/Blood_Hunt"],
 "mcu:Blade|Blade Knight": ["no", "An adult male living dhampir with enhanced physiology at human scale. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/"],
 "actionmovies:Connor MacLeod|Dark Quickening": ["no", "An adult male human-scale Immortal who revives from fatal wounds short of decapitation. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://highlander.fandom.com/wiki/Highlander_(comics)"],
 "actionmovies:Connor MacLeod|Winner of the Prize": ["no", "An adult male at human scale whose Prize grants psychic awareness after his Immortality ends. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://www.imdb.com/title/tt0091203/plotsummary/"],
 "actionmovies:Connor MacLeod|Sorcerer’s Quickening": ["no", "An adult male human-scale Immortal who revives from fatal wounds short of decapitation. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://www.imdb.com/title/tt0110027/faq/"],
 "mcu:Vulcan|Kid Vulcan": ["no", "A male teenage mutant with young, human-scale physiology and developing energy output. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://www.mightyavengers.net/character-related-topics/death-chart-events"],
 "mcu:Surtur|Eternal Flame Surtur": ["no", "The male fire demon restored to enormous size by Loki’s use of the Eternal Flame. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://avengers.toys/encyclopedia/characters/surtur/"],
 "dc:Kilowog|Dark Lantern": ["no", "The adult male Bolovaxian’s reanimated spirit, conjured in his giant outline. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame"],
 "mcu:Gladiator (Marvel)|Captain Universe Gladiator": ["no", "An adult male Strontian who stands 6 ft 6 in and has extraordinarily dense musculature. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://uncannyxmen.net/characters/gladiator/biography/page/0/1"],
 "mcu:Wonder Man|Pure Ionic Wonder Man": ["no", "An adult male appearing as a human-sized ionic-energy manifestation. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Wonder Man|Zombie Wonder Man": ["no", "An adult male human-scale ionic mutate reanimated by the Marvel Zombies infection. The fighter retains a sapient humanoid identity rather than an animal body or animal transformation.", "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)"],
 "anime:Goku": ["no", "The roster Goku is a humanoid Saiyan who lost his tail as a boy; his Great Ape transformation is cataloged as its own form."],
 "anime:Goku|Great Ape": ["yes", "Goku turns into a giant ape under the full moon at Pilaf's castle (Dragon Ball ch. 21-23).", "https://dragonball.fandom.com/wiki/Great_Ape"],
 "anime:Goku|Super Saiyan": ["no", "The roster Goku is a humanoid Saiyan who lost his tail as a boy; his Great Ape transformation is cataloged as its own form."],
 "anime:Goku|Super Saiyan 4": ["no", "The roster Goku is a humanoid Saiyan who lost his tail as a boy; his Great Ape transformation is cataloged as its own form."],
 "anime:Goku|Super Saiyan Blue": ["no", "The roster Goku is a humanoid Saiyan who lost his tail as a boy; his Great Ape transformation is cataloged as its own form."],
 "anime:Goku|Ultra Instinct": ["no", "The roster Goku is a humanoid Saiyan who lost his tail as a boy; his Great Ape transformation is cataloged as its own form."],
 "anime:Frieza": ["no", "He is a humanoid alien of his own race, not an animal or animal hybrid."],
 "anime:Frieza|Golden Frieza": ["no", "He is a humanoid alien of his own race, not an animal or animal hybrid."],
 "anime:Frieza|Black Frieza": ["no", "He is a humanoid alien of his own race, not an animal or animal hybrid."],
 "anime:Piccolo": ["no", "A humanoid Namekian alien, not an animal or animal hybrid."],
 "anime:Piccolo|Orange Piccolo": ["no", "A humanoid Namekian alien, not an animal or animal hybrid."],
 "anime:Hit": ["no", "A humanoid alien, not an animal or hybrid."],
 "anime:Shenron": ["yes", "A fantastical serpent dragon summoned by the Dragon Balls (Dragon Ball Wiki: Shenron).", "https://dragonball.fandom.com/wiki/Shenron"],
 "anime:Saitama": ["no", "A human being with no animal traits or animal transformation."],
 "anime:Satoru Gojo": ["no", "A human sorcerer with no animal traits or animal transformation."],
 "anime:Ichigo Kurosaki": ["no", "A human with Soul Reaper, Hollow and Quincy powers; even his Hollow forms are not animals."],
 "anime:Ichigo Kurosaki|Bankai (Tensa Zangetsu)": ["no", "A human with Soul Reaper, Hollow and Quincy powers; even his Hollow forms are not animals."],
 "anime:Ichigo Kurosaki|Vasto Lorde Ichigo": ["no", "A human with Soul Reaper, Hollow and Quincy powers; even his Hollow forms are not animals."],
 "anime:Ichigo Kurosaki|Mugetsu (Final Getsuga Tenshō)": ["no", "A human with Soul Reaper, Hollow and Quincy powers; even his Hollow forms are not animals."],
 "anime:Tobi (Obito Uchiha)": ["no", "A human ninja with no animal traits or animal transformation."],
 "anime:Tobi (Obito Uchiha)|Ten-Tails Jinchūriki Obito": ["no", "A human ninja with no animal traits or animal transformation."],
 "anime:Jinbe": ["yes", "A whale shark Fish-Man, half human and half whale shark (One Piece Wiki: Jinbe).", "https://onepiece.fandom.com/wiki/Jinbe"],
 "anime:Koro-sensei": ["yes", "A tentacled, octopus-like creature after the antimatter experiment (Wikipedia: Koro-sensei).", "https://en.wikipedia.org/wiki/Koro-sensei"],
 "anime:Doraemon": ["no", "A robot made to look like a cat, a machine rather than an animal."]
};
})(typeof window!=='undefined'?window:globalThis);
