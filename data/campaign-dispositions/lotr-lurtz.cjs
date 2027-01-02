'use strict';
/* Campaign tag disposition: Lurtz (2027-01-02, GMAN's request). */
const { d, S } = require('./_helpers.cjs');

module.exports = { records: {
  "lotr:Lurtz": {
    identity: "lotr:Lurtz",
    continuity: "The Lord of the Rings: The Fellowship of the Ring (2001) and the video games that continue it",
    sources: {
      s0: S("https://en.wikipedia.org/wiki/List_of_original_characters_in_The_Lord_of_the_Rings_film_series", "Lurtz entry: bred by Saruman, leads the Uruk-hai, shoots Boromir, duels Aragorn and dies."),
    },
    tags: {
      flight: d("no", "Lurtz travels only on foot; he has no wings, no power of flight and no flying machine anywhere in the film or games.", ["s0"]),
      magic: d("no", "Lurtz fights with bow, sword and shield; he casts no spell and carries no enchanted weapon or item of any kind.", ["s0"]),
      psychic: d("no", "Lurtz beats enemies with weapons and brute force; he reads no minds, controls nobody and moves nothing by thought.", ["s0"]),
      aquatic: d("no", "Lurtz fights on the wooded slopes of Amon Hen; he neither fights under water nor breathes or commands it.", ["s0"]),
      fire: d("no", "Lurtz attacks with arrows, a sword and a shield; none of them is flame and he does not command fire.", ["s0"]),
      ice: d("no", "Lurtz attacks with arrows, a sword and a shield; none of them freezes a target and he does not command cold.", ["s0"]),
      electric: d("no", "Lurtz attacks with arrows, a sword and a shield; he has no lightning or shock weapon of any kind.", ["s0"]),
      tech: d("no", "Lurtz belongs to a world of bows and iron blades; he uses no gadgets, powered armor, robots or electronics.", ["s0"]),
      stealth: d("no", "Lurtz charges the Fellowship openly at the head of his war band and has no signature sneaking or hiding feat.", ["s0"]),
      teleport: d("no", "Lurtz crosses every distance by running on foot; he never vanishes from one place to appear in another.", ["s0"]),
      healing: d("no", "Lurtz endures heavy wounds through toughness but does not close them; he heals neither himself nor others.", ["s0"]),
      giants: d("no", "Lurtz is a large Uruk-hai of about six foot four, far below the roughly eight-foot giants line, and never grows.", ["s0"]),
      women: d("no", "Lurtz is male and is written as he in the film and the games, so the women challenge does not apply to him.", ["s0"]),
      red: d("no", "Lurtz wears black leather over dark skin with a white hand mark; red is not the main color of his look.", ["s0"]),
      kids: d("no", "Lurtz is a fully grown Uruk-hai war captain, not a child, a teenager or a student hero of any kind.", ["s0"]),
      mortal: d("yes", "Lurtz is a mortal Uruk-hai who fights with bow, sword and shield and has no special power of his own.", ["s0"]),
    }
  },
} };
