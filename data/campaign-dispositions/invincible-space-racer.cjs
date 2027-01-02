'use strict';
/* Campaign tag dispositions: Space Racer (2027-01-02, GMAN's request). Facts come from research/option-c/batches/claude-invincible-20270102-space-racer.json. */
const { d, S } = require('./_helpers.cjs');

module.exports = { records: {
  "invincible:Space Racer": {
    identity: "invincible:Space Racer",
    continuity: "Space Racer of Kirkman's Invincible: the comic's Coalition of Planets member and the Prime Video series",
    sources: {
      b0: S("https://imagecomics.fandom.com/wiki/Space_Racer", "Image Comics Database: Space Racer. Alien officer of the Coalition of Planets; buried by Nolan about a century ago; slight technopathy limited to his own gear; slowed aging; a gun whose blasts pass through anything and that only he can fire; a hoverbike that rams and fires a grapple; his part in the Battle of Viltrum and the hunt for Thragg."),
      b1: S("https://en.wikipedia.org/wiki/List_of_Invincible_characters", "Wikipedia: List of Invincible characters. Technopathic member of the Coalition of Planets who wields the Infinity Ray, rides a hover-cycle and takes part in destroying Viltrum."),
      b2: S("https://screenrant.com/invincible-coalition-members-and-powers/", "Screen Rant on the Coalition in season 4: enhanced strength and durability, thought control of the ray and the bike, recruited by Allen and Omni-Man in season 4 episode 2."),
      b3: S("https://www.aol.com/entertainment/space-racer-invincible-season-4-200000864.html", "AOL on season 4: a being of few words on a hover motorcycle; the Infinity Ray pierces Viltrumite skin; Nolan beat him and trapped him under rubble in an asteroid."),
    },
    tags: {
      "flight": d("yes", "He rides an armed hoverbike through open space and into battle, ramming enemies with it. It is a vehicle he rides, not flight of his own.", ["b0"]),
      "magic": d("no", "His gun and bike are machines he calls by thought through technopathy; he casts no spells and carries no enchanted object.", ["b0"]),
      "psychic": d("no", "His technopathy only reaches his own gun and bike. He reads no minds and moves no other object by thought (judgement call).", ["b0"]),
      "aquatic": d("no", "He is a traveller of open space; no swimming or water-breathing power belongs to his gun-and-bike way of fighting.", ["b0"]),
      "fire": d("no", "The Infinity Ray bores a clean path through whatever it meets; it is an energy beam, not flame that he throws or commands.", ["b0"]),
      "ice": d("no", "His fighting comes down to one piercing beam and a fast bike, and neither of them freezes or chills anything.", ["b0"]),
      "electric": d("no", "His blasts are unstoppable energy shots rather than lightning, and he neither generates nor channels electric current.", ["b0"]),
      "tech": d("yes", "He fights with the Infinity Ray and an armed hoverbike, and links to both by technopathy, calling each to him with a thought.", ["b0"]),
      "stealth": d("no", "He rides straight into open battle on a loud bike; hiding, disguise and invisibility are no part of how he fights.", ["b0"]),
      "teleport": d("no", "He covers distance on his hoverbike. His gun comes back to his hand when called, but he never vanishes and reappears himself.", ["b0"]),
      "healing": d("no", "He ages very slowly and can go without food, but he does not regrow wounds or heal others; an explosion leaves him unconscious.", ["b0"]),
      "giants": d("no", "He is drawn as a tall, broad person who rides an ordinary-sized bike, well under the eight-foot line. His height is an estimate.", ["b0"]),
      "women": d("no", "He is a man, written as he and him throughout the comic, and Winston Duke voices him in the Prime Video series.", ["b3"]),
      "red": d("no", "His known colours are a green body and a yellow and purple suit, so red plays no part in the picture readers have of him.", ["b3"]),
      "kids": d("no", "He was already a seasoned fighter when Omni-Man buried him about a century before the story, so he is long past childhood.", ["b0"]),
      "mortal": d("no", "He ages far more slowly than a human, outlasts a century of burial and commands machines by thought, so he is no ordinary mortal.", ["b0"]),
    }
  },
} };
