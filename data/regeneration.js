/* Fight rule 15: who regenerates in the middle of a fight (docs/option-c/FIGHT_RULES.md).
 *
 * The 'self-regeneration' ability tag is broader: it also covers healing that takes hours or days (Captain America,
 * Winter Soldier), Pokemon who know a recovery move, and coming back from death. This list is the characters whose
 * own evidence shows wounds closing, or the body regrowing or re-forming, fast enough to matter between blows.
 * Their forms are included; 'Name|Form' lists a form whose regular character does not regenerate. The Hulk is left out on purpose: he has rage (data/rage.js), and both together were too much.
 *
 * TUNING: how much they recover each round is STEADY.regen in data/brawl-combat.js.
 */
(function (root) {
  'use strict';
  const WHO = {
    mcu: ['Wolverine', 'Deadpool', 'Sabretooth', 'Venom', 'Carnage', 'Knull', 'Abomination', 'Red Hulk', 'Groot', 'Sandman', 'Apocalypse',
      'Juggernaut', 'Mister Sinister', 'Ghost Rider (Johnny Blaze)', 'Sentry', 'Pepper Potts', 'Hela', 'Moon Knight', 'Dweller-in-Darkness', 'Great Protector', 'Aldrich Killian|Extremis Killian'],
    dc: ['Martian Manhunter', 'Swamp Thing', 'Plastic Man', 'Doomsday', 'Lobo', 'Clayface', 'Killer Croc', 'King Shark', 'Beast Boy', 'Etrigan'],
    toons: ['SpongeBob SquarePants', 'Patrick Star', 'The Mask', 'Princess Bubblegum', 'The Iron Giant'],
    games: ['Dante', 'Albert Wesker', 'Sarah Kerrigan', 'Spawn'],
    pokemon: ['Staryu', 'Starmie'],
    starwars: ['Darth Bane'],
    anime: ['Majin Buu', 'Cell', 'Piccolo', 'Koro-sensei', 'Satoru Gojo', 'Kurama'],
    invincible: ['Monster Girl'],
    theboys: ['Kimiko'],
    actionmovies: ['T-1000', 'Connor MacLeod', 'Hellboy', 'Pennywise', 'Godzilla'],
  };
  const has = c => { const who = (c && WHO[c.pool]) || []; return who.includes(c && (c.variantBase || c.n)) || !!(c && c.variantBase) && who.includes(c.variantBase + '|' + c.n); };
  const api = { WHO, has };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.DA_REGENERATION = api;
})(typeof window !== 'undefined' ? window : globalThis);
