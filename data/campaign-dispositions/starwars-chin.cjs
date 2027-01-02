'use strict';
/* Campaign tag dispositions: Dash Rendar (2027-01-02, GMAN's request).
   Facts come from research/option-c/batches/claude-starwars-20270102-chin.json. */
const { d, S } = require('./_helpers.cjs');

module.exports = { records: {
  "starwars:Dash Rendar": {
    identity: "starwars:Dash Rendar",
    continuity: "Dash Rendar of Star Wars: Shadows of the Empire (the 1996 video game, with the novel and the comics that tell the same story, now called Legends)",
    sources: {
      b0: S("https://en.wikipedia.org/wiki/Star_Wars:_Shadows_of_the_Empire_(video_game)", "Wikipedia, Shadows of the Empire (video game): the story, the missions, the opponents and the weapons."),
      b1: S("https://comicvine.gamespot.com/app.php/dash-rendar/4005-51595/", "Comic Vine, Dash Rendar: Corellian, Carida, Outrider, Leebo, faked death."),
      b2: S("https://giantbomb.com/wiki/Characters/Dash_Rendar", "Giant Bomb, Dash Rendar: smuggler for hire and player character."),
      b3: S("https://starwars.fandom.com/wiki/Outrider/Legends", "Wookieepedia, Outrider: the YT-2400 freighter and its owner."),
      b4: S("https://swgames.fandom.com/wiki/Star_Wars:_Shadows_of_the_Empire", "Star Wars games wiki, Shadows of the Empire: weapons and levels."),
    },
    tags: {
      "flight": d("yes", "Flies the Outrider through asteroid fields and the Skyhook, a snowspeeder at Hoth, and straps on a jetpack.", ["b0"]),
      "magic": d("no", "Believes in credits, a good blaster and himself, and leaves the Force to Luke.", ["b0"]),
      "psychic": d("no", "He can tell when a deal smells wrong, which takes experience and no power.", ["b0"]),
      "aquatic": d("no", "Wades through Xizor's sewers and holds his breath like everyone else.", ["b0"]),
      "fire": d("no", "His blaster has a flame setting; fire comes from a borrowed barrel, not from him.", ["b0"]),
      "ice": d("no", "Hoth was cold enough for him, and he took nothing of it along.", ["b0"]),
      "electric": d("no", "A stun setting on a blaster is as near as he comes to lightning.", ["b0"]),
      "tech": d("yes", "Works with a jetpack, a blaster with exchangeable settings, panels that swallow blaster fire and a droid.", ["b0"]),
      "stealth": d("yes", "Gets into the palace of Prince Xizor through its sewers, past the guard of the largest crime syndicate there is.", ["b0"]),
      "teleport": d("no", "Faked his own death by jumping to hyperspace in a ship, and ships do not count as his own power.", ["b0"]),
      "healing": d("no", "Patches himself up with medical supplies found along the way, as a game hero does.", ["b0"]),
      "giants": d("no", "A tall Corellian of ordinary build, dwarfed by every walker he fights.", ["b0"]),
      "women": d("no", "A man, and one who mentions it to women more often than they would like.", ["b0"]),
      "red": d("no", "His hair is red; what he wears is a grey and brown flight outfit with big shoulder pads.", ["b0"]),
      "kids": d("no", "Old enough to have been thrown out of an academy, lost a family business and bought a ship.", ["b0"]),
      "mortal": d("yes", "A smuggler with no Force and no powers, only a fast draw and a faster ship.", ["b0"]),
    }
  },
} };
