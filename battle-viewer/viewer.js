/* Battle Viewer prototype: 2D top-down playback of a recorded Battle Royale.
 *
 * Input is the plain-data replay from record.js. The viewer never rolls dice and never changes a
 * result: every hit, miss, knockout, reinforcement and troop loss on screen is an engine event.
 * What the viewer adds is staging only (where units stand, how an attack looks, pacing).
 *
 * build(replay)  -> timeline (pure data, no DOM; used by tests)
 * create(canvas, replay, options) -> player {play, pause, toggle, seek, setSpeed, duration, ...}
 */
(function (root) {
  'use strict';

  const VW = 1600, VH = 900, HUD = 92, INTRO = 3.2, OUTRO = 5;
  const TEAM = [
    { main: '#3fa7ff', dark: '#0f3a66', light: '#cfe9ff' },
    { main: '#ff5a48', dark: '#661a12', light: '#ffd9d3' },
  ];
  const SLOTS = { tk1: [.385, .33], tk2: [.385, .67], d1: [.25, .17], d2: [.2, .5], d3: [.25, .83], reserve: [.3, .5], reinforcement: [.31, .5], commander: [.29, .41], rearCommander: [.075, .4], rearReinforcement: [.115, .64], troops: [.33, .6] };
  const FLY = ['natural-flight', 'powered-flight', 'self-flight'];
  // What an army's soldiers look like from above: [body colour, trim colour, gear, size]. General
  // cues only (palette and the kind of kit); the ring around each soldier stays the team colour.
  const ARMY_LOOK = {
    'spartans-300-film': ['#b3262b', '#c9a24a', 'shield', 1.05], 'achaeans': ['#8a6a3a', '#d9b25a', 'shield', 1], 'last-alliance': ['#c9a24a', '#3b6fb6', 'spear', 1],
    'host-of-valinor': ['#f2f2ee', '#e0b82e', 'spear', 1.05], 'dora-milaje': ['#b5362c', '#e0b82e', 'spear', 1], 'crazy-88': ['#1c1c24', '#f2f2ee', 'blade', .95],
    'rebel-troopers': ['#8a7a55', '#e07a2c', 'rifle', .95], 'moria-orcs': ['#4a5a3a', '#2a2018', 'blade', .85], 'imperial-stormtroopers': ['#f4f4f4', '#15151c', 'rifle', 1],
    'first-order': ['#f4f4f4', '#b63b3b', 'rifle', 1], 'trade-federation-b1': ['#c9b48a', '#6b5a3c', 'bot', .9], 'zergling-brood': ['#7a3b5a', '#c98a2b', 'claw', .78],
    'putty-patrol': ['#9a9aa5', '#55555e', 'claw', .95], 'angband-host': ['#3a2a2a', '#d63a34', 'blade', 1], 'morgul-host': ['#2f4a3a', '#7fe0a8', 'blade', .95],
    'ultron-sentries': ['#9aa7b8', '#d63a34', 'bot', 1], 'rohirrim': ['#3f7a45', '#e0c27a', 'rider', 1.1], 'pandoran-riders': ['#3fa7e0', '#f2c81e', 'rider', 1.15],
    'protoss-zealots': ['#e0b82e', '#4cc0ff', 'blade', 1.1], 'xerxes-infantry': ['#5a3a6e', '#e0b82e', 'spear', .95], 'raynors-raiders': ['#3b5a8a', '#c0c4cc', 'rifle', 1.1],
    'chitauri': ['#6b6a5a', '#b06be0', 'rifle', 1], 'gungan-grand-army': ['#c98a5a', '#6fd0e0', 'spear', 1],
  };
  const TACTIC_LABEL = { shielded: 'SHIELD HOLDS', guard: 'THE GUARD HOLDS', warded: 'SHIELD WALL', guarded: 'GUARDED', riposte: 'RIPOSTE', flank: 'FLANK!', volley: 'VOLLEY', charge: 'CHARGE!', surround: 'SWARMED' };
  const AV = (root && root.DA_AVATARS) || (typeof require === 'function' ? require('./avatars.js') : null);
  const FX = (root && root.DA_BATTLE_FX) || (typeof require === 'function' ? require('./effects.js') : null);
  const MOVES = (root && root.DA_BATTLE_MOVES) || (typeof require === 'function' ? require('./moves.js') : null);
  const SUP = (root && root.DA_SUPPORT_ART) || (typeof require === 'function' ? require('./support-art.js') : null);
  const ART = (root && root.DA_ITEM_ART) || (typeof require === 'function' ? require('./item-art.js') : null);
  const ITEM_FALLBACK = ['gem', '#f2c81e', '#8a5a12', '#fff0a8'];

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = t => 1 - (1 - t) * (1 - t);
  const easeInOut = t => t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
  function hash(n) {
    n = (n ^ 61) ^ (n >>> 16); n = (n + (n << 3)) | 0; n ^= n >>> 4; n = Math.imul(n, 0x27d4eb2d); n ^= n >>> 15;
    return (n >>> 0) / 4294967296;
  }
  // Last entry of a [[time, value], ...] list at or before t.
  function at(list, t) {
    let lo = 0, hi = list.length - 1;
    if (t < list[0][0]) return list[0];
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (list[m][0] <= t) lo = m; else hi = m - 1; }
    return list[lo];
  }
  // ------------------------------------------------- how a blow is felt
  const REL = FX.RELEASE;
  // How hard a landed blow reads on screen, 0..1.
  const weight = e => e.ko ? 1 : clamp((e.absorbed || 0) / 170 + (e.sig || e.finisher ? .3 : 0), .12, .9);
  // Seconds the whole picture holds still when a blow lands, so the eye can register it.
  const holdFor = e => e.type !== 'hit' || !e.T ? 0 : e.ko ? .17 : e.sig || e.finisher ? .075 : (e.absorbed || 0) > 60 ? .035 : 0;
  // Things that wobble settle like a spring.
  const spring = (v, freq, damp) => v < 0 ? 0 : Math.cos(v * freq) * Math.exp(-v * damp);
  // A knocked-out figure is thrown the way the blow was going, lands, bounces once and lies there.
  const THROW = .55;
  function thrown(f, t) {
    const v = Math.max(0, t - f.koT - .02); if (!f.throwBy) return { x: 0, y: 0, z: 0, k: 0 };
    const k = clamp(v / THROW, 0, 1), b = clamp((v - THROW) / .22, 0, 1), o = f.throwBy;
    const o0 = o.from || { x: 0, y: 0 };
    return { x: o0.x + o.x * (easeOut(k) * .88 + b * .12), y: o0.y + o.y * (easeOut(k) * .88 + b * .12), z: Math.sin(k * Math.PI) * o.high + Math.sin(b * Math.PI) * 9, k };
  }
  // ------------------------------------------------- close-up fights
  // Every knockout is shown close in, whatever caused it: hand-to-hand ones as an exchange of blows, blasts and
  // spells as a shot across open ground, the rest (volleys, rebounds, friendly fire) as they are, only closer.
  // They take the stage alone. Big hand-to-hand blows fill up the rest when a battle has few knockouts.
  const DUELS = 7;
  const LOOKS = root && root.DA_ATTACK_LOOKS || (typeof module !== 'undefined' && module.exports && typeof require === 'function' ? require('./attack-looks.js') : null);
  // Signature finishers: finishers.js says who has one, finisher-acts.js acts it out.
  const FIN = root && root.DA_BATTLE_FINISHERS || (typeof module !== 'undefined' && module.exports && typeof require === 'function' ? require('./finishers.js') : null);
  const ACT = root && root.DA_FINISHER_ACTS || (typeof module !== 'undefined' && module.exports && typeof require === 'function' ? require('./finisher-acts.js') : null);
  const FIN_IN = .42;
  // How far the close-up may pull back: all the way when the vast one is in it.
  const farthest = (e, usual) => e.T.vast || e.A.vast ? 1 : usual;
  // The finisher as a close-up fight: they square up, the title holds for a moment, and the act runs. The engine's knockout is the act's.
  function finisherDuel(e, row, t0) {
    const plan = ACT.plan(row.act, row.opts), s0 = t0 + FIN_IN + plan.lead, ti = s0 + plan.ko, s1 = s0 + plan.dur, end = s1 + .5, k = (figH(e.A) + figH(e.T)) / 200;
    const track = [{ t: t0, p: MOVES.POSES.rest, way: 'soft' }, { t: t0 + FIN_IN, p: MOVES.POSES.guard, way: 'run' }, { t: s1, p: MOVES.POSES.guard, way: 'soft' }, { t: end, p: MOVES.POSES.rest, way: 'run' }];
    return { t0, t: t0 + FIN_IN, ti, end, in: FIN_IN, out: .5, A: track, B: track, contacts: [], dust: [], finish: 'finisher', at: 'mid', e, att: e.A, def: e.T, dir: e.side ? -1 : 1, mid: .4, gap: 2 * ACT.G * k, zoom: clamp(330 / Math.max(figH(e.A), figH(e.T)), farthest(e, 1.6), 2.9),
      fin: { act: row.act, opts: row.opts, title: row.title, k, s0, s1, freeze: t0 + FIN_IN + plan.freeze, hits: plan.hits.map(([at, ...cue]) => [s0 + at, ...cue]), blow: plan.hits.some(h => h[1] === 'hit' && Math.abs(h[0] - plan.ko) < .06) } };
  }
  // Whoever has several takes turns, starting somewhere else in every fight.
  function finisherOf(e, i, finished) {
    const n = finished.get(e.A.key) || 0, row = FIN.pick(e.A.who, { who: e.T.who, n: e.T.name, god: e.T.look && e.T.look.god }, Math.floor(hash(i * 31 + Math.round(e.incoming || 0)) * 97) + n);
    if (row) finished.set(e.A.key, n + 1);
    return row;
  }
  const acting = (D, t) => !!D.fin && t >= D.t0 + FIN_IN && t < D.fin.s1;
  // How each of the two fights in a close-up. The one landing the blow fights the way that blow is thrown.
  const kitOf = (f, e) => {
    const kind = FX.kindOf(f), own = e && e.lunge ? ({ blade: 'blade', saber: 'blade', claw: 'beast', stomp: 'giant' })[e.style] || (kind === 'cast' ? f.giant ? 'giant' : 'fists' : kind) : kind;
    return { giant: f.giant, blade: own === 'blade', kind: own };
  };
  function chooseDuels(ordered, get) {
    const list = [], kos = new Map();
    ordered.forEach((e, i) => {
      if (e.type === 'miss' || (e.tactic && e.tactic.guard)) return;
      if (e.ko) { if (get(e.side, e.attacker) && get(e.friendlyFire ? e.side : 1 - e.side, e.target)) kos.set(i, 'solo'); }
      // A blow at one's own side (somebody else pulling the strings) or thrown back at its owner shows both of them only when it ends in a knockout.
      if (e.type === 'rebound' ? !e.ko : e.type !== 'hit' || e.friendlyFire && !e.ko) return;
      const A = get(e.side, e.attacker), T = get(e.friendlyFire ? e.side : 1 - e.side, e.target), sig = e.type === 'hit' && !!e.move && e.move !== 'Standard attack';
      if (!A || !T || A === T || !A.figure || !T.figure || A.role === 'troops' || T.role === 'troops') return;
      const close = FX.styleOf({ type: e.type, sig, move: e.move, domain: e.domain, seed: i, by: A }).lunge;
      if (e.ko) { kos.set(i, close ? 'exchange' : 'shot'); return; }
      if (!close) return;
      // A blow named after something that is fired (heat vision, a blast) is not a fist fight, unless somebody has checked that it is.
      const rule = sig && !(LOOKS && LOOKS.find(A.who, e.move)) && FX.RULES.find(r => r[1].test(e.move.toLowerCase())); if (rule && !FX.LUNGE.has(rule[0])) return;
      list.push([i, (sig ? 1 : 0) + (e.finisher ? .5 : 0) + clamp((e.absorbed || 0) / 400, 0, .9)]);
    });
    for (const [i] of list.sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, Math.max(0, DUELS - kos.size))) kos.set(i, 'exchange');
    return kos;
  }
  // The exchange a fighter is in at time t, if any.
  const duelOf = (f, t) => { for (const D of f.duels) if (t >= D.t0 && t < D.end) return D; return null; };
  function duelSpot(tl, D, f, t) {
    const mine = f === D.att, p = fighterBase(tl, f, t), T = fighterBase(tl, D.def, t), A = fighterBase(tl, D.att, t);
    const go = easeInOut(clamp((t - D.t0) / D.in, 0, 1)) * (1 - easeInOut(clamp((t - (D.end - D.out)) / D.out, 0, 1)));
    const pose = MOVES.sample(mine ? D.A : D.B, t), k = figH(f) / 100;
    // They meet a little in front of the one who is hit, level with each other, close enough to touch.
    const mid = lerp(T.x, A.x, D.mid), x = mid - D.dir * (mine ? 1 : -1) * D.gap / 2;
    return { x: lerp(p.x, x, go) + (mine ? D.dir : -D.dir) * pose.x * k, y: lerp(p.y, lerp(T.y, A.y, .15) + (figH(D.att) - figH(D.def)) * .23 * (mine ? -1 : 1), go), z: pose.y * k, pose };
  }
  // How the arms and legs are held at time t; null leaves the figure standing as it always does.
  function limbs(f, t) {
    if (!f.jointed) return null;
    if (t >= f.koT) return f.limp ? MOVES.mix(MOVES.POSES.sprawl, MOVES.POSES.fallen, clamp((t - f.koT - THROW * .7) / .4, 0, 1)) : null;
    const D = duelOf(f, t); if (D) return MOVES.sample(f === D.att ? D.A : D.B, t);
    for (let i = f.moves.length - 1; i >= 0; i--) { const m = f.moves[i].track; if (t > m[0].t && t < m[m.length - 1].t) return MOVES.sample(m, t); }
    return null;
  }
  // Which way a figure looks (1 = right): at the other one in a close-up, at an ally it has been turned against, otherwise at the other side.
  function facing(f, t) {
    const D = duelOf(f, t); if (D) return f === D.att ? D.dir : -D.dir;
    for (const e of f.attacks) if (e.friendlyFire && t >= e.t && t <= e.t + e.d && e.T !== f) return e.T.home.x < f.home.x ? -1 : 1;
    return f.side ? -1 : 1;
  }
  // Where the camera is: { k: 0 (whole field) .. 1 (close in), x, y, zoom }.
  function camera(tl, t) {
    let best = null, sum = 0, x = 0, y = 0, zoom = 0;
    for (const D of tl.duels) {
      if (t < D.t0 - .15 || t > D.end + .2) continue;
      const w = easeInOut(clamp((t - D.t0 + .15) / .5, 0, 1)) * (1 - easeInOut(clamp((t - D.end + .55) / .7, 0, 1)));
      if (w <= 0) continue;
      const T = fighterBase(tl, D.def, D.ti), A = fighterBase(tl, D.att, D.ti);
      sum += w; x += w * lerp(T.x, A.x, D.mid); y += w * (lerp(T.y, A.y, D.solo ? 0 : .15) - 12); zoom += w * D.zoom; if (!best || w > best) best = w;
    }
    return sum ? { k: best, x: x / sum, y: y / sum, zoom: zoom / sum } : { k: 0, x: VW / 2, y: VH / 2, zoom: 1 };
  }
  const MARK = { explosion: 'scorch', zap: 'scorch', frost: 'ice', rocks: 'crack' };
  // ---------------------------------------------------------------- timeline
  function build(replay) {
    const frontage = replay.field ? replay.field.frontage : 24;
    const spread = replay.field ? lerp(.56, 1, clamp((frontage - 8) / 28, 0, 1)) : .9;
    const fieldH = VH - HUD - 30, midY = HUD + fieldH / 2 + 8;
    const laneGap = .165 * fieldH * spread;
    const slotPos = (slot, side) => {
      const s = SLOTS[slot] || SLOTS.reserve;
      return { x: (side ? 1 - s[0] : s[0]) * VW, y: midY + (s[1] - .5) * fieldH * spread };
    };

    const fighters = [], byKey = new Map();
    replay.sides.forEach((s, side) => s.fighters.forEach(f => {
      const giant = f.tags.includes('giants') || f.tags.includes('giant-sized'), figure = f.look && AV ? AV.spec(f.look) : null;
      // Giants stand over everyone; the building-sized ones (h=1.45 or more in looks.js) over the other giants too, and Ancalagon (vast) over those.
      const tower = giant && !!figure && figure.height >= 1.45;
      const o = {
        ...f, key: side + '|' + f.id, side,
        // The Reinforcement and the Commander stand behind the five from the start.
        early: f.role !== 'troops',
        home: slotPos(f.slot !== 'reserve' ? f.slot : f.role === 'commander' ? 'rearCommander' : f.role === 'reinforcement' ? 'rearReinforcement' : f.role, side),
        giant, vast: tower && !!figure.vast, flyer: f.tags.some(t => FLY.includes(t)), blink: f.tags.includes('teleport') || f.tags.includes('self-teleport'),
        r: f.role === 'troops' ? 24 : Math.round((21 + clamp(f.size, 20, 100) / 100 * 9) * (tower && figure.vast ? 5 : tower ? 2.2 : giant ? 1.5 : 1)),
        who: f.look && f.look.who || '',
        figure,
        jointed: !!(f.look && AV && MOVES),
        figureOut: f.look && AV ? greyed(AV.spec(f.look)) : null,
        enterT: f.role === 'hero' ? 0 : Infinity, showT: 0, koT: Infinity, hp: [[0, f.maxHp]], duels: [], moves: [], attacks: [], hitsTaken: [], scales: [], rage: [], item: null, curse: null,
      };
      if (o.vast) o.home = { x: o.home.x + (side ? 1 : -1) * 130, y: Math.min(o.home.y, VH - 325) };
      fighters.push(o); byKey.set(o.key, o);
    }));
    const get = (side, id) => byKey.get(side + '|' + id) || null;

    const seenFx = new Set(), fxKey = e => e.side + '|' + e.fighter + '|' + e.item + '|' + (e.say || e.twist || e.effect);
    const paced = replay.events.filter(e => e.type !== 'trickle' && (e.type !== 'item' || e.effect === 'equip' || e.effect === 'army')).length;
    const n = paced || 1, step = clamp(45 / n, .14, .5);
    const events = [], rounds = [];
    let t = INTRO, lastRound = 0;
    // The engine logs a reserve's entry (and a fall-back) just before the knockout that causes it; show the knockout first.
    const ordered = replay.events.slice();
    for (let i = 0; i < ordered.length - 1; i++) {
      if (!ENTRY.has(ordered[i].type)) continue;
      let j = i + 1;
      while (j < ordered.length && j <= i + 3 && !ordered[j].ko) j++;
      if (j < ordered.length && j <= i + 3) { ordered.splice(j, 0, ordered.splice(i, 1)[0]); i = j; }
    }
    const duelists = MOVES ? chooseDuels(ordered, get) : new Map(), duels = [], finished = new Map();
    let busy = 0; // when the blows already started are over
    ordered.forEach((src, i) => {
      const e = { ...src, i };
      const engineMove = e.move;
      if (e.move && LOOKS) { const by = get(e.side, e.attacker || e.fighter); if (by) e.move = LOOKS.shown(by.who, e.move); }
      e.sig = e.type === 'hit' && !!e.move && e.move !== 'Standard attack';
      const strike = e.type === 'hit' || e.type === 'miss' || e.type === 'rebound';
      if (duelists.has(i)) t = Math.max(t, busy + .1); // a close-up fight waits for the field to settle
      e.t = t; e.d = strike ? (e.sig || e.finisher ? 1.3 : .62) : 1.2; e.ti = e.t + e.d * .55;
      if (e.round !== lastRound) { rounds.push([e.t, e.round]); lastRound = e.round; }
      let w = e.type === 'miss' ? .7 : e.type === 'hit' ? (e.sig ? 2.1 : 1) : e.type === 'last-stand' ? 3.4 : e.type === 'reinforce' ? 2.6 : e.type === 'fall-back' ? 1.6
        : e.type === 'rage' ? 1.6 : e.type === 'range' || e.type === 'wear' ? .25 : 1.3;
      // Version 3 items: the first time an effect shows it gets a beat of its own; after that it plays over the blow it belongs to.
      if (e.type === 'item') {
        e.look = ART ? ART.look(e.item) : ITEM_FALLBACK;
        e.first = !seenFx.has(fxKey(e)); seenFx.add(fxKey(e));
        if (e.effect === 'army') w = 2.2; else if (e.effect !== 'equip') w = e.first ? (e.say ? .9 : .5) : .1;
      }
      // Steady healing and regeneration: a quick, quiet beat at the start of each round.
      if (e.type === 'trickle') { e.d = .6; e.ti = e.t + .3; w = .3; e.first = !seenFx.has('trickle' + e.side); seenFx.add('trickle' + e.side); }
      if (strike) {
        e.A = get(e.side, e.attacker); e.T = get(e.friendlyFire ? e.side : 1 - e.side, e.target);
        if (e.A && e.T) {
          Object.assign(e, FX.styleOf({ type: e.type, sig: e.sig, move: engineMove, domain: e.domain, seed: i, by: e.A }));
          const how = duelists.get(i), tall = Math.max(figH(e.A), figH(e.T));
          const own = FIN && ACT && e.ko && e.type === 'hit' && !e.friendlyFire && how && how !== 'solo' ? finisherOf(e, i, finished) : null;
          if (own) {
            const D = e.duel = finisherDuel(e, own, t);
            e.rain = 0; e.ti = D.ti; e.d = Math.min((D.ti - D.t) / .55, (D.end - D.ti) / .45); e.t = D.ti - e.d * .55; duels.push(D); e.A.duels.push(D); e.T.duels.push(D);
          } else if (how === 'solo') {
            // Staged where it happens; the camera goes to the one who falls.
            e.d = 1.3; e.t = t + .4; e.ti = e.t + e.d * .55;
            e.shot = { solo: true, e, att: e.A, def: e.T, t0: t, ti: e.ti, end: e.ti + 1.35, mid: 0, dir: e.side ? -1 : 1, zoom: clamp(420 / figH(e.T), farthest(e, 1.8), 3), contacts: [], dust: [], at: 'mid' };
            duels.push(e.shot);
          } else if (how === 'shot') {
            const d = e.rain ? FX.RAIN_TIME : 1.7, D = MOVES.shot({ t0: t, d, release: e.rain ? FX.rainShots[0][0] : REL, volley: e.rain ? FX.rainShots : null, grip: e.style === 'grip' || e.style === 'vines', cast: e.pose });
            Object.assign(D, { e, att: e.A, def: e.T, dir: e.side ? -1 : 1, mid: .4, gap: (figH(e.A) + figH(e.T)) / 200 * 215, zoom: e.rain || e.style === 'backfire' ? clamp(250 / tall, farthest(e, 1.4), 2.3) : clamp(330 / tall, farthest(e, 1.6), 2.9) });
            e.duel = D; e.d = d; e.t = D.t; e.ti = D.ti; duels.push(D); e.A.duels.push(D); e.T.duels.push(D);
          } else if (how) {
            const D = MOVES.exchange({ t0: t, seed: i * 31 + 7, move: e.sig ? e.move : '', ko: !!e.ko, finish: e.finish, a: kitOf(e.A, e), b: kitOf(e.T) });
            Object.assign(D, { e, att: e.A, def: e.T, dir: e.side ? -1 : 1, mid: .22, gap: (figH(e.A) + figH(e.T)) / 200 * 88, zoom: clamp(500 / tall, farthest(e, 2), 4) });
            e.duel = D; e.d = 1; e.ti = D.ti; e.t = D.ti - .55; duels.push(D); e.A.duels.push(D); e.T.duels.push(D);
          }
          if (e.rain && !how) { e.d = 1.3; e.ti = e.t + e.d * .55; }
          if (MOVES && e.lunge && !e.duel) {
            if (e.A.figure) e.A.moves.push(MOVES.strike({ t: e.t, d: e.d, ti: e.ti, seed: i * 31 + 7, style: e.style, sig: e.sig, move: e.move, finish: e.finish, by: kitOf(e.A, e) }));
            if (e.T.figure) e.T.moves.push({ track: MOVES.reaction({ ti: e.ti, miss: e.type === 'miss', seed: i * 31 + 7 }) });
          }
          if (MOVES && !e.lunge && !e.duel && e.A.figure && e.type !== 'rebound') e.A.moves.push(MOVES.cast({ t: e.t, d: e.d, ti: e.ti, release: REL, cast: e.pose }));
          e.A.attacks.push(e); e.T.hitsTaken.push(e);
          if (e.type !== 'miss') { e.T.hp.push([e.ti, e.hp]); if (e.ko) { e.T.koT = e.ti; w += 1.8; } }
        }
      } else if (e.type === 'trickle') {
        e.mends = (e.healed || []).map(h => ({ X: get(e.side, h.fighter), amount: h.amount, hp: h.hp })).filter(h => h.X);
        for (const h of e.mends) h.X.hp.push([e.ti, h.hp]);
        busy = Math.max(busy, e.ti);
      } else if (e.type === 'held') {
        e.X = get(1 - e.side, e.fighter);
      } else {
        e.X = get(e.side, e.fighter || e.attacker);
        // A close-up also waits for a heal (or any other health change) to land, so no bar moves during the exchange.
        if (e.X && typeof e.hp === 'number' && !ENTRY.has(e.type)) { e.X.hp.push([e.ti, e.hp]); busy = Math.max(busy, e.ti); }
        // Rage: from here on he stands a little bigger and his health bar burns green.
        if (e.X && e.type === 'rage') { e.t = Math.max(e.t, busy); e.ti = e.t + .3; e.X.rage.push([e.t, e.stage]); e.X.scales.push([e.t, 1 + e.stage * .05]); }
        if (e.X && (e.type === 'last-stand' || e.type === 'reinforce')) e.X.enterT = e.t;
        // The Reinforcement fights from the slot of the hero it replaces.
        if (e.X && e.type === 'reinforce' && SLOTS[e.position]) { e.X.slot = e.position; const h = slotPos(e.position, e.side); e.X.rear = e.X.home; e.X.home = { x: h.x + (e.side ? -1 : 1) * 30, y: h.y + 20 }; e.F = get(e.side, e.replaces); }
        if (e.type === 'fall-back') { e.X = get(e.side, e.to); e.F = get(e.side, e.from); }
        if (e.type === 'item' && e.X) {
          e.Y = get(1 - e.side, e.target || e.attacker);
          const slot = e.onEnemy ? 'curse' : 'item';
          if (e.effect === 'equip' || e.effect === 'army') e.X[slot] = { id: e.item, name: e.name, look: e.look, t: e.t, uses: [] };
          else { const owner = e.holder ? get(e.side, e.holder) : e.X; if (owner && owner[slot]) owner[slot].uses.push(e.t); }
          // A hero made bigger or smaller by an item stands bigger or smaller from then on.
          if (e.effect === 'vigor') e.X.scales.push([e.t + .2, 1 + clamp(e.amount / Math.max(1, e.hp - e.amount), .12, .3)]);
          if (e.effect === 'sap') e.X.scales.push([e.t + .2, 1 - clamp(e.amount / Math.max(1, e.hp + e.amount), .12, .3)]);
        }
      }
      events.push(e);
      if (e.duel || e.shot) busy = t = (e.duel || e.shot).end + .05; else { if (strike) busy = Math.max(busy, e.t + e.d); t += step * w; }
    });
    for (const f of fighters) {
      if (!f.early) f.showT = f.enterT;
      if (f.enterT === Infinity && !f.waiting) f.enterT = f.showT = INTRO; // defensive: never hide a listed fighter
    }
    if (!rounds.length) rounds.push([0, 1]);
    const tEnd = t + 1.4, duration = tEnd + OUTRO;

    // ------------------------------------------------------------ armies
    const armies = replay.armyStart ? [0, 1].map(side => buildArmy(replay, side, events, byKey, { laneGap, slotPos })) : null;
    // The line of contact leans toward the side that is losing troops faster.
    // It glides over about half a second: troops lost in one blow would otherwise make everybody hop sideways at once.
    const LEAN = .06, leans = new Map(), lean = i => { let v = leans.get(i); if (v === undefined) leans.set(i, v = clamp(armies[0].ratio(i * LEAN) - armies[1].ratio(i * LEAN), -1, 1)); return v; };
    const push = armies ? t => { const i = Math.floor(t / LEAN); let sum = lerp(lean(i - 7), lean(i + 1), t / LEAN - i); for (let j = 0; j < 7; j++) sum += lean(i - j); return sum / 8 * 70; } : () => 0;
    // How the armies fought each exchange (a flank, a volley, a warded blow, walker fire...), as the engine reported it.
    const tactics = [];
    if (armies) {
      // Leaderless troops are shown as the soldiers themselves, never as a stand-in figure: blows
      // aimed at them land on their block, and the block surges when they strike back.
      for (const f of fighters) if (f.role === 'troops') {
        const b = armies[f.side].blocks.get(armies[f.side].IND);
        if (b) { f.home = { x: b.cx, y: b.cy }; f.r = 30; for (const e of f.attacks) b.lunges.push(e.ti); }
      }
    }
    if (armies) for (const e of events) {
      if (!e.tactic || e.type !== 'hit') continue;
      const mine = armies[e.side], theirs = armies[e.friendlyFire ? e.side : 1 - e.side];
      if (e.tactic.guard && e.T) {
        // A blow at a guarded Commander lands on his guard: aim the strike at the soldiers, not at him.
        const b = theirs.blocks.get(e.T.key);
        if (b) {
          if (!e.T.guardProxy) e.T.guardProxy = { ...e.T, key: e.T.key + '~guard', home: { x: b.cx, y: b.cy }, rear: null, r: 30, flyer: false, giant: false, attacks: [], hitsTaken: [], koT: Infinity, early: true, showT: 0, enterT: 0 };
          const at2 = e.T.hitsTaken.indexOf(e); if (at2 >= 0) e.T.hitsTaken.splice(at2, 1);
          e.guarded = e.T; e.T = e.T.guardProxy; e.guardLoss = e.tactic.guard; e.absorbed = e.tactic.guard;
        }
      }
      const from = mine.blocks.get(e.side + '|' + e.attacker) || mine.blocks.get(mine.IND), to = theirs.blocks.get((1 - e.side) + '|' + e.target) || theirs.blocks.get(theirs.IND);
      if (!from || !to) continue;
      const kinds = [];
      if (e.tactic.flank) kinds.push('flank');
      if (e.tactic.volley) kinds.push('volley');
      if (e.tactic.charge) { kinds.push('charge'); from.lunges.push(e.ti); }
      if (e.tactic.surround) kinds.push('surround');
      if (e.tactic.warded) kinds.push(theirs.style === 'bodyguard' ? 'guarded' : 'warded');
      if (e.tactic.riposte) kinds.push('riposte');
      if (e.tactic.walker) kinds.push('walker');
      if (e.tactic.shielded) kinds.push('shielded');
      if (e.guardLoss) kinds.push('guard');
      if (!kinds.length) continue;
      // One label per exchange keeps the field readable: the rarest thing that happened wins.
      const label = ['walker', 'shielded', 'flank', 'charge', 'riposte', 'warded', 'guarded', 'guard', 'volley', 'surround'].find(k => kinds.includes(k));
      tactics.push({ t: e.ti, side: e.side, from, to, kinds, label, walker: e.tactic.walker || '', supportKind: e.tactic.supportKind || '', event: e, shieldName: e.tactic.shieldName || '', seed: e.i });
    }

    const tl = { replay, fighters, byKey, events, rounds, armies, push, tactics, duels, tEnd, duration, spread, midY, fieldH, laneGap, slotPos, marks: [], holds: [], cues: [] };
    // What the fight leaves behind: marks on the ground, the way each fallen figure is thrown, and the holds.
    const medium = replay.field && replay.field.medium;
    tl.air = medium === 'air';
    for (const e of events) {
      if (!e.A || !e.T) continue;
      // What the blow sounds like and when: once as it is released, once as it lands.
      const cue = (kind, when, x) => tl.cues.push({ t: when, kind, style: e.style, impact: e.impact, power: weight(e), pan: x / VW * 2 - 1, seed: e.i });
      const fin = e.duel && e.duel.fin;
      if (fin) {
        tl.holds.push([fin.freeze, .35]);
        for (const [when, kind, style, impact] of fin.hits) if (Math.abs(when - e.ti) > .01) tl.cues.push({ t: when, kind, style: style || 'jab', impact: impact || 'burst', power: .45, pan: e.T.home.x / VW * 2 - 1, seed: e.i * 9 + Math.round(when * 10) });
        const last = fin.hits.find(h => Math.abs(h[0] - e.ti) <= .01) || [];
        tl.cues.push({ t: e.ti, kind: 'ko', style: last[2] || 'jab', impact: last[3] || 'burst', power: fin.blow ? weight(e) : .2, pan: e.T.home.x / VW * 2 - 1, seed: e.i });
      } else if (e.rain) FX.rainShots.forEach(([off, on], j) => { if (j % 2 === 0) cue('cast', e.t + e.d * off, e.A.home.x); else if (j < FX.rainShots.length - 1) tl.cues.push({ t: e.t + e.d * on, kind: 'block', style: e.style, impact: 'burst', power: .3, pan: e.T.home.x / VW * 2 - 1, seed: e.i + j }); });
      else if (!e.lunge || e.sig) cue('cast', e.t + e.d * REL, e.A.home.x);
      if (!fin) cue(e.type === 'miss' ? 'miss' : e.ko ? 'ko' : 'hit', e.ti, e.T.home.x);
      if (e.ko && !fin) cue('fall', e.ti + .02 + THROW, e.T.home.x);
      if (e.duel) for (const q of e.duel.contacts) tl.cues.push({ t: q.t, kind: q.dodge ? 'miss' : 'block', style: q.blade ? 'blade' : 'jab', impact: 'burst', power: .2, pan: e.T.home.x / VW * 2 - 1, seed: e.i * 9 + Math.round(q.t * 10) });
      if (e.type !== 'hit') continue;
      const D = e.duel, a = D ? duelSpot(tl, D, e.A, e.ti) : fighterBase(tl, e.A, e.ti), b = D ? duelSpot(tl, D, e.T, e.ti) : fighterBase(tl, e.T, e.ti), len = Math.hypot(b.x - a.x, b.y - a.y) || 1, heavy = weight(e);
      e.dir = D ? (D.dir > 0 ? 0 : Math.PI) : Math.atan2(b.y - a.y, b.x - a.x);
      if (e.ko) {
        const far = 70 + 60 * clamp((e.incoming || e.absorbed || 0) / 260, 0, 1);
        const x = clamp(b.x + (b.x - a.x) / len * far, 50, VW - 50), y = clamp(b.y + (b.y - a.y) / len * far * .7, HUD + 70, VH - 80);
        e.T.throwBy = { x: x - b.x, y: y - b.y, high: 34 + 26 * heavy, spin: Math.sign(b.x - a.x) || 1, burn: e.impact === 'explosion' };
        e.T.limp = !!(e.lunge || e.duel || e.shot);
        // A fighter who falls in an exchange is thrown from where the exchange was.
        if (D) { const h = fighterBase(tl, e.T, e.ti); e.T.throwBy.from = { x: b.x - h.x, y: b.y - h.y }; }
        // The act itself has thrown them about: they end up lying where it leaves them.
        if (fin) Object.assign(e.T.throwBy, { x: D.dir * (8 + figH(e.T) * .42), y: 0, burn: false });
      }
      const hold = fin && !fin.blow ? 0 : holdFor(e); if (hold) tl.holds.push([e.ti + .02, hold]);
      const kind = !fin && MARK[e.impact], ground = !tl.air && !(medium === 'water' && kind === 'scorch');
      if (kind && ground && (e.sig || e.ko || e.style === 'stomp')) tl.marks.push({ kind, t: e.ti, x: b.x, y: b.y + feet(e.T), R: 34 + 44 * heavy, seed: e.i * 23 + 5, dir: e.dir });
      if (e.style === 'gun' && !fin && !medium) tl.marks.push({ kind: 'shells', t: e.t + e.d * REL, x: a.x, y: a.y + feet(e.A), R: 20, seed: e.i * 23 + 5, dir: e.dir });
    }
    stageSupport(tl);
    tl.holds.sort((p, q) => p[0] - q[0]); tl.cues.sort((p, q) => p.t - q.t);
    return tl;
  }

  const ENTRY = new Set(['last-stand', 'reinforce', 'fall-back']);
  function buildArmy(replay, side, events, byKey, geo) {
    const start = replay.armyStart[side];
    const total = Object.values(start.units).reduce((a, b) => a + b, 0) + start.independent;
    const scale = Math.max(1, Math.ceil(total / 320));
    const IND = side + '|~independent';
    const dir = side ? -1 : 1;
    const info = replay.sides[side].army || {}, style = info.style ? info.style.id : null;
    const look = ARMY_LOOK[info.id] || null;
    const want = snap => {
      const m = new Map();
      for (const [id, units] of Object.entries(snap.units)) if (units > 0) m.set(side + '|' + id, Math.ceil(units / scale));
      if (snap.independent > 0) m.set(IND, Math.ceil(snap.independent / scale));
      return m;
    };
    // Where a company forms up: ranks in front of its hero; reserves and leaderless troops gather mid-field.
    const SP = 15;
    const blockFor = (owner, count) => {
      const f = byKey.get(owner), hero = f && (f.role === 'hero' || f.role === 'reinforcement');
      if (f && f.role === 'commander') {
        // The Commander's guard: a block drawn up between him and the enemy.
        const rows = Math.max(2, Math.min(count, Math.floor(geo.laneGap * 2.6 / SP))), cols = Math.ceil(count / rows);
        return { rows, cols, spx: SP, spy: SP, lunges: [], front: f.home.x + dir * (44 + cols * SP), cy: f.home.y, guard: true };
      }
      // Each style draws up differently: a phalanx is a tight wall, a firing line is long and thin and
      // stands off, bodyguards ring their hero, flankers and swarms do not keep ranks at all.
      const spy = style === 'phalanx' ? 12 : style === 'gunline' ? 11 : SP, spx = style === 'phalanx' ? 12 : style === 'gunline' ? 17 : SP;
      const room = (hero ? geo.laneGap * (style === 'gunline' ? 1 : .84) : geo.laneGap * 2.3) / spy;
      const rows = Math.max(2, Math.min(count, Math.floor(room)));
      const cols = Math.ceil(count / rows);
      const back = (hero ? (/^tk/.test(f.slot) ? 0 : 92) : 46) + (style === 'gunline' ? 34 : style === 'phalanx' ? -8 : 0);
      const ring = style === 'bodyguard' && hero ? { x: f.home.x, y: f.home.y } : null;
      return { rows, cols, spx, spy, ring, lunges: [], front: VW / 2 - dir * (30 + back), cy: f ? f.home.y : geo.slotPos('reserve', side).y };
    };
    const dots = [], lists = new Map(), next = new Map();
    const assign = (d, owner, t) => { const k = next.get(owner) || 0; next.set(owner, k + 1); d.segs.push({ t, owner, k, slow: !!(byKey.get(owner) && byKey.get(owner).role === 'commander') }); };
    for (const [owner, count] of want(start)) {
      const list = [];
      for (let k = 0; k < count; k++) {
        const id = dots.length;
        const d = { id: id + side * 100000, sx: hash(id * 3 + side * 77 + 1), side, jx: hash(id * 7 + side * 9173 + 11) - .5, jy: hash(id * 13 + side * 3301 + 5) - .5, ph: hash(id * 31 + 3) * 6.283, segs: [], dieT: Infinity };
        assign(d, owner, -1); dots.push(d); list.push(d);
      }
      lists.set(owner, list);
    }
    const alive = [[0, total]];
    let n = 0;
    for (const e of events) {
      if (!e.army) continue;
      const snap = e.army[side], w = want(snap), freed = [];
      for (const [owner, list] of lists) {
        const need = w.get(owner) || 0;
        while (list.length > need) {
          // Losses come off the front ranks first (the lowest rank numbers), with some scatter.
          let best = 0, score = Infinity;
          for (let j = 0; j < list.length; j++) { const seg = list[j].segs[list[j].segs.length - 1]; const s = seg.k + hash(n++ * 17 + j) * 14; if (s < score) { score = s; best = j; } }
          freed.push(list.splice(best, 1)[0]);
        }
      }
      for (const [owner, need] of w) {
        if (!lists.has(owner)) lists.set(owner, []);
        const list = lists.get(owner);
        while (list.length < need && freed.length) { const d = freed.pop(); assign(d, owner, e.ti); list.push(d); }
      }
      for (const d of freed) d.dieT = e.ti;
      alive.push([e.ti, total - snap.casualties]);
    }
    // Lay each company out once, sized for the most troops it ever holds.
    const blocks = new Map([...next].map(([owner, count]) => [owner, blockFor(owner, count)]));
    for (const d of dots) for (const s of d.segs) {
      const b = blocks.get(s.owner), col = Math.floor(s.k / b.rows), row = s.k % b.rows, off = row - (b.rows - 1) / 2;
      const tight = style === 'phalanx' && !b.guard ? 1 : style === 'gunline' ? 2 : 5;
      s.x = b.front - dir * (col + .5) * b.spx + d.jx * tight; s.y = b.cy + off * b.spy + d.jy * tight;
      s.front = col === 0 ? 1 : col === 1 ? .4 : 0; s.b = b; s.loose = 0;
      if (b.ring) {
        // Bodyguards: rings around the hero they protect, thickest toward the enemy.
        const per = 7, lap = Math.floor(s.k / per), a = (dir > 0 ? 0 : Math.PI) + ((s.k % per) / (per - 1) - .5) * 3.5 + lap * .22;
        s.x = b.ring.x + Math.cos(a) * (46 + lap * 15) + d.jx * 3; s.y = b.ring.y + 8 + Math.sin(a) * (46 + lap * 15) + d.jy * 3; s.front = Math.cos(a) * dir > .5 ? .4 : 0;
      } else if (b.guard) { /* the Commander's guard keeps its block whatever the army's style */ }
      else if (style === 'phalanx') s.front *= .35;
      else if (style === 'gunline') s.front = 0;
      else if (style === 'guerrilla') { s.x += d.jx * 46 - dir * 10; s.y += d.jy * 44; s.loose = 1; s.front *= .6; }
      else if (style === 'swarm') { s.x += dir * Math.min(46, off * off * 1.1) + d.jx * 18; s.y = b.cy + off * b.spy * 1.18 + d.jy * 16; s.loose = .5; }
      else if (style === 'charge') { s.x -= dir * Math.abs(off) * 8; }
    }
    for (const b of blocks.values()) { b.cx = b.ring ? b.ring.x : b.front - dir * b.cols * b.spx / 2; b.edge = b.ring ? b.ring.x + dir * 60 : b.front; }
    const unitsAt = t => at(alive, t)[1];
    // The share still standing, sliding to each new count over half a second: the whole line leans on it, and must not hop when troops fall.
    const ratio = t => {
      if (!total) return 0;
      let n = alive[0][1]; for (let i = 1; i < alive.length && alive[i][0] < t; i++) n += (alive[i][1] - alive[i - 1][1]) * clamp((t - alive[i][0]) / .5, 0, 1);
      return n / total;
    };
    // Style decides what the soldiers do. Offensive armies are not tied to a hero: waves of them cross the
    // centre line and fight the enemy's heroes and line. Flankers swing round the ENEMY front and hit from
    // behind. Defensive armies hold their ground with shields up or weapons levelled.
    const foe = 1 - side, targets = ['d1', 'd2', 'd3', 'tk1', 'tk2'].map(sl => geo.slotPos(sl, foe));
    const sortie = ({ charge: { frac: .55, period: 7, mode: 'cross' }, swarm: { frac: .7, period: 6, mode: 'cross' }, guerrilla: { frac: .65, period: 8.5, mode: 'flank' }, armour: { frac: .3, period: 9, mode: 'cross' } })[style] || null;
    const stance = { phalanx: 'brace', bodyguard: 'brace', gunline: 'aim' }[style] || null;
    return { side, dir, total, scale, dots, alive, unitsAt, sortie, stance, targets, foeLine: VW / 2 + dir * 46, midY: geo.slotPos('d2', side).y, ratio, IND, blocks, style, look, walker: info.walker || null, support: info.support || null, kit: info.kit || null };
  }

  // ---------------------------------------------------------------- staging (pure functions of time)
  function introShift(side, t) { return (side ? 1 : -1) * 430 * (1 - easeInOut(clamp(t / INTRO, 0, 1))); }

  function fighterBase(tl, f, t) {
    const enter = f.early ? 0 : clamp((t - f.enterT) / 1.6, 0, 1);
    const late = f.early ? introShift(f.side, t) : (f.side ? 1 : -1) * 520 * (1 - easeOut(enter));
    // A reserve called forward runs from its place at the rear to where it fights.
    const k = f.rear ? easeInOut(clamp((t - f.enterT) / 1.3, 0, 1)) : 1, from = f.rear || f.home;
    return { x: lerp(from.x, f.home.x, k) + late + tl.push(t) * (f.rear ? k : f.slot === 'reserve' ? 0 : 1) * .55, y: lerp(from.y, f.home.y, k) };
  }
  function fighterPos(tl, f, t) {
    const p = fighterBase(tl, f, t);
    let alpha = 1;
    const D = t < f.koT && duelOf(f, t); if (D) { const s = duelSpot(tl, D, f, t); return { x: s.x, y: s.y, z: s.z, alpha: 1 }; }
    if (t < f.koT) for (const e of f.attacks) {
      if (t < e.t || t > e.t + e.d || !e.lunge || e.duel) continue;
      const u = (t - e.t) / e.d, q = fighterBase(tl, e.T, t);
      const dx = q.x - p.x, dy = q.y - p.y, len = Math.hypot(dx, dy) || 1, reach = Math.max(0, len - (f.r + e.T.r) * .9);
      // Step back, spring in, and bounce off a little past where it started.
      const back = u < REL ? Math.sin(u / REL * Math.PI / 2) * 13 : u < .55 ? 13 * (1 - (u - REL) / (.55 - REL)) : 0;
      const q2 = clamp((u - .55) / .45, 0, 1);
      const k = u < REL ? 0 : u < .55 ? Math.pow((u - REL) / (.55 - REL), 1.25) : 1 - easeInOut(q2);
      const off = u < .55 ? back : Math.sin(q2 * Math.PI) * 10;
      if (!f.blink) { p.x -= dx / len * off; p.y -= dy / len * off; }
      if (f.blink) { const there = u > .22 && u < .8; alpha = Math.abs(u - .22) < .08 || Math.abs(u - .8) < .08 ? .25 : 1; if (there) { p.x += dx / len * reach; p.y += dy / len * reach; } }
      else {
        p.x += dx / len * reach * k; p.y += dy / len * reach * k;
        // A flyer swoops in on a curve instead of running straight at the target.
        if (e.style === 'swoop') { const bend = Math.sin(k * Math.PI) * 70 * (e.i % 2 ? 1 : -1); p.x += -dy / len * bend; p.y += dx / len * bend; }
      }
    }
    if (t < f.koT) for (const e of f.attacks) {
      // A thrown or fired attack: draw back while it builds, then the kick as it leaves.
      if (e.lunge || !e.recoil || t < e.t || t > e.t + e.d) continue;
      const u = (t - e.t) / e.d, cos = Math.cos(e.dir || 0), sin = Math.sin(e.dir || 0);
      let kick = u < REL ? 6 * easeOut(u / REL) : e.recoil * Math.exp(-(u - REL) * 9) * clamp((u - REL) / .03 + .4, 0, 1);
      if (e.style === 'gun' && u >= REL && u < .55) kick = e.recoil * (.4 + .6 * Math.abs(Math.sin((u - REL) * 48)));
      p.x -= cos * kick; p.y -= sin * kick;
    }
    if (t >= f.koT) { const o = thrown(f, t); p.x += o.x; p.y += o.y; p.z = o.z; p.alpha = alpha; return p; }
    for (const e of f.hitsTaken) {
      const v = t - e.ti;
      // Held in the air by a telekinetic grip, then dropped as the blow lands.
      if (e.style === 'grip' && e.type !== 'miss' && t > e.t + e.d * .15 && v < .12) p.y -= 20 * easeOut(clamp((t - e.t - e.d * .15) / (e.d * .3), 0, 1)) * (v > 0 ? 1 - v / .12 : 1);
      if (e.type === 'miss' || v < 0 || v > .4 || !e.A || e.duel) continue;
      const a = fighterBase(tl, e.A, t), dx = p.x - a.x, dy = p.y - a.y, len = Math.hypot(dx, dy) || 1;
      const kick = (5 + 21 * weight(e)) * (v < .06 ? .55 + .45 * v / .06 : 1 - easeInOut((v - .06) / .34));
      p.x += dx / len * kick; p.y += dy / len * kick;
    }
    const pose = limbs(f, t); if (pose && pose.y) p.z = pose.y * figH(f) / 100;
    p.alpha = alpha;
    return p;
  }
  function dotBase(tl, d, t) {
    const tt = Math.min(t, d.dieT);
    let i = d.segs.length - 1;
    while (i > 0 && d.segs[i].t > tt) i--;
    const s = d.segs[i];
    let x = s.x, y = s.y;
    if (i > 0) { const k = easeInOut(clamp((tt - s.t) / (s.slow ? 2.6 : 1.5), 0, 1)), q = d.segs[i - 1]; x = lerp(q.x, x, k); y = lerp(q.y, y, k); }
    const dir = d.side ? -1 : 1;
    x += introShift(d.side, tt) + tl.push(tt) + Math.sin(tt * 2.1 + d.ph) * 1.2 + dir * Math.abs(Math.sin(tt * 5.2 + d.ph)) * 9 * s.front * (tt > INTRO ? 1 : 0);
    y += Math.cos(tt * 1.7 + d.ph * 1.3) * 1.2;
    if (s.loose && tt > INTRO) { x += Math.sin(tt * .9 + d.ph * 2.3) * 13 * s.loose; y += Math.cos(tt * .7 + d.ph * 1.9) * 13 * s.loose; }
    // A charge: the whole company surges into contact and falls back into its ranks.
    if (s.b) for (const T of s.b.lunges) { const u = (tt - T + .45) / .9; if (u > 0 && u < 1) x += dir * 54 * Math.sin(u * Math.PI) * (1 - Math.min(.6, Math.abs(d.jx))); }
    return { x, y, s, tt, dir };
  }
  // Where a soldier is and what it is doing at time t (a pure function of t).
  function dotState(tl, d, t) {
    const b = dotBase(tl, d, t), army = tl.armies[d.side], so = army.sortie, tt = b.tt;
    let x = b.x, y = b.y, act = tt > INTRO ? army.stance : null, face = b.dir;
    if (so && tt > INTRO + 1 && !b.s.b.guard && !b.s.b.ring && d.sx < so.frac) {
      const P = so.period * (.9 + .2 * d.jx), u0 = (tt - INTRO - 1 + d.ph / 6.283 * P) / P, cyc = Math.floor(u0), u = u0 - cyc;
      const r1 = hash(d.id * 17 + cyc * 7 + 3), r2 = hash(d.id * 29 + cyc * 11 + 5), dir = b.dir;
      // Target: mostly an enemy hero, sometimes the enemy line (their troops).
      let tx, ty, way = null;
      const hero = army.targets[Math.floor(r1 * army.targets.length) % army.targets.length], push = tl.push(tt) * .5;
      if (r2 < .8 || so.mode === 'flank') {
        if (so.mode === 'flank') {
          // Out along the edge of the field, past the ENEMY's front line, then in from behind their hero.
          const edge = r1 < .5 ? HUD + 46 : VH - 46, up = edge < tl.midY ? 1 : -1;
          tx = hero.x + dir * 62 + (r2 - .5) * 24; ty = hero.y + (edge < hero.y ? -1 : 1) * (8 + r2 * 22);
          way = [{ x: VW / 2 - dir * 20, y: edge }, { x: hero.x + dir * 120, y: edge }];
        } else { tx = hero.x - dir * (36 + r1 * 14); ty = hero.y + (r2 - .36) * 70; }
      } else { tx = army.foeLine + dir * 10 + r1 * 24; ty = tl.midY + (r1 - .5) * tl.fieldH * .6; }
      tx += push; if (way) for (const q of way) q.x += push;
      const pts = [{ x: b.x, y: b.y }].concat(way || [], [{ x: tx, y: ty }]);
      const lens = [0]; for (let j = 1; j < pts.length; j++) lens.push(lens[j - 1] + Math.hypot(pts[j].x - pts[j - 1].x, pts[j].y - pts[j - 1].y));
      const along = w => { const L = lens[lens.length - 1] * w; let j = 1; while (j < pts.length - 1 && lens[j] < L) j++; const k = clamp((L - lens[j - 1]) / ((lens[j] - lens[j - 1]) || 1), 0, 1); return { x: lerp(pts[j - 1].x, pts[j].x, k), y: lerp(pts[j - 1].y, pts[j].y, k), dx: pts[j].x - pts[j - 1].x }; };
      const out1 = so.mode === 'flank' ? .62 : .5, back0 = so.mode === 'flank' ? .78 : .68, back1 = so.mode === 'flank' ? .97 : .78;
      if (u > .1 && u < back1) {
        let w = 0, mode = 'run', going = true;
        if (u < out1) w = easeInOut((u - .1) / (out1 - .1)); else if (u < back0) { w = 1; mode = 'fight'; } else { w = 1 - easeInOut((u - back0) / (back1 - back0)); going = false; }
        const q = along(w);
        let px = q.x, py = q.y;
        if (mode === 'fight') { px += Math.sin(tt * 9 + d.ph) * 3; py += Math.cos(tt * 7 + d.ph) * 2; }
        face = mode === 'fight' ? Math.sign(hero.x - px) || dir : (Math.sign(q.dx) * (going ? 1 : -1) || dir);
        x = px; y = py; act = mode === 'fight' ? 'fight' : 'run';
      }
    }
    return { x, y, act, face, tt };
  }
  function dotPos(tl, d, t) {
    const a = dotState(tl, d, t), b = dotState(tl, d, t - .08);
    a.mv = Math.hypot(a.x - b.x, a.y - b.y) / .08;
    if (a.act === 'run' && a.face === 0) a.face = 1;
    else if (a.act !== 'fight' && a.mv > 8 && a.act === 'run') a.face = Math.sign(a.x - b.x) || a.face;
    return a;
  }
  function hpAt(f, t) { return at(f.hp, t)[1]; }

  // How angry a rageful fighter is at a moment (data/rage.js): 0 is calm, 3 is the most.
  const RAGE_TEXT = ['', 'is getting angry', 'is furious and hits harder', 'is in a blind rage'];
  const rageAt = (f, t) => { let s = 0; for (const [ts, v] of f.rage) { if (t < ts) break; s = v; } return s; };
  // Calm health turns yellow, then red; an angry fighter's bar turns a deeper gamma green instead, and its glow
  // pulses faster at each stage.
  const RAGE_BAR = ['', '#3fe04f', '#22d62f', '#0fff1f'];
  function drawRageGlow(c, x, y, w, h, stage, t) {
    const beat = .5 + .5 * Math.sin(t * (4 + stage * 3));
    c.save(); c.globalAlpha *= .35 + .6 * beat; c.strokeStyle = '#7dff5a'; c.lineWidth = 1.5 + stage + beat * stage;
    c.strokeRect(x - 3, y - 3, w + 6, h + 6); c.restore();
  }

  function describe(tl, e) {
    const a = e.A && e.A.name, b = e.T && e.T.name, x = e.X && e.X.name;
    switch (e.type) {
      case 'hit': if (e.friendlyFire) return e.controller + ' turns ' + a + ' against ' + b + ' for ' + e.absorbed;
        if (e.guardLoss) return a + ' cuts down ' + e.guardLoss + ' of ' + e.guarded.name + '’s guard';
        // Soldiers who broke through the hero's own company add to the blow; when it falls, they may be why.
        if (e.ko && e.troops && e.troops >= e.absorbed / 2) return a + '’s troops break through and bring down ' + b;
        return (e.ko ? a + ' knocks out ' + b + (e.sig ? ' with ' + e.move : '') : a + (e.sig ? ' lands ' + e.move + ' on ' : ' hits ') + b + ' for ' + e.absorbed) + (e.troops ? (e.ko ? ', with troops breaking through' : ' (' + e.troops + ' from troops breaking through)') : '');
      case 'miss': return a + ' misses ' + b;
      case 'rebound': return b + ' is hurt by ' + a + '’s ' + (e.by || 'protection') + ' (' + e.amount + ')';
      case 'heal': return e.by + ' heals ' + x + ' for ' + e.amount;
      // Said once per side: after that the green numbers speak for themselves.
      case 'trickle': return !e.first || !e.mends.length ? '' : e.by && e.by.length ? e.by.join(' and ') + (e.by.length > 1 ? ' keep' : ' keeps') + ' healing the team, a little every round' : e.mends.map(h => h.X.name).join(' and ') + (e.mends.length > 1 ? ' regenerate' : ' regenerates') + ' a little every round';
      case 'shield': return e.by + ' shields ' + x;
      case 'confusion': return e.by + (e.success ? ' confuses ' : ' fails to confuse ') + e.victim;
      case 'control': return e.by + (e.success ? ' takes control of ' : ' fails to control ') + e.victim;
      case 'rage': return x + ' ' + (RAGE_TEXT[e.stage] || RAGE_TEXT[3]);
      case 'held': return e.by + ' holds ' + x + ' in place';
      case 'break': return (e.counter || 'A counter') + ' breaks through';
      case 'extract': return e.by + ' pulls ' + x + ' out of the fight';
      case 'last-stand': return entryLine(e.X);
      case 'reinforce': return e.X ? 'Reinforcement ' + e.X.name + ' takes ' + (e.F ? e.F.name + '’s' : 'the fallen hero’s') + ' place' : '';
      case 'fall-back': return e.X && e.F ? e.F.name + '’s troops fall back to guard ' + e.X.name : '';
      // Version 3 items (data/items.js): who carries what, and the first time each effect comes into play.
      case 'item': {
        if (!e.X || (!e.first && !['save', 'trophy', 'burst'].includes(e.effect))) return '';
        const y = e.Y ? e.Y.name : 'the enemy';
        if (e.effect === 'equip') return e.onEnemy ? e.name + ' is used on ' + e.X.name : e.X.name + ' is equipped with ' + e.name;
        // A Commander's item changes the army; role-based jobs describe themselves (data/items.js).
        if (e.effect === 'army') return (e.onEnemy ? e.name + ' is used on Commander ' + e.X.name : 'Commander ' + e.X.name + ' carries ' + e.name) + '. ' + (e.say || '');
        if (e.say) return e.X.name + '’s ' + e.name + ' ' + e.say;
        if (e.onEnemy) return e.name + (e.effect === 'sap' ? ' shrinks ' + e.X.name : ' takes ' + e.amount + ' off ' + e.X.name + '’s blow');
        const twist = { once: ' is spent on one great blow', bane: ' bites deep into ' + y, lunge: ' lunges at ' + y, burst: ' powers the blow', trophy: ' hits harder after the knockout' }[e.twist];
        return e.X.name + '’s ' + e.name + (twist || { strike: ' adds ' + e.amount + ' to the blow', evade: ' slips the blow', armor: ' turns ' + e.amount + ' aside', ward: ' swallows ' + e.amount,
          save: ' rewinds the knockout', drain: ' burns its holder for ' + e.amount, lifesteal: ' restores ' + e.amount, regen: ' mends ' + e.amount, weaken: ' takes ' + e.amount + ' off the blow',
          vigor: ' makes them bigger and tougher', burst: ' kicks in', stun: ' staggers ' + y, sunder: ' blunts ' + y + '’s blows', trophy: ' grows stronger with the knockout' }[e.effect] || '');
      }
      default: return '';
    }
  }
  function entryLine(f) {
    if (!f) return '';
    return f.role === 'troops' ? 'The ' + f.name + ' fight on without a leader'
      : f.role === 'commander' ? 'Commander ' + f.name + ' makes a last stand' : 'Reinforcement ' + f.name + ' enters the battle';
  }

  // ---------------------------------------------------------------- drawing
  function drawTerrain(c, tl) {
    const field = tl.replay.field, name = field ? field.name : 'Arena';
    const top = HUD, h = VH - HUD;
    const scatter = (count, seed, fn) => { for (let i = 0; i < count; i++) fn(hash(seed + i * 3) * VW, top + hash(seed + i * 3 + 1) * h, hash(seed + i * 3 + 2), i); };
    const fill = (a, b) => { const g = c.createLinearGradient(0, top, 0, VH); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, top, VW, h); };
    const band = tl.midY - tl.fieldH * tl.spread / 2 - 36, band2 = tl.midY + tl.fieldH * tl.spread / 2 + 36;
    if (/Thermopylae/.test(name)) {
      fill('#b89b6a', '#a88a5b');
      scatter(260, 10, (x, y, r) => { c.fillStyle = r > .5 ? 'rgba(90,70,40,.18)' : 'rgba(230,210,160,.16)'; c.fillRect(x, y, 3 + r * 5, 2 + r * 3); });
      // Cliffs above the pass, the sea below it.
      c.fillStyle = '#5b4631'; c.beginPath(); c.moveTo(0, top);
      for (let x = 0; x <= VW; x += 40) c.lineTo(x, band - 10 + Math.sin(x * .013) * 16 + hash(x) * 14);
      c.lineTo(VW, top); c.fill();
      c.fillStyle = 'rgba(30,20,10,.35)'; scatter(90, 500, (x, y, r) => { const yy = top + (y - top) * (band - top) / h * .85; c.beginPath(); c.arc(x, yy, 6 + r * 16, 0, 7); c.fill(); });
      const sea = c.createLinearGradient(0, band2, 0, VH); sea.addColorStop(0, '#2f7f9c'); sea.addColorStop(1, '#17486a');
      c.fillStyle = sea; c.beginPath(); c.moveTo(0, VH);
      for (let x = 0; x <= VW; x += 40) c.lineTo(x, band2 + 6 + Math.sin(x * .017 + 2) * 12);
      c.lineTo(VW, VH); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2;
      scatter(40, 900, (x, y, r) => { const yy = band2 + 26 + r * (VH - band2 - 30); c.beginPath(); c.moveTo(x, yy); c.quadraticCurveTo(x + 14, yy - 5, x + 28, yy); c.stroke(); });
    } else if (/Endor/.test(name)) {
      fill('#2f4a2a', '#243d22');
      scatter(300, 20, (x, y, r) => { c.fillStyle = r > .5 ? 'rgba(20,40,18,.35)' : 'rgba(90,120,60,.18)'; c.beginPath(); c.arc(x, y, 3 + r * 9, 0, 7); c.fill(); });
      scatter(46, 700, (x, y, r, i) => {
        const edge = i % 2 ? top + 20 + r * 120 : VH - 20 - r * 120, xx = i % 5 === 0 ? VW / 2 + (r - .5) * 200 : x;
        c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.arc(xx + 10, edge + 12, 44 + r * 30, 0, 7); c.fill();
        c.fillStyle = r > .5 ? '#1d3a1c' : '#234a22'; c.beginPath(); c.arc(xx, edge, 40 + r * 30, 0, 7); c.fill();
        c.fillStyle = 'rgba(120,170,90,.22)'; c.beginPath(); c.arc(xx - 10, edge - 10, 18 + r * 14, 0, 7); c.fill();
      });
    } else if (/Hoth/.test(name)) {
      fill('#e9f2f8', '#cfdde8');
      scatter(200, 30, (x, y, r) => { c.fillStyle = r > .5 ? 'rgba(150,180,205,.25)' : 'rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(x, y, 20 + r * 60, 5 + r * 10, 0, 0, 7); c.fill(); });
      c.strokeStyle = 'rgba(90,120,150,.45)'; c.lineWidth = 7; c.lineCap = 'round';
      for (const fx of [.3, .7]) { c.beginPath(); for (let y = top + 40; y < VH - 30; y += 30) c.lineTo(VW * fx + Math.sin(y * .02) * 22, y); c.stroke(); }
    } else if (/Wakanda/.test(name)) {
      fill('#8a8f45', '#73803c');
      scatter(380, 40, (x, y, r) => { c.strokeStyle = r > .5 ? 'rgba(210,200,110,.35)' : 'rgba(60,80,30,.3)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 3, y - 8 - r * 8); c.stroke(); });
      c.strokeStyle = 'rgba(70,140,170,.55)'; c.lineWidth = 26; c.lineCap = 'round'; c.beginPath();
      for (let x = -20; x <= VW + 20; x += 40) c.lineTo(x, VH - 46 + Math.sin(x * .008) * 22); c.stroke();
      scatter(14, 800, (x, y, r) => { c.fillStyle = 'rgba(40,60,25,.5)'; c.beginPath(); c.arc(x, top + 30 + r * 60, 26 + r * 20, 0, 7); c.fill(); });
    } else if (/Aiur/.test(name)) {
      fill('#1f4a55', '#173a48');
      scatter(240, 50, (x, y, r) => { c.fillStyle = r > .5 ? 'rgba(240,200,90,.12)' : 'rgba(10,30,40,.3)'; c.beginPath(); c.arc(x, y, 4 + r * 14, 0, 7); c.fill(); });
      scatter(16, 600, (x, y, r, i) => {
        const yy = i % 2 ? top + 34 + r * 70 : VH - 34 - r * 70;
        c.fillStyle = 'rgba(255,214,102,.9)'; c.beginPath(); c.moveTo(x, yy - 26); c.lineTo(x + 12, yy); c.lineTo(x, yy + 26); c.lineTo(x - 12, yy); c.fill();
        c.fillStyle = 'rgba(120,230,255,.35)'; c.beginPath(); c.arc(x, yy, 30, 0, 7); c.fill();
      });
    } else if (name === 'Starship corridor') {
      // A narrow metal corridor: deck plating between two bulkheads with running lights.
      fill('#4a515c', '#3b414b');
      c.strokeStyle = 'rgba(20,24,30,.55)'; c.lineWidth = 2;
      const wall = 64, w1 = top + wall, w2 = VH - wall;
      for (let x = 0; x <= VW; x += 80) { c.beginPath(); c.moveTo(x, w1); c.lineTo(x, w2); c.stroke(); }
      for (let y = w1; y <= w2; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(VW, y); c.stroke(); }
      scatter(120, 70, (x, y, r) => { c.fillStyle = 'rgba(200,210,225,.18)'; c.beginPath(); c.arc(x, y, 2, 0, 7); c.fill(); });
      for (const [y0, y1, edge] of [[top, w1, w1], [w2, VH, w2]]) {
        const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#22262e'); g.addColorStop(1, '#2c323b'); c.fillStyle = g; c.fillRect(0, y0, VW, y1 - y0);
        c.fillStyle = '#7d8696'; c.fillRect(0, edge - 5, VW, 10);
        for (let x = 30; x < VW; x += 120) { c.fillStyle = '#353b45'; c.fillRect(x, y0 + 10, 70, y1 - y0 - 20); c.fillStyle = 'rgba(120,220,255,.75)'; c.fillRect(x + 10, edge + (edge === w1 ? -14 : 8), 50, 5); }
      }
    } else if (name === 'Haunted crypt') {
      // Tight tomb passages: flagstones, stone coffins along the walls, candle glow.
      fill('#3a3a40', '#2b2b31');
      c.strokeStyle = 'rgba(10,10,14,.5)'; c.lineWidth = 3;
      for (let y = top; y < VH; y += 54) for (let x = (y / 54 % 2) * 45; x < VW; x += 90) { c.strokeRect(x, y, 90, 54); }
      const cw1 = top + 70, cw2 = VH - 70;
      c.fillStyle = 'rgba(20,20,26,.85)'; c.fillRect(0, top, VW, cw1 - top); c.fillRect(0, cw2, VW, VH - cw2);
      for (const [yy, edge] of [[cw1 - 52, cw1], [cw2 + 16, cw2]]) for (let x = 40; x < VW; x += 170) {
        c.fillStyle = '#5a5a62'; c.strokeStyle = '#14161d'; c.lineWidth = 2; c.beginPath(); c.roundRect(x, yy, 110, 36, 10); c.fill(); c.stroke();
        c.strokeStyle = 'rgba(20,20,26,.6)'; c.beginPath(); c.moveTo(x + 55, yy + 6); c.lineTo(x + 55, yy + 30); c.moveTo(x + 44, yy + 14); c.lineTo(x + 66, yy + 14); c.stroke();
        const cx = x + 140, cy = edge + (edge === cw1 ? -10 : 10), glow = c.createRadialGradient(cx, cy, 2, cx, cy, 60); glow.addColorStop(0, 'rgba(255,200,110,.45)'); glow.addColorStop(1, 'rgba(255,200,110,0)');
        c.fillStyle = glow; c.beginPath(); c.arc(cx, cy, 60, 0, 7); c.fill(); c.fillStyle = '#ffe2a0'; c.beginPath(); c.arc(cx, cy, 3, 0, 7); c.fill();
      }
      scatter(30, 330, (x, y, r) => { c.fillStyle = 'rgba(160,255,190,.10)'; c.beginPath(); c.ellipse(x, y, 40 + r * 60, 10 + r * 10, 0, 0, 7); c.fill(); });
    } else if (name === 'Dojo') {
      // An indoor hall: polished boards, mats in the middle, paper walls at both ends.
      fill('#b0854f', '#9c7443');
      c.strokeStyle = 'rgba(70,45,20,.35)'; c.lineWidth = 2;
      for (let y = top; y < VH; y += 26) { c.beginPath(); c.moveTo(0, y); c.lineTo(VW, y); c.stroke(); }
      scatter(90, 80, (x, y) => { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 26); c.stroke(); });
      c.fillStyle = '#c9c08a'; c.strokeStyle = '#3a2a18'; c.lineWidth = 4;
      for (let x = VW * .2; x < VW * .8; x += VW * .15) { c.fillRect(x, band + 20, VW * .15, band2 - band - 40); c.strokeRect(x, band + 20, VW * .15, band2 - band - 40); }
      for (const [y0, h2] of [[top, 56], [VH - 56, 56]]) {
        c.fillStyle = '#efe7d2'; c.fillRect(0, y0, VW, h2); c.strokeStyle = '#4a3420'; c.lineWidth = 4;
        for (let x = 0; x <= VW; x += 60) { c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y0 + h2); c.stroke(); }
        c.lineWidth = 2; for (let y = y0; y <= y0 + h2; y += 30) { c.beginPath(); c.moveTo(0, y); c.lineTo(VW, y); c.stroke(); }
      }
    } else if (name === 'Throne room') {
      // A palace hall: marble floor, a long carpet, rows of pillars and a throne at the head.
      fill('#d9d2c4', '#c5bdae');
      c.fillStyle = 'rgba(90,80,70,.14)';
      for (let y = top; y < VH; y += 60) for (let x = (y / 60 % 2) * 60; x < VW; x += 120) c.fillRect(x, y, 60, 60);
      c.fillStyle = '#8a1f2a'; c.fillRect(0, tl.midY - 50, VW, 100); c.fillStyle = '#d9a83a'; c.fillRect(0, tl.midY - 50, VW, 6); c.fillRect(0, tl.midY + 44, VW, 6);
      for (const yy of [band - 10, band2 + 10]) for (let x = 60; x < VW; x += 200) {
        c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.arc(x + 8, yy + 8, 30, 0, 7); c.fill();
        c.fillStyle = '#f2ede2'; c.strokeStyle = '#8a8070'; c.lineWidth = 3; c.beginPath(); c.arc(x, yy, 30, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(x, yy, 20, 0, 7); c.stroke();
      }
      c.fillStyle = '#d9a83a'; c.strokeStyle = '#5a3a10'; c.lineWidth = 3; c.beginPath(); c.roundRect(VW / 2 - 40, top + 8, 80, 50, 8); c.fill(); c.stroke();
      c.fillStyle = '#8a1f2a'; c.fillRect(VW / 2 - 26, top + 20, 52, 30);
    } else if (name === 'Deep jungle') {
      // Thick cover: dark undergrowth, huge leaves crowding the edges, hanging vines.
      fill('#24401f', '#1b331a');
      scatter(360, 90, (x, y, r) => { c.fillStyle = r > .5 ? 'rgba(10,30,10,.4)' : 'rgba(110,160,60,.16)'; c.beginPath(); c.ellipse(x, y, 4 + r * 12, 2 + r * 5, r * 3, 0, 7); c.fill(); });
      scatter(70, 910, (x, y, r, i) => {
        const yy = i % 2 ? top + r * (band - top + 40) : VH - r * (VH - band2 + 40);
        c.save(); c.translate(x, yy); c.rotate(r * 6.28); c.fillStyle = r > .5 ? '#2f6a2a' : '#3d7f33'; c.strokeStyle = 'rgba(10,30,10,.7)'; c.lineWidth = 2;
        c.beginPath(); c.ellipse(0, 0, 50 + r * 30, 16 + r * 8, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-50 - r * 30, 0); c.lineTo(50 + r * 30, 0); c.stroke(); c.restore();
      });
      c.strokeStyle = 'rgba(70,110,40,.6)'; c.lineWidth = 4;
      scatter(14, 960, (x, y, r) => { c.beginPath(); c.moveTo(x, top); c.quadraticCurveTo(x + 30, top + 60 + r * 80, x - 10, top + 120 + r * 160); c.stroke(); });
    } else if (name === 'Colosseum') {
      // A sand arena ringed by stone stands.
      fill('#d9b77a', '#c9a467');
      scatter(300, 100, (x, y, r) => { c.fillStyle = r > .5 ? 'rgba(140,100,50,.18)' : 'rgba(255,240,200,.2)'; c.fillRect(x, y, 2 + r * 4, 2 + r * 3); });
      for (const [cy, sgn] of [[top - 40, 1], [VH + 40, -1]]) for (let k = 0; k < 4; k++) {
        c.fillStyle = k % 2 ? '#a8957a' : '#bcaa8e'; c.strokeStyle = 'rgba(60,45,30,.5)'; c.lineWidth = 2;
        c.beginPath(); c.ellipse(VW / 2, cy, VW * .62 - k * 26, 130 - k * 24, 0, 0, 7); c.fill(); c.stroke();
      }
      c.strokeStyle = 'rgba(120,80,40,.35)'; c.lineWidth = 4; c.beginPath(); c.ellipse(VW / 2, tl.midY, VW * .44, (band2 - band) * .55, 0, 0, 7); c.stroke();
    } else if (name === 'Atlantis') {
      // A sunken city on the sea floor: sand, broken columns, domes and coral, light from far above.
      fill('#1d6f8a', '#0e3f5c');
      scatter(160, 110, (x, y, r) => { c.fillStyle = r > .5 ? 'rgba(230,210,160,.16)' : 'rgba(10,40,60,.25)'; c.beginPath(); c.ellipse(x, y, 10 + r * 30, 4 + r * 8, 0, 0, 7); c.fill(); });
      for (const yy of [band - 30, band2 + 30]) for (let x = 70; x < VW; x += 230) {
        c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x + 10, yy + 34, 70, 18, 0, 0, 7); c.fill();
        c.fillStyle = '#9fc7c9'; c.strokeStyle = '#2a5560'; c.lineWidth = 3; c.beginPath(); c.arc(x, yy + 20, 52, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#e0c27a'; c.beginPath(); c.arc(x, yy - 34, 7, 0, 7); c.fill();
        for (const k of [-1, 1]) { c.fillStyle = '#c9dcd8'; c.beginPath(); c.roundRect(x + k * 80 - 9, yy - 28 + (k > 0 ? 18 : 0), 18, 50 - (k > 0 ? 18 : 0), 3); c.fill(); c.stroke(); }
      }
      scatter(40, 140, (x, y, r, i) => { const yy = i % 2 ? top + 20 + r * 60 : VH - 20 - r * 60; c.strokeStyle = ['#ff7a8a', '#ffb347', '#c86bff'][i % 3]; c.lineWidth = 4; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(x, yy + 12); c.lineTo(x + k * 9, yy - 10 - r * 10); c.stroke(); } });
    } else if (name === 'Dragon\u2019s volcano') {
      // Black basalt cut by glowing lava rivers, ash in the air.
      fill('#3a2a26', '#2a1d1a');
      scatter(240, 120, (x, y, r) => { c.fillStyle = r > .5 ? 'rgba(0,0,0,.3)' : 'rgba(120,80,60,.18)'; c.beginPath(); c.arc(x, y, 4 + r * 14, 0, 7); c.fill(); });
      for (const [y0, amp, ph] of [[band - 10, 18, 0], [band2 + 20, 24, 2], [top + 30, 10, 4]]) {
        c.strokeStyle = 'rgba(255,110,30,.35)'; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); for (let x = -20; x <= VW + 20; x += 30) c.lineTo(x, y0 + Math.sin(x * .01 + ph) * amp); c.stroke();
        c.strokeStyle = '#ff7a1e'; c.lineWidth = 16; c.beginPath(); for (let x = -20; x <= VW + 20; x += 30) c.lineTo(x, y0 + Math.sin(x * .01 + ph) * amp); c.stroke();
        c.strokeStyle = '#ffd25a'; c.lineWidth = 5; c.beginPath(); for (let x = -20; x <= VW + 20; x += 30) c.lineTo(x, y0 + Math.sin(x * .01 + ph) * amp); c.stroke();
      }
      c.strokeStyle = 'rgba(255,120,40,.5)'; c.lineWidth = 2;
      scatter(40, 150, (x, y, r) => { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 20 * r, y + 14); c.lineTo(x + 10, y + 30 * r); c.stroke(); });
    } else if (name === 'Open ocean') {
      // Wide open water: deep blue, light shafts from the surface, a school of fish, a dim sea floor far below.
      fill('#1f78a8', '#0a2f52');
      c.fillStyle = 'rgba(255,255,255,.07)';
      for (let k = 0; k < 7; k++) { const x = 120 + k * 230; c.beginPath(); c.moveTo(x, top); c.lineTo(x + 60, top); c.lineTo(x + 220, VH); c.lineTo(x + 120, VH); c.fill(); }
      scatter(70, 170, (x, y, r) => { c.fillStyle = 'rgba(180,230,255,.35)'; c.save(); c.translate(x, top + 20 + r * 120); c.beginPath(); c.ellipse(0, 0, 7, 3, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-6, 0); c.lineTo(-11, -3); c.lineTo(-11, 3); c.fill(); c.restore(); });
      c.fillStyle = 'rgba(30,60,60,.45)'; c.beginPath(); c.moveTo(0, VH); for (let x = 0; x <= VW; x += 40) c.lineTo(x, VH - 30 - Math.sin(x * .006) * 14 - hash(x) * 10); c.lineTo(VW, VH); c.fill();
      c.strokeStyle = 'rgba(60,140,80,.55)'; c.lineWidth = 5;
      scatter(18, 180, (x, y, r) => { c.beginPath(); c.moveTo(x, VH); for (let k = 1; k < 6; k++) c.lineTo(x + Math.sin(k + r * 6) * 10, VH - k * (14 + r * 12)); c.stroke(); });
    } else if (name === 'Open sky') {
      // A battle in the clouds: blue sky, cloud banks drifting far below.
      fill('#7cc4f2', '#bfe3fa');
      scatter(26, 190, (x, y, r) => {
        c.fillStyle = 'rgba(255,255,255,.75)';
        for (let k = 0; k < 5; k++) { c.beginPath(); c.ellipse(x + (k - 2) * 34, y + Math.sin(k * 2) * 10, 40 + r * 30, 18 + r * 10, 0, 0, 7); c.fill(); }
      });
      c.fillStyle = 'rgba(255,255,255,.35)'; scatter(60, 200, (x, y, r) => { c.beginPath(); c.ellipse(x, y, 60 + r * 80, 8 + r * 6, 0, 0, 7); c.fill(); });
      c.strokeStyle = 'rgba(40,60,80,.5)'; c.lineWidth = 2;
      scatter(10, 210, (x, y) => { c.beginPath(); c.moveTo(x - 8, y); c.quadraticCurveTo(x - 4, y - 5, x, y); c.quadraticCurveTo(x + 4, y - 5, x + 8, y); c.stroke(); });
    } else {
      fill('#3a3640', '#2a2730');
      c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 3;
      for (const r of [150, 290, 430]) { c.beginPath(); c.arc(VW / 2, tl.midY, r, 0, 7); c.stroke(); }
      scatter(160, 60, (x, y, r) => { c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(x, y, 30 + r * 50, 2); });
    }
    c.strokeStyle = 'rgba(255,255,255,.10)'; c.setLineDash([10, 16]); c.lineWidth = 2;
    c.beginPath(); c.moveTo(VW / 2, band + 20); c.lineTo(VW / 2, band2 - 20); c.stroke(); c.setLineDash([]);
    const v = c.createRadialGradient(VW / 2, tl.midY, 300, VW / 2, tl.midY, 980);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.42)'); c.fillStyle = v; c.fillRect(0, top, VW, h);
  }

  function text(c, s, x, y, size, color, o = {}) {
    c.font = (o.italic ? 'italic ' : '') + (o.weight || 700) + ' ' + size + 'px system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
    c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'middle';
    if (o.stroke !== false) { c.lineWidth = Math.max(3, size / 5); c.strokeStyle = o.strokeColor || 'rgba(0,0,0,.75)'; c.lineJoin = 'round'; c.strokeText(s, x, y); }
    c.fillStyle = color; c.fillText(s, x, y);
  }
  function pill(c, s, x, y, size, bg, fg) {
    c.font = '800 ' + size + 'px system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
    const w = c.measureText(s).width + size * 1.2, h = size * 1.7;
    x = clamp(x, w / 2 + 6, VW - w / 2 - 6);
    c.fillStyle = bg; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, h / 2); c.fill();
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = fg; c.fillText(s, x, y + 1);
  }
  // A knocked-out figure is the same figure in greys. (Recolouring the spec is far cheaper than a canvas filter on every frame.)
  const grey = v => { if (typeof v !== 'string' || !/^#[0-9a-f]{6}$/i.test(v)) return v; const n = parseInt(v.slice(1), 16), l = Math.round((((n >> 16) & 255) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11) * .7 + 20).toString(16).padStart(2, '0'); return '#' + l + l + l; };
  function greyed(spec) { const o = {}; for (const k in spec) o[k] = Array.isArray(spec[k]) ? spec[k].map(grey) : grey(spec[k]); o.aura = null; return o; }
  const initials = name => name.replace(/[^A-Za-z0-9 ]/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || '?';
  const poolHue = pool => Math.floor(hash([...pool].reduce((a, ch) => a * 31 + ch.charCodeAt(0) | 0, 7)) * 360);

  const whited = spec => { const o = {}, w = v => typeof v === 'string' && /^#[0-9a-f]{3,6}$/i.test(v) ? '#ffffff' : v; for (const k in spec) o[k] = Array.isArray(spec[k]) ? spec[k].map(w) : w(spec[k]); o.aura = null; return o; };
  const feet = f => figH(f) * .46;
  // How a standing figure is bent out of shape: [width, height, lean]. It squashes when hit and leans into its own attacks.
  function poseOf(f, t) {
    let sx = 1, sy = 1, lean = 0;
    for (const e of f.hitsTaken) {
      const v = t - e.ti; if (e.type === 'miss' || v < 0 || v > .7) continue;
      const a = .34 * weight(e) * spring(v, 21, 6.5), way = Math.cos(e.dir || 0) < 0 ? -1 : 1;
      sx += a * .8; sy -= a; lean += way * .26 * weight(e) * spring(v, 13, 6);
    }
    for (const e of f.attacks) {
      const u = (t - e.t) / e.d; if (u < 0 || u > 1 || !e.T || e.duel) continue;
      const way = Math.cos(e.dir === undefined ? (f.side ? Math.PI : 0) : e.dir) < 0 ? -1 : 1, big = e.sig || e.finisher ? 1 : .6;
      if (u < REL) { const g = easeOut(u / REL); lean -= way * .24 * g * big; sy -= .1 * g * big; sx += .07 * g * big; }
      else { const v = (u - REL) * e.d, g = Math.min(1, v / .05); lean += way * big * (.3 * g * Math.exp(-v * 5) - .24 * (1 - g)); sy += .1 * big * g * Math.exp(-v * 9); }
    }
    return [clamp(sx, .7, 1.4), clamp(sy, .6, 1.25), clamp(lean, -.45, .45)];
  }
  // Fire, frost and the like stay on the target for a moment after a special move.
  function clinging(f, t) {
    for (let i = f.hitsTaken.length - 1; i >= 0; i--) {
      const e = f.hitsTaken[i], v = t - e.ti; if (e.type === 'miss' || v < 0 || !e.sig || e.duel && e.duel.fin) continue;
      const kind = FX.AFTER[e.impact], life = kind === 'shock' ? .9 : e.ko ? 2.6 : 1.9;
      return kind && v < life ? { kind, v, life, seed: e.i * 41 + 9 } : null;
    }
    return null;
  }
  // Ancalagon blots out the sky: while he is up, his wings reach from one edge of the field to the other behind everybody, and the ground
  // lies in their shadow. How much of it there is: 0 before he is there, 1 while he stands, 0 once he has fallen.
  const skyAt = (f, t) => f.vast ? clamp((t - Math.max(f.showT, f.enterT)) / .8 + (f.enterT ? 0 : 1), 0, 1) * (1 - clamp((t - f.koT) / .7, 0, 1)) : 0;
  function drawSky(c, tl, f, t) {
    const k = skyAt(f, t); if (!k || t < f.showT) return;
    const p = fighterPos(tl, f, t), H = figH(f) * sizeAt(f, t), flap = Math.sin(t * 1.3) * 12, top = HUD + 14;
    c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
    c.globalAlpha = .42 * k; c.fillStyle = '#05060e'; c.fillRect(-60, -60, VW + 120, VH + 120);
    c.globalAlpha = k * p.alpha;
    for (const d of [-1, 1]) {
      const reach = (d < 0 ? p.x : VW - p.x) + 50, at = (x, y) => [p.x + d * x * reach, y], hip = p.y + H * .24;
      const wrist = at(.4, top + flap * .5), tips = [at(1, top + 210 + flap), at(.8, top + 430 + flap), at(.5, top + 560 + flap * .6)];
      c.beginPath(); c.moveTo(p.x, p.y - H * .12); c.quadraticCurveTo(...at(.16, top + 90), ...wrist); c.quadraticCurveTo(...at(.8, top + 10), ...tips[0]);
      c.quadraticCurveTo(...at(.8, top + 250), ...tips[1]); c.quadraticCurveTo(...at(.58, top + 370), ...tips[2]); c.quadraticCurveTo(...at(.28, top + 430), p.x + d * H * .1, hip); c.closePath();
      c.fillStyle = '#34364a'; c.fill(); c.strokeStyle = '#0e0f16'; c.lineWidth = 7; c.stroke();
      c.strokeStyle = '#1d1e2b'; c.lineWidth = 9;
      for (const q of tips.slice(1)) { c.beginPath(); c.moveTo(...wrist); c.quadraticCurveTo((wrist[0] + q[0]) / 2 + d * 30, (wrist[1] + q[1]) / 2 - 20, ...q); c.stroke(); }
      c.fillStyle = '#e8e0c8'; c.strokeStyle = '#0e0f16'; c.lineWidth = 4; c.beginPath(); c.moveTo(wrist[0] - 13, wrist[1] + 8); c.lineTo(wrist[0] + d * 8, wrist[1] - 34); c.lineTo(wrist[0] + 13, wrist[1] + 8); c.closePath(); c.fill(); c.stroke();
    }
    c.restore();
  }
  function drawFighter(c, tl, f, t, images, see = 1) {
    if (t < f.showT || f.role === 'troops') return;
    const p = fighterPos(tl, f, t); p.alpha *= see; const team = TEAM[f.side], dead = t >= f.koT, since = t - f.koT;
    const duel = duelOf(f, t), limb = limbs(f, t), face = facing(f, dead ? f.koT - .001 : t);
    const lift = f.flyer && !dead && !duel ? 12 + Math.sin(t * 2.4 + f.home.y) * 4 : 0;
    const grow = sizeAt(f, t), r = f.r * grow * (dead ? lerp(1, .82, clamp(since / .5, 0, 1)) : 1);
    c.save();
    c.globalAlpha = (dead ? lerp(1, .5, clamp(since / 1.2, 0, 1)) : 1) * p.alpha;
    c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(p.x + lift * .6, p.y + r * .55 + lift, r * (lift ? .8 : 1), r * .42, 0, 0, 7); c.fill();
    const y = p.y - lift - (p.z || 0);
    let flash = 0;
    for (const e of f.hitsTaken) { const v = t - e.ti; if (e.type !== 'miss' && v >= 0 && v < .2) flash = Math.max(flash, v < .1 ? 1 : 1 - (v - .1) / .1); }
    if (f.role === 'troops') {
      c.fillStyle = team.dark; c.strokeStyle = team.main; c.lineWidth = 4;
      c.beginPath(); c.moveTo(p.x, y - r); c.lineTo(p.x + r, y); c.lineTo(p.x, y + r); c.lineTo(p.x - r, y); c.closePath(); c.fill(); c.stroke();
      text(c, '⚔', p.x, y + 1, r, '#fff', { stroke: false });
    } else if (f.figure) {
      // Stand-in figure: a whole toy figure standing on a ring in its team's colour. A knocked-out figure tips over and greys out.
      const H = figH(f) * grow, tip = dead ? clamp((since - .02) / (f.throwBy ? THROW : .45), 0, 1) : 0;
      if (!dead) {
        c.lineWidth = f.role === 'commander' ? 5 : 3.5; c.strokeStyle = team.main; c.fillStyle = team.dark; c.globalAlpha *= .9;
        c.beginPath(); c.ellipse(p.x, p.y + H * .46, r * 1.05, r * .4, 0, 0, 7); c.fill(); c.stroke();
        if (f.role === 'commander') { c.strokeStyle = '#ffd766'; c.lineWidth = 2; c.beginPath(); c.ellipse(p.x, p.y + H * .46, r * 1.05 + 6, r * .4 + 4, 0, 0, 7); c.stroke(); }
        c.globalAlpha = p.alpha;
      }
      const pose = dead ? [1, 1, 0] : poseOf(f, t), way = f.throwBy ? f.throwBy.spin : f.side ? 1 : -1, foot = H * .46 * (1 - tip);
      if (dead && since > THROW && since < THROW + .5) { // dust where the body lands
        const q = (since - THROW) / .5; c.save(); c.globalAlpha = .4 * (1 - q); c.fillStyle = '#d8cbb4';
        for (let j = 0; j < 8; j++) { const a = j * .785; c.beginPath(); c.ellipse(p.x + Math.cos(a) * r * (1 + q * 1.4), p.y + H * .3 + Math.sin(a) * r * .5 * (1 + q), 7 + q * 9, 5 + q * 6, 0, 0, 7); c.fill(); }
        c.restore();
      }
      // Squash and lean about the feet, so the figure stays planted.
      c.save(); c.translate(p.x, y + tip * H * .3 + foot); c.rotate(pose[2] + (limb ? limb.lean * face * (1 - tip) : 0) + tip * way * 1.45); c.scale(pose[0] * face, pose[1]);
      const white = flash > 0 && (f.figureWhite || (f.figureWhite = whited(f.figure)));
      if (dead && since < .1) AV.draw(c, white || f.figure, 0, -foot, H, { pose: limb });
      else {
        AV.draw(c, dead ? f.figureOut : f.vast ? f.figureSky || (f.figureSky = { ...f.figure, back: null }) : f.figure, 0, -foot, H, { pose: limb }); // the sky holds his wings (drawSky)
        if (white && flash >= 1) AV.draw(c, white, 0, -foot, H, { pose: limb });
      }
      c.restore();
      if (white && flash < 1) { c.save(); c.globalAlpha = flash * .5; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(p.x, y, r * 1.1, H * .5, 0, 0, 7); c.fill(); c.restore(); }
      flash = 0;
      const on = clinging(f, t);
      if (on) FX.drawAfter(c, { ...on, t, x: p.x, y: y + tip * H * .3, w: dead ? lerp(r, H * .42, tip) : r, h: dead ? lerp(H, r * 1.5, tip) : H });
    } else {
      c.beginPath(); c.arc(p.x, y, r, 0, 7);
      const img = images && images.get(f.key);
      if (img && img.complete && img.naturalWidth) { c.save(); c.clip(); c.fillStyle = '#ddd'; c.fill(); c.drawImage(img, p.x - r, y - r, r * 2, r * 2); c.restore(); }
      else if (f.figure) { /* drawn below as a standing figure */ }
      else {
        const g = c.createRadialGradient(p.x - r * .35, y - r * .4, r * .1, p.x, y, r);
        const hue = poolHue(f.pool); g.addColorStop(0, 'hsl(' + hue + ' 45% 62%)'); g.addColorStop(1, 'hsl(' + hue + ' 50% 26%)');
        c.fillStyle = dead ? '#555' : g; c.fill();
        text(c, initials(f.name), p.x, y + 1, r * .82, '#fff', { weight: 800 });
      }
      c.lineWidth = f.role === 'commander' ? 6 : 4; c.strokeStyle = dead ? '#777' : team.main; c.beginPath(); c.arc(p.x, y, r, 0, 7); c.stroke();
      if (f.role === 'commander' && !dead) { c.strokeStyle = '#ffd766'; c.lineWidth = 2; c.beginPath(); c.arc(p.x, y, r + 5, 0, 7); c.stroke(); }
      if (f.flyer && !dead) { c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(p.x + s * r * .9, y - r * .2); c.quadraticCurveTo(p.x + s * r * 1.9, y - r * .9, p.x + s * r * 1.5, y + r * .15); c.stroke(); } }
    }
    if (flash) { c.globalAlpha = flash * .8; c.fillStyle = '#fff'; c.beginPath(); c.arc(p.x, y, r, 0, 7); c.fill(); c.globalAlpha = 1; }
    const fig = f.role !== 'troops' && f.figure, top = fig ? figH(f) * grow * .52 : r;
    if (dead && fig) { /* the fallen figure says it */ }
    else if (dead) {
      c.globalAlpha = 1; c.strokeStyle = '#ff3b30'; c.lineWidth = 6; c.lineCap = 'round'; const k = r * .55;
      c.beginPath(); c.moveTo(p.x - k, y - k); c.lineTo(p.x + k, y + k); c.moveTo(p.x + k, y - k); c.lineTo(p.x - k, y + k); c.stroke();
    } else if (t >= f.enterT) {
      const hp = hpAt(f, t), w = Math.max(46, r * 2.1), bx = p.x - w / 2, by = f.vast && !duel ? p.y + figH(f) * grow * .5 : y - top - 13 - (limb && !dead ? figH(f) * .16 * clamp((limb.leg - 6) / 10, 0, 1) : 0), frac = clamp(hp / f.maxHp, 0, 1);
      const rage = rageAt(f, t);
      if (rage) drawRageGlow(c, bx, by, w, 7, rage, t);
      c.fillStyle = 'rgba(0,0,0,.65)'; c.fillRect(bx - 1, by - 1, w + 2, 9);
      c.fillStyle = rage ? RAGE_BAR[rage] : frac > .5 ? '#52e07a' : frac > .25 ? '#ffc93c' : '#ff5148'; c.fillRect(bx, by, w * frac, 7);
    }
    c.globalAlpha = (dead ? .6 : 1) * see;
    // Close in, the two names are set smaller and apart so they do not run into each other.
    const wide = duel ? -face * Math.max(0, f.name.length * 2.5 - 12) : 0;
    text(c, f.name, p.x + wide, (fig ? p.y + figH(f) * grow * .6 : y + r) + (duel ? 6 : 14), duel ? 8.5 : 15, dead ? '#bbb' : '#fff', { weight: 700 });
    if (!dead && t >= f.enterT) drawHeld(c, f, { x: p.x, y }, t, images);
    c.restore();
    return { x: p.x, y };
  }

  // ---------------------------------------------------------------- Version 3 items in the battle
  // Each item floats beside its holder in its own drawing (battle-viewer/item-art.js) and every time it comes
  // into play it gets an animation in its own colours: the kind of item sets the move (a blade slashes, a
  // hammer drops, a stone fires a beam), the kind of effect sets the rest (shield, dodge, rewind, burn...).
  const STRIKE_STYLE = { blade: 'slash', saber: 'slash', prongs: 'slash', beam: 'slash', hammer: 'smash', pistol: 'blast', wand: 'bolt', orb: 'bolt', helm: 'bolt',
    stone: 'beam', gem: 'beam', cut: 'beam', radiant: 'beam', triad: 'beam', band: 'beam', gauntlet: 'rainbow', rings: 'volley', signet: 'fist', shard: 'spikes', box: 'wisps' };
  const STONES = ['#9b4dff', '#3f8cff', '#ff3b3b', '#ff9a2e', '#2fd35a', '#ffd92e'];
  const ITEM_LABEL = { once: 'SINGLE USE!', bane: 'BANE!', lunge: 'LUNGE!', burst: 'POWER UP!', stun: 'STUNNED', sunder: 'WEAKENED', trophy: 'STRONGER', vigor: 'BIGGER', sap: 'SHRUNK', evade: 'DODGE', save: 'SAVED', ward: 'SHIELD', armor: 'DEFLECT' };
  const figH = f => Math.max(86, f.r * 3.1);
  // How big a fighter stands at a moment: a Super Mushroom grows its holder, a Poison Mushroom shrinks its target.
  function sizeAt(f, t) {
    let s = 1;
    for (const [ts, v] of f.scales || []) { if (t < ts) break; const k = clamp((t - ts) / .8, 0, 1); s = lerp(s, v, easeOut(k)) * (1 + Math.sin(k * Math.PI * 4) * .07 * (1 - k)); }
    return s;
  }
  function drawItemIcon(c, images, id, look, x, y, size, rot) {
    const img = images && images.get('item:' + id);
    c.save(); c.translate(x, y); if (rot) c.rotate(rot);
    if (img && img.complete && img.naturalWidth) c.drawImage(img, -size / 2, -size / 2, size, size);
    else { c.fillStyle = look[2]; c.beginPath(); c.arc(0, 0, size * .42, 0, 7); c.fill(); c.fillStyle = look[1]; c.beginPath(); c.arc(0, -size * .03, size * .34, 0, 7); c.fill(); }
    c.restore();
  }
  // Where a carried item floats: behind its holder's shoulder. An item used on an enemy hangs over their head.
  function heldSpot(f, p, t, cursed) {
    const back = f.side ? 1 : -1, h = (f.figure ? figH(f) * .5 : f.r) * sizeAt(f, t);
    return cursed ? { x: p.x - back * f.r * .9, y: p.y - h - 30 + Math.sin(t * 3 + f.home.y) * 3 } : { x: p.x + back * (f.r * 1.15 + 10), y: p.y - h * .62 + Math.sin(t * 2.6 + f.home.y) * 4 };
  }
  function drawHeld(c, f, p, t, images) {
    for (const [it, cursed] of [[f.item, false], [f.curse, true]]) {
      if (!it || t < it.t + .85) continue;
      const s = heldSpot(f, p, t, cursed), size = cursed ? 26 : 34;
      // a pulse whenever it comes into play
      let pulse = 0; for (const ti of it.uses) { const v = t - ti; if (v >= 0 && v < .5) pulse = Math.max(pulse, 1 - v / .5); if (ti > t) break; }
      c.save();
      c.globalAlpha *= .55 + pulse * .45; c.fillStyle = cursed ? '#7a3bb0' : it.look[3]; c.beginPath(); c.arc(s.x, s.y, size * (.62 + pulse * .35), 0, 7); c.fill();
      c.globalAlpha = 1; c.fillStyle = 'rgba(8,10,22,.8)'; c.beginPath(); c.arc(s.x, s.y, size * .56, 0, 7); c.fill();
      c.lineWidth = 2; c.strokeStyle = cursed ? '#d9b8ff' : it.look[1] === '#15151c' ? it.look[2] : it.look[1]; c.stroke();
      drawItemIcon(c, images, it.id, it.look, s.x, s.y, size * (.86 + pulse * .25), 0);
      c.restore();
    }
  }
  const ring = (c, x, y, r, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); c.stroke(); };
  const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); c.fill(); };
  const line = (c, x1, y1, x2, y2, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
  function star(c, x, y, r, col, rot) {
    c.fillStyle = col; c.beginPath();
    for (let i = 0; i < 10; i++) { const a = rot + i * Math.PI / 5, q = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    c.closePath(); c.fill();
  }
  function zigzag(c, x1, y1, x2, y2, col, w, seed, amp) {
    const n = 6; c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x1, y1);
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    for (let i = 1; i < n; i++) { const o = (hash(seed + i) - .5) * amp; c.lineTo(x1 + dx * i / n - dy / len * o, y1 + dy * i / n + dx / len * o); }
    c.lineTo(x2, y2); c.stroke();
  }

  // The item's own added blow, drawn over the hero's attack.
  function drawItemStrike(c, e, s, v, p, q, images) {
    const [shape, A, B, G] = e.look, style = STRIKE_STYLE[shape] || 'surge', edge = A === '#15151c' ? B : G;
    const dx = q.x - p.x, dy = q.y - p.y, ang = Math.atan2(dy, dx), R = e.Y.r, fade = 1 - s;
    const k = clamp(v / .45, 0, 1), land = clamp((v - .4) / .5, 0, 1); // travel, then landing
    if (style === 'slash') {
      const cuts = shape === 'prongs' ? 2 : 1;
      for (let i = 0; i < cuts; i++) {
        const a0 = ang - 1.5 + i * .5, sweep = easeOut(clamp(v / .38, 0, 1)) * 3;
        c.globalAlpha = fade; c.lineCap = 'round';
        c.strokeStyle = edge; c.lineWidth = 11 * fade + 3; c.beginPath(); c.arc(q.x - Math.cos(ang) * R * .5, q.y - Math.sin(ang) * R * .5, R * (1.5 + i * .35), a0, a0 + sweep); c.stroke();
        c.strokeStyle = A; c.lineWidth = 5 * fade + 1.5; c.beginPath(); c.arc(q.x - Math.cos(ang) * R * .5, q.y - Math.sin(ang) * R * .5, R * (1.5 + i * .35), a0, a0 + sweep); c.stroke();
      }
    } else if (style === 'smash') {
      const fall = easeInOut(clamp(v / .4, 0, 1));
      if (v < .55) drawItemIcon(c, images, e.item, e.look, q.x, lerp(q.y - 230, q.y - R * .6, fall * fall), 54, Math.PI + fall * Math.PI);
      if (v > .38) { c.globalAlpha = 1 - land; for (let i = 0; i < 6; i++) { const a = i * 1.047 + hash(e.i + i); zigzag(c, q.x, q.y, q.x + Math.cos(a) * (40 + land * 90), q.y + Math.sin(a) * (30 + land * 60), i % 2 ? '#ffffff' : '#9fd8ff', 4 - land * 2, e.i * 9 + i, 26); } ring(c, q.x, q.y, R + land * 70, G, 5 * (1 - land)); }
    } else if (style === 'blast') {
      const x = lerp(p.x, q.x, easeOut(k)), y = lerp(p.y, q.y, easeOut(k));
      if (v < .5) { c.globalAlpha = .9; dot(c, x, y, 10 + k * 26, '#6fe4ff'); dot(c, x, y, 5 + k * 14, '#ffffff'); c.globalAlpha = .6 * (1 - k); ring(c, p.x, p.y, e.X.r + k * 50, '#6fe4ff', 6); }
      else { c.globalAlpha = 1 - land; dot(c, q.x, q.y, 36 + land * 70, 'rgba(111,228,255,.55)'); ring(c, q.x, q.y, 30 + land * 110, '#ffffff', 8 * (1 - land)); }
    } else if (style === 'bolt') {
      c.globalAlpha = fade; const x = lerp(p.x, q.x, k), y = lerp(p.y, q.y, k);
      zigzag(c, p.x, p.y, x, y, A === '#1b1b2a' ? G : A, 6, e.i * 3 + Math.floor(v * 18), 34); zigzag(c, p.x, p.y, x, y, '#ffffff', 2, e.i * 3 + Math.floor(v * 18), 34);
      for (let i = 0; i < 5; i++) star(c, x + (hash(e.i * 7 + i) - .5) * 60 * (1 + land), y + (hash(e.i * 11 + i) - .5) * 60 * (1 + land), 7 * fade + 2, i % 2 ? G : '#ffffff', v * 6 + i);
    } else if (style === 'beam' || style === 'rainbow') {
      const cols = style === 'rainbow' ? STONES : [A];
      const w = (style === 'rainbow' ? 5 : 16) * Math.sin(clamp(s * 1.25, 0, 1) * Math.PI);
      cols.forEach((col, i) => {
        const o = (i - (cols.length - 1) / 2) * 6, nx = -Math.sin(ang) * o, ny = Math.cos(ang) * o;
        c.globalAlpha = .45; line(c, p.x + nx, p.y + ny, lerp(p.x, q.x, k) + nx, lerp(p.y, q.y, k) + ny, col, w * 2.1);
        c.globalAlpha = 1; line(c, p.x + nx, p.y + ny, lerp(p.x, q.x, k) + nx, lerp(p.y, q.y, k) + ny, col, w);
      });
      if (style === 'beam') line(c, p.x, p.y, lerp(p.x, q.x, k), lerp(p.y, q.y, k), '#ffffff', w * .3);
      if (v > .4) { c.globalAlpha = 1 - land; cols.forEach((col, i) => ring(c, q.x, q.y, R * .6 + land * (50 + i * 9), col, 5 * (1 - land) + 1)); }
    } else if (style === 'volley') {
      for (let i = 0; i < 5; i++) {
        const ki = clamp((v - i * .09) / .4, 0, 1); if (ki <= 0 || ki >= 1) continue;
        const bend = Math.sin(ki * Math.PI) * (i - 2) * 26, x = lerp(p.x, q.x, ki) - Math.sin(ang) * bend, y = lerp(p.y, q.y, ki) + Math.cos(ang) * bend;
        c.globalAlpha = .5; ring(c, x, y, 13, G, 7); c.globalAlpha = 1; ring(c, x, y, 11, i % 2 ? B : A, 4);
      }
      if (v > .45) { c.globalAlpha = 1 - land; ring(c, q.x, q.y, R * .7 + land * 46, G, 5 * (1 - land) + 1); }
    } else if (style === 'fist') {
      const x = lerp(p.x, q.x - Math.cos(ang) * R, easeOut(k)), y = lerp(p.y, q.y - Math.sin(ang) * R, easeOut(k)), sz = 22 + k * 20;
      c.save(); c.globalAlpha = .75 * fade; c.translate(x, y); c.rotate(ang);
      line(c, -lerp(0, Math.hypot(dx, dy) - R, easeOut(k)), 0, -sz * .5, 0, A, 9);
      c.fillStyle = A; c.strokeStyle = G; c.lineWidth = 3; c.beginPath(); c.roundRect(-sz * .5, -sz * .5, sz, sz, sz * .28); c.fill(); c.stroke();
      for (let i = 0; i < 3; i++) line(c, sz * .2, -sz * .25 + i * sz * .25, sz * .45, -sz * .25 + i * sz * .25, G, 2);
      c.restore();
      if (v > .42) { c.globalAlpha = 1 - land; ring(c, q.x, q.y, R * .8 + land * 60, A, 6 * (1 - land) + 1); }
    } else if (style === 'spikes') {
      const grow = easeOut(clamp(v / .3, 0, 1));
      c.globalAlpha = fade;
      for (let i = 0; i < 7; i++) {
        const a = -Math.PI / 2 + (i - 3) * .42, len = (R * 1.5 + hash(e.i + i) * 30) * grow, bx = q.x + (i - 3) * R * .28, by = q.y + R * .9;
        c.fillStyle = i % 2 ? A : B; c.beginPath(); c.moveTo(bx - 7, by); c.lineTo(bx + Math.cos(a) * len, by + Math.sin(a) * len); c.lineTo(bx + 7, by); c.closePath(); c.fill();
      }
      c.globalAlpha = .35 * fade; dot(c, q.x, q.y, R * 1.6, A);
    } else if (style === 'wisps') {
      for (let i = 0; i < 7; i++) {
        const ki = clamp((v - i * .05) / .55, 0, 1); if (ki <= 0) continue;
        const bend = Math.sin(ki * Math.PI * 2 + i) * 30, x = lerp(p.x, q.x, ki) - Math.sin(ang) * bend, y = lerp(p.y, q.y, ki) + Math.cos(ang) * bend;
        c.globalAlpha = .7 * fade; dot(c, x, y, 9 - ki * 3, i % 2 ? '#2a1030' : '#5a2a6e'); dot(c, x + 3, y - 3, 2.5, G);
      }
    } else { // surge: the holder flares in the item's colour and the blow lands with a shock in it
      c.globalAlpha = .5 * (1 - k); dot(c, p.x, p.y, e.X.r * (1.2 + k * .9), A);
      for (let i = 0; i < 6; i++) { const ki = clamp((v - i * .03) / .42, 0, 1); c.globalAlpha = fade; dot(c, lerp(p.x, q.x, ki) + (hash(e.i * 5 + i) - .5) * 26 * (1 - ki), lerp(p.y, q.y, ki) + (hash(e.i * 3 + i) - .5) * 26 * (1 - ki), 5, i % 2 ? G : A); }
      if (v > .4) { c.globalAlpha = 1 - land; ring(c, q.x, q.y, R * .7 + land * 52, A, 6 * (1 - land) + 1); ring(c, q.x, q.y, R * .4 + land * 30, G, 3); }
    }
    c.globalAlpha = 1;
    // what makes this blow special
    if (e.twist === 'bane') { c.globalAlpha = fade; for (let i = 0; i < 2; i++) ring(c, q.x, q.y, R * (1.1 + i * .4) + Math.sin(v * 22) * 4, G, 4); }
    if (e.twist === 'lunge') { c.globalAlpha = .7 * (1 - k); line(c, p.x, p.y, q.x, q.y, G, 20 * (1 - k) + 2); line(c, p.x, p.y, q.x, q.y, '#ffffff', 5 * (1 - k)); }
    if (e.twist === 'burst') { c.globalAlpha = .6 * fade; for (let i = 0; i < 8; i++) { const a = i * .785 + v * 3; dot(c, p.x + Math.cos(a) * e.X.r * 1.3, p.y + Math.sin(a) * e.X.r * 1.3 - v * 20, 7 * fade + 1, i % 2 ? A : '#ffe066'); } }
    c.globalAlpha = 1;
  }

  function drawItemFx(c, tl, e, t, images) {
    const v = t - e.t; if (!e.X || v < 0 || v > 1.5) return;
    const D = 1.5, s = v / D, fade = 1 - s, p = fighterPos(tl, e.X, t), q = e.Y ? fighterPos(tl, e.Y, t) : null;
    const [shape, A, B, G] = e.look, r = e.X.r, bright = A === '#15151c' || A === '#1b1b2a' ? G : A;
    const kind = e.effect === 'army' ? 'equip' : e.effect, top = p.y - (e.X.figure ? figH(e.X) * .5 : r) * sizeAt(e.X, t);
    c.save();
    if (kind === 'equip') {
      // the item drops in, spinning, and settles where it will float for the rest of the fight
      const to = heldSpot(e.X, p, t, !!e.onEnemy), k = easeOut(clamp(v / .8, 0, 1));
      if (v < .85) { c.globalAlpha = clamp(v / .15, 0, 1); dot(c, to.x, lerp(to.y - 170, to.y, k), 30 * (1.4 - k * .6), e.onEnemy ? 'rgba(122,59,176,.55)' : G + '88'); drawItemIcon(c, images, e.item, e.look, to.x, lerp(to.y - 170, to.y, k), 64 - k * 34, (1 - k) * 5); }
      c.globalAlpha = fade; ring(c, p.x, p.y, r + 8 + s * 40, e.onEnemy ? '#b06be0' : bright, 4 * fade + 1);
      if (v > .3) text(c, String(e.name || '').toUpperCase(), p.x, top - (e.onEnemy ? 58 : 34) - s * 18, 19, e.onEnemy ? '#d9b8ff' : '#ffd766', { weight: 900 });
    } else if (kind === 'strike' && q) drawItemStrike(c, e, s, v, p, q, images);
    else if (kind === 'burst') {
      for (let i = 0; i < 3; i++) { c.globalAlpha = fade; ring(c, p.x, p.y, r + ((s * 2 + i / 3) % 1) * 90, i % 2 ? '#ffe066' : A, 6 * fade + 1); }
      for (let i = 0; i < 10; i++) { const a = i * .628; c.globalAlpha = fade; line(c, p.x + Math.cos(a) * r, p.y + Math.sin(a) * r, p.x + Math.cos(a) * (r + 30 + s * 60), p.y + Math.sin(a) * (r + 30 + s * 60), i % 2 ? A : '#ffe066', 4); }
      drawItemIcon(c, images, e.item, e.look, p.x, top - 50 - s * 20, 40 + Math.sin(clamp(s * 2, 0, 1) * Math.PI) * 30, 0);
    } else if (kind === 'stun' && q) {
      const ty = q.y - (e.Y.figure ? figH(e.Y) * .5 : e.Y.r) - 10;
      c.globalAlpha = clamp(fade * 2, 0, 1);
      for (let i = 0; i < 4; i++) { const a = v * 7 + i * 1.571; star(c, q.x + Math.cos(a) * e.Y.r * .95, ty + Math.sin(a) * 8, 9, i % 2 ? '#ffffff' : '#ffe066', v * 5); }
      c.globalAlpha = .5 * fade; ring(c, q.x, ty, e.Y.r * .95, bright, 2);
    } else if (kind === 'sunder' && q) {
      c.globalAlpha = fade;
      for (let i = 0; i < 3; i++) zigzag(c, q.x + (i - 1) * 14, q.y - e.Y.r * 1.1, q.x + (i - 1) * 22, q.y + e.Y.r * .9, i === 1 ? '#ffffff' : bright, 3, e.i * 13 + i, 16);
      for (let i = 0; i < 3; i++) { const x = q.x + (i - 1) * 20, y = q.y - e.Y.r - 20 + s * 30; line(c, x, y, x, y + 14, bright, 3); line(c, x - 5, y + 9, x, y + 14, bright, 3); line(c, x + 5, y + 9, x, y + 14, bright, 3); }
    } else if (kind === 'trophy') {
      c.globalAlpha = fade; drawItemIcon(c, images, e.item, e.look, p.x, top - 46 - s * 16, 44 + Math.sin(clamp(s * 2.5, 0, 1) * Math.PI) * 20, 0);
      for (let i = 0; i < 3; i++) { const y = top - 12 - ((s * 1.6 + i * .3) % 1) * 50; line(c, p.x - 12, y + 8, p.x, y, bright, 4); line(c, p.x + 12, y + 8, p.x, y, bright, 4); }
    } else if (kind === 'vigor' || kind === 'sap') {
      const up = kind === 'vigor', col = up ? '#7dff9a' : '#b06be0';
      c.globalAlpha = fade; ring(c, p.x, p.y, r + (up ? s : 1 - s) * 60, col, 5 * fade + 1);
      for (let i = 0; i < 5; i++) { const x = p.x + (i - 2) * r * .55, y = p.y + (up ? 1 : -1) * (r - ((s * 1.5 + i * .2) % 1) * r * 2.4), d = up ? -1 : 1; line(c, x, y, x, y + d * 16, col, 3); line(c, x - 5, y + d * 10, x, y + d * 16, col, 3); line(c, x + 5, y + d * 10, x, y + d * 16, col, 3); }
      c.globalAlpha = .4 * fade; dot(c, p.x, p.y, r * 1.4, col);
    } else if (kind === 'weaken') {
      c.globalAlpha = fade; for (let i = 0; i < 5; i++) dot(c, p.x + (hash(e.i * 3 + i) - .5) * r * 2, top - 10 + ((s * 1.4 + hash(e.i + i)) % 1) * r * 2.2, 4, i % 2 ? '#b06be0' : '#d9b8ff');
    } else if (kind === 'ward' || kind === 'armor') {
      // a shield in the item's colour, turned toward the blow
      const a = q ? Math.atan2(q.y - p.y, q.x - p.x) : (e.X.side ? Math.PI : 0), R = r * 1.7 + Math.sin(clamp(v / .25, 0, 1) * Math.PI) * 6;
      c.globalAlpha = .28 * fade; if (kind === 'ward') dot(c, p.x, p.y, R, bright);
      c.globalAlpha = fade; c.lineCap = 'round';
      c.strokeStyle = kind === 'ward' ? bright : B; c.lineWidth = kind === 'ward' ? 5 : 9; c.beginPath(); c.arc(p.x, p.y, R, kind === 'ward' ? 0 : a - .9, kind === 'ward' ? 7 : a + .9); c.stroke();
      c.strokeStyle = kind === 'ward' ? G : A; c.lineWidth = kind === 'ward' ? 2 : 5; c.beginPath(); c.arc(p.x, p.y, R + (kind === 'ward' ? 5 : 0), a - .9, a + .9); c.stroke();
      // sparks fly off where the blow lands
      for (let i = 0; i < 6; i++) { const b = a + (hash(e.i * 7 + i) - .5) * 1.4, d = R + clamp((v - .3) / .6, 0, 1) * (30 + hash(e.i + i) * 40); if (v > .3) dot(c, p.x + Math.cos(b) * d, p.y + Math.sin(b) * d, 3 * fade + 1, i % 2 ? '#ffffff' : G); }
    } else if (kind === 'evade') {
      // after-images slip sideways as the blow passes through
      for (let i = 1; i <= 3; i++) { const o = i * 16 * Math.sin(clamp(v / .7, 0, 1) * Math.PI) * (e.i % 2 ? 1 : -1); c.globalAlpha = .45 * fade / i; c.fillStyle = bright; c.beginPath(); c.ellipse(p.x + o, p.y - i * 3, r * .9, r * 1.5, 0, 0, 7); c.fill(); }
      c.globalAlpha = fade; c.strokeStyle = bright; c.lineWidth = 3; c.beginPath(); c.ellipse(p.x, p.y, r * (1.2 + s * .6), r * (1.9 + s * .6), 0, v * 5, v * 5 + 4.5); c.stroke();
    } else if (kind === 'save') {
      // time runs backwards: a clock face whose hand sweeps the wrong way
      const R = r * 2, a = -Math.PI / 2 - easeOut(clamp(v / .9, 0, 1)) * Math.PI * 2;
      c.globalAlpha = .3 * fade; dot(c, p.x, p.y, R, bright);
      c.globalAlpha = fade; ring(c, p.x, p.y, R, bright, 4);
      for (let i = 0; i < 12; i++) { const b = i * .5236; line(c, p.x + Math.cos(b) * R * .86, p.y + Math.sin(b) * R * .86, p.x + Math.cos(b) * R * .96, p.y + Math.sin(b) * R * .96, G, 2); }
      line(c, p.x, p.y, p.x + Math.cos(a) * R * .8, p.y + Math.sin(a) * R * .8, '#ffffff', 4); line(c, p.x, p.y, p.x + Math.cos(a * 12) * R * .5, p.y + Math.sin(a * 12) * R * .5, G, 3);
      drawItemIcon(c, images, e.item, e.look, p.x, top - 44, 46, 0);
    } else if (kind === 'drain') {
      c.globalAlpha = fade; for (let i = 0; i < 6; i++) { const k = (s * 1.3 + hash(e.i * 3 + i)) % 1; dot(c, p.x + (hash(e.i + i) - .5) * r * 1.8 + Math.sin(k * 9 + i) * 5, p.y + r * .4 - k * r * 2.6, 4 * (1 - k) + 1, i % 2 ? '#3a0f14' : bright); }
    } else if (kind === 'regen') {
      c.globalAlpha = fade; for (let i = 0; i < 4; i++) { const k = (s * 1.2 + i * .25) % 1, x = p.x + (i - 1.5) * r * .6, y = p.y + r * .3 - k * r * 2.2; line(c, x - 5, y, x + 5, y, bright, 3); line(c, x, y - 5, x, y + 5, bright, 3); }
    } else if (kind === 'lifesteal' && q) {
      for (let i = 0; i < 7; i++) { const k = clamp((v - i * .06) / .6, 0, 1); if (k <= 0 || k >= 1) continue; const bend = Math.sin(k * Math.PI) * 30 * (i % 2 ? 1 : -1); c.globalAlpha = .9; dot(c, lerp(q.x, p.x, k), lerp(q.y, p.y, k) + bend, 5, i % 2 ? G : bright); }
      if (v > .6) { c.globalAlpha = fade; ring(c, p.x, p.y, r + (1 - fade) * 14, bright, 3); }
    }
    c.globalAlpha = 1;
    // the first time an item does something, say what it did
    const label = e.first && kind !== 'equip' ? ITEM_LABEL[e.twist] || ITEM_LABEL[kind] : '';
    if (label && v < 1.2) { const at = (kind === 'stun' || kind === 'sunder' || e.twist === 'bane') && q ? { x: q.x, y: q.y - e.Y.r - 44 } : { x: p.x, y: top - 52 }; c.globalAlpha = 1 - (v / 1.2) ** 2; text(c, label, at.x, at.y - v * 22, 19, kind === 'sap' || kind === 'sunder' || kind === 'stun' ? '#d9b8ff' : '#ffd766', { weight: 900 }); }
    c.restore();
  }

  // Styles that stream straight out of the hand start there, not at the chest.
  const HANDS = new Set(['beam', 'wave', 'construct', 'web', 'lightning']);
  function drawStrike(c, tl, e, t) {
    if (!e.A || !e.T || e.duel && e.duel.fin) return;
    const u = (t - e.t) / e.d, v = t - e.ti, miss = e.type === 'miss';
    if (u < 0 || v > 1.5) return;
    // A figure that has been knocked out is flying away: the blow stays where it landed.
    const a = fighterPos(tl, e.A, t), b = t >= e.T.koT ? fighterBase(tl, e.T, t) : fighterPos(tl, e.T, t), from = t >= e.T.koT && e.T.throwBy && e.T.throwBy.from;
    if (from) { b.x += from.x; b.y += from.y; }
    const ay = a.y - (e.A.flyer && !e.duel ? 12 : 0), by = b.y - (e.T.flyer && !e.duel ? 12 : 0) - (e.duel && t < e.T.koT ? b.z || 0 : 0);
    const big = e.sig || !!e.finisher, power = clamp((e.incoming || 40) / 160, .6, 2);
    const off = miss ? { x: (hash(e.i * 5) - .5) * 90, y: (hash(e.i * 5 + 1) - .5) * 90 - 40 } : { x: 0, y: 0 };
    const tx = b.x + off.x, ty = by + off.y;
    // Cast attacks leave from where the attacker stands; lunging ones are drawn at the target.
    const home = e.lunge || e.duel ? a : fighterBase(tl, e.A, t);
    // They leave the eyes, the mouth, the hands or the sky, wherever this one comes from.
    const up = e.lunge || !MOVES || !e.A.figure ? 0 : (MOVES.CASTS[e.pose] || MOVES.CASTS.both)[2] * figH(e.A), out = HANDS.has(e.style) ? Math.cos(Math.atan2(ty - a.y, tx - a.x)) * figH(e.A) * .24 : 0;
    if (u <= 1) FX.draw(c, { style: e.style, color: e.color, move: e.move, u, k: clamp((u - REL) / (.55 - REL), 0, 1), t, footA: feet(e.A) + up, footT: feet(e.T), air: tl.air, ax: e.lunge ? a.x : home.x + out, ay: (e.lunge ? ay : home.y - (e.A.flyer && !e.duel ? 12 : 0)) - up, sky: e.sky, rain: e.rain, shape: e.shape, pose: e.pose, hx: e.A.home.x, hy: e.A.home.y,
      bx: tx, by: ty, px: a.x, py: ay, power, seed: e.i * 131 + 7, rA: e.A.r, rT: e.T.r, big });
    if (v >= 0 && !miss) {
      const R = (e.impact === 'star' || e.style === 'rebound' ? 140 : big ? 90 : 46) * power * (e.ko ? 1.5 : 1) * (e.duel || e.shot ? .5 : 1); // close in, half the size fills the picture
      FX.drawImpact(c, { impact: e.impact, style: e.style, color: e.color, s: clamp(v / .45, 0, 1), v, t, bx: b.x, by, R, rT: e.T.r, seed: e.i * 17 + 3, big, ko: e.ko, dir: e.dir || 0, foot: feet(e.T), air: tl.air });
      if (v < 1.2) {
        // Numbers pop, then arc away with the blow and drop.
        const s2 = v / 1.2, pop = 1 + .55 * Math.max(0, 1 - v / .14), size = (18 + Math.min(24, (e.absorbed || 0) / 12)) * pop, drift = (Math.cos(e.dir || 0) < 0 ? -1 : 1) * 44 * s2;
        c.save(); c.globalAlpha = 1 - s2 * s2;
        text(c, e.ko ? 'KO!' : '-' + (e.absorbed != null ? e.absorbed : e.amount), b.x + (hash(e.i) - .5) * 30 + drift, by - e.T.r - 26 - 118 * s2 + 92 * s2 * s2, e.ko ? 44 * pop : size, e.ko ? '#ff4a3d' : big ? '#ffe066' : '#fff', { weight: 900 });
        c.restore();
      }
    } else if (v >= 0 && v < .8) {
      c.save(); c.globalAlpha = 1 - v / .8; text(c, 'miss', tx, ty - 10 - v * 20, 17, '#d7d7d7', { italic: true, weight: 600 }); c.restore();
    }
    if (e.friendlyFire && e.controller && t < e.t + e.d + .7) {
      // Not their own idea: say whose, and show the hold over them.
      const close = e.duel && t < e.duel.end, hx = a.x, hy = (close ? a.y : ay) - figH(e.A) * .42;
      c.save(); c.strokeStyle = '#ff8fd8'; c.lineWidth = close ? 1.6 : 2.6; c.globalAlpha = .9;
      for (let j = 0; j < 3; j++) { const a0 = t * 5 + j * 2.1; c.beginPath(); c.ellipse(hx, hy, figH(e.A) * (.17 + j * .03), figH(e.A) * (.05 + j * .012), 0, a0, a0 + 3.4); c.stroke(); }
      c.restore();
      pill(c, 'Controlled by ' + e.controller, a.x, close ? a.y + figH(e.A) * .74 : ay + figH(e.A) * .78, close ? 8 : 13, 'rgba(60,14,50,.88)', '#ffc2ea');
    }
    if (e.shot && e.A.role === 'troops' && t < e.shot.end) pill(c, 'Attacked by ' + e.A.name, b.x, b.y + figH(e.T) * .78, 9, 'rgba(10,10,20,.82)', '#ffe08a');
    if (e.sig && u >= 0 && t < e.t + e.d + .7 && e.type === 'hit') pill(c, e.move, a.x, e.duel && t < e.duel.end ? a.y - figH(e.A) * .92 : ay - e.A.r - 40, e.duel && t < e.duel.end ? 11 : 17, 'rgba(10,10,20,.82)', e.color);
  }

  // What flies off an exchange: speed lines behind each blow, sparks where it is stopped, dust underfoot.
  function drawDuel(c, tl, D, t) {
    if (D.fin || t < D.t0 || t > D.end + .4) return;
    const k = (figH(D.att) + figH(D.def)) / 200, ground = !tl.air;
    c.save(); c.lineCap = 'round';
    for (const q of D.contacts) {
      const v = t - q.t, by = q.by === 'A' ? D.att : D.def, foe = q.by === 'A' ? D.def : D.att, dir = q.by === 'A' ? D.dir : -D.dir;
      if (v < -.09 || v > .34) continue;
      const a = duelSpot(tl, D, by, q.t), b = duelSpot(tl, D, foe, q.t), high = { high: -.2, mid: .12, low: .4 }[q.at] * figH(foe);
      const x = b.x - dir * figH(foe) * (q.at === 'low' ? .1 : .24), y = b.y - (q.dodge ? figH(foe) * .12 : 0) + high;
      const s = clamp((v + .09) / .24, 0, 1);
      if (s < 1 && q.cast) { // a quick blast from an open hand
        c.strokeStyle = FX.styleOf({ type: 'hit', seed: 1, by }).color; const x0 = a.x + dir * figH(by) * .3; for (const [w, al] of [[9, .35], [4, 1]]) { c.globalAlpha = al * Math.sin(s * Math.PI); c.lineWidth = w * k; c.beginPath(); c.moveTo(x0, a.y - figH(by) * .06); c.lineTo(lerp(x0, x, Math.min(1, s * 1.6)), y); c.stroke(); }
      } else if (s < 1) { // the path of the blow
        c.strokeStyle = '#fff'; for (let j = 0; j < 5; j++) { const oy = (j - 2) * 6 * k, len = (26 + hash(D.e.i + j * 7) * 40) * k; c.globalAlpha = .6 * Math.sin(s * Math.PI); c.lineWidth = 2.2 * k; c.beginPath(); c.moveTo(x - dir * (14 * k + len), y + oy); c.lineTo(x - dir * (14 * k + len * (1 - s) * .1), y + oy); c.stroke(); }
      }
      if (v < 0 || q.dodge) continue;
      burst(c, x, y, (q.blade ? 40 : 32) * k, v / .3, D.e.i * 13 + Math.round(q.t * 100), q.blade ? '#ffd27a' : q.cast ? FX.styleOf({ type: 'hit', seed: 1, by }).color : '#fff');
    }
    if (ground) for (const q of D.dust) {
      const v = (t - q.t) / .7; if (v < 0 || v > 1) continue;
      const f = q.who === 'A' ? D.att : D.def, base = duelSpot(tl, D, f, q.t), s = figH(f) / 100;
      c.fillStyle = '#e2d8c6';
      for (let j = 0; j < 9; j++) { const h = hash(D.e.i * 7 + j * 3 + Math.round(q.t * 10)), a = (j / 8 - .5) * 2; c.globalAlpha = .55 * (1 - v) * (1 - v); c.beginPath(); c.arc(base.x + a * (16 + 44 * easeOut(v)) * s, base.y + figH(f) * .45 - (4 + h * 20 * easeOut(v)) * s, (4 + h * 7) * (.6 + easeOut(v)) * s, 0, 7); c.fill(); }
    }
    // The deciding blow: a ring and long streaks out of the point of contact.
    const v = t - D.ti;
    if (v >= 0 && v < .5) {
      const b = D.solo ? fighterBase(tl, D.def, D.ti) : duelSpot(tl, D, D.def, D.ti), x = b.x - D.dir * figH(D.def) * .2, y = b.y + { high: -.2, mid: .1, low: .3 }[D.at] * figH(D.def), big = D.e.ko ? 1.5 : 1, q = v / .5;
      c.globalAlpha = (1 - q) * .8; c.strokeStyle = '#fff'; c.lineWidth = 9 * (1 - q) * k; c.beginPath(); c.arc(x, y, (20 + 95 * easeOut(q)) * k * big, 0, 7); c.stroke();
      burst(c, x - D.dir * -14 * k, y, 54 * k * big, v / .36, D.e.i * 29 + 3, '#ffb14a');
    }
    c.restore();
  }
  // A signature finisher: both figures and everything round them, on a stage of its own that is mirrored for the other team.
  function drawFinisher(c, cache, tl, D, t) {
    const F = D.fin, a = duelSpot(tl, D, D.att, t), b = duelSpot(tl, D, D.def, t), fade = clamp((t - F.s1 + .14) / .14, 0, 1), who = f => ({ spec: f.figure, h: figH(f) * sizeAt(f, t) / F.k / 100 });
    if (fade > 0) drawFighter(c, tl, D.def, t, cache.images, fade);
    c.save(); c.translate((a.x + b.x) / 2, a.y + figH(D.att) * .46); c.scale(D.dir * F.k, F.k);
    ACT.play({ c, s: t - F.s0, A: who(D.att), B: who(D.def), seed: D.e.i * 7 + 1, color: D.e.color, foe: D.def.name, me: D.att.name, flip: D.dir < 0, air: tl.air, fade }, F);
    c.restore();
  }
  // Its title as it begins, and the call when it is over.
  function drawFinisherTitle(c, tl, t) {
    for (const D of tl.duels) {
      if (!D.fin || t < D.t0 + FIN_IN || t > D.end) continue;
      const v = t - D.t0 - FIN_IN, k = t - D.ti, y = HUD + 64;
      if (v < 1.5 && k < 0) { const z = 1 + .7 * (1 - easeOut(clamp(v / .16, 0, 1))); c.globalAlpha = clamp(v / .1, 0, 1) * (1 - clamp((v - 1.2) / .3, 0, 1)); text(c, D.fin.title, VW / 2, y, 58 * z, '#ffe066', { weight: 900 }); }
      if (k >= 0 && k < 1.3 && D.fin.act !== 'orbit') { const z = 1 + .8 * (1 - easeOut(clamp(k / .14, 0, 1))); c.globalAlpha = 1 - clamp((k - 1) / .3, 0, 1); text(c, 'KO!', VW / 2, y, 74 * z, '#ff4a3d', { weight: 900 }); }
      c.globalAlpha = 1;
    }
  }
  // A comic-book flash: uneven white spikes with a coloured edge, then loose streaks flying off.
  function burst(c, x, y, R, q, seed, col) {
    if (q < 0 || q > 1) return;
    if (q < .55) {
      const g = q / .55, n = 11;
      for (const [grow, fill, al] of [[1.18, col, .85], [1, '#fff', 1]]) {
        c.globalAlpha = al * (1 - g * g); c.fillStyle = fill; c.beginPath();
        for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n + hash(seed) * 3, r = R * grow * (i % 2 ? .3 : .6 + hash(seed + i * 5) * .6) * (.55 + .45 * easeOut(g)); c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
        c.closePath(); c.fill();
      }
    }
    c.strokeStyle = col; c.lineWidth = Math.max(1, R * .05);
    for (let j = 0; j < 9; j++) { const a = hash(seed + j * 3) * 6.283, r0 = R * (.5 + 1.1 * easeOut(q)), len = R * .35 * (1 - q); c.globalAlpha = 1 - q; c.beginPath(); c.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); c.lineTo(x + Math.cos(a) * (r0 + len), y + Math.sin(a) * (r0 + len)); c.stroke(); }
  }
  // Streaks rushing in from the edges of the picture as the deciding blow lands.
  function drawRush(c, tl, t, cam) {
    const D = tl.duels.find(d => t >= d.ti - .04 && t < d.ti + .3); if (!D || D.fin && !D.fin.blow) return;
    const q = clamp((t - D.ti) / .3, 0, 1); c.save(); c.translate(VW / 2, (VH + HUD) / 2); c.fillStyle = '#fff'; c.globalAlpha = .5 * (1 - q) * cam.k;
    for (let j = 0; j < 34; j++) { const a = (j + hash(D.e.i + j) * .8) / 34 * 6.283, r = 430 + hash(D.e.i * 3 + j) * 190 + q * 120, w = .008 + hash(j * 7) * .014; c.beginPath(); c.moveTo(Math.cos(a) * r, Math.sin(a) * r); c.lineTo(Math.cos(a - w) * 1100, Math.sin(a - w) * 1100); c.lineTo(Math.cos(a + w) * 1100, Math.sin(a + w) * 1100); c.fill(); }
    c.restore();
  }
  function drawEventFx(c, tl, e, t, images) {
    if (e.type === 'item') return drawItemFx(c, tl, e, t, images);
    if (e.type === 'trickle') {
      const v = (t - e.t) / 1.1; if (v < 0 || v > 1) return;
      c.save(); c.globalAlpha = 1 - v;
      for (const h of e.mends) if (t < h.X.koT) { const p = fighterPos(tl, h.X, t); text(c, '+' + h.amount, p.x + h.X.r * .8, p.y - h.X.r - 10 - v * 22, 15, '#58f08a', { weight: 800 }); }
      c.restore(); return;
    }
    const v = t - e.t; if (!e.X || v < 0 || v > 1.6 || ENTRY.has(e.type)) return;
    const p = fighterPos(tl, e.X, t), s = v / 1.6, r = e.X.r;
    const look = { heal: ['#58f08a', '+' + e.amount], shield: ['#6fc3ff', 'SHIELD'], held: ['#c58bff', 'HELD'], rage: ['#5dff3c', ['', 'ANGRY!', 'FURIOUS!', 'BLIND RAGE!'][e.stage]], extract: ['#ffd766', 'PULLED OUT'], break: ['#ff9a3c', 'COUNTER'], wear: ['#aaa', ''], range: ['#aaa', ''] }[e.type];
    if (!look || !look[1]) return;
    c.save(); c.globalAlpha = 1 - s; c.strokeStyle = look[0]; c.lineWidth = 4;
    c.beginPath(); c.arc(p.x, p.y, r + 6 + (e.type === 'held' ? Math.sin(v * 20) * 3 : s * 16), 0, 7); c.stroke();
    // The rage call-out starts above the health bar it is about.
    text(c, look[1], p.x, (e.type === 'rage' ? p.y - figH(e.X) * sizeAt(e.X, t) * .52 - 34 : p.y - r - 28) - s * 24, 20, look[0], { weight: 900 });
    c.restore();
  }

  // Soldiers in their army's colours and kit, batched by part so hundreds stay cheap to draw.
  const GENERIC_LOOK = ['#7d8696', '#d9dde5', 'blade', 1];
  // One small humanoid: head, torso, swinging legs, and the kit in its hands. Walks when it moves, swings
  // when it fights, braces or aims when its army's style is defensive.
  // What a soldier wears to fight under water or in the sky (army-beta/battle.js, KITS). Drawn in the
  // soldier's own frame: feet at 0, head near -15. `hx` is the head's x, `hy` its y.
  function drawKit(c, kit, f, hx, hy, t, d, rider) {
    const water = kit.medium === 'water';
    if (water) {
      if (!rider && kit.id === 'scuba') {
        c.fillStyle = '#f2c81e'; c.strokeStyle = '#14161d'; c.lineWidth = 1; c.beginPath(); c.roundRect(-f * 5.6 - 2, hy + 3, 4, 9, 1.8); c.fill(); c.stroke();
        c.fillStyle = '#7fd8ff'; c.beginPath(); c.roundRect(hx + f * .4 - 2.4, hy - 2, 4.8, 3, 1.2); c.fill(); c.stroke();
        c.strokeStyle = '#1d2a3a'; c.lineWidth = .8; c.beginPath(); c.moveTo(hx - f * 2.4, hy); c.quadraticCurveTo(-f * 5, hy + 1, -f * 5.6, hy + 3); c.stroke();
        c.fillStyle = '#1d2a3a'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 1.2, -.5); c.lineTo(s * 1.2 + f * 4, 1.2); c.lineTo(s * 1.2, 1.6); c.fill(); }
      } else if (!rider && kit.id === 'sealed') {
        c.strokeStyle = 'rgba(200,240,255,.9)'; c.fillStyle = 'rgba(160,220,255,.25)'; c.lineWidth = .9; c.beginPath(); c.arc(hx, hy, 4.4, 0, 7); c.fill(); c.stroke();
      }
      // bubbles rising from the head
      c.fillStyle = 'rgba(220,245,255,.85)';
      for (let j = 0; j < 2; j++) { const u = ((t * .7 + d.ph + j * .5) % 1 + 1) % 1; c.globalAlpha = 1 - u; c.beginPath(); c.arc(hx + Math.sin(u * 9 + j) * 1.5, hy - 4 - u * 14, .8 + u * .9, 0, 7); c.fill(); }
      c.globalAlpha = 1;
      return;
    }
    if (rider) {
      // A mount that flies: broad wings over its back.
      if (kit.id === 'native') { const flap = Math.sin(t * 6 + d.ph) * 3; c.fillStyle = 'rgba(70,140,190,.9)'; c.strokeStyle = '#14161d'; c.lineWidth = .9; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(-3, -6); c.lineTo(-1 + s * 2, -6 - 9 - flap); c.lineTo(5, -5); c.closePath(); c.fill(); c.stroke(); } }
      return;
    }
    if (kit.id === 'jetpack') {
      c.fillStyle = '#7d8696'; c.strokeStyle = '#14161d'; c.lineWidth = 1; c.beginPath(); c.roundRect(-f * 5.4 - 1.8, hy + 4, 3.6, 7, 1.2); c.fill(); c.stroke();
      const fl = 3 + Math.sin(t * 30 + d.ph * 5) * 1.5; c.fillStyle = '#ffb347'; c.beginPath(); c.moveTo(-f * 5.4 - 1.4, hy + 11); c.lineTo(-f * 5.4, hy + 11 + fl); c.lineTo(-f * 5.4 + 1.4, hy + 11); c.fill();
    } else if (kit.id === 'glider') {
      const flap = Math.sin(t * 2 + d.ph) * .8;
      c.fillStyle = 'rgba(240,236,220,.9)'; c.strokeStyle = '#14161d'; c.lineWidth = .9;
      c.beginPath(); c.moveTo(-f * 1, hy + 4); c.lineTo(-f * 12, hy + 1 + flap); c.lineTo(-f * 9, hy + 8); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(f * 1, hy + 4); c.lineTo(f * 8, hy - 1 - flap); c.lineTo(f * 6, hy + 7); c.closePath(); c.fill(); c.stroke();
    } else if (kit.id === 'native') {
      c.fillStyle = 'rgba(140,230,255,.55)'; c.beginPath(); c.ellipse(0, 1.5, 4.5, 1.6, 0, 0, 7); c.fill();
    }
  }
  function drawSoldier(c, p, look, team, t, kit) {
    const [fill, trim, gear, size] = look, k = size, f = p.face || 1, d = p.d;
    const mv = p.mv > 8 || p.act === 'run', rate = p.act === 'run' ? 15 : 9, ph = t * rate + d.ph, sw = Math.sin(ph), fight = p.act === 'fight';
    const x = p.x, y = p.y;
    c.save(); c.translate(x, y); c.scale(k * 1.4, k * 1.4); c.lineJoin = 'round'; c.lineCap = 'round';
    // shadow and a team ring at the feet
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 1, 6.5, 2.6, 0, 0, 7); c.fill();
    c.strokeStyle = team.main; c.lineWidth = 1.4; c.beginPath(); c.ellipse(0, 1, 6.2, 2.4, 0, 0, 7); c.stroke();
    // Flyers hang above their shadow; swimmers drift.
    if (kit) c.translate(0, kit.medium === 'air' ? -9 - Math.sin(t * 2 + d.ph) * 2.5 : -3 - Math.sin(t * 1.4 + d.ph) * 2);
    if (gear === 'rider') {
      const gal = mv ? Math.sin(ph * 1.2) * 2.4 : 0;
      c.fillStyle = '#6b4a2e'; c.strokeStyle = '#14161d'; c.lineWidth = 1.2;
      for (const lx of [-7, -3, 3, 7]) { c.beginPath(); c.moveTo(lx * f, -3); c.lineTo(lx * f + (lx > 0 ? gal : -gal) * f, 1); c.lineWidth = 2; c.stroke(); }
      c.lineWidth = 1.2; c.beginPath(); c.ellipse(0, -5, 9, 4.2, 0, 0, 7); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(f * 9, -9, 3.2, 2.6, 0, 0, 7); c.fill(); c.stroke();
      c.fillStyle = fill; c.beginPath(); c.roundRect(-2.2, -14, 4.4, 8, 2); c.fill(); c.stroke();
      c.fillStyle = '#d9b99a'; c.beginPath(); c.arc(0, -16, 2.7, 0, 7); c.fill(); c.stroke();
      c.strokeStyle = trim; c.lineWidth = 1.5; c.beginPath(); c.moveTo(f * 1, -11); c.lineTo(f * (fight ? 10 + sw * 3 : 9), -16 - (fight ? 0 : 2)); c.stroke();
      c.fillStyle = team.main; c.fillRect(-2.2, -9.5, 4.4, 1.8);
      if (kit) drawKit(c, kit, f, 0, -16, t, d, true);
      c.restore(); return;
    }
    const step = mv ? sw * 3.4 : sw * .25, bob = mv ? Math.abs(sw) * -1.2 : 0;
    c.strokeStyle = '#14161d'; c.lineWidth = 3.3;
    for (const sgn of [-1, 1]) { c.beginPath(); c.moveTo(sgn * 1.2, -5 + bob); c.lineTo(sgn * 1.2 + step * sgn * f, 0.5); c.stroke(); }
    c.strokeStyle = fill; c.lineWidth = 2;
    for (const sgn of [-1, 1]) { c.beginPath(); c.moveTo(sgn * 1.2, -5 + bob); c.lineTo(sgn * 1.2 + step * sgn * f, 0.5); c.stroke(); }
    // torso with a team armband
    const lean = mv ? f * 1.2 : 0;
    c.fillStyle = fill; c.strokeStyle = '#14161d'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(-3.3 + lean * .3, -12 + bob, 6.6, 8, 2.4); c.fill(); c.stroke();
    c.fillStyle = team.main; c.fillRect(-3.3 + lean * .3, -9 + bob, 6.6, 1.9);
    // head
    if (gear === 'bot') { c.fillStyle = '#c9ced8'; c.beginPath(); c.roundRect(-2.6 + lean, -17 + bob, 5.2, 5, 1); c.fill(); c.stroke(); c.fillStyle = trim; c.fillRect(-1.2 + lean + f * .8, -15.2 + bob, 2.4, 1.2); }
    else { c.fillStyle = gear === 'claw' ? fill : '#d9b99a'; c.beginPath(); c.arc(lean, -14.6 + bob, 3, 0, 7); c.fill(); c.stroke(); c.fillStyle = trim; c.beginPath(); c.arc(lean, -15.4 + bob, 3, Math.PI, 0); c.fill(); }
    // kit
    const hx = f * 4.4 + lean * .3, hy = -8 + bob, swing = fight ? Math.sin(ph * 1.4) : p.act === 'brace' ? 0 : mv ? sw * .25 : 0;
    c.strokeStyle = trim; c.fillStyle = trim; c.lineWidth = 1.6;
    if (gear === 'shield' || p.act === 'brace' && gear !== 'rifle') {
      c.fillStyle = trim; c.strokeStyle = '#14161d'; c.lineWidth = 1; c.beginPath(); c.ellipse(f * (p.act === 'brace' ? 5.4 : 4.6), -8 + bob, 2.2, 4.6, 0, 0, 7); c.fill(); c.stroke();
      if (gear !== 'shield') { c.strokeStyle = fill; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-f * 2, -9 + bob); c.lineTo(f * 9, -11 + bob); c.stroke(); }
      else { c.strokeStyle = trim; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-f * 3, -8 + bob); c.lineTo(f * (fight ? 8 + swing * 3 : 7), -11 + bob - (fight ? swing * 2 : 0)); c.stroke(); }
    } else if (gear === 'spear') {
      c.beginPath(); c.moveTo(-f * 2.5, -4 + bob); c.lineTo(f * (fight ? 10 + swing * 4 : 8), -12 + bob - (fight ? swing * 1.5 : 0)); c.stroke();
    } else if (gear === 'rifle') {
      c.lineWidth = 2; c.beginPath(); c.moveTo(f * 1, hy); c.lineTo(f * 8, hy - (p.act === 'aim' || fight ? 1 : -1)); c.stroke();
      if ((p.act === 'aim' || fight) && Math.sin(t * 9 + d.ph * 3) > .8) { c.fillStyle = '#ffe9a0'; c.beginPath(); c.arc(f * 10, hy - 1, 1.8, 0, 7); c.fill(); }
    } else if (gear === 'blade') {
      const a = fight ? -1.1 + swing * 1.1 : -.7; c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + f * Math.cos(a) * 6, hy + Math.sin(a) * 6); c.stroke();
    } else if (gear === 'claw') {
      const o = fight ? swing * 1.6 : 0; c.lineWidth = 1.3; c.beginPath(); c.moveTo(hx, hy - 1); c.lineTo(hx + f * 4, hy - 3 + o); c.moveTo(hx, hy + 1); c.lineTo(hx + f * 4, hy + 2 - o); c.stroke();
    } else if (gear === 'bot') {
      c.lineWidth = 2; c.beginPath(); c.moveTo(f * 1, hy); c.lineTo(f * 7, hy - (fight ? swing * 2 : 0)); c.stroke();
    }
    if (kit) drawKit(c, kit, f, lean, -14.6 + bob, t, d, false);
    if (fight && Math.sin(ph * 1.4 + 1) > .93) { c.strokeStyle = '#fff3c4'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(f * 10, hy - 4); c.lineTo(f * 14, hy - 7); c.moveTo(f * 10, hy - 1); c.lineTo(f * 15, hy - 1); c.stroke(); }
    c.restore();
  }
  function drawSoldiers(c, pts, look, team, dir) {
    const [fill, trim, gear, size] = look, r = 5.5 * size;
    c.lineCap = 'round';
    // body, ringed in the team colour so the two sides never blur together
    c.fillStyle = fill; c.strokeStyle = team.main; c.lineWidth = 1.8; c.beginPath();
    for (const p of pts) {
      if (gear === 'bot') c.rect(p.x - r * .85, p.y - r * .85, r * 1.7, r * 1.7);
      else if (gear === 'rider') { c.moveTo(p.x + r * 1.7, p.y); c.ellipse(p.x, p.y, r * 1.7, r * .9, 0, 0, 7); }
      else { c.moveTo(p.x + r, p.y); c.arc(p.x, p.y, r, 0, 7); }
    }
    c.fill(); c.stroke();
    // kit, held toward the enemy
    c.strokeStyle = trim; c.fillStyle = trim; c.beginPath();
    if (gear === 'shield') { c.lineWidth = 3; for (const p of pts) { c.moveTo(p.x + dir * r * 1.15, p.y - r * .9); c.quadraticCurveTo(p.x + dir * r * 1.75, p.y, p.x + dir * r * 1.15, p.y + r * .9); } c.stroke(); }
    else if (gear === 'spear') { c.lineWidth = 1.6; for (const p of pts) { c.moveTo(p.x - dir * r * .4, p.y + r * .7); c.lineTo(p.x + dir * r * 2.5, p.y + r * .2); } c.stroke(); }
    else if (gear === 'rifle') { c.lineWidth = 2.2; for (const p of pts) { c.moveTo(p.x + dir * r * .3, p.y + r * .5); c.lineTo(p.x + dir * r * 1.7, p.y + r * .5); } c.stroke(); }
    else if (gear === 'blade') { c.lineWidth = 1.8; for (const p of pts) { c.moveTo(p.x + dir * r * .6, p.y + r * .8); c.lineTo(p.x + dir * r * 1.7, p.y - r * .7); } c.stroke(); }
    else if (gear === 'claw') { c.lineWidth = 1.5; for (const p of pts) { c.moveTo(p.x + dir * r * .7, p.y - r * .7); c.lineTo(p.x + dir * r * 1.6, p.y - r * .2); c.moveTo(p.x + dir * r * .7, p.y + r * .7); c.lineTo(p.x + dir * r * 1.6, p.y + r * .2); } c.stroke(); }
    else if (gear === 'bot') { for (const p of pts) c.rect(p.x + dir * r * .15 - 1.3, p.y - 1.3, 2.6, 2.6); c.fill(); }
    else if (gear === 'rider') { for (const p of pts) { c.moveTo(p.x + r * .7, p.y); c.arc(p.x, p.y, r * .7, 0, 7); } c.fill(); }
    // a helmet glint
    if (gear !== 'bot' && gear !== 'rider') { c.fillStyle = trim; c.beginPath(); for (const p of pts) { c.moveTo(p.x - dir * r * .1 + r * .42, p.y - r * .1); c.arc(p.x - dir * r * .1, p.y - r * .1, r * .42, 0, 7); } c.fill(); }
  }
  // Support pieces (walkers, tanks, flyers, beasts, the shield): support-art.js draws and moves them. Here
  // they get their places and the strikes the engine reported; nothing is added that it did not report.
  const supportShift = (tl, side) => t => introShift(side, t) * 1.1 + tl.push(t) * .3;
  function supportSpots(tl, side) {
    const army = tl.armies[side], sp = army.support; if (!sp) return [];
    const dir = army.dir, heavy = !!sp.heavy, kind = sp.kind, name = sp.name;
    // Behind the heroes: above the Commander, and below the Reinforcement.
    const at = (x, y) => ({ x: side ? VW - x : x, y: HUD + y * (VH - HUD), kind, heavy, name, dir });
    if (kind === 'walker') return heavy ? [at(122, .345)] : [at(105, .335), at(120, .81)];
    if (kind === 'tank') return [at(118, .335), at(132, .81)];
    if (kind === 'air') return heavy ? [at(130, .36), at(215, .86), at(70, .66)] : [at(130, .36), at(215, .86)];
    if (kind === 'beast') return heavy ? [at(130, .335), at(150, .82)] : [at(130, .3), at(215, .87), at(72, .72)];
    if (kind === 'burst') return [.14, .33, .5, .68, .87].map((y, i) => at(i === 2 ? 215 : 265, y));
    return [at(120, .82)];
  }
  function stageSupport(tl) {
    tl.supports = [[], []]; tl.strikes = [];
    if (!tl.armies || !SUP) return;
    for (const side of [0, 1]) {
      const army = tl.armies[side], spots = supportSpots(tl, side); if (!spots.length) continue;
      const field = { t0: INTRO, tEnd: tl.tEnd, line: VW / 2 + army.dir * VW * .1 }, shift = supportShift(tl, side), foe = tl.armies[1 - side];
      const strikes = tl.tactics.filter(f => f.side === side && f.kinds.includes('walker')).map(f => {
        // The blow lands among soldiers the engine counted out in this very exchange; they are the ones thrown.
        const fell = foe.dots.filter(d => d.dieT === f.t).map(d => ({ d, p: dotBase(tl, d, f.t) })).filter(q => q.p.s.b === f.to);
        const c = fell.length ? fell[Math.floor(hash(f.seed * 5 + 1) * fell.length)].p : { x: f.to.cx + tl.push(f.t), y: f.to.cy }, k = { t: f.t, x: c.x, y: c.y, seed: f.seed, side, f };
        fell.sort((a, b) => Math.hypot(a.p.x - c.x, a.p.y - c.y) - Math.hypot(b.p.x - c.x, b.p.y - c.y)).slice(0, Math.max(1, army.support.kills || 1)).forEach(({ d, p }, j) => {
          const a = hash(d.id * 7 + f.seed) - .5; d.flung = { x: army.dir * (46 + 46 * hash(d.id + 3)) + (p.x - c.x) * .6, y: a * 66, high: 52 + 34 * hash(d.id + 9), spin: (j % 2 ? -1 : 1) * (1 + hash(d.id)) };
        });
        return k;
      }).sort((a, b) => a.t - b.t);
      const units = SUP.plan(spots, strikes, field, shift); units.field = field; units.shift = shift; tl.supports[side] = units;
      for (const k of strikes) {
        k.piece = units[0].piece; k.f.strike = k; tl.strikes.push(k);
        const [cast, style, impact] = SUPPORT_SOUND[k.piece.hit] || SUPPORT_SOUND.gore, pan = x => x / VW * 2 - 1;
        if (k.unit) tl.cues.push({ t: k.t - Math.max(.12, SUP.strikeTime(k.unit)), kind: 'cast', style: cast, impact, power: .35, pan: pan(units[0].x), seed: k.seed * 9 + 4 });
        tl.cues.push({ t: k.t, kind: 'hit', style, impact, power: k.piece.big ? .6 : .4, pan: pan(k.x), seed: k.seed * 9 + 5 });
        const mark = { blast: 'scorch', plasma: 'scorch', strafe: 'scorch', slam: 'crack' }[k.piece.hit];
        if (mark && !(tl.replay.field && /air|water/.test(tl.replay.field.medium))) tl.marks.push({ kind: mark, t: k.t, x: k.x, y: k.y + 4, R: k.piece.big ? 52 : 36, seed: k.seed * 23 + 11, dir: army.dir > 0 ? 0 : Math.PI });
      }
    }
    tl.marks.sort((a, b) => a.t - b.t);
  }
  // [the sound as it is let go, the sound and kind of the landing] by what the piece does (sounds.js).
  const SUPPORT_SOUND = { blast: ['beam', 'fire', 'explosion'], strafe: ['beam', 'gun', 'explosion'], plasma: ['beam', 'lightning', 'zap'], acid: ['toxin', 'toxin', 'splash'], slam: ['stomp', 'quake', 'rocks'], gore: ['stomp', 'fists', 'burst'], rake: ['claw', 'claw', 'burst'] };
  const supportState = (units, u, t) => { const s = SUP.state(u, t, units.field, units.shift); s.dug = clamp((t - INTRO + .5) / .9, 0, 1); return s; };
  // One piece with whatever it is doing. Those on the ground are drawn among the soldiers, back to front.
  function drawSupport(c, tl, t, side, u) { SUP.draw(c, u, supportState(tl.supports[side], u, t), t, TEAM[side]); }
  function drawSupportFire(c, tl, t) {
    for (const side of [0, 1]) {
      const units = tl.supports[side]; if (!units.length) continue;
      if (units[0].piece.art === 'bearer') {
        const hits = tl.tactics.filter(f => f.side !== side && f.kinds.includes('shielded') && Math.abs(f.t - t) < 1).map(f => ({ t: f.t, y: f.to.cy })), dir = tl.armies[side].dir;
        SUP.drawDome(c, VW / 2 - dir * 496 + units.shift(t), tl.midY, 440, 378, t, hits, dir);
      }
      for (const u of units) if (u.piece.move === 'fly') drawSupport(c, tl, t, side, u);
      for (const u of units) SUP.drawShots(c, u, t, q => supportState(units, u, q));
    }
    for (const k of tl.strikes) if (t >= k.t && t < k.t + 1.3) SUP.drawImpact(c, k, t, k.piece, tl.armies[k.side].dir);
  }
  // The call-out rides over the piece that struck, in front of the fighters.
  function drawSupportCalls(c, tl, t) {
    for (const k of tl.strikes) {
      const v = t - k.t; if (!k.unit || v < -.45 || v > .85) continue;
      const s = supportState(tl.supports[k.side], k.unit, Math.min(t, k.t - .01)), p = k.unit.piece, f = k.f;
      c.save(); c.globalAlpha = clamp((v + .45) / .2, 0, 1) * clamp((.85 - v) / .25, 0, 1);
      pill(c, f.walker.replace(/ walker| battle tank/, '') + ({ walker: ' fires', tank: ' fires', air: /s$/.test(f.walker) ? ' strike' : ' strikes', beast: /s$/.test(f.walker) ? ' charge' : ' charges', burst: ' bursts' }[f.supportKind] || ' strikes'), clamp(s.x, 96, VW - 96), clamp(s.y - s.alt - p.h - 14, HUD + 18, VH - 20), 15, TEAM[k.side].dark, TEAM[k.side].light);
      c.restore();
    }
  }
  // The armies' tactics on screen. Each one is an exchange the engine resolved that way.
  function drawTactics(c, tl, t) {
    if (!tl.armies) return;
    for (const f of tl.tactics) {
      if (t < f.t - .45) break;
      if (t > f.t + 1.1) continue;
      const u = clamp((t - f.t + .45) / 1.55, 0, 1), hit = clamp((t - f.t) / 1.1, 0, 1), dir = f.side ? -1 : 1, team = TEAM[f.side], foe = TEAM[1 - f.side];
      const shift = tl.push(t), ax = f.from.edge + shift, ay = f.from.cy, bx = f.to.edge + shift, by = f.to.cy;
      c.save(); c.lineCap = 'round';
      for (const kind of f.kinds) {
        if (kind === 'volley') {
          c.strokeStyle = team.light; c.lineWidth = 2;
          for (let j = 0; j < 9; j++) { const y0 = ay + (j - 4) * 9, y1 = by + (j - 4) * 7, k = clamp(u * 1.8 - j * .03, 0, 1); if (k <= 0 || k >= 1) continue; c.globalAlpha = .9; c.beginPath(); c.moveTo(lerp(ax, bx, k), lerp(y0, y1, k)); c.lineTo(lerp(ax, bx, Math.min(1, k + .16)), lerp(y0, y1, Math.min(1, k + .16))); c.stroke(); }
        } else if (kind === 'flank') {
          // A detachment swings wide around the end of the line and comes in from the side.
          const up = hash(f.seed * 53 + 7) < .5 ? -1 : 1, my = clamp(by + up * tl.laneGap * 1.5, HUD + 30, VH - 30), tx = f.to.cx + shift;
          c.strokeStyle = team.main; c.lineWidth = 3; c.setLineDash([10, 9]); c.globalAlpha = .85 * (1 - hit);
          c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo((ax + tx) / 2, my + up * 40, tx, by + up * 26); c.stroke(); c.setLineDash([]);
          for (let j = 0; j < 5; j++) { const k = clamp(u * 1.5 - j * .07, 0, 1), q = 1 - k, px = q * q * ax + 2 * q * k * ((ax + tx) / 2) + k * k * tx, py = q * q * ay + 2 * q * k * (my + up * 40) + k * k * (by + up * 26); c.globalAlpha = k > 0 && k < 1 ? 1 : 0; c.fillStyle = team.main; c.beginPath(); c.arc(px, py, 5, 0, 7); c.fill(); }
        } else if (kind === 'charge') {
          c.globalAlpha = .5 * (1 - u); c.fillStyle = '#d9cfb8';
          for (let j = 0; j < 8; j++) { c.beginPath(); c.arc(ax - dir * (20 + j * 13 + u * 30), ay + (hash(f.seed * 7 + j) - .5) * tl.laneGap * .8, 6 + u * 12, 0, 7); c.fill(); }
        } else if (kind === 'surround') {
          c.strokeStyle = team.main; c.lineWidth = 3; c.globalAlpha = .7 * Math.sin(u * Math.PI);
          for (const k of [-1, 1]) { c.beginPath(); c.moveTo(ax, ay + k * 18); c.quadraticCurveTo(bx + dir * 10, by + k * tl.laneGap * .75, f.to.cx + shift, by + k * tl.laneGap * .5); c.stroke(); }
        } else if (kind === 'warded' || kind === 'guarded') {
          // The line holds: shields flash along the defenders' front.
          c.strokeStyle = '#ffe27a'; c.lineWidth = 5; c.globalAlpha = Math.sin(clamp(hit * 1.4, 0, 1) * Math.PI);
          for (let j = -2; j <= 2; j++) { c.beginPath(); c.arc(bx + dir * 4, by + j * 17, 11, dir > 0 ? Math.PI * .6 : -Math.PI * .4, dir > 0 ? Math.PI * 1.4 : Math.PI * .4); c.stroke(); }
        } else if (kind === 'riposte') {
          c.strokeStyle = foe.light; c.lineWidth = 4; c.globalAlpha = hit > 0 ? 1 - hit : 0;
          for (let j = -1; j <= 1; j++) { const y = ay + j * 20, x = ax + dir * 6; c.beginPath(); c.moveTo(x - 12, y - 12 + hit * 6); c.lineTo(x + 12, y + 12 - hit * 6); c.stroke(); }
        } else if (kind === 'shielded') {
          c.strokeStyle = '#bfe8ff'; c.lineWidth = 6; c.globalAlpha = Math.sin(clamp(hit * 1.4, 0, 1) * Math.PI);
          c.beginPath(); c.arc(bx - dir * 20, by, tl.laneGap * 1.6, dir > 0 ? Math.PI * .65 : -Math.PI * .35, dir > 0 ? Math.PI * 1.35 : Math.PI * .35); c.stroke();
        }
      }
      // The call-out, by the company it belongs to.
      if (f.label && !(f.label === 'walker' && f.strike && f.strike.unit)) {
        const own = ['warded', 'guarded', 'guard', 'surround', 'shielded'].includes(f.label) ? f.to : f.from;
        const lx = clamp(own.cx + shift, 120, VW - 120), ly = clamp(own.cy - tl.laneGap * .48 - hit * 14, HUD + 22, VH - 20);
        c.globalAlpha = hit < .1 ? clamp((t - f.t + .3) / .3, 0, 1) : 1 - clamp((hit - .55) / .45, 0, 1);
        const mineLabel = ['warded', 'guarded', 'guard', 'shielded'].includes(f.label) ? foe : team;
        text(c, f.label === 'walker' ? f.walker.replace(/ walker| battle tank/, '').toUpperCase() + ({ walker: ' FIRE', tank: ' FIRE', air: ' STRIKE', beast: ' CHARGE', burst: ' BURST' }[f.supportKind] || ' FIRE') : TACTIC_LABEL[f.label], lx, ly, 17, f.label === 'riposte' ? foe.light : mineLabel.light, { weight: 900 });
      }
      c.restore();
    }
  }

  function drawArmies(c, tl, t) {
    if (!tl.armies) return;
    const live = [[], []], air = [];
    for (const army of tl.armies) {
      const team = TEAM[army.side];
      for (const d of army.dots) {
        const p = dotPos(tl, d, t);
        p.d = d; p.side = army.side;
        if (t >= d.dieT) {
          const age = t - d.dieT; c.globalAlpha = lerp(.85, .4, clamp(age / 6, 0, 1));
          if (d.flung) {
            // Thrown by a support piece's blow: up, over, and down where he lands.
            const q = clamp(age / .75, 0, 1), F = d.flung; p.x += F.x * q; p.y += F.y * q;
            if (q < 1) { c.globalAlpha = 1; air.push({ d, side: army.side, x: p.x, y: p.y, z: Math.sin(q * Math.PI) * F.high, a: q * Math.PI * 2 * F.spin }); continue; }
          }
          // a fallen soldier lies where he dropped
          c.fillStyle = team.dark; c.strokeStyle = '#14161d'; c.lineWidth = 1; c.beginPath(); c.roundRect(p.x - 7, p.y - 2.5, 11, 5, 2); c.fill(); c.stroke();
          c.fillStyle = '#d9b99a'; c.beginPath(); c.arc(p.x + 7, p.y, 2.8, 0, 7); c.fill(); c.stroke();
          if (age < .35) { c.globalAlpha = 1 - age / .35; c.fillStyle = '#fff'; c.beginPath(); c.arc(p.x, p.y, 5 + age * 14, 0, 7); c.fill(); }
        } else live[army.side].push(p);
      }
    }
    c.globalAlpha = 1;
    const machines = tl.supports.flatMap((units, side) => units.filter(u => u.piece.move !== 'fly').map(u => ({ u, side, y: supportState(units, u, t).y })));
    const all = live[0].concat(live[1], machines).sort((a, b) => a.y - b.y);
    for (const p of all) if (p.u) drawSupport(c, tl, t, p.side, p.u); else drawSoldier(c, p, tl.armies[p.side].look || GENERIC_LOOK, TEAM[p.side], t, tl.armies[p.side].kit);
    for (const p of air) { c.save(); c.translate(p.x, p.y - p.z - 8); c.rotate(p.a); drawSoldier(c, { d: p.d, x: 0, y: 8, face: tl.armies[p.side].dir, act: 'run', mv: 20 }, tl.armies[p.side].look || GENERIC_LOOK, TEAM[p.side], t, null); c.restore(); }
    drawSupportFire(c, tl, t);
    // Ambient skirmish: tracers and sparks along the line while both armies still stand.
    if (t > INTRO && t < tl.tEnd && live[0].length && live[1].length) {
      const range = tl.replay.field ? tl.replay.field.range : .3, tick = Math.floor(t * 14);
      const shots = Math.min(10, Math.ceil(Math.min(live[0].length, live[1].length) / 10));
      for (let j = 0; j < shots; j++) {
        const side = (tick + j) & 1, a = live[side][Math.floor(hash(tick * 31 + j) * live[side].length)], b = live[1 - side][Math.floor(hash(tick * 37 + j + 5) * live[1 - side].length)];
        const f = (t * 14) % 1;
        if (hash(tick * 41 + j) < range) { c.globalAlpha = .7 * (1 - f); c.strokeStyle = TEAM[side].light; c.lineWidth = 1.6; c.beginPath(); c.moveTo(lerp(a.x, b.x, f * .7), lerp(a.y, b.y, f * .7)); c.lineTo(lerp(a.x, b.x, f * .7 + .25), lerp(a.y, b.y, f * .7 + .25)); c.stroke(); }
        else { const x = VW / 2 + tl.push(t) + (hash(tick * 43 + j) - .5) * 60, y = (a.y + b.y) / 2; c.globalAlpha = .8 * (1 - f); c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(x, y, 2 + f * 5, 0, 7); c.fill(); }
      }
      c.globalAlpha = 1;
    }
  }

  function drawHud(c, tl, t) {
    const rep = tl.replay;
    c.fillStyle = '#0d0f16'; c.fillRect(0, 0, VW, HUD);
    c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(0, HUD - 2, VW, 2);
    const round = at(tl.rounds, t)[1];
    text(c, t < INTRO ? 'GET READY' : t >= tl.tEnd ? 'FINAL' : 'ROUND ' + round, VW / 2, 34, 26, '#fff', { weight: 900, stroke: false });
    text(c, rep.field ? rep.field.name : 'Battle Royale arena', VW / 2, 66, 16, '#9aa3b5', { weight: 600, stroke: false });
    rep.sides.forEach((s, side) => {
      const team = TEAM[side], left = side === 0, x = left ? 28 : VW - 28, align = left ? 'left' : 'right';
      text(c, s.name, x, 26, 26, team.main, { align, weight: 900, stroke: false });
      const fs = tl.fighters.filter(f => f.side === side && f.role !== 'troops' && t >= f.enterT);
      const hp = fs.reduce((a, f) => a + hpAt(f, t), 0), max = fs.reduce((a, f) => a + f.maxHp, 0) || 1;
      const w = 420, bx = left ? 28 : VW - 28 - w, frac = clamp(hp / max, 0, 1);
      c.fillStyle = '#232735'; c.fillRect(bx, 46, w, 12);
      c.fillStyle = team.main; c.fillRect(left ? bx : bx + w * (1 - frac), 46, w * frac, 12);
      const standing = fs.filter(f => t < f.koT).length;
      let sub = standing + ' fighter' + (standing === 1 ? '' : 's') + ' standing';
      if (tl.armies) sub = s.army.name + (s.army.style ? ' (' + s.army.style.name + ')' : '') + ' · ' + tl.armies[side].unitsAt(t) + ' / ' + tl.armies[side].total + ' troops · ' + sub;
      text(c, sub, x, 76, 15, '#c9d0de', { align, weight: 600, stroke: false });
    });
  }

  function drawOverlays(c, tl, t) {
    // event ticker
    const lines = [];
    for (let i = tl.events.length - 1; i >= 0 && lines.length < 4; i--) {
      const e = tl.events[i];
      if (e.ti > t || t - e.ti > 9) continue;
      const s = describe(tl, e); if (s) lines.push([s, e]);
    }
    lines.forEach(([s, e], j) => {
      c.globalAlpha = j === 0 ? 1 : .7 - j * .15;
      const side = e.type === 'held' || e.type === 'rebound' ? e.side : e.side;
      text(c, s, 24, VH - 22 - j * 22, 16, e.ko ? '#ffd0cb' : ENTRY.has(e.type) ? '#ffe9a8' : '#eef1f7', { align: 'left', weight: j ? 500 : 700 });
      c.fillStyle = TEAM[side] ? TEAM[side].main : '#fff'; c.fillRect(12, VH - 30 - j * 22, 5, 16);
    });
    c.globalAlpha = 1;
    // entry banners
    for (const e of tl.events) {
      if ((e.type !== 'last-stand' && e.type !== 'reinforce') || !e.X) continue;
      const v = t - e.t; if (v < 0 || v > 3) continue;
      const k = v < .3 ? v / .3 : v > 2.6 ? (3 - v) / .4 : 1, team = TEAM[e.X.side];
      c.globalAlpha = clamp(k, 0, 1) * .92; c.fillStyle = team.dark; c.fillRect(0, HUD + 26, VW, 62);
      c.fillStyle = team.main; c.fillRect(0, HUD + 26, VW, 4); c.fillRect(0, HUD + 84, VW, 4);
      c.globalAlpha = clamp(k, 0, 1); text(c, entryLine(e.X).toUpperCase(), VW / 2 + (1 - clamp(k, 0, 1)) * (e.X.side ? 200 : -200), HUD + 58, 28, '#fff', { weight: 900 });
      c.globalAlpha = 1;
    }
    if (t < INTRO) {
      const k = clamp(1 - (t - (INTRO - .8)) / .8, 0, 1) * clamp(t / .4, 0, 1), rep = tl.replay;
      c.globalAlpha = k;
      text(c, rep.sides[0].name, VW / 2 - 60, tl.midY - 34, 44, TEAM[0].main, { align: 'right', weight: 900 });
      text(c, 'VS', VW / 2, tl.midY - 34, 30, '#fff', { weight: 900 });
      text(c, rep.sides[1].name, VW / 2 + 60, tl.midY - 34, 44, TEAM[1].main, { align: 'left', weight: 900 });
      c.globalAlpha = 1;
    }
    if (t >= tl.tEnd) {
      const k = clamp((t - tl.tEnd) / .8, 0, 1), rep = tl.replay, w = rep.winner;
      c.globalAlpha = k * .62; c.fillStyle = '#05060a'; c.fillRect(0, HUD, VW, VH - HUD);
      c.globalAlpha = k;
      if (w === null || w === undefined) text(c, 'UNRESOLVED BATTLE', VW / 2, tl.midY - 30, 64, '#fff', { weight: 900 });
      else {
        text(c, 'VICTORY', VW / 2, tl.midY - 80, 34, '#ffe066', { weight: 900 });
        text(c, rep.sides[w].name, VW / 2, tl.midY - 18, 76, TEAM[w].main, { weight: 900 });
        let sub = rep.sides[w].kos + ' KO' + (rep.sides[w].kos === 1 ? '' : 's') + ' to ' + rep.sides[1 - w].kos + ' · ' + rep.rounds + ' rounds';
        if (rep.line && rep.line[2]) sub += ' · ' + rep.line[2];
        text(c, sub, VW / 2, tl.midY + 46, 24, '#fff', { weight: 700 });
        if (tl.armies) text(c, tl.armies[w].unitsAt(t) + ' of ' + tl.armies[w].total + ' ' + rep.sides[w].army.name + ' survive', VW / 2, tl.midY + 84, 20, '#c9d0de', { weight: 600 });
      }
      c.globalAlpha = 1;
    }
  }

  function shakeAt(tl, t) {
    let amp = 0;
    for (const e of tl.events) {
      if (e.type !== 'hit' || e.ti > t || e.duel && e.duel.fin && !e.duel.fin.blow) continue;
      const v = t - e.ti; if (v > .35) continue;
      amp = Math.max(amp, Math.min(16, (e.absorbed || 0) / 22) * (e.ko ? 1.8 : 1) * (e.sig ? 1.3 : .6) * (1 - v / .35));
    }
    for (const k of tl.strikes || []) { const v = t - k.t; if (v >= 0 && v < .3 && /blast|slam/.test(k.piece.hit)) amp = Math.max(amp, (k.piece.big ? 6 : 3.5) * (1 - v / .3)); }
    return amp ? { x: Math.sin(t * 90) * amp, y: Math.cos(t * 77) * amp } : { x: 0, y: 0 };
  }

  // Under water everything sits in blue-green light with drifting bubbles; in the sky, cloud wisps pass over.
  function drawMedium(c, tl, t) {
    const medium = tl.replay.field && tl.replay.field.medium;
    if (medium === 'water') {
      c.save(); c.fillStyle = 'rgba(30,120,170,.14)'; c.fillRect(0, HUD, VW, VH - HUD);
      c.strokeStyle = 'rgba(200,245,255,.10)'; c.lineWidth = 3;
      for (let k = 0; k < 9; k++) { const y = HUD + 60 + k * 90; c.beginPath(); for (let x = 0; x <= VW; x += 50) c.lineTo(x, y + Math.sin(x * .012 + t * 1.3 + k) * 10); c.stroke(); }
      c.fillStyle = 'rgba(220,245,255,.5)';
      for (let j = 0; j < 40; j++) { const u = ((t * (.05 + hash(j) * .06) + hash(j + 99)) % 1 + 1) % 1, x = hash(j * 7 + 3) * VW + Math.sin(t + j) * 8, y = VH - u * (VH - HUD); c.beginPath(); c.arc(x, y, 1.5 + hash(j * 3) * 3, 0, 7); c.fill(); }
      c.restore();
    } else if (medium === 'air') {
      c.save(); c.fillStyle = 'rgba(255,255,255,.22)';
      for (let j = 0; j < 6; j++) { const x = ((hash(j * 5) * VW + t * (18 + j * 6)) % (VW + 400)) - 200, y = HUD + 40 + hash(j * 11) * (VH - HUD - 80); c.beginPath(); c.ellipse(x, y, 160, 26, 0, 0, 7); c.fill(); }
      c.restore();
    }
  }

  // Draws one part of the picture. If it fails, only that part is missing: the rest of the frame is still
  // drawn, the canvas is put back as it was, and playback goes on. Each failure is reported once.
  function part(c, cache, name, fn) {
    const saves = cache.saves; let depth = saves ? saves.n : 0;
    try { fn(); } catch (error) {
      while (saves && saves.n > depth) c.restore();
      const key = name + ': ' + (error && error.message);
      if (!cache.problems.includes(key)) { cache.problems.push(key); if (typeof console !== 'undefined') console.warn('Battle viewer could not draw ' + key); }
    }
  }
  // Counts a context's open save() calls, so a part that fails halfway can be unwound.
  function countSaves(c) {
    const saves = { n: 0 }, save = c.save, restore = c.restore;
    c.save = function () { saves.n++; return save.call(c); };
    c.restore = function () { if (saves.n > 0) saves.n--; return restore.call(c); };
    return saves;
  }
  function render(c, tl, t, cache) {
    const s = shakeAt(tl, t), cam = camera(tl, t), z = lerp(1, cam.zoom, cam.k);
    c.save(); c.translate(s.x, s.y);
    if (cam.k > 0) {
      // Close in on the exchange, without showing anything past the edge of the field.
      const cx = clamp(lerp(VW / 2, cam.x, cam.k), VW / 2 / z, VW - VW / 2 / z), top = HUD * cam.k, cy = clamp(lerp(VH / 2, cam.y, cam.k), (VH + top) / 2 / z, VH - (VH - top) / 2 / z);
      c.translate(VW / 2, (VH + top) / 2); c.scale(z, z); c.translate(-cx, -cy);
    }
    if (cache.terrain) c.drawImage(cache.terrain, 0, 0, VW, VH); else drawTerrain(c, tl);
    // The latest marks are enough: a long fight does not have to redraw all of them.
    let shown = 0;
    for (let i = tl.marks.length - 1; i >= 0 && shown < 36; i--) if (tl.marks[i].t <= t) { part(c, cache, 'a ground mark', () => FX.drawMark(c, tl.marks[i], t)); shown++; }
    for (const f of tl.fighters) if (f.vast) part(c, cache, 'the wings over the field', () => drawSky(c, tl, f, t));
    part(c, cache, 'the armies', () => drawArmies(c, tl, t));
    part(c, cache, 'the army tactics', () => drawTactics(c, tl, t));
    const order = [...tl.fighters].sort((a, b) => (t >= a.koT ? 0 : 1) - (t >= b.koT ? 0 : 1) || (b.vast ? 1 : 0) - (a.vast ? 1 : 0) || a.home.y - b.home.y); // the vast one stands behind the rest
    // The two in a close-up fight stand in front of everyone else, who fall into shadow.
    const pair = f => cam.k > 0 && tl.duels.some(D => (f === D.att || f === D.def) && t >= D.t0 && t < D.end + .4);
    for (const f of order) if (!pair(f)) part(c, cache, f.name, () => drawFighter(c, tl, f, t, cache.images));
    if (cam.k > 0) { c.fillStyle = 'rgba(8,10,22,' + (.74 * cam.k).toFixed(3) + ')'; c.fillRect(-60, -60, VW + 120, VH + 120); }
    const act = tl.duels.find(D => acting(D, t));
    for (const f of order) if (pair(f) && !(act && (f === act.att || f === act.def))) part(c, cache, f.name, () => drawFighter(c, tl, f, t, cache.images));
    if (act) part(c, cache, 'the finisher ' + act.fin.act, () => drawFinisher(c, cache, tl, act, t));
    for (const D of tl.duels) part(c, cache, 'a close-up fight', () => drawDuel(c, tl, D, t));
    for (const e of tl.events) {
      if (e.t > t) break;
      part(c, cache, e.style || e.type, () => { if (e.A) drawStrike(c, tl, e, t); else drawEventFx(c, tl, e, t, cache.images); });
    }
    if (!(cam.k > .5)) part(c, cache, 'the support call-outs', () => drawSupportCalls(c, tl, t));
    part(c, cache, 'the air or water', () => drawMedium(c, tl, t));
    c.restore();
    if (cam.k > 0) part(c, cache, 'the speed lines', () => drawRush(c, tl, t, cam));
    part(c, cache, 'the scoreboard', () => drawHud(c, tl, t));
    part(c, cache, 'the finisher title', () => drawFinisherTitle(c, tl, t));
    part(c, cache, 'the captions', () => drawOverlays(c, tl, t));
  }

  // ---------------------------------------------------------------- player
  function create(canvas, replay, options = {}) {
    const tl = build(replay), ctx = canvas.getContext('2d');
    const cache = { terrain: null, images: new Map(), problems: [], saves: countSaves(ctx) };
    const doc = canvas.ownerDocument;
    const off = doc.createElement('canvas'); off.width = VW; off.height = VH;
    drawTerrain(off.getContext('2d'), tl); cache.terrain = off;
    if (ART) for (const e of tl.events) if (e.type === 'item' && !cache.images.has('item:' + e.item)) { const img = new (doc.defaultView.Image)(); img.src = ART.dataUri(e.item, 128); cache.images.set('item:' + e.item, img); }
    for (const f of tl.fighters) if (f.image) { const img = new (doc.defaultView.Image)(); img.src = (options.imageBase || '') + f.image; cache.images.set(f.key, img); }
    let t = 0, speed = options.speed || 1, playing = false, raf = 0, last = 0, dead = false, hold = 0;
    const listeners = [];
    function size() {
      const dpr = Math.min(2, doc.defaultView.devicePixelRatio || 1), w = canvas.clientWidth || VW;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(w * dpr * VH / VW);
    }
    function draw() {
      ctx.setTransform(canvas.width / VW, 0, 0, canvas.height / VH, 0, 0);
      render(ctx, tl, t, cache);
      for (const fn of listeners) fn(api);
    }
    function frame(now) {
      if (dead) return;
      raf = doc.defaultView.requestAnimationFrame(frame); // first, so an error in this frame cannot end playback
      const dt = Math.min(.1, (now - last) / 1000); last = now;
      if (playing) {
        // Brief slow motion around a knockout.
        const from = t;
        const slow = tl.events.some(e => e.ko && Math.abs(t - e.ti) < .3) ? .4 : 1;
        // The picture holds for a few frames on each heavy blow. Only playback waits: the timeline is unchanged.
        const wait = Math.min(hold, dt * speed); hold -= wait;
        const next = t + (dt * speed - wait) * slow, stop = wait ? null : tl.holds.find(h => h[0] > t && h[0] <= next);
        if (stop) { t = stop[0]; hold = stop[1]; } else t = Math.min(tl.duration, next);
        if (options.onCue && t > from) for (const q of tl.cues) { if (q.t > t) break; if (q.t > from) options.onCue(q); }
        if (t >= tl.duration) playing = false;
      }
      draw();
    }
    const api = {
      problems: cache.problems, timeline: tl, duration: tl.duration,
      get time() { return t; }, get playing() { return playing; }, get speed() { return speed; },
      play() { if (t >= tl.duration) t = 0; playing = true; },
      pause() { playing = false; },
      toggle() { playing ? api.pause() : api.play(); },
      seek(x) { hold = 0; t = clamp(x, 0, tl.duration); draw(); },
      setSpeed(x) { speed = x; },
      onFrame(fn) { listeners.push(fn); },
      resize() { size(); draw(); },
      destroy() { dead = true; doc.defaultView.cancelAnimationFrame(raf); },
    };
    size();
    last = doc.defaultView.performance.now();
    raf = doc.defaultView.requestAnimationFrame(frame);
    return api;
  }

  const api = { build, create, describe, hpAt, posAt: fighterPos, VW, VH, INTRO };
  if (root) root.DA_BATTLE_VIEWER = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
