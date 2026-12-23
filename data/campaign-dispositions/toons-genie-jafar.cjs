'use strict';
/* Campaign tag dispositions: Genie Jafar, the lamp-bound genie of Jafar's third wish (added 2026-12-23, owner ruling: tier 4).
   Facts come from research/option-c/batches/claude-toons-20261223-genie-jafar.json. Powers the Disney Wiki lists without
   a scene (lightning, water, teleportation, telekinesis) are not credited. */
const { d, S } = require('./_helpers.cjs');

module.exports = { records: {
  'toons:Jafar|Genie Jafar': {
    identity: 'toons:Jafar|Genie Jafar',
    continuity: 'Disney animation: Aladdin (1992) after the third wish, and The Return of Jafar (1994), where he is the lamp-bound genie throughout',
    formDelta: {
      changes: 'The third wish makes Jafar a genie: phenomenal cosmic power, a gigantic red body that hovers, and the genie rules (he cannot kill directly and is bound to his lamp, which is the only way to destroy him). The sorcerer\'s cobra staff is gone.',
      carriesOver: 'He keeps his own identity, voice, cunning and goatee, his love of disguise and his fire, now as lava and genie magic.'
    },
    sources: {
      rj: S("https://en.wikipedia.org/wiki/The_Return_of_Jafar", "Plot section: the genie Jafar ambushes the group, knocks Genie unconscious, shatters Carpet, poses as Jasmine to frame Aladdin, splits the palace gardens into a lava pool; Iago kicks the lamp into the lava"),
      fan: S("https://disney.fandom.com/wiki/Jafar", "Genie form: appearance (red skin, yellow eyes, pointed ears); powers list; stated limits (cannot kill, cannot go far from his lamp)"),
      ttr: S("https://tvtropes.org/pmwiki/pmwiki.php/WesternAnimation/TheReturnOfJafar", "Badass Arm-Fold entry: he comes out of the lamp as a gigantic red genie and hovers over Abis Mal"),
      tta: S("https://tvtropes.org/pmwiki/pmwiki.php/Characters/AladdinAntagonists", "Big Red Devil (genie form is bright red) and Blessed with Suck (phenomenal cosmic powers, bound by the lamp) entries")
    },
    tags: {
      flight: d('yes', "He hovers as a genie: in The Return of Jafar he rises out of his lamp as a gigantic red genie and floats over Abis Mal to terrify him.", ["ttr", "rj"]),
      magic: d('yes', "His third wish makes him a genie with phenomenal cosmic power; in The Return of Jafar he knocks Genie unconscious, shatters Carpet and turns the palace gardens into lava.", ["tta", "rj"]),
      psychic: d('no', "His hypnosis came through the cobra staff, which is gone once he is a genie; his genie scenes are ambush, disguise and lava, with no mind control of anyone.", ["rj", "fan"]),
      aquatic: d('no', "His genie scenes take place in the desert, the palace and its gardens, and he is destroyed in lava; the wiki lists water powers for him without naming any scene.", ["rj", "fan"]),
      fire: d('yes', "In the climax of The Return of Jafar he splits open the palace gardens into a pool of lava and traps Aladdin on a sinking rock above it.", ["rj"]),
      ice: d('no', "The genie attacks shown in both films are lava, ambushes and disguises; nothing he does as a genie freezes or chills, and the wiki lists no cold power for him.", ["rj", "fan"]),
      electric: d('no', "The only electricity in The Return of Jafar is the jolt that destroys him with his lamp; the wiki lists lightning for him without naming a scene where he uses it.", ["rj", "fan"]),
      tech: d('no', "A genie of pure magic who is bound to an oil lamp, he uses no machines, armour or gadgets in Aladdin or The Return of Jafar.", ["fan", "rj"]),
      stealth: d('yes', "In The Return of Jafar, bound to his lamp as a genie, he disguises himself as Jasmine to frame Aladdin, a covert deception rather than an open attack.", ["rj", "fan"]),
      teleport: d('no', "The wiki lists teleportation for the genie form without a scene; in The Return of Jafar he reaches his targets by ambush and disguise while tied to his lamp.", ["fan", "rj"]),
      healing: d('no', "The genie rules forbid raising the dead, and when Iago kicks his lamp into the lava he is destroyed outright with no recovery or healing of others.", ["rj", "fan"]),
      giants: d('yes', "He emerges from his lamp in The Return of Jafar as a gigantic red genie towering over Abis Mal, far beyond the eight-foot line.", ["ttr", "tta"]),
      women: d('no', "Jafar is a man in both films; the genie form keeps his own identity, voice and goatee while bound to the lamp.", ["fan", "rj"]),
      red: d('yes', "His genie form has bright red skin with glowing yellow eyes and pointed ears, a distinctly red design (TV Tropes: Big Red Devil).", ["tta", "fan"]),
      kids: d('no', "He is the adult former grand vizier of Agrabah, and the genie form keeps his adult body and age.", ["fan", "rj"]),
      mortal: d('no', "A genie with phenomenal cosmic power who can be killed only by destroying his lamp is not an ordinary human.", ["rj", "tta"])
    }
  }
} };
