'use strict';
/* Campaign tag dispositions: Genie Jafar, the third-wish form of toons:Jafar (2026-12-23, GMAN's request).
   Facts come from research/option-c/batches/claude-toons-20261223-genie-jafar.json. */
const { d, S } = require('./_helpers.cjs');

module.exports = { records: {
  "toons:Jafar|Genie Jafar": {
    identity: "toons:Jafar|Genie Jafar",
    continuity: "Disney's Aladdin (1992), The Return of Jafar (1994) and the Kingdom Hearts games (2002, 2005), after his third wish; the 2019 live-action film is a separate version",
    formDelta: { changes: "Gains the power of a genie: colossal size, lava and lightning, shapeshifting and conjuring at will. He is red-skinned, bound to a lamp and forbidden to kill.", carriesOver: "The same man with the same scheming mind and sorcery; magic, fire, size-change and mind powers continue, judged here on his genie feats." },
    sources: {
      f0: S("https://disney.fandom.com/wiki/Jafar", "Disney Wiki, genie form: blood-red skin and black claws; reality manipulation, teleportation, underwater breathing, earth manipulation, lightning, shapeshifting, telekinesis, size alteration, fire and water tornadoes; cannot kill, revive the dead or outlive the lamp."),
      f1: S("https://en.wikipedia.org/wiki/The_Return_of_Jafar", "The Return of Jafar plot: knocks Genie unconscious, shatters Carpet, splits the palace gardens open over lava, burns Iago, poses as Jasmine and as a gang of horsemen; destroyed when Iago kicks the lamp into the lava."),
      f2: S("https://www.tvtropes.org/pmwiki/pmwiki.php/Characters/AladdinAntagonists", "TV Tropes, Jafar: nearly omnipotent as a genie and stronger than Genie, bound to lamp and master; teleports Abis Mal to the ocean floor; dies with his lamp."),
      f3: S("https://khwiki.com/Genie_Jafar", "KH Wiki, Genie Jafar: throws lava and fires a thunder beam in Kingdom Hearts; grows colossal and fights in the sky above Agrabah with Firaga and Thundaga in Kingdom Hearts II."),
      f4: S("https://en.wikipedia.org/wiki/Jafar_(Aladdin)", "Wikipedia, Jafar: his final wish makes him an all-powerful genie, trapped in a lamp by Aladdin's trick."),
    },
    tags: {
      "flight": d("yes", "As a colossal genie he fights Sora in the open sky above Agrabah in Kingdom Hearts II (KH Wiki: Genie Jafar).", ["f3"]),
      "magic": d("yes", "His third wish makes him an all-powerful genie whose magic conjures, transforms and reshapes the palace around his enemies.", ["f4", "f0"]),
      "psychic": d("yes", "The Disney Wiki lists telekinesis among his genie powers; his staff hypnosis belongs to the base form (judgement call).", ["f0"]),
      "aquatic": d("yes", "He stands on the ocean floor after teleporting Abis Mal there, and the Disney Wiki lists underwater breathing and water tornadoes (judgement call).", ["f0", "f2"]),
      "fire": d("yes", "He splits the palace gardens open over lava and burns Iago in The Return of Jafar, and throws lava and Firaga in Kingdom Hearts.", ["f1", "f3"]),
      "ice": d("no", "His elements as a genie are lava, fire, lightning and water; in Kingdom Hearts ice is the magic Sora uses against him.", ["f0", "f3"]),
      "electric": d("yes", "He fires a thunder beam from his eyes in Kingdom Hearts and calls down Thundaga lightning in Kingdom Hearts II.", ["f3"]),
      "tech": d("no", "Everything he does is wish-given genie magic; he builds no machines and carries only a magic lamp.", ["f0"]),
      "stealth": d("yes", "He poses as Princess Jasmine to frame Aladdin for the Sultan's murder, and earlier ambushes the royal party disguised as horsemen (The Return of Jafar).", ["f1"]),
      "teleport": d("yes", "He teleports Abis Mal to the ocean floor to threaten him, and teleportation is listed among his genie powers.", ["f2", "f0"]),
      "healing": d("no", "Genie rules bar him from bringing back the dead, and his magic is used to harm and deceive, never to mend a wound.", ["f0"]),
      "giants": d("yes", "He towers over the palace gardens in his monstrous genie form and grows to a colossal size in Kingdom Hearts II.", ["f1", "f3"]),
      "women": d("no", "Jafar is a man, called he and him in both films; posing as Jasmine is a disguise, not who he is.", ["f1"]),
      "red": d("yes", "His whole body is blood-red skin as a genie, with a red-violet sash, so red defines this form's look.", ["f0"]),
      "kids": d("no", "He is the same grown man who served for years as the Sultan's grand vizier before becoming a genie.", ["f4"]),
      "mortal": d("no", "He is an all-powerful genie whose life is tied to a magic lamp, no longer a human being at all.", ["f4", "f2"]),
    }
  },
} };
