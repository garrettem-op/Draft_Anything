'use strict';
/* Campaign tag dispositions: the Dweller-in-Darkness and the Great Protector (2027-01-01, GMAN's request).
   Facts come from research/option-c/batches/claude-mcu-20270101-shang-chi.json. */
const { d, S } = require('./_helpers.cjs');

module.exports = { records: {
  "mcu:Dweller-in-Darkness": {
    identity: "mcu:Dweller-in-Darkness",
    continuity: "The Dweller-in-Darkness of Shang-Chi and the Legend of the Ten Rings (2021 film), with the Marvel Comics Fear Lord of the same name (Doctor Strange, 1978) as background; the film's body and powers decide every rating",
    sources: {
      b0: S("https://marvelcinematicuniverse.fandom.com/wiki/Dweller-in-Darkness", "MCU Wiki: leader of the Soul Eaters, soul consumption, voices of loved ones, healing, flight, size, Wenwu's death, the fight with the Great Protector and his destruction."),
      b1: S("https://en.wikipedia.org/wiki/Dweller-in-Darkness", "Wikipedia: the comics Fear Lord, his fights with Doctor Strange and Nightmare, and the film version as a wyvern-like, soul-consuming demon."),
      b2: S("https://en.wikipedia.org/wiki/Shang-Chi_and_the_Legend_of_the_Ten_Rings", "Wikipedia: the plot of the film: Wenwu lured to the gate, his death, and the battle in Ta Lo."),
      b3: S("https://www.cgw.com/Press-Center/In-Focus/2021/Shang-Chi-Dragon-Beast-and-Demons.aspx", "Computer Graphics World: the visual effects team on his size (about 250 metres), nine tentacles, wings, arms, hide and teeth."),
    },
    tags: {
      "flight": d("yes", "Flies on massive bat-like wings, out of the mountain and across the lake of Ta Lo in the final battle of the film.", ["b0", "b3"]),
      "magic": d("no", "Draining souls is how his kind feeds, as natural to him as eating; he casts no spells and commands no mystic energy in the film.", ["b0"]),
      "psychic": d("yes", "Speaks inside the minds of people far away in the voices of lost loved ones, which is how he lured Xu Wenwu to the Dark Gate as Ying Li.", ["b0", "b2"]),
      "aquatic": d("no", "He fights above the lake on his wings; the water of Ta Lo belongs to the Great Protector, who uses it against him.", ["b0"]),
      "fire": d("no", "His throat and veins glow when he feeds, but that is the light of the souls he swallows; he breathes no flame.", ["b3"]),
      "ice": d("no", "He bites, claws, grabs and drains souls; nothing he does in the film or the comics freezes or chills a target.", ["b0"]),
      "electric": d("no", "The glow that runs through his veins is stolen soul energy; he throws no lightning and no electric current.", ["b3"]),
      "tech": d("no", "A beast of hide, teeth and tentacles who uses no machines, gadgets or armor, and who predates the people of Ta Lo.", ["b3"]),
      "stealth": d("no", "Once free he is a 250-metre giant roaring over the lake; the voices he sends are bait, and he never hides or sneaks.", ["b0", "b3"]),
      "teleport": d("no", "He had to be let out through a broken gate and then crossed the valley on the wing; he cannot jump from place to place.", ["b0"]),
      "healing": d("yes", "Heals easily from ordinary wounds and restores himself with every soul he swallows, growing bigger and stronger as he feeds.", ["b0"]),
      "giants": d("yes", "About 250 metres from the head to the tips of his tentacles, larger than the Great Protector herself.", ["b3"]),
      "women": d("no", "The Dweller is called he in the film and in the comics; the woman's voice he uses on Wenwu is an imitation of Ying Li.", ["b0"]),
      "red": d("no", "Dark gray hide leads his look; the raw-meat red of his gums shows only when he opens his mouth.", ["b3"]),
      "kids": d("no", "An ancient being who was already leading the Soul Eaters thousands of years before the events of the film.", ["b0"]),
      "mortal": d("no", "A winged giant from another dimension who eats souls has nothing in common with an ordinary, unpowered person.", ["b0"]),
    }
  },
  "mcu:Great Protector": {
    identity: "mcu:Great Protector",
    continuity: "The Great Protector of Shang-Chi and the Legend of the Ten Rings (2021 film), with her Marvel Comics counterpart (Shang-Chi vol. 2) as background; the film's body and powers decide every rating",
    sources: {
      b0: S("https://marvelcinematicuniverse.fandom.com/wiki/Great_Protector", "MCU Wiki: water control and solid water constructs, flight, healing, giving power to others, saving Shang-Chi and both battles with the Dweller."),
      b1: S("https://en.wikipedia.org/wiki/Shang-Chi_and_the_Legend_of_the_Ten_Rings", "Wikipedia: the plot of the film: she revives Shang-Chi, carries him out of the lake and helps to kill the Dweller."),
      b2: S("https://www.cgw.com/Press-Center/In-Focus/2021/Shang-Chi-Dragon-Beast-and-Demons.aspx", "Computer Graphics World: the visual effects team on her length (about 130 metres), 8,000 scales, hair and water."),
      b3: S("https://beforesandafters.com/2021/09/21/the-monumental-vfx-behind-the-monumental-final-shang-chi-battles/", "befores & afters: the final battle, her body length and the ropes of water that hold the Dweller down."),
      b4: S("https://marvelcodex.com/the_great_protector", "Marvel Codex: her white and red scales, her lack of wings and her comics history."),
    },
    tags: {
      "flight": d("yes", "Flies without wings, faster than the Dweller-in-Darkness, and carries Shang-Chi on her head through the final battle.", ["b0", "b1"]),
      "magic": d("yes", "A mystical guardian who gives part of her own power to others: Ying Li, Ying Nan and through them Shang-Chi fight with it.", ["b0"]),
      "psychic": d("no", "She resists the Dweller's pull on her soul, but she neither reads nor controls minds and speaks to no one by thought.", ["b0"]),
      "aquatic": d("yes", "Lives at the bottom of Ta Lo's lake, swims at any depth and turns water into solid ropes and columns to hold the Dweller.", ["b0", "b3"]),
      "fire": d("no", "A water dragon with no fiery breath: the film's artists built her around the lake, and every attack she makes is water or coils.", ["b3", "b2"]),
      "ice": d("no", "Her water holds firm as a column or a rope while it stays liquid; she freezes nothing and brings no cold.", ["b0"]),
      "electric": d("no", "Her weapons are water, coils and jaws; no lightning or current comes from her anywhere in the battle over the lake.", ["b0"]),
      "tech": d("no", "A living dragon; her scales are made into armor by the people of Ta Lo, and she herself uses no machine or gadget.", ["b0"]),
      "stealth": d("no", "She sleeps in the lake until she is needed and then fights in the open sky, a shining white dragon over a hundred metres long.", ["b2"]),
      "teleport": d("no", "She travels by swimming and flying with Shang-Chi on her head, and never vanishes from one place to appear in another.", ["b1"]),
      "healing": d("yes", "Heals and regenerates with great speed, and brings the drowning Shang-Chi back at the bottom of the lake.", ["b0", "b1"]),
      "giants": d("yes", "About 130 metres long by the film's visual effects team, big enough for Shang-Chi to stand on her head.", ["b2"]),
      "women": d("yes", "The film and its makers call her she; the artists gave her the eyes of Fala Chen, who plays Ying Li.", ["b0", "b2"]),
      "red": d("no", "Pearl white scales lead her look; the red runs along them as an accent and never takes over.", ["b4"]),
      "kids": d("no", "An ancient guardian who was already defending Ta Lo thousands of years before Shang-Chi was born.", ["b0"]),
      "mortal": d("no", "A dragon who commands water and lends out mystic power is as far as can be from an ordinary person.", ["b0"]),
    }
  },
} };
