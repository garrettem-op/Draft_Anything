'use strict';
/* Campaign tag dispositions: Aldrich Killian (2027-01-02, GMAN's request).
   Facts come from research/option-c/batches/claude-mcu-20270102-chin.json. */
const { d, S } = require('./_helpers.cjs');

module.exports = { records: {
  "mcu:Aldrich Killian": {
    identity: "mcu:Aldrich Killian",
    continuity: "Aldrich Killian of Iron Man 3 (2013), before he takes Extremis; the comics' Killian, a scientist who steals the formula and dies in his first issue, is counted for what little he does",
    sources: {
      b0: S("https://marvelcinematicuniverse.fandom.com/wiki/Aldrich_Killian", "MCU Wiki, Aldrich Killian: the night in Bern, the cane, A.I.M., the Mandarin plan, Extremis and his death."),
      b1: S("https://en.wikipedia.org/wiki/Aldrich_Killian", "Wikipedia, Aldrich Killian: film and comics versions."),
    },
    tags: {
      "flight": d("no", "Goes up in lifts and helicopters, and never on his own account.", ["b0"]),
      "magic": d("no", "A man of science and press conferences, for whom the Mandarin's mystique is a stage set.", ["b0"]),
      "psychic": d("no", "Manipulates people with a script, an actor and patience; their thoughts he has to guess.", ["b0"]),
      "aquatic": d("no", "A landlubber in a tailored suit, whose only ship is a captured oil tanker.", ["b0"]),
      "fire": d("no", "Before he takes the serum the burning is done by his volunteers and never by him.", ["b0"]),
      "ice": d("no", "Left standing on a cold roof one New Year's Eve, which is all the ice in his story.", ["b0"]),
      "electric": d("no", "Sells a brain scanner with a fine light show, and has no current of his own.", ["b0"]),
      "tech": d("yes", "Founder of A.I.M., whose laboratories turn the Extremis formula into soldiers and refit a captured suit of armour.", ["b1"]),
      "stealth": d("no", "Hides behind a hired actor and a good lawyer; he shakes every hand in the room and sneaks past nobody.", ["b0"]),
      "teleport": d("no", "Travels by private jet and helicopter, and arrives only when they do.", ["b0"]),
      "healing": d("no", "Walked with a cane for years, since nothing in him healed before he took his own serum.", ["b0"]),
      "giants": d("no", "Average height in a well-cut suit, and no larger than the people he bargains with.", ["b0"]),
      "women": d("no", "A man, once shy and stooped with a cane and later very sure of himself.", ["b0"]),
      "red": d("no", "Wears suits in grey, white and navy, and leaves the red to Iron Man.", ["b0"]),
      "kids": d("no", "A grown man with a doctorate on the night in Bern and thirteen years older after it.", ["b0"]),
      "mortal": d("yes", "Just a clever, bitter man until he puts Extremis into his own blood.", ["b0"]),
    }
  },
  "mcu:Aldrich Killian|Extremis Killian": {
    identity: "mcu:Aldrich Killian|Extremis Killian",
    continuity: "Aldrich Killian of Iron Man 3 (2013), before he takes Extremis; the comics' Killian, a scientist who steals the formula and dies in his first issue, is counted for what little he does; this record covers the Extremis Killian form (Iron Man 3 (2013), the fight on the Norco)",
    formDelta: { changes: "Killian puts the Extremis serum into his own body. He can heat himself until metal melts, breathe fire, regrow an arm and tear armour apart. The mind, the grudge and the company are the same.", carriesOver: "The same person is inside: mind, age and history carry over from the base record. Every other tag is judged on what this form wears and can do." },
    sources: {
      b0: S("https://marvelcinematicuniverse.fandom.com/wiki/Aldrich_Killian", "MCU Wiki, Aldrich Killian: fire breath, heat, regrown arm, suits destroyed, the explosion of Mark 42, death by Pepper Potts."),
      b1: S("https://en.wikipedia.org/wiki/Aldrich_Killian", "Wikipedia, Aldrich Killian: Extremis powers in the film."),
    },
    tags: {
      "flight": d("no", "Leaps between the decks and cranes of the Norco and has to land on each of them.", ["b0"]),
      "magic": d("no", "Extremis is a serum that rewrites the body, biology pushed too far and not sorcery.", ["b0"]),
      "psychic": d("no", "It made him stronger and hotter and left other people's minds closed to him.", ["b0"]),
      "aquatic": d("no", "Fights on a tanker in harbour, above the water line from first to last.", ["b0"]),
      "fire": d("yes", "Glows from within, melts through armour with his hands and breathes fire at Rhodey and Stark.", ["b0"]),
      "ice": d("no", "Heat is the one thing he gives off, and cold would be the last.", ["b0"]),
      "electric": d("no", "His light is the glow of a body at furnace heat, without any current in it.", ["b0"]),
      "tech": d("no", "Goes at the suits with his bare hands in the end, his laboratories far behind him.", ["b0"]),
      "stealth": d("no", "Takes off his shirt, glows orange and shouts who he is; the years of hiding are over.", ["b0"]),
      "teleport": d("no", "Crosses the deck very fast, and the eye can follow him the whole way.", ["b0"]),
      "healing": d("yes", "The serum heals him in seconds and grew back the arm that Iron Man cut off.", ["b0"]),
      "giants": d("no", "Stands the same height as before, next to suits of armour a little taller than he is.", ["b0"]),
      "women": d("no", "A man, stripped to the waist for the fight and glowing as he does it.", ["b0"]),
      "red": d("no", "Fights bare-chested in dark trousers, and the glow under his skin is orange.", ["b0"]),
      "kids": d("no", "The same grown man of Iron Man 3, thirteen years after Bern.", ["b0"]),
      "mortal": d("no", "Regrowing arms and breathing fire put him far beyond ordinary people.", ["b0"]),
    }
  },
} };
