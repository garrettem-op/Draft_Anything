/* Roster-wide audit for the "martial-arts" Campaign challenge. Standard: docs/campaign-audited-challenges.md.
   Record per identity ('pool:Name' or 'pool:Name|Form'): ['yes', feat naming its depiction, https source] or ['no', reason].
   The challenge stays out of the rotation until every live identity has a record
   (check with: node tools/campaign-audited-challenges.cjs). */
(function(root){
'use strict';
(root.DA_CAMPAIGN_TAG_AUDITS=root.DA_CAMPAIGN_TAG_AUDITS||{})['martial-arts']={
 "mcu:Blade": ["yes", "The Earth-616 Abilities section identifies his extensive unarmed martial training in addition to swordsmanship.", "https://marvel.fandom.com/wiki/Eric_Brooks_(Earth-616)"],
 "actionmovies:Connor MacLeod": ["no", "The featured skill is close-range swordsmanship and immortal recovery, with the quickening transferring after a duel. This record represents weapon dueling, superhuman brawling or directed power outside a taught unarmed style.", "https://catalog.afi.com/Film/57357-"],
 "mcu:Vulcan": ["no", "The featured skill is concussive energy, discharges of light, heat and electricity, shielding and absorption. This record represents weapon dueling, superhuman brawling or directed power outside a taught unarmed style.", "https://uncannyxmen.net/characters/vulcan"],
 "mcu:Surtur": ["no", "The featured skill is living flame, arcane travel, physical might and the forged twilight sword. This record represents weapon dueling, superhuman brawling or directed power outside a taught unarmed style.", "https://marvel.fandom.com/wiki/Surtur_(Earth-616)"],
 "dc:Kilowog": ["no", "The featured skill is will-shaped hard-light offense and shields driven by a corps ring and backed by bolovaxian strength. This record represents weapon dueling, superhuman brawling or directed power outside a taught unarmed style.", "https://dc.fandom.com/wiki/Kilowog_(New_Earth)"],
 "mcu:Gladiator (Marvel)": ["no", "The featured skill is confidence-sensitive strontian force, flight, focused heat vision and freezing breath. This record represents weapon dueling, superhuman brawling or directed power outside a taught unarmed style.", "https://uncannyxmen.net/characters/gladiator"],
 "mcu:Wonder Man": ["no", "The featured skill is ionic augmentation and super-strength with early jet-assisted flight. This record represents weapon dueling, superhuman brawling or directed power outside a taught unarmed style.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Blade|Switchblade": ["yes", "The Earth-616 Abilities section identifies his extensive unarmed martial training in addition to swordsmanship.", "https://marvel.fandom.com/wiki/Eric_Brooks_(Earth-616)"],
 "mcu:Blade|Varnae-Possessed Blade": ["yes", "The Earth-616 Abilities section identifies his extensive unarmed martial training in addition to swordsmanship.", "https://marvel.fandom.com/wiki/Eric_Brooks_(Earth-616)"],
 "mcu:Blade|Blade Knight": ["yes", "The Earth-616 Abilities section identifies his extensive unarmed martial training in addition to swordsmanship.", "https://marvel.fandom.com/wiki/Eric_Brooks_(Earth-616)"],
 "actionmovies:Connor MacLeod|Dark Quickening": ["no", "The featured skill is dark quickening sword frenzy. This record represents weapon dueling, superhuman brawling or directed power outside a taught unarmed style.", "https://highlander.fandom.com/wiki/Highlander_(comics)"],
 "actionmovies:Connor MacLeod|Winner of the Prize": ["no", "The featured skill is swordsmanship with prize awareness. This record represents weapon dueling, superhuman brawling or directed power outside a taught unarmed style.", "https://www.imdb.com/title/tt0091203/plotsummary/"],
 "actionmovies:Connor MacLeod|Sorcerer’s Quickening": ["no", "The featured skill is inherited illusion sorcery paired with centuries of sword dueling. This record represents weapon dueling, superhuman brawling or directed power outside a taught unarmed style.", "https://www.imdb.com/title/tt0110027/faq/"],
 "mcu:Vulcan|Kid Vulcan": ["no", "The featured skill is trainee energy burst. This record represents weapon dueling, superhuman brawling or directed power outside a taught unarmed style.", "https://www.mightyavengers.net/character-related-topics/death-chart-events"],
 "mcu:Surtur|Eternal Flame Surtur": ["no", "The featured skill is ragnarok sword slam. This record represents weapon dueling, superhuman brawling or directed power outside a taught unarmed style.", "https://avengers.toys/encyclopedia/characters/surtur/"],
 "dc:Kilowog|Dark Lantern": ["no", "The featured skill is dark lantern’s revenge. This record represents weapon dueling, superhuman brawling or directed power outside a taught unarmed style.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame"],
 "mcu:Gladiator (Marvel)|Captain Universe Gladiator": ["no", "The featured skill is temporary uni-power augmentation and high-speed interception. This record represents weapon dueling, superhuman brawling or directed power outside a taught unarmed style.", "https://uncannyxmen.net/characters/gladiator/biography/page/0/1"],
 "mcu:Wonder Man|Pure Ionic Wonder Man": ["no", "The featured skill is ionic energy discharge. This record represents weapon dueling, superhuman brawling or directed power outside a taught unarmed style.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Wonder Man|Zombie Wonder Man": ["no", "The featured skill is undead ionic rush. This record represents weapon dueling, superhuman brawling or directed power outside a taught unarmed style.", "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)"],
 "anime:Goku": ["yes", "Trained under Master Roshi in the Turtle School and under King Kai, he won the 23rd World Martial Arts Tournament (Dragon Ball ch. 194).", "https://en.wikipedia.org/wiki/Goku"],
 "anime:Goku|Great Ape": ["no", "A mindless rampaging ape that smashes whatever is near; none of Goku's martial arts training shows in this form."],
 "anime:Goku|Super Saiyan": ["yes", "Trained under Master Roshi in the Turtle School and under King Kai, he won the 23rd World Martial Arts Tournament (Dragon Ball ch. 194).", "https://en.wikipedia.org/wiki/Goku"],
 "anime:Goku|Super Saiyan 4": ["yes", "Trained under Master Roshi in the Turtle School and under King Kai, he won the 23rd World Martial Arts Tournament (Dragon Ball ch. 194).", "https://en.wikipedia.org/wiki/Goku"],
 "anime:Goku|Super Saiyan Blue": ["yes", "Trained under Master Roshi in the Turtle School and under King Kai, he won the 23rd World Martial Arts Tournament (Dragon Ball ch. 194).", "https://en.wikipedia.org/wiki/Goku"],
 "anime:Goku|Ultra Instinct": ["yes", "Trained under Master Roshi in the Turtle School and under King Kai, he won the 23rd World Martial Arts Tournament (Dragon Ball ch. 194).", "https://en.wikipedia.org/wiki/Goku"],
 "anime:Frieza": ["no", "He had never trained before Resurrection 'F', relying on raw talent and power rather than a martial art."],
 "anime:Frieza|Golden Frieza": ["no", "He had never trained before Resurrection 'F', relying on raw talent and power rather than a martial art."],
 "anime:Frieza|Black Frieza": ["no", "He had never trained before Resurrection 'F', relying on raw talent and power rather than a martial art."],
 "anime:Piccolo": ["yes", "A trained martial artist who reached the 23rd World Martial Arts Tournament final against Goku and trained Gohan (Dragon Ball ch. 186-194).", "https://en.wikipedia.org/wiki/Piccolo_(Dragon_Ball)"],
 "anime:Piccolo|Orange Piccolo": ["yes", "A trained martial artist who reached the 23rd World Martial Arts Tournament final against Goku and trained Gohan (Dragon Ball ch. 186-194).", "https://en.wikipedia.org/wiki/Piccolo_(Dragon_Ball)"],
 "anime:Hit": ["yes", "A master of assassination combat and pressure-point strikes who beat Frieza and Vegeta in the Universe 6 vs 7 tournament (Dragon Ball Super ep. 37-38).", "https://dragonball.fandom.com/wiki/Hit"],
 "anime:Shenron": ["no", "A wish-granting dragon who never fights at all."],
 "anime:Saitama": ["no", "He trained by exercise, not in any martial art, and wins with pure strength punches; he leaves Bang's dojo lessons to others."],
 "anime:Satoru Gojo": ["yes", "A trained jujutsu fighter whose close-quarters hand-to-hand traded blows with Sukuna in the Shinjuku Showdown (Jujutsu Kaisen ch. 225-226).", "https://jujutsu-kaisen.fandom.com/wiki/Satoru_Gojo"],
 "anime:Ichigo Kurosaki": ["no", "A street fighter turned swordsman; his fights are sword duels rather than a trained martial art."],
 "anime:Ichigo Kurosaki|Bankai (Tensa Zangetsu)": ["no", "A street fighter turned swordsman; his fights are sword duels rather than a trained martial art."],
 "anime:Ichigo Kurosaki|Vasto Lorde Ichigo": ["no", "A street fighter turned swordsman; his fights are sword duels rather than a trained martial art."],
 "anime:Ichigo Kurosaki|Mugetsu (Final Getsuga Tenshō)": ["no", "A street fighter turned swordsman; his fights are sword duels rather than a trained martial art."],
 "anime:Tobi (Obito Uchiha)": ["yes", "An academy-trained shinobi who fights Minato with taijutsu and chained strikes on the night of the Nine-Tails (Naruto ch. 501-503).", "https://naruto.fandom.com/wiki/Obito_Uchiha"],
 "anime:Tobi (Obito Uchiha)|Ten-Tails Jinchūriki Obito": ["no", "As the jinchūriki he fights with Truth-Seeking Balls and raw power rather than taijutsu."],
 "anime:Jinbe": ["yes", "A master of Fish-Man Karate and Fish-Man Jujutsu, who used them against Who's-Who at Onigashima (One Piece ch. 1023-1024).", "https://onepiece.fandom.com/wiki/Fish-Man_Karate"],
 "anime:Koro-sensei": ["yes", "As the Reaper he was the world's top assassin, trained in killing techniques he later teaches Class 3-E (Assassination Classroom ch. 137-140).", "https://en.wikipedia.org/wiki/Koro-sensei"],
 "anime:Doraemon": ["no", "A clumsy robot cat with no martial arts training."]
};
})(typeof window!=='undefined'?window:globalThis);
