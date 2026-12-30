/* V3 pilot cast: what each fighter carries, which moves depend on it, and why it resists. NOT loaded by the game.
 *
 * Facts carry a source. Times, power and cooldowns are first-pass game tuning. Move names come from the fighter's own
 * record in research/option-c/batches. `needs: []` marks a move nothing can take away; every fighter has at least one.
 * Where the live engine gives a signature attack 1.3 times an ordinary blow, the pilot gives one heavy move that size.
 * Gear kinds: 'held' can be knocked from the hand; 'system' and 'body' cannot, and only a suppressing move reaches them.
 */
(function (root) {
  'use strict';
  const DISARM = 'https://www.harrypotter.com/fact-file/spells/the-disarming-charm';
  const MJOLNIR = 'https://en.wikipedia.org/wiki/Mjolnir_and_Stormbreaker';
  const expelliarmus = { id: 'expelliarmus', name: 'Expelliarmus', kind: 'disarm', needs: ['wand'], reach: 'ranged', domain: 'magic', tier: 2, windup: 500, recover: 900, cooldown: 8000, flight: 40, source: DISARM };
  const wand = source => ({ name: 'the wand', kind: 'held', source });
  const KITS = {
    'harrypotter:Harry Potter': {
      gear: { wand: wand('https://en.wikipedia.org/wiki/Harry_Potter_(character)') },
      moves: [
        { id: 'reducto', name: 'Reducto', kind: 'damage', needs: ['wand'], reach: 'ranged', domain: 'magic', tier: 2, power: 1, windup: 650, recover: 1150, flight: 40 },
        { id: 'stupefy', signature: true, name: 'Stupefy', kind: 'damage', needs: ['wand'], reach: 'ranged', domain: 'magic', tier: 2, power: 1.3, windup: 900, recover: 1200, cooldown: 9000, flight: 40 },
        expelliarmus,
        { id: 'fists', name: 'bare hands', kind: 'damage', needs: [], reach: 'melee', domain: 'physical', bodily: true, weapon: true, power: 0.45, windup: 450, recover: 950 },
      ],
    },
    'harrypotter:Draco Malfoy': {
      gear: { wand: wand('https://harrypotter.fandom.com/wiki/Draco_Malfoy') },
      moves: [
        { id: 'hex', name: 'hex', kind: 'damage', needs: ['wand'], reach: 'ranged', domain: 'magic', tier: 2, power: 1, windup: 650, recover: 1150, flight: 40 },
        { id: 'crucio', signature: true, name: 'Cruciatus Curse', kind: 'damage', needs: ['wand'], reach: 'ranged', domain: 'magic', tier: 2, power: 1.3, windup: 900, recover: 1200, cooldown: 9000, flight: 40 },
        expelliarmus,
        { id: 'fists', name: 'bare hands', kind: 'damage', needs: [], reach: 'melee', domain: 'physical', bodily: true, weapon: true, power: 0.45, windup: 450, recover: 950 },
      ],
    },
    'mcu:Hawkeye': {
      gear: { bow: { name: 'the bow', kind: 'held', source: 'https://en.wikipedia.org/wiki/Clint_Barton_(Marvel_Cinematic_Universe)' } },
      moves: [
        { id: 'arrow', name: 'Precision archery', kind: 'damage', needs: ['bow'], reach: 'ranged', domain: 'physical', bodily: true, weapon: true, power: 1, windup: 650, recover: 1150, flight: 60 },
        // Ammunition is finite in his record; three is a game value.
        { id: 'trick', signature: true, name: 'Explosive trick arrow', kind: 'damage', needs: ['bow'], reach: 'ranged', domain: 'tech', weapon: true, power: 1.3, windup: 900, recover: 1200, cooldown: 9000, uses: 3, flight: 60 },
        { id: 'hands', name: 'hand-to-hand fighting', kind: 'damage', needs: [], reach: 'melee', domain: 'physical', bodily: true, weapon: true, power: 0.8, windup: 450, recover: 950, source: 'https://marvel.fandom.com/wiki/Clinton_Barton_(Earth-199999)' },
      ],
    },
    'mcu:Thor': {
      gear: {
        mjolnir: { name: 'Mjolnir', kind: 'held', ward: 5, wardBasis: 'only the worthy can move it', recall: 900, source: MJOLNIR,
          brokenBy: [{ by: 'mcu:Hela', basis: 'She caught and crushed it with one hand (Thor: Ragnarok, 2017)', source: MJOLNIR }] },
      },
      moves: [
        { id: 'hammer', name: 'Mjolnir strike', kind: 'damage', needs: ['mjolnir'], reach: 'melee', domain: 'physical', bodily: true, weapon: true, power: 1.1, windup: 600, recover: 1100 },
        { id: 'throw', name: 'Mjolnir throw', kind: 'damage', needs: ['mjolnir'], reach: 'ranged', domain: 'physical', bodily: true, weapon: true, power: 1, windup: 600, recover: 1300, cooldown: 4000, flight: 50 },
        // Thor: Ragnarok (2017): he summoned lightning without the hammer.
        { id: 'lightning', signature: true, name: 'lightning from his own body', kind: 'damage', needs: [], reach: 'ranged', domain: 'energy', tier: 3, power: 1.35, windup: 900, recover: 1200, cooldown: 6000 },
        { id: 'fists', name: 'bare hands', kind: 'damage', needs: [], reach: 'melee', domain: 'physical', bodily: true, weapon: true, power: 0.85, windup: 500, recover: 1000 },
      ],
    },
    'mcu:Hela': {
      gear: {},
      moves: [
        { id: 'swords', signature: true, name: 'Necrosword barrage', kind: 'damage', needs: [], reach: 'ranged', domain: 'magic', tier: 4, power: 1.35, windup: 800, recover: 1200, cooldown: 5000, flight: 50 },
        { id: 'blades', name: 'blade strike', kind: 'damage', needs: [], reach: 'melee', domain: 'physical', bodily: true, weapon: true, power: 1, windup: 550, recover: 1100 },
        // Used only on an item whose own entry names her as the one who broke it.
        { id: 'crush', name: 'crushing grip', kind: 'disarm', onlyNamed: true, needs: [], reach: 'ranged', domain: 'physical', tier: 4, windup: 400, recover: 900, cooldown: 8000, flight: 0, source: MJOLNIR },
      ],
    },
    'dc:The Flash (Barry Allen)': {
      // His record: super-speed depends on an active connection to the Speed Force.
      haste: { needs: ['speedForce'], source: 'https://dc.fandom.com/wiki/Barry_Allen' },
      gear: { speedForce: { name: 'the Speed Force', kind: 'body', source: 'https://dc.fandom.com/wiki/Barry_Allen' } },
      moves: [
        { id: 'blur', name: 'super-speed strikes', kind: 'damage', needs: ['speedForce'], reach: 'melee', domain: 'physical', bodily: true, weapon: true, power: 1, windup: 600, recover: 1100 },
        { id: 'bolt', signature: true, name: 'Speed Force lightning', kind: 'damage', needs: ['speedForce'], reach: 'ranged', domain: 'energy', tier: 3, power: 1.35, windup: 900, recover: 1200, cooldown: 6000 },
        { id: 'fists', name: 'bare hands', kind: 'damage', needs: [], reach: 'melee', domain: 'physical', bodily: true, weapon: true, power: 0.6, windup: 500, recover: 1000 },
      ],
    },
    'mcu:Juggernaut': {
      gear: {},
      moves: [
        { id: 'fists', name: 'crushing fists', kind: 'damage', needs: [], reach: 'melee', domain: 'physical', bodily: true, weapon: true, power: 1, windup: 600, recover: 1100 },
        // `steady`: his record says only the Hulk as War has stopped him in motion by strength.
        { id: 'charge', signature: true, name: 'Unstoppable charge', kind: 'damage', needs: [], reach: 'melee', domain: 'physical', bodily: true, power: 1.35, windup: 900, recover: 1200, cooldown: 6000, trample: true, steady: true, source: 'https://en.wikipedia.org/wiki/Juggernaut_(Marvel_Comics)' },
      ],
    },
    'mcu:Hulk': {
      gear: {},
      moves: [
        { id: 'smash', name: 'smash', kind: 'damage', needs: [], reach: 'melee', domain: 'physical', bodily: true, weapon: true, power: 1, windup: 600, recover: 1100 },
        { id: 'clap', name: 'Thunderclap shockwave', kind: 'damage', needs: [], reach: 'ranged', domain: 'physical', bodily: true, power: 1.1, windup: 800, recover: 1200, cooldown: 7000, flight: 340 },
      ],
    },
  };
  const api = { KITS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.DA_V3_KITS = api;
})(typeof window !== 'undefined' ? window : globalThis);
