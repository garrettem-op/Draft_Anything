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
  const SLOTS = { tk1: [.385, .33], tk2: [.385, .67], d1: [.25, .17], d2: [.2, .5], d3: [.25, .83], reserve: [.3, .5], reinforcement: [.31, .5], commander: [.29, .41], troops: [.33, .6] };
  const FLY = ['natural-flight', 'powered-flight', 'self-flight'];
  const KIND = { melee: 'slash', physical: 'slash', toxin: 'slash', energy: 'beam', tech: 'beam', elemental: 'bolt',
    magic: 'orb', psychic: 'wave', control: 'wave', cosmic: 'nova', reality: 'nova', time: 'nova' };
  const KIND_COLOR = { slash: '#ffe9a8', beam: '#7df9ff', bolt: '#ff9a3c', orb: '#c58bff', wave: '#ff8fd8', nova: '#fff3b0', volley: '#ffe08a' };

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
  function elementColor(move) {
    const m = (move || '').toLowerCase();
    if (/ice|frost|snow|cold|freez/.test(m)) return '#9be7ff';
    if (/lightning|thunder|electr|shock|volt/.test(m)) return '#fff36b';
    if (/water|tidal|wave|aqua|hydro/.test(m)) return '#5fb4ff';
    if (/poison|toxi|venom|acid/.test(m)) return '#9cff6b';
    if (/shadow|dark|death|necro/.test(m)) return '#b08cff';
    return '#ff9a3c';
  }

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
      const giant = f.tags.includes('giants') || f.tags.includes('giant-sized');
      const o = {
        ...f, key: side + '|' + f.id, side, home: slotPos(f.slot === 'reserve' ? f.role : f.slot, side),
        giant, flyer: f.tags.some(t => FLY.includes(t)), blink: f.tags.includes('teleport') || f.tags.includes('self-teleport'),
        r: f.role === 'troops' ? 24 : Math.round((21 + clamp(f.size, 20, 100) / 100 * 9) * (giant ? 1.5 : 1)),
        enterT: f.role === 'hero' ? 0 : Infinity, koT: Infinity, hp: [[0, f.maxHp]], attacks: [], hitsTaken: [],
      };
      fighters.push(o); byKey.set(o.key, o);
    }));
    const get = (side, id) => byKey.get(side + '|' + id) || null;

    const n = replay.events.length || 1, step = clamp(45 / n, .14, .5);
    const events = [], rounds = [];
    let t = INTRO, lastRound = 0;
    // The engine logs a reserve's entry just before the knockout that causes it; show the knockout first.
    const ordered = replay.events.slice();
    for (let i = 0; i < ordered.length - 1; i++) {
      if (ordered[i].type !== 'last-stand') continue;
      let j = i + 1;
      while (j < ordered.length && j <= i + 3 && !ordered[j].ko) j++;
      if (j < ordered.length && j <= i + 3) { ordered.splice(j, 0, ordered.splice(i, 1)[0]); i = j; }
    }
    ordered.forEach((src, i) => {
      const e = { ...src, i };
      e.sig = e.type === 'hit' && !!e.move && e.move !== 'Standard attack';
      const strike = e.type === 'hit' || e.type === 'miss' || e.type === 'rebound';
      e.t = t; e.d = strike ? (e.sig || e.finisher ? 1.05 : .62) : 1.2; e.ti = e.t + e.d * .55;
      if (e.round !== lastRound) { rounds.push([e.t, e.round]); lastRound = e.round; }
      let w = e.type === 'miss' ? .7 : e.type === 'hit' ? (e.sig ? 1.7 : 1) : e.type === 'last-stand' ? 3.4
        : e.type === 'range' || e.type === 'wear' ? .25 : 1.3;
      if (strike) {
        e.A = get(e.side, e.attacker); e.T = get(1 - e.side, e.target);
        if (e.A && e.T) {
          e.kind = e.type === 'rebound' ? 'nova' : e.A.role === 'troops' ? 'volley' : e.sig ? (KIND[e.domain] || 'bolt') : 'slash';
          e.color = e.kind === 'bolt' ? elementColor(e.move) : KIND_COLOR[e.kind];
          e.A.attacks.push(e); e.T.hitsTaken.push(e);
          if (e.type !== 'miss') { e.T.hp.push([e.ti, e.hp]); if (e.ko) { e.T.koT = e.ti; w += 1.8; } }
        }
      } else if (e.type === 'held') {
        e.X = get(1 - e.side, e.fighter);
      } else {
        e.X = get(e.side, e.fighter || e.attacker);
        if (e.X && typeof e.hp === 'number' && e.type !== 'last-stand') e.X.hp.push([e.ti, e.hp]);
        if (e.X && e.type === 'last-stand') e.X.enterT = e.t;
      }
      events.push(e);
      t += step * w;
    });
    for (const f of fighters) if (f.enterT === Infinity) f.enterT = INTRO; // defensive: never hide a listed fighter
    if (!rounds.length) rounds.push([0, 1]);
    const tEnd = t + 1.4, duration = tEnd + OUTRO;

    // ------------------------------------------------------------ armies
    const armies = replay.armyStart ? [0, 1].map(side => buildArmy(replay, side, events, byKey, { laneGap, slotPos })) : null;
    // The line of contact leans toward the side that is losing troops faster.
    const push = armies ? t => clamp(armies[0].ratio(t) - armies[1].ratio(t), -1, 1) * 70 : () => 0;

    return { replay, fighters, byKey, events, rounds, armies, push, tEnd, duration, spread, midY, fieldH, laneGap, slotPos };
  }

  function buildArmy(replay, side, events, byKey, geo) {
    const start = replay.armyStart[side];
    const total = Object.values(start.units).reduce((a, b) => a + b, 0) + start.independent;
    const scale = Math.max(1, Math.ceil(total / 320));
    const IND = side + '|~independent';
    const dir = side ? -1 : 1;
    const want = snap => {
      const m = new Map();
      for (const [id, units] of Object.entries(snap.units)) if (units > 0) m.set(side + '|' + id, Math.ceil(units / scale));
      if (snap.independent > 0) m.set(IND, Math.ceil(snap.independent / scale));
      return m;
    };
    // Where a company forms up: ranks in front of its hero; reserves and leaderless troops gather mid-field.
    const SP = 15;
    const blockFor = (owner, count) => {
      const f = byKey.get(owner), hero = f && f.role === 'hero';
      const rows = Math.max(2, Math.min(count, Math.floor((hero ? geo.laneGap * .84 : geo.laneGap * 2.3) / SP)));
      const cols = Math.ceil(count / rows);
      const back = hero ? (/^tk/.test(f.slot) ? 0 : 92) : 46;
      return { rows, cols, front: VW / 2 - dir * (30 + back), cy: f ? f.home.y : geo.slotPos('reserve', side).y };
    };
    const dots = [], lists = new Map(), next = new Map();
    const assign = (d, owner, t) => { const k = next.get(owner) || 0; next.set(owner, k + 1); d.segs.push({ t, owner, k }); };
    for (const [owner, count] of want(start)) {
      const list = [];
      for (let k = 0; k < count; k++) {
        const id = dots.length;
        const d = { side, jx: hash(id * 7 + side * 9173 + 11) - .5, jy: hash(id * 13 + side * 3301 + 5) - .5, ph: hash(id * 31 + 3) * 6.283, segs: [], dieT: Infinity };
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
      const b = blocks.get(s.owner), col = Math.floor(s.k / b.rows), row = s.k % b.rows;
      s.x = b.front - dir * (col + .5) * SP + d.jx * 5; s.y = b.cy + (row - (b.rows - 1) / 2) * SP + d.jy * 5;
      s.front = col === 0 ? 1 : col === 1 ? .4 : 0;
    }
    const unitsAt = t => at(alive, t)[1];
    return { side, dir, total, scale, dots, alive, unitsAt, ratio: t => total ? unitsAt(t) / total : 0, IND };
  }

  // ---------------------------------------------------------------- staging (pure functions of time)
  function introShift(side, t) { return (side ? 1 : -1) * 430 * (1 - easeInOut(clamp(t / INTRO, 0, 1))); }

  function fighterBase(tl, f, t) {
    const enter = f.role === 'hero' ? 0 : clamp((t - f.enterT) / 1.6, 0, 1);
    const late = f.role === 'hero' ? introShift(f.side, t) : (f.side ? 1 : -1) * 520 * (1 - easeOut(enter));
    return { x: f.home.x + late + tl.push(t) * .55, y: f.home.y };
  }
  function fighterPos(tl, f, t) {
    const p = fighterBase(tl, f, t);
    let alpha = 1;
    if (t < f.koT) for (const e of f.attacks) {
      if (t < e.t || t > e.t + e.d || e.kind !== 'slash') continue;
      const u = (t - e.t) / e.d, q = fighterBase(tl, e.T, t);
      const dx = q.x - p.x, dy = q.y - p.y, len = Math.hypot(dx, dy) || 1, reach = Math.max(0, len - (f.r + e.T.r) * .9);
      const k = u < .55 ? easeOut(u / .55) : 1 - easeInOut((u - .55) / .45);
      if (f.blink) { const there = u > .22 && u < .8; alpha = Math.abs(u - .22) < .08 || Math.abs(u - .8) < .08 ? .25 : 1; if (there) { p.x += dx / len * reach; p.y += dy / len * reach; } }
      else { p.x += dx / len * reach * k; p.y += dy / len * reach * k; }
    }
    for (const e of f.hitsTaken) {
      const v = t - e.ti;
      if (e.type === 'miss' || v < 0 || v > .28 || !e.A) continue;
      const a = fighterBase(tl, e.A, t), dx = p.x - a.x, dy = p.y - a.y, len = Math.hypot(dx, dy) || 1;
      const kick = Math.min(16, 4 + (e.absorbed || 0) / 14) * (1 - v / .28);
      p.x += dx / len * kick; p.y += dy / len * kick;
    }
    p.alpha = alpha;
    return p;
  }
  function dotPos(tl, d, t) {
    const tt = Math.min(t, d.dieT);
    let i = d.segs.length - 1;
    while (i > 0 && d.segs[i].t > tt) i--;
    const s = d.segs[i];
    let x = s.x, y = s.y;
    if (i > 0) { const k = easeInOut(clamp((tt - s.t) / 1.5, 0, 1)), q = d.segs[i - 1]; x = lerp(q.x, x, k); y = lerp(q.y, y, k); }
    const dir = d.side ? -1 : 1;
    x += introShift(d.side, tt) + tl.push(tt) + Math.sin(tt * 2.1 + d.ph) * 1.2 + dir * Math.abs(Math.sin(tt * 5.2 + d.ph)) * 9 * s.front * (tt > INTRO ? 1 : 0);
    y += Math.cos(tt * 1.7 + d.ph * 1.3) * 1.2;
    return { x, y };
  }
  function hpAt(f, t) { return at(f.hp, t)[1]; }

  function describe(tl, e) {
    const a = e.A && e.A.name, b = e.T && e.T.name, x = e.X && e.X.name;
    switch (e.type) {
      case 'hit': return e.ko ? a + ' knocks out ' + b + (e.sig ? ' with ' + e.move : '') : a + (e.sig ? ' lands ' + e.move + ' on ' : ' hits ') + b + ' for ' + e.absorbed;
      case 'miss': return a + ' misses ' + b;
      case 'rebound': return b + ' is hurt by ' + a + '’s ' + (e.by || 'protection') + ' (' + e.amount + ')';
      case 'heal': return e.by + ' heals ' + x + ' for ' + e.amount;
      case 'shield': return e.by + ' shields ' + x;
      case 'held': return e.by + ' holds ' + x + ' in place';
      case 'break': return (e.counter || 'A counter') + ' breaks through';
      case 'extract': return e.by + ' pulls ' + x + ' out of the fight';
      case 'last-stand': return entryLine(e.X);
      default: return '';
    }
  }
  function entryLine(f) {
    if (!f) return '';
    return f.role === 'troops' ? 'The ' + f.name + ' fight on without a leader'
      : (f.role === 'commander' ? 'Commander ' : 'Reinforcement ') + f.name + ' enters the battle';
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
  const initials = name => name.replace(/[^A-Za-z0-9 ]/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || '?';
  const poolHue = pool => Math.floor(hash([...pool].reduce((a, ch) => a * 31 + ch.charCodeAt(0) | 0, 7)) * 360);

  function drawFighter(c, tl, f, t, images) {
    if (t < f.enterT) return;
    const p = fighterPos(tl, f, t), team = TEAM[f.side], dead = t >= f.koT, since = t - f.koT;
    const lift = f.flyer && !dead ? 12 + Math.sin(t * 2.4 + f.home.y) * 4 : 0;
    const r = f.r * (dead ? lerp(1, .82, clamp(since / .5, 0, 1)) : 1);
    c.save();
    c.globalAlpha = (dead ? lerp(1, .5, clamp(since / 1.2, 0, 1)) : 1) * p.alpha;
    c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(p.x + lift * .6, p.y + r * .55 + lift, r * (lift ? .8 : 1), r * .42, 0, 0, 7); c.fill();
    const y = p.y - lift;
    let flash = 0;
    for (const e of f.hitsTaken) { const v = t - e.ti; if (e.type !== 'miss' && v >= 0 && v < .2) flash = Math.max(flash, 1 - v / .2); }
    if (f.role === 'troops') {
      c.fillStyle = team.dark; c.strokeStyle = team.main; c.lineWidth = 4;
      c.beginPath(); c.moveTo(p.x, y - r); c.lineTo(p.x + r, y); c.lineTo(p.x, y + r); c.lineTo(p.x - r, y); c.closePath(); c.fill(); c.stroke();
      text(c, '⚔', p.x, y + 1, r, '#fff', { stroke: false });
    } else {
      c.beginPath(); c.arc(p.x, y, r, 0, 7);
      const img = images && images.get(f.key);
      if (img && img.complete && img.naturalWidth) { c.save(); c.clip(); c.fillStyle = '#ddd'; c.fill(); c.drawImage(img, p.x - r, y - r, r * 2, r * 2); c.restore(); }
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
    if (dead) {
      c.globalAlpha = 1; c.strokeStyle = '#ff3b30'; c.lineWidth = 6; c.lineCap = 'round'; const k = r * .55;
      c.beginPath(); c.moveTo(p.x - k, y - k); c.lineTo(p.x + k, y + k); c.moveTo(p.x + k, y - k); c.lineTo(p.x - k, y + k); c.stroke();
    } else {
      const hp = hpAt(f, t), w = Math.max(46, r * 2.1), bx = p.x - w / 2, by = y - r - 15, frac = clamp(hp / f.maxHp, 0, 1);
      c.fillStyle = 'rgba(0,0,0,.65)'; c.fillRect(bx - 1, by - 1, w + 2, 9);
      c.fillStyle = frac > .5 ? '#52e07a' : frac > .25 ? '#ffc93c' : '#ff5148'; c.fillRect(bx, by, w * frac, 7);
    }
    c.globalAlpha = dead ? .6 : 1;
    text(c, f.name, p.x, y + r + 14, 15, dead ? '#bbb' : '#fff', { weight: 700 });
    c.restore();
    return { x: p.x, y };
  }

  function drawStrike(c, tl, e, t) {
    if (!e.A || !e.T) return;
    const u = (t - e.t) / e.d, v = t - e.ti, miss = e.type === 'miss';
    if (u < 0 || v > 1.3) return;
    const a = fighterPos(tl, e.A, t), b = fighterPos(tl, e.T, t);
    const ay = a.y - (e.A.flyer ? 12 : 0), by = b.y - (e.T.flyer ? 12 : 0);
    const col = e.color, big = e.sig || e.finisher, power = clamp((e.incoming || 40) / 160, .5, 2.2);
    const off = miss ? { x: (hash(e.i * 5) - .5) * 90, y: (hash(e.i * 5 + 1) - .5) * 90 - 40 } : { x: 0, y: 0 };
    const tx = b.x + off.x, ty = by + off.y;
    c.save(); c.lineCap = 'round';
    if (u <= 1) {
      const k = clamp(u / .55, 0, 1);
      if (e.kind === 'beam') {
        const on = u > .25 && u < .8 ? 1 : 0;
        if (u <= .25) { c.globalAlpha = u / .25; c.fillStyle = col; c.beginPath(); c.arc(a.x, ay, 8 + u * 60, 0, 7); c.fill(); }
        if (on) { for (const [w, al, cl] of [[22 * power, .25, col], [10 * power, .7, col], [4 * power, 1, '#fff']]) { c.globalAlpha = al; c.strokeStyle = cl; c.lineWidth = w * (1 + Math.sin(t * 60) * .12); c.beginPath(); c.moveTo(a.x, ay); c.lineTo(tx, ty); c.stroke(); } }
      } else if (e.kind === 'bolt' || e.kind === 'orb') {
        if (k < 1) {
          const arc = Math.sin(k * Math.PI) * (e.kind === 'orb' ? 60 : 24), px = lerp(a.x, tx, easeInOut(k)), py = lerp(ay, ty, easeInOut(k)) - arc;
          for (let j = 0; j < 9; j++) { const kk = Math.max(0, k - j * .03), qx = lerp(a.x, tx, easeInOut(kk)), qy = lerp(ay, ty, easeInOut(kk)) - Math.sin(kk * Math.PI) * (e.kind === 'orb' ? 60 : 24); c.globalAlpha = (1 - j / 9) * .5; c.fillStyle = col; c.beginPath(); c.arc(qx + (hash(e.i * 9 + j) - .5) * 8, qy + (hash(e.i * 9 + j + 50) - .5) * 8, (12 - j) * power * .7, 0, 7); c.fill(); }
          c.globalAlpha = 1; c.fillStyle = '#fff'; c.beginPath(); c.arc(px, py, 6 * power, 0, 7); c.fill();
          if (e.kind === 'orb') { c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.arc(px, py, 14 * power + Math.sin(t * 30) * 3, 0, 7); c.stroke(); }
        }
      } else if (e.kind === 'wave') {
        for (let j = 0; j < 4; j++) { const kk = clamp(k * 1.2 - j * .12, 0, 1); if (!kk || kk >= 1) continue; const px = lerp(a.x, tx, kk), py = lerp(ay, ty, kk); c.globalAlpha = .8 * (1 - kk * .5); c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.arc(px, py, 10 + kk * 26, 0, 7); c.stroke(); }
      } else if (e.kind === 'nova') {
        if (k < 1) { c.globalAlpha = .5 + k * .5; c.fillStyle = col; c.beginPath(); c.arc(a.x, ay, e.A.r + 6 + Math.sin(k * 40) * 4 + k * 14, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(a.x, ay); c.lineTo(lerp(a.x, tx, k), lerp(ay, ty, k)); c.stroke(); }
      } else if (e.kind === 'volley') {
        for (let j = 0; j < 12; j++) { const kk = clamp(k * 1.3 - hash(e.i * 7 + j) * .3, 0, 1); if (!kk || kk >= 1) continue; const sx = a.x + (hash(e.i + j * 3) - .5) * 150, sy = ay + (hash(e.i + j * 3 + 1) - .5) * 150; const px = lerp(sx, tx, kk), py = lerp(sy, ty, kk), qx = lerp(sx, tx, kk - .08), qy = lerp(sy, ty, kk - .08); c.globalAlpha = .9; c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(qx, qy); c.lineTo(px, py); c.stroke(); }
      } else if (u > .4 && u < .75) {
        // slash: an arc at the point of contact
        const ang = Math.atan2(ty - ay, tx - a.x), s = (u - .4) / .35;
        c.globalAlpha = 1 - s; c.strokeStyle = col; c.lineWidth = (big ? 9 : 5) * power; c.beginPath(); c.arc(tx, ty, e.T.r + 8, ang + Math.PI - 1.1 + s * .5, ang + Math.PI + 1.1 + s * .5); c.stroke();
      }
    }
    if (v >= 0 && !miss) {
      // impact: ring, sparks, number
      const s = clamp(v / .45, 0, 1), R = (e.kind === 'nova' ? 150 : big ? 90 : 46) * power * (e.ko ? 1.5 : 1);
      if (s < 1) {
        c.globalAlpha = (1 - s) * .9; c.strokeStyle = col; c.lineWidth = (big ? 8 : 5) * (1 - s) + 1; c.beginPath(); c.arc(b.x, by, e.T.r * .6 + R * easeOut(s), 0, 7); c.stroke();
        if (e.kind === 'nova' || e.ko) { c.globalAlpha = (1 - s) * .35; c.fillStyle = e.ko ? '#fff' : col; c.beginPath(); c.arc(b.x, by, R * easeOut(s), 0, 7); c.fill(); }
        const count = big ? 16 : 8;
        for (let j = 0; j < count; j++) { const ang = hash(e.i * 11 + j) * 6.283, sp = (40 + hash(e.i * 11 + j + 99) * R) * easeOut(s); c.globalAlpha = 1 - s; c.fillStyle = j % 3 ? col : '#fff'; c.beginPath(); c.arc(b.x + Math.cos(ang) * sp, by + Math.sin(ang) * sp, 3.2 * (1 - s) + 1, 0, 7); c.fill(); }
      }
      if (v < 1.2) {
        const s2 = v / 1.2, size = 18 + Math.min(24, (e.absorbed || 0) / 12);
        c.globalAlpha = 1 - s2 * s2;
        text(c, e.ko ? 'KO!' : '-' + (e.absorbed != null ? e.absorbed : e.amount), b.x + (hash(e.i) - .5) * 30, by - e.T.r - 26 - s2 * 46, e.ko ? 44 : size, e.ko ? '#ff4a3d' : big ? '#ffe066' : '#fff', { weight: 900 });
      }
    } else if (v >= 0 && v < .8) {
      c.globalAlpha = 1 - v / .8; text(c, 'miss', tx, ty - 10 - v * 20, 17, '#d7d7d7', { italic: true, weight: 600 });
    }
    c.restore();
    if (big && u >= 0 && t < e.t + e.d + .7 && e.type === 'hit') pill(c, e.move, a.x, ay - e.A.r - 40, 17, 'rgba(10,10,20,.82)', col);
  }

  function drawSupport(c, tl, e, t) {
    const v = t - e.t; if (!e.X || v < 0 || v > 1.6 || e.type === 'last-stand') return;
    const p = fighterPos(tl, e.X, t), s = v / 1.6, r = e.X.r;
    const look = { heal: ['#58f08a', '+' + e.amount], shield: ['#6fc3ff', 'SHIELD'], held: ['#c58bff', 'HELD'], extract: ['#ffd766', 'PULLED OUT'], break: ['#ff9a3c', 'COUNTER'], wear: ['#aaa', ''], range: ['#aaa', ''] }[e.type];
    if (!look || !look[1]) return;
    c.save(); c.globalAlpha = 1 - s; c.strokeStyle = look[0]; c.lineWidth = 4;
    c.beginPath(); c.arc(p.x, p.y, r + 6 + (e.type === 'held' ? Math.sin(v * 20) * 3 : s * 16), 0, 7); c.stroke();
    text(c, look[1], p.x, p.y - r - 28 - s * 24, 20, look[0], { weight: 900 });
    c.restore();
  }

  function drawArmies(c, tl, t) {
    if (!tl.armies) return;
    const live = [[], []];
    for (const army of tl.armies) {
      const team = TEAM[army.side];
      for (const d of army.dots) {
        const p = dotPos(tl, d, t);
        if (t >= d.dieT) {
          const age = t - d.dieT; c.globalAlpha = lerp(.85, .4, clamp(age / 6, 0, 1));
          c.fillStyle = team.dark; c.beginPath(); c.ellipse(p.x, p.y, 6, 3.4, d.ph, 0, 7); c.fill();
          if (age < .35) { c.globalAlpha = 1 - age / .35; c.fillStyle = '#fff'; c.beginPath(); c.arc(p.x, p.y, 5 + age * 14, 0, 7); c.fill(); }
        } else live[army.side].push(p);
      }
    }
    c.globalAlpha = 1;
    for (const side of [0, 1]) {
      const team = TEAM[side];
      c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); for (const p of live[side]) { c.moveTo(p.x + 7.5, p.y + 3.5); c.arc(p.x + 2, p.y + 3.5, 5.5, 0, 7); } c.fill();
      c.fillStyle = team.main; c.strokeStyle = team.dark; c.lineWidth = 1.6;
      c.beginPath(); for (const p of live[side]) { c.moveTo(p.x + 5.5, p.y); c.arc(p.x, p.y, 5.5, 0, 7); } c.fill(); c.stroke();
      c.fillStyle = team.light; c.beginPath(); for (const p of live[side]) { c.moveTo(p.x, p.y - 1.5); c.arc(p.x - 1.5, p.y - 1.5, 1.8, 0, 7); } c.fill();
    }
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
      if (tl.armies) sub = s.army.name + ' · ' + tl.armies[side].unitsAt(t) + ' / ' + tl.armies[side].total + ' troops · ' + sub;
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
      text(c, s, 24, VH - 22 - j * 22, 16, e.ko ? '#ffd0cb' : e.type === 'last-stand' ? '#ffe9a8' : '#eef1f7', { align: 'left', weight: j ? 500 : 700 });
      c.fillStyle = TEAM[side] ? TEAM[side].main : '#fff'; c.fillRect(12, VH - 30 - j * 22, 5, 16);
    });
    c.globalAlpha = 1;
    // entry banners
    for (const e of tl.events) {
      if (e.type !== 'last-stand' || !e.X) continue;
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
      if (e.type !== 'hit' || e.ti > t) continue;
      const v = t - e.ti; if (v > .35) continue;
      amp = Math.max(amp, Math.min(16, (e.absorbed || 0) / 22) * (e.ko ? 1.8 : 1) * (e.sig ? 1.3 : .6) * (1 - v / .35));
    }
    return amp ? { x: Math.sin(t * 90) * amp, y: Math.cos(t * 77) * amp } : { x: 0, y: 0 };
  }

  function render(c, tl, t, cache) {
    const s = shakeAt(tl, t);
    c.save(); c.translate(s.x, s.y);
    if (cache.terrain) c.drawImage(cache.terrain, 0, 0, VW, VH); else drawTerrain(c, tl);
    drawArmies(c, tl, t);
    const order = [...tl.fighters].sort((a, b) => (t >= a.koT ? 0 : 1) - (t >= b.koT ? 0 : 1) || a.home.y - b.home.y);
    for (const f of order) drawFighter(c, tl, f, t, cache.images);
    for (const e of tl.events) {
      if (e.t > t) break;
      if (e.A) drawStrike(c, tl, e, t); else drawSupport(c, tl, e, t);
    }
    c.restore();
    drawHud(c, tl, t);
    drawOverlays(c, tl, t);
  }

  // ---------------------------------------------------------------- player
  function create(canvas, replay, options = {}) {
    const tl = build(replay), ctx = canvas.getContext('2d');
    const cache = { terrain: null, images: new Map() };
    const doc = canvas.ownerDocument;
    const off = doc.createElement('canvas'); off.width = VW; off.height = VH;
    drawTerrain(off.getContext('2d'), tl); cache.terrain = off;
    for (const f of tl.fighters) if (f.image) { const img = new (doc.defaultView.Image)(); img.src = (options.imageBase || '') + f.image; cache.images.set(f.key, img); }
    let t = 0, speed = options.speed || 1, playing = false, raf = 0, last = 0, dead = false;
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
      const dt = Math.min(.1, (now - last) / 1000); last = now;
      if (playing) {
        // Brief slow motion around a knockout.
        const slow = tl.events.some(e => e.ko && Math.abs(t - e.ti) < .3) ? .4 : 1;
        t = Math.min(tl.duration, t + dt * speed * slow);
        if (t >= tl.duration) playing = false;
      }
      draw();
      raf = doc.defaultView.requestAnimationFrame(frame);
    }
    const api = {
      timeline: tl, duration: tl.duration,
      get time() { return t; }, get playing() { return playing; }, get speed() { return speed; },
      play() { if (t >= tl.duration) t = 0; playing = true; },
      pause() { playing = false; },
      toggle() { playing ? api.pause() : api.play(); },
      seek(x) { t = clamp(x, 0, tl.duration); draw(); },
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

  const api = { build, create, describe, hpAt, VW, VH, INTRO };
  if (root) root.DA_BATTLE_VIEWER = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
