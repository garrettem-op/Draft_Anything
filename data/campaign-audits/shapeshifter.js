/* Roster-wide audit for the "shapeshifter" Campaign challenge. Standard: docs/campaign-audited-challenges.md.
   Record per identity ('pool:Name' or 'pool:Name|Form'): ['yes', feat naming its depiction, https source] or ['no', reason].
   The challenge stays out of the rotation until every live identity has a record
   (check with: node tools/campaign-audited-challenges.cjs). */
(function(root){
'use strict';
(root.DA_CAMPAIGN_TAG_AUDITS=root.DA_CAMPAIGN_TAG_AUDITS||{})['shapeshifter']={
 "mcu:Blade": ["no", "An adult male living dhampir with enhanced physiology at human scale. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://www.mightyavengers.net/glossary/characters/blade"],
 "actionmovies:Connor MacLeod": ["no", "An adult male human-scale Immortal who revives from fatal wounds short of decapitation. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://catalog.afi.com/Film/57357-"],
 "mcu:Vulcan": ["no", "An adult male, human-scale mutant with an Omega energy-manipulation mutation. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://uncannyxmen.net/characters/vulcan"],
 "mcu:Surtur": ["yes", "His Earth-616 Powers entry documents changing appearance and body shape, separately from size change.", "https://marvel.fandom.com/wiki/Surtur_(Earth-616)"],
 "dc:Kilowog": ["no", "An adult male Bolovaxian, 8 ft 3 in, with innate strength and stamina. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://dc.fandom.com/wiki/Kilowog_(New_Earth)"],
 "mcu:Gladiator (Marvel)": ["no", "An adult male Strontian who stands 6 ft 6 in and has extraordinarily dense musculature. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://uncannyxmen.net/characters/gladiator"],
 "mcu:Wonder Man": ["no", "An adult male human-scale ionic mutate with superhuman strength and durability. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Blade|Switchblade": ["no", "An adult male living dhampir with enhanced physiology at human scale. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/"],
 "mcu:Blade|Varnae-Possessed Blade": ["no", "An adult male living dhampir with enhanced physiology at human scale. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://marvel.fandom.com/wiki/Blood_Hunt"],
 "mcu:Blade|Blade Knight": ["no", "An adult male living dhampir with enhanced physiology at human scale. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/"],
 "actionmovies:Connor MacLeod|Dark Quickening": ["no", "An adult male human-scale Immortal who revives from fatal wounds short of decapitation. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://highlander.fandom.com/wiki/Highlander_(comics)"],
 "actionmovies:Connor MacLeod|Winner of the Prize": ["no", "An adult male at human scale whose Prize grants psychic awareness after his Immortality ends. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://www.imdb.com/title/tt0091203/plotsummary/"],
 "actionmovies:Connor MacLeod|Sorcerer’s Quickening": ["no", "An adult male human-scale Immortal who revives from fatal wounds short of decapitation. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://www.imdb.com/title/tt0110027/faq/"],
 "mcu:Vulcan|Kid Vulcan": ["no", "A male teenage mutant with young, human-scale physiology and developing energy output. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://www.mightyavengers.net/character-related-topics/death-chart-events"],
 "mcu:Surtur|Eternal Flame Surtur": ["no", "The male fire demon restored to enormous size by Loki’s use of the Eternal Flame. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://avengers.toys/encyclopedia/characters/surtur/"],
 "dc:Kilowog|Dark Lantern": ["no", "The adult male Bolovaxian’s reanimated spirit, conjured in his giant outline. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame"],
 "mcu:Gladiator (Marvel)|Captain Universe Gladiator": ["no", "An adult male Strontian who stands 6 ft 6 in and has extraordinarily dense musculature. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://uncannyxmen.net/characters/gladiator/biography/page/0/1"],
 "mcu:Wonder Man|Pure Ionic Wonder Man": ["no", "An adult male appearing as a human-sized ionic-energy manifestation. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Wonder Man|Zombie Wonder Man": ["no", "An adult male human-scale ionic mutate reanimated by the Marvel Zombies infection. Any glow, empowerment or costume here defines the portrayal itself without an in-combat bodily disguise or transformation.", "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)"],
 "anime:Goku": ["no", "His transformations are fixed Saiyan power-up forms of himself; he never becomes another person, creature or object."],
 "anime:Goku|Great Ape": ["no", "His transformations are fixed Saiyan power-up forms of himself; he never becomes another person, creature or object."],
 "anime:Goku|Super Saiyan": ["no", "His transformations are fixed Saiyan power-up forms of himself; he never becomes another person, creature or object."],
 "anime:Goku|Super Saiyan 4": ["no", "His transformations are fixed Saiyan power-up forms of himself; he never becomes another person, creature or object."],
 "anime:Goku|Super Saiyan Blue": ["no", "His transformations are fixed Saiyan power-up forms of himself; he never becomes another person, creature or object."],
 "anime:Goku|Ultra Instinct": ["no", "His transformations are fixed Saiyan power-up forms of himself; he never becomes another person, creature or object."],
 "anime:Frieza": ["no", "His transformations are his own fixed forms; he never takes the shape of other people or creatures."],
 "anime:Frieza|Golden Frieza": ["no", "His transformations are his own fixed forms; he never takes the shape of other people or creatures."],
 "anime:Frieza|Black Frieza": ["no", "His transformations are his own fixed forms; he never takes the shape of other people or creatures."],
 "anime:Piccolo": ["no", "He can grow and shrink and conjure clothes, but he never turns into another person, creature or object."],
 "anime:Piccolo|Orange Piccolo": ["no", "He can grow and shrink and conjure clothes, but he never turns into another person, creature or object."],
 "anime:Hit": ["no", "He keeps the same body; Time-Skip changes time, not his shape."],
 "anime:Shenron": ["no", "He turns back into the Dragon Balls after a wish but never takes the shape of a person or creature."],
 "anime:Saitama": ["no", "He keeps the same ordinary human body in every fight and never takes another shape."],
 "anime:Satoru Gojo": ["no", "He keeps his own body in every fight; Limitless changes space, not his shape."],
 "anime:Ichigo Kurosaki": ["no", "His Hollow forms change his own body; he never becomes another person, creature or object."],
 "anime:Ichigo Kurosaki|Bankai (Tensa Zangetsu)": ["no", "His Hollow forms change his own body; he never becomes another person, creature or object."],
 "anime:Ichigo Kurosaki|Vasto Lorde Ichigo": ["no", "His Hollow forms change his own body; he never becomes another person, creature or object."],
 "anime:Ichigo Kurosaki|Mugetsu (Final Getsuga Tenshō)": ["no", "His Hollow forms change his own body; he never becomes another person, creature or object."],
 "anime:Tobi (Obito Uchiha)": ["no", "He hides behind masks rather than changing shape."],
 "anime:Tobi (Obito Uchiha)|Ten-Tails Jinchūriki Obito": ["no", "He hides behind masks rather than changing shape."],
 "anime:Jinbe": ["no", "He keeps the same Fish-Man body; he has no Devil Fruit that changes his shape."],
 "anime:Koro-sensei": ["no", "He wears disguises and changes color, but stays the same creature."],
 "anime:Doraemon": ["no", "He uses gadgets to shrink or disguise, but stays himself."]
};
})(typeof window!=='undefined'?window:globalThis);
