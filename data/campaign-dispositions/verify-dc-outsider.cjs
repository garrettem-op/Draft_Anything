'use strict';
/* Campaign tag dispositions: Alfred as the Outsider (Variant Surge form) (2026-12-24, hourly campaign check requested by GMAN 2026-12-23). */
const { d, open, S } = require('./_helpers.cjs');

module.exports = { records: {
  "dc:Alfred Pennyworth|The Outsider": {
    identity: "dc:Alfred Pennyworth|The Outsider",
    continuity: "DC pre-Crisis comics: Detective Comics #334-356 (1964-1966) and Batman Family #12-13",
    formDelta: { changes: "A regeneration machine turns the butler into a villain with a white, stone-like body, telekinesis and the wish to destroy Batman and Robin.", carriesOver: "He is still Alfred underneath, with his sharp mind and his knowledge of Batman, and the same machine can turn him back." },
    sources: {
      o: S("https://en.wikipedia.org/wiki/Outsider_(comics)", "Alfred Pennyworth section"),
      w: S("https://en.wikipedia.org/wiki/Alfred_Pennyworth", "Publication history, the Outsider paragraphs (Detective Comics #328 and #356)"),
      c: S("https://cosmicteams.com/jsa/profiles/alfred-the-butler.html", "The Outsider, issue-by-issue history"),
    },
    tags: {
      flight: d("no", "He stays hidden and sends hired villains or moves objects with his mind; he does not fly or pilot anything himself.", ["o"]),
      magic: d("no", "His powers come from a scientist's regeneration machine, not from spells; the witch he sends in Detective Comics #336 is Zatanna.", ["c"]),
      psychic: d("yes", "The regeneration machine gives him telekinesis, and he turns Batman and Robin's own devices against them with his mind.", ["w","c"]),
      aquatic: d("no", "His plots play out in Gotham City on dry land, and his powers move objects; he neither lives in water nor commands it.", ["o"]),
      fire: d("no", "He attacks with telekinesis, traps and hired gangs; none of his attacks is flame and he does not command fire.", ["o"]),
      ice: d("no", "He attacks by moving objects and through other villains such as Blockbuster; nothing he does freezes a target.", ["o"]),
      electric: d("no", "The rays of the machine changed and cured him, but his own power moves objects and throws no lightning.", ["o"]),
      tech: d("yes", "He sends coffins to Wayne Manor that hold lifelike automata of Batman and Robin, part of a run of mechanical traps.", ["o"]),
      stealth: d("yes", "He strikes at Batman and Robin again and again from hiding, unseen and unidentified from Detective Comics #334 until #356.", ["o","w"]),
      teleport: d("no", "He reaches his targets through hired gangs and by moving objects at a distance; he does not cross space in an instant.", ["o"]),
      healing: d("no", "Brandon Crawford's machine healed him, and it takes the same machine to cure him; he heals neither himself nor others.", ["w"]),
      giants: d("no", "He keeps the ordinary height of a grown man, far below the eight-foot line, and does not change his size.", ["o"]),
      women: d("no", "Alfred is a man in every story, and the Outsider is the same man after his change.", ["o"]),
      red: d("no", "His white, stone-like skin is the main color of this form; no red costume or red body belongs to it.", ["w"]),
      kids: d("no", "He is the adult butler of the Wayne family, changed by a machine but not made any younger.", ["o"]),
      mortal: d("no", "The regeneration machine leaves him with superhuman powers and a stone-like white body, so this form is no ordinary human.", ["w"]),
    }
  },
} };
