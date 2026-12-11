/* Battle Viewer prototype: recorder.
 *
 * Plays one Battle Royale through the game's own playGame() and returns a plain-data replay the
 * viewer can animate. Nothing here decides an outcome: the recorder only listens.
 *
 *  - The fight is the engine's opt-in debug trace (resolveBrawlCombat's `trace` option).
 *  - Troop counts are read from the army module's own state after every strike.
 *
 * Both are captured by wrapping two entry points for the length of one call and restoring them
 * afterwards, so the engine files are untouched and the random stream is consumed exactly as in
 * a normal game (the same seed gives the same result as an unrecorded playGame).
 */
(function (root) {
  'use strict';

  const EVENT_FIELDS = ['round', 'type', 'side', 'attacker', 'target', 'fighter', 'by', 'move', 'domain',
    'incoming', 'absorbed', 'prevented', 'hp', 'ko', 'amount', 'targeting', 'finisher', 'counter'];

  function snapshot(states) {
    return states.map(s => ({
      units: Object.fromEntries(s.companies.map(c => [c.id, c.units])),
      independent: s.independent, casualties: s.casualties, phase: s.phase,
    }));
  }

  // The roster facts a stand-in figure is drawn from (see avatars.js). Plain data, no art.
  function describe(app, c) {
    return { id: c.id, n: c.n, e: c.e || '', t: c.t || '', pool: c.pool, g: c.g || [], taxonomy: c.taxonomy || [], archetype: c.archetype || null, a: c.a,
      tags: app.characterAbilityTags ? (app.characterAbilityTags(c) || []).filter(Boolean) : [],
      kit: c.pool === 'nba' && app.kitFor ? app.kitFor(c) : null, number: c.pool === 'nba' && app.jerseyNum ? app.jerseyNum(c) : '' };
  }

  /* app: the game's own functions and data ({playGame, teamScore, rngFrom, armyCatalog,
   *      DA_ARMY_BATTLE, DA_BRAWL_COMBAT, characterAbilityTags, characterImage}).
   * setup: {rosters:[{tk1,tk2,d1,d2,d3,bn,cmd}, ...], names:[a,b], armyIds:[a,b]|null,
   *         fieldName:string|null, seed:number|string, sigma:number}
   */
  function record(app, setup) {
    const { rosters, names = ['Team A', 'Team B'], seed = 1, sigma = 7 } = setup;
    const armyIds = setup.armyIds && setup.armyIds[0] && setup.armyIds[1] ? setup.armyIds : null;
    const teams = rosters.map(r => app.teamScore('brawl', r));
    const forces = armyIds ? armyIds.map(id => app.armyCatalog.find(f => f.id === id)) : null;
    if (forces && forces.some(f => !f)) throw new Error('Unknown army');
    if (forces) {
      teams.forEach((t, i) => { t.armyId = armyIds[i]; });
      const field = setup.fieldName ? app.DA_ARMY_BATTLE.fields.find(f => f.name === setup.fieldName) : null;
      if (setup.fieldName && !field) throw new Error('Unknown battlefield');
      if (field) teams[0].armyField = field;
    }

    const combatApi = app.DA_BRAWL_COMBAT, armyApi = app.DA_ARMY_BATTLE;
    const resolve0 = combatApi.resolveBrawlCombat, start0 = armyApi.startBattle;
    const snaps = [];
    let armyStart = null, usedField = null, result;
    armyApi.startBattle = (f, t, field, rng) => {
      const army = start0(f, t, field, rng);
      const read = () => snapshot(army.report().states);
      usedField = field; armyStart = read();
      return {
        ...army,
        strike: (...a) => { const v = army.strike(...a); snaps.push(read()); return v; },
        // A defeat moves the fallen hero's troops; fold it into the strike that caused it.
        defeat: (...a) => { const v = army.defeat(...a); if (snaps.length) snaps[snaps.length - 1] = read(); return v; },
      };
    };
    combatApi.resolveBrawlCombat = (A, B, ratings, rng, options = {}) => resolve0(A, B, ratings, rng, { ...options, trace: true });
    try {
      result = app.playGame('brawl', teams[0], teams[1], sigma, app.rngFrom(seed));
    } finally {
      combatApi.resolveBrawlCombat = resolve0; armyApi.startBattle = start0;
    }
    const combat = result.combat;
    if (!combat || !combat.events) throw new Error('No Battle Royale trace was produced');

    let hit = 0;
    const events = combat.events.map(e => {
      const out = {};
      for (const k of EVENT_FIELDS) if (e[k] !== undefined) out[k] = e[k];
      if (e.type === 'hit' && forces) out.army = snaps[hit++] || null;
      return out;
    });

    const sides = teams.map((team, side) => {
      const byId = new Map(team.rows.filter(r => r.cand).map(r => [r.cand.id, r]));
      const fighters = combat.sides[side].fighters.map(f => {
        const row = byId.get(f.id), c = row && row.cand;
        const troops = !row;
        return {
          id: f.id, name: f.name,
          role: troops ? 'troops' : row.pos.bench ? 'reinforcement' : row.pos.coach ? 'commander' : 'hero',
          slot: troops || row.pos.bench || row.pos.coach ? 'reserve' : row.pos.id,
          maxHp: f.maxHp, endHp: f.hp, kos: f.kos, dmg: f.dmg, powerMove: f.powerMove || '',
          pool: c ? c.pool : 'army', size: c ? c.a[3] : 50,
          tags: c && app.characterAbilityTags ? (app.characterAbilityTags(c) || []).filter(Boolean) : [],
          image: c && app.characterImage ? app.characterImage(c) : '',
          look: c ? describe(app, c) : null,
        };
      });
      const cmd = team.rows.find(r => r.pos.coach && r.cand);
      const force = forces && forces[side];
      return {
        name: names[side], rating: Math.round(team.rating * 10) / 10,
        commander: cmd ? cmd.cand.n : '',
        army: force ? { id: force.id, name: force.name, units: force.deployment.units,
          unitType: force.deployment.unitType || '', commanderMatch: !!cmd && cmd.cand.id === force.commanderId } : null,
        fighters, kos: combat.sides[side].kos, survivors: combat.sides[side].survivors,
        damage: combat.sides[side].damage,
      };
    });

    return {
      version: 1, seed, sigma,
      field: usedField ? { name: usedField.name, frontage: usedField.frontage, range: usedField.range } : null,
      winner: combat.winner, rounds: combat.rounds, line: combat.line,
      truncated: combat.events.length >= 1500,
      sides, armyStart, armyEnd: forces ? snapshot(combat.army.states) : null, events,
    };
  }

  const api = { record, snapshot, describe };
  if (root) root.DA_BATTLE_RECORDER = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
