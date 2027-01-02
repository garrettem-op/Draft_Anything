'use strict';
/* Campaign tag dispositions: Lurtz (2027-01-02, GMAN's request). Facts come from research/option-c/batches/claude-lotr-20270102-lurtz.json. */
const { d, S } = require('./_helpers.cjs');

module.exports = { records: {
  "lotr:Lurtz": {
    identity: "lotr:Lurtz",
    continuity: "Peter Jackson's The Fellowship of the Ring (2001), and the video games that continue that version; he is not in Tolkien's books",
    sources: {
      s0: S("https://lotr.fandom.com/wiki/Lurtz", "LOTR wiki: first and largest Uruk-hai bred at Isengard, second-in-command to Saruman, the three arrows that fell Boromir, the duel with Aragorn, his sword and bow, his pain tolerance, and his later video game roles."),
      s1: S("https://tolkiengateway.net/wiki/Lurtz", "Tolkien Gateway: film-only Uruk-hai captain with sword and bow; very strong; early advantage over Aragorn by brute strength but weaker with a sword; slain at Amon Hen."),
      s2: S("https://en.wikipedia.org/wiki/Lurtz", "Wikipedia: leads the attack on the Fellowship at Amon Hen, shoots Boromir with three arrows from a distance, drives Aragorn's sword deeper into himself to get at him, and is beheaded."),
      s3: S("https://www.dimensions.com/element/lurtz", "Dimensions: 6'4\" (1.93 m) as portrayed by Lawrence Makoare."),
      s4: S("https://lotr.fandom.com/wiki/Uruk-hai", "LOTR wiki, Uruk-hai: the scouts' light leather armour and strong bows, and the bladed shields carried at Amon Hen."),
    },
    tags: {
      flight: d("no", "He marches and runs on foot through the woods of Amon Hen; he has no wings, no mount that flies and no flying machine.", ["s0"]),
      magic: d("no", "Saruman's craft bred him, but he casts no spells himself and carries no enchanted object; he fights with a bow, a heavy sword and his bare hands.", ["s0"]),
      psychic: d("no", "He beats enemies with arrows, steel and brute strength; he reads no minds, controls nobody and moves nothing by thought.", ["s0"]),
      aquatic: d("no", "He fights on the wooded slopes above the river; he does not swim into battle, breathe water or command it.", ["s0"]),
      fire: d("no", "He came out of the mud of the Isengard pits, not out of flame, and none of his weapons burns; he commands no fire.", ["s0"]),
      ice: d("no", "Nothing in his way of fighting chills or freezes anyone; he shoots, hacks and grapples with ordinary strength.", ["s0"]),
      electric: d("no", "He carries a bow and a sword in a world without electricity, and he neither makes nor channels lightning.", ["s0"]),
      tech: d("no", "His gear is forged armor, a sword and a bow; he has no gadgets, powered suit or electronics of any kind.", ["s0"]),
      stealth: d("no", "He leads an open charge through the trees and walks straight up to a wounded enemy; he does not hide, disguise himself or vanish.", ["s2"]),
      teleport: d("no", "He covers ground by running with his band; he never vanishes from one place to appear in another.", ["s0"]),
      healing: d("no", "He ignores wounds but does not close them: a lost arm stays lost, and the next stroke of the sword kills him.", ["s2"]),
      giants: d("no", "The largest of the first Uruk-hai still stands about 6'4\", far under the roughly eight-foot giants line, and he never grows.", ["s3"]),
      women: d("no", "He is male, called he in every account of the film, and Lawrence Makoare plays him.", ["s2"]),
      red: d("no", "He is a dark-skinned Uruk in dark armor marked with the White Hand of Saruman; red does not carry his look.", ["s0"]),
      kids: d("no", "He is newly bred, but he comes out of the pit as a full-grown warrior and captain, never a child or a student.", ["s0"]),
      mortal: d("yes", "He is a strong Uruk soldier with no special power, who bleeds, loses an arm and dies by an ordinary sword.", ["s2"]),
    }
  },
} };
