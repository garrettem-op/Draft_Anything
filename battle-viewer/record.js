/* Battle Viewer prototype: recorder.
 *
 * Plays one Battle Royale through the game's own playGame() and returns a plain-data replay the
 * viewer can animate. Nothing here decides an outcome: the recorder only listens.
 *
 *  - The fight is the engine's opt-in debug trace (resolveBrawlCombat's `trace` option).
 *  - Troop counts are read from the army module's own state after every strike.
 *  - A Reinforcement or Commander who never had to fight is still listed (waiting: true): both stand
 *    behind the five from the start, and leaderless troops fall back to guard the Commander.
 *
 * Both are captured by wrapping two entry points for the length of one call and restoring them
 * afterwards, so the engine files are untouched and the random stream is consumed exactly as in
 * a normal game (the same seed gives the same result as an unrecorded playGame).
 */
(function (root) {
  'use strict';

  const EVENT_FIELDS = ['round', 'type', 'side', 'attacker', 'target', 'fighter', 'by', 'healed', 'move', 'domain',
    'incoming', 'absorbed', 'troops', 'prevented', 'hp', 'ko', 'amount', 'targeting', 'friendlyFire', 'controller', 'finisher', 'counter', 'replaces', 'position', 'units', 'from', 'to',
    'stage', 'item', 'name', 'effect', 'onEnemy', 'holder', 'twist', 'say']; // Version 3 item events

  function snapshot(states) {
    return states.map(s => ({
      units: Object.fromEntries(s.companies.map(c => [c.id, c.units])),
      independent: s.independent, casualties: s.casualties, phase: s.phase,
    }));
  }

  // The name a form fights under (data/form-names.js).
  const shown = (app, c) => typeof app.daShownName === 'function' ? app.daShownName(c) : typeof root !== 'undefined' && root.daShownName ? root.daShownName(c) : c.n;

  // The roster facts a stand-in figure is drawn from (see avatars.js). Plain data, no art.
  function describe(app, c) {
    // Who this is to attack-looks.js (a form has its own name there), and the kind of power behind their signature move.
    const signature = app.DA_BRAWL_COMBAT && app.DA_BRAWL_COMBAT.signatureOf ? app.DA_BRAWL_COMBAT.signatureOf(c) : null;
    return { who: c.pool + ':' + (c.variantBase ? c.variantBase + '|' : '') + c.n, power: signature ? signature.domain : '', id: c.id, n: c.n, e: c.e || '', t: c.t || '', pool: c.pool, g: c.g || [], taxonomy: c.taxonomy || [], archetype: c.archetype || null, a: c.a,
      tags: app.characterAbilityTags ? (app.characterAbilityTags(c) || []).filter(Boolean) : [],
      god: !!(app.DA_TIER_FILTER && app.DA_TIER_FILTER.tierOf(c) === 'god'),
      kit: c.pool === 'nba' && app.kitFor ? app.kitFor(c) : null, number: c.pool === 'nba' && app.jerseyNum ? app.jerseyNum(c) : '' };
  }

  /* app: the game's own functions and data ({playGame, teamScore, rngFrom, armyCatalog,
   *      DA_ARMY_BATTLE, DA_BRAWL_COMBAT, characterAbilityTags, characterImage}).
   * setup: {rosters:[{tk1,tk2,d1,d2,d3,bn,cmd}, ...], names:[a,b], armyIds:[a,b]|null,
   *         fieldName:string|null, seed:number|string, sigma:number}
   */
  // Runs `play` with the fight trace switched on and the army's troop counts read after every
  // strike, then puts the two engine entry points back. Listening only: no random draw is added.
  function capture(app, play) {
    const combatApi = app.DA_BRAWL_COMBAT, armyApi = app.DA_ARMY_BATTLE;
    const resolve0 = combatApi.resolveBrawlCombat, start0 = armyApi.startBattle;
    const cap = { snaps: [], tactics: [], style: null, armyStart: null, field: null, result: null };
    armyApi.startBattle = (f, t, field, rng) => {
      const army = start0(f, t, field, rng);
      const read = () => snapshot(army.report().states);
      // A game replayed after an unresolved result starts over: keep only the fight that counted.
      cap.snaps = []; cap.tactics = []; cap.field = field; cap.armyStart = read();
      // How each army fights (its style and any armoured support), as the army module reports it.
      const rpt = army.report();
      cap.style = rpt.doctrines ? { doctrines: rpt.doctrines.slice(), walkers: (rpt.walkers || []).slice(), supports: (rpt.supports || []).map(x => x && { ...x }), kits: (rpt.kits || []).map(x => x && { ...x }) } : null;
      return {
        ...army,
        strike: (...a) => { const v = army.strike(...a); cap.snaps.push(read()); const tc = army.tactic ? army.tactic() : null; cap.tactics.push(tc ? { ...tc } : null); return v; },
        // A defeat moves the fallen hero's troops; fold it into the strike that caused it.
        defeat: (...a) => { const v = army.defeat(...a); if (cap.snaps.length) cap.snaps[cap.snaps.length - 1] = read(); return v; },
      };
    };
    combatApi.resolveBrawlCombat = (A, B, ratings, rng, options = {}) => resolve0(A, B, ratings, rng, { ...options, trace: true });
    try { cap.result = play(); }
    finally { combatApi.resolveBrawlCombat = resolve0; armyApi.startBattle = start0; }
    return cap;
  }

  function styleOf(app, id) {
    const d = id && app.DA_ARMY_BATTLE && app.DA_ARMY_BATTLE.DOCTRINES && app.DA_ARMY_BATTLE.DOCTRINES[id];
    return d ? { id: d.id, name: d.name, summary: d.summary } : null;
  }
  // Turns one captured fight into the plain-data replay the viewer plays.
  function assemble(app, teams, names, cap, meta = {}) {
    const combat = cap.combat, traced = cap.events;
    const catalog = app.armyCatalog || app.DA_ARMY_CATALOG || [];
    const forces = cap.armyStart ? teams.map(t => catalog.find(f => f.id === t.armyId)) : null;
    let hit = 0;
    const events = traced.map(e => {
      const out = {};
      for (const k of EVENT_FIELDS) if (e[k] !== undefined) out[k] = e[k];
      if (e.type === 'hit' && forces) {
        const tc = cap.tactics && cap.tactics[hit];
        // Only what the viewer stages: flank, volley, charge, surround, a warded blow, a riposte, walker fire.
        if (tc && Object.keys(tc).length > 2) out.tactic = tc;
        out.army = cap.snaps[hit++] || null;
      }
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
      // The Reinforcement and the Commander are on the field from the start, behind the five, even in a
      // battle where they never have to fight.
      for (const row of [team.rows.find(r => r.pos.bench && r.cand), cmd]) {
        if (!row || fighters.some(f => f.id === row.cand.id)) continue;
        const c = row.cand;
        fighters.push({ id: c.id, name: shown(app, c), role: row.pos.bench ? 'reinforcement' : 'commander', slot: 'reserve', waiting: true, maxHp: 1, endHp: 1, kos: 0, dmg: 0, powerMove: '',
          pool: c.pool, size: c.a[3],
          tags: app.characterAbilityTags ? (app.characterAbilityTags(c) || []).filter(Boolean) : [],
          image: app.characterImage ? app.characterImage(c) : '', look: describe(app, c) });
      }
      return {
        name: names[side],
        commander: cmd ? shown(app, cmd.cand) : '',
        army: force ? { id: force.id, name: force.name, units: force.deployment.units,
          unitType: force.deployment.unitType || '', commanderMatch: !!cmd && (app.DA_ARMY_COMMAND ? app.DA_ARMY_COMMAND.relation(force, cmd.cand).kind === 'affinity' : cmd.cand.id === force.commanderId),
          style: styleOf(app, cap.style && cap.style.doctrines[side]), walker: (cap.style && cap.style.walkers[side]) || null,
          support: (cap.style && cap.style.supports && cap.style.supports[side]) || null,
          kit: (cap.style && cap.style.kits && cap.style.kits[side]) || null } : null,
        fighters, kos: combat.sides[side].kos, survivors: combat.sides[side].survivors,
        damage: combat.sides[side].damage,
      };
    });

    return {
      version: 1, seed: meta.seed, sigma: meta.sigma,
      field: cap.field ? { name: cap.field.name, frontage: cap.field.frontage, range: cap.field.range, medium: cap.field.medium || 'land' } : null,
      winner: combat.winner, rounds: combat.rounds, line: combat.line,
      truncated: traced.length >= 1500,
      sides, armyStart: cap.armyStart, armyEnd: forces && combat.army ? snapshot(combat.army.states) : null, events,
    };
  }

  // The same battle seen from the other bench: side 0 and side 1 trade places.
  function flip(rep) {
    const swap = a => a ? [a[1], a[0]] : a;
    return { ...rep, winner: rep.winner === null || rep.winner === undefined ? rep.winner : 1 - rep.winner, sides: swap(rep.sides),
      armyStart: swap(rep.armyStart), armyEnd: swap(rep.armyEnd),
      events: rep.events.map(e => ({ ...e, ...(e.side === 0 || e.side === 1 ? { side: 1 - e.side } : {}), ...(e.army ? { army: swap(e.army) } : {}), ...(e.tactic ? { tactic: { ...e.tactic, side: 1 - e.tactic.side } } : {}) })) };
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
    if (armyIds) {
      if (armyIds.some(id => !app.armyCatalog.find(f => f.id === id))) throw new Error('Unknown army');
      teams.forEach((t, i) => { t.armyId = armyIds[i]; });
      const field = setup.fieldName ? app.DA_ARMY_BATTLE.fields.find(f => f.name === setup.fieldName) : null;
      if (setup.fieldName && !field) throw new Error('Unknown battlefield');
      if (field) teams[0].armyField = field;
    }
    // Version 3 items: `items` is one decision per side, { id, hero }, as the game stores it.
    if (setup.items) teams.forEach((t, i) => { if (setup.items[i]) t.item = setup.items[i]; });
    // When the game itself keeps replays (see install), go under that so the trace is read here.
    const play = app.playGame.original || app.playGame;
    const cap = capture(app, () => play('brawl', teams[0], teams[1], sigma, app.rngFrom(seed)));
    const combat = cap.result.combat;
    if (!combat || !combat.events) throw new Error('No Battle Royale trace was produced');
    return assemble(app, teams, names, { ...cap, combat, events: combat.events }, { seed, sigma });
  }

  /* In the game itself: keep what a replay needs for every Battle Royale that playGame resolves.
   * `game` is the game's global object. The trace is taken off the result again, so a result looks
   * exactly as it does without this, and what was kept is dropped with the result (WeakMap).
   * Returns { replayFor(combat, names) } where combat is a result's `combat`, or the same thing
   * shown from the other side (the game reverses `sides` for the second player).
   */
  function install(game) {
    if (game.playGame.original) return game.DA_BATTLE_REPLAYS;
    const play0 = game.playGame, kept = new WeakMap();
    const wrapped = function (sportKey, A, B) {
      if (sportKey !== 'brawl') return play0.apply(this, arguments);
      const args = arguments, self = this;
      const cap = capture(game, () => play0.apply(self, args));
      const combat = cap.result && cap.result.combat;
      if (combat && combat.events) {
        const events = combat.events; delete combat.events;
        if (combat.sides && combat.sides[0]) kept.set(combat.sides[0], { teams: [A, B], combat, events, snaps: cap.snaps, tactics: cap.tactics, style: cap.style, armyStart: combat.army ? cap.armyStart : null, field: combat.army ? cap.field : null });
      }
      return cap.result;
    };
    wrapped.original = play0;
    game.playGame = wrapped;
    const api = {
      has(combat) { return !!(combat && combat.sides && (kept.has(combat.sides[0]) || kept.has(combat.sides[1]))); },
      replayFor(combat, names = ['Your team', 'Opponent']) {
        if (!api.has(combat)) return null;
        const flipped = !kept.has(combat.sides[0]), cap = kept.get(combat.sides[flipped ? 1 : 0]);
        const rep = assemble(game, cap.teams, flipped ? [names[1], names[0]] : names, cap);
        return flipped ? flip(rep) : rep;
      },
    };
    game.DA_BATTLE_REPLAYS = api;
    return api;
  }

  const api = { record, snapshot, describe, capture, assemble, flip, install };
  if (root) root.DA_BATTLE_RECORDER = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
