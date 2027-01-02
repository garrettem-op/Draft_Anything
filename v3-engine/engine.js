/* V3 pilot: a fight resolved action by action on a simulated clock. NOT loaded by the game (see v3-engine/README.md).
 *
 * Two ideas are being tested here (issue #725, pillars 1 and 3):
 *   1. every action has a wind-up, a flight time, a recovery and a cooldown, and can be stopped before it is released;
 *   2. a move names what it needs (a bow, a wand, nothing), and what it needs can be lost, recovered or destroyed.
 * No rule here names a character. Who carries what, and why it resists, is data in kits.js.
 */
(function (root) {
  'use strict';
  const { PHASE, createClock, createDice } = typeof module !== 'undefined' && module.exports ? require('./clock.js') : root.DA_V3_CLOCK;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  // Every number below is first-pass game tuning, not a claim about any character. Times are milliseconds.
  const TUNING = Object.freeze({
    gap: 20, reach: 2,                      // metres between two sides at the start, and once in close combat
    react: 900, reactPerReflex: 6, reactJitter: 240, // first action: 900 - 6 x Reflexes, plus up to 240
    move: 4, movePerSpeed: 0.04, moveClass: [1, 2, 8, 40], // metres a second by Speed, times the documented speed class
    execBase: 1.3, execPerSkill: 0.004,     // weapon skill shortens a weapon's wind-up and recovery, never a spell's
    haste: 0.6,                             // a hasty fighter's first reaction and wind-ups take this share of the usual time
    stagger: 0.22,                          // one blow worth this share of full health breaks a wind-up or a retrieval
    fling: [10, 20], airborne: 1000, pickUp: 600, // metres a taken weapon flies, how long it is in the air, and picking it up.
                                            // Together about five seconds out of play, the owner's own example (#725)
    disarmBase: 0.55, disarmRange: [0.15, 0.9], wary: 12, // the grip contest; each earlier loss tightens the grip
    wardGap: 2, wardSlip: 0.25,             // a ward this many tiers above the spell cannot be moved; one tier: a quarter
    horizon: 10000,                         // how far ahead a fighter plans
    cap: 180000,                            // three minutes, then the side with more health left wins
  });

  /* An actor is anything that acts on the clock: a hero now, a company of troops or a Reinforcement later. The clock
   * and the queue know nothing about heroes. `troops` is how many bodies the health stands for: such an actor's blows
   * weaken as it is worn down. Whether troops should threaten heroes is the owner's open question, not settled here. */
  function makeActor(spec, side) {
    const gear = {};
    for (const [id, g] of Object.entries(spec.gear || {})) gear[id] = { id, ...g, state: 'ready', losses: 0, until: 0, metres: 0 };
    for (const m of spec.moves) for (const need of m.needs || []) if (!gear[need]) throw new Error(spec.name + ': ' + m.name + ' needs unknown gear ' + need);
    if (!spec.moves.some(m => m.kind === 'damage' && !(m.needs || []).length)) throw new Error(spec.name + ' has no attack that needs nothing');
    return { ...spec.stats, id: spec.id, name: spec.name, side, troops: spec.troops || 0, back: !!spec.back, haste: spec.haste || null, gear, moves: spec.moves,
      hp: spec.stats.maxHp, shield: spec.stats.shield || 0, down: false, count: 0, action: null, busyUntil: 0,
      ready: {}, used: {}, close: new Set(), learned: new Set(), dealt: 0, taken: 0, hits: 0, swings: 0, kos: 0, downAt: null };
  }

  const usable = (a, move, now) => (move.needs || []).every(n => a.gear[n].state === 'ready') &&
    (a.ready[move.id] || 0) <= now && (!move.uses || (a.used[move.id] || 0) < move.uses);
  const pace = (a, move) => move.weapon ? Math.max(0.6, TUNING.execBase - TUNING.execPerSkill * a.strikeSpeed) : 1;
  const metresPerSecond = a => (TUNING.move + TUNING.movePerSpeed * a.speed) * TUNING.moveClass[a.speedClass || 0];
  const travel = (a, metres) => Math.max(0, Math.round(metres / metresPerSecond(a) * 1000));
  // A weapon still in the air can be chased, not picked up.
  const fetchTime = (a, metres, airborne) => Math.max(travel(a, metres), airborne) + TUNING.pickUp;
  const strengthLeft = a => a.troops ? Math.ceil(a.hp / a.maxHp * a.troops) / a.troops : 1;

  // The live engine's own hit chance, defence and body-tier arithmetic (data/brawl-combat.js), applied to one action.
  function hitChance(a, t, move) {
    let p = clamp(0.79 + 0.0014 * (a.accuracy - t.reflex) + 0.0011 * (a.strikeSpeed - t.agility), 0.53, 0.97);
    if (['magic', 'psychic', 'reality', 'cosmic'].includes(move.domain)) p = Math.max(p, clamp(0.78 + 0.025 * ((move.tier || 1) - 3) + 0.0005 * (a.focus - t.reflex), 0.66, 0.94));
    else if (move.bodily && t.parry && a.strikeTier - t.guardTier < 2) p = Math.max(0.53, p - t.parry);
    return p;
  }
  function damage(a, t, move, r1, r2) {
    const gapUp = move.bodily && t.ordinary ? Math.max(0, a.strikeTier - t.guardTier) : 0;
    const raw = Math.max(1, Math.round(a.attack * 1.14 * move.power * strengthLeft(a) * (0.83 + 0.34 * r1) * (gapUp >= 2 ? 1 + 0.25 * gapUp : 1)));
    let block = t.defense * (0.88 + 0.24 * r2);
    if ((t.guard || []).includes(move.domain)) block += raw * 0.13;
    // As in the live engine, only a signature power passes a tougher body; an ordinary spell or shot does not.
    if (move.bodily || !move.signature) block += raw * Math.min(t.guardTier > 3 ? 0.45 : 0.32, 0.11 * Math.max(0, t.guardTier - a.strikeTier));
    return { raw, prevented: clamp(Math.round(block), 0, raw - 1) };
  }
  // Haste (the live engine's 'haste' effect) makes a fighter act sooner. It shortens the wait before a blow, not the
  // recovery after it, and it can need something: a speedster cut off from the source of the speed loses it.
  const hasty = a => !!a.haste && a.haste.needs.every(n => a.gear[n].state === 'ready');
  const windupOf = (a, move) => Math.round(move.windup * pace(a, move) * (hasty(a) ? TUNING.haste : 1));
  const cycle = (a, move) => windupOf(a, move) + move.recover * pace(a, move);
  const expected = (a, t, move) => { const d = damage(a, t, move, 0.5, 0.5); return hitChance(a, t, move) * (d.raw - d.prevented); };
  const rate = (a, t, move) => expected(a, t, move) / Math.max(cycle(a, move), move.cooldown || 0) * 1000;

  /* Taking what the target holds. Four separate questions, in the owner's order (issue #725, 2026-12-01): did it reach
   * (asked by the caller), can it affect this item at all, is it strong enough, and what happens next. */
  const gripChance = (caster, target, move, item) => clamp(TUNING.disarmBase + (caster.will + 8 * ((move.tier || 1) - 2)
    - 0.5 * target.strength - 0.5 * target.reflex - TUNING.wary * item.losses) / 100, ...TUNING.disarmRange);
  function takeItem(caster, target, move, item, roll) {
    const named = (item.brokenBy || []).find(x => x.by === caster.id);
    const ward = named ? 0 : item.ward || 0, over = ward - (move.tier || 1);
    if (over >= TUNING.wardGap) return { outcome: 'resisted', chance: 0, reason: item.wardBasis };
    let chance = gripChance(caster, target, move, item);
    if (over > 0) chance *= TUNING.wardSlip;
    if (roll >= chance) return { outcome: 'held on', chance, reason: target.name + ' kept a grip on ' + item.name };
    return named ? { outcome: 'destroyed', chance, reason: named.basis } : { outcome: 'taken', chance, reason: '' };
  }

  // `sides` is [[spec, ...], [spec, ...]]. options.without: move ids left out, to measure what they change.
  // It also takes 'haste' and 'trample', which switch that rule off.
  // options.open: { actorId: moveId }, a drafted order to open with that move even if the fighter would not choose it.
  function resolve(sides, seed, options = {}) {
    const off = options.without || [];
    const clock = createClock(), roll = createDice(String(seed)), log = [], takes = [];
    const actors = sides.flatMap((team, side) => team.map(spec => makeActor({ ...spec, haste: off.includes('haste') ? null : spec.haste, moves: spec.moves.filter(m => !off.includes(m.id)) }, side)));
    if (new Set(actors.map(a => a.id)).size !== actors.length) throw new Error('V3: every actor needs its own id');
    if (![0, 1].every(s => actors.some(a => a.side === s))) throw new Error('V3: both sides need an actor');
    const byId = new Map(actors.map(a => [a.id, a]));
    const note = event => { const e = { id: log.length, at: clock.now, ...event }; log.push(e); return e; };
    const standing = side => actors.filter(a => a.side === side && !a.down);
    // The front rank is met first; within a rank, the order the side was fielded in.
    const foes = a => standing(1 - a.side).sort((x, y) => x.back - y.back);
    const decideAt = (a, at) => { a.busyUntil = at; clock.schedule(at, PHASE.DECIDE, { actor: a.id, turn: ++a.count }); };
    const metresTo = (a, t) => a.close.has(t.id) ? TUNING.reach : TUNING.gap;
    const approach = (a, t, move) => move.reach === 'melee' && !a.close.has(t.id) ? travel(a, TUNING.gap - TUNING.reach) : 0;
    let over = false;

    // The best plan for the next few seconds: damage over the horizon after the time it takes to get into range.
    function bestAttack(a, t, moves) {
      let best = null;
      for (const move of moves) {
        const start = approach(a, t, move);
        // Damage past the target's last health counts only if the move can carry it into someone behind.
        const blow = expected(a, t, move), spare = Math.max(0, blow - t.hp);
        const spills = move.trample && !off.includes('trample') && standing(t.side).some(x => x !== t && x.back);
        // A charge that could run on into the rear is kept for the finishing blow, unless it would be ready again by then
        // (its side meets the front rank together, so the target falls that much sooner).
        const other = moves.filter(m => m !== move && !m.cooldown).sort((x, y) => rate(a, t, y) - rate(a, t, x))[0];
        if (spills && other && blow / hitChance(a, t, move) < t.hp && t.hp / (rate(a, t, other) + helpAgainst(a, t)) * 1000 < move.cooldown) continue;
        const value = (blow - (spills ? 0 : spare)) / (cycle(a, move) + start * 0.5);
        if (!best || value > best.value + 1e-9) best = { move, target: t, value, start };
      }
      return best;
    }
    // What the rest of the side can do to this target each second.
    const helpAgainst = (a, t) => standing(a.side).filter(x => x !== a).reduce((n, x) => n + Math.max(0, ...x.moves.filter(m => m.kind === 'damage' && usable(x, m, clock.now)).map(m => rate(x, t, m))), 0);
    const yieldOver = (a, t, moves, wait) => Math.max(0, ...moves.map(m => rate(a, t, m) * Math.max(0, TUNING.horizon - wait - approach(a, t, m)) / 1000));

    function decide(a) {
      const enemies = foes(a);
      if (!enemies.length) return;
      const now = clock.now;
      // Stay on one opponent until it falls; then the front rank comes first.
      const target = enemies.find(t => t.id === a.focusOn) || enemies[0];
      a.focusOn = target.id;
      const attacks = a.moves.filter(m => m.kind === 'damage');
      const open = attacks.filter(m => usable(a, m, now));

      // Something is missing: is it worth the time to fetch it?
      const lost = Object.values(a.gear).filter(g => g.state === 'lost' && !g.recall);
      for (const item of lost) {
        const take = [...takes].reverse().find(x => x.item === item.id && x.target === a.id);
        const wait = fetchTime(a, item.metres, Math.max(0, item.until - now));
        const withIt = attacks.filter(m => (m.needs || []).every(n => n === item.id || a.gear[n].state === 'ready'));
        if (take && withIt.some(m => (m.needs || []).includes(item.id))) take.movesDenied++;
        if (yieldOver(a, target, withIt, wait) > yieldOver(a, target, open, 0)) {
          const e = note({ type: 'fetch', by: a.id, item: item.name, takes: wait, cause: take?.event });
          // Going after it breaks off any close fight.
          for (const t of enemies) { a.close.delete(t.id); t.close.delete(a.id); }
          a.action = { turn: a.count, kind: 'fetch', item: item.id, event: e.id };
          clock.schedule(now + wait, PHASE.RECOVER, { actor: a.id, turn: a.count, item: item.id, how: 'fetched' });
          return;
        }
      }

      // A disarm is worth casting when what it should deny beats what an attack would do in the same time.
      let plan = bestAttack(a, target, open);
      const order = a.used[options.open?.[a.id]] ? null : a.moves.find(m => m.id === options.open?.[a.id] && usable(a, m, now));
      if (order) { begin(a, { move: order, target, start: approach(a, target, order) }); return; }
      for (const move of a.moves.filter(m => m.kind !== 'damage' && usable(a, m, now))) {
        // Like an attack, it meets the front rank first (the live engine's lane rule).
        for (const t of enemies.filter(x => x.back === enemies[0].back)) {
          const item = pickItem(t, move, a);
          if (!item || a.learned.has(move.id + '>' + t.id + '>' + item.id)) continue;
          // What the target would lose over the horizon if it worked: it either waits for the item or fights on without it.
          const all = t.moves.filter(m => m.kind === 'damage'), rest = all.filter(m => !(m.needs || []).includes(item.id));
          const gone = move.onlyNamed ? TUNING.horizon : move.kind === 'suppress' ? move.lasts : item.recall || fetchTime(t, (TUNING.fling[0] + TUNING.fling[1]) / 2, TUNING.airborne);
          // It can see what the target holds and how firmly, but learns of a ward only by trying.
          const odds = move.kind === 'suppress' ? 1 : gripChance(a, t, move, item);
          const denied = odds * (yieldOver(t, a, all, 0) - Math.max(yieldOver(t, a, all, gone), yieldOver(t, a, rest, 0)));
          const spent = plan ? plan.value * cycle(a, move) : 0;
          if (denied > spent && (!plan?.denied || denied > plan.denied)) plan = { ...(plan || {}), move, target: t, start: 0, denied, value: plan?.value || 0 };
        }
      }
      if (!plan) { decideAt(a, now + 250); return; }
      begin(a, plan);
    }
    // What a taking or suppressing move would go for: the item the target's strongest move depends on.
    function pickItem(t, move, a) {
      const affects = move.affects || ['held'];
      const options = Object.values(t.gear).filter(g => g.state === 'ready' && affects.includes(g.kind) &&
        (!move.onlyNamed || (g.brokenBy || []).some(x => x.by === a.id)));
      const worth = g => Math.max(0, ...t.moves.filter(m => m.kind === 'damage' && (m.needs || []).includes(g.id)).map(m => m.power));
      return options.sort((x, y) => worth(y) - worth(x) || x.id.localeCompare(y.id))[0] || null;
    }

    function begin(a, { move, target, start }) {
      const windup = windupOf(a, move);
      const e = note({ type: 'start', by: a.id, target: target.id, move: move.name, closing: start, windup });
      a.action = { turn: a.count, kind: 'move', move, target: target.id, event: e.id, closes: start > 0 };
      clock.schedule(clock.now + start + windup, PHASE.RELEASE, { actor: a.id, turn: a.count });
    }
    // Stops whatever has not been released yet. Whatever has already left the hand flies on.
    function stop(a, why, cause, delay) {
      const act = a.action;
      if (!act) return false;
      note({ type: 'stopped', by: a.id, move: act.kind === 'fetch' ? 'fetching ' + a.gear[act.item].name : act.move.name, why, cause });
      a.action = null;
      decideAt(a, clock.now + delay);
      return true;
    }

    function release(a, turn) {
      if (a.down || !a.action || a.action.turn !== turn) return;
      const { move, target: tid, event, closes } = a.action, t = byId.get(tid);
      a.action = null;
      if (closes) { a.close.add(tid); t.close.add(a.id); }
      if (t.down) { note({ type: 'stopped', by: a.id, move: move.name, why: t.name + ' is already down', cause: event }); decideAt(a, clock.now); return; }
      a.used[move.id] = (a.used[move.id] || 0) + 1;
      a.ready[move.id] = clock.now + (move.cooldown || 0);
      const flight = move.flight ? Math.round(metresTo(a, t) / move.flight * 1000) : 0;
      const e = note({ type: 'release', by: a.id, target: tid, move: move.name, flight, cause: event });
      clock.schedule(clock.now + flight, PHASE.IMPACT, { actor: a.id, turn, move, target: tid, event: e.id, left: strengthLeft(a) });
      decideAt(a, clock.now + Math.max(1, Math.round(move.recover * pace(a, move))));
    }

    // Every blow landing at this instant is measured against the same moment, then all of them count together.
    function impacts(events) {
      const landed = [];
      for (const { actor, turn, move, target, event } of events) {
        const a = byId.get(actor), t = byId.get(target);
        if (t.down) { note({ type: 'wasted', by: actor, target, move: move.name, cause: event }); continue; }
        a.swings++;
        if (roll(actor, turn, 'hit') >= hitChance(a, t, move)) { note({ type: 'miss', by: actor, target, move: move.name, cause: event }); continue; }
        a.hits++;
        landed.push({ a, t, move, turn, event });
      }
      for (const hit of landed.filter(x => x.move.kind === 'damage')) strike(hit);
      for (const { a, t, move, turn, event } of landed.filter(x => x.move.kind !== 'damage')) interfere(a, t, move, turn, event);
      for (const t of new Set(landed.map(x => x.t))) settle(t, landed.filter(x => x.t === t && x.through));
    }
    // One blow's damage. `carry` marks a trample's follow-through: the share of the blow still unspent, and its ceiling.
    function strike(hit) {
      const { a, t, move, turn, event, carry } = hit, tag = carry ? 'carry-' : '';
      const d = damage(a, t, carry ? { ...move, power: move.power * carry.share } : move, roll(a.id, turn, tag + 'force'), roll(a.id, turn, tag + 'guard'));
      let through = d.raw - d.prevented;
      if (carry) through = Math.min(through, carry.most);
      const caught = Math.max(0, Math.min(t.shield, Math.round(through * 0.6), through - 1));
      t.shield -= caught; through -= caught;
      hit.through = through;
      a.dealt += through; t.taken += through; t.hp -= through;
      hit.log = note({ type: carry ? 'trample' : 'hit', by: a.id, target: t.id, move: move.name, damage: through, prevented: d.prevented + caught, hp: Math.max(0, t.hp), cause: event,
        afterDown: a.down || undefined });
    }
    function settle(t, blows) {
      if (t.hp <= 0 && !t.down) {
        const spare = -t.hp;
        t.hp = 0; t.down = true; t.downAt = clock.now; t.action = null;
        const last = blows.sort((x, y) => y.through - x.through || x.a.id.localeCompare(y.a.id))[0];
        last.a.kos++;
        note({ type: 'down', by: last.a.id, target: t.id, move: last.move.name, cause: last.log.id });
        trample(last, t, Math.min(spare, last.through));
      } else if (!t.down) {
        const hard = blows.find(x => x.through >= TUNING.stagger * t.maxHp && t.guardTier - x.a.strikeTier < 2);
        if (hard && (t.action?.kind === 'fetch' || t.action?.move?.steady !== true)) stop(t, 'knocked off balance by ' + hard.move.name, hard.log.id, 200);
      }
    }
    /* Trample, as in the live engine: a knockout's leftover damage goes on into one living fighter in the rear rank,
     * who can still be missed and still defends, and never takes more than was left over. It goes no further. Here the
     * unspent share of the whole blow carries on, so the rear fighter's defence is the only one it pays for. */
    function trample(hit, fallen, spare) {
      if (!hit.move.trample || hit.carry || spare <= 0 || off.includes('trample')) return;
      const { a, move, turn } = hit, t = standing(fallen.side).find(x => x.back);
      if (!t) return;
      if (move.reach === 'melee') { a.close.add(t.id); t.close.add(a.id); }
      if (roll(a.id, turn, 'carry-hit') >= hitChance(a, t, move)) { note({ type: 'miss', by: a.id, target: t.id, move: move.name, trampling: true, cause: hit.log.id }); return; }
      const next = { a, t, move, turn, event: hit.log.id, carry: { share: spare / hit.through, most: spare } };
      strike(next);
      settle(t, [next]);
    }

    function interfere(a, t, move, turn, event) {
      const item = pickItem(t, move, a);
      if (!item) { note({ type: 'nothing', by: a.id, target: t.id, move: move.name, cause: event }); return; }
      const memory = move.id + '>' + t.id + '>' + item.id;
      if (move.kind === 'suppress') {
        // A longer hold replaces a shorter one; two never add up.
        const until = clock.now + move.lasts;
        item.state = 'suppressed'; item.until = Math.max(item.until, until);
        const e = note({ type: 'suppressed', by: a.id, target: t.id, move: move.name, item: item.name, lasts: move.lasts, cause: event });
        clock.schedule(until, PHASE.EXPIRE, { actor: t.id, item: item.id, cause: e.id });
        if (t.action?.move?.needs?.includes(item.id)) stop(t, item.name + ' stopped working', e.id, 200);
        return;
      }
      const result = takeItem(a, t, move, item, roll(a.id, turn, 'take'));
      const e = note({ type: result.outcome === 'held on' ? 'held-on' : result.outcome, by: a.id, target: t.id, move: move.name, item: item.name, chance: result.chance, reason: result.reason, cause: event });
      const record = { event: e.id, at: clock.now, by: a.id, target: t.id, item: item.id, itemName: item.name, outcome: result.outcome, reason: result.reason,
        stoppedMove: '', movesDenied: 0, back: null, how: '', casterDownFirst: false };
      takes.push(record);
      if (result.outcome === 'resisted') { a.learned.add(memory); return; }
      if (result.outcome === 'held on') return;
      item.state = result.outcome === 'destroyed' ? 'destroyed' : 'lost';
      item.losses++;
      item.until = clock.now + TUNING.airborne;
      item.metres = TUNING.fling[0] + (TUNING.fling[1] - TUNING.fling[0]) * roll(a.id, turn, 'fling');
      if (t.action?.move?.needs?.includes(item.id)) { record.stoppedMove = t.action.move.name; stop(t, item.name + ' is gone', e.id, 200); }
      if (item.state === 'lost' && item.recall) clock.schedule(clock.now + item.recall, PHASE.RECOVER, { actor: t.id, item: item.id, how: 'called back' });
    }

    function recover({ actor, turn, item: iid, how }) {
      const a = byId.get(actor), item = a.gear[iid];
      if (a.down || item.state !== 'lost') return;
      if (how === 'fetched') { if (!a.action || a.action.turn !== turn) return; a.action = null; }
      item.state = 'ready';
      const record = [...takes].reverse().find(x => x.item === iid && x.target === actor && x.back === null);
      if (record) { record.back = clock.now; record.how = how; record.casterDownFirst = byId.get(record.by).down; }
      note({ type: 'back', by: actor, item: item.name, how, cause: record?.event });
      if (how === 'fetched') decideAt(a, clock.now);
    }

    for (const a of actors) {
      const quick = (a.speedClass >= 2 ? 0.6 : 1) * (hasty(a) ? TUNING.haste : 1);
      const first = clamp(TUNING.react - TUNING.reactPerReflex * a.reflex, 120, TUNING.react) * quick + TUNING.reactJitter * roll(a.id, 'first');
      decideAt(a, Math.round(first));
    }
    let end = '';
    for (let batch; (batch = clock.nextBatch());) {
      if (batch.at > TUNING.cap) { end = 'time'; break; }
      const { phase, events } = batch;
      if (phase === PHASE.IMPACT) impacts(events);
      else if (over) continue; // one side is down: only what is already in the air still matters
      else if (phase === PHASE.EXPIRE) for (const x of events) {
        const item = byId.get(x.actor).gear[x.item];
        if (item.state === 'suppressed' && item.until <= batch.at) { item.state = 'ready'; note({ type: 'back', by: x.actor, item: item.name, how: 'wore off', cause: x.cause }); }
      }
      else if (phase === PHASE.RECOVER) events.forEach(recover);
      else if (phase === PHASE.RELEASE) for (const x of events) release(byId.get(x.actor), x.turn);
      else for (const x of events) { const a = byId.get(x.actor); if (!a.down && !a.action && a.count === x.turn) decide(a); }
      if (!over && (!standing(0).length || !standing(1).length)) over = true;
    }
    const left = side => { const team = actors.filter(a => a.side === side); return team.reduce((s, a) => s + a.hp, 0) / team.reduce((s, a) => s + a.maxHp, 0); };
    const alive = [standing(0).length, standing(1).length];
    if (!end) end = !alive[0] && !alive[1] ? 'double knockout' : 'knockout';
    const winner = end === 'double knockout' ? null : end === 'knockout' ? (alive[0] ? 0 : 1) : left(0) === left(1) ? null : left(0) > left(1) ? 0 : 1;
    const time = end === 'time' ? TUNING.cap : Math.max(0, ...log.filter(e => ['hit', 'trample', 'down', 'miss', 'wasted'].includes(e.type)).map(e => e.at));
    const name = id => byId.get(id)?.name || id;
    return { winner, end, time, log, story: tell(log, name),
      takes: takes.map(x => ({ ...x, byName: name(x.by), targetName: name(x.target), outFor: ['taken', 'destroyed'].includes(x.outcome) ? (x.back ?? time) - x.at : 0,
        casterDownFirst: x.casterDownFirst || (x.back === null && byId.get(x.by).down && !byId.get(x.target).down) })),
      actors: actors.map(a => ({ id: a.id, name: a.name, side: a.side, hp: a.hp, maxHp: a.maxHp, dealt: a.dealt, taken: a.taken, swings: a.swings, hits: a.hits, kos: a.kos,
        downAt: a.downAt, dps: Math.round(a.dealt / Math.max(1, a.downAt ?? time) * 10000) / 10 })) };
  }

  // The recorded events in plain words: who, to whom, what it cost, what changed.
  const SAY = {
    hit: (e, n) => `${n(e.by)}'s ${e.move} hits ${n(e.target)} for ${e.damage}${e.afterDown ? ', although ' + n(e.by) + ' is already down' : ''}.`,
    trample: (e, n) => `${n(e.by)}'s ${e.move} goes straight on into ${n(e.target)} for ${e.damage}.`,
    miss: (e, n) => e.trampling ? `${n(e.target)} gets out of the way of ${n(e.by)}'s ${e.move}.` : `${n(e.by)}'s ${e.move} misses ${n(e.target)}.`,
    wasted: (e, n) => `${n(e.by)}'s ${e.move} arrives too late: ${n(e.target)} is already down.`,
    taken: (e, n) => `${n(e.by)}'s ${e.move} tears ${e.item} from ${n(e.target)}.`,
    destroyed: (e, n) => `${n(e.by)} destroys ${e.item}. It will not come back.`,
    resisted: (e, n) => `${n(e.by)}'s ${e.move} reaches ${n(e.target)}, but ${e.item} does not move: ${e.reason}.`,
    'held-on': (e, n) => `${n(e.by)}'s ${e.move} pulls at ${e.item}, but ${n(e.target)} holds on.`,
    nothing: (e, n) => `${n(e.by)}'s ${e.move} finds nothing to take from ${n(e.target)}.`,
    suppressed: (e, n) => `${n(e.by)}'s ${e.move} shuts down ${e.item} for ${(e.lasts / 1000).toFixed(1)} seconds.`,
    stopped: (e, n) => `${n(e.by)}'s ${e.move} is stopped: ${e.why}.`,
    fetch: (e, n) => `${n(e.by)} goes after ${e.item} (${(e.takes / 1000).toFixed(1)} seconds).`,
    back: (e, n) => e.how === 'wore off' ? `${e.item} works again for ${n(e.by)}.` : `${n(e.by)} has ${e.item} back (${e.how}).`,
    down: (e, n) => `${n(e.target)} is down, beaten by ${n(e.by)}'s ${e.move}.`,
  };
  const tell = (log, name) => log.filter(e => SAY[e.type]).map(e => ({ at: e.at, type: e.type, by: e.by, text: SAY[e.type](e, name) }));

  const api = { TUNING, resolve, takeItem, hitChance };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.DA_V3_ENGINE = api;
})(typeof window !== 'undefined' ? window : globalThis);
