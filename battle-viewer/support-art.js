/* Battle Viewer: the armies' support pieces (walkers, tanks, flyers, beasts, the shield).
 *
 * Which piece an army brings, and every exchange in which it helped, comes from the engine
 * (army-beta/battle.js, SUPPORT and `tactic.walker`). This file only stages that: where each machine or
 * beast stands, how it walks, and how the blows the engine reported look.
 *
 * plan(spots, strikes, field, shift) -> units   pure data: who carries out which strike, and the runs in between
 * state(unit, t)              -> where a unit is, which way it faces and what it is doing (pure in time)
 * draw(ctx, unit, state, t)   -> the piece itself, feet on the ground at 0,0
 * drawShots / drawImpact / drawDome -> what it fires, what that does, and the shield bubble
 *
 * Every walking leg is solved from the distance the body has covered, so feet stay planted while they
 * carry weight. The pieces are our own simplified toy versions: general cues only (silhouette and
 * colour), no insignia, lettering or traced artwork.
 */
(function (root) {
  'use strict';
  const INK = '#0c0c12', TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, mod = (a, n) => ((a % n) + n) % n;
  const ease = t => t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t), out = t => 1 - (1 - t) * (1 - t);
  function hash(n) { n = (n ^ 61) ^ (n >>> 16); n = (n + (n << 3)) | 0; n ^= n >>> 4; n = Math.imul(n, 0x27d4eb2d); n ^= n >>> 15; return (n >>> 0) / 4294967296; }
  function tone(hex, f) { const n = parseInt(hex.slice(1), 16), ch = s => clamp(Math.round(((n >> s) & 255) * f), 0, 255); return 'rgb(' + ch(16) + ',' + ch(8) + ',' + ch(0) + ')'; }

  /* One line per piece. art: the drawing. move: `march` (gives and takes ground on its legs or tracks),
   * `dig` (rolls in, then stays), `run` (charges the enemy and wheels back), `fly`, `roll` (goes once and
   * bursts), `still`. shot: what it fires, with its flight time. hit: what that does. at: the muzzle.
   * h: rough height, for the call-out. */
  const PIECES = {
    'AT-AT walker': { art: 'fourLegs', move: 'march', shot: ['bolts', .24, '#ff4a3a'], hit: 'blast', at: [[122, -116], [122, -108]], h: 200 },
    'AT-M6 walker': { art: 'knuckle', move: 'march', shot: ['beam', .1, '#ff5a3a'], hit: 'blast', big: 1, at: [[86, -196]], h: 225 },
    'AT-ST walker': { art: 'twoLegs', move: 'march', shot: ['bolts', .22, '#ff4a3a'], hit: 'blast', at: [[46, -92], [46, -86]], h: 164 },
    'Dragoon': { art: 'spider', move: 'march', shot: ['orb', .42, '#58c8ff'], hit: 'plasma', at: [[42, -70]], h: 108 },
    'AAT battle tank': { art: 'hover', move: 'march', shot: ['bolts', .22, '#ff5a3a'], hit: 'blast', at: [[104, -66]], h: 96 },
    'Siege tank': { art: 'siege', move: 'dig', shot: ['shell', .62, '#ffd27a'], hit: 'blast', big: 1, at: [[88, -92]], h: 106 },
    'Chitauri chariot': { art: 'chariot', move: 'fly', shot: ['bolts', .16, '#7fc8ff'], hit: 'plasma', at: [[52, -6]], h: 60 },
    'Snowspeeder': { art: 'speeder', size: 1.25, move: 'fly', shot: ['bolts', .16, '#ff7a4a'], hit: 'strafe', at: [[50, -6], [50, 4]], h: 34 },
    'Great Eagles': { art: 'eagle', size: 1.3, move: 'fly', hit: 'rake', h: 62 },
    'Wolf pack': { art: 'wolves', move: 'run', hit: 'rake', h: 84 },
    'Mordor trolls': { art: 'warTroll', move: 'run', hit: 'slam', slow: 1, h: 142 },
    'Cave troll': { art: 'caveTroll', move: 'run', hit: 'slam', slow: 1, h: 146 },
    'War rhinos': { art: 'rhino', move: 'run', hit: 'gore', h: 112 },
    'Baneling': { art: 'bomb', move: 'roll', hit: 'acid', h: 34 },
    'Shield generator': { art: 'bearer', move: 'still', h: 130 },
  };
  // A piece added to the engine later still gets a fitting stand-in until it has a line of its own.
  const KIND = { walker: ['Dragoon', 'AT-ST walker'], tank: ['Siege tank', 'AAT battle tank'], air: ['Great Eagles', 'Snowspeeder'], beast: ['War rhinos', 'Wolf pack'], burst: ['Baneling', 'Baneling'], shield: ['Shield generator', 'Shield generator'] };
  const pieceOf = s => PIECES[s.name] || PIECES[(KIND[s.kind] || KIND.walker)[s.heavy ? 0 : 1]];

  // ------------------------------------------------------------ staging
  /* spots: [{ x, y, kind, heavy, name, dir }]. strikes: [{ t, x, y, seed }] in time order (each gets `.unit`).
   * field: { t0, tEnd, line } - when the fighting starts and ends, and how far a run without a strike goes. */
  function plan(spots, strikes, field, shift = () => 0) {
    const units = spots.map((s, i) => ({ ...s, i, piece: pieceOf(s), seed: i * 37 + (s.dir > 0 ? 5 : 911), runs: [], shots: [] }));
    if (!units.length) return units;
    const move = units[0].piece.move, OUT = units[0].piece.slow ? 1.7 : 1.3, BACK = move === 'fly' ? 2.3 : units[0].piece.slow ? 2.3 : 1.8;
    const last = u => u.runs.length ? u.runs[u.runs.length - 1].ti : u.shots.length ? u.shots[u.shots.length - 1].ti : -9;
    for (const k of strikes) {
      // Whoever has rested longest goes next.
      const u = units.reduce((a, b) => last(b) < last(a) ? b : a);
      k.unit = u;
      if (move === 'march' || move === 'dig') u.shots.push({ ti: k.t, x: k.x, y: k.y, seed: k.seed });
      else if (move !== 'still') {
        // A long way to go takes longer, so nobody streaks across the field.
        const far = Math.hypot(k.x - shift(k.t) - u.x, k.y - u.y);
        const t0 = Math.max(k.t - Math.max(OUT, far / 620), last(u) + (move === 'roll' ? 2.4 : .45));
        if (k.t - t0 > .4) u.runs.push({ t0, ti: k.t, t1: k.t + Math.max(BACK, far / 480 + (move === 'fly' ? .6 : .42)), x: k.x - shift(k.t), gx: k.x, y: k.y, hit: 1, seed: k.seed });
        else k.unit = null;
      }
    }
    // Runners do not wait to be told: between strikes they keep testing the enemy line and wheel back.
    if (move === 'run' || move === 'fly') for (const u of units) {
      const all = []; let free = field.t0 + .3 + u.i * 1.3;
      for (const next of [...u.runs, null]) {
        const until = next ? next.t0 : field.tEnd;
        while (free + OUT + BACK + .2 < until) { const n = all.length; all.push({ t0: free, ti: free + OUT, t1: free + OUT + BACK, x: field.line, y: u.y + (hash(u.seed + n * 7) - .5) * 70, hit: 0, seed: u.seed + n }); free += OUT + BACK + .8 + hash(u.seed + n * 3) * 1.6; }
        if (next) { all.push(next); free = next.t1 + .5 + hash(u.seed + next.ti * 10 | 0); }
      }
      u.runs = all;
    }
    // A run can start before the last one is home: it sets off from wherever that one had got to.
    for (const u of units) u.runs.forEach((r, i) => { r.from = i && u.runs[i - 1].t1 > r.t0 ? along(u, u.runs[i - 1], r.t0) : { x: u.x, y: u.y, alt: ALT }; });
    return units;
  }
  const ALT = 84;
  function along(u, r, t) {
    const d = u.dir, fly = u.piece.move === 'fly', reach = fly ? 0 : u.piece.art === 'wolves' ? 34 : 52, tx = r.x - d * reach, ty = r.y;
    if (t < r.ti) {
      const q = clamp((t - r.t0) / (r.ti - r.t0), 0, 1), e = fly ? q * q * (3 - 2 * q) * .35 + q * .65 : Math.pow(q, 1.35);
      return { x: lerp(r.from.x, tx, e), y: lerp(r.from.y, ty, ease(q)), alt: lerp(r.from.alt, 30, q * q) + Math.sin(q * Math.PI) * 34 };
    }
    if (fly) {
      // Through and past the target, up and round, and home at height.
      const q = clamp((t - r.ti) / (r.t1 - r.ti), 0, 1), k = 1 - q, side = hash(r.seed) < .5 ? -1 : 1;
      const bez = (a, b, c, e) => k * k * k * a + 3 * k * k * q * b + 3 * k * q * q * c + q * q * q * e;
      return { x: bez(tx, tx + d * 330, tx + d * 60, u.x), y: bez(ty, ty, ty + side * 90, u.y), alt: 30 + (ALT - 30) * out(q) + Math.sin(q * Math.PI) * 60 };
    }
    const stay = .42, push = out(clamp((t - r.ti) / .3, 0, 1)) * 16, q = ease(clamp((t - r.ti - stay) / (r.t1 - r.ti - stay), 0, 1));
    return { x: lerp(tx + d * push, u.x, q), y: lerp(ty, u.y, q), alt: 0 };
  }
  // How far a walking machine has come: it presses forward, holds, and gives ground again.
  function ground(u, t, field) {
    if (u.piece.move !== 'march') return 0;
    const p = mod((t - field.t0 + u.i * 6.5) / 17, 1), a = p < .3 ? ease(p / .3) : p < .55 ? 1 : p < .85 ? 1 - ease((p - .55) / .3) : 0;
    return a * 92 * clamp((t - field.t0) / 3, 0, 1);
  }
  /* shift: how far the whole army is off its place at a time (the march in, and the line giving way). */
  function state(u, t, field, shift) {
    const spot = q => {
      const r = u.piece.move === 'roll' || !u.runs.length || q < u.runs[0].t0 ? null : u.runs.reduce((a, b) => b.t0 <= q ? b : a);
      const p = r && q < r.t1 ? along(u, r, q) : { x: u.x + u.dir * ground(u, q, field), y: u.y, alt: ALT };
      return { x: p.x + shift(q), y: p.y, alt: p.alt, r };
    };
    const a = spot(t), b = spot(t - .05), vx = (a.x - b.x) / .05, vy = (a.y - b.y) / .05, fly = u.piece.move === 'fly';
    let s = { x: a.x, y: a.y, alt: fly ? a.alt + Math.sin(t * 1.9 + u.i * 1.7) * 6 : 0, vx, vy, climb: fly ? (a.alt - b.alt) / .05 : 0, face: u.dir, turn: 1, act: null, show: 1, aim: null };
    const r = a.r;
    if (r && t < r.ti + 1) s.act = t - r.ti, s.real = r.hit;
    if (u.piece.move === 'roll') {
      const n = u.runs.find(q => t < q.ti + 2.4);
      if (n && t >= n.t0) {
        if (t < n.ti) { const q = Math.pow((t - n.t0) / (n.ti - n.t0), 1.3); s.x = lerp(u.x, n.x, q) + shift(t); s.y = lerp(u.y, n.y, q); s.vx = u.dir * 420; s.act = t - n.ti; }
        else { const q = (t - n.ti - 1.2) / 1.2; if (q < 0) s.show = 0; else { s.x = lerp(u.x - u.dir * 330, u.x, out(q)) + shift(t); s.vx = u.dir * 260 * (1 - q); } } // the next one rolls up
      }
    }
    if (u.shots.length) {
      const k = u.shots.reduce((p, q) => Math.abs(q.ti - fly_(u) - t) < Math.abs(p.ti - fly_(u) - t) ? q : p), rel = t - (k.ti - fly_(u));
      if (rel > -1.1 && rel < .9) { s.act = rel; s.aim = k; }
    }
    // Turning about is quick: the figure narrows for an instant and comes out facing the other way.
    if (fly || u.piece.move === 'run') { const w = clamp(Math.abs(vx) / 90, 0, 1), f = Math.sign(vx) * w + u.dir * (1 - w); s.face = f < 0 ? -1 : 1; s.turn = clamp(Math.abs(f), .3, 1); }
    s.speed = Math.hypot(vx, vy); s.run = clamp(s.speed / 40, 0, 1); s.D = s.x * s.face + (Math.abs(vy) > Math.abs(vx) ? s.y : 0);
    return s;
  }
  const fly_ = u => u.piece.shot ? u.piece.shot[1] : 0;
  const strikeTime = u => fly_(u);

  // ------------------------------------------------------------ drawing kit
  let team = null; // the colours of the side being drawn
  function pen(c) {
    const ink = (col, w = 2.6) => { c.fillStyle = col; c.fill(); if (w) { c.lineWidth = w; c.strokeStyle = INK; c.stroke(); } };
    const poly = (pts, col, w) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); ink(col, w); };
    const box = (x, y, w, h, r, col, lw) => { c.beginPath(); c.roundRect(x, y, w, h, r); ink(col, lw); };
    const oval = (x, y, rx, ry, col, lw, a = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, TAU); ink(col, lw); };
    const line = (pts, col, w) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
    // An outlined rod: ink first, colour on top.
    const rod = (pts, col, w) => { line(pts, INK, w + 5); line(pts, col, w); };
    const glow = (x, y, r, col, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, col + '00'); c.save(); c.globalAlpha *= clamp(a, 0, 1); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.restore(); };
    // Two bones from hip to foot; bend +1 puts the knee forward.
    const knee = (hx, hy, fx, fy, a, b, bend) => { const dx = fx - hx, dy = fy - hy, d = clamp(Math.hypot(dx, dy), Math.abs(a - b) + 1, a + b - .5), m = Math.atan2(dy, dx), k = Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1)); return [hx + Math.cos(m - bend * k) * a, hy + Math.sin(m - bend * k) * a]; };
    return { c, ink, poly, box, oval, line, rod, glow, knee };
  }
  // Where a foot is, from the distance covered. `duty` is the share of a stride it spends on the ground.
  function foot(D, off, stride, duty, lift, run) {
    const p = mod(D / stride + off, 1), half = stride * duty / 2;
    if (p < duty) return { x: half - p * stride, y: 0, load: 1, fresh: p * stride };
    const q = (p - duty) / (1 - duty); return { x: lerp(-half, half, ease(q)), y: -lift * Math.sin(q * Math.PI) * run, load: 0, fresh: 99, q };
  }
  const dust = (P, x, near, big) => { if (near > 26) return; const q = near / 26; P.c.save(); P.c.globalAlpha *= .45 * (1 - q); for (const s of [-1, 1]) for (const j of [0, 1]) P.oval(x + s * (8 + q * 20 + j * 7) * big, -2 - q * 6 * (j + 1), (5 + q * 6) * big, (3 + q * 4) * big, '#d8ccb4', 0); P.c.restore(); };
  // The jolt of a shot: 1 as it leaves, settling like a spring.
  const kick = act => act === null || act < 0 ? 0 : Math.exp(-act * 6) * Math.cos(act * 13);
  // Gathering for a shot or a blow, 0..1.
  const gather = act => act === null || act > 0 ? 0 : clamp(1 + act / .75, 0, 1);
  const flash = (P, x, y, act, col, r) => { if (act === null || act < 0 || act > .13) return; const q = act / .13; P.c.save(); P.c.globalAlpha *= 1 - q; P.glow(x, y, r * 1.6, col); P.c.beginPath(); for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7, l = r * (i % 2 ? .3 : (i % 4 ? .75 : 1.15)) * (.6 + q * .6); P.c.lineTo(x + Math.cos(a) * l * 1.3, y + Math.sin(a) * l); } P.c.closePath(); P.c.fillStyle = '#fff6d8'; P.c.fill(); P.c.restore(); };

  // ------------------------------------------------------------ the pieces (facing right, feet at 0)
  const ART = {
    // A towering four-legged transport: slab hull, thick jointed legs, and a head that does the shooting.
    fourLegs(P, s, t) {
      const { c, poly, box, oval, line, rod, knee } = P, A = '#a9b0bb', B = '#8b929e', K = '#59606c', hip = -98, STR = 78, k = kick(s.act), g = gather(s.act);
      const feet = [[-50, .0, 0], [42, .5, 0], [-42, .5, 1], [50, .0, 1]].map(([x, off, near]) => ({ x, near, f: foot(s.D, off + .06 * x / 50, STR, .7, 20, s.run) }));
      const sway = feet.reduce((n, l) => n + l.f.y, 0) * .06, bob = Math.sin(s.D / STR * TAU * 2) * 1.6 * s.run;
      const leg = l => {
        const col = l.near ? A : K, hx = l.x - k * 2, fx = l.x + l.f.x, fy = l.f.y - 9, [kx, ky] = knee(hx, hip + bob, fx, fy, 47, 46, .55);
        dust(P, fx, l.f.fresh, 1.2 * s.run);
        rod([[hx, hip + bob], [kx, ky]], col, 13); rod([[kx, ky], [fx, fy]], tone(col === A ? '#a9b0bb' : '#59606c', .9), 11);
        oval(hx, hip + bob, 10, 10, l.near ? B : K); oval(kx, ky, 9, 9, l.near ? '#c3c9d2' : '#6b7280'); oval(kx, ky, 3.4, 3.4, INK, 0);
        poly([[fx - 9, fy - 5], [fx + 9, fy - 5], [fx + 16, fy + 9], [fx - 16, fy + 9]], l.near ? B : K); if (l.near) line([[fx - 11, fy + 3], [fx + 11, fy + 3]], tone('#8b929e', .7), 2);
      };
      feet.filter(l => !l.near).forEach(leg);
      c.save(); c.translate(-k * 5, bob + sway); c.rotate(-k * .012);
      box(-64, -112, 122, 20, 5, K);                                                    // belly
      poly([[-80, -160], [-66, -178], [52, -178], [64, -160], [64, -118], [52, -106], [-70, -106], [-82, -122]], A);
      poly([[-66, -178], [52, -178], [64, -160], [-80, -160]], '#c6ccd5', 0); line([[-80, -160], [64, -160]], INK, 2);
      poly([[-78, -124], [63, -124], [52, -107], [-70, -107]], B, 0);
      for (const x of [-46, -8, 30]) line([[x, -158], [x, -109]], '#767d89', 2);
      for (const x of [-64, -27, 11]) { box(x, -150, 24, 13, 2, '#969da9', 1.6); line([[x + 4, -143.5], [x + 20, -143.5]], '#6d747f', 1.6); }
      box(-70, -132, 126, 6, 2, team.main, 1.8); oval(-58, -168, 3, 3, '#5a616c', 1.4); oval(40, -168, 3, 3, '#5a616c', 1.4);
      box(-92, -152, 13, 30, 3, K); // engine block
      // neck and head: it dips toward the target and jolts back as it fires
      rod([[60, -140], [80, -138]], '#6b7280', 15); for (const x of [66, 72, 78]) line([[x, -148], [x, -131]], INK, 2);
      c.translate(80 - k * 9, -138); c.rotate(clamp(s.aimA || 0, -.1, .3) * (.35 + .65 * g) + (s.run ? Math.sin(s.D / STR * TAU) * .02 : 0));
      poly([[-6, -20], [26, -22], [44, -8], [44, 8], [34, 18], [-4, 18]], A); poly([[-6, -20], [26, -22], [44, -8], [-6, -8]], '#c6ccd5', 0); line([[-6, -8], [44, -8]], INK, 1.8);
      box(20, -6, 24, 7, 2, '#23272f', 1.6); box(24, -4.5, 18, 3, 1, '#ff7a5a', 0);
      oval(8, 8, 9, 9, B); oval(8, 8, 3, 3, INK, 0);
      for (const y of [15, 23]) { rod([[14, y], [42 - Math.max(0, k) * 8, y]], '#4b525d', 5); if (g > .3 && s.act !== null) P.glow(44, y, 5 + g * 9, '#ff5a3a', g); }
      flash(P, 48, 19, s.act, '#ff8a5a', 26); flash(P, 48, 19, s.act === null ? null : s.act - .16, '#ff8a5a', 26);
      c.restore();
      feet.filter(l => l.near).forEach(leg);
    },
    // A hunched heavy walker that leans on armoured knuckles, with one huge cannon along its back.
    knuckle(P, s, t) {
      const { c, poly, box, oval, line, rod, knee } = P, A = '#8d929b', B = '#6c717b', K = '#454a54', STR = 84, k = kick(s.act), g = gather(s.act);
      const feet = [[-52, 0, 0, 0], [46, .5, 0, 1], [-44, .5, 1, 0], [56, 0, 1, 1]].map(([x, off, near, arm]) => ({ x, near, arm, f: foot(s.D, off, STR, .7, 18, s.run) })), bob = Math.sin(s.D / STR * TAU * 2) * 1.8 * s.run + g * 3;
      const leg = l => {
        const hip = l.arm ? -126 : -96, fx = l.x + l.f.x, fy = l.f.y - 8, [kx, ky] = knee(l.x, hip + bob, fx, fy, l.arm ? 58 : 46, l.arm ? 62 : 44, l.arm ? .5 : -.7), col = l.near ? A : K;
        dust(P, fx, l.f.fresh, 1.3 * s.run); rod([[l.x, hip + bob], [kx, ky]], col, l.arm ? 17 : 13);
        if (l.arm) { const a = Math.atan2(fy - ky, fx - kx); c.save(); c.translate(kx, ky); c.rotate(a); const n = Math.hypot(fx - kx, fy - ky); poly([[-4, -13], [n * .5, -17], [n + 2, -15], [n + 6, 15], [n * .4, 15], [-4, 11]], l.near ? '#a4a9b2' : '#535964'); line([[n * .5, -12], [n * .5, 11]], '#5d626c', 2); c.restore(); }
        else rod([[kx, ky], [fx, fy]], col, 12);
        oval(kx, ky, 9, 9, l.near ? '#b4b9c1' : '#5a606b'); box(fx - 17, fy - 3, 34, 12, 4, l.near ? B : K); if (l.arm) for (const j of [-9, 0, 9]) line([[fx + j, fy + 1], [fx + j, fy + 8]], INK, 2);
      };
      feet.filter(l => !l.near).forEach(leg);
      c.save(); c.translate(-k * 7, bob); c.rotate(-k * .025);
      poly([[-84, -132], [-60, -162], [30, -178], [76, -160], [84, -128], [60, -108], [-66, -92], [-84, -108]], A); poly([[-84, -132], [-60, -162], [30, -178], [76, -160], [70, -150], [-70, -134]], '#b1b6be', 0);
      poly([[-80, -112], [64, -128], [60, -110], [-66, -94]], B, 0); for (const x of [-48, -10, 28]) line([[x, -158 - x * .12], [x + 4, -104 - x * .1]], '#5d626c', 2);
      poly([[-76, -122], [78, -140], [79, -134], [-77, -116]], team.main, 1.8); box(-98, -132, 18, 34, 4, K);
      // cannon
      c.save(); c.translate(-6 - Math.max(0, k) * 16, -178); c.rotate(clamp(s.aimA || 0, -.05, .16) * .6);
      box(-52, -22, 74, 28, 6, '#7a808a'); box(-44, -16, 30, 8, 2, '#9aa0a9', 1.6); rod([[20, -10], [88, -10]], '#5a606b', 13); box(72, -20, 22, 20, 3, '#7a808a');
      for (const x of [30, 44, 58]) line([[x, -17], [x, -3]], g > .2 ? '#ff7a4a' : '#3a3f49', 3);
      if (g) { P.glow(98, -10, 10 + g * 30, '#ff5a3a', g); for (let i = 0; i < 6; i++) { const a = i * 1.05 + t * 5, r = (1 - mod(g * 2 + i * .17, 1)) * 40; oval(98 + Math.cos(a) * r, -10 + Math.sin(a) * r, 2.2, 2.2, '#ffd0b0', 0); } }
      flash(P, 102, -10, s.act, '#ff8a5a', 46); c.restore();
      // head, low between the shoulders
      c.translate(80 - k * 4, -132); poly([[-8, -18], [20, -16], [38, 0], [32, 16], [-6, 18]], A); poly([[-8, -18], [20, -16], [38, 0], [-8, -2]], '#b1b6be', 0); poly([[12, -7], [31, -3], [30, 4], [12, 1]], '#23272f', 1.6); line([[15, -2.5], [28, .5]], '#ff7a5a', 2); rod([[22, 14], [38, 15]], '#4b525d', 4);
      c.restore(); feet.filter(l => l.near).forEach(leg);
    },
    // A scout on two bird legs: a boxy cabin that bobs and swivels.
    twoLegs(P, s, t) {
      const { c, poly, box, oval, line, rod, knee } = P, A = '#a4abb6', B = '#838a96', K = '#565d69', STR = 58, k = kick(s.act), g = gather(s.act), idle = Math.sin(t * 1.7 + s.seed) * (1 - s.run);
      const bob = -Math.abs(Math.sin(s.D / STR * TAU)) * 4 * s.run + idle * 1.4 + g * 3, hipY = -74 + bob;
      const leg = (off, near) => {
        const f = foot(s.D, off, STR, .6, 22, s.run), fx = f.x * 1 + (near ? 4 : -4) + (1 - s.run) * (near ? 7 : -7), fy = f.y - 5, hx = near ? 2 : -3, [kx, ky] = knee(hx, hipY, fx - 4, fy - 14, 34, 34, -1), col = near ? A : K;
        dust(P, fx, f.fresh, .9 * s.run); rod([[hx, hipY], [kx, ky]], col, 9); rod([[kx, ky], [fx - 4, fy - 14], [fx, fy]], near ? B : K, 7); oval(kx, ky, 6.5, 6.5, near ? '#c3c9d2' : '#6b7280'); oval(hx, hipY, 7.5, 7.5, near ? B : K);
        const tip = f.load ? 0 : .35 * Math.sin((f.q || 0) * Math.PI); c.save(); c.translate(fx, fy); c.rotate(tip); poly([[-13, 5], [-9, -4], [6, -4], [18, 5]], near ? '#c3c9d2' : '#6b7280'); line([[8, -1], [11, 5]], INK, 2); c.restore();
      };
      leg(.5, 0);
      c.save(); c.translate(-k * 6, hipY); c.rotate(-k * .07 + (s.run ? Math.sin(s.D / STR * TAU) * .025 : 0) + g * .03);
      box(-14, -14, 28, 16, 4, K); rod([[0, -12], [0, -20]], '#6b7280', 12); // swivel
      c.save(); c.translate(0, -20); c.rotate(clamp(s.aimA || 0, -.1, .22) * g);
      box(-31, -30, 13, 19, 3, B); // side pod, far
      poly([[-26, -4], [-28, -34], [-18, -46], [14, -46], [27, -34], [30, -12], [22, 0], [-18, 0]], A); poly([[-28, -34], [-18, -46], [14, -46], [27, -34]], '#c6ccd5', 0); line([[-28, -34], [27, -34]], INK, 1.8);
      box(-6, -52, 15, 7, 2, B); poly([[-27, -16], [30, -14], [29, -8], [-26, -9]], team.main, 1.6);
      for (const x of [6, 18]) { box(x, -30, 9, 7, 1.5, '#23272f', 1.6); box(x + 2, -28, 5, 3, 1, '#ffb07a', 0); }
      box(-20, -29, 13, 9, 2, '#969da9', 1.6); oval(-14, -10, 2, 2, '#5a616c', 1);
      for (const y of [1, 7]) { rod([[14, y], [40 - Math.max(0, k) * 9, y]], '#4b525d', 3.6); if (g > .3) P.glow(44, y, 4 + g * 8, '#ff5a3a', g); }
      box(8, -4, 13, 14, 3, B); flash(P, 46, 4, s.act, '#ff8a5a', 22); flash(P, 46, 4, s.act === null ? null : s.act - .14, '#ff8a5a', 22);
      c.restore(); c.restore(); leg(0, 1);
    },
    // A four-legged gun walker: arched limbs around a floating, glowing core.
    spider(P, s, t) {
      const { c, poly, oval, line, rod, knee } = P, A = '#d9b24a', B = '#a97f2a', K = '#6e5320', STR = 46, k = kick(s.act), g = gather(s.act), breathe = Math.sin(t * 2 + s.seed) * 2, by = -62 + breathe * (1 - s.run * .5) + g * 5;
      const leg = (x, off, near, sp) => { const f = foot(s.D, off, STR, .62, 15, s.run), hx = x * .42 - k * 5, hy = by + 8, fx = x + f.x, fy = f.y - 2, [kx, ky] = knee(hx, hy, fx, fy, 42, 62, sp), col = near ? A : K; dust(P, fx, f.fresh, .8 * s.run); rod([[hx, hy], [kx, ky]], near ? '#4a5a8a' : '#2c375a', 7); c.beginPath(); const nx = (fy - ky), ny = -(fx - kx), n = Math.hypot(nx, ny); c.moveTo(kx + nx / n * 8, ky + ny / n * 8); c.lineTo(fx, fy + 2); c.lineTo(kx - nx / n * 8, ky - ny / n * 8); c.closePath(); P.ink(col); oval(kx, ky, 7.5, 7.5, near ? '#f0d070' : B); oval(kx, ky, 2.6, 2.6, '#7fe0ff', 0); };
      leg(-46, .5, 0, -1); leg(44, 0, 0, 1);
      c.save(); c.translate(-k * 8, by); c.rotate(-k * .05);
      P.glow(0, 0, 46, '#58c8ff', .35 + g * .5); oval(-2, -2, 30, 26, '#4a5a8a'); poly([[-32, -4], [-22, -28], [6, -34], [24, -24], [12, -14], [-14, -10]], A); poly([[-28, 6], [-8, 14], [16, 14], [6, 25], [-14, 24]], B); poly([[-22, -28], [6, -34], [24, -24], [4, -25]], '#f0d070', 0);
      line([[-26, -8], [-12, -15], [10, -19]], team.main, 4.5); oval(12, -1, 12, 12, '#1b2440'); oval(12, -1, 8 + g * 1.5, 8 + g * 1.5, '#7fe0ff', 0); oval(14, -4, 3, 3, '#fff', 0);
      rod([[22, 2], [38 - Math.max(0, k) * 8, 2]], '#4a5a8a', 9); oval(40 - Math.max(0, k) * 8, 2, 5, 8, A);
      if (g) { P.glow(48, 2, 10 + g * 22, '#58c8ff', g); oval(48, 2, 2 + g * 8, 2 + g * 8, '#d8f6ff', 0); for (let i = 0; i < 4; i++) { const a = t * 9 + i * 1.57; line([[48 + Math.cos(a) * 6, 2 + Math.sin(a) * 6], [48 + Math.cos(a + .5) * (14 + g * 8), 2 + Math.sin(a + .5) * (14 + g * 8)]], '#a8ecff', 1.6); } }
      flash(P, 50, 2, s.act, '#7fd8ff', 30); c.restore();
      leg(-34, 0, 1, -1); leg(34, .5, 1, 1);
    },
    // A hovering battle tank: a broad shovel prow, a domed turret and a long gun.
    hover(P, s, t) {
      const { c, poly, box, oval, line, rod } = P, A = '#c2a06a', B = '#9a7a48', K = '#5f4a2c', k = kick(s.act), g = gather(s.act), y = -12 + Math.sin(t * 2.4 + s.seed) * 2.4 + k * 2;
      c.save(); c.globalAlpha *= .5; for (let i = 0; i < 6; i++) { const u = mod(t * .9 + i / 6, 1), x = (i % 2 ? 1 : -1) * (30 + u * 58); c.globalAlpha = .4 * (1 - u); oval(x, -3 - u * 8, 8 + u * 12, 4 + u * 5, '#e0d4bc', 0); } c.restore();
      P.glow(0, -4, 72, '#8fd8ff', .3); c.save(); c.translate(-k * 7, y); c.rotate(-k * .03 - clamp(s.vx * s.face / 40, -1, 1) * .02);
      poly([[-78, -26], [-58, -46], [18, -48], [58, -30], [92, -4], [84, 4], [-66, 4], [-82, -8]], A); poly([[-78, -26], [-58, -46], [18, -48], [58, -30], [66, -24], [-76, -24]], '#dbbd88', 0); poly([[-80, -10], [90, -6], [84, 3], [-66, 3]], B, 0); line([[-78, -24], [68, -24]], '#7d6238', 2);
      poly([[58, -30], [92, -4], [84, 4], [52, 4]], '#8a6c3e'); line([[62, -20], [60, 1]], K, 2); line([[72, -13], [70, 2]], K, 2);
      box(-66, -20, 112, 7, 2, team.main, 1.8); for (const x of [-52, -22, 8]) box(x, -9, 20, 8, 2, K, 1.6);
      for (const yy of [-34, -26]) rod([[40, yy], [66, yy + 3]], '#6b5638', 3.4); // side guns
      c.save(); c.translate(-10, -48); c.rotate(clamp(s.aimA || 0, -.12, .2) * g * .6); rod([[18, -10], [108 - Math.max(0, k) * 18, -10]], '#6b5638', 8); box(92 - Math.max(0, k) * 18, -16, 18, 12, 2, B); 
      c.beginPath(); c.moveTo(-36, 2); c.quadraticCurveTo(-34, -28, -6, -28); c.quadraticCurveTo(24, -28, 30, 2); c.closePath(); P.ink(A); c.beginPath(); c.moveTo(-30, -10); c.quadraticCurveTo(-24, -25, -6, -25); c.quadraticCurveTo(12, -25, 20, -14); c.lineTo(-30, -10); c.fillStyle = '#dbbd88'; c.fill(); oval(-14, -29, 9, 4, B, 2); oval(8, -14, 5, 5, '#2a2018', 1.6); oval(8, -14, 2.4, 2.4, '#ff7a4a', 0);
      if (g > .25) P.glow(112, -10, 6 + g * 16, '#ff6a3a', g); flash(P, 114, -10, s.act, '#ff9a5a', 38); c.restore(); c.restore();
    },
    // A heavy tank that digs its braces in, raises the long gun and lobs shells.
    siege(P, s, t) {
      const { c, poly, box, oval, line, rod } = P, A = '#5f7fb8', B = '#47628f', K = '#2e3b55', M = '#8c96a6', k = kick(s.act), g = gather(s.act), dug = s.dug, D = s.D, jolt = Math.max(0, k);
      for (const sd of [-1, 1]) { const x = sd * (52 + 22 * dug), y = -26 + 24 * dug; rod([[sd * 34, -30], [x, y - 6 * (1 - dug)]], K, 8); box(x - 13, y - 5, 26, 8, 3, M); }
      c.save(); c.translate(-jolt * 7, jolt * 1.5);
      c.beginPath(); c.roundRect(-64, -30, 128, 29, 14); P.ink('#262b36'); for (let i = 0; i < 12; i++) { const x = -58 + mod(i * 10.4 + D, 116); line([[x, -30], [x, -26]], '#59616f', 3); line([[-x, -5], [-x, -1]], '#59616f', 3); }
      for (const x of [-44, -15, 15, 44]) { oval(x, -15, 10, 10, M, 2); for (let i = 0; i < 3; i++) { const a = D / 10 + i * 2.09; line([[x, -15], [x + Math.cos(a) * 7, -15 + Math.sin(a) * 7]], '#4b525d', 2.4); } oval(x, -15, 3, 3, K, 0); }
      poly([[-70, -30], [-58, -50], [48, -50], [74, -32], [66, -26], [-66, -26]], A); poly([[-58, -50], [48, -50], [58, -43], [-62, -43]], '#86a3d4', 0); box(-46, -39, 86, 6, 2, team.main, 1.8); box(-66, -58, 18, 14, 3, B);
      c.save(); c.translate(-8, -54); const lift = -.42 * dug; c.save(); c.rotate(lift); for (const yy of [-9, 1]) { rod([[10, yy], [98 - jolt * 26, yy]], M, 7); box(84 - jolt * 26, yy - 7, 19, 13, 2, '#6f7a8b'); } if (g > .3) P.glow(100, -4, 8 + g * 14, '#ffb04a', g * .8); flash(P, 108, -4, s.act, '#ffb04a', 54); c.restore();
      poly([[-40, 4], [-34, -18], [-6, -24], [24, -14], [30, 4]], A); poly([[-34, -18], [-6, -24], [24, -14], [-30, -10]], '#86a3d4', 0); oval(-4, -6, 11, 11, B); oval(-4, -6, 5, 5, '#ffb84a', 1.8); rod([[-32, -14], [-40, -44]], '#59616f', 2); oval(-40, -45, 3, 3, '#ff6a4a', 1.4);
      c.restore(); c.restore();
      if (s.act !== null && s.act > 0 && s.act < .8) { const q = s.act / .8; c.save(); for (let i = 0; i < 7; i++) { c.globalAlpha = .5 * (1 - q); oval(-80 + i * 26 + (i - 3) * q * 14, -4 - q * 14, 9 + q * 14, 5 + q * 8, '#d8ccb4', 0); } c.restore(); }
    },
    // A flying sled with a rider at the gun.
    chariot(P, s, t) {
      const { c, poly, oval, line, rod } = P, M = '#8a7a4a', K = '#3f4250', A = '#6a6e7e', k = kick(s.act), g = gather(s.act);
      for (let i = 0; i < 5; i++) { const u = mod(t * 2.6 + i / 5, 1); c.save(); c.globalAlpha *= (1 - u) * .8; oval(-50 - u * 44, 5 + Math.sin(t * 9 + i) * 2, 8 * (1 - u * .5), 3.6 * (1 - u * .5), '#7fc8ff', 0); c.restore(); }
      P.glow(-48, 5, 24, '#7fc8ff', .8); c.save(); c.translate(-k * 5, 0);
      poly([[-50, -2], [-34, -12], [-26, 0], [30, 0], [62, -12], [46, 10], [10, 16], [-40, 14]], A); poly([[-26, 0], [30, 0], [62, -12], [40, 5], [-30, 6]], '#9297a8', 0); poly([[-46, 9], [36, 10], [30, 14], [-38, 14]], team.main, 1.6); poly([[-52, 0], [-74, -20], [-44, -10]], M); poly([[-44, 12], [-68, 26], [-28, 15]], M);
      // rider
      const lean = clamp(s.vx * s.face / 300, -.2, .35); c.save(); c.translate(-10, 0); c.rotate(lean); rod([[-6, 0], [-4, -17]], K, 7); rod([[6, 0], [2, -17]], K, 7); c.beginPath(); c.roundRect(-10, -38, 20, 24, 7); P.ink('#7a7f8e'); poly([[-9, -36], [9, -36], [5, -24], [-5, -24]], M, 1.8); oval(1, -46, 10, 10, '#7a7f8e'); c.beginPath(); c.arc(1, -47, 10, Math.PI, 0); P.ink(M); poly([[-4, -56], [2, -66], [7, -56]], M); line([[4, -46], [10, -45]], '#58b8ff', 3); rod([[4, -32], [20, -22]], '#7a7f8e', 5); c.restore();
      rod([[14, -2], [16, -20]], K, 4); rod([[8, -20], [46 - Math.max(0, k) * 8, -16]], K, 6); if (g > .3) P.glow(50, -16, 5 + g * 11, '#7fc8ff', g); flash(P, 50, -16, s.act === null ? null : s.act + .16, '#7fc8ff', 24); c.restore();
    },
    // A stubby low-flying wedge with two long guns.
    speeder(P, s, t) {
      const { c, poly, box, oval, line, rod } = P, A = '#c9ced6', B = '#98a0ac', K = '#5b636f', k = kick(s.act), g = gather(s.act);
      for (const y of [-7, 6]) { const l = 16 + s.run * 26 + Math.sin(t * 40 + y) * 4; poly([[-44, y - 4], [-44 - l, y], [-44, y + 4]], '#ffb04a', 0); poly([[-44, y - 2], [-44 - l * .5, y], [-44, y + 2]], '#fff0c0', 0); } P.glow(-48, 0, 26, '#ff9a4a', .5);
      c.save(); c.translate(-Math.max(0, k) * 3, 0); rod([[6, -11], [54, -8]], K, 3); poly([[-46, -13], [-20, -20], [22, -14], [46, -2], [44, 5], [18, 12], [-26, 15], [-46, 11]], A); poly([[-46, -13], [-20, -20], [22, -14], [46, -2], [-46, -1]], '#e6e9ee', 0); poly([[-46, 5], [44, 3], [18, 12], [-26, 15], [-46, 11]], B, 0); line([[-46, 0], [46, -1]], '#7c8490', 1.8);
      poly([[-2, -14], [4, -24], [18, -20], [26, -11], [10, -8]], '#2f4a66'); poly([[4, -21], [9, -22], [16, -12], [10, -11]], '#8fc8ec', 0); box(-48, -12, 15, 11, 3, K); box(-48, 1, 15, 11, 3, K); for (const y of [-9, -5, 4, 8]) line([[-46, y], [-36, y]], '#8a919d', 1.4);
      poly([[-28, -18], [-14, -19], [-18, 13], [-26, 14]], team.main, 1.8); rod([[6, 9], [54 - Math.max(0, k) * 6, 7]], '#7c8490', 3.4); rod([[0, 9], [20, 8]], K, 6); if (g > .4) P.glow(56, 0, 6 + g * 8, '#ff7a4a', g); flash(P, 58, 0, s.act === null ? null : s.act + .16, '#ff9a5a', 24); flash(P, 58, 0, s.act === null ? null : s.act + .02, '#ff9a5a', 20); c.restore();
    },
    // A giant eagle: beats its wings to climb, folds them to stoop, and strikes with its talons.
    eagle(P, s, t) {
      const { c, poly, oval, line, rod } = P, A = '#8a5f32', B = '#5e3d1f', L = '#c99a5a', G = '#f0c24a', dive = clamp(-s.climb / 90, 0, 1), claw = s.act !== null ? clamp(1 - Math.abs(s.act + .02) / .3, 0, 1) : 0;
      const beat = Math.sin(t * (6 + (1 - dive) * 3) + s.seed), up = lerp(beat, .75, Math.max(dive, claw)), tilt = clamp(-s.climb / 260, -.3, .45) - claw * .55;
      const wing = near => { const sx = near ? -4 : 6, y1 = -up * 44, y2 = -up * 62 - (1 - Math.abs(beat)) * 8, fold = 1 - dive * .35, col = near ? A : B; c.beginPath(); c.moveTo(sx + 16, -4); c.quadraticCurveTo(sx + 14 * fold, y1 * .8 - 8, sx - 6, y1); c.quadraticCurveTo(sx - 30 * fold, y2 - 10, sx - 66 * fold, y2 + 10); for (let i = 1; i <= 5; i++) { const q = i / 5; c.lineTo(sx - (66 - q * 40) * fold + (i % 2 ? 7 : 0), lerp(y2 + 16, 8, q) + (i % 2 ? -3 : 9)); } c.lineTo(sx - 18, 4); c.closePath(); P.ink(col); c.beginPath(); c.moveTo(sx + 10, -5); c.quadraticCurveTo(sx + 6, y1 * .8 - 3, sx - 8, y1 + 5); c.lineTo(sx - 34 * fold, y2 * .8 + 8); c.lineTo(sx - 14, 0); c.closePath(); c.fillStyle = near ? L : A; c.fill(); for (let i = 0; i < 3; i++) line([[sx - 14 - i * 12 * fold, lerp(y2 + 12, 4, .7 - i * .22)], [sx - 6 - i * 10, y1 * .75 + 6]], near ? B : '#40280f', 1.8); };
      c.save(); c.rotate(tilt); wing(0); poly([[-26, -4], [-60, -10], [-66, 0], [-62, 9], [-26, 8]], B); for (const y of [-4, 4]) line([[-32, y * .4], [-60, y]], '#40280f', 1.8);
      for (const d of [0, 1]) { const x = 2 + d * 10, a = lerp(2.5, .5, claw), fx = x + Math.cos(a) * 15, fy = 9 + Math.sin(a) * 15; rod([[x, 8], [fx, fy]], G, 4); for (const j of [-.6, 0, .6]) line([[fx, fy], [fx + Math.cos(a + j) * (7 + claw * 5), fy + Math.sin(a + j) * (7 + claw * 5)]], INK, 2.6); }
      c.beginPath(); c.ellipse(0, 0, 32, 14, -.06, 0, TAU); P.ink(A); c.beginPath(); c.ellipse(4, 5, 22, 7, 0, 0, TAU); c.fillStyle = L; c.fill(); for (let i = 0; i < 4; i++) line([[-14 + i * 9, 4], [-10 + i * 9, 8]], A, 1.8);
      line([[16, -8], [19, 8]], team.main, 4.5); c.beginPath(); c.moveTo(16, -11); c.quadraticCurveTo(28, -26, 42, -17); c.quadraticCurveTo(48, -10, 40, -3); c.quadraticCurveTo(30, 6, 18, 8); c.closePath(); P.ink('#f3ead8'); c.beginPath(); c.moveTo(43, -15); c.quadraticCurveTo(60, -13, 55, 2); c.quadraticCurveTo(50, -5, 42, -4); c.closePath(); P.ink(G); if (claw > .2) poly([[43, -4], [51, 3], [41, 2]], G, 1.8); oval(38, -12, 2.6, 2.6, INK, 0); line([[32, -18], [43, -14]], INK, 2.4); wing(1); c.restore();
    },
    // Two wolves to a spot: long loping strides, then a leap at the throat.
    wolves(P, s, t) {
      const one = (dx, dy, n) => {
        const { c, poly, oval, line, rod, knee } = P, A = n ? '#4a4652' : '#5d5866', B = n ? '#322f39' : '#413d49', L = '#8b8494', D = s.D + n * 37, STR = 104, leap = s.act !== null ? clamp(1 - Math.abs(s.act + .08) / .3, 0, 1) : 0, gal = Math.sin(D / STR * TAU) * s.run, br = Math.sin(t * 2.2 + n * 2) * (1 - s.run);
        c.save(); c.translate(dx, dy); c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(0, 1, 34, 6, 0, 0, TAU); c.fill();
        const by = -27 - Math.max(0, gal) * 6 - leap * 20 + br * .8, rot = gal * .1 - leap * .22;
        const leg = (x, off, near) => { const f = foot(D, off, STR, .34, 15, s.run), a = Math.max(s.run, 0), fx = x + f.x * .8 * a + leap * (x > 0 ? 18 : -14), fy = leap > .05 ? by + 22 - leap * 6 : f.y * a - 2, hy = by + (x > 0 ? 3 : 1) + x * rot, [kx, ky] = knee(x, hy, fx, fy, 14, 15, x > 0 ? -.7 : .8); if (leap < .05) dust(P, fx, f.fresh * 1.6, .6 * a); rod([[x, hy], [kx, ky], [fx, fy]], near ? A : B, x > 0 ? 5 : 6); oval(fx + 2, fy, 5, 3, near ? A : B, 2); };
        leg(-17, .12, 0); leg(17, .6, 0);
        c.save(); c.translate(0, by); c.rotate(rot); c.beginPath(); c.moveTo(-22, -5); c.quadraticCurveTo(-42, -13 + gal * 8, -55, -3 + gal * 12); c.quadraticCurveTo(-42, 5 + gal * 5, -22, 4); c.closePath(); P.ink(B);
        c.beginPath(); c.moveTo(-27, -5); c.quadraticCurveTo(-12, -13 - gal * 3, 8, -13); c.quadraticCurveTo(26, -15, 28, -2); c.quadraticCurveTo(24, 11, 8, 9); c.quadraticCurveTo(-6, 4, -18, 7); c.quadraticCurveTo(-31, 5, -27, -5); P.ink(A); poly([[-16, -11], [-9, -17], [-4, -12], [4, -19], [9, -13], [17, -20], [22, -11], [6, -7]], B, 0); c.beginPath(); c.ellipse(10, 6, 12, 4, 0, 0, TAU); c.fillStyle = L; c.fill();
        line([[20, -13], [25, 6]], team.main, 4.5); c.translate(30, -13 + leap * 2); c.rotate(-gal * .12 - leap * .12); const jaw = Math.max(leap, .18 + .1 * Math.sin(t * 5 + n)); poly([[-8, -8], [-5, -21], [2, -10]], A); poly([[-1, -9], [4, -20], [8, -8]], A); poly([[4, 5], [22, 5 + jaw * 9], [6, 10 + jaw * 5]], B); c.beginPath(); c.moveTo(-10, -6); c.quadraticCurveTo(-1, -14, 8, -8); c.lineTo(25, -1); c.lineTo(24, 4); c.lineTo(8, 6); c.quadraticCurveTo(-8, 9, -10, -6); P.ink(A); poly([[11, 5], [13, 10], [15, 5]], '#fff', 1); poly([[18, 5], [20, 9], [22, 4]], '#fff', 1); oval(24, -1, 2.6, 2.4, INK, 0); poly([[4, -6], [11, -3], [5, -2]], '#ffb02a', 1); c.restore();
        leg(-21, 0, 1); leg(13, .5, 1); c.restore();
      };
      one(-26, -20, 1); one(12, 8, 0);
    },
    warTroll(P, s, t) { troll(P, s, t, { skin: '#76806a', dark: '#525a49', light: '#97a188', plate: '#4a4e57', plateHi: '#6b707b', armour: 1 }); },
    caveTroll(P, s, t) { troll(P, s, t, { skin: '#8d9a94', dark: '#67736e', light: '#b0bcb6', plate: '#6a4a30', plateHi: '#8a6442', armour: 0 }); },
    // An armoured rhino with a guard on its back.
    rhino(P, s, t) {
      const { c, poly, box, oval, line, rod, knee } = P, A = '#837a72', B = '#5d554f', L = '#a59b91', G = '#e0b84a', V = '#4b3a78', STR = 112, D = s.D, gal = Math.sin(D / STR * TAU) * s.run, hit = s.act !== null && s.act > -.2 ? clamp(1 - Math.abs(s.act - .08) / .3, 0, 1) : 0, low = s.act !== null && s.act < .1 ? clamp(1 + s.act / .7, 0, 1) : 0, by = -46 - Math.max(0, gal) * 5 + Math.sin(t * 2 + s.seed) * (1 - s.run);
      const leg = (x, off, near) => { const f = foot(D, off, STR, .4, 14, s.run), fx = x + f.x * .72 * s.run, fy = f.y * s.run - 4, hy = by + 12, [kx, ky] = knee(x, hy, fx, fy, 18, 19, x > 0 ? -.6 : .6); dust(P, fx, f.fresh * 1.3, 1.1 * s.run); rod([[x, hy], [kx, ky], [fx, fy]], near ? A : B, 13); box(fx - 9, fy - 3, 18, 8, 3, near ? B : '#443e39', 2.2); };
      leg(-36, .1, 0); leg(34, .6, 0); c.save(); c.translate(0, by); c.rotate(gal * .05 + low * .05 - hit * .1);
      rod([[-54, -8], [-66, 2 + gal * 6], [-64, 10 + gal * 8]], A, 4); c.beginPath(); c.moveTo(-56, -4); c.quadraticCurveTo(-52, -31, -18, -28); c.quadraticCurveTo(8, -24, 30, -34); c.quadraticCurveTo(54, -30, 52, -4); c.quadraticCurveTo(50, 22, 20, 20); c.lineTo(-34, 20); c.quadraticCurveTo(-58, 18, -56, -4); P.ink(A); c.beginPath(); c.ellipse(-2, 14, 42, 7, 0, 0, TAU); c.fillStyle = B; c.fill(); line([[-46, -12], [-42, 8]], B, 2.4); line([[-38, 12], [-26, 14]], L, 2);
      // riding cloth and plates
      poly([[-26, -28], [18, -28], [22, 8], [-28, 8]], V); line([[-27, 2], [21, 2]], G, 4); line([[-25, -6], [20, -6]], team.main, 5); poly([[20, -34], [46, -34], [54, -14], [40, 4], [24, -4]], '#b9bfca'); poly([[20, -34], [46, -34], [50, -24], [22, -22]], '#dfe3ea', 0); oval(36, -14, 5, 5, G, 1.8);
      // rider
      c.save(); c.translate(-4, -28 - Math.max(0, -gal) * 3); c.rotate(.12 * s.run + low * .12); c.beginPath(); c.roundRect(-9, -25, 18, 25, 7); P.ink('#b3262b'); line([[-9, -7], [9, -7]], G, 4); oval(2, -34, 10, 10, '#7a4c30'); line([[-6, -38], [9, -38]], G, 3); oval(7, -33, 1.7, 2, INK, 0); rod([[-20, -20], [58, -10 + low * 8]], '#6b4a2e', 3); poly([[58, -15 + low * 8], [74, -8 + low * 8], [58, -5 + low * 8]], '#dfe3ea', 2); rod([[3, -18], [15, -14 + low * 3]], '#7a4c30', 5); rod([[0, -2], [7, 12]], '#2a2024', 7); c.restore();
      c.save(); c.translate(50, -14); c.rotate(low * .32 - hit * .75 + gal * -.05); poly([[-4, -14], [-6, -27], [5, -18]], A); c.beginPath(); c.moveTo(-8, -14); c.quadraticCurveTo(10, -22, 24, -9); c.quadraticCurveTo(42, -4, 44, 8); c.quadraticCurveTo(38, 18, 18, 15); c.quadraticCurveTo(0, 16, -8, 10); c.closePath(); P.ink(A); poly([[-4, -15], [16, -17], [28, -7], [12, -2], [-6, -2]], '#b9bfca', 2); c.beginPath(); c.moveTo(28, -7); c.quadraticCurveTo(44, -14, 50, -34); c.quadraticCurveTo(56, -10, 42, 1); c.closePath(); P.ink('#efe6cf'); poly([[16, -13], [22, -24], [27, -9]], '#efe6cf', 2); oval(13, 2, 2.4, 2.4, INK, 0); line([[8, -3], [17, -1]], INK, 2.2); line([[30, 12], [39, 11]], B, 2); c.restore(); c.restore();
      leg(-42, 0, 1); leg(26, .5, 1);
      if (s.run > .8 && s.act !== null && s.act < 0) for (let i = 0; i < 4; i++) { c.save(); c.globalAlpha *= .35; line([[-70 - i * 9, -18 - i * 13], [-102 - i * 13, -18 - i * 13]], '#fff', 3); c.restore(); }
    },
    // A living bomb: a swollen sac that tucks in and rolls.
    bomb(P, s, t) {
      const { c, poly, oval, line } = P, roll = s.act !== null || Math.abs(s.vx) > 60, near = s.act !== null ? clamp(1 + s.act / .5, 0, 1) : 0, R = 17 * (1 + near * .25 + Math.sin(t * (4 + near * 26) + s.seed) * .05), hop = roll ? Math.abs(Math.sin(t * 13 + s.seed)) * 7 : 0;
      c.save(); c.translate(0, -R - 1 - hop); P.glow(0, 0, R * 2.2, '#a8ff4a', .35 + near * .5); if (roll) c.rotate(s.D / 17);
      else for (const x of [-12, -4, 6, 14]) line([[x * .7, 8], [x * 1.25, R + 1]], INK, 5), line([[x * .7, 8], [x * 1.25, R]], '#7a4a3a', 2.6);
      oval(0, 0, R, R, '#7fc93a'); c.beginPath(); c.arc(0, 0, R - 2, .5, 2.8); c.lineWidth = 5; c.strokeStyle = '#4f8f22'; c.stroke(); for (const [x, y, r] of [[-7, -6, 5], [6, -8, 3.6], [8, 4, 4.4], [-5, 7, 3.4]]) oval(x, y, r, r, near > .5 ? '#f6ffb0' : '#d2f07a', 1.4);
      for (let i = 0; i < 5; i++) { const a = -2.5 + i * .46; poly([[Math.cos(a - .14) * R, Math.sin(a - .14) * R], [Math.cos(a) * (R + 9), Math.sin(a) * (R + 9)], [Math.cos(a + .14) * R, Math.sin(a + .14) * R]], '#8a4a3a', 1.8); }
      if (!roll) { oval(R - 1, 3, 7, 6, '#8a4a3a', 2); oval(R + 2, 1, 1.8, 1.8, '#ffd84a', 0); line([[R - 2, 7], [R + 5, 6]], INK, 1.8); } line([[-9, 1], [2, 4]], team.main, 3); c.restore();
      if (roll) for (let i = 1; i < 4; i++) { c.save(); c.globalAlpha *= .4 / i; oval(-i * 15 * Math.sign(s.vx * s.face || 1), -R, R * (1 - i * .16), R * (1 - i * .16), '#a8ff4a', 0); c.restore(); }
    },
    // A great marsh beast carrying the shield projector.
    bearer(P, s, t) {
      const { c, poly, oval, line, rod, knee, box } = P, A = '#6f8a5a', B = '#4d6340', L = '#a7b886', STR = 70, br = Math.sin(t * 1.5) * 1.5, by = -58 + br, hum = .6 + .4 * Math.sin(t * 5);
      const leg = (x, off, near) => { const f = foot(s.D, off, STR, .68, 14, s.run), fx = x + f.x * s.run, fy = f.y - 5, [kx, ky] = knee(x, by + 18, fx, fy, 23, 23, x > 0 ? -.5 : .5); dust(P, fx, f.fresh, s.run); rod([[x, by + 18], [kx, ky], [fx, fy]], near ? A : B, 15); oval(fx + 3, fy + 1, 12, 5, near ? A : B, 2.2); };
      leg(-32, .5, 0); leg(38, 0, 0); c.beginPath(); c.moveTo(-52, by); c.quadraticCurveTo(-92, by + 6, -104, by + 40 + Math.sin(t * 1.7) * 5); c.quadraticCurveTo(-74, by + 30, -46, by + 22); c.closePath(); P.ink(A);
      c.beginPath(); c.moveTo(-60, by + 4); c.quadraticCurveTo(-54, by - 26, -4, by - 26); c.quadraticCurveTo(48, by - 28, 58, by - 4); c.quadraticCurveTo(60, by + 28, 8, by + 30); c.quadraticCurveTo(-56, by + 32, -60, by + 4); P.ink(A); c.beginPath(); c.ellipse(4, by + 20, 48, 9, 0, 0, TAU); c.fillStyle = L; c.fill(); for (const [x, y] of [[-40, -6], [-46, 6], [44, -4], [36, 8], [-34, 10]]) oval(x, by + y, 4, 3, B, 0);
      poly([[-32, by - 25], [32, by - 25], [36, by + 8], [-36, by + 8]], '#b98a4a'); line([[-35, by + 1], [35, by + 1]], team.main, 5); line([[-34, by - 14], [34, by - 14]], '#e0b84a', 3);
      box(-27, by - 38, 54, 13, 4, '#8a6a3a'); c.beginPath(); c.ellipse(0, by - 40, 25, 9, 0, 0, TAU); P.ink('#d8c08a'); P.glow(0, by - 48, 34, '#7fd8ff', hum); oval(0, by - 46, 11, 11, '#bff0ff', 2.2); oval(-3, by - 50, 3.4, 3.4, '#fff', 0); for (const d of [-1, 1]) rod([[d * 21, by - 41], [d * 25, by - 58], [d * 15, by - 68]], '#8a6a3a', 4);
      for (let i = 0; i < 3; i++) { const u = mod(t * .8 + i / 3, 1); c.save(); c.globalAlpha *= (1 - u) * .8; c.beginPath(); c.ellipse(0, by - 56 - u * 36, 8 + u * 20, 3 + u * 6, 0, 0, TAU); c.lineWidth = 2.4; c.strokeStyle = '#a8e8ff'; c.stroke(); c.restore(); }
      const nod = Math.sin(t * 1.1) * 3; rod([[50, by - 2], [72, by - 26 + nod * .5], [84, by - 34 + nod]], A, 19); c.save(); c.translate(90, by - 38 + nod); c.beginPath(); c.moveTo(-14, -6); c.quadraticCurveTo(-4, -20, 12, -14); c.quadraticCurveTo(34, -8, 33, 3); c.quadraticCurveTo(24, 13, 0, 11); c.quadraticCurveTo(-16, 10, -14, -6); P.ink(A); c.beginPath(); c.moveTo(4, 7); c.quadraticCurveTo(20, 8, 31, 3); c.lineWidth = 2.2; c.strokeStyle = B; c.stroke(); oval(2, -13, 6, 6, L, 2); oval(3.5, -13, 2.6, 2.6, INK, 0); poly([[-12, -4], [-28, 14], [-10, 9]], B); c.restore();
      leg(-42, 0, 1); leg(28, .5, 1);
    },
  };
  // A hulking two-legged brute. `L.armour`: plates and an iron hammer; without: a loincloth, a broken chain and a club.
  function troll(P, s, t, L) {
    const { c, poly, box, oval, line, rod, knee } = P, STR = 76, k = Math.sin(s.D / STR * TAU) * s.run, a = s.act, br = Math.sin(t * 1.9 + s.seed) * 1.6 * (1 - s.run);
    // Up over the head, a beat of hang time, then down through the target.
    const lift = a === null ? 0 : a < -.13 ? ease(clamp((a + .8) / .5, 0, 1)) : a < 0 ? 1 - (a + .13) / .13 : 0, down = a === null || a < -.13 ? 0 : a < 0 ? (a + .13) / .13 : a < .45 ? 1 : 1 - ease(clamp((a - .45) / .4, 0, 1));
    const lean = .12 + s.run * .1 - lift * .3 + down * .24, by = -52 - Math.abs(k) * 4 + down * 7;
    const leg = (off, near) => { const f = foot(s.D, off, STR, .56, 17, s.run), hx = near ? 5 : -7, fx = f.x * Math.max(.0, s.run) + (near ? 15 : -17) * (1 - s.run * .75), fy = f.y - 5, [kx, ky] = knee(hx, by + 4, fx, fy, 25, 25, -.9), col = near ? L.skin : L.dark; dust(P, fx, f.fresh, 1.1 * s.run); rod([[hx, by + 4], [kx, ky], [fx, fy]], col, 16); if (L.armour) oval(kx, ky, 9, 9, near ? L.plateHi : L.plate, 2.2); box(fx - 11, fy - 4, 27, 10, 5, col); for (const j of [7, 12]) line([[fx + j, fy + 1], [fx + j, fy + 5]], INK, 1.8); };
    leg(.5, 0); c.save(); c.translate(-4, by); c.rotate(lean);
    const shY = -46 + br, ang = lift ? lerp(1.15, -2.25, lift) : down ? lerp(-2.25, .3, down) : 1.15 - k * .35;
    const arm = near => { const sx = near ? 6 : 16, len = 30, a1 = ang + (near ? .12 : -.08), ex = sx + Math.cos(a1) * len, ey = shY + Math.sin(a1) * len, a2 = a1 - .75 + down * .6, hx = ex + Math.cos(a2) * 28, hy = ey + Math.sin(a2) * 28; return { sx, ex, ey, hx, hy, a2, near }; };
    const far = arm(0), nr = arm(1);
    const drawArm = q => { rod([[q.sx, shY], [q.ex, q.ey], [q.hx, q.hy]], q.near ? L.skin : L.dark, 14); if (L.armour) { const mx = (q.ex + q.hx) / 2, my = (q.ey + q.hy) / 2; c.save(); c.translate(mx, my); c.rotate(q.a2); box(-9, -10, 18, 20, 4, q.near ? L.plateHi : L.plate, 2.2); c.restore(); } oval(q.hx, q.hy, 10, 10, q.near ? L.skin : L.dark); };
    drawArm(far);
    // body
    c.beginPath(); c.moveTo(-24, 6); c.quadraticCurveTo(-42, -30, -20, -56 + br); c.quadraticCurveTo(4, -72 + br, 26, -52 + br); c.quadraticCurveTo(38, -26, 25, 6); c.closePath(); P.ink(L.skin); c.beginPath(); c.ellipse(11, -15, 17, 17, .1, 0, TAU); c.fillStyle = L.light; c.fill(); line([[11, -4], [11, -8]], L.dark, 2); for (const [x, y] of [[-24, -30], [-20, -42], [-26, -18]]) oval(x, y, 3.4, 2.6, L.dark, 0);
    if (L.armour) { poly([[-29, -48], [-4, -64], [24, -52], [31, -26], [8, -18], [-26, -22]], L.plate); poly([[-29, -48], [-4, -64], [24, -52], [2, -46]], L.plateHi, 0); line([[2, -46], [6, -19]], INK, 2); for (const [x, y] of [[-20, -30], [18, -32], [-12, -44]]) oval(x, y, 2, 2, '#9aa0aa', 0); poly([[-27, 0], [27, -3], [23, 18], [6, 12], [-6, 20], [-22, 14]], '#3a3230'); } else { poly([[-26, -1], [27, -4], [20, 20], [4, 11], [-8, 21], [-20, 12]], L.plate); }
    line([[-27, 1], [27, -2]], team.main, 6);
    // head, low and forward
    c.save(); c.translate(27, -58 + br * 1.4 - lift * 3); c.rotate(-lean * .7 - lift * .15); poly([[-13, -6], [-25, -14], [-14, 5]], L.skin, 2.2); const roar = Math.max(lift, down > .5 ? .7 : .12); c.beginPath(); c.roundRect(-10, 2, 27, 12 + roar * 8, 6); P.ink(L.dark); c.beginPath(); c.roundRect(-3, 5, 18, 3 + roar * 9, 3); c.fillStyle = '#5a1f1c'; c.fill(); c.beginPath(); c.moveTo(-15, 4); c.quadraticCurveTo(-18, -19, 2, -20); c.quadraticCurveTo(20, -18, 19, -4); c.lineTo(23, 2); c.lineTo(17, 6); c.closePath(); P.ink(L.skin); for (const x of [2, 13]) poly([[x - 2.6, 14 + roar * 7], [x, 3 + roar * 5], [x + 2.6, 14 + roar * 7]], '#efe6cf', 1.6);
    if (L.armour) { poly([[-16, -4], [-15, -20], [3, -27], [19, -17], [20, -8]], L.plate); poly([[-15, -20], [3, -27], [19, -17], [1, -16]], L.plateHi, 0); poly([[-2, -25], [3, -39], [8, -24]], '#c9c4b4', 2); } else line([[0, -11], [17, -9]], INK, 3); oval(10, -4, 2.8, 2.8, L.armour ? '#ff8a3a' : '#f2e6a0', 1.2); line([[4, -8], [17, -6]], INK, 2.6); c.restore();
    if (!L.armour) { oval(6, -49, 20, 6, '#4b4f58', 2.2, .2); for (let i = 0; i < 4; i++) oval(20 + Math.sin(t * 4 + i * .5 - s.run) * 2 - s.run * i * 3, -38 + i * 8, 3.6, 4.6, '#7a808a', 2); }
    // weapon in both hands
    const wa = lerp(ang - .3, ang - .22, down) - (lift || down ? .12 : .95); c.save(); c.translate(nr.hx, nr.hy); c.rotate(wa); if (L.armour) { rod([[-20, 0], [52, 0]], '#5a4028', 6); box(44, -21, 27, 42, 4, L.plate); box(48, -17, 9, 34, 2, L.plateHi, 0); for (const y of [-14, 0, 14]) poly([[71, y - 5], [81, y], [71, y + 5]], '#9aa0aa', 2); } else { poly([[-14, -4], [30, -7], [66, -13], [74, 0], [66, 13], [30, 7], [-14, 4]], '#6b4a2e'); line([[14, -1], [58, -4]], '#8f6640', 2.4); for (const [x, y] of [[48, -11], [62, 9], [40, 8]]) poly([[x - 4, y], [x, y + Math.sign(y) * 9], [x + 4, y]], '#b8bcc4', 1.8); } c.restore();
    drawArm(nr); if (L.armour) { oval(-2, shY - 2, 17, 13, L.plateHi, 2.4, -.3); poly([[-8, shY - 12], [-6, shY - 27], [3, shY - 14]], '#c9c4b4', 2); }
    if (down > .05 && down < 1) { c.save(); c.globalAlpha *= .6; c.beginPath(); c.arc(8, shY, 96, -1.9, -1.9 + down * 2.5); c.lineWidth = 12; c.strokeStyle = '#fff'; c.stroke(); c.restore(); }
    c.restore(); leg(0, 1);
  }

  function draw(c, u, s, t, colours) {
    if (!s.show) return;
    team = colours; s.seed = u.seed; const P = pen(c), p = u.piece;
    if (s.aim) { const [mx, my] = p.at[0]; s.aimA = Math.atan2(s.aim.y - (s.y + my), Math.abs(s.aim.x - (s.x + s.face * mx))); }
    c.save(); c.lineJoin = 'round'; c.lineCap = 'round'; c.translate(s.x, s.y);
    // shadow, softer and smaller the higher it flies
    if (p.art !== 'wolves') { const w = { fourLegs: 92, knuckle: 98, twoLegs: 36, spider: 62, hover: 88, siege: 84, rhino: 68, bearer: 84, bomb: 17 }[p.art] || 44; c.fillStyle = 'rgba(0,0,0,' + (p.move === 'fly' ? .26 - s.alt / 900 : .3) + ')'; c.beginPath(); c.ellipse(0, 2, w * (p.move === 'fly' ? 1 - s.alt / 420 : 1), w * .17 + 3, 0, 0, TAU); c.fill(); }
    if (p.move === 'fly') { c.translate(0, -s.alt); c.scale(s.face * s.turn, 1); const bank = clamp(-s.climb / 420, -.35, .35) + (p.art === 'eagle' ? 0 : clamp(s.vy / 700, -.2, .2)); if (p.art !== 'eagle') c.rotate(bank); }
    else c.scale(s.face * s.turn, 1);
    if (p.size) c.scale(p.size, p.size);
    ART[p.art](P, s, t);
    c.restore();
  }

  // ------------------------------------------------------------ what they fire
  // Where the shot leaves the piece, on the field.
  const muzzle = (u, s, j = 0) => { const at = (u.piece.at || [[20, -20]]), [x, y] = at[j % at.length]; return { x: s.x + s.face * x, y: s.y - s.alt + y }; };
  function drawShots(c, u, t, stateAt) {
    const p = u.piece; if (!p.shot) return;
    const [kind, T, col] = p.shot, list = u.shots.length ? u.shots : u.runs.filter(r => r.hit);
    const P = pen(c);
    for (const k of list) {
      const t0 = k.ti - T, n = kind === 'bolts' ? (p.move === 'fly' ? 4 : 2) : 1; if (t < t0 - .5 || t > k.ti + .5) continue;
      c.save(); c.lineCap = 'round';
      for (let j = 0; j < n; j++) {
        // The last bolt is the one that lands as the engine's blow does; the ones before it lead up to it.
        const wait = p.move === 'fly' ? (j - n + 1) * .1 : j * .16, a = t0 + wait, q = (t - a) / T; if (q < 0) continue;
        const m = muzzle(u, stateAt(a), j), tx = (k.gx ?? k.x) + (j - (n - 1) / 2) * (p.move === 'fly' ? 34 : 26) * u.dir, ty = k.y + (hash(k.seed + j) - .5) * 26;
        if (kind === 'beam') { const v = (t - a) / .34; if (v > 1) continue; const w = 16 * Math.sin(Math.min(1, v * 1.6) * Math.PI * .5) * (1 - v * v); for (const [ww, cc, al] of [[w * 2.4, col, .35], [w * 1.2, col, .9], [w * .5, '#fff', 1]]) { c.globalAlpha = al; P.line([[m.x, m.y], [lerp(m.x, tx, clamp(q, 0, 1)), lerp(m.y, ty, clamp(q, 0, 1))]], cc, Math.max(.5, ww)); } continue; }
        if (q > 1) { if (kind === 'bolts' && (p.move === 'fly' ? j < n - 1 : j > 0)) { const v = (q - 1) * T / .3; if (v < 1) { c.globalAlpha = 1 - v; P.oval(tx, ty, 6 + v * 20, 5 + v * 14, '#ffb347', 0); P.oval(tx, ty, 3 + v * 9, 3 + v * 7, '#fff3c4', 0); } } continue; }
        if (kind === 'bolts') { const len = 46, d = Math.hypot(tx - m.x, ty - m.y) || 1, b = clamp(q - len / d, 0, 1), A = [lerp(m.x, tx, b), lerp(m.y, ty, b)], B = [lerp(m.x, tx, q), lerp(m.y, ty, q)]; c.globalAlpha = .4; P.line([A, B], col, 13); c.globalAlpha = 1; P.line([A, B], col, 6.5); P.line([A, B], '#fff2e8', 2.4); }
        else if (kind === 'orb') { const x = lerp(m.x, tx, q), y = lerp(m.y, ty, q) - Math.sin(q * Math.PI) * 26; for (let i = 5; i > 0; i--) { const r = Math.max(0, q - i * .05); c.globalAlpha = .3 * (1 - i / 6); P.oval(lerp(m.x, tx, r), lerp(m.y, ty, r) - Math.sin(r * Math.PI) * 26, 13 - i, 11 - i, col, 0); } c.globalAlpha = 1; P.glow(x, y, 34, col); P.oval(x, y, 12, 10, '#d8f6ff', 0); for (let i = 0; i < 3; i++) { const g = t * 16 + i * 2.1; P.line([[x + Math.cos(g) * 9, y + Math.sin(g) * 8], [x + Math.cos(g + .8) * 20, y + Math.sin(g + .8) * 16]], '#a8ecff', 2); } }
        else { const up = 190, at = r => [lerp(m.x, tx, r), lerp(m.y, ty, r) - Math.sin(r * Math.PI) * up], [x, y] = at(q), [xb, yb] = at(Math.max(0, q - .03)); for (let i = 1; i < 9; i++) { const r = q - i * .035; if (r < 0) break; const [sx, sy] = at(r); c.globalAlpha = .4 * (1 - i / 9); P.oval(sx, sy, 5 + i * 1.2, 5 + i * 1.2, '#c9c2b4', 0); } c.globalAlpha = 1; c.save(); c.translate(x, y); c.rotate(Math.atan2(y - yb, x - xb)); P.glow(-10, 0, 20, '#ffb04a'); P.poly([[-13, -6], [5, -6], [15, 0], [5, 6], [-13, 6]], '#8c96a6'); P.line([[-6, -5], [-6, 5]], '#ffb04a', 3); c.restore(); c.globalAlpha = .35 * q; P.oval(tx, ty, 34 * q, 11 * q, '#000', 0); }
      }
      c.restore();
    }
  }
  // k: the strike { t, x, y, seed, unit }. Dirt, fire and light go up and come down in arcs.
  function drawImpact(c, k, t, piece, dir) {
    const v = t - k.t; if (v < 0 || v > 1.3) return;
    const P = pen(c), { x, y } = k, big = piece.big ? 1.45 : 1, q = v / 1.3, hit = piece.hit;
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    const bits = (n, col, sp, up, size, life = .95) => { const f = v / life; if (f > 1) return; for (let j = 0; j < n; j++) { const a = hash(k.seed * 7 + j) * TAU, r = (30 + hash(k.seed * 11 + j * 3) * sp) * out(f) * big; c.globalAlpha = 1 - f * f; const s = size * (.6 + hash(j * 5 + k.seed) * .8) * (1 - f * .4); P.oval(x + Math.cos(a) * r + dir * 26 * f, y + Math.sin(a) * r * .4 - Math.sin(f * Math.PI) * up * (.4 + hash(j + k.seed * 3)) * big, s, s, col[j % col.length], size > 3.4 ? 1.2 : 0); } };
    const ring = (col, R, w, life = .5) => { const f = v / life; if (f > 1) return; c.globalAlpha = 1 - f; c.beginPath(); c.ellipse(x, y, R * out(f) * big, R * .42 * out(f) * big, 0, 0, TAU); c.lineWidth = w * (1 - f) + 1; c.strokeStyle = col; c.stroke(); };
    const smoke = (n, col, R, rise, a = .5) => { for (let j = 0; j < n; j++) { const g = hash(k.seed + j * 13) * TAU, r = R * (.3 + hash(j * 3 + k.seed) * .7) * out(q); c.globalAlpha = a * (1 - q); P.oval(x + Math.cos(g) * r * big, y + Math.sin(g) * r * .35 - q * rise * (.5 + hash(j) * .8), (9 + q * 20) * big, (7 + q * 16) * big, col, 0); } };
    const spike = (cols, R, life) => { const f = v / life; if (f > 1) return; cols.forEach((col, i) => { c.globalAlpha = 1 - f * f; c.fillStyle = col; c.beginPath(); for (let j = 0; j < 22; j++) { const a = j * Math.PI / 11 + hash(k.seed) * 3, r = R * (1 - i * .28) * (j % 2 ? .5 : .85 + hash(k.seed + j) * .4) * (.45 + .55 * out(f)) * big; c.lineTo(x + Math.cos(a) * r, y - 12 * big + Math.sin(a) * r * .8); } c.closePath(); c.fill(); }); };
    if (hit === 'blast' || hit === 'strafe') { const R = hit === 'strafe' ? 34 : 50; smoke(8, '#3a332e', R * 1.2, 46); ring('#ffe0a8', R * 2.2, 7); P.glow(x, y - 10, R * 2.2 * big, '#ff9a3a', 1 - v / .45); spike(['#ff6a2a', '#ffb347', '#fff6d8'], R, .34); bits(16, ['#ffb347', '#fff0b0', '#6b5236'], 78, 84, 4); }
    else if (hit === 'plasma') { ring('#8fdcff', 104, 7); ring('#ffffff', 66, 4, .35); P.glow(x, y - 8, 88, '#58c8ff', 1 - v / .5); spike(['#3fa8ff', '#a8ecff', '#fff'], 40, .32); for (let j = 0; j < 6 && v < .5; j++) { const a = j * 1.05 + Math.floor(v * 18), r = 30 + hash(j + Math.floor(v * 18)) * 34; c.globalAlpha = 1 - v / .5; P.line([[x + Math.cos(a) * 10, y - 6 + Math.sin(a) * 5], [x + Math.cos(a + .3) * r * .6, y - 6 + Math.sin(a + .3) * r * .3], [x + Math.cos(a) * r, y - 6 + Math.sin(a) * r * .5]], '#d8f6ff', 2.4); } bits(12, ['#a8ecff', '#fff'], 66, 60, 3); }
    else if (hit === 'acid') { const f = clamp(v / .5, 0, 1); c.globalAlpha = .75 * (1 - q); P.oval(x, y, 66 * out(f), 24 * out(f), '#6fbf2a', 0); c.globalAlpha = .9 * (1 - q); P.oval(x, y, 48 * out(f), 16 * out(f), '#a8e23a', 0); P.glow(x, y - 8, 90, '#b8ff4a', 1 - v / .5); spike(['#5a9a22', '#a8e23a', '#f2ffc0'], 46, .3); bits(20, ['#a8e23a', '#6fbf2a', '#e0ff8a'], 84, 78, 5); for (let j = 0; j < 7; j++) { const u = mod(v * 1.6 + j / 7, 1); c.globalAlpha = (1 - q) * (1 - u); P.oval(x + (hash(j + k.seed) - .5) * 90, y - u * 26, 3 + u * 4, 3 + u * 4, '#dcff9a', 0); } }
    else if (hit === 'slam') { smoke(9, '#cbb894', 84, 18, .6); ring('#f2e6cc', 112, 8); spike(['#c9a877', '#fff6d8'], 38, .22); bits(15, ['#7a6248', '#9a8060', '#5a4632'], 82, 74, 5); }
    else if (hit === 'gore') { smoke(8, '#cbb894', 70, 16, .6); spike(['#ffd98a', '#fff'], 44, .24); bits(12, ['#9a8060', '#cbb894'], 72, 60, 4); for (let j = 0; j < 5 && v < .3; j++) { c.globalAlpha = 1 - v / .3; P.line([[x + dir * (10 + v * 200), y - 34 + j * 15], [x + dir * (48 + v * 300), y - 40 + j * 18]], '#fff', 3.6); } }
    else { smoke(6, '#cbb894', 54, 14, .5); const f = v / .32; if (f < 1) for (let j = -1; j <= 1; j++) { c.globalAlpha = 1 - f; c.beginPath(); c.moveTo(x - dir * 30 + j * 15, y - 44); c.quadraticCurveTo(x + dir * 18 + j * 15, y - 24, x + dir * (24 * out(f)) + j * 13, y + 14 * out(f)); c.lineWidth = 7 * (1 - f) + 2; c.strokeStyle = '#fff'; c.stroke(); } bits(12, piece.art === 'eagle' ? ['#8a5f32', '#f3ead8', '#c99a5a'] : ['#9a8060', '#cbb894'], 62, 58, 3.6); }
    c.restore();
  }
  // The energy dome: a curved skin of cells that lights up where a shot was turned. hits: [{ t, y }]
  function drawDome(c, x, y, rx, ry, t, hits, dir) {
    let lit = 0, at = null; for (const h of hits) { const v = t - h.t; if (v > -.12 && v < .8) { const q = v < 0 ? 1 + v / .12 : 1 - v / .8; if (q > lit) { lit = q; at = h; } } }
    c.save(); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); const g = c.createRadialGradient(x - dir * rx * .2, y - ry * .3, rx * .2, x, y, ry); g.addColorStop(0, 'rgba(160,225,255,.03)'); g.addColorStop(.75, 'rgba(110,200,255,' + (.10 + lit * .12) + ')'); g.addColorStop(1, 'rgba(120,215,255,' + (.34 + lit * .3) + ')'); c.fillStyle = g; c.fill();
    c.save(); c.clip(); c.strokeStyle = '#d6f4ff'; c.lineWidth = 1.5; const R = 34, h = R * Math.sqrt(3);
    for (let i = -8; i <= 8; i++) for (let j = -9; j <= 9; j++) {
      const px = x + i * R * 1.5, py = y + j * h + (i % 2 ? h / 2 : 0), n = Math.hypot((px - x) / rx, (py - y) / ry); if (n > 1.1) continue;
      const wave = at ? Math.max(0, 1 - Math.abs(Math.hypot(px - (x + dir * rx * .9), py - at.y) - (t - at.t + .1) * 520) / 90) * lit : 0, a = clamp(Math.pow(n, 5) * .28 + .04 + .05 * Math.sin(t * 1.6 + i * .8 + j * .6) + wave * .9, 0, 1); if (a < .03) continue;
      c.globalAlpha = a; c.beginPath(); for (let k = 0; k < 6; k++) { const q = k * Math.PI / 3; c.lineTo(px + Math.cos(q) * R * .94, py + Math.sin(q) * R * .94); } c.closePath(); c.stroke(); if (wave > .3) { c.globalAlpha = wave * .3; c.fillStyle = '#e8fbff'; c.fill(); }
    }
    c.restore(); c.globalAlpha = .75 + lit * .25; c.lineWidth = 3 + lit * 3; c.strokeStyle = '#bfeaff'; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.stroke(); c.globalAlpha = .7; c.lineWidth = 6; c.strokeStyle = '#fff'; c.beginPath(); c.ellipse(x, y, rx - 14, ry - 18, 0, Math.PI * 1.15, Math.PI * 1.4); c.stroke();
    if (at) { const px = x + dir * rx * Math.sqrt(Math.max(0, 1 - Math.pow((at.y - y) / ry, 2))), v = Math.max(0, t - at.t); c.globalAlpha = lit; for (const r of [14, 30, 46]) { c.lineWidth = 3; c.beginPath(); c.ellipse(px, at.y, (r + v * 60) * .5, r + v * 60, 0, 0, TAU); c.stroke(); } }
    c.restore();
  }

  const api = { PIECES, pieceOf, plan, state, draw, drawShots, drawImpact, drawDome, strikeTime };
  if (root) root.DA_SUPPORT_ART = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
