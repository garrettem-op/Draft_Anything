/* Roster-wide audit for the "archer" Campaign challenge. Standard: docs/campaign-audited-challenges.md.
   Record per identity ('pool:Name' or 'pool:Name|Form'): ['yes', feat naming its depiction, https source] or ['no', reason].
   The challenge stays out of the rotation until every live identity has a record
   (check with: node tools/campaign-audited-challenges.cjs). */
(function(root){
'use strict';
(root.DA_CAMPAIGN_TAG_AUDITS=root.DA_CAMPAIGN_TAG_AUDITS||{})['archer']={
 "mcu:Blade": ["no", "The documented ranged method is dhampir senses and recovery, close-range blade skill, firearms and the bionic hand. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://www.mightyavengers.net/glossary/characters/blade"],
 "actionmovies:Connor MacLeod": ["no", "The documented ranged method is close-range swordsmanship and immortal recovery, with the quickening transferring after a duel. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://catalog.afi.com/Film/57357-"],
 "mcu:Vulcan": ["no", "The documented ranged method is concussive energy, discharges of light, heat and electricity, shielding and absorption. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://uncannyxmen.net/characters/vulcan"],
 "mcu:Surtur": ["no", "The documented ranged method is living flame, arcane travel, physical might and the forged twilight sword. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://marvel.fandom.com/wiki/Surtur_(Earth-616)"],
 "dc:Kilowog": ["no", "The documented ranged method is will-shaped hard-light offense and shields driven by a corps ring and backed by bolovaxian strength. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://dc.fandom.com/wiki/Kilowog_(New_Earth)"],
 "mcu:Gladiator (Marvel)": ["no", "The documented ranged method is confidence-sensitive strontian force, flight, focused heat vision and freezing breath. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://uncannyxmen.net/characters/gladiator"],
 "mcu:Wonder Man": ["no", "The documented ranged method is ionic augmentation and super-strength with early jet-assisted flight. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Blade|Switchblade": ["no", "The documented ranged method is darkhold-enabled absorption and physical attacks against the supernatural. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/"],
 "mcu:Blade|Varnae-Possessed Blade": ["no", "The documented ranged method is vampiric sorcery, a ritual with the living darkhold, and the bloodcoven offensive. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://marvel.fandom.com/wiki/Blood_Hunt"],
 "mcu:Blade|Blade Knight": ["no", "The documented ranged method is sword and crescent weapons backed by khonshu’s avatar mantle. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/"],
 "actionmovies:Connor MacLeod|Dark Quickening": ["no", "The documented ranged method is dark quickening sword frenzy. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://highlander.fandom.com/wiki/Highlander_(comics)"],
 "actionmovies:Connor MacLeod|Winner of the Prize": ["no", "The documented ranged method is swordsmanship with prize awareness. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://www.imdb.com/title/tt0091203/plotsummary/"],
 "actionmovies:Connor MacLeod|Sorcerer’s Quickening": ["no", "The documented ranged method is inherited illusion sorcery paired with centuries of sword dueling. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://www.imdb.com/title/tt0110027/faq/"],
 "mcu:Vulcan|Kid Vulcan": ["no", "The documented ranged method is trainee energy burst. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://www.mightyavengers.net/character-related-topics/death-chart-events"],
 "mcu:Surtur|Eternal Flame Surtur": ["no", "The documented ranged method is ragnarok sword slam. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://avengers.toys/encyclopedia/characters/surtur/"],
 "dc:Kilowog|Dark Lantern": ["no", "The documented ranged method is dark lantern’s revenge. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame"],
 "mcu:Gladiator (Marvel)|Captain Universe Gladiator": ["no", "The documented ranged method is temporary uni-power augmentation and high-speed interception. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://uncannyxmen.net/characters/gladiator/biography/page/0/1"],
 "mcu:Wonder Man|Pure Ionic Wonder Man": ["no", "The documented ranged method is ionic energy discharge. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"],
 "mcu:Wonder Man|Zombie Wonder Man": ["no", "The documented ranged method is undead ionic rush. The featured attack uses the character’s own kit outside bow-and-arrow archery.", "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)"],
 "anime:Goku": ["no", "A bare-handed martial artist whose only weapon is the Power Pole staff; he never uses a bow."],
 "anime:Goku|Great Ape": ["no", "A bare-handed martial artist whose only weapon is the Power Pole staff; he never uses a bow."],
 "anime:Goku|Super Saiyan": ["no", "A bare-handed martial artist whose only weapon is the Power Pole staff; he never uses a bow."],
 "anime:Goku|Super Saiyan 4": ["no", "A bare-handed martial artist whose only weapon is the Power Pole staff; he never uses a bow."],
 "anime:Goku|Super Saiyan Blue": ["no", "A bare-handed martial artist whose only weapon is the Power Pole staff; he never uses a bow."],
 "anime:Goku|Ultra Instinct": ["no", "A bare-handed martial artist whose only weapon is the Power Pole staff; he never uses a bow."],
 "anime:Frieza": ["no", "A ki-beam fighter who never uses a bow or crossbow."],
 "anime:Frieza|Golden Frieza": ["no", "A ki-beam fighter who never uses a bow or crossbow."],
 "anime:Frieza|Black Frieza": ["no", "A ki-beam fighter who never uses a bow or crossbow."],
 "anime:Piccolo": ["no", "He never uses a bow; his ranged attacks are ki beams."],
 "anime:Piccolo|Orange Piccolo": ["no", "He never uses a bow; his ranged attacks are ki beams."],
 "anime:Hit": ["no", "Bare-handed assassin; no bow appears in his fights."],
 "anime:Shenron": ["no", "A wish-granting dragon who never takes part in a fight, so he never uses a bow or crossbow."],
 "anime:Saitama": ["no", "He fights only with his fists and never uses a bow or crossbow in any battle."],
 "anime:Satoru Gojo": ["no", "No bow; his ranged attacks are Red and Purple."],
 "anime:Ichigo Kurosaki": ["no", "He never uses a bow; that is Uryū Ishida's Quincy power."],
 "anime:Ichigo Kurosaki|Bankai (Tensa Zangetsu)": ["no", "He never uses a bow; that is Uryū Ishida's Quincy power."],
 "anime:Ichigo Kurosaki|Vasto Lorde Ichigo": ["no", "He never uses a bow; that is Uryū Ishida's Quincy power."],
 "anime:Ichigo Kurosaki|Mugetsu (Final Getsuga Tenshō)": ["no", "He never uses a bow; that is Uryū Ishida's Quincy power."],
 "anime:Tobi (Obito Uchiha)": ["no", "He fights with ninjutsu, a war fan and chains and never uses a bow."],
 "anime:Tobi (Obito Uchiha)|Ten-Tails Jinchūriki Obito": ["no", "He fights with ninjutsu, a war fan and chains and never uses a bow."],
 "anime:Jinbe": ["no", "He fights bare-handed with Fish-Man Karate and never uses a bow."],
 "anime:Koro-sensei": ["no", "He fights with tentacles and speed and never uses a bow."],
 "anime:Doraemon": ["no", "He fights with gadgets from his pocket and never uses a bow."]
};
})(typeof window!=='undefined'?window:globalThis);
