'use strict';
/* Campaign tag dispositions: Spawn (Al Simmons, Image Comics) and his Armageddon Angel Form in the Video Games pool (2026-12-17, GMAN's request).
   Facts come from research/option-c/batches/claude-games-20261217-spawn.json. */
const { d, S } = require('./_helpers.cjs');

module.exports = { records: {
  "games:Spawn": {
    identity: "games:Spawn",
    continuity: "Spawn (Al Simmons) of Image Comics: the Spawn comic (1992-) and King Spawn (2021-), plus his guest appearances in Mortal Kombat 11 (2019) and Soulcalibur II (2003), all counted equally under the 2026-11-20 scope ruling; the roster version is the standard Hellspawn of the comics",
    sources: {
      b0: S("https://en.wikipedia.org/wiki/Spawn_(character)", "Spawn (Wikipedia): Al Simmons, a government assassin murdered and sent to Hell, deals with Malebolgia and returns five years later as a Hellspawn; powers include superhuman strength and durability, shapeshifting, demonic healing, teleportation, flight via the cape and necroplasm blasts; the K7-Leetha suit forms chains and a cape; exhausting his necroplasm returns him to Hell; Armageddon gives him an angelic form; Mammon offers him Hell's throne; guest fighter in Mortal Kombat 11 and Soulcalibur II."),
      b1: S("https://en.wikipedia.org/wiki/Malebolgia", "Malebolgia (Wikipedia): Spawn kills Malebolgia in Spawn #100, is offered the crown of the Eighth Circle and declines it, gaining greatly enhanced power."),
      b2: S("https://www.cbr.com/spawn-overpowered-90s-icon/", "CBR: Spawn phases and vanishes when caught stealing Jason Wynn's weapons, fires necroplasm blasts and breathes fire, heals severe and internal wounds, weighs over 400 pounds, is trained in weapons, hand-to-hand combat and several martial arts as a former mercenary, raises the dead and affects minds and souls; shrugged off a Batarang from Batman."),
      b3: S("https://www.cbr.com/spawns-cape-powers/", "CBR: the K7-Leetha symbiote shapeshifts for camouflage, lets him glide and fly with the cape, adds strength and durability and manifests spikes and chains."),
      b4: S("https://mortalkombat.fandom.com/wiki/Spawn", "Mortal Kombat Wiki: in Mortal Kombat 11 he fires Necro Blasts through his Hell Chains, summons Hellfire, fires submachine guns, glides on his cape, turns invisible with an amplified Hell Chain and teleports behind foes; bio as a Marine lieutenant colonel and CIA assassin."),
      b5: S("https://tvtropes.org/pmwiki/pmwiki.php/Comicbook/Spawn", "TV Tropes: Spawn is an undead soldier of Hell; he cures Terry's cancer with his power, kills Malebolgia with Angela's help but refuses his mantle, and in Armageddon fights Heaven and Hell and re-creates the world."),
      b6: S("https://www.gamesradar.com/spawn-marks-its-350th-issue-with-a-new-ruler-of-hell-and-big-changes-to-the-record-breaking-comics-status-quo", "GamesRadar: in Spawn #350 Nyx becomes Queen of Hell; Spawn never meant to rule and is banished from Hell."),
    },
    tags: {
      "flight": d("yes", "His living cape lets him glide and fly; Wikipedia lists flight via the cape and Mortal Kombat 11 gives him the Air Leetha Glide.", ["b0", "b3", "b4"]),
      "magic": d("yes", "His powers are Hell's necroplasm granted by Malebolgia, used for blasts, hellfire, conjuring and resurrection; the Mortal Kombat Wiki says the Leetha suit grants magic.", ["b0", "b4"]),
      "psychic": d("yes", "CBR lists manipulating the minds and souls of others among his necroplasm powers, beyond the suit's own link to his mind (judgement call).", ["b2"]),
      "aquatic": d("no", "He is a street-level Hellspawn of New York alleys; no comic or game gives him underwater breathing or water powers.", ["b0"]),
      "fire": d("yes", "He summons Hellfire in Mortal Kombat 11 (Soul Shattering War Club, Raising Hell) and CBR notes he can breathe fire.", ["b4", "b2"]),
      "ice": d("no", "His attacks are necroplasm, hellfire, chains and guns; none of them freezes a foe in the comics or games.", ["b0"]),
      "electric": d("no", "He projects necroplasm and hellfire, never electricity or lightning, in any comic or game.", ["b0"]),
      "tech": d("no", "His powers come from Hell and a living symbiote suit; guns are plain weapons, not a tech power or armor.", ["b0"]),
      "stealth": d("yes", "The K7-Leetha suit shapeshifts for camouflage and blends him into his surroundings (CBR), and an amplified Hell Chain turns him invisible in Mortal Kombat 11.", ["b3", "b4"]),
      "teleport": d("yes", "Wikipedia lists teleportation, and in Mortal Kombat 11 he teleports behind his opponent for the Severed Spine brutality.", ["b0", "b4"]),
      "healing": d("yes", "Demonic healing restores severe and internal wounds (CBR; Wikipedia), and he cured Terry Fitzgerald's cancer (TV Tropes).", ["b2", "b0", "b5"]),
      "giants": d("no", "He is a heavy man-sized figure of over 400 pounds, far below the eight-foot giants line.", ["b2"]),
      "women": d("no", "Spawn is Al Simmons, a man, referred to as he throughout the comics and Mortal Kombat 11.", ["b0"]),
      "red": d("yes", "His sweeping red cape is the signature of his black-and-white costume on covers and in Mortal Kombat 11, as with Superman's cape (judgement call).", ["b3", "b4"]),
      "kids": d("no", "He is an adult, a former Marine lieutenant colonel and CIA assassin when he died.", ["b4"]),
      "mortal": d("no", "He is an undead soldier of Hell who returned five years after his death and survives wounds no ordinary human could.", ["b5", "b0"]),
    }
  },
  "games:Spawn|Angel Form (Armageddon)": {
    identity: "games:Spawn|Angel Form (Armageddon)",
    continuity: "Spawn (Al Simmons) of Image Comics: the Spawn comic (1992-) and King Spawn (2021-), plus his guest appearances in Mortal Kombat 11 (2019) and Soulcalibur II (2003), all counted equally under the 2026-11-20 scope ruling; the roster version is the standard Hellspawn of the comics; this record covers the Angel Form (Armageddon) (Spawn #150-164 (2005-2007), the Armageddon arc: the Mother revives him with fruit from the Garden of Eden)",
    formDelta: { changes: "Gains white angelic wings in place of the cape and chains and near-limitless power from the Mother: army-scale destruction, mass resurrection and the power to seal Heaven and Hell; he loses the red cape look.", carriesOver: "The same man, Al Simmons, keeps his identity, training and Hellspawn nature, and magic, psychic, fire, teleport carry over from the base record; traits are judged on this form's own look." },
    sources: {
      f0: S("https://spawn.fandom.com/wiki/Spawn", "Spawn Wiki: after his resurrection his cloak and chains become shining white wings (Angel Form); his power becomes limitless; he destroys the armies of Heaven and Hell, has the earth swallow the Hellspawn, restores everyone to life and closes the doors between Heaven, Hell and Earth; his power level decreases afterward."),
      f1: S("https://en.wikipedia.org/wiki/Spawn_(character)", "Wikipedia: the Mother revives Spawn with fruit from the Garden of Eden, giving him an angelic form and greater power; he resurrects everyone and leaves God and Satan to fight in their own world."),
      b0: S("https://en.wikipedia.org/wiki/Spawn_(character)", "Spawn (Wikipedia): Al Simmons, a government assassin murdered and sent to Hell, deals with Malebolgia and returns five years later as a Hellspawn; powers include superhuman strength and durability, shapeshifting, demonic healing, teleportation, flight via the cape and necroplasm blasts; the K7-Leetha suit forms chains and a cape; exhausting his necroplasm returns him to Hell; Armageddon gives him an angelic form; Mammon offers him Hell's throne; guest fighter in Mortal Kombat 11 and Soulcalibur II."),
      b1: S("https://en.wikipedia.org/wiki/Malebolgia", "Malebolgia (Wikipedia): Spawn kills Malebolgia in Spawn #100, is offered the crown of the Eighth Circle and declines it, gaining greatly enhanced power."),
      b2: S("https://www.cbr.com/spawn-overpowered-90s-icon/", "CBR: Spawn phases and vanishes when caught stealing Jason Wynn's weapons, fires necroplasm blasts and breathes fire, heals severe and internal wounds, weighs over 400 pounds, is trained in weapons, hand-to-hand combat and several martial arts as a former mercenary, raises the dead and affects minds and souls; shrugged off a Batarang from Batman."),
      b3: S("https://www.cbr.com/spawns-cape-powers/", "CBR: the K7-Leetha symbiote shapeshifts for camouflage, lets him glide and fly with the cape, adds strength and durability and manifests spikes and chains."),
      b4: S("https://mortalkombat.fandom.com/wiki/Spawn", "Mortal Kombat Wiki: in Mortal Kombat 11 he fires Necro Blasts through his Hell Chains, summons Hellfire, fires submachine guns, glides on his cape, turns invisible with an amplified Hell Chain and teleports behind foes; bio as a Marine lieutenant colonel and CIA assassin."),
      b5: S("https://tvtropes.org/pmwiki/pmwiki.php/Comicbook/Spawn", "TV Tropes: Spawn is an undead soldier of Hell; he cures Terry's cancer with his power, kills Malebolgia with Angela's help but refuses his mantle, and in Armageddon fights Heaven and Hell and re-creates the world."),
      b6: S("https://www.gamesradar.com/spawn-marks-its-350th-issue-with-a-new-ruler-of-hell-and-big-changes-to-the-record-breaking-comics-status-quo", "GamesRadar: in Spawn #350 Nyx becomes Queen of Hell; Spawn never meant to rule and is banished from Hell."),
    },
    tags: {
      "flight": d("yes", "In the Angel Form his cloak and chains become shining white wings, and he takes the war to Heaven's armies in the sky (Spawn Wiki: Spawn).", ["f0"]),
      "magic": d("yes", "His powers are Hell's necroplasm granted by Malebolgia, used for blasts, hellfire, conjuring and resurrection; the Mortal Kombat Wiki says the Leetha suit grants magic.", ["b0", "b4"]),
      "psychic": d("yes", "CBR lists manipulating the minds and souls of others among his necroplasm powers, beyond the suit's own link to his mind (judgement call).", ["b2"]),
      "aquatic": d("no", "He is a street-level Hellspawn of New York alleys; no comic or game gives him underwater breathing or water powers.", ["b0"]),
      "fire": d("yes", "He summons Hellfire in Mortal Kombat 11 (Soul Shattering War Club, Raising Hell) and CBR notes he can breathe fire.", ["b4", "b2"]),
      "ice": d("no", "His attacks are necroplasm, hellfire, chains and guns; none of them freezes a foe in the comics or games.", ["b0"]),
      "electric": d("no", "He projects necroplasm and hellfire, never electricity or lightning, in any comic or game.", ["b0"]),
      "tech": d("no", "His powers come from Hell and a living symbiote suit; guns are plain weapons, not a tech power or armor.", ["b0"]),
      "stealth": d("no", "In the Angel Form he wages open war on the armies of Heaven and Hell at world scale; his cloak is gone and he never hides or strikes unseen.", ["f0"]),
      "teleport": d("yes", "Wikipedia lists teleportation, and in Mortal Kombat 11 he teleports behind his opponent for the Severed Spine brutality.", ["b0", "b4"]),
      "healing": d("yes", "He restored everyone killed in Armageddon to life and erased their memory of the Rapture (Spawn #164; Spawn Wiki and Wikipedia: Spawn).", ["f0", "f1"]),
      "giants": d("no", "He is a heavy man-sized figure of over 400 pounds, far below the eight-foot giants line.", ["b2"]),
      "women": d("no", "Spawn is Al Simmons, a man, referred to as he throughout the comics and Mortal Kombat 11.", ["b0"]),
      "red": d("no", "The Angel Form replaces his red cape and chains with shining white wings, so red no longer marks his look (Spawn Wiki: Spawn).", ["f0"]),
      "kids": d("no", "He is an adult, a former Marine lieutenant colonel and CIA assassin when he died.", ["b4"]),
      "mortal": d("no", "He is an undead soldier of Hell who returned five years after his death and survives wounds no ordinary human could.", ["b5", "b0"]),
    }
  },
} };
