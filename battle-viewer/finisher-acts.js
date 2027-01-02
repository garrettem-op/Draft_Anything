/* Battle Viewer: how the signature finishers are acted out.
 *
 * Presentation only, and a pure function of time: play(stage, s) draws one moment of a finisher, so it can be
 * sought like everything else. Who does which finisher, and against whom, is the table in finishers.js.
 *
 * The stage is drawn from the attacker's side: x runs from the attacker (x = -G) to the victim (x = +G), the ground
 * is y = 0, up is negative, and a normal figure is 100 tall. The viewer mirrors it for the other team.
 *
 * ACTS[name] = { dur, ko, hits, draw(S, p) }
 *   dur   seconds the act takes, ko the moment the engine's knockout lands (nothing is lost before that)
 *   hits  [[time, cue kind, style, impact]] for the sounds
 *   draw  draws both figures and everything round them at S.s seconds, p = the options of the table line
 * dur, ko and hits may be functions of p.
 *
 * Tone: toys in a cartoon. Nobody bleeds; figures freeze, flatten, pop apart, turn to dust and are whole again after.
 */
(function (root) {
  'use strict';
  const pick = (name, file) => (root && root[name]) || (typeof module !== 'undefined' && module.exports && typeof require === 'function' ? require(file) : null);
  const AV = pick('DA_AVATARS', './avatars.js'), MOVES = pick('DA_BATTLE_MOVES', './moves.js');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, TAU = Math.PI * 2;
  const smooth = k => k * k * (3 - 2 * k), out = k => 1 - (1 - k) * (1 - k), pulse = k => Math.sin(clamp(k, 0, 1) * Math.PI);
  function hash(n) {
    n = (n ^ 61) ^ (n >>> 16); n = (n + (n << 3)) | 0; n ^= n >>> 4; n = Math.imul(n, 0x27d4eb2d); n ^= n >>> 15;
    return (n >>> 0) / 4294967296;
  }
  const G = 72; // half the distance between the two marks

  // ------------------------------------------------------------ poses the finishers need on top of the fighting ones
  const base = MOVES.POSES.guard, pose = o => ({ ...base, ...o });
  const P = {
    ...MOVES.POSES,
    stand: pose({ af: [80, 92], ab: [100, 88], lf: [84, 90], lb: [96, 90], leg: 13, lean: 0 }),
    dazed: pose({ af: [70, 100], ab: [112, 84], lf: [74, 100], lb: [112, 84], lean: .1 }),
    neck: pose({ af: [-24, -150], ab: [-156, -30], lf: [70, 112], lb: [108, 76], lean: -.1 }),
    kick: pose({ af: [-24, -150], ab: [-156, -30], lf: [40, 90], lb: [130, 120], lean: .06 }),
    limp: pose({ af: [80, 96], ab: [100, 86], lf: [84, 100], lb: [96, 82], lean: .18 }),
    kneel: pose({ af: [74, 96], ab: [104, 88], lf: [8, 96], lb: [96, 178], lean: .1 }),
    beg: pose({ af: [-20, -110], ab: [-160, -70], lf: [70, 176], lb: [100, 178], lean: .08 }),
    armsUp: pose({ af: [-70, -84], ab: [-110, -96], reach: [1.35, 1.35, 1, 1], lf: [70, 96], lb: [112, 88] }),
    point: pose({ af: [-8, -8], ab: [100, 84], reach: [1.35, 1, 1, 1], lf: [76, 92], lb: [106, 90], leg: 14 }),
    fist: pose({ af: [-50, -80], ab: [104, 88], reach: [1.15, 1, 1, 1], lf: [76, 92], lb: [106, 90], leg: 14 }),
    shove: pose({ lean: .3, x: 14, af: [-4, -4], ab: [-2, -2], reach: [1.4, 1.8, 1, 1], lf: [36, 98], lb: [142, 128] }),
    hug: pose({ lean: .1, af: [-10, 20], ab: [0, 14], reach: [1.2, 1.5, 1, 1], lf: [66, 96], lb: [118, 92] }),
    star: pose({ af: [-40, -40], ab: [-140, -140], lf: [55, 55], lb: [125, 125] }),
    bow: pose({ af: [60, 20], ab: [130, 150], lf: [84, 90], lb: [100, 92], lean: .5 }),
    flex: pose({ af: [-10, -110], ab: [-170, -70], lf: [66, 92], lb: [114, 88] }),
    crossed: pose({ af: [60, 190], ab: [110, -10], lf: [80, 92], lb: [102, 88], lean: -.06 }),
    salute: pose({ af: [10, -125], ab: [98, 90], lf: [86, 90], lb: [94, 90] }),
    hips: pose({ af: [30, 150], ab: [150, 30], lf: [72, 94], lb: [110, 86], lean: -.04 }),
    shrug: pose({ af: [40, -35], ab: [140, -145], lf: [82, 92], lb: [98, 88] }),
    laugh: pose({ af: [70, 160], ab: [110, 20], lf: [78, 94], lb: [104, 88], lean: -.24 }),
    lotus: pose({ af: [50, 20], ab: [130, 160], lf: [20, 160], lb: [160, 20], y: 16 }),
    sword: pose({ af: [-80, -90], ab: [104, 88], reach: [1.3, 1, 1, 1], lf: [74, 92], lb: [108, 90] }),
    dance: pose({ af: [-60, -120], ab: [150, 60], lf: [40, 120], lb: [100, 90], lean: -.1 }),
    brood: pose({ af: [84, 96], ab: [96, 84], lf: [84, 90], lb: [96, 90], lean: .16 }),
  };

  // ------------------------------------------------------------ repainting a figure
  const rgb = h => { const s = h.length === 4 ? h.slice(1).split('').map(v => v + v).join('') : h.slice(1, 7), n = parseInt(s, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const hex = a => '#' + a.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
  const isCol = v => typeof v === 'string' && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v);
  function repaint(spec, fn) {
    const o = {}, w = v => isCol(v) ? hex(fn(rgb(v))) : v;
    for (const k in spec) o[k] = Array.isArray(spec[k]) ? spec[k].map(w) : w(spec[k]);
    o.aura = null; return o;
  }
  const toward = (col, k, flat) => { const t = rgb(col); return v => { const g = v[0] * .3 + v[1] * .59 + v[2] * .11, m = flat ? [g, g, g] : v; return m.map((x, i) => lerp(x, t[i], k)); }; };
  const TINT = {
    ice: toward('#9fe6ff', .68, 1), burnt: toward('#17110d', .86, 1), grey: toward('#8d8d92', .5, 1), stone: toward('#a59f92', .72, 1), white: toward('#ffffff', 1),
    dark: toward('#0b0b14', .92), glow: toward('#fff6d0', .75, 1), gold: toward('#ffd23f', .7, 1), red: toward('#ff3b2a', .6), ghost: toward('#8dffc9', .7, 1), candy: toward('#ff8fc8', .62, 1), purple: toward('#a35cff', .6, 1), dry: toward('#7a6a52', .7, 1),
  };
  const painted = new WeakMap();
  function tinted(spec, name) {
    if (!name) return spec;
    let m = painted.get(spec); if (!m) painted.set(spec, m = {});
    if (m[name]) return m[name];
    const [tint, change] = name.split('+');
    let o = tint ? repaint(spec, TINT[tint]) : { ...spec };
    if (change === 'empty') o.prop = null; else if (change === 'skull') Object.assign(o, { face: 'skull', headgear: null, hairStyle: 'none', eyes: null });
    return m[name] = o;
  }

  // Another identity's figure, for somebody who turns into them during an act: { as: 'pool:Name|Form' }.
  const looks = {}; const lookOf = who => looks[who] = looks[who] || AV.spec({ id: who.split('|')[0].toLowerCase().replace(/[^a-z0-9:]+/g, '-'), who, pool: who.split(':')[0], n: who.split(/[:|]/).pop(), tags: [] });

  // ------------------------------------------------------------ the stage
  /* o: { c, s, A, B ({ spec, h }), seed, color, name, foe, air, fade (0..1, the victim giving way to the fallen figure) } */
  function stage(o) {
    const { c, s } = o, S = { c, s, seed: o.seed, col: o.color, G, foe: o.foe, me: o.me, flip: o.flip, air: o.air, HA: o.A.h * 100, HB: o.B.h * 100 };
    const raw = (a, b) => clamp((s - a) / (b - a), 0, 1);
    S.q = raw; S.e = (a, b) => smooth(raw(a, b)); S.o = (a, b) => out(raw(a, b)); S.on = (a, b) => s >= a && s < b; S.hash = n => hash(o.seed * 31 + n);
    // A pose from a list of [time, pose, way, changes], the way moves.js keeps its tracks.
    S.pose = list => MOVES.sample(list.map(([t, p, way, more]) => ({ t, p: { ...(typeof p === 'string' ? P[p] : p), ...more }, way: way || 'soft' })), s);

    function figure(who, f) {
      const spec0 = f.as ? lookOf(f.as) : who === 'A' ? o.A.spec : o.B.spec, H = who === 'A' ? S.HA : S.HB, k = H / 100, foeSide = who === 'B';
      const p = typeof f.pose === 'string' ? P[f.pose] : f.pose || P.guard, face = (f.face || 1) * (foeSide ? -1 : 1), alpha = (f.alpha === undefined ? 1 : f.alpha) * (foeSide ? 1 - (o.fade || 0) : 1);
      if (alpha <= .01) return;
      const x = f.x + (foeSide ? -1 : 1) * (f.face || 1) * p.x * k, up = (f.up || 0) + p.y * k, sx = f.sx || 1, sy = f.sy || 1, spec = tinted(spec0, f.tint);
      c.save();
      if (!f.noShadow) { const q = clamp(1 - up / 170, .15, 1) * Math.min(1, sx); c.globalAlpha = .34 * alpha * q; c.fillStyle = '#000'; c.beginPath(); c.ellipse(x, 1, 28 * k * q, 8 * k * q, 0, 0, 7); c.fill(); }
      c.globalAlpha = alpha; c.translate(x, -up);
      if (f.mid) { c.translate(0, -H * .5); c.rotate(f.rot || 0); c.translate(0, H * .5); } else if (f.rot) c.rotate(f.rot);
      if (p.lean) c.rotate(p.lean * face * (f.rot ? 1 - Math.min(1, Math.abs(f.rot)) : 1));
      c.scale(face * sx, sy);
      const body = () => f.bones ? skeleton(c, H, f.bones) : AV.draw(c, spec, 0, -H * .46, H, { pose: p });
      if (f.cuts) for (const part of f.cuts) {
        // One piece of a figure that has come apart: { from, to } as shares of the height (0 = feet), moved and turned.
        c.save(); c.translate((part.x || 0) * face, -(part.up || 0)); const mid = -H * (part.from + part.to) / 2; c.translate(0, mid); c.rotate((part.rot || 0) * face); c.translate(0, -mid);
        c.beginPath(); const y0 = -H * part.to, y1 = -H * part.from, sl = (part.slant || 0) * H; c.moveTo(-H, y0 - sl); c.lineTo(H, y0 + sl); c.lineTo(H, y1 + sl); c.lineTo(-H, y1 - sl); c.closePath(); c.clip(); body(); c.restore();
      } else if (f.dust !== undefined) {
        // Crumbles from one side to the other: only what is left is drawn, the rest drifts off as flakes.
        c.save(); c.beginPath(); for (let i = 0; i < 16; i++) { const edge = f.dust * 1.5 - hash(i * 7 + 3) * .5; if (edge < 1 - i / 16) c.rect(-H * .55 + H * 1.1 * Math.max(0, edge), -H * 1.4 + i * H * .1, H * 1.1, H * .1 + .5); } c.clip(); body(); c.restore();
      } else body();
      c.restore();
    }
    S.att = f => figure('A', { x: -G, ...f }); S.def = f => figure('B', { x: G, ...f });

    // ---- effects
    S.dot = (x, y, r, col, a = 1) => { if (r <= 0 || a <= 0) return; c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.globalAlpha = 1; };
    S.glow = (x, y, r, col, a = 1) => { if (r <= 1 || a <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, col + '00'); c.globalAlpha = Math.min(1, a); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.globalAlpha = 1; };
    S.line = (pts, w, col, a = 1) => { if (a <= 0 || w <= 0) return; c.globalAlpha = Math.min(1, a); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); c.globalAlpha = 1; };
    S.shape = (pts, col, a = 1, edge = '#0c0c12', w = 2.4) => { if (a <= 0) return; c.globalAlpha = Math.min(1, a); c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); if (col) { c.fillStyle = col; c.fill(); } if (edge) { c.strokeStyle = edge; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(); } c.globalAlpha = 1; };
    S.oval = (x, y, rx, ry, col, a = 1, edge, w = 2.4, rot = 0) => { if (a <= 0 || rx <= 0 || ry <= 0) return; c.globalAlpha = Math.min(1, a); c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); if (col) { c.fillStyle = col; c.fill(); } if (edge) { c.strokeStyle = edge; c.lineWidth = w; c.stroke(); } c.globalAlpha = 1; };
    S.box = (x, y, w, h, r, col, a = 1, edge = '#0c0c12') => { if (a <= 0 || w <= 0 || h <= 0) return; c.globalAlpha = Math.min(1, a); c.beginPath(); c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); c.fillStyle = col; c.fill(); if (edge) { c.strokeStyle = edge; c.lineWidth = 2.4; c.stroke(); } c.globalAlpha = 1; };
    S.ring = (x, y, r, w, col, a = 1, squash = 1) => S.oval(x, y, r, r * squash, null, a, col, Math.max(.1, w));
    // Fill everything, whatever the camera shows: another place, a blackout, a flash.
    S.fill = (col, a) => { if (a <= 0) return; c.globalAlpha = Math.min(1, a); c.fillStyle = col; c.fillRect(-1500, -1100, 3000, 2200); c.globalAlpha = 1; };
    S.flash = (at, len = .16, col = '#ffffff', a = .85) => { if (s >= at && s < at + len) S.fill(col, a * (1 - (s - at) / len)); };
    S.bolt = (x1, y1, x2, y2, col, w, seed, a = 1) => {
      const pts = []; for (let i = 0; i <= 9; i++) { const k = i / 9, j = i && i < 9 ? 1 : 0; pts.push([lerp(x1, x2, k) + (S.hash(seed * 13 + i) - .5) * 26 * j, lerp(y1, y2, k) + (S.hash(seed * 17 + i + 40) - .5) * 26 * j]); }
      S.line(pts, w * 3.4, col, .3 * a); S.line(pts, w, col, a); S.line(pts, w * .4, '#ffffff', a);
    };
    S.beam = (x1, y1, x2, y2, w, col, a = 1) => { if (w <= .5) return; const w2 = w * (1 + .07 * Math.sin(s * 47)); S.line([[x1, y1], [x2, y2]], w2 * 1.5, col, .3 * a); S.line([[x1, y1], [x2, y2]], w2, col, .85 * a); S.line([[x1, y1], [x2, y2]], w2 * .5, '#ffffff', a); };
    // Spikes thrown out from a point, k = 0..1 through the burst.
    S.burst = (x, y, r, k, col, n = 12) => { if (k <= 0 || k >= 1) return; const g = out(k); for (let j = 0; j < n; j++) { const a = (j + hash(j + S.seed)) / n * TAU, r1 = r * (.25 + g * .75) * (.7 + hash(j * 5) * .5), r0 = r1 * k; S.line([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r1, y + Math.sin(a) * r1]], 7 * (1 - k), j % 3 ? col : '#ffffff', 1 - k * k); } S.glow(x, y, r * .8, col, .7 * (1 - k)); };
    S.boom = (x, y, r, at, len = .8, col = '#ff9a3c') => {
      const k = raw(at, at + len); if (k <= 0 || k >= 1) return; const g = out(k);
      S.glow(x, y, r * 1.5 * g, col, 1 - k);
      for (let j = 0; j < 15; j++) { const a = hash(j * 3 + S.seed) * TAU, d = r * g * (.25 + .75 * hash(j * 7)), q = r * (.3 + .22 * hash(j)) * (1 - k * .75); S.dot(x + Math.cos(a) * d, y + Math.sin(a) * d * .8 - k * r * .3, q, k < .25 ? '#fffbe0' : k < .5 ? '#ffe27a' : j % 2 ? col : '#5a4a44', 1 - k * k); }
      S.ring(x, y, r * 1.35 * g, 10 * (1 - k), '#ffffff', .9 * (1 - k));
    };
    S.smoke = (x, y, r, k, col = '#d8cbb4', n = 9) => { if (k <= 0 || k >= 1) return; for (let j = 0; j < n; j++) { const a = j / n * TAU + hash(j), d = r * out(k) * (.6 + .5 * hash(j * 3)); S.dot(x + Math.cos(a) * d, y + Math.sin(a) * d * .45 - k * 8, r * (.18 + .2 * k), col, .6 * (1 - k)); } };
    S.land = (x, at, r = 46) => { const k = raw(at, at + .5); S.smoke(x, 0, r, k); };
    S.shards = (x, y, r, k, col, n = 14, size = 9) => { if (k <= 0 || k >= 1) return; for (let j = 0; j < n; j++) { const a = hash(j * 11 + S.seed) * TAU, d = r * out(k) * (.4 + .8 * hash(j * 3)), px = x + Math.cos(a) * d, py = Math.min(-2, y + Math.sin(a) * d * .8 + 150 * k * k), z = size * (.5 + hash(j * 5)), ro = k * 9 * (hash(j) - .5) + j; S.shape([0, 1, 2].map(i => [px + Math.cos(ro + i * 2.1) * z, py + Math.sin(ro + i * 2.1) * z * .8]), Array.isArray(col) ? col[j % col.length] : col, 1 - k * k, '#0c0c12', 1.4); } };
    S.fire = (x, y, w, h, a = 1, col = ['#ffe27a', '#ff9a3c', '#e0451c']) => { if (a <= 0) return; for (let j = 0; j < 14; j++) { const ph = (s * 1.8 + hash(j * 3 + S.seed)) % 1, fx = x + (hash(j * 5) - .5) * w, fy = y - ph * h, r = w * .22 * (1 - ph * .75); S.dot(fx + Math.sin(s * 15 + j) * 3, fy, r, ph < .33 ? col[0] : ph < .66 ? col[1] : col[2], .85 * a * (1 - ph)); } };
    // The bright path of a blade, from angle a0 to a1 round (x, y); k = 0..1 through the swing.
    S.slash = (x, y, r, a0, a1, k, col, w = 13) => {
      if (k <= 0 || k >= 1) return; const from = lerp(a0, a1, Math.max(0, k * 1.6 - .6)), to = lerp(a0, a1, Math.min(1, k * 1.6)), n = 12, up = [], dn = [];
      for (let i = 0; i <= n; i++) { const a = lerp(from, to, i / n), h = w * pulse(i / n); up.push([x + Math.cos(a) * (r + h / 2), y + Math.sin(a) * (r + h / 2)]); dn.unshift([x + Math.cos(a) * (r - h / 2), y + Math.sin(a) * (r - h / 2)]); }
      S.shape(up.concat(dn), col, 1 - k * .5, null); S.line(up, 2, '#ffffff', 1 - k * .5);
    };
    // Whatever is written has to be turned back when the stage is mirrored.
    S.text = (str, x, y, size, col, a = 1, edge = '#0c0c12') => { if (a <= 0) return; c.save(); c.translate(x, y); if (S.flip) c.scale(-1, 1); c.globalAlpha = Math.min(1, a); c.font = '900 ' + size.toFixed(1) + 'px system-ui,-apple-system,Segoe UI,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; if (edge) { c.lineWidth = size * .22; c.strokeStyle = edge; c.strokeText(str, 0, 0); } c.fillStyle = col; c.fillText(str, 0, 0); c.restore(); };
    // A speech bubble over the attacker ('A') or the victim ('B').
    S.say = (who, str, at, len, up = 0) => {
      if (!str) return; str = String(str).split('$foe').join(o.foe || 'them'); if (who === 'A') len = Math.max(len, Math.min(o.talk || 0, readFor(str)));
      const k = Math.min(raw(at, at + .12), 1 - raw(at + len - .12, at + len)); if (k <= 0) return;
      const H = who === 'A' ? S.HA : S.HB, size = 11.5, words = String(str).split(' '), lines = ['']; for (const w of words) { const l = lines[lines.length - 1]; if (l && (l + ' ' + w).length > 21) lines.push(w); else lines[lines.length - 1] = l ? l + ' ' + w : w; }
      const wide = Math.max(...lines.map(l => l.length)) * size * .56 + 18, tall = lines.length * (size + 3) + 11, x = (who === 'A' ? -G - 14 : G + 14); let y = -H - 13 - tall / 2 - up;
      // Somebody high up or grown huge still speaks inside the picture, below the score bar.
      const m = c.getTransform && c.getTransform(), top = m && m.d > 0 && c.canvas ? (c.canvas.height * .125 - m.f) / m.d : NaN; if (y - tall / 2 < top) y = top + tall / 2;
      c.save(); c.translate(x, y + tall / 2); c.scale(k, k); c.translate(0, -tall / 2);
      S.shape([[-6, tall / 2 - 2], [who === 'A' ? 9 : -9, tall / 2 + 12], [6, tall / 2 - 2]], '#ffffff'); S.box(-wide / 2, -tall / 2, wide, tall, 9, '#ffffff'); S.shape([[-5, tall / 2 - 4], [who === 'A' ? 7 : -7, tall / 2 + 6], [5, tall / 2 - 4]], '#ffffff', 1, null);
      lines.forEach((l, i) => S.text(l, 0, -tall / 2 + 12 + i * (size + 3), size, '#15151c', 1, null)); c.restore();
    };
    // A comic-book sound word on a jagged splash.
    S.word = (str, x, y, at, col = '#ffd23f', size = 34, len = .75) => {
      const k = raw(at, at + len); if (k <= 0 || k >= 1) return; const z = (k < .16 ? .4 + k / .16 * .8 : 1.2 - .2 * Math.min(1, (k - .16) / .14)), a = 1 - clamp((k - .7) / .3, 0, 1), w = str.length * size * .36 + size * .7;
      c.save(); c.translate(x, y); c.rotate(-.1); c.scale(z, z); S.shape(Array.from({ length: 22 }, (_, i) => { const r = i % 2 ? .74 : 1.12 + hash(i + S.seed) * .16, an = i / 22 * TAU; return [Math.cos(an) * w * r, Math.sin(an) * size * 1.15 * r]; }), col, a, '#0c0c12', 3); S.text(str, 0, 1, size, '#ffffff', a); c.restore();
    };
    S.dizzy = (x, y, a = 1) => { for (let j = 0; j < 4; j++) { const an = s * 5 + j * TAU / 4; star(S, x + Math.cos(an) * 24, y + Math.sin(an) * 7, 5, '#ffe45c', a); } };
    S.star = (x, y, r, col, a) => star(S, x, y, r, col, a);
    // Off into the distance: a twinkle where they went.
    S.twinkle = (x, y, at) => { const k = raw(at, at + .55); if (k <= 0 || k >= 1) return; const r = 26 * pulse(k); S.glow(x, y, r * 1.6, '#ffffff', .8); for (const an of [0, Math.PI / 2, Math.PI / 4, -Math.PI / 4]) S.line([[x - Math.cos(an) * r, y - Math.sin(an) * r], [x + Math.cos(an) * r, y + Math.sin(an) * r]], an % (Math.PI / 2) ? 1.6 : 3.4, '#ffffff', 1); };
    // Speed streaks along x behind something moving.
    S.streaks = (x, y, len, spread, col, a = 1, n = 9) => { for (let j = 0; j < n; j++) { const oy = (hash(j * 9 + Math.floor(s * 24)) - .5) * spread; S.line([[x - len * (.4 + hash(j) * .6), y + oy], [x, y + oy]], 2.6, col, .7 * a); } };
    // A ring of sparks that opens onto somewhere else, seen from the side. open 0..1.
    S.portal = (x, y, rx, ry, open, col = '#ffb347') => {
      if (open <= 0) return; const a = rx * open, b = ry * open; S.oval(x, y, a, b, '#1a1230', 1); S.oval(x, y, a * .66, b * .66, '#3c2a66', .9); for (let j = 0; j < 7; j++) S.dot(x + (hash(j) - .5) * a, y + (hash(j + 9) - .5) * b * 1.3, 1.6, '#ffffff', .8);
      S.oval(x, y, a, b, null, 1, col, 5); S.oval(x, y, a, b, null, 1, '#fff3c4', 1.8);
      for (let j = 0; j < 30; j++) { const an = j / 30 * TAU + s * 7, l = 7 + hash(j + Math.floor(s * 22) * 7) * 17, px = x + Math.cos(an) * a, py = y + Math.sin(an) * b; S.line([[px, py], [px + Math.cos(an + 1.1) * l, py + Math.sin(an + 1.1) * l]], 2, j % 3 ? col : '#fff3c4', .9); }
    };
    // Tips over away from the attacker and lies there; k = 0..1.
    S.fall = (x, k, more) => S.def({ x: x + k * 8, rot: k * k * 1.45, up: Math.sin(k * Math.PI) * 6 + k * 9, pose: MOVES.mix(P.reel, P.fallen, k), ...more });
    // Sent flying out of sight and back down in a heap at the end (from t0 to t1).
    S.away = (t0, t1, more = {}) => {
      const gone = t0 + .5, back = t1 - .42, x0 = more.x === undefined ? G : more.x;
      if (s < gone) { const k = raw(t0, gone); S.def({ x: x0 + 250 * k, up: (more.up || 0) + 170 * k, rot: k * 9, mid: 1, sx: 1 - .85 * k, sy: 1 - .85 * k, pose: 'star', noShadow: 1, tint: more.tint }); }
      else if (s >= back) { const k = raw(back, t1 - .12); S.def({ x: G + 10, up: 210 * (1 - k * k) + 9 * k, rot: 1.45 + (1 - k) * 4, pose: 'fallen', tint: more.tint }); }
      S.twinkle(x0 + 250, -210, gone - .05); S.land(G + 10, t1 - .12);
    };
    return S;
  }
  function star(S, x, y, r, col, a = 1) { S.shape(Array.from({ length: 10 }, (_, i) => { const q = i % 2 ? r * .45 : r, an = -Math.PI / 2 + i * Math.PI / 5; return [x + Math.cos(an) * q, y + Math.sin(an) * q]; }), col, a, '#0c0c12', 1.2); }
  // A toy skeleton. look: { col } or true.
  function skeleton(c, H, look) {
    const k = H / 100, col = look.col || '#f4f1e4'; c.save(); c.scale(k, k); c.lineCap = 'round'; c.lineJoin = 'round';
    const bone = (pts, w) => { for (const [ww, cc] of [[w + 3, '#0c0c12'], [w, col]]) { c.strokeStyle = cc; c.lineWidth = ww; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); } };
    bone([[-7, -22], [-10, -11], [-9, -1]], 4); bone([[7, -22], [10, -11], [9, -1]], 4); bone([[0, -46], [0, -22]], 4); for (const y of [-42, -36, -30]) bone([[-10, y], [10, y]], 3); bone([[-8, -22], [8, -22]], 5); bone([[-10, -43], [-18, -33], [-15, -23]], 3.6); bone([[10, -43], [18, -33], [15, -23]], 3.6);
    c.fillStyle = col; c.strokeStyle = '#0c0c12'; c.lineWidth = 2.4; c.beginPath(); c.roundRect(-20, -86, 40, 34, 15); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-11, -56, 22, 9, 3); c.fill(); c.stroke();
    c.fillStyle = '#0c0c12'; for (const d of [-9, 9]) { c.beginPath(); c.ellipse(d, -69, 6, 7, 0, 0, 7); c.fill(); } c.beginPath(); c.moveTo(-2.5, -58); c.lineTo(2.5, -58); c.lineTo(0, -62); c.fill(); for (const x of [-5, 0, 5]) c.fillRect(x - .7, -55, 1.4, 6); c.restore();
  }

  // ------------------------------------------------------------ things that turn up
  const wheel = (S, x, r) => { S.oval(x, -r, r, r, '#22222a', 1, '#0c0c12'); S.oval(x, -r, r * .45, r * .45, '#b8c0c8', 1); };
  const OBJ = {
    boot(S, x, y, z, col) { S.shape([[x - 20 * z, y - 150 * z], [x + 18 * z, y - 150 * z], [x + 18 * z, y - 48 * z], [x + 62 * z, y - 34 * z], [x + 66 * z, y - 9 * z], [x - 22 * z, y - 9 * z]], col || '#3a3f36'); S.box(x - 25 * z, y - 11 * z, 94 * z, 11 * z, 3, '#15151c'); for (let i = 0; i < 4; i++) S.line([[x - 4 * z, y - (62 + i * 16) * z], [x + 17 * z, y - (56 + i * 16) * z]], 2.4, '#d8d0b0'); },
    anvil(S, x, y, z, col) { S.shape([[-46, -56], [40, -56], [40, -36], [14, -30], [14, -14], [30, 0], [-30, 0], [-14, -14], [-14, -30], [-46, -44]].map(p => [x + p[0] * z, y + p[1] * z]), col || '#5a616e'); S.text('ACME', x - 2, y - 45 * z, 12 * z, '#d8dee8', 1, null); },
    piano(S, x, y, z) { S.shape([[-62, -14], [-62, -58], [-10, -66], [56, -44], [58, -14]].map(p => [x + p[0] * z, y + p[1] * z]), '#1f1f28'); S.box(x - 60 * z, y - 30 * z, 112 * z, 9 * z, 1, '#f4f4f4'); for (let i = 0; i < 12; i++) S.box(x + (-55 + i * 9) * z, y - 30 * z, 3 * z, 5 * z, 0, '#15151c', 1, null); for (const d of [-50, 0, 46]) S.box(x + d * z, y - 14 * z, 6 * z, 14 * z, 1, '#1f1f28'); },
    fist(S, x, y, z, col) { S.box(x - 40 * z, y - 74 * z, 80 * z, 74 * z, 18, col || '#ffd9b0'); for (let i = 0; i < 4; i++) S.box(x + (-40 + i * 20) * z, y - 30 * z, 20 * z, 32 * z, 8, col || '#ffd9b0'); S.box(x - 24 * z, y - 170 * z, 48 * z, 100 * z, 8, col || '#ffd9b0'); },
    hammer(S, x, y, z, col) { S.box(x - 7 * z, y - 190 * z, 14 * z, 140 * z, 4, '#8a5a30'); S.box(x - 50 * z, y - 62 * z, 100 * z, 62 * z, 8, col || '#9aa0ab'); S.box(x - 50 * z, y - 40 * z, 100 * z, 10 * z, 0, '#d8b84a', 1, null); },
    turnip(S, x, y, z) { for (const d of [-16, 0, 16]) S.shape([[x, y - 66 * z], [x + (d - 9) * z, y - 104 * z], [x + (d + 9) * z, y - 104 * z]], '#4a9a4a'); S.shape([[x - 30 * z, y - 40 * z], [x + 30 * z, y - 40 * z], [x, y]], '#f8f4ee'); S.oval(x, y - 44 * z, 34 * z, 28 * z, '#f8f4ee', 1, '#0c0c12'); S.oval(x, y - 58 * z, 24 * z, 11 * z, '#e8a8c8'); for (const d of [-10, 10]) S.oval(x + d * z, y - 40 * z, 3 * z, 6 * z, '#0c0c12'); },
    duck(S, x, y, z) { S.shape([[x - 50 * z, y - 46 * z], [x - 66 * z, y - 62 * z], [x - 30 * z, y - 50 * z]], '#ffd91a'); S.oval(x - 6 * z, y - 28 * z, 46 * z, 28 * z, '#ffd91a', 1, '#0c0c12', 3); S.oval(x + 18 * z, y - 68 * z, 26 * z, 24 * z, '#ffd91a', 1, '#0c0c12', 3); S.shape([[x + 40 * z, y - 74 * z], [x + 62 * z, y - 66 * z], [x + 40 * z, y - 58 * z]], '#ff8a2a'); S.dot(x + 26 * z, y - 74 * z, 4 * z, '#0c0c12'); S.oval(x - 14 * z, y - 30 * z, 20 * z, 11 * z, '#f0c010', 1, '#0c0c12'); },
    bell(S, x, y, z) { S.oval(x, y - 6 * z, 9 * z, 9 * z, '#8a6420', 1, '#0c0c12'); S.shape([[-48, -10], [-34, -28], [-28, -74], [-14, -92], [14, -92], [28, -74], [34, -28], [48, -10]].map(p => [x + p[0] * z, y + p[1] * z]), '#d8a83a', 1, '#0c0c12', 3); S.box(x - 48 * z, y - 16 * z, 96 * z, 8 * z, 3, '#b8862a'); S.oval(x, y - 98 * z, 8 * z, 8 * z, null, 1, '#b8862a', 5); },
    moon(S, x, y, z) { S.glow(x, y - 48 * z, 100 * z, '#dfe8ff', .6); S.oval(x, y - 48 * z, 48 * z, 48 * z, '#e8ecf4', 1, '#0c0c12', 3); for (const [a, b, r] of [[-18, -66, 11], [14, -38, 14], [-22, -28, 7], [22, -72, 6]]) S.oval(x + a * z, y + b * z, r * z, r * z, '#c0c8d8'); },
    rook(S, x, y, z) { S.box(x - 34 * z, y - 14 * z, 68 * z, 14 * z, 3, '#c8c4bc'); S.shape([[-26, -14], [-18, -72], [18, -72], [26, -14]].map(p => [x + p[0] * z, y + p[1] * z]), '#d8d4cc'); S.box(x - 28 * z, y - 84 * z, 56 * z, 14 * z, 2, '#c8c4bc'); for (const d of [-28, -9, 10]) S.box(x + d * z, y - 98 * z, 18 * z, 16 * z, 1, '#d8d4cc'); },
    tomb(S, x, y, z) { S.box(x - 30 * z, y - 74 * z, 60 * z, 74 * z, 26, '#8d8f98'); S.text('R.I.P.', x, y - 44 * z, 15 * z, '#3a3c46', 1, null); },
    meteor(S, x, y, z, col) { S.glow(x, y - 40 * z, 95 * z, col || '#ff8a2a', .8); S.fire(x, y - 60 * z, 80 * z, 130 * z); S.oval(x, y - 40 * z, 42 * z, 40 * z, '#5a4438', 1, '#0c0c12'); S.dot(x - 14 * z, y - 50 * z, 9 * z, '#3c2c24'); S.dot(x + 12 * z, y - 30 * z, 7 * z, '#3c2c24'); },
    cookie(S, x, y, z) { S.oval(x, y - 42 * z, 44 * z, 42 * z, '#c98a4a', 1, '#0c0c12'); for (let i = 0; i < 8; i++) S.dot(x + Math.cos(i * 2.4) * (8 + i * 3.6) * z, y - 42 * z + Math.sin(i * 2.4) * (8 + i * 3.4) * z, 5 * z, '#4a2a16'); },
    ball(S, x, y, z, col) { S.oval(x, y - 40 * z, 40 * z, 40 * z, col || '#e07a2c', 1, '#0c0c12'); S.line([[x - 40 * z, y - 40 * z], [x + 40 * z, y - 40 * z]], 2.4, '#0c0c12'); S.line([[x, y - 80 * z], [x, y]], 2.4, '#0c0c12'); },
    tnt(S, x, y, z) { S.box(x - 34 * z, y - 68 * z, 68 * z, 68 * z, 3, '#d63a34'); S.box(x - 34 * z, y - 46 * z, 68 * z, 24 * z, 0, '#f4f4f4'); S.text('TNT', x, y - 34 * z, 20 * z, '#15151c', 1, null); },
  };
  // Things that run across the stage, drawn standing on the ground at x, going right.
  const RIDE = {
    car(S, x, col) { S.shape([[-88, -14], [-80, -30], [-34, -36], [-14, -54], [26, -54], [46, -34], [96, -24], [98, -12]].map(p => [x + p[0], p[1]]), col || '#2a5ad0'); S.shape([[-8, -50], [22, -50], [38, -35], [-24, -35]].map(p => [x + p[0], p[1]]), '#bfe9ff'); S.shape([[-88, -30], [-104, -58], [-74, -54], [-60, -33]].map(p => [x + p[0], p[1]]), '#ffd23f'); wheel(S, x - 52, 15); wheel(S, x + 58, 15); S.fire(x - 104, -20, 30, 26, .9); },
    truck(S, x, col) { S.box(x - 100, -92, 130, 78, 4, '#d8dee8'); S.box(x + 32, -70, 56, 56, 8, col || '#c0392b'); S.box(x + 52, -62, 30, 22, 4, '#bfe9ff'); for (const d of [-74, -40, 54]) wheel(S, x + d, 16); },
    train(S, x) { for (let i = 0; i < 4; i++) { const X = x - i * 128; S.box(X - 122, -92, 122, 80, i ? 6 : 14, '#b8c0c8'); S.box(X - 118, -40, 114, 8, 0, '#d63a34', 1, null); for (let j = 0; j < 4; j++) S.box(X - 112 + j * 27, -78, 20, 24, 4, '#ffe9a8'); for (const d of [-98, -30]) wheel(S, X + d, 11); } S.glow(x + 4, -30, 60, '#fff6c9', .9); },
    yoshis(S, x) { ['#4ab84a', '#d63a34', '#3f8ae0', '#f2c81e', '#ff8fc8', '#4ab84a', '#f2f2ee'].forEach((col, i) => { const X = x - i * 44, y = -Math.abs(Math.sin(S.s * 15 + i * 1.3)) * 17; for (const d of [-8, 8]) S.oval(X + d, y - 5, 9, 6, '#e07a2c', 1, '#0c0c12'); S.oval(X, y - 26, 19, 18, col, 1, '#0c0c12'); S.oval(X + 5, y - 22, 10, 12, '#ffffff', 1); S.oval(X + 12, y - 52, 13, 14, col, 1, '#0c0c12'); S.oval(X + 26, y - 47, 14, 11, col, 1, '#0c0c12'); S.oval(X + 13, y - 62, 5, 7, '#ffffff', 1, '#0c0c12'); S.dot(X + 15, y - 61, 2.4, '#15151c'); }); },
    boar(S, x, col) { const y = -Math.abs(Math.sin(S.s * 11)) * 14, k = col || '#5a3a4a'; for (const d of [-60, -30, 34, 60]) S.box(x + d - 9, y - 32, 18, 34, 5, k); S.oval(x - 6, y - 78, 88, 52, k, 1, '#0c0c12'); S.oval(x + 74, y - 74, 44, 40, k, 1, '#0c0c12'); S.shape([[x - 60, y - 118], [x - 20, y - 160], [x + 20, y - 124], [x + 60, y - 150], [x + 66, y - 104]], '#d6452a'); for (const d of [0, 16]) S.shape([[x + 92 + d, y - 56], [x + 122 + d, y - 92], [x + 104 + d, y - 50]], '#f4f1e4'); S.dot(x + 86, y - 88, 6, '#ffe45c'); },
    barrel(S, x) { S.fire(x - 60, -44, 34, 34, 1); S.box(x - 46, -66, 92, 48, 18, '#a8683a'); for (const d of [-26, 20]) S.box(x + d, -67, 8, 50, 1, '#6b6f7a'); S.text('DK', x, -42, 20, '#ffd23f'); },
    horse(S, x, col) { const y = -Math.abs(Math.sin(S.s * 13)) * 12, k = col || '#e8ecf4'; for (let i = 0; i < 4; i++) { const a = Math.sin(S.s * 20 + i * 1.6) * .6; S.line([[x - 40 + i * 24, y - 40], [x - 40 + i * 24 + Math.sin(a) * 34, y - 4]], 9, k); } S.oval(x - 4, y - 56, 54, 24, k, 1, '#0c0c12'); S.shape([[x + 34, y - 66], [x + 62, y - 110], [x + 96, y - 94], [x + 90, y - 82], [x + 66, y - 84], [x + 50, y - 44]], k); S.glow(x, y - 60, 90, '#8dffc9', .4); },
    spark(S, x, col) { S.glow(x, -46, 95, col || '#fff36b', .9); for (let j = 0; j < 9; j++) { const a = S.hash(j + Math.floor(S.s * 26) * 9) * TAU; S.bolt(x, -46, x + Math.cos(a) * 78, -46 + Math.sin(a) * 58, col || '#fff36b', 2.4, j + Math.floor(S.s * 26)); } },
    wave(S, x, col) { const k = col || '#3f9ae0'; S.shape([[x - 260, 4], [x - 240, -60], [x - 120, -130], [x - 20, -168], [x + 46, -150], [x + 62, -112], [x + 30, -124], [x + 6, -100], [x + 26, -46], [x + 52, 4]], k, .92); S.line([[x - 120, -128], [x - 20, -166], [x + 46, -148], [x + 62, -112]], 8, '#f4fbff'); for (let j = 0; j < 9; j++) S.dot(x + 40 + S.hash(j + Math.floor(S.s * 15)) * 36, -110 + S.hash(j * 5) * 108, 5, '#f4fbff', .9); },
  };
  // Small things that come down in numbers.
  const DROP = {
    star(S, x, y, a, col) { S.line([[x, y], [x - Math.cos(a) * 60, y - Math.sin(a) * 60]], 7, col || '#ffe45c', .5); star(S, x, y, 13, col || '#ffe45c'); },
    missile(S, x, y, a) { const u = [Math.cos(a), Math.sin(a)], n = [-u[1], u[0]], p = (f, s) => [x + u[0] * f + n[0] * s, y + u[1] * f + n[1] * s]; S.line([p(-14, 0), p(-60, 0)], 9, '#d8d8de', .5); S.dot(...p(-15, 0), 6, '#ffb02e'); S.shape([p(14, 0), p(7, 5), p(-11, 5), p(-11, -5), p(7, -5)], '#e8ecf0'); S.shape([p(14, 0), p(6, 5), p(6, -5)], '#d63a34'); },
    bullet(S, x, y, a) { S.line([[x, y], [x - Math.cos(a) * 34, y - Math.sin(a) * 34]], 4, '#ffe08a'); },
    laser(S, x, y, a, col) { S.line([[x, y], [x - Math.cos(a) * 44, y - Math.sin(a) * 44]], 7, col || '#5dff7a'); S.line([[x, y], [x - Math.cos(a) * 44, y - Math.sin(a) * 44]], 2.4, '#ffffff'); },
    bat(S, x, y, a, col) { const f = Math.sin(S.s * 30 + x) * 6; S.shape([[x, y - 4], [x - 9, y - 10 - f], [x - 20, y - f], [x - 9, y + 2], [x, y + 6], [x + 9, y + 2], [x + 20, y - f], [x + 9, y - 10 - f]], col || '#23232c'); },
    card(S, x, y, a) { const q = a + S.s * 12, u = [Math.cos(q), Math.sin(q)]; S.shape([[1, 1], [1, -1], [-1, -1], [-1, 1]].map(p => [x + u[0] * p[0] * 8 - u[1] * p[1] * 11, y + u[1] * p[0] * 8 + u[0] * p[1] * 11]), '#ffffff'); S.dot(x, y, 3.4, '#d63a34'); },
    arrow(S, x, y, a, col) { const u = [Math.cos(a), Math.sin(a)]; S.line([[x, y], [x - u[0] * 40, y - u[1] * 40]], 3.4, col || '#8a5a30'); S.shape([[x + u[0] * 8, y + u[1] * 8], [x - u[1] * 5, y + u[0] * 5], [x + u[1] * 5, y - u[0] * 5]], '#d8dee8'); },
    fireball(S, x, y, a, col) { S.line([[x, y], [x - Math.cos(a) * 38, y - Math.sin(a) * 38]], 13, col || '#ff8a2a', .5); S.dot(x, y, 11, col || '#ff8a2a'); S.dot(x, y, 6, '#ffe27a'); },
    blade(S, x, y, a, col) { const u = [Math.cos(a), Math.sin(a)], n = [-u[1], u[0]], q = (f, w) => [x + u[0] * f + n[0] * w, y + u[1] * f + n[1] * w]; S.shape([q(12, 0), q(-4, 5), q(-42, 4), q(-52, 0), q(-42, -4), q(-4, -5)], col || '#23232c'); S.line([q(-34, -10), q(-34, 10)], 4, '#8d95a3'); },
    web(S, x, y, a) { S.line([[x, y], [x - Math.cos(a) * 60, y - Math.sin(a) * 60]], 3, '#f4f6ff'); },
    basketball(S, x, y, a) { S.line([[x, y], [x - Math.cos(a) * 46, y - Math.sin(a) * 46]], 12, '#ffb347', .4); ball0(S, x, y, 13, S.s * 10); },
    banana(S, x, y, a) { c0(S, x, y, a + S.s * 14); },
  };
  function c0(S, x, y, a) { const pts = []; for (let i = 0; i <= 6; i++) { const q = a + i * .4; pts.push([x + Math.cos(q) * 13, y + Math.sin(q) * 13]); } S.line(pts, 9, '#0c0c12'); S.line(pts, 6, '#ffd23f'); }
  // A basketball, turning.
  function ball0(S, x, y, r, a) { const u = [Math.cos(a) * r, Math.sin(a) * r]; S.oval(x, y, r, r, '#e07a2c', 1, '#0c0c12', 2.4); S.line([[x - u[0], y - u[1]], [x + u[0], y + u[1]]], 1.8, '#0c0c12'); S.line([[x + u[1], y - u[0]], [x - u[1], y + u[0]]], 1.8, '#0c0c12'); }
  // A huge head from the side, mouth to the right, open 0..1. (x, y) is the back of the jaw.
  function jaws(S, x, y, z, open, kind, col) {
    const a = open * .62, turn = (px, py, an) => [x + (px * Math.cos(an) - py * Math.sin(an)) * z, y + (px * Math.sin(an) + py * Math.cos(an)) * z];
    if (kind === 'pac') { const c = S.c; c.beginPath(); c.moveTo(x + 30 * z, y); c.arc(x + 30 * z, y, 78 * z, a * .9, TAU - a * .9); c.closePath(); c.fillStyle = col || '#ffd91a'; c.fill(); c.strokeStyle = '#0c0c12'; c.lineWidth = 3; c.stroke(); S.dot(x + 38 * z, y - 44 * z, 8 * z, '#15151c'); return; }
    const skin = col || '#4a9a4a', up = p => turn(p[0], p[1], -a), dn = p => turn(p[0], p[1], a * .8), teeth = kind === 'plain' ? 0 : 6;
    S.shape([[0, 0], ...[...Array(5)].map((_, i) => [30 + i * 25, 0])].map(up).concat([[0, 0]].map(dn)), '#7a1f2c');
    S.shape([[-10, 6], [130, 2], [120, 26], [60, 40], [-6, 40]].map(dn), skin); S.shape([[-14, 0], [136, -2], [142, -26], [110, -42], [60, -52], [40, -74], [6, -70], [-30, -40]].map(up), skin);
    if (kind === 'dragon') { S.shape([[10, -66], [-34, -112], [-10, -54]].map(up), '#f2e6c4'); S.shape([[-24, -44], [-62, -62], [-30, -20]].map(up), '#f2e6c4'); S.dot(...up([126, -26]), 4 * z, '#15151c'); }
    if (kind === 'venom') S.line([[6, 6], [70, 26 + 12 * Math.sin(S.s * 12)], [120, 60], [150, 44]].map(dn), 13 * z, '#e0405a');
    if (kind === 'alien') { S.shape([[-10, -40], [40, -66], [-60, -84], [-130, -60], [-90, -34]].map(up), skin); if (open > .5) S.box(x + 40 * z, y - 8 * z, 70 * z * (open - .5) * 2, 16 * z, 4, '#9aa0ab'); }
    for (let i = 0; i < teeth; i++) { S.shape([[28 + i * 18, 0], [44 + i * 18, 0], [36 + i * 18, 17]].map(up), '#ffffff', 1, '#0c0c12', 1.6); S.shape([[30 + i * 16, 3], [44 + i * 16, 3], [37 + i * 16, -12]].map(dn), '#ffffff', 1, '#0c0c12', 1.6); }
    if (kind === 'venom') S.shape([[40, -50], [96, -36], [66, -28]].map(up), '#ffffff'); else if (kind !== 'alien') { S.oval(...up([62, -38]), 9 * z, 7 * z, '#ffe45c', 1, '#0c0c12'); S.dot(...up([65, -38]), 3.6 * z, '#15151c'); }
  }

  // ------------------------------------------------------------ the acts
  const chest = S => -S.HB * .42, hand = S => -S.HA * .44;
  const ACTS = {
    /* Lifted off the ground without a touch, choked, and simply dropped. */
    choke: { dur: 3.5, ko: 2.35, hits: [[.25, 'cast', 'grip'], [1.4, 'cast', 'grip'], [2.98, 'fall']], draw(S, p) {
      const up = S.e(.35, 1.15) * 50 * (1 - S.q(2.72, 2.98) ** 2), tight = S.e(1.2, 2.2), col = p.color || S.col;
      S.fill('#12060a', .45 * S.e(.2, 1) * (1 - S.e(2.7, 3.1)));
      S.att({ pose: S.pose(p.hand ? [[0, 'guard'], [.3, 'clutch'], [2.68, 'clutch'], [2.8, 'point'], [3.3, 'stand']] : [[0, 'stand'], [.3, 'point'], [1.1, 'clutch'], [2.68, 'clutch'], [2.76, 'point'], [3.3, 'stand']]), x: p.hand ? lerp(-G, G - 42, S.e(0, .35)) - (G - 42 + G) * S.e(3.1, 3.5) : -G });
      const shake = S.on(1, 2.3) ? Math.sin(S.s * 46) * 1.7 * tight : 0;
      if (S.s < 2.98) S.def({ up, x: G + shake, pose: S.s < 2.35 ? S.pose([[0, 'dazed'], [.35, 'neck'], [.7, 'kick'], [.95, 'neck'], [1.2, 'kick'], [1.45, 'neck'], [1.65, 'kick'], [1.95, 'neck'], [2.35, 'limp']]) : 'limp', tint: S.on(1.7, 2.3) && Math.sin(S.s * 30) > .4 ? 'purple' : null }); else S.fall(G, S.o(2.98, 3.3));
      if (S.on(.35, 2.72)) for (let j = 0; j < 3; j++) { const k = (S.s * 1.6 + j / 3) % 1; S.oval(G + shake, -up - S.HB * .5, 26 * (1.5 - k * .9 - .2 * tight), 9 * (1.5 - k * .9), null, k * .9, p.hand ? '#ffffff' : col, 2.6); }
      if (!p.hand && S.on(.3, 2.7)) for (let j = 0; j < 5; j++) { const k = (S.s * 1.1 + j / 5) % 1; S.dot(lerp(-G + 26, G - 18, k), lerp(hand(S), -up - S.HB * .5, k) + Math.sin(k * 9 + j) * 5, 2.6, col, pulse(k)); }
      if (p.say) S.say('A', p.say, p.hand ? 1.2 : 1.3, 1.3);
      S.land(G, 2.98);
    } },
    /* Over the opponent's head, one cut on landing, and the opponent notices a moment later. */
    highground: { dur: 3.7, ko: 2.3, hits: [[.35, 'cast', 'wind'], [1.12, 'cast', 'saber'], [1.3, 'hit', 'saber'], [2.9, 'fall']], draw(S, p) {
      const k = S.q(.4, 1.12), x = lerp(-G, G + 58, k), up = Math.sin(k * Math.PI) * 118, landed = S.s >= 1.12, back = S.e(3.25, 3.65), col = p.color || '#58b8ff', part = S.e(2.3, 2.85);
      if (S.s < 1.12) S.say('A', p.say, .02, 1.05, 6);
      const A = () => S.att({ x: x - (2 * G + 58) * back, up, rot: k * TAU, mid: 1, face: landed && back < .5 ? S.s < 1.34 ? -1 : 1 : 1, pose: S.pose([[0, 'guard'], [.32, 'crouched'], [.46, 'leap'], [.8, 'tuck'], [1.08, 'cutHigh'], [1.26, 'cutDown', 'snap'], [1.55, 'cutDown'], [1.95, 'stand'], [3.2, 'stand'], [3.6, 'guard']]) });
      if (landed) A();
      if (S.s < 2.3) S.def({ pose: S.pose([[0, 'dazed'], [.7, 'sway'], [1.3, 'stand'], [2.3, 'stand']]) });
      else S.def({ pose: 'stand', cuts: [{ from: -.2, to: .42, slant: .12, x: -7 * part }, { from: .42, to: 1.7, slant: .12, x: 24 * part, up: -32 * part * part, rot: -part * .9 }] });
      if (S.on(1.75, 2.5)) { const w = S.q(1.75, 1.95); S.line([[G - 26, -S.HB * .47], [G - 26 + 52 * w, -S.HB * .47 + S.HB * .1 * w]], 3.4, col, 1 - S.q(2.2, 2.5)); }
      if (!landed) { A(); for (let j = 1; j < 5; j++) { const q = Math.max(0, k - j * .07); if (k > .05) S.dot(lerp(-G, G + 58, q), -Math.sin(q * Math.PI) * 118 - 46, 11 - j * 2, col, .35); } }
      S.slash(G, -S.HB * .5, 62, -1.7, 2.2, S.q(1.14, 1.42), col, 18); S.land(G + 58, 1.12, 34); S.land(G, 2.85, 40);
    } },
    /* Drives them back and down, takes the weapon hand, stands over them, and puts the weapon away. */
    mercy: { dur: 5.1, ko: 4.25, hits: [[.1, 'cast', 'saber'], ...[.3, .55, .8, 1.05, 1.28, 1.5].map(t => [t, 'block', 'blade']), [1.95, 'hit', 'saber'], [3.35, 'cast', 'saber'], [4.75, 'fall']], draw(S, p) {
      const col = p.color || '#5dff7a', blows = [.3, .55, .8, 1.05, 1.28, 1.5], adv = S.e(.2, 1.6) * 46, ax = lerp(-G, G + 40 - 98, S.e(.05, .35)) + S.e(.35, 1.6) * 26 - (2 * G - 32) * S.e(4.65, 5.05), bx = G + S.e(.3, 1.6) * 34, down = S.e(1.5, 1.8);
      const A = [[0, 'guard'], [.18, 'cutHigh']]; blows.forEach((t, i) => { A.push([t, i % 2 ? 'cutUp' : 'cutDown', 'snap'], [t + .14, i % 2 ? 'cutHigh' : 'cutLow']); }); A.push([1.78, 'cutHigh'], [1.95, 'cutDown', 'snap'], [2.2, 'cutDown'], [2.5, 'point'], [3.2, 'point'], [3.55, 'stand'], [5, 'stand']);
      const off = S.s >= 3.35;
      S.def({ x: bx, pose: S.pose([[0, 'dazed'], [.28, 'block'], [.5, 'blockLow'], [.75, 'block'], [1, 'blockLow'], [1.25, 'block'], [1.5, 'sway'], [1.8, 'kneel'], [1.95, 'kneel'], [2.05, 'beg'], [2.6, 'kneel'], [4.2, 'kneel']]), rot: S.e(4.2, 4.7) * 1.35, up: S.e(4.2, 4.7) * 9, tint: S.s >= 1.95 ? '+empty' : null });
      S.att({ x: ax, pose: S.pose(A), tint: off ? '+empty' : null });
      blows.forEach((t, i) => { S.slash(ax + 36, -48, 42, i % 2 ? 1.1 : -1.5, i % 2 ? -1.3 : 1.1, S.q(t - .06, t + .16), col, 12); S.burst(bx - 24, -54 + (i % 2) * 14, 30, S.q(t, t + .2), '#ffffff', 9); });
      S.slash(bx - 18, -44, 46, -1.8, 1.4, S.q(1.88, 2.14), col, 17);
      if (S.on(1.95, 3)) { // the hand goes, still holding on
        const k = S.q(1.95, 2.65), x = bx + 12 + 60 * k, y = -50 - Math.sin(k * Math.PI) * 60 + 46 * k; S.c.save(); S.c.translate(x, y); S.c.rotate(k * 11); S.line([[0, 0], [22, 0]], 5, '#8d8d95'); S.dot(0, 0, 6.6, '#0c0c12'); S.dot(0, 0, 5, '#ffd9b0'); S.dot(-5, 0, 3, '#ff9a3c'); S.c.restore();
      }
      if (S.on(3.2, 3.6)) { const k = 1 - S.q(3.3, 3.5); S.line([[ax + 26, -46], [ax + 26 + 40 * k, -50]], 6, col, .8); }
      if (S.s > 3.5) S.glow(ax, -50, 80, '#fff6c9', .22 * S.e(3.5, 3.9));
      S.dizzy(bx, -S.HB * .8, S.on(3.5, 4.5) ? 1 : 0); S.land(bx + 20, 4.7);
    } },
    /* Takes a beating, gets up again, says so, and ends it with the shield, which comes back to the hand. */
    allday: { dur: 4.7, ko: 3.55, hits: [[.3, 'hit', 'jab'], [.62, 'hit', 'jab'], [.98, 'hit', 'smash'], [3.1, 'cast', 'throw'], [3.95, 'block', 'blade'], [4.2, 'fall']], draw(S, p) {
      const hits = [.3, .62, .98], down = S.e(1, 1.2) * (1 - S.e(1.5, 2)), ax = -G - S.o(.98, 1.2) * 16 + 16 * S.e(1.5, 2), bx = lerp(G, -G + 52, S.e(.02, .24)) + (2 * G - 52) * S.e(1.25, 1.75);
      const flying = S.on(3.15, 3.98), k1 = S.q(3.15, 3.55), k2 = S.q(3.55, 3.98), sx = S.s < 3.55 ? lerp(-G + 20, G - 14, k1) : lerp(G - 14, -G - 4, k2), sy = S.s < 3.55 ? -52 : -52 - Math.sin(k2 * Math.PI) * 74;
      S.att({ x: ax, pose: S.pose([[0, 'guard'], [.29, 'guard'], [.33, 'reel', 'snap'], [.55, 'guard'], [.61, 'guard'], [.65, 'reel', 'snap'], [.9, 'dazed'], [.98, 'dazed'], [1.2, 'kneel'], [1.5, 'kneel'], [2, 'guard'], [2.7, 'guard'], [3, 'windup'], [3.15, 'toss', 'snap'], [3.6, 'toss'], [3.88, 'lift'], [4.05, 'clutch'], [4.5, 'guard']]), rot: -.12 * down, tint: flying ? '+empty' : null });
      if (S.s < 3.55) S.def({ x: bx, pose: S.pose([[0, 'dazed'], [.2, 'ready'], [.3, 'jab', 'snap'], [.45, 'ready'], [.62, 'cross', 'snap'], [.8, 'crouched'], [.98, 'uppercut', 'snap'], [1.2, 'uppercut'], [1.7, 'guard'], [2.5, 'guard'], [3.2, 'block']]) }); else S.fall(G + 26 * S.o(3.55, 4), S.q(3.55, 4.15), { up: Math.sin(S.q(3.55, 4.15) * Math.PI) * 42 + 9 * S.q(3.9, 4.15) });
      hits.forEach((t, i) => { S.burst(ax + 8, -S.HA * .7, 34, S.q(t, t + .24), '#ffe45c', 10); S.word(['BAM', 'BIFF', 'OOF'][i], ax - 24 + i * 10, -S.HA - 22, t, '#ff8a2a', 17, .34); });
      S.dizzy(ax, -S.HA * .92, S.on(1.1, 1.9) ? 1 : 0); S.say('A', p.say, 2.02, 1.02);
      if (flying) { S.line([[sx - (S.s < 3.55 ? 44 : -40), sy + (S.s < 3.55 ? 0 : 14)], [sx, sy]], 15, '#ffffff', .35); const w = 17, q = Math.abs(Math.cos(S.s * 24)) * .5 + .5; [['#c0392b', 1], ['#f4f4f4', .76], ['#c0392b', .54], ['#2a5ad0', .34]].forEach(([col, r], i) => S.oval(sx, sy, w * r, w * r * q, col, 1, i ? null : '#0c0c12')); }
      S.burst(G - 10, -56, 80, S.q(3.55, 3.95), '#ffe45c', 16); S.word('POW!', G + 4, -S.HB - 34, 3.55, '#ffd23f', 40, .95); S.burst(-G + 6, -56, 26, S.q(3.97, 4.15), '#bfe6ff', 8); S.land(G + 30, 4.12);
    } },
    /* A ring of sparks opens behind them; one shove, and it snaps shut. It lets them out somewhere above. */
    portal: { dur: 3.5, ko: 1.55, hits: [[.15, 'cast', 'portal'], [1.3, 'cast', 'wind'], [2.1, 'block', 'blade'], [3.1, 'fall']], draw(S, p) {
      const col = p.color || S.col, x = G + 58, open = S.e(.2, .8) * (1 - S.q(1.95, 2.1) ** 2), ax = lerp(-G, G - 52, S.e(.9, 1.3)) - (2 * G - 52) * S.e(2.5, 3), in1 = S.q(1.45, 1.8), high = S.e(2.35, 2.6) * (1 - S.q(3, 3.2));
      S.portal(x, -56, 26, 68, open, col); S.portal(G + 8, -168, 46, 13, high, col);
      if (S.on(.1, .85)) for (let j = 0; j < 14; j++) { const a = j / 14 * TAU + S.s * 10; S.line([[-G + 30 + Math.cos(a) * 16, -56 + Math.sin(a) * 16], [-G + 30 + Math.cos(a + .6) * 24, -56 + Math.sin(a + .6) * 24]], 2, col, .9); }
      if (S.s < 1.8) S.def({ x: lerp(G, x, in1), up: 14 * pulse(in1), sx: 1 - .75 * in1, sy: 1 - .45 * in1, pose: S.pose([[0, 'dazed'], [1.4, 'dazed'], [1.5, 'reel', 'snap'], [1.8, 'star']]), noShadow: in1 > .5 });
      else if (S.s >= 2.6) { const k = S.q(2.6, 3.05); S.def({ x: G + 8, up: 158 * (1 - k * k) + 9 * k, rot: lerp(4.4, 1.45, k), pose: 'fallen' }); }
      S.att({ x: ax, pose: S.pose([[0, 'guard'], [.15, 'circle'], [.35, 'circle', 'soft', { af: [-90, -110] }], [.55, 'circle', 'soft', { af: [20, 40] }], [.8, 'circle'], [1.2, 'overhead'], [1.45, 'shove', 'snap'], [1.95, 'shove'], [2.5, 'stand'], [3.4, 'guard']]) });
      S.burst(x, -56, 70, S.q(2.05, 2.35), col, 18); S.land(G + 8, 3.05); if (p.say) S.say('A', p.say, .3, .95);
    } },
    /* The same few seconds, again and again, until the other one cannot take it any more. */
    timeloop: { dur: 6.3, ko: 5.35, hits: [[.1, 'cast', 'reality'], ...[1.25, 2.25, 3, 3.5, 3.8].map(t => [t, 'hit', 'beam', 'dark']), ...[1.55, 2.5, 3.2, 3.62].map(t => [t, 'cast', 'reality']), [5.85, 'fall']], draw(S, p) {
      const L = [0, 1.6, 2.55, 3.25, 3.65, 3.95], green = '#46ff9a', i = L.findIndex((t, j) => S.s >= t && S.s < (L[j + 1] || 1e9)), looping = i >= 0 && i < 5, t0 = L[Math.max(0, i)], len = looping ? L[i + 1] - t0 : 1, k = looping ? (S.s - t0) / len : 1, dim = S.e(0, .5) * (1 - S.e(5.7, 6.2));
      // Another dimension: dark, coloured bubbles, planets that are not round.
      S.fill('#170a2e', .88 * dim); for (let j = 0; j < 22; j++) { const x = (S.hash(j) - .5) * 620, y = -230 * S.hash(j + 50) + 60, r = 8 + 30 * S.hash(j + 90); S.oval(x + Math.sin(S.s * .7 + j) * 12, y, r, r * .8, ['#6a2fd0', '#d0318f', '#2f7ad0', '#28b59a'][j % 4], .3 * dim); S.ring(x, y, r * 1.3, 2, '#ff7bf0', .25 * dim); }
      const wrist = S.e(0, .3) * (1 - S.e(5.5, 5.9)); for (let j = 0; j < 3; j++) S.ring(-G + 24, -52, 13 + j * 6, 2.4, green, wrist * .9, .5 + j * .2);
      const ring = (x, y, r, a, spin) => { S.ring(x, y, r, 3, green, a); S.ring(x, y, r * .8, 1.6, green, a); for (let j = 0; j < 12; j++) { const an = j / 12 * TAU + spin; S.line([[x + Math.cos(an) * r * .8, y + Math.sin(an) * r * .8], [x + Math.cos(an) * r, y + Math.sin(an) * r]], 2.4, green, a); } S.line([[x, y], [x + Math.cos(-spin * 6) * r * .6, y + Math.sin(-spin * 6) * r * .6]], 3, green, a); };
      const hit = looping && k > .74 && k < .93, rewind = looping && k >= .93; ring(0, -70, 118, .28 * dim, (rewind ? -1 : .3) * S.s * 3);
      S.def({ x: G, up: 0, pose: S.s < 3.95 ? hit || k > .62 && looping ? 'palm' : 'guard' : S.pose([[3.95, 'guard'], [4.3, 'beg'], [5.3, 'beg'], [5.5, 'kneel']]), rot: S.e(5.4, 5.85) * 1.35 });
      const kd = looping ? clamp((k - .76) / .1, 0, 1) * (rewind ? 1 - (k - .93) / .07 : 1) : 0;
      S.att({ x: -G - kd * 26, rot: -kd * 1.3, up: kd * 8, pose: kd > .3 ? 'reel' : S.s > 3.95 ? 'stand' : 'point', tint: hit && kd < .9 ? 'white' : rewind ? 'ghost' : null });
      if (hit) S.beam(G - 20, -56, -G + 6, -50, 20 * (1 - (k - .74) / .19), '#c25bff');
      if (hit) S.burst(-G, -50, 60, (k - .74) / .19, '#ff7bf0', 12);
      if (rewind) { S.fill(green, .22); S.text('◀◀', 0, -70, 44, green, .9); }
      // The line gets shorter as the loops do.
      const line = S.foe + ', I\'ve come to bargain.'; if (i === 0) S.say('A', line, .1, 1.05); else if (i === 1) S.say('A', line, 1.62, .66); else if (i === 2) S.say('A', 'I\'ve come to bargain.', 3.25 - .68, .46); else if (looping) S.say('A', 'Bargain!', t0 + .02, len * .72);
      S.text(['LOOP 1', 'LOOP 2', 'LOOP 3', 'LOOP 87', 'LOOP 4,206', 'LOOP 14,000,605'][Math.max(0, i)], 0, 26, 15, green, dim);
      S.say('B', 'Make it stop!', 4.25, 1.1); S.dizzy(G, -S.HB * .75, S.on(4.1, 5.4) ? 1 : 0); S.land(G + 20, 5.85);
    } },
    /* One gesture and they drift away as dust. */
    dust: { dur: p => p.say ? 4 : 3.2, ko: p => p.say ? 2.7 : 1.9, hits: p => { const d = p.say ? .8 : 0; return [[.5 + d, 'cast', 'cosmic'], [.95 + d, 'cast', 'wind']]; }, draw(S, p) {
      const d = p.say ? .8 : 0, at = .55 + d, col = p.color || '#a8866a', k = S.q(at + .35, at + 1.75);
      if (p.say) S.say('A', p.say, .05, 1.2);
      S.att({ pose: S.pose(p.palm ? [[0, 'guard'], [at - .2, 'drawPalm'], [at, 'palm', 'snap'], [at + 1.8, 'palm'], [at + 2.3, 'stand']] : [[0, 'stand'], [at - .3, 'fist'], [at, 'fist', 'snap', { af: [-34, -96] }], [at + 1.6, 'fist'], [at + 2.2, 'stand']]) });
      S.def({ pose: S.pose([[0, 'dazed'], [at + .2, 'dazed'], [at + .5, 'stand'], [at + .9, 'hang', 'soft', { y: 0 }]]), dust: k, tint: k > 0 ? p.palm ? 'purple' : 'dry' : null });
      if (k > 0) for (let j = 0; j < 60; j++) { const q = S.hash(j * 3), y = q * S.HB * .95, born = at + .35 + S.hash(j) * 1.25, v = S.q(born, born + 1.1); if (v <= 0 || v >= 1) continue; const x = G - 28 + 56 * S.q(at + .35, at + 1.75) * S.hash(j + 7) + v * 105; S.shape([[x, -y - v * 40], [x + 5, -y - 3 - v * 40], [x + 3, -y + 4 - v * 40]], j % 3 ? col : '#5c4636', 1 - v, null); }
      if (p.palm) { S.glow(G, chest(S), 90, col, .7 * pulse(S.q(at, at + 1.6))); S.glow(-G + 30, -50, 34, col, pulse(S.q(at - .3, at + .6))); } else { S.glow(-G + 20, -S.HA * .72, 60, p.glow || '#ffd23f', pulse(S.q(at - .3, at + .5))); if (p.stones) ['#ffb02e', '#a35cff', '#3f8ae0', '#e0405a', '#4ab84a', '#ffe45c'].forEach((q, j) => { const a = j / 6 * TAU + S.s * 3; S.glow(-G + 20 + Math.cos(a) * 26, -S.HA * .72 + Math.sin(a) * 20, 12, q, S.e(.1, .5) * (1 - S.e(at + .3, at + .8))); }); S.text('SNAP!', -G + 26, -S.HA * .72 - 40, 24 + 10 * S.o(at, at + .1), '#ffffff', S.s > at ? 1 - S.q(at + .3, at + .7) : 0); }
      S.flash(at, .35);
    } },
    /* Held up by lightning until the light comes through the bones. */
    zap: { dur: 3.3, ko: 1.95, hits: [[.3, 'cast', 'lightning'], [.8, 'cast', 'lightning'], [1.35, 'cast', 'lightning'], [2.95, 'fall']], draw(S, p) {
      const col = p.color || S.col || '#fff36b', live = S.on(.45, 1.95), n = Math.floor(S.s * 22), up = (p.sky ? 10 : 44) * S.e(.45, 1) * (1 - S.q(2.2, 2.45) ** 2);
      S.fill('#05060f', .5 * S.e(.2, .5) * (1 - S.e(1.95, 2.3))); if (p.say) S.say('A', p.say, .3, 1.5);
      S.att({ pose: S.pose(p.sky ? [[0, 'guard'], [.3, 'call'], [1.9, 'call'], [2.4, 'guard']] : [[0, 'guard'], [.25, 'gather'], [.45, 'cast', 'snap'], [1.9, 'cast'], [2.4, 'guard']]) });
      const bones = live && n % 3 === 0; if (S.s < 2.45) S.def({ up, x: G + (live ? (n % 2 ? 2 : -2) : 0), pose: live ? 'star' : S.s < 1 ? 'dazed' : 'limp', tint: S.s > 1.95 ? 'burnt' : live && n % 3 === 1 ? 'white' : null, bones: bones ? { col: '#ffffff' } : 0 }); else S.fall(G, S.o(2.45, 2.85), { tint: 'burnt' });
      if (live) { const y = -up - S.HB * .5; for (let j = 0; j < 3; j++) if (p.sky) S.bolt(G + (j - 1) * 30, -330, G + (j - 1) * 6, y - 14, col, 5, n * 3 + j); else S.bolt(-G + 30, -52, G, y + (j - 1) * 22, col, 3.6, n * 3 + j); for (let j = 0; j < 4; j++) { const a = S.hash(n + j * 5) * TAU; S.bolt(G, y, G + Math.cos(a) * 58, y + Math.sin(a) * 58, col, 1.8, n + j * 7); } S.glow(G, y, 100, col, .5); }
      S.boom(G, -up - S.HB * .4, 74, 1.95, .6, col); S.smoke(G, -60, 30, S.q(2.4, 3.2), '#5a5a60', 6); S.flash(1.95, .2, '#ffffff', .8); S.land(G, 2.85);
    } },
    /* Frozen solid, a moment of quiet, and one tap. */
    shatter: { dur: 3.4, ko: 1.9, hits: [[.3, 'cast', 'ice'], [1.9, 'hit', 'ice', 'frost']], draw(S, p) {
      const ice = S.e(.45, 1), near = p.shot ? 0 : S.e(1.2, 1.6), ax = lerp(-G, G - 50, near) - (2 * G - 50) * near * S.e(2.7, 3.2), hit = 1.9;
      S.att({ x: ax, pose: S.pose(p.shot ? [[0, 'guard'], [.35, 'aim'], [1, 'stand'], [1.65, 'aim'], [2.3, 'aim'], [3, 'stand']] : [[0, 'guard'], [.25, 'gather'], [.45, 'cast', 'snap'], [1, 'cast'], [1.3, 'guard'], [1.7, 'ready'], [hit, p.kick ? 'highkick' : 'uppercut', 'snap'], [2.3, p.kick ? 'highkick' : 'uppercut'], [2.7, 'stand'], [3.3, 'guard']]) });
      if (S.on(.4, 1.05)) { for (let j = 0; j < 9; j++) { const k = (S.s * 3 + j / 9) % 1; S.shape([[0, -5], [9, 0], [0, 5]].map(q => [lerp(-G + 34, G - 10, k) + q[0], lerp(-52, chest(S) + (j % 3 - 1) * 24, k) + q[1]]), '#e8fbff', 1, '#4aa8d8', 1.2); } S.beam(-G + 30, -52, G - 6, chest(S), 12, '#a8ecff', .6); }
      if (S.s < hit) { S.def({ pose: S.pose([[0, 'dazed'], [.45, 'block'], [.9, 'block']]), tint: ice > .5 ? 'ice' : null }); if (ice > .1) { S.box(G - 38 * ice, -S.HB * 1.04 * ice, 76 * ice, S.HB * 1.06 * ice, 12, '#a8ecff', .38, '#e8fbff'); S.line([[G - 24, -S.HB * .86], [G - 24, -S.HB * .5]], 5, '#ffffff', .7 * ice); S.line([[G - 14, -S.HB * .9], [G - 14, -S.HB * .74]], 4, '#ffffff', .7 * ice); } }
      if (p.shot && S.on(1.8, 1.9)) S.line([[-G + 30, -54], [G - 30, -52]], 4, '#ffe08a'); if (p.say) S.say('A', p.say, .95, .9);
      S.shards(G, chest(S), 105, S.q(hit, hit + 1.1), ['#a8ecff', '#e8fbff', '#6fc8ee'], 30, 13); S.burst(G, chest(S), 95, S.q(hit, hit + .35), '#e8fbff', 16); S.smoke(G, -30, 60, S.q(hit, hit + 1), '#e8fbff', 9); S.flash(hit, .16);
      for (let j = 0; j < 8; j++) if (S.s > hit + .7) { const x = G + (S.hash(j) - .5) * 100; S.shape([[x, 0], [x + 9, -9 * S.hash(j + 4) - 5], [x + 16, 0]], '#a8ecff', S.q(hit + .7, hit + .9), '#4aa8d8', 1.2); }
    } },
    /* The mask comes off, and out comes the fire. */
    toasty: { dur: 3.5, ko: 1.9, hits: [[.3, 'cast', 'whip'], [.85, 'cast', 'fire'], [1.3, 'cast', 'fire'], [2.6, 'fall']], draw(S, p) {
      const mask = p.skull && S.on(.45, 2.6), k = S.on(.85, 1.95), x0 = -G + 22, y0 = -S.HA * .74, col = p.color;
      S.fill('#1c0802', .45 * S.e(.4, .9) * (1 - S.e(2, 2.4)));
      S.att({ pose: S.pose(p.hands ? [[0, 'guard'], [.6, 'gather'], [.85, 'cast', 'snap'], [1.95, 'cast'], [2.6, 'stand']] : [[0, 'guard'], [.35, 'temple'], [.7, 'inhale'], [.9, 'roar', 'snap'], [1.95, 'roar'], [2.5, 'stand']]), tint: mask ? '+skull' : null });
      const ash = S.q(2.35, 2.85); if (S.s < 1.2) S.def({ pose: S.pose([[0, 'dazed'], [.9, 'dazed'], [1.2, 'armsUp']]), tint: S.s > 1 ? 'burnt' : null }); else if (ash < 1) S.def({ pose: 'armsUp', bones: { col: S.s < 1.9 ? '#3a2c24' : '#f4f1e4' }, cuts: ash > 0 ? [{ from: -.1, to: .3, x: -8 * ash, up: -14 * ash, rot: .8 * ash }, { from: .3, to: .52, x: 12 * ash, up: -30 * ash, rot: -1.2 * ash }, { from: .52, to: 1.2, x: 4 * ash, up: -50 * ash * ash, rot: .5 * ash }] : null }); else { S.oval(G, -5, 34, 8, '#4a4038', 1, '#0c0c12'); S.oval(G + 5, -17, 14, 12, '#f4f1e4', 1, '#0c0c12'); S.dot(G + 1, -18, 3, '#15151c'); S.dot(G + 10, -18, 3, '#15151c'); }
      if (k) { const w = S.e(.85, 1); for (let j = 0; j < 40; j++) { const q = (S.s * 2.6 + S.hash(j)) % 1; S.dot(lerp(p.hands ? -G + 32 : x0, G + 26, q * w), lerp(p.hands ? -50 : y0, chest(S), q) + (S.hash(j + 60) - .5) * 70 * q, 5 + 19 * q * (1 - q * .4), q < .3 ? '#fffbe0' : q < .6 ? (col || '#ffb02e') : '#ff6a1c', .8 * (1 - q * .5)); } }
      S.fire(G, 0, 62, 100, S.e(1, 1.2) * (1 - S.e(2.1, 2.5))); S.word(p.word || 'TOASTY!', G - 20, -S.HB - 40, 1.95, '#ffd23f', 25, .95); if (p.say) S.say('A', p.say, .05, .85);
    } },
    /* Get over here. */
    spear: { dur: 3.2, ko: 1.65, hits: [[.3, 'cast', 'whip'], [.55, 'hit', 'blade'], [1.65, 'hit', 'smash', 'rocks'], [2.85, 'fall']], draw(S, p) {
      const out1 = S.q(.35, .55), pull = S.e(.95, 1.25), bx = lerp(G, -G + 50, pull), tip = lerp(-G + 30, bx - 12, S.s < .55 ? out1 : 1), launch = S.s >= 1.65;
      S.att({ pose: S.pose([[0, 'guard'], [.25, 'windup'], [.4, 'toss', 'snap'], [.8, 'toss'], [1, 'windup'], [1.3, 'crouched'], [1.55, 'crouched'], [1.65, 'uppercut', 'snap'], [2.1, 'uppercut'], [2.6, 'guard']]) });
      if (!launch) S.def({ x: bx, pose: S.pose([[0, 'dazed'], [.5, 'dazed'], [.58, 'reel', 'snap'], [.95, 'reel'], [1.2, 'hug'], [1.6, 'dazed']]) }); else { const k = S.q(1.65, 2.75); S.def({ x: lerp(-G + 50, G + 8, k), up: Math.sin(k * Math.PI) * 150 + 9 * k, rot: k * (TAU + 1.45), mid: k < .9, pose: k < .8 ? 'star' : 'fallen' }); }
      if (S.on(.35, 1.3)) { const n = 12; for (let j = 0; j <= n; j++) S.oval(lerp(-G + 28, tip, j / n), -54 + Math.sin(j * 1.2 + S.s * 22) * 4 * (1 - pull), 6, 3.6, null, 1, p.color || '#d8b84a', 2.6); S.shape([[tip + 14, -54], [tip - 6, -62], [tip - 6, -46]], '#d8dee8'); }
      S.say('A', p.say, .45, .8); S.burst(-G + 48, -80, 80, S.q(1.65, 2), '#ffb02e', 15); S.fire(-G + 44, -50, 30, 90, pulse(S.q(1.6, 2.1))); S.land(G + 8, 2.75);
    } },
    /* A mouth far too big for them. */
    chomp: { dur: 3.4, ko: 1.75, hits: [[.2, 'cast', 'shadow'], [.9, 'cast', 'sonic'], [1.75, 'hit', 'claw'], [3, 'fall']], draw(S, p) {
      const kind = p.kind || 'dragon', z = (p.size || 1) * 1.15 * S.o(.35, .85), lunge = S.q(1.45, 1.75) ** 2, back = S.e(2.3, 2.7), open = S.s < 1.75 ? S.e(.8, 1.4) : Math.max(0, .22 * Math.sin((S.s - 1.75) * 22) * (1 - S.q(1.75, 2.3))) + S.e(2.35, 2.5) * (1 - S.e(2.6, 2.75)), x = -G - 14 + lunge * 98 - back * 130, y = -S.HB * .5, gone = S.on(1.75, 2.45);
      if (p.dark) S.fill('#040408', .93 * S.e(0, .3) * (1 - S.e(2.2, 2.6)));
      S.att({ pose: S.pose([[0, 'guard'], [.35, p.pose || 'call'], [1.4, p.pose || 'call'], [1.75, 'roar', 'snap'], [2.3, 'roar'], [2.9, 'stand']]), alpha: p.self ? 1 - S.e(.3, .7) + S.e(2.5, 2.9) : 1 });
      if (S.s < 1.75) S.def({ x: G + 16, pose: S.pose([[0, 'dazed'], [.8, 'dazed'], [1.1, 'block'], [1.6, 'beg']]) }); else if (!gone) { const k = S.q(2.45, 2.95); S.def({ x: lerp(-10, G + 18, k), up: 40 * (1 - k) + Math.sin(k * Math.PI) * 60 + 9 * k, rot: k * (1.45 + TAU), mid: k < .9, pose: 'fallen', tint: p.kind === 'pac' ? null : 'dry' }); }
      if (z > .05 && back < 1) { if (p.ghost) S.glow(x + 50, y, 170, p.color || '#ff8a2a', .5); jaws(S, x, y, z * (1 - back * .8), open, kind, p.color); if (kind === 'pac') for (let j = 0; j < 5; j++) if (x + 70 < 10 + j * 24) S.dot(10 + j * 24, y, 5, '#ffe9a8', S.s < 1.75 ? 1 : 0); }
      S.word(p.word || 'CHOMP!', G - 10, -S.HB - 42, 1.75, '#ff5a3c', 28, .75); if (p.say) S.say('A', p.say, .15, 1); if (S.s >= 2.45) S.land(G + 18, 2.95);
    } },
    /* The soul goes one way, what is left of them stays. */
    souls: { dur: 3.5, ko: 2.1, hits: [[.3, 'cast', 'drain'], [1.2, 'cast', 'drain'], [2.9, 'fall']], draw(S, p) {
      const col = p.color || '#7dff9a', k = S.e(.6, 2.1), up = 22 * S.e(.4, .9) * (1 - S.q(2.2, 2.4) ** 2), near = p.close ? S.e(.05, .45) * (1 - S.e(2.8, 3.3)) : 0, ax = lerp(-G, G - 46, near);
      S.fill('#050a0c', .55 * S.e(.2, .7) * (1 - S.e(2.2, 2.7)));
      if (S.s < 2.4) S.def({ up, pose: S.s < 2.1 ? S.pose([[0, 'dazed'], [.6, 'hang', 'soft', { y: 0 }], [2.1, 'limp']]) : 'limp', tint: k > .55 ? 'dry' : k > .25 ? 'grey' : null, sx: 1 - .3 * k }); else S.fall(G, S.o(2.4, 2.8), { tint: 'dry', sx: .72 });
      S.att({ x: ax, pose: S.pose([[0, 'guard'], [.3, 'drawPalm'], [.55, 'clutch', 'snap'], [2.1, 'clutch'], [2.4, 'lift'], [3, 'stand']]) });
      const x0 = G, y0 = -up - S.HB * .72, x1 = ax + 26, y1 = p.close ? -S.HA * .72 : -56;
      if (S.on(.5, 2.35)) for (let j = 0; j < 26; j++) { const q = (S.s * .9 + S.hash(j)) % 1; S.dot(lerp(x0, x1, q), lerp(y0, y1, q) + Math.sin(q * 8 + j) * 15 * pulse(q), 6.5 * (1 - q * .5), j % 4 ? col : '#ffffff', .75 * pulse(q)); }
      if (S.on(1.3, 2.4)) { const q = S.e(1.3, 2.3), x = lerp(x0, x1, q), y = lerp(y0, y1, q) - 20 * pulse(q); S.glow(x, y, 40, col, .8); S.oval(x, y, 12, 14, col, .9, '#ffffff', 1.6); S.dot(x - 4, y - 2, 2.2, '#0c0c12'); S.dot(x + 4, y - 2, 2.2, '#0c0c12'); S.oval(x, y + 6, 2.6, 3.6, '#0c0c12', 1); }
      if (S.s > 2.1) S.glow(ax, -50, 90, col, .6 * (1 - S.q(2.3, 3))); if (p.say) S.say('A', p.say, .2, 1.2); S.land(G, 2.8);
    } },
    /* Out comes a big cartoon heart, still beating. */
    heart: { dur: 3.5, ko: 2.2, hits: [[.55, 'hit', 'smash'], [1.2, 'block'], [1.6, 'block'], [2, 'block'], [2.85, 'fall']], draw(S, p) {
      const near = S.e(.15, .5) * (1 - S.e(2.9, 3.4)), ax = lerp(-G, G - 48, near), k = S.e(.75, 1.05), beat = 1 + .16 * Math.max(0, Math.sin(S.s * 15.7)) * (1 - S.e(1.9, 2.2));
      if (S.s < 2.2) S.def({ x: G, pose: S.pose([[0, 'dazed'], [.5, 'dazed'], [.6, 'reel', 'snap'], [1.1, 'sway'], [1.5, 'stand'], [2.2, 'neck']]) }); else S.fall(G, S.o(2.2, 2.7));
      S.att({ x: ax, pose: S.pose([[0, 'guard'], [.35, 'ready'], [.55, 'cross', 'snap'], [.75, 'cross'], [1.05, 'fist'], [2.6, 'fist'], [3.2, 'guard']]) });
      S.burst(G - 10, chest(S), 48, S.q(.55, .85), '#ffb02e', 12);
      if (S.on(.75, 2.75)) { const x = lerp(G - 12, ax + 22, k), y = lerp(chest(S), -S.HA * .8, k), r = 14 * beat, col = S.s < 2.1 ? '#ff4a6a' : '#8d8d92'; heart(S, x, y, r, col); if (S.s < 2.1) { S.ring(x, y, r * 1.6 * beat, 2, '#ff8aa0', .6); S.text('ba-dump', x - 4, y - 28, 10, '#ffffff', beat > 1.08 ? 1 : .2); } }
      S.land(G + 10, 2.7);
    } },
    /* Five quick taps. A few steps later, that is that. */
    fivepoint: { dur: 4.1, ko: 3, hits: [...[.5, .62, .74, .86, .98].map(t => [t, 'block']), [1.5, 'cast', 'cosmic'], [3.5, 'fall']], draw(S, p) {
      const near = S.e(.1, .45), ax = lerp(-G, G - 46, near) - 44 * S.e(1.3, 1.7) - (2 * G - 90) * S.e(3.3, 3.9), steps = S.e(1.7, 2.9), x = G + 34 * steps, taps = [.5, .62, .74, .86, .98], pts = [[-9, 8], [9, 6], [-7, -10], [8, -11], [0, 0]];
      S.fill('#2a0a08', .35 * S.e(.3, .6) * (1 - S.e(1.4, 1.9)));
      if (S.s < 3) S.def({ x, pose: steps > 0 && steps < 1 ? S.pose([[1.7, 'stand'], [1.95, 'sidekick', 'soft', { lf: [70, 100], lean: 0, x: 0, af: [80, 92], ab: [100, 88], reach: [1, 1, 1, 1] }], [2.2, 'stand'], [2.45, 'sidekick', 'soft', { lf: [70, 100], lean: 0, x: 0, af: [80, 92], ab: [100, 88], reach: [1, 1, 1, 1] }], [2.9, 'stand']]) : S.s < 1.2 ? S.pose([[0, 'dazed'], [.48, 'dazed'], [.6, 'sway'], [1.2, 'stand']]) : 'stand', face: S.s > 1.65 ? -1 : 1 }); else S.fall(x, S.o(3, 3.45));
      const A = [[0, 'guard'], [.42, 'ready']]; taps.forEach((t, i) => A.push([t, i % 2 ? 'cross' : 'jab', 'snap'], [t + .06, 'ready'])); A.push([1.3, 'stand']); S.att({ x: ax, pose: S.pose(A), face: S.on(1.4, 3.8) ? -1 : 1 });
      pts.forEach((q, i) => { const px = x + q[0] - 4, py = chest(S) + q[1]; S.burst(px, py, 26, S.q(taps[i], taps[i] + .18), '#ffe45c', 7); if (S.s > taps[i] && S.s < 3) { S.dot(px, py, 3.4, '#ff3b2a', 1); S.glow(px, py, 12, '#ff3b2a', .6 + .4 * Math.sin(S.s * 9)); } });
      if (S.on(1.7, 3)) S.text(String(Math.min(5, 1 + Math.floor(steps * 5))), x, -S.HB - 18, 24, '#ffe45c'); heart(S, x, chest(S), 12 + 12 * S.q(3, 3.3), '#ff4a6a', S.on(3, 3.3) ? 1 - S.q(3.05, 3.3) : 0); S.land(x + 12, 3.45);
    } },
    /* Hammered into the ground until only the head is left. */
    plant: { dur: 3.6, ko: 2, hits: [[.75, 'hit', 'smash', 'rocks'], [1.4, 'hit', 'smash', 'rocks'], [2, 'hit', 'smash', 'rocks']], draw(S, p) {
      const at = [.75, 1.4, 2], near = S.e(.1, .5) * (1 - S.e(3, 3.5)), ax = lerp(-G, G - 74, near), depth = at.reduce((d, t) => d + S.o(t, t + .08) * .24, 0) * S.HB, c = S.c;
      c.save(); c.beginPath(); c.rect(-1500, -1100, 3000, 1100); c.clip(); S.def({ up: -depth, pose: 'dazed', noShadow: 1, sy: 1 - .12 * at.reduce((d, t) => Math.max(d, pulse(S.q(t, t + .2))), 0) }); c.restore();
      if (depth > 1) { S.oval(G, 0, 34, 8, null, 1, '#3c2c1c', 5); for (let j = 0; j < 9; j++) S.shape([[G + (j - 4) * 9 - 6, 3], [G + (j - 4) * 9, -7 - 7 * S.hash(j)], [G + (j - 4) * 9 + 6, 4]], '#7a5c3c'); }
      const swing = t => { const v = S.s - t; return v < -.35 ? 0 : v < 0 ? -1.2 * S.e(t - .38, t - .12) + 2.5 * S.q(t - .12, t) ** 2 : 1.3 * (1 - S.e(t + .1, t + .32)); }, i = S.s < 1.05 ? 0 : S.s < 1.7 ? 1 : 2, a = near > .3 ? swing(at[i]) : 0;
      S.att({ x: ax, pose: a < -.2 ? 'overhead' : a > .5 ? 'slam' : 'guard', tint: '+empty' });
      if (S.s < 3.2) { c.save(); c.translate(ax + 10, -56); c.rotate(a); S.box(-5, -78, 10, 84, 3, '#8a5a30'); S.box(-24, -112, 62, 40, 6, p.color || '#8d95a3'); S.box(-24, -96, 62, 8, 0, '#d8b84a', 1, null); c.restore(); }
      at.forEach((t, j) => { const y = -Math.max(18, S.HB * (.96 - .24 * j)); S.burst(G, y, 60, S.q(t, t + .3), '#ffe45c', 13); S.land(G, t, 60); S.word(['BONK', 'BONK', p.word || 'BONK!'][j], G + 8, y - 36, t, '#ffd23f', 20 + j * 7, .5); }); S.dizzy(G, -S.HB * .3, S.s > 2.4 && S.s < 3.3 ? 1 : 0); if (p.say) S.say('A', p.say, 2.35, .95);
    } },
    /* Something very heavy comes down on them, and they are very flat. */
    squash: { dur: 3.3, ko: 1.35, hits: [[.7, 'cast', 'wind'], [1.35, 'hit', 'smash', 'rocks'], [2.85, 'block']], draw(S, p) {
      const obj = OBJ[p.obj] ? p.obj : 'boot', z = p.size || 1.15, k = S.q(1.05, 1.35) ** 2, lift = S.e(2.1, 2.5), y = -330 * (1 - k) - 330 * lift, flat = S.s >= 1.35, un = S.e(2.7, 2.9);
      const shadow = S.e(.4, 1.3) * (1 - lift); S.oval(G, 1, 70 * shadow * z, 15 * shadow, '#000000', .5);
      S.att({ x: p.self ? lerp(-G, G, S.e(.4, .9)) - 2 * G * S.e(2.4, 3) : -G, up: p.self ? 400 * S.e(.3, .7) * (1 - S.e(2.4, 2.9)) : 0, alpha: p.self && S.on(.7, 2.4) ? 0 : 1, pose: S.pose([[0, 'guard'], [.35, p.self ? 'crouched' : p.pose || 'call'], [1.15, p.self ? 'leap' : p.pose || 'call'], [1.35, p.self ? 'leap' : 'pound', 'snap'], [2.1, p.self ? 'leap' : 'pound'], [2.7, 'stand']]) });
      const wob = flat ? Math.sin((S.s - 1.35) * 24) * .12 * (1 - S.q(1.35, 2.2)) : 0;
      S.def({ pose: S.pose([[0, 'dazed'], [.7, 'dazed'], [1.1, 'armsUp']]), sy: flat ? .1 + un * .1 : 1, sx: flat ? 1.7 + wob : 1, x: G });
      if (S.on(.6, 1.35)) S.text('!', G, -S.HB - 22, 30, '#ffe45c');
      if (S.s > .95 && lift < 1) OBJ[obj](S, G, flat ? y - S.HB * .07 : y - S.HB * (1 - k) * .1, z, p.color);
      S.burst(G, -8, 110, S.q(1.35, 1.75), '#ffffff', 16); S.land(G, 1.35, 110); S.shards(G, -6, 90, S.q(1.35, 2), '#7a5c3c', 10, 8); S.word(p.word || 'SQUASH!', -10, -S.HB - 34, 1.38, '#ffd23f', 27, .75); if (p.say) S.say('A', p.say, .1, .95);
    } },
    /* Toys come apart. */
    pieces: { dur: 3.4, ko: 1.8, hits: [[.5, 'block'], [1.1, 'cast', 'smash'], [1.8, 'hit', 'smash', 'rocks'], [2.6, 'fall']], draw(S, p) {
      const near = S.e(.1, .5) * (1 - S.e(2.7, 3.3)), ax = lerp(-G, G - 48, near), k = S.o(1.8, 2.3), g = S.q(1.8, 2.55), drop = 60 * g * g, lift = 30 * S.e(.6, 1.1), pull = S.on(1.1, 1.8) ? S.q(1.1, 1.8) : 0;
      if (S.s < 1.8) S.def({ up: lift, x: G + Math.sin(S.s * 60) * 1.6 * pull, sx: 1 + .22 * pull, sy: 1 - .06 * pull, pose: S.pose([[0, 'dazed'], [.6, 'star'], [1.8, 'star']]) });
      else S.def({ up: lift * (1 - g), noShadow: 1, pose: 'star', cuts: [{ from: -.2, to: .3, x: -26 * k, up: -6 * g, rot: -1.1 * k }, { from: .3, to: .52, x: 10 * k, up: 60 * k - drop * 1.6, rot: 2.4 * k }, { from: .52, to: 1.6, x: 46 * k, up: 78 * k - drop * 2.2, rot: 4.4 * k }] });
      S.att({ x: ax, pose: S.pose([[0, 'guard'], [.45, 'hug'], [.7, 'lift'], [1.7, 'lift'], [1.8, 'armsUp', 'snap'], [2.5, 'roar'], [3, 'guard']]) });
      S.word(p.word || 'POP!', G + 6, -S.HB - 40, 1.8, '#ff8a2a', 34, .8); S.burst(G, chest(S) - lift, 90, S.q(1.8, 2.15), '#ffe45c', 15); for (let j = 0; j < 7; j++) { const q = S.q(1.8, 2.7); if (q > 0 && q < 1) star(S, G + (S.hash(j) - .5) * 170 * out(q), -50 - 70 * pulse(q) * S.hash(j + 3) + 40 * q, 6, '#ffe45c', 1 - q); } S.land(G + 20, 2.55);
    } },
    /* Everything they have in one enormous beam. */
    beam: { dur: 3.8, ko: 1.95, hits: [[.2, 'cast', 'cosmic'], [.7, 'cast', 'cosmic'], [1.35, 'cast', 'wave'], [1.95, 'hit', 'wave', 'explosion'], [3.68, 'fall']], draw(S, p) {
      const col = p.color || S.col, ch = S.e(.1, 1.3), on = S.on(1.35, 2.45), w = (p.size || 1) * 62 * S.o(1.35, 1.5) * (1 - S.q(2.15, 2.45)), eyes = p.from === 'eyes', x0 = -G + (eyes ? 14 : 36), y0 = eyes ? -S.HA * .72 : p.from === 'mouth' ? -S.HA * .68 : -50, posed = p.pose || (eyes ? 'gaze' : 'cast');
      S.fill('#05060f', .55 * ch * (1 - S.e(2.3, 2.7)));
      if (!on && S.s < 1.35) for (let j = 0; j < 16; j++) { const q = (S.s * 1.7 + S.hash(j)) % 1, a = S.hash(j + 30) * TAU, r = 90 * (1 - q); S.line([[x0 + Math.cos(a) * r, y0 + Math.sin(a) * r], [x0 + Math.cos(a) * r * .8, y0 + Math.sin(a) * r * .8]], 2.4, col, q * ch); }
      S.att({ pose: S.pose([[0, 'guard'], [.35, p.wind || 'cup'], [1.28, p.wind || 'cup'], [1.38, posed, 'snap'], [2.4, posed], [3, 'stand']]), x: -G - 9 * (on ? 1 : 0) });
      if (S.s < 1.95) S.def({ pose: S.pose([[0, 'dazed'], [1.1, 'dazed'], [1.35, 'block'], [1.95, 'reel']]), x: G + 12 * S.q(1.4, 1.95), tint: on && S.s > 1.45 ? 'dark' : null }); else S.away(1.95, 3.8, { tint: 'burnt' });
      if (S.s < 1.4) { S.glow(x0, y0, 46 * ch, col, .9); S.dot(x0, y0, 12 * ch * (1 + .12 * Math.sin(S.s * 40)), '#ffffff'); }
      if (on) { S.beam(x0, y0, 900, eyes ? lerp(y0, chest(S), 5) : chest(S), w * (eyes ? .45 : 1), col); S.glow(x0, y0, w * 1.4, '#ffffff', .9); if (S.s < 1.95) S.def({ pose: 'block', x: G + 12 * S.q(1.4, 1.95), tint: 'dark', alpha: .7, noShadow: 1 }); if (p.coil) { const pts = []; for (let i = 0; i < 40; i++) pts.push([x0 + i * 12, y0 + (chest(S) - y0) * Math.min(1, i / 11) + Math.sin(i * .6 - S.s * 40) * w * .75]); S.line(pts, 5, p.coil, .9); } }
      if (p.say) S.say('A', p.say, .15, p.long || 1.2); S.flash(1.36, .2, '#ffffff', .7); S.boom(G + 20, chest(S), 85, 1.95, .7, col);
    } },
    /* A ball of power held overhead until it is bigger than both of them. */
    bomb: { dur: 4, ko: 2.35, hits: [[.3, 'cast', 'cosmic'], [1, 'cast', 'cosmic'], [1.7, 'cast', 'orb'], [2.35, 'hit', 'orb', 'explosion']], draw(S, p) {
      const col = p.color || S.col, grow = S.e(.2, 1.55), r = 58 * grow * (p.size || 1), k = S.q(1.7, 2.35), x = lerp(-G, G, k * k), y = lerp(-S.HA - 18 - r, -30, k * k), dome = S.o(2.35, 2.9), fade = 1 - S.e(2.9, 3.5);
      S.fill('#04050c', .6 * grow * (1 - S.e(2.6, 3.2)));
      if (S.s < 1.6) for (let j = 0; j < 22; j++) { const q = (S.s * .8 + S.hash(j)) % 1; S.dot(lerp((S.hash(j + 20) - .5) * 560, x, q), lerp(20, y, q * q), 3, j % 3 ? col : '#ffffff', .8 * pulse(q)); }
      S.att({ up: p.fly ? 34 * S.e(.1, .6) * (1 - S.e(3, 3.5)) : 0, pose: S.pose([[0, 'guard'], [.3, 'armsUp'], [1.6, 'armsUp'], [1.8, p.pose || 'toss', 'snap'], [2.6, p.pose || 'toss'], [3.2, 'stand']]) });
      if (S.s < 2.75) S.def({ pose: S.pose([[0, 'dazed'], [1.4, 'dazed'], [1.8, 'armsUp'], [2.3, 'kneel']]), tint: S.s > 2.2 ? 'dark' : null }); else S.fall(G, 1, { tint: 'burnt' });
      if (S.s < 2.35 && r > 1) { const yy = y - (p.fly ? 30 * (1 - k) : 0); S.glow(x, yy, r * 1.7, col, .6); S.oval(x, yy, r, r, col, .95, '#ffffff', 2); S.oval(x - r * .2, yy - r * .2, r * .62, r * .62, '#ffffff', .5); if (p.star) star(S, x, yy, r * .7, '#ffffff', .8); for (let j = 0; j < 4; j++) { const a = S.hash(j + Math.floor(S.s * 18) * 4) * TAU; S.bolt(x, yy, x + Math.cos(a) * r * 1.25, yy + Math.sin(a) * r * 1.25, '#ffffff', 1.6, j + Math.floor(S.s * 18)); } }
      if (S.s >= 2.35) { S.glow(G, -20, 260 * dome, col, .8 * fade); S.oval(G, 0, 170 * dome, 150 * dome, col, .6 * fade); S.oval(G, 0, 120 * dome, 108 * dome, '#ffffff', .75 * (1 - S.e(2.6, 3.1))); S.ring(G, -4, 230 * dome, 8 * fade, '#ffffff', fade, .3); }
      if (p.say) S.say('A', p.say, 1.1, .9, r); S.flash(2.35, .3, '#ffffff', .95); S.shards(G, -20, 130, S.q(2.4, 3.3), '#5a4a3c', 12, 9);
    } },
    /* The screen goes dark, and all that is left is the hits. */
    rush: { dur: 4, ko: 2.75, hits: p => [[.2, 'cast', p.fists ? 'smash' : 'blade'], ...Array.from({ length: 9 }, (_, j) => [.6 + j * .17, 'block', p.fists ? 'jab' : 'blade']), [2.75, 'hit', p.fists ? 'smash' : 'blade', p.fists ? 'rocks' : null], [3.4, 'fall']], draw(S, p) {
      const n = Math.floor(S.q(.55, 2.2) * 12), on = S.on(.55, 2.2), black = (p.black ? 1 : .82) * S.e(.15, .5) * (1 - S.e(2.75, 3)), col = p.color || S.col, dash = S.e(.25, .5), air = p.air ? 60 * S.e(.5, .7) * (1 - S.q(2.6, 2.75) ** 2) : 0, side = n % 2 ? 1 : -1;
      S.fill(p.black ? '#000000' : '#060611', black);
      const hide = p.black && on;
      if (!hide) { if (S.s < 2.75) S.def({ up: air, x: G + (on ? (n % 2 ? 4 : -4) : 0), rot: on ? (S.hash(n) - .5) * .5 : 0, mid: 1, pose: on ? ['reel', 'sway', 'hang'][n % 3] : 'dazed', tint: on && n % 2 ? 'white' : null }); else S.fall(G, S.o(2.75, 3.25), { }); }
      if (!hide || S.s < .55) {
        if (on) { for (let j = 0; j < 3; j++) { const m = n - j, sd = m % 2 ? 1 : -1; S.att({ x: G + sd * (46 + 14 * S.hash(m)), up: air + (S.hash(m + 9) - .4) * 50, face: -sd, alpha: 1 - j * .36, noShadow: 1, pose: p.fists ? ['cross', 'uppercut', 'sidekick', 'hook'][m & 3] : ['cutDown', 'cutUp', 'cutLow'][Math.abs(m) % 3] }); } }
        else { const end = S.s >= 2.2, x = S.s < .55 ? lerp(-G, G - 50, dash) : S.s < 2.45 ? G - 50 : p.through ? lerp(G - 50, G + 70, S.q(2.62, 2.75)) : G - 50; S.att({ x: x - (x + G) * S.e(3.3, 3.8), up: p.air && end ? 105 * S.e(2.2, 2.5) * (1 - S.q(2.6, 2.75) ** 2) : 0, pose: S.pose([[0, 'guard'], [.3, 'ready'], [.55, p.fists ? 'cross' : 'cutDown', 'snap'], [2.2, 'guard'], [2.5, p.fists ? p.kick ? 'chamber' : 'crouched' : 'cutHigh'], [2.75, p.fists ? p.kick ? 'highkick' : 'uppercut' : 'cutDown', 'snap'], [3.1, p.black ? 'stand' : p.fists ? 'uppercut' : 'cutDown'], [3.5, 'stand']]) }); }
      }
      for (let j = Math.max(0, n - 3); j <= n; j++) if (on) { const at = .55 + j * .1375, k = S.q(at, at + .26), a = S.hash(j * 5) * TAU, y = chest(S) - air + (S.hash(j * 3) - .5) * 40; if (p.fists) S.burst(G + (S.hash(j) - .5) * 44, y, 50, k, j % 2 ? '#ffffff' : col, 10); else { const L = 120; S.line([[G - Math.cos(a) * L, y - Math.sin(a) * L * .7], [G + Math.cos(a) * L, y + Math.sin(a) * L * .7]], 9 * (1 - k), col, 1 - k); S.line([[G - Math.cos(a) * L, y - Math.sin(a) * L * .7], [G + Math.cos(a) * L, y + Math.sin(a) * L * .7]], 3 * (1 - k), '#ffffff', 1 - k); } }
      if (p.sign && S.on(2.2, 3.4)) { const k = S.e(2.2, 2.45) * (1 - S.e(3, 3.4)); S.glow(0, -70, 150, col, .6 * k); S.text(p.sign, 0, -74, 96 + 30 * (1 - S.e(2.2, 2.4)), col, k, '#ffffff'); }
      if (S.s >= 2.75) { if (!p.fists) S.slash(G, chest(S), 74, -2, 1.6, S.q(2.68, 3), col, 26); S.burst(G, chest(S), 100, S.q(2.75, 3.1), col, 18); S.flash(2.75, .2); S.land(G + 12, 3.25); } if (p.say) S.say('A', p.say, .02, .75);
    } },
    /* Winds up for ages. One punch. */
    onepunch: { dur: 3.5, ko: 1.5, hits: [[.3, 'cast', 'wind'], [1.5, 'hit', 'smash', 'explosion'], [3.38, 'fall']], draw(S, p) {
      const near = S.e(.9, 1.4), ax = lerp(-G, G - 58, near) - (2 * G - 58) * S.e(2.6, 3.1), big = (p.size || 1) * (1 + 1.7 * S.e(.2, 1.35)) * (1 - .9 * S.e(1.9, 2.3)), col = p.color || '#ffd9b0', hit = S.s >= 1.5;
      S.fill('#0a0508', .4 * S.e(.1, .8) * (1 - S.e(1.5, 2)));
      if (!hit) S.def({ pose: 'dazed' }); else S.away(1.5, 3.5, { up: 10 });
      const flip = p.kick, posed = S.pose([[0, 'guard'], [.4, flip ? 'chamber' : 'windup'], [1.38, flip ? 'chamber' : 'windup'], [1.5, flip ? 'highkick' : 'cross', 'snap'], [2.1, flip ? 'highkick' : 'cross'], [2.7, 'stand']]); S.att({ x: ax, pose: posed, tint: p.glow && S.on(.4, 1.6) && Math.floor(S.s * 16) % 2 ? 'gold' : null });
      if (S.on(.3, 2.25) && !flip) { const x = hit ? G - 18 + 10 * (1 - S.q(1.5, 1.8)) : ax - 24 - 4 * Math.sin(S.s * 40), y = hit ? chest(S) - 4 : -56 - 14 * S.e(.3, .6), r = 12 * big; if (hit) S.line([[ax + 14, -54], [x, y]], 12, col); S.glow(x, y, r * 2, p.glow || '#ffffff', .5); S.box(x - r, y - r * .85, r * 1.9, r * 1.7, r * .5, col); for (let j = 1; j < 4; j++) S.line([[x + r * .35, y - r * .85 + j * r * .43], [x + r * .9, y - r * .85 + j * r * .43]], 2, '#0c0c12'); }
      if (S.on(.3, 1.4)) for (let j = 0; j < 8; j++) { const a = S.hash(j + Math.floor(S.s * 14) * 8) * TAU; S.line([[-G - 22 + Math.cos(a) * 34 * big * .6, -58 + Math.sin(a) * 34 * big * .6], [-G - 22 + Math.cos(a) * 54, -58 + Math.sin(a) * 54]], 2.4, p.glow || '#ffffff', near < .2 ? .7 : 0); }
      if (hit && S.s < 2) { const k = S.q(1.5, 2); for (let j = 0; j < 14; j++) { const y = chest(S) + (S.hash(j) - .5) * 190 * out(k); S.line([[G, chest(S) + (y - chest(S)) * .3], [G + 420 * out(k), y]], 9 * (1 - k), j % 2 ? '#ffffff' : p.glow || '#ffe45c', 1 - k); } S.burst(G, chest(S), 130, S.q(1.5, 1.9), p.glow || '#ffe45c', 20); }
      S.flash(1.5, .22); S.word(p.word || 'POW!', G - 30, -S.HB - 40, 1.52, '#ff5a3c', 38, .9); if (p.say) S.say('A', p.say, .1, .95);
    } },
    /* Run over: by a car, a train, a herd or a thunderbolt. */
    rampage: { dur: 3.5, ko: 1.55, hits: p => [[.3, 'cast', p.ride === 'spark' ? 'lightning' : 'missile'], [.9, 'cast', 'quake'], [1.55, 'hit', 'smash', p.ride === 'spark' ? 'zap' : p.ride === 'wave' ? 'splash' : 'rocks'], [2.9, 'fall']], draw(S, p) {
      const ride = RIDE[p.ride] ? p.ride : 'car', long = { train: 520, yoshis: 300, wave: 260 }[ride] || 110, x = lerp(-420, G, S.q(.75, 1.5) ** 1.4) + Math.max(0, S.s - 1.5) * 620, passed = x - long > 340, self = p.self, back = S.e(2.7, 3.2);
      S.att({ pose: S.pose([[0, 'guard'], [.25, p.pose || 'call'], [1, p.pose || 'call'], [1.5, 'point'], [2.6, 'point'], [3, 'stand']]), alpha: self ? 1 - S.q(.4, .7) + back : 1 });
      const k = S.q(1.55, 2.75); if (S.s < 1.55) S.def({ pose: S.pose([[0, 'dazed'], [1, 'dazed'], [1.25, 'armsUp']]) });
      RIDE[ride](S, x, p.color); S.streaks(x - long, -50, 130, 80, '#ffffff', S.on(.8, 2.1) ? 1 : 0); if (S.on(.8, 2.2)) S.smoke(x - long + 10, 0, 40, (S.s * 3) % 1);
      if (S.s >= 1.55) S.def({ x: G + 14 * k, up: Math.sin(k * Math.PI) * 150 + 9 * k, rot: k * (TAU * 2 + 1.45), mid: k < .92, pose: k < .85 ? 'star' : 'fallen', tint: ride === 'spark' && Math.floor(S.s * 14) % 2 && k < .7 ? 'white' : null });
      S.burst(G, chest(S), 100, S.q(1.55, 1.9), p.color || '#ffe45c', 15); S.word(p.word || 'WHAM!', G - 24, -S.HB - 42, 1.55, '#ffd23f', 32, .8); if (p.say) S.say('A', p.say, .12, .9); S.land(G + 14, 2.75);
    } },
    /* Called down from the sky, all of it at once. */
    airstrike: { dur: 3.8, ko: 2.15, hits: p => [[.35, 'cast', 'missile'], ...[1, 1.2, 1.4, 1.6, 1.8].map(t => [t, 'block']), [2.15, 'hit', 'missile', 'explosion'], [3, 'fall']], draw(S, p) {
      const kind = DROP[p.obj] ? p.obj : 'star', N = 15, level = p.flat, blast = !/card|arrow|bat|blade|web|banana|basketball/.test(kind);
      S.fill('#060814', .45 * S.e(.2, .7) * (1 - S.e(2.4, 2.9)));
      if (p.ships) for (let i = 0; i < 3; i++) { const x = lerp(-420, 420, S.q(.7 + i * .13, 2.1 + i * .13)), y = -178 - i * 17; S.shape([[x + 26, y], [x - 12, y - 7], [x - 22, y - 20], [x - 18, y], [x - 22, y + 12]], '#d8dee8'); S.shape([[x, y], [x - 18, y + 16], [x - 10, y]], '#3f6ae0'); S.dot(x - 22, y, 6, '#7de0ff', .9); }
      S.att({ up: p.fly ? 112 * S.e(.1, .8) * (1 - S.e(2.7, 3.4)) + 4 * Math.sin(S.s * 5) * S.on(.8, 2.7) : 0, pose: S.pose([[0, 'guard'], [.35, p.pose || 'call'], [2.1, p.pose || 'call'], [2.7, 'stand']]) });
      if (p.fly) for (const d of [-7, 7]) S.fire(-G + d, 26 - 112 * S.e(.1, .8) * (1 - S.e(2.7, 3.4)), 9, -26, S.e(.05, .3) * (1 - S.e(3.1, 3.4)), ['#ffffff', '#8fdcff', '#4aa8ff']);
      const on = S.on(1, 2.15); if (S.s < 2.15) S.def({ x: G + (on ? Math.sin(S.s * 50) * 2.4 : 0), pose: S.pose([[0, 'dazed'], [.8, 'dazed'], [1, 'armsUp'], [1.3, 'duck'], [2.1, 'kneel']]), tint: on && Math.floor(S.s * 13) % 3 === 0 ? 'white' : null }); else S.fall(G, S.o(2.15, 2.8), { tint: blast ? 'burnt' : null, up: Math.sin(S.q(2.15, 2.8) * Math.PI) * 55 + 9 });
      if (S.on(.5, 1)) { const r = 34 + 40 * (1 - S.q(.5, .8)); S.ring(G, chest(S), r, 3, '#ff4b4b'); S.line([[G - r - 9, chest(S)], [G + r + 9, chest(S)]], 2, '#ff4b4b'); S.line([[G, chest(S) - r - 9], [G, chest(S) + r + 9]], 2, '#ff4b4b'); }
      for (let j = 0; j < N; j++) { const land = .98 + j * .083, k = S.q(land - .34, land), tx = G + (S.hash(j) - .5) * (j === N - 1 ? 0 : 84), ty = (level ? chest(S) : -14) + (S.hash(j + 5) - .5) * 40, fx = level || p.fly ? -G + 30 : tx - 90 - 60 * S.hash(j + 8), fy = p.fly ? -160 + (S.hash(j + 2) - .5) * 40 : level ? -60 + (S.hash(j + 2) - .5) * 26 : -290, a = Math.atan2(ty - fy, tx - fx); if (k > 0 && k < 1) DROP[kind](S, lerp(fx, tx, k), lerp(fy, ty, k), a, Array.isArray(p.color) ? p.color[j % p.color.length] : p.color); else if (k >= 1) { if (blast) S.boom(tx, ty, 24, land, .4, p.color || '#ff9a3c'); else S.burst(tx, ty, 26, S.q(land, land + .22), '#ffffff', 8); } }
      if (blast) S.boom(G, -36, 105, 2.15, .85, p.color || '#ff9a3c'); else S.burst(G, chest(S), 95, S.q(2.15, 2.5), '#ffffff', 15); S.flash(2.15, .18); if (p.say) S.say('A', p.say, .1, .95); S.land(G, 2.8);
    } },
    /* A hole in the ground, and a way into it. */
    pit: { dur: 3.6, ko: 1.55, hits: [[.4, 'cast', 'quake'], [1.55, 'hit', 'smash', 'rocks'], [2.6, 'miss']], draw(S, p) {
      const open = S.e(.2, .7) * (1 - S.e(2.75, 3.1)), x = G + 62, staff = p.staff, near = staff ? 0 : S.e(.9, 1.4), ax = lerp(-G, G - 52, near) - (2 * G - 52) * near * S.e(2.8, 3.4), c = S.c, px = staff ? G : x, k = S.q(1.6, 1.95), f = S.q(1.9, 2.45), wide = staff ? 62 : 56;
      S.oval(px, 3, wide * open, 17 * open, '#05050a', 1, '#5a4a38', 5); S.oval(px, 6, wide * .8 * open, 11 * open, '#1a0f0a', 1); if (p.fire) S.fire(px, 6, 70 * open, 60, open * .8);
      S.att({ x: ax, pose: S.pose(staff ? [[0, 'guard'], [.4, 'lift'], [1.4, 'lift'], [1.55, 'pound', 'snap'], [2.3, 'pound'], [2.9, 'stand']] : [[0, 'guard'], [.8, 'guard'], [1.4, 'chamber'], [1.55, 'sidekick', 'snap'], [2.2, 'sidekick'], [2.8, 'stand']]) });
      c.save(); c.beginPath(); c.rect(-1500, -1100, 3000, 1104); if (f > 0) c.clip(); if (S.s < 2.5) S.def({ x: staff ? G : lerp(G, x, k), up: (staff ? 0 : 26 * pulse(k)) - (staff ? S.HB * 1.3 * S.q(1.7, 2.3) ** 2 : S.HB * 1.3 * f * f), rot: staff ? 0 : .55 * k, noShadow: k > .4, pose: S.s < 1.55 ? S.pose([[0, 'dazed'], [1.2, 'dazed'], [1.5, 'sway']]) : 'star' }); c.restore();
      if (S.on(2.05, 2.8)) S.text('aaaah...', px + 8, 24 - 6 * S.q(2.05, 2.8), 15 * (1 - .5 * S.q(2.05, 2.8)), '#ffffff', 1 - S.q(2.3, 2.8)); if (staff) { S.flash(1.55, .25); S.ring(-G + 20, 0, 190 * S.o(1.55, 2.1), 8 * (1 - S.q(1.55, 2.1)), '#ffffff', 1 - S.q(1.55, 2.1), .3); S.glow(-G + 20, -60, 120, '#ffffff', .6 * S.e(.5, 1.5) * (1 - S.e(1.7, 2.3))); for (let j = 0; j < 8; j++) { const q = S.q(1.6 + j * .03, 2.4); if (q > 0 && q < 1) S.box(G - 60 + j * 16, 6 + 90 * q * q, 13, 9, 1, '#8d8678', 1 - q); } } else S.burst(G - 6, chest(S), 74, S.q(1.55, 1.9), '#ffe45c', 13);
      S.say('A', p.say, .15, 1.25);
    } },
    /* Picked up by a leg and slapped from side to side like a wet towel. */
    flail: { dur: 3.8, ko: 2.35, hits: [...[.85, 1.25, 1.65, 2, 2.35].map(t => [t, 'hit', 'stomp', 'rocks'])], draw(S, p) {
      const at = [.85, 1.25, 1.65, 2, 2.35], near = S.e(.1, .4), ax = lerp(-G, 0, near) - G * S.e(3.1, 3.6), i = at.findIndex(t => S.s < t), n = i < 0 ? 5 : i, t0 = n ? at[n - 1] + .06 : .45, t1 = at[Math.min(4, n)], k = n > 4 ? 1 : smooth(S.q(t0, t1)) ** 1.4, from = n % 2 ? 1 : -1, first = n === 0, ang = first ? lerp(1.3, -1.45, k) : lerp(from * -1.45, from * 1.45, k), last = S.s >= 2.35;
      S.att({ x: ax, face: S.on(.45, 2.5) && Math.sin(ang) < 0 ? -1 : 1, pose: S.on(.45, 2.35) ? k > .3 && k < .75 ? 'lift' : 'slam' : S.s < .45 ? 'hug' : S.pose([[2.35, 'slam'], [2.7, 'stand'], [3.6, 'guard']]) });
      if (S.s < .45) S.def({ x: lerp(G, 40, S.e(.3, .45)), pose: 'dazed' }); else if (!last) S.def({ x: ax + Math.sin(ang) * 32, up: 26 + Math.cos(ang) * 40, rot: ang, pose: 'star', noShadow: 1 }); else S.def({ x: lerp(ax + 50, G, S.o(2.35, 2.6)), up: 6, rot: 1.45, pose: 'fallen', sy: .9 });
      at.forEach((t, j) => { const x = ax + (j % 2 ? 1 : -1) * 78 * (j === 4 ? -1 : 1); const xx = j === 4 ? 74 : x; S.burst(xx, -8, 62, S.q(t, t + .26), '#ffe45c', 11); S.land(xx, t, 60); S.word(['SLAM', 'SLAM', 'SLAM', 'SLAM', 'SMASH!'][j], xx, -66, t, '#8fe06a', j === 4 ? 28 : 17, .42); if (S.s > t) for (let q = 0; q < 4; q++) S.line([[xx, 2], [xx + Math.cos(q * 1.6 + j) * 34, 2 + Math.sin(q * 1.6 + j) * 9]], 2.4, '#2a1c10', .7); });
      S.say('A', p.say, 2.75, .9);
    } },
    /* Turned into a sweet, and eaten. */
    candy: { dur: 3.6, ko: 1.35, hits: [[.4, 'cast', 'spell'], [1.35, 'hit', 'spell', 'star'], [2.3, 'block'], [3.2, 'fall']], draw(S, p) {
      const zap = S.on(.55, 1.35), k = S.e(1.75, 2.25), x = lerp(G, -G + 14, k), y = lerp(-16, -S.HA * .66, k) - 46 * pulse(k), col = p.color || '#ff8fc8';
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'temple'], [1.35, 'temple'], [1.7, 'lift'], [2.2, 'roar'], [2.4, 'stand'], [3.4, 'guard']]), sx: 1 + .1 * pulse(S.q(2.3, 2.7)) });
      if (S.s < 1.35) S.def({ pose: S.pose([[0, 'dazed'], [.6, 'armsUp']]), x: G + (zap ? Math.sin(S.s * 55) * 3 : 0), tint: zap && Math.floor(S.s * 12) % 2 ? 'candy' : null, sx: 1 - .3 * S.q(1.1, 1.35), sy: 1 - .5 * S.q(1.1, 1.35) }); else if (S.s < 2.27) { S.c.save(); S.c.translate(x, y); S.c.rotate(k * 7); S.shape([[-15, 0], [-31, -12], [-31, 12]], col); S.shape([[15, 0], [31, -12], [31, 12]], col); S.oval(0, 0, 18, 15, '#ffffff', 1, '#0c0c12'); S.oval(0, 0, 11, 9, col, 1); S.c.restore(); } else if (S.s > 2.75) { const q = S.q(2.75, 3.15); S.def({ x: lerp(-G + 30, G, q), up: 50 * (1 - q) + 70 * pulse(q) + 9 * q, rot: q * (TAU + 1.45), mid: q < .9, pose: 'fallen', tint: 'candy' }); }
      if (zap) { const w = []; for (let i = 0; i <= 14; i++) w.push([lerp(-G + 12, G, i / 14), lerp(-S.HA * .85, chest(S), i / 14) + Math.sin(i * 1.7 - S.s * 30) * 9]); S.line(w, 7, col, .8); S.line(w, 2.4, '#ffffff'); }
      S.burst(G, -20, 70, S.q(1.35, 1.7), col, 14); S.word('GULP!', -G + 6, -S.HA - 34, 2.27, col, 22, .55); S.say('A', p.say, .05, .85); S.land(G, 3.15);
    } },
    /* Sucked in, whole. */
    inhale: { dur: 3.6, ko: 1.75, hits: [[.3, 'cast', 'wind'], [.9, 'cast', 'wind'], [1.75, 'block'], [2.7, 'cast', 'star'], [3.2, 'fall']], draw(S, p) {
      const pull = S.q(.8, 1.75) ** 2, col = p.color || '#bfe9ff', mx = -G + (p.gear ? 58 : 20), my = p.gear ? -48 : -S.HA * .62, spit = S.q(2.65, 3.1), full = S.s > 1.75 && S.s < 2.65;
      if (S.s < 1.75) S.def({ x: lerp(G, mx + 10, pull), up: lerp(0, -my - 16, pull), rot: -pull * 2.4, mid: 1, sx: 1 - .8 * pull, sy: 1 - .8 * pull, pose: pull > .02 ? 'star' : S.pose([[0, 'dazed'], [.6, 'sway']]), noShadow: pull > .3 });
      if (S.on(.35, 1.8)) for (let j = 0; j < 24; j++) { const q = (S.s * 1.9 + S.hash(j)) % 1, r = (1 - q); S.line([[mx + 190 * r, my + (S.hash(j + 7) - .5) * 190 * r], [mx + 190 * r * .8, my + (S.hash(j + 7) - .5) * 190 * r * .8]], 2.6, col, .8 * pulse(q)); }
      S.att({ pose: S.pose([[0, 'guard'], [.35, p.gear ? 'aim' : 'roar'], [1.75, p.gear ? 'aim' : 'roar'], [2.1, p.gear ? 'aim' : 'stand'], [2.55, p.gear ? 'aim' : 'inhale'], [2.68, p.gear ? 'aim' : 'roar', 'snap'], [3.2, 'stand']]), sx: full && !p.gear ? 1.45 + .05 * Math.sin(S.s * 14) : 1, sy: full && !p.gear ? 1.15 : 1 });
      if (p.gear) { S.box(-G - 24, -66, 22, 34, 6, '#c0392b'); S.line([[-G - 4, -44], [-G + 24, -38], [mx - 8, my]], 8, '#5a5a66'); S.shape([[mx - 12, my - 7], [mx + 6, my - 14], [mx + 6, my + 14], [mx - 12, my + 7]], '#d8b84a'); if (full) S.oval(-G - 13, -50, 16 + 4 * Math.sin(S.s * 20), 18, '#8dffc9', .8, '#0c0c12'); }
      if (S.s >= 2.65) { const x = lerp(mx + 10, G + 6, spit); if (spit < .8) star(S, x, lerp(my, -30, spit) - 30 * pulse(spit), 24, '#ffe45c'); else S.def({ x: G + 6, rot: 1.45, up: 9, pose: 'fallen' }); S.streaks(x - 12, my + 10, 70, 30, '#ffffff', spit < 1 ? 1 : 0); S.burst(G, -20, 70, S.q(3.05, 3.35), '#ffe45c', 13); }
      if (p.word) S.word(p.word, -G + 10, -S.HA - 36, 1.76, '#ffd23f', 24, .7); S.land(G + 6, 3.08);
    } },
    /* One stroke from a blade as big as a house. */
    greatsword: { dur: 3.4, ko: 1.65, hits: [[.3, 'cast', 'cosmic'], [1.4, 'cast', 'saber'], [1.65, 'hit', 'saber', 'rocks'], [2.6, 'fall']], draw(S, p) {
      const grow = S.o(.3, .9) * (1 - S.e(2.4, 2.8)), a = -1.75 + .1 * Math.sin(S.s * 20) * (S.s < 1.4 ? 1 : 0) + 1.72 * S.q(1.42, 1.65) ** 2, col = p.color || S.col, L = 235 * grow, c = S.c, spread = S.o(1.65, 2.3);
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'overhead'], [1.4, 'overhead'], [1.65, 'cutDown', 'snap'], [2.4, 'cutDown'], [3, 'stand']]), tint: '+empty' });
      if (S.s < 1.65) S.def({ pose: S.pose([[0, 'dazed'], [.9, 'dazed'], [1.3, 'armsUp']]) }); else S.def({ pose: 'stand', cuts: p.whole ? null : [{ from: -.2, to: .46, slant: .2, x: -16 * spread, rot: -.2 * spread }, { from: .46, to: 1.7, slant: .2, x: 30 * spread, up: -34 * spread, rot: 1.1 * spread }], sy: p.whole ? .35 : 1, sx: p.whole ? 1.4 : 1 });
      if (L > 4) { c.save(); c.translate(-G + 18, -52); c.rotate(a); S.glow(L * .5, 0, L * .55, col, .35); S.shape([[0, -9], [L * .16, -9], [L * .16, -21], [L * .9, -17], [L, 0], [L * .9, 17], [L * .16, 21], [L * .16, 9], [0, 9]], col); S.line([[L * .2, 0], [L * .94, 0]], 5, '#ffffff', .9); S.box(L * .12, -29, 12, 58, 4, '#d8b84a'); c.restore(); }
      S.slash(-G + 18, -52, 205, -1.7, .1, S.q(1.46, 1.8), col, 44); S.burst(G, -20, 120, S.q(1.65, 2.05), col, 18); S.flash(1.65, .18); S.land(G, 1.65, 90); S.shards(G, -8, 90, S.q(1.65, 2.4), '#7a5c3c', 10); if (p.say) S.say('A', p.say, .1, 1.1);
    } },
    /* Dashes through. Nothing happens. Then it does. */
    iai: { dur: 3.4, ko: 2.05, hits: [[.45, 'cast', 'blade'], [.75, 'hit', 'blade'], [1.75, 'block', 'blade'], [2.8, 'fall']], draw(S, p) {
      const col = p.color || S.col, dash = S.q(.6, .75), ax = lerp(-G, G + 72, dash) - (2 * G + 72) * S.e(2.8, 3.3), k = S.e(2.05, 2.6), n = p.cuts || 1, rows = [];
      S.fill('#07070d', .7 * S.e(.3, .55) * (1 - S.e(2, 2.3))); S.fill(col, S.on(.6, .7) ? .25 : 0);
      for (let i = 0; i <= n; i++) { const a = i ? .2 + i * .62 / (n + (n > 1 ? .2 : 1)) : -.2, b = i < n ? .2 + (i + 1) * .62 / (n + (n > 1 ? .2 : 1)) : 1.7; rows.push({ from: p.neck && i ? .56 : a, to: p.neck && !i ? .56 : b, slant: p.neck ? 0 : i % 2 ? -.1 : .1, x: (i % 2 ? 1 : -1) * (8 + i * 9) * k, up: -i * 24 * k * k + (p.neck && i ? 62 * pulse(k * .8) : 0), rot: (i % 2 ? 1 : -1) * .5 * i * k }); }
      if (S.s < 2.05) S.def({ pose: S.s < .7 ? 'dazed' : 'stand' }); else S.def({ pose: 'stand', cuts: rows });
      S.att({ x: ax, pose: S.pose([[0, 'guard'], [.35, 'cutLow'], [.6, 'cutLow'], [.75, 'cutUp', 'snap'], [1.3, 'cutUp'], [1.75, 'stand'], [2.8, 'stand']]) });
      if (S.on(.6, 1.1)) { S.line([[-G, chest(S) + 6], [ax, chest(S) + 6]], 15 * (1 - S.q(.7, 1.1)), col, .7); S.line([[-G, chest(S) + 6], [ax, chest(S) + 6]], 4 * (1 - S.q(.7, 1.1)), '#ffffff'); }
      if (S.on(1.7, 2.3)) for (let i = 1; i <= n; i++) { const y = -S.HB * rows[i].from, w = S.q(1.72 + i * .04, 1.86 + i * .04), sl = rows[i].slant * S.HB * .4; S.line([[G - 34, y - sl], [G - 34 + 68 * w, y - sl + 2 * sl * w]], 3.4, '#ffffff', 1 - S.q(2.1, 2.3)); }
      star(S, G + 60, -84, 9 * pulse(S.q(1.72, 1.95)), '#ffffff', 1); S.burst(G, chest(S), 60, S.q(2.05, 2.35), col, 11); if (p.say) S.say('A', p.say, 1.05, .8, 4); S.land(G, 2.6);
    } },
    /* Upside down, spinning, headfirst into the floor. */
    piledriver: { dur: 3.6, ko: 2.05, hits: [[.4, 'block'], [.8, 'cast', 'wind'], [2.05, 'hit', 'stomp', 'rocks'], [3, 'fall']], draw(S, p) {
      const near = S.e(.05, .4), x = lerp(-G, G - 24, near), k = S.q(.7, 2.05), up = k < .5 ? 150 * out(k * 2) : 150 * (1 - ((k - .5) * 2) ** 2), air = S.on(.7, 2.05), turn = air ? Math.cos(S.s * 24) : 1, held = S.on(.45, 2.05), stuck = S.on(2.05, 2.75), face = turn < 0 ? -1 : 1;
      if (held) S.def({ x: x + 13 * turn, up: up - (air ? 6 : -8) + 16, rot: Math.PI, mid: 1, sx: air ? Math.max(.3, Math.abs(turn)) : 1, pose: 'limp', noShadow: 1 }); else if (S.s < .45) S.def({ pose: 'dazed' }); else if (stuck) { S.c.save(); S.c.beginPath(); S.c.rect(-1500, -1100, 3000, 1102); S.c.clip(); S.def({ x: G, up: -30, rot: Math.PI, mid: 1, pose: S.pose([[2.05, 'limp'], [2.3, 'star'], [2.5, 'limp'], [2.7, 'star']]), noShadow: 1 }); S.c.restore(); } else S.fall(G, .6 + .4 * S.o(2.75, 3));
      S.att({ x: S.s > 2.05 ? lerp(G - 24, -G, S.e(2.3, 2.9)) : x, up: air ? up : 0, face, sx: air ? Math.max(.35, Math.abs(turn)) : 1, pose: S.on(.4, 2.05) ? 'hug' : S.s < .4 ? 'hug' : S.pose([[2.05, 'land'], [2.4, 'armsUp'], [3.2, 'stand']]), noShadow: air });
      if (air) for (let j = 0; j < 5; j++) { const y = -up - 14 - j * 20; S.oval(x, y, 44 + 6 * Math.sin(S.s * 20 + j), 9, null, .6, '#ffffff', 3); } S.burst(G, -10, 110, S.q(2.05, 2.45), '#ffe45c', 16); S.land(G, 2.05, 100); S.shards(G, -8, 90, S.q(2.05, 2.8), '#7a5c3c', 12); S.word(p.word || 'SLAM!', G - 10, -S.HB - 30, 2.05, '#ffd23f', 34, .8);
    } },
    /* A kiss goodbye. They swell up and go off like a balloon. */
    kiss: { dur: 3.9, ko: 2.4, hits: p => [[.45, 'cast', 'spell'], [1.1, 'block'], [2.4, 'hit', 'spell', p.fire ? 'explosion' : 'star'], [3.5, 'fall']], draw(S, p) {
      const near = p.fire ? 0 : S.e(.1, .5) * (1 - S.e(1, 1.4)), ax = lerp(-G, G - 40, near), k = S.e(1.2, 2.35), col = p.color || '#ff5a9a', wob = 1 + .05 * Math.sin(S.s * 26) * k, hx = lerp(-G + 24, G, S.q(.5, 1.1));
      S.att({ x: ax, pose: S.pose(p.fire ? [[0, 'stand'], [.3, 'temple'], [.5, 'palm', 'snap'], [1.2, 'palm'], [1.8, 'stand']] : [[0, 'guard'], [.45, 'hug'], [.95, 'hug'], [1.3, 'stand'], [3, 'stand']]) });
      if (S.s < 2.4) S.def({ sx: p.fire ? 1 : (1 + 1.05 * k) * wob, sy: p.fire ? 1 : (1 + .28 * k) / wob, up: p.fire ? 0 : 18 * k, pose: S.pose([[0, 'dazed'], [1.1, 'dazed'], [1.5, p.fire ? 'armsUp' : 'star']]), tint: p.fire ? S.s > 1.7 ? 'burnt' : null : k > .55 ? 'red' : null }); else if (p.fire) S.fall(G, S.o(2.4, 2.9), { tint: 'burnt' });
      else { const q = S.q(2.45, 3.35), a = q * 15; if (q < 1) S.def({ x: G + Math.cos(a) * 90 * (1 - q), up: 70 + Math.sin(a * 1.3) * 60 * (1 - q) - 61 * q, rot: a * 1.5, mid: 1, sx: .8, sy: .8 + .2 * q, pose: 'limp', noShadow: 1 }); else S.def({ rot: 1.45, up: 9, pose: 'fallen' }); }
      if (p.fire) { if (S.on(.5, 1.12)) { heart(S, hx, -58 + 6 * Math.sin(S.s * 18), 12, col); S.fire(hx - 6, -54, 22, 30); } S.fire(G, 0, 60, 100, S.e(1.1, 1.3) * (1 - S.e(2.4, 2.9))); } else for (let j = 0; j < 4; j++) { const q = S.q(.6 + j * .12, 1.4 + j * .12); if (q > 0 && q < 1) heart(S, G - 20 + Math.sin(q * 6 + j) * 14, -S.HB * .8 - 60 * q, 8, col, 1 - q); }
      S.burst(G, chest(S), 100, S.q(2.4, 2.75), col, 16); S.word(p.fire ? 'SIZZLE!' : 'POP!', G - 6, -S.HB - 40, 2.4, col, 30, .8); if (p.say) S.say('A', p.say, .05, .9); S.land(G, p.fire ? 2.9 : 3.38);
    } },
    /* Swells up until there is no room left for anybody else. */
    puff: { dur: 3.6, ko: 1.85, hits: [[.3, 'cast', 'wind'], [1.85, 'hit', 'jab', 'star'], [3.5, 'fall']], draw(S, p) {
      const k = S.e(.35, 1.75) * (1 - S.e(2.3, 2.7)), z = 1 + (p.size || 2.7) * k; if (S.s < 1.85) S.def({ x: G + 40 * S.q(1, 1.85) ** 2, pose: S.pose([[0, 'dazed'], [.9, 'dazed'], [1.3, 'block'], [1.8, 'reel']]) }); else S.away(1.85, 3.6, { x: G + 40 });
      S.att({ x: -G - 20 * k, sx: z, sy: z, pose: S.s > .3 && S.s < 2.5 ? 'star' : 'guard' }); S.burst(G + 20, -50, 90, S.q(1.85, 2.2), '#ffd6ea', 14); S.word(p.word || 'BOING!', G - 20, -S.HB - 50, 1.85, '#ff8fc8', 30, .7);
    } },
    /* Sleep first. The rest can wait. */
    lullaby: { dur: 3.8, ko: 2.4, hits: [[.3, 'cast', 'notes'], [1, 'cast', 'notes'], [2.4, 'hit', 'jab', 'star'], [2.9, 'fall']], draw(S, p) {
      const col = p.color || '#ff9ac8', k = S.e(.3, .9) * (1 - S.e(2.9, 3.4)), nod = S.e(1, 1.7); S.fill(col, .2 * k);
      for (let j = 0; j < 30; j++) { const q = (S.s * .45 + S.hash(j)) % 1, x = (S.hash(j + 40) - .5) * 560 + Math.sin(q * 7 + j) * 22, y = -230 + q * 260; S.oval(x, y, 7, 4, j % 3 ? col : '#ffffff', .85 * k, null, 1, q * 9 + j); }
      S.att({ pose: S.pose([[0, 'guard'], [.4, 'call'], [.8, 'armsUp'], [1.2, 'call'], [1.6, 'armsUp'], [2.3, 'point'], [3, 'stand']]) });
      if (S.s < 2.4) S.def({ rot: -.1 * nod + .05 * Math.sin(S.s * 3) * nod, pose: S.pose([[0, 'dazed'], [1, 'dazed'], [1.7, 'limp'], [2.4, 'kneel']]) }); else S.fall(G, S.o(2.4, 2.85)); for (let j = 0; j < 4; j++) { const q = S.q(1.2 + j * .4, 2.3 + j * .4); if (q > 0 && q < 1) S.text('Z', G + 16 + q * 30, -S.HB * .9 - q * 62, 13 + 12 * q, '#ffffff', 1 - q * q); }
      if (p.say) S.say('A', p.say, .1, 1.1); S.word(p.word || 'zzz...', G, -S.HB - 26, 2.42, col, 22, .7); S.land(G + 10, 2.85);
    } },
    /* A building goes up round them, and then it goes up. */
    house: { dur: 4, ko: 2.5, hits: [...[.4, .6, .8, 1, 1.2].map(t => [t, 'block']), [1.8, 'cast', 'fire'], [2.5, 'hit', 'missile', 'explosion'], [3.5, 'fall']], draw(S, p) {
      const rows = 6, H = S.HB * 1.12, W = 92, up = S.e(.9, 1.2), tnt = p.kind === 'tnt'; S.att({ pose: S.pose([[0, 'guard'], [.4, 'overhead'], [.5, 'slam', 'snap'], [.8, 'overhead'], [.9, 'slam', 'snap'], [1.3, 'point'], [2, 'point'], [2.4, 'duck'], [3.1, 'armsUp'], [3.8, 'guard']]) });
      if (S.s < 2.5) S.def({ pose: S.pose([[0, 'dazed'], [.8, 'dazed'], [1.1, 'armsUp']]) }); else { const k = S.q(2.5, 3.4); S.def({ x: G + 10 * k, up: Math.sin(k * Math.PI) * 170 + 9 * k, rot: k * (TAU + 1.45), mid: k < .92, pose: k < .85 ? 'star' : 'fallen', tint: 'burnt' }); }
      if (S.s < 2.5) { const shake = S.s > 1.9 ? Math.sin(S.s * 70) * 2 : 0, z = 1 + .08 * S.q(2, 2.5); for (let i = 0; i < rows; i++) { const k = S.o(.35 + i * .14, .5 + i * .14), h = H / rows; if (k > 0) S.box(G - W / 2 * z + shake, -h * (i + 1) - 60 * (1 - k), W * z, h, 1, tnt ? i % 2 ? '#d63a34' : '#f4f4f4' : i % 2 ? '#b8804a' : '#a8703c', k); } if (up > 0) { if (tnt) S.text('TNT', G + shake, -H * .42, 26, '#15151c', up, '#ffffff'); else { S.shape([[G - W * .64 + shake, -H], [G + shake, -H - 44 * up], [G + W * .64 + shake, -H]], p.color || '#4a9a5a', up); S.box(G - 12 + shake, -40, 24, 40, 3, '#5a3a20', up); S.box(G + 16 + shake, -H * .72, 20, 18, 2, Math.floor(S.s * 8) % 2 ? '#ffe45c' : '#ff8a2a', up); } } if (S.s > 1.5) { const q = S.q(1.5, 2.45), fx = lerp(-G + 34, G - 46, q); S.line([[fx, -3], [G - 46, -3]], 3, '#d8c8a0'); S.burst(fx, -4, 20, (S.s * 6) % 1, '#ffb02e', 8); } }
      S.boom(G, -H * .45, 120, 2.5, 1, '#ff9a3c'); S.shards(G, -H * .5, 170, S.q(2.5, 3.6), tnt ? ['#d63a34', '#f4f4f4'] : ['#b8804a', p.color || '#4a9a5a'], 22, 12); S.flash(2.5, .22); S.word('KABOOM!', G - 26, -S.HB - 46, 2.52, '#ff8a2a', 34, .9); if (p.say) S.say('A', p.say, .1, 1.2); S.land(G + 10, 3.4);
    } },
    /* The gun with the little flag. Everybody relaxes. */
    bangflag: { dur: 4, ko: 2.75, hits: [[.9, 'block'], [2.75, 'hit', 'gun'], [3.4, 'fall']], draw(S, p) {
      const flag = S.o(.9, 1.02) * (S.s < 2.75 ? 1 : 0), x = -G + 38, y = -56, away = S.o(2.75, 3); S.att({ pose: S.pose([[0, 'stand'], [.4, 'aim'], [2.7, 'aim'], [2.78, 'raise', 'snap'], [3.2, 'armsUp'], [3.8, 'stand']]), tint: '+empty' });
      if (S.s < 2.75) S.def({ pose: S.pose([[0, 'dazed'], [.45, 'armsUp'], [1.3, 'armsUp'], [1.7, 'stand'], [2.6, 'stand']]) }); else S.fall(G, S.o(2.75, 3.3));
      S.box(x - 6, y - 5, 34, 9, 2, '#5a3a8a'); S.box(x - 6, y, 9, 16, 2, '#5a3a8a'); if (flag > 0) { S.line([[x + 28, y - 1], [x + 28 + 34 * flag, y - 1]], 2, '#8a5a30'); S.box(x + 32, y, 44 * flag, 27, 1, '#ffffff'); if (flag > .8) S.text('BANG!', x + 54, y + 14, 12, '#d63a34', 1, null); }
      S.say('B', 'Phew...', 1.7, .8); S.say('A', p.say, 3, .9); if (away > 0 && away < 1) { S.line([[x + 28, y], [G - 10, chest(S)]], 5 * (1 - away), '#ffe08a'); S.line([[x + 62 + 50 * away, y - 30 * away], [x + 84 + 60 * away, y - 34 * away]], 3, '#8a5a30'); } S.burst(x + 32, y, 34, S.q(2.75, 2.95), '#ffe45c', 10); S.burst(G - 6, chest(S), 70, S.q(2.77, 3.1), '#ffe45c', 12); S.word('BANG!', G - 10, -S.HB - 34, 2.76, '#9a5ae0', 34, .7); S.land(G + 12, 3.3);
    } },
    /* Look into my eyes. */
    stare: { dur: 3.9, ko: 2.7, hits: [[.4, 'block'], [.9, 'cast', 'fire'], [1.6, 'cast', 'fire'], [3.3, 'fall']], draw(S, p) {
      const col = p.color || '#ff8a2a', near = S.e(.1, .45) * (1 - S.e(3.1, 3.7)), ax = lerp(-G, G - 50, near), on = S.on(.9, 2.7), up = 16 * S.e(.45, .8) * (1 - S.q(2.75, 2.95)), ey = -S.HB * .7 - up; S.fill('#140300', .72 * S.e(.5, 1) * (1 - S.e(2.7, 3.2)));
      if (on) for (let j = 0; j < 12; j++) { const q = (S.s * .8 + S.hash(j)) % 1, x = G + (S.hash(j + 3) - .5) * 230, y = -q * 210; S.oval(x, y, 9, 11, '#ffd8a0', .5 * pulse(q)); S.dot(x - 3, y - 2, 1.8, '#140300', pulse(q)); S.dot(x + 3, y - 2, 1.8, '#140300', pulse(q)); S.oval(x, y + 5, 2.4, 3, '#140300', pulse(q)); }
      if (S.s < 2.95) S.def({ up, pose: S.pose([[0, 'dazed'], [.6, 'hang', 'soft', { y: 0 }], [1.4, 'neck'], [2.7, 'limp']]), x: G + (on ? Math.sin(S.s * 50) * 1.5 : 0), tint: S.s > 1.9 ? 'stone' : null }); else S.fall(G, S.o(2.95, 3.3), { tint: 'stone' });
      S.att({ x: ax, pose: S.pose([[0, 'guard'], [.45, 'clutch'], [2.75, 'clutch'], [3, 'palm'], [3.5, 'stand']]) }); if (p.fire !== 0) S.fire(ax, -S.HA * .86, 40, 40, near);
      if (on) { const w = S.e(.9, 1.2) * 9; S.beam(ax + 12, -S.HA * .72, G - 8, ey, w, col); S.dot(G - 9, ey, 6, '#ffffff'); S.glow(G - 9, ey, 34, col, .9); S.fire(G - 4, ey, 22, 34, .9); } if (p.say) S.say('A', p.say, .55, 1.4); S.land(G, 3.3);
    } },
    /* A few rounds to keep them busy, then the one that counts. */
    shoot: { dur: 3.6, ko: 2.35, hits: p => [[.7, 'cast', p.plasma ? 'beam' : 'gun'], [1.1, 'cast', p.plasma ? 'beam' : 'gun'], [2.2, 'cast', p.plasma ? 'beam' : 'missile'], [2.35, 'hit', 'gun', 'explosion'], [3, 'fall']], draw(S, p) {
      const shots = p.one ? [] : [.65, .85, 1.05, 1.25], col = p.color || '#ffe08a', x0 = -G + (p.shoulder ? 6 : 38), y0 = p.shoulder ? -S.HA * .86 : -56, step = p.walk ? 30 * S.e(.4, 2) : 0, ax = -G + step - step * S.e(2.9, 3.4);
      S.att({ x: ax, pose: S.pose([[0, 'guard'], [.35, p.shoulder ? 'focus' : 'aim'], [2.3, p.shoulder ? 'focus' : 'aim'], [2.4, p.shoulder ? 'focus' : 'raise', 'snap'], [2.8, 'aim'], [3.2, 'stand']]) });
      if (S.s < 2.35) S.def({ x: G + shots.reduce((d, t) => d + 5 * S.o(t, t + .08), 0), pose: S.pose([[0, 'dazed'], ...shots.flatMap(t => [[t, 'sway'], [t + .05, 'reel', 'snap']]), [1.8, 'dazed']]) }); else S.fall(G + 20 + 20 * S.o(2.35, 2.8), S.q(2.35, 2.95), { up: 40 * pulse(S.q(2.35, 2.95)) + 9, tint: p.plasma ? 'burnt' : null });
      if (p.dots && S.on(.3, 2.3)) { const w = S.e(.3, 1); for (let j = 0; j < 3; j++) { const a = j * TAU / 3 + S.s * 1.2; S.dot(G - 12 + Math.cos(a) * 6 + 40 * (1 - w), chest(S) - 14 + Math.sin(a) * 6, 2.8, '#ff2a2a'); } S.line([[ax + 14, -S.HA * .74], [G - 14, chest(S) - 14]], 1, '#ff2a2a', .5); }
      shots.forEach((t, i) => { const k = S.q(t - .07, t); if (k > 0 && k < 1) S.line([[lerp(ax + 40, G, Math.max(0, k - .3)), y0], [lerp(ax + 40, G, k), chest(S) + (i % 2) * 10]], 4, col); S.burst(ax - -G + x0 + 8, y0, 24, S.q(t - .07, t + .06), '#ffe45c', 8); S.burst(G, chest(S) + (i % 2) * 14, 30, S.q(t, t + .2), '#ffffff', 8); });
      if (S.on(1.6, 2.2)) S.glow(ax + G + x0, y0, 30 * S.e(1.6, 2.2), col, 1); const k = S.q(2.2, 2.35); if (k > 0 && k < 1) { S.dot(lerp(x0 + step, G, k), lerp(y0, chest(S), k), 13, col); S.dot(lerp(x0 + step, G, k), lerp(y0, chest(S), k), 7, '#ffffff'); } S.boom(G + 10, chest(S), 78, 2.35, .7, p.plasma ? col : '#ff9a3c'); if (p.say) S.say('A', p.say, 1.3, 1); S.land(G + 40, 2.95);
    } },
    /* One rising blow after another, and the last one takes them off the top of the screen. */
    launch: { dur: 3.5, ko: 1.75, hits: [[.55, 'block'], [.95, 'block'], [1.75, 'hit', 'smash', 'rocks'], [3.05, 'fall']], draw(S, p) {
      const col = p.color || S.col, near = S.e(.1, .45), ax = lerp(-G, G - 44, near) - (2 * G - 44) * S.e(2.7, 3.2), k = S.q(1.75, 2.15), f = S.q(2.6, 3.02), jump = p.rise ? 130 * S.o(1.7, 2.1) * (1 - S.q(2.2, 2.6) ** 2) : 0;
      S.fill('#0a0a12', .5 * S.e(1.1, 1.5) * (1 - S.e(1.8, 2.2)));
      if (S.s < 1.75) S.def({ pose: S.pose([[0, 'dazed'], [.54, 'dazed'], [.6, 'reel', 'snap'], [.9, 'dazed'], [1, 'reel', 'snap'], [1.5, 'limp']]), up: 8 * pulse(S.q(.95, 1.3)) }); else if (k < 1) S.def({ up: 330 * k, rot: k * 5, mid: 1, pose: 'star' }); else if (S.s >= 2.6) S.def({ x: G + 6, up: 300 * (1 - f * f) + 9 * f, rot: 1.45 + 4 * (1 - f), pose: 'fallen' });
      S.att({ x: ax, up: jump, face: 1, pose: S.pose([[0, 'guard'], [.35, 'crouched'], [.55, 'cross', 'snap'], [.75, 'crouched'], [.95, 'uppercut', 'snap'], [1.2, 'crouched'], [1.65, 'crouched'], [1.75, 'uppercut', 'snap'], [2.2, 'uppercut'], [2.6, 'land'], [3, 'stand']]), });
      if (S.on(1.1, 1.75)) S.glow(ax + 14, -26, 46 * S.e(1.1, 1.7), col, 1); for (const t of [.55, .95]) S.burst(G - 12, chest(S), 48, S.q(t, t + .24), '#ffe45c', 10); if (S.s >= 1.75 && S.s < 2.4) { const q = S.q(1.75, 2.4); for (let i = 0; i < 3; i++) S.slash(ax + 20, -70 - jump * .8 - i * 22, 40 + i * 12, 2.4, -1.4, S.q(1.72 + i * .05, 2.15 + i * .05), i % 2 ? '#ffffff' : col, 16); S.beam(G - 6, 0, G - 6, -330 * out(q), 26 * (1 - q), col, 1 - q); } S.burst(G - 6, -70, 110, S.q(1.75, 2.1), col, 18); S.flash(1.75, .16); if (p.say) S.say('A', p.say, .85, .85); S.land(G + 6, 3.02);
    } },
    /* One flash, and they are simply not standing any more. */
    curse: { dur: 2.9, ko: 1.15, hits: [[.3, 'cast', 'spell'], [.95, 'cast', 'spell'], [1.15, 'hit', 'spell', 'dark'], [2, 'fall']], draw(S, p) {
      const col = p.color || '#58ff6a', k = S.q(.95, 1.12); S.fill('#02060a', .6 * S.e(.2, .8) * (1 - S.e(1.6, 2.2))); S.att({ pose: S.pose([[0, 'stand'], [.4, 'windup'], [.9, 'windup'], [.98, 'toss', 'snap'], [1.7, 'toss'], [2.4, 'stand']]) });
      const f = S.q(1.35, 1.9) ** 2; S.def({ pose: S.s < 1.15 ? 'dazed' : 'stand', rot: f * 1.45, up: 9 * f, tint: S.on(1.12, 1.3) ? 'white' : S.on(1.3, 1.9) ? 'ghost' : null, bones: S.on(1.2, 1.28) ? { col: '#d8ffe0' } : 0 });
      if (S.on(.4, .95)) S.glow(-G - 10, -S.HA * .9, 44 * S.e(.4, .9), col, 1); if (S.on(.95, 1.3)) for (let j = 0; j < 3; j++) S.bolt(-G + 38, -52, lerp(-G + 38, G, k), lerp(-52, chest(S), k), col, 5, j + Math.floor(S.s * 24) * 3); S.burst(G, chest(S), 110, S.q(1.12, 1.6), col, 18); S.flash(1.12, .3, col, .7); S.say('A', p.say, .1, 1.1); S.land(G + 24, 1.9);
    } },
    /* Two beams meet in the middle; one of them has to give. */
    clash: { dur: 4, ko: 2.7, hits: [[.4, 'cast', 'spell'], [1.1, 'cast', 'lightning'], [1.8, 'cast', 'lightning'], [2.7, 'hit', 'spell', 'star']], draw(S, p) {
      const a = p.color || '#ff5a5a', b = p.foe || '#58ff6a', on = S.on(.5, 2.7), m = lerp(0, G - 14, S.q(1.7, 2.7) ** 2) + Math.sin(S.s * 7) * 13 * (1 - S.q(1.5, 2.2)), y = -58, k = S.q(2.75, 3.75); S.fill('#04060f', .65 * S.e(.3, .8) * (1 - S.e(2.8, 3.3)));
      S.att({ pose: S.pose([[0, 'guard'], [.3, 'drawPalm'], [.5, 'palm', 'snap'], [2.8, 'palm'], [3.4, 'stand']]) }); S.def({ pose: S.s < 2.7 ? S.pose([[0, 'guard'], [.3, 'drawPalm'], [.5, 'palm', 'snap'], [2.2, 'palm'], [2.6, 'reel']]) : 'hang', dust: S.s > 2.75 ? k : undefined, tint: S.s > 2.7 ? 'dry' : null });
      if (on) { S.beam(-G + 38, y, m, y, 11, a); S.beam(G - 38, y, m, y, 11 * (1 - .4 * S.q(2, 2.7)), b); S.glow(m, y, 60 + 12 * Math.sin(S.s * 40), '#ffffff', .9); for (let j = 0; j < 7; j++) { const q = S.hash(j + Math.floor(S.s * 20) * 7) * TAU; S.bolt(m, y, m + Math.cos(q) * 62, y + Math.sin(q) * 62, j % 2 ? a : b, 1.8, j + Math.floor(S.s * 20)); } }
      if (k > 0) for (let j = 0; j < 44; j++) { const v = S.q(2.75 + S.hash(j) * .8, 3.5 + S.hash(j) * .5); if (v > 0 && v < 1) S.dot(G + (S.hash(j + 5) - .5) * 50 + v * 50, -S.hash(j + 9) * S.HB - v * 70, 2.6, '#8d8d92', 1 - v); } S.burst(G, chest(S), 100, S.q(2.7, 3.1), a, 18); S.flash(2.7, .25); if (p.say) S.say('A', p.say, .1, 1.1);
    } },
    /* Round and round until the wind does the work. */
    whirl: { dur: 3.6, ko: 2.35, hits: [[.3, 'cast', 'wind'], [1, 'cast', 'wind'], [1.7, 'cast', 'wind'], [2.35, 'hit', 'stomp', 'rocks']], draw(S, p) {
      const on = S.on(.4, 2.15), a = S.s * 26, k = S.e(.7, 1.9), up = 120 * k * (1 - S.q(2.15, 2.35) ** 2), col = p.color || S.col, back = Math.sin(a) < 0, run = MOVES.sample([{ t: 0, p: P.guard }, { t: 9, p: P.guard, way: 'run' }], 1.5 + S.s % 5), w = S.e(.4, .8) * (1 - S.e(2.1, 2.5));
      const A = () => { if (on) for (let j = 2; j >= 0; j--) { const q = a - j * .5; S.att({ x: G + Math.cos(q) * 70, up: -Math.sin(q) * 12, face: Math.sin(q) > 0 ? -1 : 1, alpha: 1 - j * .34, pose: run, noShadow: j }); } else S.att({ x: S.s < .4 ? lerp(-G, G - 70, S.q(.15, .4)) : lerp(G - 70, -G, S.e(2.5, 3.1)), pose: S.s < .4 ? run : S.pose([[2.15, 'overhead'], [2.35, 'slam', 'snap'], [2.7, 'stand']]) }); };
      const funnel = f => { for (let j = 0; j < 9; j++) if ((j % 2 === 0) === f) { const r = 34 + j * 9, y = -j * 23; const an = S.s * 18 + j; S.c.globalAlpha = .7 * w; S.c.strokeStyle = j % 3 ? '#ffffff' : col; S.c.lineWidth = 5; S.c.beginPath(); S.c.ellipse(G, y, r, r * .24, 0, an, an + 4.2); S.c.stroke(); S.c.globalAlpha = 1; } };
      if (back) A(); funnel(true); if (S.s < 2.35) S.def({ up, rot: k * 16, mid: 1, pose: k > .05 ? 'star' : 'dazed' }); else S.fall(G, 1); funnel(false); if (!back) A(); S.burst(G, -8, 110, S.q(2.35, 2.75), col, 16); S.land(G, 2.35, 100); S.word(p.word || 'WHOOSH!', G - 14, -S.HB - 40, 2.36, col, 28, .75); if (p.say) S.say('A', p.say, .02, .7);
    } },
    /* Wrapped up and left hanging, with a card. */
    webbed: { dur: 3.9, ko: 2.05, hits: [...[.4, .65, .9, 1.15].map(t => [t, 'cast', 'web']), [2.05, 'hit', 'jab', 'star'], [3.7, 'fall']], draw(S, p) {
      const wrap = S.e(.5, 1.4), hang = S.e(1.5, 2.05) * (1 - S.q(3.45, 3.65) ** 2), sw = Math.sin(S.s * 4) * 6 * hang, H = S.HB, up = 74 * hang; S.att({ pose: S.pose([[0, 'guard'], [.35, 'palm', 'snap'], [.6, 'drawPalm'], [.65, 'palm', 'snap'], [.85, 'drawPalm'], [.9, 'palm', 'snap'], [1.4, 'palm'], [1.6, 'windup'], [2.05, 'overhead', 'snap'], [2.5, 'armsUp'], [3.2, 'stand']]) });
      if (hang > .05) S.line([[G, -330], [G + sw, -up - H * .92]], 3, '#f4f6ff'); S.c.save(); S.c.translate(G + sw, -up - H * .46); S.c.rotate(Math.PI * hang); S.c.translate(-G, H * .46); S.def({ pose: wrap > .5 ? 'stand' : S.pose([[0, 'dazed'], [.4, 'armsUp']]), noShadow: 1 });
      if (wrap > 0) { S.box(G - 21, -H * .5, 42, H * .5 * wrap, 13, '#eef2fa', .95); for (let j = 0; j < 6 * wrap; j++) S.line([[G - 20, -H * .5 + j * 8 + 5], [G + 20, -H * .5 + j * 8 + (j % 2 ? 12 : -1)]], 1.6, '#aab4c8'); } S.c.restore();
      [.4, .65, .9, 1.15].forEach((t, j) => { const k = S.q(t - .06, t + .1); if (k > 0 && k < 1) S.line([[-G + 36, -52], [lerp(-G + 36, G, Math.min(1, k * 1.6)), chest(S) + (j - 1.5) * 14]], 4, '#f4f6ff', 1 - k * .4); }); if (p.card && S.on(2.3, 3.5)) { const z = S.o(2.3, 2.45); S.box(G - 78, -34, 156 * z, 38, 3, '#ffffff'); if (z > .9) { S.text('Courtesy of your friendly', G, -21, 10.5, '#15151c', 1, null); S.text(p.card, G, -8, 10.5, '#c0392b', 1, null); } } S.burst(G, -90, 80, S.q(2.05, 2.4), '#ffffff', 13); S.land(G, 3.65);
    } },
    /* Leans back under the bullets, everything slows down, and then it is his turn. */
    leanback: { dur: 4.4, ko: 3.1, hits: [...[.4, .6, .85, 1.1, 1.35].map(t => [t, 'cast', 'gun']), [1, 'miss'], [1.5, 'miss'], [2.45, 'cast', 'wind'], [3.1, 'hit', 'smash', 'explosion'], [4.28, 'fall']], draw(S, p) {
      const lean = S.e(.55, 1) * (1 - S.e(2.05, 2.4)), near = S.e(2.6, 2.98), ax = lerp(-G, G - 46, near) - (2 * G - 46) * S.e(3.6, 4.1), rain = S.e(.1, .6) * (1 - S.e(3.6, 4.2)), H = S.HA;
      S.fill('#02110a', .82 * rain);
      for (let j = 0; j < 34; j++) { const x = -330 + j * 20, q = (S.s * (.25 + S.hash(j) * .3) + S.hash(j + 9)) % 1; for (let i = 0; i < 5; i++) S.text('01ﾊﾐﾋ'[Math.floor(S.hash(j * 7 + i + Math.floor(S.s * 6)) * 5)], x, -260 + q * 380 - i * 13, 10, i ? '#1f9a4a' : '#b8ffcf', rain * (1 - i * .19) * .8, null); }
      if (S.s < 3.1) S.def({ pose: S.pose([[0, 'guard'], [.35, 'aim'], [1.9, 'aim'], [2.3, 'stand'], [3, 'sway']]), tint: null }); else S.away(3.1, 4.4);
      if (S.on(.3, 2)) { S.box(G - 50, -58, 22, 7, 2, '#3a3a42'); S.box(G - 36, -54, 7, 12, 2, '#3a3a42'); }
      // Feet planted, knees bent, the whole body folded back flat with the arms flung out.
      const back = { af: [150, 200], ab: [-160, 175], reach: [1.4, 1.4, 1, 1], lf: [22, 100], lb: [70, 128], lean: 0 }, arms = Math.sin(S.s * 7) * 16 * lean, pose = MOVES.mix(P.guard, { ...P.guard, ...back, af: [150 + arms, 200 + arms] }, lean);
      const body = (l, al) => S.att({ x: ax + 16 * l, rot: -1.22 * l, up: 5 * l, alpha: al, noShadow: al < 1, pose: S.s > 2.4 ? S.pose([[2.4, 'guard'], [2.6, 'ready'], [2.98, 'ready'], [3.1, 'cross', 'snap'], [3.5, 'cross'], [4, 'stand']]) : pose });
      if (S.on(.6, 2.35)) for (let j = 3; j > 0; j--) body(clamp(lean - j * .13 * (.6 + .4 * Math.sin(S.s * 5)), 0, 1), .16); body(lean, 1);
      // The bullets crawl past just above him, each with rings of air behind it.
      for (let j = 0; j < 6; j++) { const t0 = .4 + j * .2, x = G - 46 - 118 * (S.s - t0), slow = S.s - t0, y = -H * .52 - (j % 3) * 13; if (slow < 0 || x < -330 || S.s > 2.7) continue; S.shape([[x - 8, y], [x - 3, y - 3.4], [x + 5, y - 3.4], [x + 5, y + 3.4], [x - 3, y + 3.4]], '#e8b53a', 1, '#0c0c12', 1.3); for (let i = 1; i < 7; i++) if (x + i * 13 < G - 40) S.oval(x + i * 13, y, 2.4 + i * .5, 5 + i * 1.5, null, .5 * (1 - i / 8), '#dfffe8', 1.3); }
      S.say('A', p.say, 2.12, .8); S.burst(G, chest(S), 115, S.q(3.1, 3.45), '#8dffb0', 18); S.flash(3.1, .18); S.word('WHOA!', G - 24, -S.HB - 40, 3.11, '#2fd06a', 28, .75);
    } },
    /* Turns to whoever is watching, and asks. */
    fourthwall: { dur: 4.4, ko: 3.1, hits: [[2.2, 'cast', 'blade'], [2.6, 'block', 'blade'], [2.8, 'block', 'blade'], [3.1, 'hit', 'blade'], [3.6, 'fall']], draw(S, p) {
      const near = S.e(2.1, 2.45), ax = lerp(-G, G - 48, near) - (2 * G - 48) * S.e(3.6, 4.1), z = 1 + .55 * S.e(.25, .6) * (1 - S.e(1.75, 2.1)); if (S.s < 3.1) S.def({ pose: S.pose([[0, 'dazed'], [.8, 'stand'], [2.4, 'stand'], [2.6, 'reel', 'snap'], [2.8, 'sway', 'snap']]) }); else S.fall(G, S.o(3.1, 3.55));
      S.att({ x: ax, sx: z, sy: z, pose: S.pose([[0, 'guard'], [.4, 'temple'], [1, 'fist'], [1.8, 'temple'], [2.4, 'cutHigh'], [2.6, 'cutDown', 'snap'], [2.8, 'cutUp', 'snap'], [3, 'cutHigh'], [3.1, 'cutDown', 'snap'], [3.5, 'cutDown'], [3.9, 'armsUp'], [4.3, 'guard']]) }); S.say('A', p.say, .3, 1.5, (z - 1) * S.HA); S.say('B', 'Who are you talking to?', 1.1, .95);
      [2.6, 2.8, 3.1].forEach((t, i) => { S.slash(G, chest(S), 56, i % 2 ? 1.4 : -1.8, i % 2 ? -1.6 : 1.4, S.q(t - .06, t + .2), i % 2 ? '#ffffff' : '#ff4b4b', 16); S.burst(G, chest(S), 40 + i * 24, S.q(t, t + .25), '#ffe45c', 11); }); S.word('KO, baby!', G - 14, -S.HB - 34, 3.1, '#e0302a', 25, .85); S.land(G + 10, 3.55);
    } },
    /* A smoke bomb, both of them gone, and when it clears one of them is tied up. He does not kill. */
    smokebomb: { dur: 4.3, ko: 2.35, hits: [[.35, 'cast', 'throw'], [.6, 'hit', 'jab', 'cloud'], [1.2, 'block'], [1.45, 'block'], [1.7, 'block'], [2.35, 'hit', 'jab']], draw(S, p) {
      const k = S.q(.35, .6), smoke = S.o(.6, 1) * (1 - S.e(2.2, 3)), hid = S.on(.95, 2.3), x = S.s < 1.5 ? -G : -G + 34, up = S.s > 1.5 ? 0 : 0;
      S.fill('#04060f', .55 * S.e(.5, 1) * (1 - S.e(3.7, 4.2)));
      if (!hid) S.att({ x: S.s < 1.5 ? x : lerp(x, -G, S.e(3.7, 4.2)), up, pose: S.pose([[0, 'guard'], [.25, 'overhead'], [.4, 'slam', 'snap'], [.9, 'crouched'], [2.2, 'stand'], [4.2, 'stand']]) });
      if (!hid) { if (S.s < 1.5) S.def({ pose: S.pose([[0, 'dazed'], [.6, 'dazed'], [.8, 'block']]) }); else { S.def({ rot: 1.45, up: 11 + 1.6 * Math.max(0, Math.sin(S.s * 15)) * S.on(2.9, 3.7), pose: 'stand' }); const H = S.HB; for (let j = 0; j < 4; j++) { const rx = G + H * (.16 + j * .1); S.line([[rx, -27], [rx + 3, 3]], 5, '#0c0c12'); S.line([[rx, -27], [rx + 3, 3]], 2.8, '#d8c08a'); } S.oval(G + H * .31, -29, 7, 4, null, 1, '#d8c08a', 3); S.oval(G + H * .31 + 9, -30, 6, 4, null, 1, '#d8c08a', 3); } }
      if (k > 0 && k < 1) S.dot(lerp(-G + 24, 0, k), lerp(-60, -4, k) - 26 * pulse(k), 5, '#23232c');
      if (smoke > 0) for (let j = 0; j < 46; j++) { const a = S.hash(j) * TAU, r = 165 * Math.sqrt(S.hash(j + 50)) * S.o(.6, 1.1), dr = S.e(2.2, 3) * 46; S.dot(Math.cos(a) * r * 1.05 + Math.sin(S.s * 1.6 + j) * 8, -58 + Math.sin(a) * r * .62 - dr, (26 + 20 * S.hash(j + 9)) * (.6 + .4 * S.o(.6, 1.1)), ['#4a4e5c', '#6b7080', '#393c48', '#838999'][j % 4], .93 * smoke); }
      for (const [t, w, x2] of [[1.2, 'THWACK', -40], [1.45, 'BIFF', 46], [1.7, 'ZIP', 4]]) S.word(w, x2, -70 - (t * 40 % 30), t, '#ffd23f', 18, .36);
      if (S.on(1.05, 2.1)) for (const d of [-1, 1]) S.shape([[-30 + d * 5 - 4, -96], [-30 + d * 5 + 4, -98], [-30 + d * 5 + 2, -92]], '#ffffff', pulse(S.q(1.05, 2.1)), null);
      S.say('A', p.say, 2.75, 1.25); S.flash(.6, .14);
    } },
    /* Up, and up, and out. Nobody gets hurt; they are just very far away. */
    orbit: { dur: 5.6, ko: 3.9, hits: [[.35, 'block'], [.75, 'cast', 'wind'], [1.4, 'cast', 'missile'], [2.5, 'cast', 'wind'], [3.9, 'hit', 'spell', 'star']], draw(S, p) {
      const near = S.e(.05, .35), sky = S.e(1, 1.7), space = S.e(1.7, 2.6), back = S.q(5, 5.4), climb = S.on(.7, 3.1), ax0 = lerp(-G, G - 34, near), cruise = S.e(.8, 1.6), leave = S.q(3.35, 3.95) ** 2;
      if (S.s < 1) { const lift = 280 * S.q(.65, 1) ** 2; S.def({ up: lift, pose: S.s < .4 ? 'dazed' : 'hang', x: G }); S.att({ x: ax0, up: lift, pose: S.s < .35 ? 'guard' : 'hug' }); S.land(G - 20, .7, 80); return; }
      if (back > 0 && back < 1 || S.s >= 5.4) { S.fill('#05060f', 1 - back); const d = 1 - S.o(5.1, 5.5); S.att({ up: 190 * d, pose: d > .1 ? 'fist' : 'stand' }); if (back >= 1) return; }
      const a = 1 - back; if (S.s < 3) { S.fill('#5fb0ea', a); S.fill('#0a1a4a', a * S.e(1.2, 1.9)); } S.fill('#04050d', a * space);
      // Clouds go by, then the air runs out and the stars come out.
      for (let j = 0; j < 16; j++) { const q = (S.s * 1.5 + S.hash(j)) % 1, x = (S.hash(j + 20) - .5) * 620; for (let i = 0; i < 3; i++) S.dot(x + i * 20 - 20, -330 + q * 520 - (i === 1 ? 9 : 0), 20, '#ffffff', .8 * a * (1 - S.e(1.3, 1.9))); }
      for (let j = 0; j < 90; j++) S.dot((S.hash(j) - .5) * 680, -330 + 460 * S.hash(j + 100) + 0, .9 + 1.5 * S.hash(j + 200), '#ffffff', a * space * (.5 + .5 * Math.sin(S.s * 3 + j)));
      if (space > 0) { const y = lerp(520, 300, S.e(2, 3)); S.glow(0, y, 330, '#5fb4ff', .55 * a * space); S.oval(0, y, 262, 262, '#2a72c8', a * space); for (const [x, dy, rx, ry] of [[-90, -218, 60, 20], [30, -232, 44, 14], [110, -196, 52, 26], [-10, -196, 40, 16]]) S.oval(x, y + dy, rx, ry, '#4aa05a', a * space); S.oval(170, -210, 24, 24, '#d8dae0', a * space); S.dot(163, -216, 5, '#b8bac4', a * space); S.dot(178, -203, 4, '#b8bac4', a * space); }
      const bob = Math.sin(S.s * 2.2) * 5; if (climb) { for (let j = 0; j < 12; j++) { const q = (S.s * 3 + S.hash(j + 7)) % 1, x = (S.hash(j + 30) - .5) * 300; S.line([[x, -300 + q * 440], [x, -240 + q * 440]], 2.4, '#ffffff', .6 * a * (1 - S.e(2.4, 3.1))); } }
      const fx = lerp(0, 46, S.e(3.1, 3.9)), spin = Math.max(0, S.s - 3.1) * .55; S.def({ x: 14 + fx, up: 34 + (S.s > 3.1 ? bob : 0), rot: S.s > 3.1 ? spin : 0, mid: 1, pose: S.s > 3.1 ? 'star' : 'hang', noShadow: 1, alpha: 1 - S.q(4.95, 5.15) });
      if (S.s < 3.95) S.att({ x: -18 - 20 * S.e(3.05, 3.3) - 290 * leave, up: 34 + 14 * cruise + 170 * leave * -1, rot: leave ? -1.1 * S.q(3.35, 3.5) : 0, mid: 1, face: leave ? -1 : 1, pose: S.s < 3.05 ? 'hug' : S.s < 3.35 ? 'point' : 'fist', noShadow: 1 });
      if (S.on(3.12, 3.7)) S.say('A', p.say, 3.05, .8, 34);
      if (S.s > 3.9) { const z = 1 + .8 * (1 - S.o(3.9, 4.1)); S.text('KO', -86, -150, 66 * z, '#ff4a3d', (1 - S.q(4.9, 5)) * S.q(3.9, 4), '#ffffff'); }
    } },
    /* Fired up into the air first, and a bomb waiting for them there. */
    linkbomb: { dur: 3.7, ko: 2.2, hits: [[.5, 'cast', 'blade'], [.65, 'hit', 'blade'], [1.35, 'cast', 'throw'], [2.2, 'hit', 'missile', 'explosion'], [3.55, 'fall']], draw(S, p) {
      const near = S.e(.1, .45), ax = lerp(-G, G - 46, near) - 60 * S.e(.85, 1.2) - (2 * G - 106) * S.e(3, 3.5), rise = S.o(.65, 1.35), hang = S.on(1.35, 2.2), up = 136 * rise, k = S.q(1.45, 2.2), bx = lerp(ax + 14, G + 4, k), by = lerp(-66, -up - S.HB * .4, k) - 34 * pulse(k);
      S.att({ x: ax, pose: S.pose([[0, 'guard'], [.35, 'cutLow'], [.55, 'cutLow'], [.65, 'cutUp', 'snap'], [.9, 'cutUp'], [1.15, 'lift'], [1.35, 'windup'], [1.48, 'toss', 'snap'], [2, 'toss'], [2.4, 'stand']]) });
      if (S.s < .65) S.def({ pose: 'dazed' }); else if (S.s < 2.2) S.def({ x: G + 6 * rise, up: up + (hang ? Math.sin(S.s * 5) * 4 : 0), rot: (S.s - .65) * 2.6, mid: 1, pose: 'star' }); else S.away(2.2, 3.7, { up: 100, tint: 'burnt' });
      S.slash(ax + 14, -48, 58, 1.7, -1.5, S.q(.57, .9), p.color || '#bfe9ff', 18); S.burst(G - 10, chest(S), 60, S.q(.65, .95), '#ffffff', 11);
      if (S.on(1.05, 2.2)) { const x = S.s < 1.45 ? ax + 4 : bx, y = S.s < 1.45 ? -S.HA - 6 : by; S.dot(x, y, 14, '#0c0c12'); S.dot(x, y, 12, '#2a3f8a'); S.dot(x - 4, y - 4, 3.4, '#8fb0ff'); S.box(x - 4, y - 18, 8, 6, 1, '#8d95a3'); S.line([[x, y - 18], [x + 6, y - 26]], 2.4, '#e8dcb8'); S.burst(x + 7, y - 28, 14, (S.s * 7) % 1, '#ffb02e', 7); }
      S.boom(G + 4, -up - S.HB * .4, 105, 2.2, .9, '#ff9a3c'); S.flash(2.2, .2); S.word('BOOM!', G - 40, -92, 2.22, '#ff8a2a', 34, .85);
    } },
    /* Melee, cancel, headshot. Three buttons, no time to react. */
    bxr: { dur: 2.9, ko: 1.28, hits: [[.62, 'cast', 'smash'], [.75, 'hit', 'smash'], [1.2, 'cast', 'gun'], [1.28, 'hit', 'gun'], [2.1, 'fall']], draw(S, p) {
      const near = S.e(.35, .7), ax = lerp(-G, G - 52, near) - (2 * G - 52) * S.e(2.2, 2.8), y = -S.HB * .74;
      S.att({ x: ax, pose: S.pose([[0, 'aim'], [.35, 'aim'], [.6, 'windup'], [.75, 'hook', 'snap'], [.95, 'raise'], [1.12, 'aim', 'snap'], [1.8, 'aim'], [2.2, 'stand']]) });
      if (S.s < 1.28) S.def({ pose: S.pose([[0, 'dazed'], [.74, 'dazed'], [.8, 'reel', 'snap'], [1.28, 'reel']]), x: G + 10 * S.o(.75, .95) }); else S.fall(G + 10 + 14 * S.o(1.28, 1.8), S.o(1.4, 2.05));
      S.burst(G - 8, y, 62, S.q(.75, 1.02), '#ffe45c', 13); for (let i = 0; i < 3; i++) { const t = 1.17 + i * .045, k = S.q(t, t + .09); if (k > 0 && k < 1) S.line([[ax + 44, -56], [G + 4, y + i * 3]], 4 * (1 - k), '#ffe08a'); S.burst(ax + 46, -56, 22, S.q(t, t + .08), '#ffffff', 8); } S.burst(G + 8, y, 70, S.q(1.28, 1.6), '#7df9ff', 15);
      // The three buttons, as they are pressed.
      [['B', '#e0402f', .68], ['X', '#3f7ae0', .95], ['RT', '#8d95a3', 1.2]].forEach(([l, col, t], i) => { const on = S.s > t, z = 1 + .5 * (1 - S.q(t, t + .15)) * on, a = S.e(.1, .3) * (1 - S.e(2.1, 2.6)), x = (S.flip ? 1 - i : i - 1) * 46; S.oval(x, 30, 16 * z, 16 * z, on ? col : '#2a2a34', a, '#0c0c12', 3); S.text(l, x, 31, 15 * z, '#ffffff', a, null); });
      S.word('HEADSHOT!', G - 30, -S.HB - 34, 1.3, '#3f9ae0', 23, .85); S.land(G + 30, 2.05);
    } },
    /* Caught on a line and swung into a wall. */
    webswing: { dur: 3.8, ko: 2.05, hits: [[.35, 'cast', 'web'], [.6, 'cast', 'web'], [1.15, 'cast', 'wind'], [2.05, 'hit', 'smash', 'rocks'], [3.1, 'cast', 'web']], draw(S, p) {
      const wall = S.o(.75, 1.05) * (1 - S.e(3.35, 3.7)), wx = G + 78, k = S.q(1.05, 2.05), wrap = S.e(.4, .95), H = S.HB, px = 0, r = 150, an = lerp(.48, -2 * Math.PI - .62, smooth(k)), swing = S.on(1.05, 2.05), cx = swing ? px + Math.sin(an) * r * .72 : G, cy = swing ? -112 + Math.cos(an) * 62 : -H * .5, stuck = S.on(2.05, 3.3);
      if (wall > 0) { for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) S.box(wx + j * 30 - (i % 2) * 14, -232 + i * 28 + 260 * (1 - wall), 29, 27, 1, ['#a5523c', '#b5604a', '#94483a'][(i * 3 + j) % 3], 1); }
      S.att({ pose: S.pose([[0, 'guard'], [.28, 'drawPalm'], [.36, 'palm', 'snap'], [.55, 'drawPalm'], [.62, 'palm', 'snap'], [1, 'clutch'], [1.3, 'lift'], [1.8, 'windup'], [2.05, 'toss', 'snap'], [2.6, 'toss'], [3, 'fist'], [3.6, 'stand']]) });
      const body = (x, y, rot, more) => { S.def({ x, up: -y - H * .5, rot, mid: 1, pose: wrap > .5 ? 'stand' : 'dazed', noShadow: 1, ...more }); if (wrap > .05) { S.c.save(); S.c.translate(x, y); S.c.rotate(rot); S.box(-20, 0, 40, H * .46 * wrap, 12, '#eef2fa', .95); for (let j = 0; j < 5 * wrap; j++) S.line([[-19, 5 + j * 8], [19, 5 + j * 8 + (j % 2 ? 7 : -4)]], 1.6, '#aab4c8'); S.c.restore(); } };
      if (S.s < 1.05) body(G, -H * .5, 0); else if (swing) { S.line([[-G + 34, -58], [cx, cy]], 3.4, '#f4f6ff'); body(cx, cy, -an * 1.05); S.streaks(cx, cy, 60, 40, '#ffffff', .8, 6); } else if (stuck) { const x = wx - 20, y = -84; for (let j = 0; j < 9; j++) { const a = j / 9 * TAU; S.line([[x, y], [x + Math.cos(a) * 62, y + Math.sin(a) * 62]], 2.4, '#f4f6ff'); } for (const q of [24, 42, 58]) S.oval(x, y, q, q, null, 1, '#f4f6ff', 2); body(x, y, .12, { sx: 1 - .25 * (1 - S.q(2.05, 2.25)) }); } else { const f = S.q(3.3, 3.55); S.def({ x: lerp(wx - 20, G + 10, f), up: lerp(40, 9, f * f), rot: 1.45 * f, pose: 'fallen' }); }
      for (const t of [.34, .6]) { const q = S.q(t, t + .14); if (q > 0 && q < 1) S.line([[-G + 36, -54], [lerp(-G + 36, G, q), chest(S)]], 4, '#f4f6ff'); }
      S.burst(wx - 20, -84, 105, S.q(2.05, 2.4), '#ffffff', 16); S.shards(wx - 10, -84, 100, S.q(2.05, 2.8), '#a5523c', 14, 9); S.word('THWIP!', -G + 34, -112, .36, '#e0302a', 21, .55); S.word('SPLAT!', wx - 40, -176, 2.05, '#ffd23f', 29, .8); S.say('A', p.say, 2.35, .95);
    } },
    /* The double blade spins into a wheel, and the wheel goes through them. */
    sabermill: { dur: 3.7, ko: 2.35, hits: [[.25, 'cast', 'saber'], [.8, 'cast', 'saber'], [1.35, 'block', 'blade'], [1.55, 'block', 'blade'], [1.75, 'block', 'blade'], [2.35, 'hit', 'saber'], [3.05, 'fall']], draw(S, p) {
      const col = p.color || '#ff4b4b', near = S.e(.95, 1.35), jump = S.q(1.85, 2.35), ax = S.s < 1.85 ? lerp(-G, G - 58, near) : lerp(G - 58, G + 62, jump) - (2 * G + 62) * S.e(3.05, 3.55), up = 84 * pulse(jump), spin = S.s * (S.s < 2.4 ? 24 : 0), k = S.e(2.38, 2.9), hx = ax + 16, hy = -54 - up;
      S.fill('#0c0206', .5 * S.e(.2, .7) * (1 - S.e(2.7, 3.2)));
      if (S.s < 2.38) S.def({ pose: S.pose([[0, 'dazed'], [1.2, 'block'], [1.35, 'sway'], [1.55, 'block'], [1.75, 'reel'], [2.38, 'stand']]) }); else S.def({ pose: 'stand', cuts: [{ from: -.2, to: .4, slant: -.12, x: 9 * k }, { from: .4, to: 1.7, slant: -.12, x: -24 * k, up: -30 * k * k, rot: .9 * k }] });
      S.att({ x: ax, up, rot: jump > 0 && jump < 1 ? jump * TAU : 0, mid: 1, tint: S.s < 2.45 ? '+empty' : null, pose: S.pose([[0, 'guard'], [.3, 'clutch'], [1.8, 'clutch'], [2, 'tuck'], [2.35, 'crouched'], [2.9, 'stand']]) });
      if (S.s < 2.45) { const c = S.c; for (let j = 3; j >= 0; j--) for (const d of [-1, 1]) { const a = spin - j * .16; S.line([[hx + Math.cos(a) * 7 * d, hy + Math.sin(a) * 7 * d], [hx + Math.cos(a) * 46 * d, hy + Math.sin(a) * 46 * d]], j ? 7 : 6, col, j ? .3 - j * .06 : 1); if (!j) S.line([[hx + Math.cos(a) * 8 * d, hy + Math.sin(a) * 8 * d], [hx + Math.cos(a) * 45 * d, hy + Math.sin(a) * 45 * d]], 2, '#ffffff'); } S.line([[hx - Math.cos(spin) * 8, hy - Math.sin(spin) * 8], [hx + Math.cos(spin) * 8, hy + Math.sin(spin) * 8]], 5, '#8d8d95'); S.ring(hx, hy, 46, 3, col, .5); }
      for (const t of [1.35, 1.55, 1.75]) S.burst(G - 18, chest(S), 44, S.q(t, t + .2), '#ffd27a', 11); S.slash(G, chest(S), 70, -2.4, 1.2, S.q(2.25, 2.6), col, 22); if (p.say) S.say('A', p.say, .1, 1); S.land(G, 2.9, 36);
    } },
    /* Lightning first, then the hammer. */
    mjolnir: { dur: 3.9, ko: 2.45, hits: [[.4, 'cast', 'lightning'], [.9, 'hit', 'lightning', 'zap'], [1.3, 'cast', 'lightning'], [2.45, 'hit', 'lightning', 'rocks']], draw(S, p) {
      const col = '#a8dcff', n = Math.floor(S.s * 22), jump = S.q(1.65, 2.45), ax = S.s < 1.65 ? -G : lerp(-G, G - 44, jump) - (2 * G - 44) * S.e(3.1, 3.7), up = 120 * pulse(jump), a = S.s < 1.65 ? -.1 : S.s < 2.25 ? -.9 * S.q(1.65, 2.1) : lerp(-.9, 2.1, S.q(2.25, 2.45) ** 2), zap = S.on(.85, 1.6), c = S.c, flat = S.s >= 2.45;
      S.fill('#060a1a', .6 * S.e(.2, .6) * (1 - S.e(2.8, 3.3))); S.def({ pose: S.s < .85 ? 'dazed' : zap ? 'star' : 'dazed', x: G + (zap ? (n % 2 ? 2 : -2) : 0), bones: zap && n % 3 === 0 ? { col: '#ffffff' } : 0, tint: zap && n % 3 === 1 ? 'white' : S.s > 1.6 ? 'burnt' : null, sy: flat ? .28 : 1, sx: flat ? 1.35 : 1 });
      S.att({ x: ax, up, tint: '+empty', pose: S.pose([[0, 'guard'], [.35, 'fist', 'soft', { af: [-80, -88] }], [1.6, 'fist', 'soft', { af: [-80, -88] }], [2, 'overhead'], [2.3, 'overhead'], [2.45, 'slam', 'snap'], [3, 'slam'], [3.5, 'stand']]) });
      const hx = ax + 14, hy = -78 - up + (flat ? 40 : 0), hammer = () => { c.save(); c.translate(hx, hy); c.rotate(a); S.box(-3, -20, 6, 30, 2, '#6a4a2a'); S.box(-18, -40, 36, 22, 3, '#a8b0bc'); S.box(-18, -34, 36, 3, 0, '#7a828e', 1, null); c.restore(); };
      if (S.on(.35, 1.65)) { S.bolt(-G - 20, -330, hx, hy - 34, col, 6, n * 5); S.bolt(-G + 40, -330, hx, hy - 34, col, 4, n * 5 + 1); S.glow(hx, hy - 30, 80, col, .8); } if (zap) { S.bolt(hx, hy - 30, G, chest(S), col, 6, n * 7); S.bolt(G + 20, -330, G, -S.HB * .8, col, 6, n * 7 + 3); S.glow(G, chest(S), 95, col, .6); } if (S.s < 3.3) hammer(); if (jump > .3 && jump < 1) S.bolt(hx, hy - 30, hx - 60, hy - 90, col, 3, n);
      if (flat) for (let j = 0; j < 7; j++) { const q = S.q(2.45, 2.95); if (q < 1) S.bolt(G, -6, G + Math.cos(j * .9 + .3) * 170 * out(q), -6 - Math.abs(Math.sin(j * .9 + .3)) * 90 * out(q), col, 4 * (1 - q), j + n); } S.burst(G, -14, 130, S.q(2.45, 2.85), col, 18); S.land(G, 2.45, 110); S.shards(G, -8, 110, S.q(2.45, 3.2), '#7a5c3c', 14); S.flash(2.45, .25, '#dff2ff'); S.flash(.85, .15, '#dff2ff', .6); S.word('KRAKOOM!', G - 30, -S.HB - 40, 2.46, '#4aa8ff', 30, .85); if (p.say) S.say('A', p.say, .05, .95);
    } },
    /* Claws. flips: somersaults in through the air, raking them on every pass; otherwise a flurry on the ground. */
    claws: { dur: p => p.flips ? 4.1 : 3.6, ko: p => p.flips ? 2.75 : 2.35, hits: p => (p.flips ? [[.15, 'cast', 'wind'], [.6, 'hit', 'blade'], [.85, 'cast', 'wind'], [1.25, 'hit', 'blade'], [1.5, 'cast', 'wind'], [1.9, 'hit', 'blade'], [2.75, 'hit', 'blade'], [3.5, 'fall']] : [[.1, 'cast', 'blade'], ...[.5, .72, .94, 1.14, 1.32, 1.48, 1.62, 1.75].map(t => [t, 'hit', 'blade']), [2.35, 'hit', 'blade'], [3.05, 'fall']]), draw(S, p) {
      const col = p.color || '#eef4ff', T = p.flips ? [.6, 1.25, 1.9] : [.5, .72, .94, 1.14, 1.32, 1.48, 1.62, 1.75], ko = p.flips ? 2.75 : 2.35, H = S.HB, down = ko + .75, cy = chest(S);
      // Three claws at once: k through the swing, then the scratch hangs in the air for a moment.
      const rake = (x, y, r, dir, t, big) => { const k = S.q(t - .05, t + .14), rest = S.q(t + .1, t + (big ? .9 : .5)); for (let j = -1; j <= 1; j++) { const ox = j * r * .3, a = [x - dir * r + ox, y - r * .95], m = [x + dir * r * .22 + ox, y - r * .1], b = [x + dir * r + ox, y + r * .8]; if (k > 0 && rest < 1) { const end = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], w = (big ? 9 : 5.5) * (1 - rest * .8), mid = k < .5 ? [lerp(a[0], m[0], k * 2), lerp(a[1], m[1], k * 2)] : m; S.line([a, mid, k < .5 ? mid : end], w + 3, p.glow || '#0c0c12', 1 - rest); S.line([a, mid, k < .5 ? mid : end], w, col, 1 - rest); } } };
      let ax, up = 0, rot = 0, face = 1, pose;
      if (p.flips) {
        const legs = [[.12, .6, -G, G + 66], [.78, 1.25, G + 66, G - 66], [1.43, 1.9, G - 66, G + 70], [2.2, 2.75, G + 70, G - 60]], i = legs.findIndex(l => S.s < l[1]), l = i < 0 ? null : legs[i];
        if (l) { const k = S.q(l[0], l[1]); ax = lerp(l[2], l[3], k); up = (i === 3 ? 135 : 92) * pulse(k); rot = k * TAU * (i === 3 ? 2 : 1); face = l[3] > l[2] ? 1 : -1; pose = k <= 0 ? 'crouched' : k < .72 ? 'tuck' : 'cutHigh'; if (k > .05) for (let j = 1; j < 5; j++) { const q = Math.max(0, k - j * .06); S.ring(lerp(l[2], l[3], q), -(i === 3 ? 135 : 92) * pulse(q) - 48, 26 - j * 3, 3, p.glow || '#c9b6ff', .4 - j * .07); } }
        else { ax = G - 60 - (2 * G - 60) * S.e(3.35, 3.9); face = 1; pose = S.pose([[2.75, 'cutDown'], [3.2, 'crouched'], [3.7, 'stand']]); }
        if (l && !(S.q(l[0], l[1]) > 0) && i) pose = S.pose([[legs[i - 1][1], 'cutDown'], [l[0], 'crouched']]);
      } else {
        ax = lerp(-G, G - 46, S.e(.12, .42)) - (2 * G - 46) * S.e(2.95, 3.4); const A = [[0, 'guard'], [.35, 'cutHigh']]; T.forEach((t, j) => A.push([t, j % 2 ? 'cutUp' : 'cutDown', 'snap'])); A.push([1.95, 'crouched'], [2.2, 'crouched'], [2.35, 'uppercut', 'snap'], [2.8, 'uppercut'], [3.4, 'stand']); pose = S.pose(A); up = 26 * pulse(S.q(2.2, 2.75));
        S.streaks(ax - 20, -50, 80, 60, '#ffffff', S.on(.12, .45) ? .8 : 0);
      }
      const n = T.filter(t => S.s >= t).length, jolt = T.some(t => S.on(t, t + .09));
      if (S.s < ko + .15) S.def({ x: G + (jolt ? (n % 2 ? 6 : -6) : 0), pose: n ? n % 2 ? 'reel' : 'sway' : 'dazed', tint: jolt ? 'white' : null }); else S.fall(G + 14 * S.o(ko, ko + .4), S.q(ko + .15, down), { up: 34 * pulse(S.q(ko + .1, down)) + 9 * S.q(ko + .4, down) });
      S.att({ x: ax, up, rot, face, mid: 1, pose });
      T.forEach((t, j) => rake(G + (S.hash(j) - .5) * 14, cy - 6 + (j % 3 - 1) * 8, p.flips ? 40 : 30, j % 2 ? -1 : 1, t)); rake(G, cy, 64, p.flips ? -1 : 1, ko, 1); if (p.flips) rake(G, cy, 58, 1, ko + .06, 1);
      // Shredded: scraps of whatever they were wearing.
      for (const t of [...T, ko]) S.shards(G, cy, t === ko ? 110 : 52, S.q(t, t + (t === ko ? .8 : .45)), [S.foeCol || '#8d95a3', '#ffffff', '#5a616e'], t === ko ? 16 : 5, 6);
      S.burst(G, cy, 105, S.q(ko, ko + .35), p.glow || '#ffffff', 16); S.flash(ko, .12); S.word(p.word || 'SHRED!', G - 6, -H - 38, ko + .02, p.glow || '#ffd23f', 32, .85); if (p.say) S.say('A', p.say, .02, 1); S.land(G + 20, down);
    } },
    /* Up on their back, one bite, and off with what he wanted. */
    leaper: { dur: 4.9, ko: 2.35, hits: [[.35, 'cast', 'wind'], [.7, 'hit', 'jab'], [1.35, 'block'], [1.75, 'block'], [2.35, 'hit', 'jab', 'crunch'], [3.2, 'fall']], draw(S, p) {
      const hop = S.q(.35, .7), H = S.HB, ride = S.on(.7, 2.55), sway = ride ? Math.sin((S.s - .7) * 8.5) : 0, bx = G + sway * 12, back = S.q(2.55, 2.95), gx = 2 * G + 30 + 330 * S.q(3.75, 4.45);
      if (S.s < 2.75) S.def({ x: bx, rot: sway * .12, face: ride && sway < 0 ? -1 : 1, pose: S.s < .7 ? 'dazed' : S.s < 2.35 ? S.pose([[.7, 'reel'], [1, 'armsUp'], [1.35, 'star'], [1.7, 'armsUp'], [2.05, 'star'], [2.2, 'point']]) : 'star' }); else S.fall(G - 26, S.q(2.75, 3.2));
      if (S.s < .35) S.att({ pose: S.pose([[0, 'crouched'], [.3, 'crouched']]), sy: 1 - .15 * S.e(.1, .35) });
      else if (S.s < .7) S.att({ x: lerp(-G, G + 6, hop), up: lerp(0, H * .55, hop) + 60 * pulse(hop), rot: -.3 * pulse(hop), pose: 'leap' });
      else if (S.s < 2.55) S.att({ x: bx + 6 + (S.on(2.2, 2.5) ? -10 : 0), up: H * .52, rot: sway * .2 + (S.on(2.25, 2.5) ? .4 : 0), pose: 'hug', noShadow: 1 });
      else if (S.s < 4.5) S.att({ x: S.s < 2.95 ? lerp(bx + 6, 2 * G + 30, back) : gx, up: H * .52 * (1 - back) + 46 * pulse(back) + (S.s > 3.75 ? Math.abs(Math.sin(S.s * 26)) * 9 : S.s > 3 ? Math.abs(Math.sin(S.s * 13)) * 6 : 0), face: S.s < 3.7 ? -1 : 1, rot: S.s > 3.75 ? .5 : 0, pose: S.s > 3.75 ? S.s * 9 % 1 < .5 ? 'crouched' : 'leap' : S.pose([[2.55, 'leap'], [2.95, 'crouched'], [3.15, 'fist'], [3.7, 'fist']]) });
      // The finger, with whatever was on it.
      const finger = (x, y, a) => { S.c.save(); S.c.translate(x, y); S.c.rotate(a); S.box(-12, -4.5, 24, 9, 4.5, p.finger || '#ffd9b0'); S.oval(1, 0, 3.4, 6.4, null, 1, '#ffd23f', 3.4); S.c.restore(); };
      if (S.on(2.35, 4.4)) { if (S.s < 2.95) finger(lerp(G - 34, 2 * G + 14, S.q(2.4, 2.95)), lerp(-H * .5, -92, S.q(2.4, 2.95)) - 60 * pulse(S.q(2.4, 2.95)), S.s * 12); else { finger(gx - (S.s < 3.7 ? 14 : -22), -S.HA * .95 - 6, -.9); if (S.s < 3.75) S.glow(gx - 14, -S.HA * .95 - 6, 46, '#ffe45c', .6); } }
      for (const [t, w, x, c2] of [[.95, 'GET OFF!', 34, '#8d95a3'], [2.35, 'CHOMP!', -50, '#ff8a2a']]) S.word(w, G + x, -H - 52, t, c2, t > 2 ? 30 : 16, .75);
      S.burst(G - 32, -H * .5, 58, S.q(2.35, 2.65), '#ffe45c', 13);
      if (S.on(3, 4.3)) { S.c.save(); S.c.translate(3 * G + 44, 0); S.say('A', p.say, 3, 1.2); S.c.restore(); }
      S.land(G - 16, 3.2); S.land(-G, .36, 26);
      if (S.s > 4.5) S.att({ x: lerp(-G - 200, -G, S.o(4.5, 4.9)), pose: 'crouched', alpha: S.q(4.5, 4.65) });
    } },
    /* Rolled up into a ball. spring: up off a spring, charged in the air, and off them like a pinball; otherwise wound up on the spot and straight through. */
    spindash: { dur: p => p.spring ? 4 : 3.4, ko: p => p.spring ? 2.35 : 1.95, hits: p => p.spring ? [[.55, 'cast', 'wind'], [1.35, 'cast', 'wind'], [1.65, 'cast', 'wind'], [2.35, 'hit', 'smash'], [3.75, 'fall']] : [[.35, 'cast', 'wind'], [.75, 'cast', 'wind'], [1.1, 'cast', 'wind'], [1.4, 'cast', 'wind'], [1.95, 'hit', 'smash'], [3.2, 'fall']], draw(S, p) {
      const col = p.color || '#2f6ae0', edge = p.glow || '#8fd0ff', R = 27, spin = S.s * 34;
      const ball = (x, y, r = R, a = 1) => { S.dot(x, y, r + 3, '#0c0c12', a); S.dot(x, y, r, col, a); for (let j = 0; j < 5; j++) { const an = spin + j * TAU / 5; S.shape([[x + Math.cos(an) * r * .5, y + Math.sin(an) * r * .5], [x + Math.cos(an + .55) * r * 1.32, y + Math.sin(an + .55) * r * 1.32], [x + Math.cos(an + .75) * r * .85, y + Math.sin(an + .75) * r * .85]], col, a, '#0c0c12', 1.8); } S.line([0, 1, 2, 3, 4].map(i => [x + Math.cos(spin + i * .35) * r * .62, y + Math.sin(spin + i * .35) * r * .62]), 5, '#ffffff', .85 * a); S.dot(x + Math.cos(spin + 3) * r * .55, y + Math.sin(spin + 3) * r * .55, 6, '#e0302a', a); };
      const trail = (x0, y0, x1, y1, k) => { for (let j = 7; j > 0; j--) { const q = Math.max(0, k - j * .055); S.dot(lerp(x0, x1, q), lerp(y0, y1, q), R * (1 - j * .1), edge, .34 - j * .035); } };
      const hit = p.spring ? 2.35 : 1.95; if (S.s < hit) S.def({ pose: p.spring && S.s > 1 ? 'armsUp' : 'dazed' }); else S.away(hit, p.spring ? 3.88 : 3.32);
      if (!p.spring) {
        const rev = S.on(.3, 1.72), k = S.q(1.72, 1.95), far = S.q(1.95, 2.25), home = S.s >= 2.7;
        if (S.s < .3) S.att({ pose: S.pose([[0, 'guard'], [.28, 'tuck']]) });
        else if (rev) { const beat = Math.max(...[.35, .75, 1.1, 1.4].map(t => pulse(S.q(t, t + .22)))), x = -G + Math.sin(S.s * 50) * 1.6; S.glow(x, -R, 40 + 50 * S.q(.3, 1.7), edge, .5 + .4 * beat); ball(x, -R + 2, R * (1 + .1 * beat)); for (let j = 0; j < 12; j++) { const q = (S.s * 3.4 + S.hash(j)) % 1; S.dot(x - 14 - q * 95, -5 - S.hash(j + 7) * 34 * q, 5 + 7 * q, '#d8cbb4', .75 * (1 - q)); } S.ring(x, -R, R + 26 * (1 - beat), 3, '#ffffff', beat * .8); }
        else if (!home) { const x = S.s < 1.95 ? lerp(-G, G, k) : lerp(G, G + 420, far); trail(S.s < 1.95 ? -G : G, -R, S.s < 1.95 ? G : G + 420, -R, S.s < 1.95 ? k : far); if (far < 1) ball(x, -R); }
        else { const q = S.o(2.7, 3); if (q < 1) { trail(-G - 330, -R, -G, -R, q); ball(lerp(-G - 330, -G, q), -R); } else S.att({ pose: S.pose([[3, 'tuck'], [3.12, 'stand']]) }); }
        S.streaks(-G + 2 * G * k, -R, 150, 50, '#ffffff', S.on(1.72, 2.1) ? .9 : 0, 14);
      } else {
        // The spring: a red cap on a coil, squeezed and let go.
        const sx = -G + 46, squeeze = S.s < .5 ? S.q(.38, .5) : 1 - S.o(.55, .68), there = S.e(0, .15) * (1 - S.e(1.5, 1.8)), top = -(24 - 13 * squeeze) * there, up = S.o(.55, 1.05), hy = -190, k = S.q(2.1, 2.35), rc = S.q(2.35, 2.95);
        if (there > .05) { S.line([0, 1, 2, 3, 4, 5, 6].map(i => [sx + (i % 2 ? 11 : -11), top * i / 6]), 3.4, '#9aa0ab', there); S.box(sx - 18, top - 8, 36, 9, 3, '#e0302a', there); S.box(sx - 16, -4, 32, 5, 1, '#ffd23f', there); }
        if (S.s < .5) { const q = S.q(.1, .4); S.att({ x: lerp(-G, sx, q), up: 48 * pulse(q) - top * q, pose: S.s < .1 ? 'crouched' : q < 1 ? 'leap' : 'crouched' }); }
        else if (S.s < 1.05) S.att({ x: sx, up: 24 + 166 * up, pose: 'armsUp' });
        else if (S.s < 2.1) { const c = S.q(1.1, 2.05), beat = Math.max(...[1.1, 1.35, 1.6, 1.82].map(t => pulse(S.q(t, t + .18)))); S.glow(sx, hy, 50 + 60 * c, edge, .5 + .4 * beat); ball(sx + Math.sin(S.s * 50) * 1.6 * c, hy, R * (1 + .1 * beat)); for (let j = 0; j < 10; j++) { const q = (S.s * 2.4 + S.hash(j)) % 1, a = S.hash(j + 5) * TAU; S.line([[sx + Math.cos(a) * 95 * (1 - q), hy + Math.sin(a) * 95 * (1 - q)], [sx + Math.cos(a) * (95 * (1 - q) + 15), hy + Math.sin(a) * (95 * (1 - q) + 15)]], 3, edge, q); } }
        else if (S.s < 2.35) { trail(sx, hy, G - 14, chest(S), k); ball(lerp(sx, G - 14, k), lerp(hy, chest(S), k)); }
        else if (S.s < 2.95) ball(lerp(G - 14, -G, rc), lerp(chest(S), -R, rc) - 150 * pulse(rc)); else S.att({ pose: S.pose([[2.95, 'tuck'], [3.05, 'crouched'], [3.3, 'stand']]) });
        S.word('BOING!', sx + 8, -62, .55, '#ffd23f', 20, .6); S.land(-G, 2.95, 34);
      }
      S.burst(G - 6, chest(S), 115, S.q(hit, hit + .35), edge, 18); S.ring(G, chest(S), 130 * S.o(hit, hit + .4), 9 * (1 - S.q(hit, hit + .4)), '#ffffff', 1 - S.q(hit, hit + .4)); S.flash(hit, .14); S.word(p.word || 'BLAM!', G - 20, -S.HB - 40, hit + .02, '#ffd23f', 32, .8);
      if (S.s > hit) for (let j = 0; j < 9; j++) { const q = S.q(hit, hit + .9), a = -Math.PI * S.hash(j + 3); if (q < 1) S.oval(G + Math.cos(a) * 130 * out(q), Math.min(-6, chest(S) + Math.sin(a) * 95 * out(q) + 150 * q * q), 7 * Math.abs(Math.cos(S.s * 12 + j)) + 1, 7, null, 1 - q * q, '#ffd23f', 3.2); }
    } },
    /* Ice from the feet up, and it stays: a statue, right down to the raised hand. */
    icestatue: { dur: 4.4, ko: 2.35, hits: [[.3, 'cast', 'ice'], [.8, 'hit', 'ice'], [1.5, 'cast', 'ice'], [2.35, 'hit', 'ice', 'star']], draw(S, p) {
      const H = S.HB, k = S.e(.75, 2.35), gone = S.q(3.95, 4.35), hold = S.on(.75, 4.3), top = H * 1.25 * k, col = p.color || '#9fe6ff', c = S.c;
      S.fill('#0c1c38', .5 * S.e(.1, .7) * (1 - S.e(3.8, 4.3)));
      for (let j = 0; j < 40; j++) { const q = (S.s * (.22 + S.hash(j) * .3) + S.hash(j + 60)) % 1; S.dot((S.hash(j + 20) - .5) * 520 + Math.sin(S.s * 1.5 + j) * 14, -300 + q * 310, 1.4 + 2 * S.hash(j + 5), '#ffffff', .85 * S.e(.1, .6) * (1 - S.e(3.9, 4.3))); }
      S.oval(G, 2, 82 * S.o(.7, 1.6), 13 * S.o(.7, 1.6), col, .65 * (1 - gone)); S.oval(G, 2, 82 * S.o(.7, 1.6), 13 * S.o(.7, 1.6), null, .9 * (1 - gone), '#ffffff', 2);
      S.att({ pose: S.pose([[0, 'guard'], [.25, 'drawPalm'], [.45, 'palm', 'snap'], [1.3, 'palm'], [1.6, 'lift'], [2.3, 'lift'], [2.6, 'stand'], [4.2, 'stand']]) });
      // They try to get away, slower and slower, and the pose they end in is the statue.
      const pose = S.pose([[0, 'dazed'], [.75, 'dazed'], [.95, 'reel'], [1.35, 'armsUp'], [1.75, 'block'], [2.2, 'armsUp'], [2.36, 'armsUp']]);
      if (S.s < 4.35) { if (k < 1) S.def({ pose, alpha: 1 - gone }); if (k > 0) { c.save(); c.beginPath(); for (let j = 0; j <= 10; j++) { const x = G - 90 + j * 18, y = -top - (k < 1 ? 7 * S.hash(j + Math.floor(S.s * 9)) : 40); j ? c.lineTo(x, y) : c.moveTo(x, y); } c.lineTo(G + 90, 12); c.lineTo(G - 90, 12); c.closePath(); c.clip(); S.def({ pose, tint: 'ice', alpha: 1 - gone }); c.restore(); } }
      if (S.on(.4, 2.3)) for (let j = 0; j < 16; j++) { const q = (S.s * 1.7 + S.hash(j)) % 1; S.dot(lerp(-G + 30, G - 10, q), lerp(-54, -top * .6, q) + (S.hash(j + 3) - .5) * 40 * q, 3 + 5 * q, j % 2 ? '#ffffff' : col, pulse(q) * .8); }
      // Frozen solid: a block to stand on, icicles, and a glint that runs over it.
      const solid = S.q(2.2, 2.4) * (1 - gone); if (hold && solid > 0) { S.shape([[G - 44, 6], [G - 38, -9], [G + 38, -9], [G + 44, 6]], '#c9f1ff', .95 * solid, '#4a9fc8'); for (const [x, y, l] of [[-22, -H * .5, 15], [20, -H * .52, 19], [-9, -H * .24, 10], [11, -H * .26, 12]]) S.shape([[G + x - 3.4, y], [G + x + 3.4, y], [G + x, y + l]], '#e8faff', solid, '#4a9fc8', 1.4); S.glow(G, chest(S), 85, col, .35 * solid); }
      for (const t of [2.45, 3.1, 3.6]) { const q = S.q(t, t + .5); if (q > 0 && q < 1) { const x = lerp(G - 34, G + 34, q); S.line([[x - 9, -H * .95], [x + 9, -H * .1]], 7 * pulse(q), '#ffffff', .6 * pulse(q)); star(S, x, -H * .8, 9 * pulse(q), '#ffffff'); } }
      S.burst(G, chest(S), 105, S.q(2.35, 2.75), col, 18); S.flash(2.35, .14, '#dff6ff', .6); S.word(p.word || 'FROZEN!', G - 6, -H - 40, 2.37, '#4ab8e8', 29, .95); if (p.say) S.say('A', p.say, 2.75, 1.2); S.shards(G, chest(S), 90, S.q(3.95, 4.4), ['#c9f1ff', '#ffffff'], 14, 7);
    } },
    /* One man each. A run, a leap, one thrust down beside the neck, and he does not look back. */
    champion: { dur: 4.4, ko: 2.55, hits: [[.15, 'cast', 'wind'], [.72, 'cast', 'blade'], [1.12, 'hit', 'blade'], [3.15, 'fall']], draw(S, p) {
      const run = S.q(.12, .72), leap = S.q(.72, 1.12), past = S.q(1.12, 1.5), H = S.HB, col = p.color || '#ffe9b8', home = S.s >= 3.85;
      const x = S.s < .72 ? lerp(-G, G - 74, run) : S.s < 1.12 ? lerp(G - 74, G - 16, leap) : S.s < 1.5 ? lerp(G - 16, G + 58, past) : G + 58 + 46 * S.e(1.75, 2.9), up = S.s < .72 ? Math.abs(Math.sin(S.s * 17)) * 7 : S.s < 1.12 ? lerp(0, H * .52, leap) + 34 * pulse(leap) : (H * .52) * (1 - past * past);
      const step = Math.sin(S.s * 17), stride = { lf: [90 - 40 * step, 100 - 10 * step], lb: [90 + 40 * step, 112 + 16 * step], leg: 13 }, walk = Math.sin(S.s * 8), amble = { lf: [88 - 16 * walk, 92], lb: [92 + 16 * walk, 96] };
      S.fill('#2a1c0a', .22 * S.e(0, .4) * (1 - S.e(3.7, 4.2)));
      const A = () => { if (home) return S.att({ alpha: S.q(3.85, 4.1), pose: 'stand' }); S.att({ x, up, rot: S.on(.72, 1.12) ? .28 * leap : 0, mid: 1, alpha: 1 - S.q(3.6, 3.85), pose: S.s < .72 ? { ...P.guard, ...stride, lean: .3, af: [120, 60], ab: [60, 20] } : S.s < 1.12 ? leap < .7 ? { ...P.leap, af: P.overhead.af, ab: P.overhead.ab } : 'slam' : S.s < 1.5 ? 'crouched' : S.on(1.75, 2.9) ? { ...P.stand, ...amble } : S.pose([[1.5, 'crouched'], [1.7, 'stand'], [4.4, 'stand']]) }); };
      const swayed = S.on(1.9, 2.55) ? Math.sin((S.s - 1.9) * 7) * .07 : 0;
      if (S.s < 2.55) S.def({ rot: swayed, pose: S.pose([[0, 'roar'], [.45, 'overhead'], [.95, 'overhead'], [1.12, 'overhead'], [1.2, 'dazed', 'snap'], [2.5, 'limp']]) }); else S.def({ rot: -1.45 * S.q(2.55, 3.15) ** 2, up: 9 * S.q(2.8, 3.15), pose: MOVES.mix(P.limp, P.fallen, S.q(2.55, 3.1)) });
      A(); S.streaks(x - 18, -48, 95, 62, '#ffffff', S.on(.25, .72) ? .85 : 0, 11); for (let j = 0; j < 5; j++) S.land(-G + 24 + j * 24, .2 + j * .11, 20);
      S.slash(G - 4, -H * .92, 46, -2.5, 1.2, S.q(.98, 1.34), col, 15); S.burst(G - 4, -H * .7, 62, S.q(1.12, 1.45), '#ffffff', 14); S.flash(1.12, .12, '#ffffff', .6); S.land(G + 58, 1.48, 34);
      if (S.on(1.25, 2.55)) { const q = S.q(1.25, 1.4); S.line([[G - 13, -H * .66], [G - 13 + 9 * q, -H * .66 + 13 * q]], 3.2, col, 1 - S.q(2.2, 2.55)); }
      if (S.on(2.5, 3.8)) { S.c.save(); S.c.translate(x + G, 0); S.say('A', p.say, 2.55, 1.15); S.c.restore(); } S.land(G - 34, 3.13, 62);
    } },
    /* Hands and feet, faster than they can cover up. No powers, just training. */
    flurry: { dur: 4.3, ko: 3.15, hits: [...[.42, .58, .74, .9, 1.08, 1.24, 1.4, 1.58, 1.74, 1.9, 2.05, 2.2, 2.34, 2.48].map((t, i) => [t, i % 3 === 2 ? 'block' : 'hit', i % 4 === 3 ? 'smash' : 'jab']), [3.15, 'hit', 'smash'], [3.95, 'fall']], draw(S, p) {
      const T = [.42, .58, .74, .9, 1.08, 1.24, 1.4, 1.58, 1.74, 1.9, 2.05, 2.2, 2.34, 2.48], M = ['jab', 'cross', 'hook', 'sidekick', 'jab', 'uppercut', 'knee', 'highkick', 'jab', 'cross', 'jab', 'cross', 'sweep', 'hook'], Y = [.72, .74, .68, .5, .72, .7, .42, .78, .7, .55, .72, .5, .14, .74], H = S.HB, col = p.color || '#ffe45c';
      const back = S.e(.4, 2.5) * 34, ax = lerp(-G, G - 50, S.e(.08, .36)) + back + 16 * S.e(2.75, 3.12) - (2 * G) * S.e(3.6, 4.15), bx = G + back + (S.s < 3.15 ? 0 : 30 * S.o(3.15, 3.6)), A = [[0, 'guard'], [.32, 'ready']], B = [[0, 'dazed'], [.38, 'block']], G2 = ['block', 'sway', 'reel', 'blockLow', 'reel'];
      T.forEach((t, i) => { A.push([t, M[i], 'snap'], [t + .075, i % 2 ? 'guard' : 'ready']); B.push([t + .02, i % 3 === 2 ? 'block' : G2[(i * 2 + 1) % 5], 'snap']); });
      A.push([2.75, 'crouched'], [2.98, 'chamber'], [3.15, p.fin || 'flykick', 'snap'], [3.4, 'land'], [3.65, 'stand'], [4.2, 'guard']); B.push([2.7, 'dazed'], [3.15, 'dazed']);
      const spin = S.q(2.8, 3.15); if (S.s < 3.15) S.def({ x: bx, pose: S.pose(B), rot: S.on(2.55, 3.15) ? Math.sin(S.s * 9) * .08 : 0 }); else S.def({ x: bx, up: 46 * pulse(S.q(3.15, 3.95)) + 9 * S.q(3.6, 3.95), rot: 1.45 * S.o(3.15, 3.9) + TAU * S.q(3.15, 3.9), mid: S.s < 3.9 ? 1 : 0, pose: S.s < 3.7 ? 'reel' : 'fallen' });
      S.att({ x: ax, up: 34 * pulse(S.q(2.85, 3.45)), rot: spin > 0 && spin < 1 ? -TAU * spin : 0, mid: 1, pose: S.pose(A) });
      T.forEach((t, i) => { const y = -H * Y[i], hit = i % 3 !== 2; S.burst(bx - 16, y, hit ? 34 : 22, S.q(t, t + .17), hit ? col : '#ffffff', 9); if (p.quiet) return; S.word(p.word || 'PA!', bx + (S.hash(i) - .35) * 74, -H * .55 - 74 * S.hash(i + 30) - 18, t, ['#ff8a2a', '#ffd23f', '#e0402f'][i % 3], 12 + 5 * S.hash(i + 4), .3); });
      S.dizzy(bx, -H * .95, S.on(2.6, 3.15) ? 1 : 0); S.burst(bx - 14, -H * .66, 100, S.q(3.15, 3.5), '#ffffff', 17); S.flash(3.15, .12); S.word('POW!', G + 24, -H - 38, 3.16, '#ffd23f', 34, .8); if (p.say) S.say('A', p.say, 3.4, .85); S.land(bx, 3.92);
    } },
    /* One stomp, the ice races across, and spikes shut round them like a cage. Then she simply leaves. */
    icecage: { dur: 4.5, ko: 1.95, hits: [[.45, 'cast', 'wind'], [.62, 'hit', 'stomp', 'star'], [1.05, 'cast', 'ice'], [1.55, 'hit', 'ice'], [1.95, 'hit', 'ice', 'star']], draw(S, p) {
      const col = p.color || '#9fe6ff', H = S.HB, race = S.o(.62, 1.3), melt = S.q(4, 4.4), a = 1 - melt, tall = Math.max(108, H * 1.12);
      S.fill('#0c1c38', .45 * S.e(.1, .7) * (1 - S.e(3.9, 4.4)));
      for (let j = 0; j < 34; j++) { const q = (S.s * (.22 + S.hash(j) * .3) + S.hash(j + 60)) % 1; S.dot((S.hash(j + 20) - .5) * 520 + Math.sin(S.s * 1.5 + j) * 14, -300 + q * 310, 1.4 + 2 * S.hash(j + 5), '#ffffff', .85 * S.e(.1, .6) * (1 - S.e(3.9, 4.4))); }
      // The sheet of ice, and the snowflake under the foot that came down.
      if (race > 0) { const x1 = lerp(-G + 14, G + 92, race); S.shape([[-G - 30 * race, 5], [-G - 10, -4], [x1 - 14, -4], [x1, 1], [x1 - 10, 8], [-G, 10]], '#d6f5ff', .85 * a, '#4a9fc8', 1.8); for (let j = 0; j < 6; j++) { const an = j / 6 * TAU, r = 42 * race; S.line([[-G + 14, 3], [-G + 14 + Math.cos(an) * r, 3 + Math.sin(an) * r * .22]], 2.4, '#ffffff', a); } }
      const spike = (x, h, w, lean, t, d) => { const k = S.o(t, t + .2); if (k <= 0) return; const tip = [x + lean * h * k, -h * k]; S.shape([[x - w, 5], tip, [x + w, 5]], d ? '#6fc4e8' : '#c9f1ff', a, '#2f7fa8', 2); S.shape([[x - w * .5, 4], [tip[0] - w * .05, tip[1] + 8], [x + w * .05, 4]], '#ffffff', .6 * a, null); };
      for (let j = 0; j < 5; j++) spike(lerp(-G + 34, G - 62, j / 4), 14 + 8 * j, 6 + j, .22, .78 + j * .08);
      // Back of the cage, whoever is inside, front of the cage.
      for (let j = 0; j < 4; j++) spike(G - 40 + j * 27, tall * (.9 + .16 * S.hash(j)), 11, (1.5 - j) * .13, 1.25 + j * .06, 1);
      const rattle = S.on(2.1, 2.9) ? Math.sin(S.s * 40) * 2.4 : 0;
      S.def({ x: G + rattle, alpha: a, pose: S.pose([[0, 'dazed'], [.7, 'dazed'], [1.15, 'reel'], [1.55, 'armsUp'], [1.95, 'block'], [2.4, 'clutch'], [2.9, 'clutch'], [3.2, 'limp'], [4.4, 'limp']]) });
      for (const [x, h, w, l, t] of [[-58, 1.05, 14, .42, 1.5], [58, 1.05, 14, -.42, 1.56], [-30, .5, 11, .1, 1.66], [32, .5, 11, -.1, 1.72], [-4, .4, 11, .02, 1.8], [-82, .55, 12, -.4, 1.84], [82, .55, 12, .4, 1.86], [-70, .3, 9, -.7, 1.9], [72, .3, 9, .7, 1.9]]) spike(G + x, tall * h, w, l, t);
      const walk = Math.sin(S.s * 8), off = S.e(2.5, 3.9), home = S.s >= 4.05;
      S.att(home ? { alpha: S.q(4.05, 4.35), pose: 'stand' } : { x: -G - 120 * off, face: S.s > 2.45 ? -1 : 1, alpha: 1 - S.q(3.6, 3.95), pose: S.s > 2.45 ? { ...P.stand, lf: [88 - 16 * walk, 92], lb: [92 + 16 * walk, 96] } : S.pose([[0, 'guard'], [.25, 'chamber'], [.48, 'chamber'], [.62, 'pound', 'snap'], [1, 'pound'], [1.3, 'lift'], [1.9, 'lift'], [1.98, 'fist', 'snap'], [2.4, 'stand']]) });
      S.land(-G + 14, .62, 55); S.burst(-G + 14, -4, 60, S.q(.62, .95), col, 12); S.burst(G, chest(S), 115, S.q(1.95, 2.35), col, 18); S.flash(1.95, .13, '#dff6ff', .6); S.shards(G, chest(S), 100, S.q(1.95, 2.7), ['#c9f1ff', '#ffffff'], 12, 7); S.word(p.word || 'SHING!', G - 4, -tall - 34, 1.97, '#4ab8e8', 29, .85); S.dizzy(G, -H * .95, S.on(3, 3.95) ? 1 : 0);
      if (S.on(2.4, 3.9)) { S.c.save(); S.c.translate(-120 * off + 30, 0); S.say('A', p.say, 2.5, 1.35); S.c.restore(); }
    } },
    // ---- For those who bend reality itself: the picture, the page or the world changes, not just the opponent.
    /* A few words, and they were never there. */
    nomore: { dur: 4.4, ko: 2.7, hits: [[.3, 'cast', 'reality'], [1.3, 'cast', 'sonic'], [2.7, 'hit', 'reality', 'star']], draw(S, p) {
      const col = p.color || '#ff3b5a', on = S.e(.1, .8) * (1 - S.e(3.6, 4.2)), k = S.e(1.5, 2.7), white = S.e(2.2, 2.7) * (1 - S.e(2.9, 3.6)), H = S.HB;
      S.fill('#1a0410', .85 * on); for (let j = 0; j < 9; j++) { const r = ((S.s * 90 + j * 62) % 560) + 10, pts = Array.from({ length: 7 }, (_, i) => [-G + Math.cos(i * TAU / 6 + S.s * .4) * r, -56 + Math.sin(i * TAU / 6 + S.s * .4) * r]); S.line(pts, 3, col, .6 * on * (1 - r / 570)); }
      for (let j = 0; j < 18; j++) { const a = S.hash(j) * TAU + S.s * 1.6, r = 26 + 24 * S.hash(j + 9); S.dot(-G + Math.cos(a) * r, -52 + Math.sin(a) * r * 1.2, 3.4, j % 3 ? col : '#ffffff', on * .8); }
      S.fill('#ffffff', white * .92);
      if (S.s < 2.7) { S.def({ pose: S.pose([[0, 'dazed'], [1.3, 'dazed'], [1.7, 'clutch'], [2.3, 'armsUp']]), alpha: 1 - k * .75, tint: k > .15 ? 'white' : null, x: G + Math.sin(S.s * 60) * 2 * k }); S.def({ pose: S.pose([[0, 'dazed'], [1.3, 'dazed'], [1.7, 'clutch'], [2.3, 'armsUp']]), dust: k }); }
      // Their name goes with them, a letter at a time.
      const name = String(S.foe || '').toUpperCase(), left = Math.ceil(name.length * (1 - S.q(1.5, 2.65))); if (left > 0 && S.s > .9) S.text(name.slice(0, left), G, 26, 15, '#ffffff', S.q(.9, 1.2), '#7a1030');
      S.att({ up: 26 * S.e(.3, 1) * (1 - S.e(3.4, 4)), pose: S.pose([[0, 'guard'], [.35, 'armsUp'], [1.2, 'temple'], [1.5, 'palm', 'snap'], [2.8, 'palm'], [3.4, 'stand']]) });
      S.say('A', p.say, 1.15, 1.5, 26); S.ring(G, chest(S), 230 * S.o(2.7, 3.2), 10 * (1 - S.q(2.7, 3.2)), col, 1 - S.q(2.7, 3.2)); S.glow(G, chest(S), H, col, .4 * k * (1 - white));
    } },
    /* It was a story all along, and somebody else has the pen. */
    rewrite: { dur: 5, ko: 3.1, hits: [[.3, 'cast', 'rune'], [.9, 'cast', 'throw'], [1.7, 'cast', 'throw'], [2.6, 'cast', 'throw'], [3.1, 'hit', 'smash'], [3.6, 'fall']], draw(S, p) {
      const page = S.e(.1, .6) * (1 - S.e(4.4, 4.9)), ink = '#2a1c10';
      S.fill('#f0e2bd', page * .97); for (let j = 0; j < 9; j++) S.line([[-330, -212 + j * 22], [330, -212 + j * 22]], 1, '#b99d6a', page * .5); S.line([[-250, -330], [-250, 90]], 2, '#c86a5a', page * .6); S.line([[-330, 2], [330, 2]], 3, ink, page * .8);
      const rows = p.time ? ['Once, ' + S.foe + ' stood here.', 'That page has been turned.', S.foe + ' already lost.'] : ['Once upon a time, ' + S.foe + ' picked a fight.', 'It was a very short story.', S.foe + ' lost.'], at = [.7, 1.6, 2.5]; let tip = null;
      rows.forEach((r, i) => { const n = Math.floor(r.length * S.q(at[i], at[i] + .7)); if (n <= 0) return; const y = -196 + i * 24; S.text(r.slice(0, n), 0, y, i === 2 ? 18 : 14, i === 2 ? '#a02a1c' : ink, page, null); if (n < r.length) tip = [(S.flip ? -1 : 1) * n * (i === 2 ? 4.6 : 3.6), y]; });
      if (tip) { const w = Math.sin(S.s * 40) * 3; S.line([[tip[0] + 6, tip[1] + 6 + w], [tip[0] + 34, tip[1] - 34 + w]], 4, '#5a3a1c', page); S.shape([[tip[0] + 16, tip[1] - 10 + w], [tip[0] + 52, tip[1] - 62 + w], [tip[0] + 40, tip[1] - 24 + w]], p.color || '#46c47a', page, ink, 1.6); }
      S.att({ pose: S.pose([[0, 'guard'], [.4, 'raise'], [.8, 'point'], [1.4, 'raise'], [1.7, 'point'], [2.3, 'raise'], [2.6, 'point'], [3.4, 'stand']]), tint: page > .5 ? 'dry' : null });
      const t = page > .5 ? 'dry' : null; if (S.s < 3.1) S.def({ pose: S.pose([[0, 'guard'], [.6, 'fist'], [1.6, 'dazed'], [2.4, 'armsUp'], [2.9, 'reel']]), tint: t }); else S.fall(G, S.q(3.1, 3.6), { tint: t });
      const k = S.q(3.1, 3.2); if (k > 0 && page > 0) S.text('THE END', 0, -108, 34 * (1.8 - .8 * k), '#a02a1c', page, null); S.burst(G, chest(S), 80, S.q(3.1, 3.4), ink, 13); if (p.say) S.say('A', p.say, 3.6, .8);
    } },
    /* The world was only a pane of glass. */
    glassworld: { dur: 4.4, ko: 2.1, hits: [[.4, 'cast', 'reality'], [.9, 'hit', 'ice'], [1.4, 'hit', 'ice'], [2.1, 'hit', 'ice', 'explosion'], [4.25, 'fall']], draw(S, p) {
      const col = p.color || '#b98bff', gone = S.s >= 2.1, back = S.e(3.7, 4.2), fly = S.q(2.1, 3.4), c = S.c;
      if (gone) { S.fill('#05030f', 1 - back); for (let j = 0; j < 80; j++) S.dot((S.hash(j) - .5) * 680, -330 + 460 * S.hash(j + 100), .9 + 1.7 * S.hash(j + 200), j % 5 ? '#ffffff' : col, (1 - back) * (.5 + .5 * Math.sin(S.s * 3 + j))); S.glow(120, -190, 160, col, .4 * (1 - back)); S.glow(-150, -60, 190, '#3f6ae0', .35 * (1 - back)); }
      S.att({ up: 6 * Math.sin(S.s * 2) * (gone ? 1 - back : 0), pose: S.pose([[0, 'guard'], [.4, 'raise'], [.8, 'point', 'snap'], [1.7, 'fist'], [2.1, 'clutch', 'snap'], [3.2, 'clutch'], [3.8, 'stand']]), noShadow: gone && !back });
      if (!gone) S.def({ pose: S.pose([[0, 'dazed'], [.9, 'sway'], [1.4, 'armsUp'], [2.1, 'armsUp']]) }); else if (S.s < 3.7) S.def({ x: G + 70 * fly, up: 20 - 190 * fly * fly + 70 * fly, rot: fly * 5, mid: 1, sx: 1 - .7 * fly, sy: 1 - .7 * fly, pose: 'star', noShadow: 1 }); else { const k = S.q(3.8, 4.25); S.def({ x: G + 6, up: 210 * (1 - k * k) + 9 * k, rot: 1.45 + (1 - k) * 3, pose: 'fallen' }); }
      const ox = G - 6, oy = -62, n = 13, ray = (i, r) => { const a = i / n * TAU + (S.hash(i) - .5) * .3; return [ox + Math.cos(a) * r, oy + Math.sin(a) * r]; };
      if (!gone) for (let i = 0; i < n; i++) { const k = S.q(.85 + S.hash(i + 3) * .5, 1.3 + S.hash(i + 3) * .7) * 330; if (k <= 0) continue; const pts = [0, .25, .5, .75, 1].map((q, j) => { const v = ray(i, k * q); return [v[0] + (S.hash(i * 5 + j) - .5) * 16 * (j ? 1 : 0), v[1] + (S.hash(i * 7 + j) - .5) * 16 * (j ? 1 : 0)]; }); S.line(pts, 4.4, col, .6); S.line(pts, 1.8, '#ffffff', 1); if (i % 2) S.line([ray(i, k * .4), ray(i + 1, k * .36)], 1.8, '#ffffff', .9); }
      else if (fly < 1) for (let i = 0; i < n; i++) for (const [r0, r1] of [[0, 90], [90, 210], [210, 420]]) { const q = clamp((S.s - 2.1 - r0 / 900) / 1.1, 0, 1), a = (i + .5) / n * TAU, m = (r0 + r1) / 2, dx = Math.cos(a) * 120 * q, dy = Math.sin(a) * 60 * q + 330 * q * q, sp = (S.hash(i * 9 + r0) - .5) * 5 * q; c.save(); c.translate(ox + Math.cos(a) * m + dx, oy + Math.sin(a) * m + dy); c.rotate(sp); c.scale(1, Math.cos(q * 5 + i)); const cor = [ray(i, r0), ray(i + 1, r0), ray(i + 1, r1), ray(i, r1)].map(v => [v[0] - ox - Math.cos(a) * m, v[1] - oy - Math.sin(a) * m]); S.shape(cor, (i + (r0 ? 1 : 0)) % 2 ? '#9fc0a0' : '#b9d6e8', (1 - q) * .85, '#ffffff', 2); c.restore(); }
      S.flash(2.1, .2); S.word('KRSSSH!', G - 30, -S.HB - 42, 2.12, col, 30, .85); if (p.say) S.say('A', p.say, .15, 1.1); S.land(G + 6, 4.25);
    } },
    /* A white front rolls across the world, and nothing is left behind it. */
    antimatter: { dur: 4.4, ko: 2.35, hits: [[.4, 'cast', 'cosmic'], [1.1, 'cast', 'sonic'], [2.35, 'hit', 'cosmic', 'dark']], draw(S, p) {
      const col = p.color || '#ff4a5a', x = lerp(-G + 24, 420, S.q(1.05, 2.9) ** 1.5), on = S.on(1.05, 4.2), back = S.e(3.6, 4.2), k = clamp((x - G + 24) / 60, 0, 1), c = S.c;
      S.fill('#0a0310', .6 * S.e(.1, .8) * (1 - S.e(3.6, 4.2)));
      if (S.s < 3) S.def({ x: G + 10 * k, pose: S.pose([[0, 'dazed'], [1.2, 'sway'], [1.8, 'block'], [2.2, 'armsUp']]) });
      if (on) { c.save(); c.beginPath(); c.moveTo(-1500, -1100); for (let j = 0; j <= 22; j++) { const y = -330 + j * 22; c.lineTo(x + Math.sin(j * 1.3 + S.s * 14) * 7 + (S.hash(j + Math.floor(S.s * 16)) - .5) * 12, y); } c.lineTo(-1500, 1100); c.closePath(); c.clip(); S.fill('#ffffff', (1 - back) * .97);
        for (let j = 0; j < 70; j++) S.dot((S.hash(j) - .5) * 680, -330 + 460 * S.hash(j + 100), 1 + 1.7 * S.hash(j + 200), '#15101c', 1 - back); for (let j = 0; j < 3; j++) S.ring(-G, -56, 60 + ((S.s * 60 + j * 60) % 180), 2, '#15101c', .3 * (1 - back)); if (S.s < 3) S.def({ x: G + 10 * k, pose: 'armsUp', tint: 'dark', dust: S.q(1.95, 2.75) }); c.restore();
        if (x < 400) for (let j = 0; j < 9; j++) { const y = -290 + j * 40; S.bolt(x + 4, y, x + 6, y + 40, col, 4, j + Math.floor(S.s * 20) * 9); } }
      S.att({ up: 10 * S.e(.2, .8) * (1 - back), tint: on && back < .5 ? 'dark' : null, pose: S.pose([[0, 'guard'], [.4, 'armsUp'], [.9, 'armsUp'], [1.1, 'palm', 'snap'], [3, 'palm'], [3.6, 'stand']]) });
      if (S.on(.3, 1.1)) for (let j = 0; j < 14; j++) { const a = S.hash(j) * TAU, r = 110 * (1 - S.q(.3, 1.05)); S.dot(-G + Math.cos(a) * r, -60 + Math.sin(a) * r, 4, j % 2 ? col : '#ffffff'); } if (p.say) S.say('A', p.say, .1, 1.05);
    } },
    /* Whatever comes to mind. */
    whim: { dur: 4.6, ko: 3, hits: [[.5, 'cast', 'reality'], [.75, 'hit', 'spell', 'star'], [1.25, 'cast', 'reality'], [1.5, 'hit', 'spell', 'star'], [2, 'cast', 'reality'], [2.25, 'hit', 'spell', 'star'], [3, 'hit', 'spell', 'star']], draw(S, p) {
      const col = p.color || '#ff8fe0', T = [.75, 1.5, 2.25, 3], i = T.filter(t => S.s >= t).length, hop = Math.abs(Math.sin(S.s * 9)), y = -hop * 12, sq = 1 + .1 * Math.cos(S.s * 18), c = S.c;
      S.fill('#2a1040', .4 * S.e(.1, .6) * (1 - S.e(4, 4.5))); for (let j = 0; j < 16; j++) { const q = (S.s * .3 + S.hash(j)) % 1; S.text('?!★◆'[j % 4], (S.hash(j + 20) - .5) * 560 + Math.sin(S.s * 2 + j) * 16, 20 - q * 290, 12 + 10 * S.hash(j + 5), [col, '#ffd23f', '#6fe3ff', '#8dff6a'][j % 4], pulse(q) * .75); }
      const snap = T.map(t => [[t - .25, 'raise'], [t, 'point', 'snap']]).flat(); S.att({ up: 14 + 5 * Math.sin(S.s * 3), pose: S.pose([[0, 'guard'], ...snap, [3.5, 'fist'], [4.4, 'stand']]) });
      if (i === 0) S.def({ pose: 'dazed' });
      else { c.save(); c.translate(G, 0); c.scale(sq, 2 - sq);
        if (i === 1) { S.oval(0, y - 24, 32, 23, '#5dbf4a', 1, '#0c0c12'); for (const d of [-14, 14]) { S.oval(d, y - 50, 11, 11, '#5dbf4a', 1, '#0c0c12'); S.dot(d, y - 51, 6, '#ffffff'); S.dot(d - 1, y - 51, 3, '#15151c'); S.oval(d * 1.9, y - 4, 13, 6, '#4aa53a', 1, '#0c0c12'); } S.line([[-16, y - 28], [0, y - 21], [16, y - 28]], 2.4, '#0c0c12'); }
        if (i === 2) { S.oval(24, y - 32, 13, 13, null, 1, '#0c0c12', 11); S.oval(24, y - 32, 13, 13, null, 1, '#f4f4f4', 6); S.shape([[-30, y - 56], [30, y - 56], [22, y - 6], [-22, y - 6]], '#f4f4f4'); S.oval(0, y - 56, 30, 8, '#8a5a30', 1, '#0c0c12'); S.oval(0, y - 3, 34, 6, '#e8d8f4', 1, '#0c0c12'); S.dot(-9, y - 34, 3.4, '#15151c'); S.dot(9, y - 34, 3.4, '#15151c'); S.oval(0, y - 22, 4, 5, '#15151c'); for (let j = 0; j < 3; j++) S.line([[-12 + j * 12, y - 70 - 5 * Math.sin(S.s * 5 + j)], [-9 + j * 12, y - 86], [-14 + j * 12, y - 98]], 2.6, '#ffffff', .6); }
        if (i === 3) { S.shape([[-26, y - 6], [-20, y - 58], [20, y - 58], [26, y - 6]], '#c96a3a'); S.box(-26, y - 68, 52, 14, 3, '#d87a48'); S.line([[0, y - 68], [0, y - 100]], 5, '#4aa53a'); for (let j = 0; j < 7; j++) { const a = j / 7 * TAU + S.s; S.oval(Math.cos(a) * 14, y - 108 + Math.sin(a) * 14, 9, 9, '#ff8fc8', 1, '#0c0c12', 1.6); } S.dot(0, y - 108, 10, '#ffd23f'); S.dot(-4, y - 110, 2, '#15151c'); S.dot(4, y - 110, 2, '#15151c'); }
        if (i === 4) { const b = S.s < 3.9 ? 0 : S.q(3.9, 4.1); if (b < 1) { S.shape([[-34, -24], [-50, -42], [-28, -38]], '#ffd23f'); S.oval(0, -20, 34, 21, '#ffd23f', 1, '#0c0c12'); S.oval(18, -50, 18, 17, '#ffd23f', 1, '#0c0c12'); S.shape([[32, -52], [50, -47], [32, -42]], '#ff8a2a'); S.dot(22, -54, 3.4, '#15151c'); S.oval(-4, -22, 14, 9, '#f2b81e', 1, '#0c0c12', 1.6); } }
        c.restore(); }
      for (const t of [...T, 3.95]) { S.smoke(G, -40, 90, S.q(t - .02, t + .5), '#ffffff', 12); S.burst(G, -44, 70, S.q(t, t + .28), col, 12); }
      if (S.s > 4) S.fall(G, 1); S.word('SQUEAK!', G - 10, -96, 3.05, '#ffb02e', 25, .75); S.say('A', p.say, 3.1, 1.1, 14);
    } },
    /* A whole world in the palm of the hand, with one more person in it. */
    snowglobe: { dur: 4.8, ko: 2.6, hits: [[.3, 'cast', 'cosmic'], [1.1, 'cast', 'portal'], [1.9, 'cast', 'wind'], [2.6, 'hit', 'reality', 'star']], draw(S, p) {
      const col = p.color || '#8fd0ff', cage = S.o(.5, 1.1), k = S.e(1.4, 2.4), hx = -G + 32, hy = -62, H = S.HB, x = lerp(G, hx, k), y = lerp(-H * .5, hy - 22, k) - 70 * pulse(k), z = lerp(1, .24, k), R = lerp(H * .74, 24, k), out1 = S.e(4.1, 4.6), c = S.c;
      S.fill('#04050f', .8 * S.e(.1, .8) * (1 - S.e(4, 4.6))); for (let j = 0; j < 60; j++) { const a = S.hash(j) * TAU + S.s * (.1 + .2 * S.hash(j + 40)), r = 40 + 300 * S.hash(j + 60); S.dot(hx + Math.cos(a) * r, hy + Math.sin(a) * r * .55, 1 + 1.8 * S.hash(j + 5), j % 4 ? '#ffffff' : col, .8 * S.e(.1, .8) * (1 - S.e(4, 4.6))); }
      const pose = S.pose([[0, 'dazed'], [.8, 'sway'], [1.3, 'armsUp'], [2, 'star'], [2.6, 'palm'], [3, 'armsUp'], [3.3, 'palm'], [3.6, 'armsUp'], [4, 'limp']]);
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'armsUp'], [1.1, 'raise'], [1.4, 'clutch'], [2.6, 'clutch'], [3.8, 'clutch'], [4.2, 'stand']]) });
      if (S.s < 4.6) { S.glow(x, y, R * 1.7, col, .5 * cage * (1 - out1)); c.save(); c.translate(x, y); c.scale(z, z); c.translate(-G, H * .5); S.def({ pose, noShadow: k > .05, alpha: 1 - out1, rot: k > 0 && k < 1 ? k * TAU : 0, mid: 1 }); c.restore();
        if (cage > 0) { const a = 1 - out1; S.oval(x, y, R * cage, R * cage, col, .22 * a, '#ffffff', 3); S.oval(x - R * .34, y - R * .4, R * .2, R * .12, '#ffffff', .7 * a, null, 1, -.6); if (k >= 1) { S.box(x - 18, y + R - 5, 36, 11, 3, '#5a3a7a', a); for (let j = 0; j < 12; j++) { const q = (S.s * .6 + S.hash(j)) % 1; S.dot(x + (S.hash(j + 8) - .5) * R * 1.4, y - R * .7 + q * R * 1.4, 1.5, '#ffffff', a); } } } }
      else S.def({ pose: 'fallen', rot: 1.45, up: 9, alpha: S.q(4.6, 4.75) });
      S.burst(hx, hy - 22, 80, S.q(2.6, 3), col, 14); S.say('A', p.say, 2.85, 1.25);
    } },
    /* A handful of sand, and the ground is not there any more. */
    dreamfall: { dur: 5, ko: 3.4, hits: [[.4, 'cast', 'wind'], [1.1, 'block'], [1.5, 'cast', 'reality'], [2.4, 'cast', 'wind'], [3.4, 'hit', 'spell', 'star'], [4.75, 'fall']], draw(S, p) {
      const col = p.color || '#ffe9a8', dream = S.e(1.1, 1.7) * (1 - S.e(4.1, 4.6)), k = S.q(1.4, 4.2);
      if (S.on(.3, 1.4)) for (let j = 0; j < 40; j++) { const q = clamp((S.s - .35 - S.hash(j) * .3) / .6, 0, 1); S.dot(lerp(-G + 28, G + (S.hash(j + 3) - .5) * 50, q), lerp(-60, -S.HB * (.4 + .5 * S.hash(j + 9)), q) - 26 * pulse(q), 2 + S.hash(j) * 1.6, col, pulse(q)); }
      if (dream > 0) { S.fill('#120a34', dream); S.fill('#3a1a5a', dream * .35 * (1 + Math.sin(S.s * 2)) / 2); S.oval(-150, -230, 46, 46, '#fff3c8', dream); S.oval(-134, -240, 42, 42, '#150c39', dream);
        // Everything streams upward: stars, stairs that lead nowhere, doors, clocks.
        for (let j = 0; j < 60; j++) { const q = (S.s * (.5 + S.hash(j) * .6) + S.hash(j + 50)) % 1; S.line([[(S.hash(j + 9) - .5) * 660, 130 - q * 460], [(S.hash(j + 9) - .5) * 660, 142 - q * 460]], 1.8, '#ffffff', dream * .8); }
        for (let j = 0; j < 8; j++) { const q = (S.s * .38 + j / 8) % 1, x = ((j * 137) % 560) - 280, y = 170 - q * 560, a = Math.sin(S.s + j) * .5; S.c.save(); S.c.translate(x, y); S.c.rotate(a); if (j % 3 === 0) { S.box(-14, -44, 28, 44, 2, ['#a0402a', '#2a6aa0', '#3a8a4a'][j % 3 + (j > 4 ? 1 : 0)], dream); S.dot(8, -20, 2.4, '#ffd23f', dream); } else if (j % 3 === 1) for (let i = 0; i < 5; i++) S.box(-30 + i * 13, -8 - i * 9, 14, 9, 0, '#c9b6ff', dream); else { S.oval(0, 0, 20, 20, '#f4f1e4', dream, '#0c0c12'); S.line([[0, 0], [Math.cos(-S.s * 9) * 13, Math.sin(-S.s * 9) * 13]], 2.4, '#0c0c12', dream); S.line([[0, 0], [Math.cos(-S.s) * 9, Math.sin(-S.s) * 9]], 3, '#0c0c12', dream); } S.c.restore(); } }
      if (S.s < 1.1) S.def({ pose: S.pose([[0, 'guard'], [.8, 'dazed'], [1.1, 'limp']]) }); else if (S.s < 4.3) S.def({ x: G + Math.sin(S.s * 1.7) * 26, up: 40 + Math.sin(S.s * 2.3) * 18, rot: k * 9, mid: 1, pose: S.s > 3.4 ? 'limp' : 'star', noShadow: 1 }); else { const q = S.q(4.3, 4.75); S.def({ up: 130 * (1 - q * q) + 9 * q, rot: 1.45, pose: 'fallen' }); }
      S.att({ up: 8 * dream + 4 * Math.sin(S.s * 2) * dream, noShadow: dream > .5, pose: S.pose([[0, 'stand'], [.3, 'drawPalm'], [.5, 'palm', 'snap'], [1.2, 'palm'], [1.7, 'stand'], [4.8, 'stand']]) });
      for (let j = 0; j < 3; j++) { const q = (S.s * .8 + j / 3) % 1; if (S.on(3.5, 4.9)) S.text('Z', G + 24 + q * 26, -S.HB * .7 - q * 50, 12 + q * 10, '#ffffff', pulse(q)); }
      S.say('A', p.say, 1.75, 1.5, 8); S.land(G, 4.75);
    } },
    /* No fight in it at all. A hand held out, and the sound of wings. */
    wings: { dur: 5.2, ko: 3.5, hits: [[1.2, 'cast', 'wind'], [2.2, 'cast', 'wind'], [3.5, 'hit', 'spell', 'star']], draw(S, p) {
      const dark = S.e(.1, 1) * (1 - S.e(4.5, 5.1)), near = S.e(.4, 1.5) * (1 - S.e(4.5, 5.1)), ax = lerp(-G, G - 46, near), open = S.e(1.1, 2) * (1 - S.e(4.2, 4.8)), shut = S.e(2.6, 3.4) * (1 - S.e(4, 4.5)), walk = S.on(.4, 1.5) ? Math.sin(S.s * 9) : 0, soft = S.e(3.3, 3.8) * (1 - S.e(4.4, 5));
      S.fill('#0a0a14', .85 * dark); S.glow(G - 20, -70, 210, '#fff3d8', .5 * soft + .16 * dark);
      const wing = (d, front) => { if (open <= 0) return; const x0 = ax + d * 7, y0 = -S.HA * .5; for (let j = 0; j < 9; j++) { const q = j / 8, spread = lerp(1.25, .1 + q * 1.5, open), a = d > 0 ? lerp(-spread, .9 - q * .9, shut) : Math.PI + spread - shut * .5, len = (62 + 62 * Math.sin((q * .8 + .2) * Math.PI)) * open, bx = x0 + d * 12 * open, tip = [bx + Math.cos(a) * len, y0 - 12 + Math.sin(a) * len], n = [-Math.sin(a) * 8, Math.cos(a) * 8]; S.shape([[bx, y0], [lerp(bx, tip[0], .6) + n[0], lerp(y0, tip[1], .6) + n[1]], tip, [lerp(bx, tip[0], .6) - n[0], lerp(y0, tip[1], .6) - n[1]]], j % 2 ? '#1c1c28' : '#2a2a3a', front ? .92 : 1, '#0c0c12', 1.6); } };
      wing(-1); if (shut < .3) wing(1);
      if (S.s < 3.5) S.def({ pose: S.pose([[0, 'guard'], [.9, 'dazed'], [1.8, 'stand'], [2.6, 'stand'], [3.4, 'limp']]) }); else S.def({ rot: 1.45 * S.e(3.5, 4.3), up: 9 * S.e(3.5, 4.3), pose: MOVES.mix(P.limp, P.fallen, S.e(3.5, 4.3)) });
      S.att({ x: ax, pose: walk ? { ...P.stand, lf: [88 - 16 * walk, 92], lb: [92 + 16 * walk, 96] } : S.pose([[0, 'stand'], [1.5, 'stand'], [1.9, 'point'], [4, 'point'], [4.4, 'stand']]) }); if (shut >= .3) wing(1, 1);
      for (let j = 0; j < 14; j++) { const q = (S.s * .28 + S.hash(j)) % 1, x = G - 40 + (S.hash(j + 7) - .5) * 260 + Math.sin(S.s * 2 + j) * 18; S.c.save(); S.c.translate(x, -210 + q * 215); S.c.rotate(Math.sin(S.s * 2 + j)); S.oval(0, 0, 9, 3, '#3a3a4c', pulse(q) * S.e(1.6, 2.2) * (1 - S.e(4.4, 5)), '#0c0c12', 1); S.c.restore(); }
      S.c.save(); S.c.translate(ax + G, 0); S.say('A', p.say, 1.75, 1.35); S.c.restore();
    } },
    /* Taken apart, down to the last atom. They look at their hands first. */
    atoms: { dur: 4.4, ko: 2.7, hits: [[.4, 'cast', 'cosmic'], [1.2, 'cast', 'cosmic'], [2.7, 'hit', 'cosmic', 'star']], draw(S, p) {
      const col = p.color || '#58b8ff', H = S.HB, k = S.e(1, 2.7), fade = 1 - S.e(3.7, 4.3); S.fill('#040a18', .7 * S.e(.1, .8) * fade);
      S.att({ up: 16 * S.e(.2, .9) * fade + 3 * Math.sin(S.s * 2), pose: S.pose([[0, 'guard'], [.4, 'raise'], [1, 'palm'], [2.7, 'palm'], [2.9, 'fist'], [3.8, 'stand']]) }); S.glow(-G, -56, 95, col, .5 * S.e(.2, .8) * fade);
      if (k < .98) S.def({ alpha: 1 - S.e(1.9, 2.6), dust: k * .9, pose: S.pose([[0, 'dazed'], [1, 'clutch'], [1.6, 'block'], [2.1, 'armsUp']]) });
      // Every part of them turns into little balls with rings, in a slowly widening swarm.
      for (let j = 0; j < 60; j++) { const at = 1 + S.hash(j) * 1.4, q = S.q(at, at + .5); if (q <= 0) continue; const a = S.hash(j + 5) * TAU + S.s * (.6 + S.hash(j)), r = q * (18 + 70 * S.hash(j + 11) + 30 * S.o(2.7, 3.6)), x = G + (S.hash(j + 21) - .5) * 34 * (1 - q) + Math.cos(a) * r, y = -H * (.15 + .75 * S.hash(j + 31)) + Math.sin(a) * r * .5; S.dot(x, y, 5.4, '#0c0c12', fade); S.dot(x, y, 4, [col, '#ffffff', '#ffd23f', '#ff6a5a'][j % 4], fade); if (j % 5 === 0) { S.oval(x, y, 13, 4.6, null, .8 * fade, '#ffffff', 1.3, S.s * 2 + j); S.oval(x, y, 13, 4.6, null, .8 * fade, '#ffffff', 1.3, S.s * 2 + j + 1.6); } }
      S.burst(G, chest(S), 120, S.q(2.7, 3.1), col, 18); if (p.say) S.say('A', p.say, 1.15, 1.35, 16);
    } },
    /* Matter does as it is told. They were flesh; now they are worth a great deal, in small change. */
    transmute: { dur: 4.5, ko: 2.7, hits: [[.35, 'cast', 'rune'], [1, 'hit', 'spell'], [2.15, 'block', 'blade'], [2.7, 'hit', 'ice', 'rocks'], [3.1, 'block'], [3.3, 'block']], draw(S, p) {
      const H = S.HB, k = S.e(.8, 1.7), tint = p.into || 'gold', col = tint === 'gold' ? '#ffd23f' : p.color || '#c9b6ff', top = H * 1.25 * k, c = S.c, fall = S.s - 2.7;
      S.att({ x: lerp(-G, G - 50, S.e(1.75, 2.05)) - (2 * G - 50) * S.e(3.6, 4.1), pose: S.pose([[0, 'guard'], [.35, 'drawPalm'], [.55, 'palm', 'snap'], [1.6, 'palm'], [1.9, 'stand'], [2.15, 'point', 'snap'], [2.35, 'drawPalm'], [2.7, 'point', 'snap'], [3.5, 'fist'], [4, 'stand']]) }); S.ring(-G + 30, -54, 20, 3, col, S.on(.2, 1.6) ? .9 : 0); 
      const pose = S.pose([[0, 'dazed'], [.8, 'reel'], [1.2, 'clutch'], [1.65, 'armsUp'], [1.7, 'armsUp']]);
      if (fall < 0) { S.def({ pose }); c.save(); c.beginPath(); c.rect(G - 90, -top, 180, top + 12); c.clip(); S.def({ pose, tint }); c.restore(); if (k > 0 && k < 1) S.line([[G - 34, -top], [G + 34, -top]], 5, '#ffffff', .9); }
      else for (let j = 0; j < 46; j++) { const v = fall * (.9 + .4 * S.hash(j)), x = G + (S.hash(j + 2) - .5) * 46 + (S.hash(j + 3) - .5) * 230 * Math.min(v, .8), y0 = -H * S.hash(j + 7) - 60 * v + 260 * v * v, rest = y0 > -5 - (j % 5) * 5, y = Math.min(y0, -5 - (j % 5) * 5), w = rest ? 1 : Math.abs(Math.cos(S.s * 13 + j)); S.oval(x, y, 8 * w + 1, rest ? 4 : 8, col, 1 - S.q(4.1, 4.5), '#0c0c12', 1.8); }
      for (const t of [1.75, 2.2]) for (let j = 0; j < 3; j++) star(S, G - 20 + j * 22, -H * (.4 + .25 * j), 10 * pulse(S.q(t + j * .08, t + .4 + j * .08)), '#ffffff'); S.word('TINK', G - 30, -H - 20, 2.15, col, 18, .4); S.burst(G, chest(S), 95, S.q(2.7, 3), col, 16); S.word(p.word || 'KA-CHING!', G, -H - 34, 2.72, col, 28, .85); if (p.say) S.say('A', p.say, .25, 1.2);
    } },
    /* Down is wherever they say it is. */
    upsidedown: { dur: 4.7, ko: 2.35, hits: [[.4, 'cast', 'reality'], [1, 'cast', 'wind'], [2.35, 'hit', 'smash', 'rocks'], [3.2, 'cast', 'wind'], [4.05, 'fall']], draw(S, p) {
      const roll = S.e(.7, 1.6) * (1 - S.e(3, 3.8)), col = p.color || '#c98bff', c = S.c, top = -232, H = S.HB, up1 = S.q(1.25, 2.35) ** 2, down = S.q(3.2, 4.05) ** 2, lift = (-top - H * .2) * up1 * (1 - down);
      S.fill('#0c0a22', .7 * S.e(.2, .9) * (1 - S.e(3.8, 4.4))); // a second ground overhead, with its own little houses hanging down
      c.save(); c.globalAlpha = roll; c.fillStyle = '#4a5a3c'; c.fillRect(-1500, top - 400, 3000, 400); c.globalAlpha = 1; S.line([[-420, top], [420, top]], 4, '#0c0c12', roll); for (let j = 0; j < 7; j++) { const x = -300 + j * 100, h = 22 + 20 * S.hash(j); if (Math.abs(x - G) < 50) continue; S.box(x - 14, top, 28, h, 1, ['#a5523c', '#8d95a3', '#c9a45a'][j % 3], roll); S.shape([[x - 19, top + h], [x + 19, top + h], [x, top + h + 16]], '#5a3a2a', roll); } c.restore();
      S.att({ pose: S.pose([[0, 'guard'], [.4, 'raise'], [.9, 'lift', 'snap'], [2.35, 'lift'], [3, 'lift'], [3.2, 'point', 'snap'], [4.2, 'stand']]) }); for (let j = 0; j < 3; j++) S.ring(-G + 20, -80, 16 + j * 9, 2.4, col, .8 * roll, .4 + .2 * Math.sin(S.s * 3 + j));
      if (S.s < 4.05) S.def({ up: lift, rot: Math.PI * S.e(1.3, 2.2) * (1 - S.e(3.3, 3.95)) + 1.45 * S.q(3.7, 4.05), mid: 1, sy: S.on(2.35, 2.6) ? .7 : 1, pose: S.s < 1.2 ? 'dazed' : S.s < 2.35 ? 'star' : S.s < 3.2 ? 'limp' : 'star', noShadow: lift > 40 }); else S.fall(G, 1);
      for (let j = 0; j < 14; j++) { const q = (S.s * 1.1 + S.hash(j)) % 1; if (S.on(1.1, 3.1)) S.box((S.hash(j + 5) - .5) * 460, -q * 235, 6 + 6 * S.hash(j), 6 + 6 * S.hash(j), 1, '#8d95a3', pulse(q)); }
      S.burst(G, top + 14, 95, S.q(2.35, 2.7), '#ffffff', 15); S.word('BONK!', G - 46, top + 62, 2.37, col, 28, .75); if (p.say) S.say('A', p.say, .2, 1); S.land(G + 10, 4.05, 70);
    } },
    /* Pressed flat, folded along the dotted lines, and thrown. */
    paper: { dur: 4.6, ko: 3.1, hits: [[.5, 'cast', 'reality'], [.8, 'hit', 'jab'], [1.4, 'block'], [1.75, 'block'], [2.1, 'block'], [3.1, 'cast', 'throw'], [4.1, 'cast', 'wind']], draw(S, p) {
      const H = S.HB, col = p.color || '#ffffff', c = S.c, flat = S.o(.8, .95), near = S.e(1, 1.3) * (1 - S.e(3.7, 4.2)), ax = lerp(-G, G - 52, near), f = S.s < 1.4 ? 0 : S.s < 1.75 ? 1 : S.s < 2.1 ? 2 : 3, k = S.q(3.1, 4.05);
      S.att({ x: ax, pose: S.pose([[0, 'guard'], [.5, 'raise'], [.8, 'shove', 'snap'], [1.2, 'ready'], [1.4, 'jab', 'snap'], [1.6, 'ready'], [1.75, 'cross', 'snap'], [1.95, 'ready'], [2.1, 'jab', 'snap'], [2.5, 'lift'], [2.95, 'windup'], [3.1, 'toss', 'snap'], [3.6, 'toss'], [4.2, 'stand']]) });
      if (flat < 1) S.def({ pose: 'dazed', sx: 1 - .9 * flat });
      else if (f < 3) { const w = 34, h = H * [1.1, .56, .34][f], wob = 1 + .06 * Math.sin(S.s * 16); c.save(); c.translate(G, -h / 2); c.scale(wob, 1); S.box(-w, -h / 2, w * 2, h, 1, '#ffffff'); if (f === 0) { c.save(); c.translate(-G, h / 2); S.def({ pose: 'star', noShadow: 1 }); c.restore(); } else for (let j = 0; j < 4 - f; j++) S.line([[-w + 6, -h / 2 + 10 + j * 13], [w - 8, -h / 2 + 10 + j * 13]], 3, ['#2a5ad0', '#c0392b', '#ffd9b0'][j], .5); for (let j = 0; j < 7; j++) S.line([[-w + 3 + j * 10, 0], [-w + 8 + j * 10, 0]], 1.6, '#8d95a3'); c.restore(); }
      else if (S.s < 4.05) { const x = S.s < 3.1 ? lerp(G, ax + (S.s > 2.8 ? 0 : 26), S.e(2.3, 2.6)) : lerp(ax + 30, 480, k), y = S.s < 3.1 ? lerp(-20, -74, S.e(2.3, 2.6)) : -74 - 150 * k + 46 * Math.sin(k * 9), z = S.s < 3.1 ? 1 : 1 - .35 * k; c.save(); c.translate(x, y); c.rotate(-.25 + (S.s > 3.1 ? .3 * Math.cos(k * 9) : 0)); c.scale(z, z); S.shape([[34, 0], [-26, -18], [-15, 0]], '#ffffff'); S.shape([[34, 0], [-15, 0], [-22, 14]], '#dfe5f0'); S.shape([[34, 0], [-26, -4], [-15, 3]], '#bfc8d8', 1, '#0c0c12', 1.4); c.restore(); }
      S.streaks(lerp(ax + 30, 480, k) - 30, -74 - 150 * k, 90, 20, '#ffffff', S.on(3.12, 4) ? .7 : 0, 5); for (const [t, w] of [[.82, 'FLAT!'], [1.4, 'FOLD'], [1.75, 'FOLD'], [2.1, 'FOLD']]) S.word(w, G + 10, -H - 14, t, col === '#ffffff' ? '#6fa8ff' : col, t < 1 ? 26 : 16, .34); S.say('A', p.say, 3.15, .85); S.twinkle(270, -190, 3.75);
      if (S.s > 4.05) S.def({ up: 200 * (1 - S.q(4.05, 4.5)), pose: 'fallen', rot: 1.45, sx: 1 });
    } },
    /* Every other version of them turns up at once, and none of them are pleased. */
    otherselves: { dur: 4.5, ko: 2.7, hits: [[.4, 'cast', 'portal'], [.8, 'cast', 'portal'], ...[1.7, 1.85, 2, 2.15, 2.3, 2.45].map(t => [t, 'hit', 'jab']), [2.7, 'hit', 'smash', 'rocks'], [3, 'fall']], draw(S, p) {
      const col = p.color || '#5dff9a', T = ['red', 'ghost', 'gold', 'purple', 'stone', 'dark', 'candy'], at = [[-64, 0], [62, 0], [-34, -86], [38, -84], [-88, -52], [90, -48], [0, -118]], heap = S.on(1.6, 3.5), go = 1 - S.e(3.5, 3.9);
      S.fill('#0a0820', .6 * S.e(.1, .7) * (1 - S.e(3.9, 4.4))); S.att({ pose: S.pose([[0, 'guard'], [.4, 'raise'], [.7, 'point', 'snap'], [1.6, 'point'], [2, 'stand'], [4.2, 'stand']]) });
      at.forEach(([x, y], i) => { const t = .45 + i * .09, o = S.o(t, t + .25) * (1 - S.q(1.4 + i * .04, 1.6 + i * .04)) + S.o(3.4, 3.6) * (1 - S.q(3.9, 4.1)); if (o > 0) S.portal(G + x * 1.35, -46 + y * .9, 17, 34, o, col); });
      if (S.s < 3.05) S.def({ pose: S.pose([[0, 'dazed'], [.8, 'sway'], [1.3, 'armsUp'], [1.7, 'block'], [2.7, 'crouched']]) }); else S.fall(G, 1);
      at.forEach(([x, y], i) => { const t = .75 + i * .08, k = S.e(1.5 + i * .05, 1.72 + i * .05), jab = Math.abs(Math.sin(S.s * 13 + i * 2)), a = S.o(t, t + .2) * go; if (a <= 0) return; const px = lerp(x * 1.35, x * .5, k), py = lerp(-y * .9, Math.max(0, -y * .42), k) * go; S.def({ x: G + px + (heap && k >= 1 ? -Math.sign(x || 1) * 6 * jab : 0), up: Math.max(0, py), face: x > 0 ? 1 : -1, sx: .78, sy: .78, tint: T[i], alpha: a, noShadow: py > 6, pose: k > 0 && S.s < 2.7 ? jab > .5 ? 'cross' : 'overhead' : S.s < 2.9 ? 'guard' : 'fist' }); });
      for (let j = 0; j < 6; j++) { const t = 1.7 + j * .15; S.burst(G + (S.hash(j) - .5) * 60, -30 - 50 * S.hash(j + 4), 34, S.q(t, t + .2), '#ffffff', 9); } S.burst(G, -46, 115, S.q(2.7, 3.05), col, 18); S.word('DOGPILE!', G - 6, -S.HB - 66, 2.72, col, 27, .8); S.say('A', p.say, .75, .95); S.land(G, 2.95, 70);
    } },
    /* Their whole life runs past, in the wrong direction. */
    ages: { dur: 4.6, ko: 2.9, hits: [[.4, 'cast', 'reality'], [.9, 'block'], [1.3, 'block'], [1.7, 'block'], [2.1, 'block'], [2.9, 'hit', 'spell', 'star']], draw(S, p) {
      const col = p.color || '#ffd98a', k = S.q(.8, 2.9), H = S.HB, fade = 1 - S.e(4, 4.5), spin = -(S.s < .8 ? 0 : (S.s - .8) ** 2 * 7), back = S.o(4.05, 4.4);
      S.fill('#140c04', .65 * S.e(.1, .8) * fade); S.oval(G, -62, 112, 112, '#2a1c0c', .55 * S.e(.3, .8) * fade, col, 4); for (let j = 0; j < 12; j++) { const a = j / 12 * TAU; S.line([[G + Math.cos(a) * 94, -62 + Math.sin(a) * 94], [G + Math.cos(a) * 106, -62 + Math.sin(a) * 106]], j % 3 ? 2.4 : 5, col, S.e(.3, .8) * fade); } S.line([[G, -62], [G + Math.cos(spin - 1.57) * 82, -62 + Math.sin(spin - 1.57) * 82]], 4, col, S.e(.3, .8) * fade); S.line([[G, -62], [G + Math.cos(spin / 12 - 1) * 54, -62 + Math.sin(spin / 12 - 1) * 54]], 6, col, S.e(.3, .8) * fade);
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'raise'], ...[.8, 1.2, 1.6, 2, 2.4].flatMap((t, i) => [[t, 'circle', 'soft', { af: [i % 2 ? 40 : -90, i % 2 ? 60 : -100] }]]), [2.9, 'fist', 'snap'], [4, 'stand']]) });
      if (back > 0) S.def({ sx: lerp(.45, 1, back), sy: lerp(.45, 1, back), pose: 'fallen', rot: 1.45, up: 9 });
      else { const size = 1 - .55 * k; S.def({ sx: size, sy: size, up: S.s > 2.9 ? 0 : 5 * Math.abs(Math.sin(S.s * 12)) * k, tint: S.s < 2.9 && Math.sin(S.s * 24) > .7 ? 'white' : null, pose: S.s < 2.9 ? S.pose([[0, 'dazed'], [.9, 'reel'], [1.4, 'clutch'], [2, 'armsUp'], [2.9, 'crouched']]) : S.s * 5 % 1 < .5 ? 'kneel' : 'beg' }); if (S.s >= 2.9) { const y = -H * .45 * .66; S.oval(G - 13, y + 7, 6, 6, '#ffb8dc', 1, '#0c0c12', 2); S.oval(G - 18, y + 7, 4, 5, null, 1, '#6fb8ff', 2.4); for (let j = 0; j < 6; j++) { const q = (S.s * 1.8 + j / 6) % 1; S.dot(G + (j % 2 ? 1 : -1) * (8 + 30 * q), y - 6 - 16 * pulse(q) + 22 * q, 2.8, '#8fd8ff', 1 - q); } } }
      S.burst(G, -34, 85, S.q(2.9, 3.25), col, 15); S.word('WAAAH!', G + 12, -78, 3, '#6fb8ff', 26, .95); S.say('A', p.say, 2.95, 1);
    } },
    /* The picture is lost. Please do not adjust your set. */
    switchoff: { dur: 4.5, ko: 2.55, hits: [[.5, 'cast', 'zap'], [1, 'block'], [1.5, 'block'], [2, 'cast', 'zap'], [2.55, 'hit', 'zap', 'dark']], draw(S, p) {
      const n = Math.floor(S.s * 16), c = S.c, wild = S.e(.7, 2.1), H = S.HB, on = S.o(3.7, 4), bars = ['#f4f4f4', '#ffe45c', '#46e0e0', '#46d06a', '#e05ae0', '#e0402f', '#3f5ae0'];
      const pose = S.pose([[0, 'dazed'], [.9, 'sway'], [1.4, 'armsUp'], [2, 'star']]);
      if (S.s < 2.55) { S.att({ pose: S.pose([[0, 'guard'], [.4, 'raise'], [.6, 'point', 'snap'], [2.2, 'raise'], [2.45, 'point', 'snap']]) }); S.box(-G + 38, -62, 9, 20, 2, '#23232c'); S.dot(-G + 42, -57, 2.4, '#ff3b2a');
        // The victim, badly received: slices that slip sideways and colours that come apart.
        for (let j = 0; j < 9; j++) { const dx = (S.hash(n * 9 + j) - .5) * 60 * wild; c.save(); c.beginPath(); c.rect(G - 130, -H * 1.35 + j * H * .16, 260, H * .16 + .6); c.clip(); if (wild > .2) { S.def({ x: G + dx - 6 * wild, pose, tint: 'red', alpha: .5, noShadow: 1 }); S.def({ x: G + dx + 6 * wild, pose, tint: 'ice', alpha: .5, noShadow: 1 }); } S.def({ x: G + dx, pose, noShadow: j < 7 }); c.restore(); }
        for (let j = 0; j < 90; j++) S.box((S.hash(n * 7 + j) - .5) * 660, -330 + 460 * S.hash(n * 5 + j + 200), 16 * S.hash(j), 2.6, 0, j % 2 ? '#ffffff' : '#0c0c12', .6 * wild, null); if (S.on(1.75, 2.45)) bars.forEach((b, i) => S.box(-360 + i * 104, -340, 104, 480, 0, b, .85 * (n % 3 ? 1 : .3), null)); if (S.on(1.8, 2.45)) S.text('PLEASE STAND BY', 0, -90, 30, '#15151c', 1, '#ffffff'); }
      else if (S.s < 3.7) { S.fill('#000000', 1); const k = S.q(2.55, 2.85), w = 360 * (1 - S.q(2.7, 2.95)), h = 200 * (1 - k) ** 5; if (S.s < 3) S.oval(0, -80, Math.max(3, w), Math.max(2, h), '#ffffff', 1); S.text('CHANNEL ' + S.foe.toUpperCase(), 0, -90, 17, '#8dff9a', S.q(3, 3.1), null); S.text('NO SIGNAL', 0, -64, 22, '#8dff9a', S.on(3.05, 3.7) && n % 6 ? 1 : 0, null); }
      else { S.att({ pose: 'stand' }); S.fall(G, 1); S.fill('#ffffff', .5 * (1 - on)); } if (p.say) S.say('A', p.say, .55, 1);
    } },
    /* A small dark hole, and a very long person. */
    blackhole: { dur: 4.3, ko: 2.75, hits: [[.35, 'cast', 'shadow'], [1, 'cast', 'wind'], [1.7, 'cast', 'wind'], [2.75, 'hit', 'cosmic', 'dark'], [4, 'fall']], draw(S, p) {
      const col = p.color || '#ff9a3c', open = S.e(.5, 1.2) * (1 - S.q(3, 3.25)), hx = G + 14, hy = -172, k = S.q(1.2, 2.75), H = S.HB, c = S.c;
      S.fill('#03020a', .8 * S.e(.2, 1) * (1 - S.e(3.3, 3.9))); for (let j = 0; j < 70; j++) { const q = (S.s * (.25 + .3 * S.hash(j)) + S.hash(j + 9)) % 1, a = S.hash(j + 3) * TAU + q * 5, r = 300 * (1 - q); S.dot(hx + Math.cos(a) * r, hy + Math.sin(a) * r * .5, 1.4 + S.hash(j) * 1.6, j % 3 ? '#ffffff' : col, open * pulse(q)); }
      S.att({ x: -G + 5 * Math.sin(S.s * 30) * .2 * open, pose: S.pose([[0, 'guard'], [.35, 'point'], [.7, 'lift'], [2.75, 'lift'], [2.95, 'clutch', 'snap'], [3.6, 'stand']]) });
      const back = open * 46; S.glow(hx, hy, back * 2.6, col, .8 * open); for (let j = 0; j < 4; j++) S.oval(hx, hy, back * (1.9 - j * .22), back * (.52 - j * .06), null, open, ['#fff3c8', col, '#e0451c', '#7a1f3c'][j], 6, -.25);
      // Pulled out like dough towards the hole, feet last.
      if (S.s < 1.2) S.def({ pose: S.pose([[0, 'dazed'], [.9, 'dazed'], [1.2, 'reel']]) }); else if (S.s < 2.75) { const st = 1 + 1.5 * pulse(k * .85), nar = lerp(1, .12, k), up = (-hy - H * .2) * k * k; S.def({ x: lerp(G, hx, k), up, sx: nar, sy: st * (1 - .75 * k * k), rot: Math.sin(S.s * 9) * .12 * k, pose: 'armsUp', noShadow: k > .4 }); } else if (S.s > 3.6) { const q = S.q(3.6, 4); S.def({ up: 190 * (1 - q * q) + 9 * q, rot: 1.45 + 5 * (1 - q), pose: 'fallen' }); }
      S.dot(hx, hy, back, '#000000'); S.oval(hx, hy, back, back, null, open, '#fff3c8', 2); c.save(); c.beginPath(); c.rect(-400, hy + 4, 800, 200); c.clip(); S.oval(hx, hy, back * 1.8, back * .48, null, open, '#fff3c8', 5, -.25); c.restore();
      S.ring(hx, hy, 260 * S.o(3.2, 3.6), 9 * (1 - S.q(3.2, 3.6)), col, 1 - S.q(3.2, 3.6)); S.word('SLURP!', hx - 70, hy + 50, 2.6, col, 26, .7); if (p.say) S.say('A', p.say, .2, 1.1); S.land(G + 8, 4);
    } },
    /* Rubbed out, line by line, and something sillier drawn in their place. */
    eraser: { dur: 4.9, ko: 2.6, hits: [[.4, 'cast', 'reality'], ...[.9, 1.25, 1.6, 1.95, 2.3].map(t => [t, 'cast', 'wind']), [2.6, 'hit', 'spell', 'star'], [3, 'block'], [3.4, 'block']], draw(S, p) {
      const H = S.HB, c = S.c, k = S.q(.85, 2.6), page = S.e(.2, .7) * (1 - S.e(4.4, 4.8)), y = -H * 1.2 * (1 - k), sway = Math.sin(S.s * 17), ink = '#23232c', d = S.q(2.9, 3.8);
      S.fill('#f7f7f2', .97 * page); for (let j = 0; j < 20; j++) S.line([[-380 + j * 40, -330], [-380 + j * 40, 100]], .8, '#a8c8e8', .5 * page); for (let j = 0; j < 11; j++) S.line([[-380, -330 + j * 40], [380, -330 + j * 40]], .8, '#a8c8e8', .5 * page);
      S.att({ pose: S.pose([[0, 'guard'], [.4, 'raise'], ...[.9, 1.25, 1.6, 1.95, 2.3].flatMap((t, i) => [[t, i % 2 ? 'raise' : 'point']]), [2.7, 'stand'], [3, 'point'], [3.8, 'fist'], [4.7, 'stand']]) });
      if (k < 1) { c.save(); c.beginPath(); c.rect(G - 130, y, 260, 400); c.clip(); S.def({ pose: S.pose([[0, 'dazed'], [.9, 'sway'], [1.5, 'armsUp'], [2, 'block']]), noShadow: page > .5 }); c.restore(); }
      if (S.on(.7, 2.65)) { const x = G + sway * 34; c.save(); c.translate(x, y); c.rotate(.5 + sway * .1); S.box(-17, -30, 34, 34, 4, '#ff9ab0'); S.box(-17, -52, 34, 24, 1, '#b8c0c8'); S.box(-17, -250, 34, 200, 1, '#ffcf3a'); S.line([[-6, -250], [-6, -54]], 3, '#e0a81c'); S.line([[6, -250], [6, -54]], 3, '#e0a81c'); c.restore(); for (let j = 0; j < 9; j++) { const q = (S.s * 2.4 + S.hash(j)) % 1; S.oval(x + (S.hash(j + 2) - .5) * 60, y + q * 70, 4, 2, '#ff9ab0', 1 - q, null, 1, j); } }
      // The replacement: a stick figure with a very long face.
      if (d > 0 && S.s < 4.45) { const part = (i, fn) => { if (d > i / 6) fn(); }, L = (pts, w = 4) => S.line(pts, w, ink); part(0, () => S.oval(G, -78, 19, 19, null, 1, ink, 4)); part(1, () => L([[G, -58], [G, -26]])); part(2, () => { L([[G, -26], [G - 14, 0]]); L([[G, -26], [G + 14, 0]]); }); part(3, () => { L([[G, -48], [G - 20, -34]]); L([[G, -48], [G + 20, -34]]); }); part(4, () => { S.dot(G - 7, -81, 2.8, ink); S.dot(G + 7, -81, 2.8, ink); L([[G - 7, -68], [G, -72], [G + 7, -68]], 3); }); part(5, () => { S.shape([[G - 14, -95], [G + 14, -95], [G, -122]], '#ff5a4b', 1, ink, 3); S.dot(G, -122, 5, '#ffd23f'); S.text('LOSER', G, 18, 13, '#e0402f', 1, null); }); const q = 1 - d; if (q > 0) { c.save(); c.translate(G + 16 + Math.sin(S.s * 21) * 14, -60 + Math.cos(S.s * 17) * 36); c.rotate(.5); S.shape([[0, 0], [-5, -14], [5, -14]], ink); S.box(-5, -92, 10, 78, 1, '#ffcf3a'); c.restore(); } } else if (S.s >= 4.45) S.fall(G, 1);
      S.say('A', p.say, .5, 1.1);
    } },
    /* They were only ever a puppet, and somebody has the scissors. */
    puppet: { dur: 4.8, ko: 3.1, hits: [[.4, 'cast', 'grip'], [.9, 'block'], [1.4, 'hit', 'jab'], [1.9, 'hit', 'jab'], [2.4, 'hit', 'jab'], [3.1, 'cast', 'blade'], [3.5, 'fall']], draw(S, p) {
      const col = p.color || '#ff5a4b', H = S.HB, stage1 = S.e(.1, .8) * (1 - S.e(4.2, 4.7)), cut = S.s >= 3.1, drop = S.o(.3, .8), bob = Math.sin(S.s * 9) * 8, hx = G + Math.sin(S.s * 4.5) * 14, hy = -238 + 90 * (1 - drop) * -1 + bob * .5, c = S.c;
      S.fill('#1a0a14', .8 * stage1); for (const d of [-1, 1]) for (let j = 0; j < 4; j++) S.shape([[d * (330 - j * 26), -340], [d * (300 - j * 26), -340], [d * (322 - j * 32 + 8 * Math.sin(S.s + j)), 90], [d * (350 - j * 26), 90]], j % 2 ? '#a01c2c' : '#c0283a', stage1, '#5a0a16', 2); S.glow(G, -40, 150, '#fff3c8', .4 * stage1);
      S.att({ pose: S.pose([[0, 'guard'], [.4, 'lift'], ...[.9, 1.4, 1.9, 2.4].flatMap((t, i) => [[t, i % 2 ? 'lift' : 'raise']]), [2.9, 'raise'], [3.1, 'cutDown', 'snap'], [3.8, 'stand']]) });
      const beat = Math.floor(clamp((S.s - .9) / .5, 0, 4)), dance = ['armsUp', 'cross', 'highkick', 'hook', 'star'][beat]; // made to hit themselves, then to dance
      if (!cut) S.def({ x: hx, up: 8 + Math.max(0, bob), rot: Math.sin(S.s * 4.5) * .12, pose: S.s < .8 ? 'dazed' : dance }); else S.fall(hx, S.q(3.1, 3.5));
      if (drop > 0 && S.s < 4.4) { const a = stage1, y = hy; S.line([[hx - 46, y], [hx + 46, y - 6]], 9, '#8a5a30', a); S.line([[hx - 10, y - 16], [hx + 12, y + 12]], 9, '#8a5a30', a); for (const [x0, x1, y1] of [[-44, -26, .5], [44, 26, .5], [-8, 0, 1], [10, 12, .12]]) { const len = cut ? .35 + .1 * Math.sin(S.s * 11 + x0) : 1; S.line([[hx + x0, y], [hx + lerp(x0, x1, len), lerp(y, -H * y1 - 8, len)]], 1.8, '#f4f1e4', a); } S.box(hx - 26, y - 62, 52, 44, 16, '#ffd9b0', a); for (let j = 0; j < 4; j++) S.box(hx - 25 + j * 13, y - 26, 12, 24, 6, '#ffd9b0', a); S.box(hx - 20, y - 200, 40, 142, 6, col, a); }
      S.slash(hx, -190, 60, -2.6, .4, S.q(3.02, 3.32), '#ffffff', 12); S.word('SNIP!', hx - 50, -150, 3.12, col, 28, .7); S.say('A', p.say, .85, .9); S.land(G + 10, 3.5);
    } },
    /* The city folds up round them like a box, and they are in every side of it. */
    kaleidoscope: { dur: 4.5, ko: 2.9, hits: [[.4, 'cast', 'reality'], [1, 'hit', 'ice'], [1.6, 'cast', 'reality'], [2.2, 'cast', 'reality'], [2.9, 'hit', 'ice', 'star']], draw(S, p) {
      const col = p.color || '#ffb347', on = S.e(.7, 1.3) * (1 - S.q(2.9, 3.05)), c = S.c, cx = G * .4, cy = -92, turn = S.s * .7 + 2.4 * S.q(1.3, 2.9) ** 2, pose = S.pose([[0, 'dazed'], [.9, 'sway'], [1.4, 'armsUp'], [1.9, 'star'], [2.3, 'clutch'], [2.9, 'star']]);
      if (on <= 0) { S.att({ pose: S.pose([[0, 'guard'], [.4, 'circle'], [.7, 'circle', 'soft', { af: [40, 60] }], [3, 'clutch'], [3.8, 'stand']]) }); if (S.s < 2.9) S.def({ pose }); else S.fall(G, S.q(3, 3.5)); }
      else { S.fill('#0a0818', on); const n = 8; for (let i = 0; i < n; i++) { c.save(); c.translate(cx, cy); c.rotate(i / n * TAU + (i % 2 ? -1 : 1) * 0 + turn); if (i % 2) c.scale(1, -1); c.beginPath(); c.moveTo(0, 0); c.lineTo(420, -174); c.lineTo(420, 174); c.closePath(); c.clip();
          // One wedge: a strip of street, a few towers, and the one who is lost in it.
          S.box(20, -190, 420, 380, 0, i % 2 ? '#1c2a4a' : '#24385c', on, null); for (let j = 0; j < 5; j++) { const h = 40 + 60 * S.hash(j + 3), x = 110 + j * 46; S.box(x, -h / 2 - 20, 34, h + 60, 1, ['#8d95a3', '#6a7a94', '#b8a48a'][j % 3], on); for (let q = 0; q < 6; q++) S.box(x + 6 + (q % 2) * 13, -h / 2 - 10 + Math.floor(q / 2) * 17, 8, 9, 0, '#ffe9a8', on * .9, null); } c.translate(66 + 14 * Math.sin(S.s * 2), 0); c.rotate(1.57 + S.s); c.scale(.5, .5); c.translate(-G, 50); S.def({ pose, noShadow: 1, alpha: on }); c.restore(); }
        for (let i = 0; i < n; i++) { const a = (i + .5) / n * TAU + turn; S.line([[cx, cy], [cx + Math.cos(a) * 420, cy + Math.sin(a) * 420]], 3, col, on); } S.ring(cx, cy, 26 + 6 * Math.sin(S.s * 6), 4, col, on); }
      if (on > 0) S.att({ pose: 'clutch', alpha: on }); S.flash(2.9, .22, '#ffffff', .9); S.shards(cx, cy, 230, S.q(2.9, 3.7), ['#c9e6ff', '#8fb8e0', '#ffffff'], 26, 16); if (p.say) S.say('A', p.say, .1, .9); S.land(G + 10, 3.5);
    } },
    /* It is a board, they are a pawn, and it was never their move. */
    chess: { dur: 4.6, ko: 3, hits: [[.4, 'cast', 'reality'], [1.1, 'hit', 'jab'], [1.9, 'block'], [3, 'hit', 'smash'], [3.4, 'block']], draw(S, p) {
      const col = p.color || '#5dff7a', b = S.e(.2, .9) * (1 - S.e(4.1, 4.5)), pawn = S.s >= 1.1 && S.s < 4.2, c = S.c, mv = S.e(2.3, 2.9), qx = lerp(-G + 60, G - 34, mv), tip = S.q(3, 3.4) ** 2;
      S.fill('#0a0c14', .8 * b); for (let r = 0; r < 5; r++) for (let i = -5; i < 5; i++) { const y = v => 4 - 26 + v * (13 + v * 3.2), w = v => 46 + v * 11; S.shape([[i * w(r), y(r)], [(i + 1) * w(r), y(r)], [(i + 1) * w(r + 1), y(r + 1)], [i * w(r + 1), y(r + 1)]], (r + i) & 1 ? '#23232c' : '#e8dcc0', b, null); }
      const piece = (x, h, fill, crown, rot = 0) => { c.save(); c.translate(x, 0); c.rotate(rot); S.oval(0, -4, h * .34, 8, fill, b, '#0c0c12'); S.shape([[-h * .26, -8], [-h * .12, -h * .55], [h * .12, -h * .55], [h * .26, -8]], fill, b); S.oval(0, -h * .56, h * .2, 5, fill, b, '#0c0c12'); if (crown) { S.shape([[-h * .2, -h * .92], [-h * .13, -h * .58], [h * .13, -h * .58], [h * .2, -h * .92], [h * .08, -h * .78], [0, -h * .98], [-h * .08, -h * .78]], fill, b); S.dot(0, -h, 5, col, b); } else S.oval(0, -h * .74, h * .19, h * .19, fill, b, '#0c0c12'); c.restore(); };
      S.att({ up: 0, x: -G - 10, pose: S.pose([[0, 'guard'], [.4, 'raise'], [1.1, 'point', 'snap'], [1.8, 'temple'], [2.3, 'raise'], [2.9, 'point', 'snap'], [3.8, 'stand']]) });
      if (pawn) { piece(G + 6 * tip, 78, '#f4f1e4', 0, tip * 1.5); c.save(); c.translate(G + 6 * tip, 0); c.rotate(tip * 1.5); c.translate(-G, 0); c.beginPath(); c.arc(G, -58, 14, 0, 7); c.clip(); c.translate(G * .5, -10); c.scale(.5, .5); c.translate(0, -30); S.def({ x: G, noShadow: 1, pose: 'stand', sy: 1 }); c.restore(); } else if (S.s < 1.1) S.def({ pose: S.pose([[0, 'dazed'], [.9, 'sway']]) }); else S.fall(G, 1);
      if (S.s > 1.5) piece(qx, 126 * S.o(1.5, 1.9), '#2a2a38', 1, -.12 * pulse(S.q(2.85, 3.1))); S.smoke(G, -40, 80, S.q(1.08, 1.6), '#ffffff', 12); S.burst(G - 16, -46, 80, S.q(3, 3.3), '#ffffff', 14); S.word('CHECKMATE!', G - 40, -150, 3.02, col, 26, .95); if (p.say) S.say('A', p.say, 1.3, 1.2);
    } },
    /* Turned to soap bubbles, which do what bubbles do. */
    bubbles: { dur: 4.4, ko: 2.9, hits: [[.4, 'cast', 'spell'], [.9, 'cast', 'water'], ...[2.3, 2.45, 2.6, 2.72, 2.82].map(t => [t, 'block']), [2.9, 'hit', 'spell', 'star']], draw(S, p) {
      const col = p.color || '#8fe6ff', H = S.HB, turn = S.q(.8, 1.6), rise = S.e(1.4, 2.9), c = S.c, fade = 1 - S.e(3.8, 4.3); S.fill('#10204a', .55 * S.e(.1, .7) * fade);
      S.att({ pose: S.pose([[0, 'guard'], [.4, 'raise'], [.7, 'palm', 'snap'], [1.6, 'lift'], [2.75, 'point', 'snap'], [3.5, 'stand']]) }); const pose = S.pose([[0, 'dazed'], [.9, 'sway'], [1.3, 'armsUp'], [1.6, 'star']]);
      if (turn < 1) S.def({ pose, alpha: 1 - turn, tint: turn > .3 ? 'ice' : null });
      for (let j = 0; j < 34; j++) { const big = j < 3, r = big ? [27, 21, 17][j] : 5 + 10 * S.hash(j), x = G + (big ? [0, -20, 22][j] : (S.hash(j + 5) - .5) * 60) * (1 + rise * 1.6) + Math.sin(S.s * 2 + j) * 7 * rise, y = (big ? [-H * .72, -H * .36, -H * .2][j] : -H * (1.02 * S.hash(j + 9) + .05)) - rise * (70 + 100 * S.hash(j + 3)), pop = 2.3 + (big ? .6 : S.hash(j + 14) * .55), a = turn * (S.s < pop ? 1 : 0); if (a > 0) { S.oval(x, y, r, r, col, .28 * a, '#ffffff', 1.8); S.oval(x, y, r * .82, r * .82, null, .5 * a, ['#ff9ae0', '#ffe98a', '#9affc0'][j % 3], 1.6); S.oval(x - r * .35, y - r * .42, r * .22, r * .13, '#ffffff', .95 * a, null, 1, -.6); if (j === 0) { c.save(); c.beginPath(); c.arc(x, y, r - 2, 0, 7); c.clip(); c.translate(x, y); c.rotate(Math.sin(S.s * 2) * .3); c.scale(.62, .62); c.translate(-G, H * .72); S.def({ pose: 'stand', alpha: .85 * a, noShadow: 1 }); c.restore(); } } S.burst(x, y, r * 2.1, S.q(pop, pop + .22), col, 9); }
      S.word('POP!', G - 10, -H - 92, 2.92, '#ff8fe0', 34, .8); if (p.say) S.say('A', p.say, .3, 1.2); if (S.s > 3.5) { const q = S.q(3.5, 3.85); S.def({ up: 200 * (1 - q * q) + 9 * q, rot: 1.45, pose: 'fallen' }); } S.land(G, 3.85);
    } },
    /* Walks right up to them, starts to hiss, swells, and goes off. */
    fuse: { dur: 4, ko: 2.2, hits: [[.9, 'cast', 'fire'], [1.4, 'cast', 'fire'], [1.8, 'cast', 'fire'], [2.2, 'hit', 'smash', 'explosion']], draw(S, p) {
      const col = p.color || S.col, near = S.e(.15, .85), swell = S.q(.95, 2.2), rate = 6 + 22 * swell, back = S.q(2.95, 3.3), x = lerp(-G, G - 58, near);
      if (S.s < 2.2) { const z = 1 + .55 * swell * swell + .05 * Math.sin(S.s * rate * 3); S.att({ x: x + 2.5 * swell * Math.sin(S.s * 61), up: near < 1 ? 7 * Math.abs(Math.sin(S.s * 11)) : 0, sx: z, sy: z, tint: swell > 0 && Math.sin(S.s * rate) > .1 ? 'white' : null, pose: S.pose([[0, 'guard'], [.2, 'ready'], [.85, 'stand'], [1.6, 'armsUp']]) }); S.glow(x, -50, 95 * swell, col, .7); }
      else if (back > 0) S.att({ up: 200 * (1 - back * back), pose: back < 1 ? 'star' : 'stand' });
      if (S.s < 2.2) S.def({ x: G + 14 * S.e(1.3, 2), pose: S.pose([[0, 'dazed'], [1, 'dazed'], [1.3, 'reel'], [1.8, 'block']]) }); else S.away(2.2, 3.6, { tint: 'burnt' });
      S.flash(2.2, .3, '#ffffff', .95); S.boom((x + G) / 2, -46, 150, 2.2, .85, col); S.smoke(G - 20, -40, 130, S.q(2.35, 3.5), '#5a5a62', 18); S.word(p.word || 'KABOOM!', 0, -S.HB - 62, 2.23, col, 34, .9);
      if (p.say) S.say('A', p.say, .95, 1.1, 14); S.land(-G, 3.3, 45);
    } },
    /* Hundreds of small helpers. They lift, and they are not gentle about where they put things down. */
    swarm: { dur: 4.2, ko: 2.3, hits: [[.3, 'cast', 'wind'], [.9, 'hit', 'jab'], [1.3, 'hit', 'jab'], [1.7, 'hit', 'jab'], [2.3, 'hit', 'jab', 'star'], [3.9, 'fall']], draw(S, p) {
      const kind = p.kind || 'ant', col = p.color || S.col, H = S.HB, air = 'crow bee drone ghost'.includes(kind), lift = S.e(1.9, 3) * 60, off = S.q(2.5, 3.3) ** 2 * 460, x0 = G + off, back = S.q(3.5, 3.9);
      S.att({ pose: S.pose([[0, 'guard'], [.3, 'raise'], [.65, 'point', 'snap'], [2.2, 'point'], [2.4, 'fist'], [3.6, 'stand']]) });
      if (S.s < 3.35) S.def({ x: x0, up: 12 * S.e(.9, 1.4) + lift + 3 * Math.sin(S.s * 24) * S.e(.8, 1), rot: 1.4 * S.e(1.5, 2.2), mid: 1, pose: S.pose([[0, 'dazed'], [.7, 'sway'], [1, 'armsUp'], [1.6, 'star']]) }); else if (S.s >= 3.5) S.def({ x: G + 10, up: 220 * (1 - back * back) + 9 * back, rot: 1.45 + (1 - back) * 4, pose: 'fallen' });
      for (let j = 0; j < 46; j++) {
        const t0 = .45 + S.hash(j) * .8, k = S.e(t0, t0 + .55), a = S.hash(j + 50) * TAU + S.s * (1 + S.hash(j + 7) * 2), r = 20 + 34 * S.hash(j + 60), tx = x0 + Math.cos(a) * r, ty = Math.min(-3, -lift - H * .42 * (air ? 1 : S.e(1, 1.8)) + Math.sin(a) * r * (air ? .95 : .8)), x = lerp(-G - 230, tx, k), y = lerp(air ? -120 - 110 * S.hash(j + 3) : -3, ty, air ? k : k * k * k), f = Math.sin(S.s * 32 + j * 2), z = .8 + .5 * S.hash(j + 80);
        if (k <= 0 || S.s > 3.4) continue; const d = k > .98 ? (Math.cos(a) > 0 ? 1 : -1) : 1;
        if (kind === 'crow') S.shape([[x + 10 * d * z, y], [x, y - 3], [x - 4, y - (9 + 7 * f) * z], [x - 7 * d, y - 2], [x - 13 * d * z, y + 2], [x, y + 4]], col, 1, '#0c0c12', 1);
        else if (kind === 'bee') { S.oval(x, y - 5, 4, 5 + 2 * f, '#ffffff', .6); S.oval(x, y, 6 * z, 4 * z, '#ffd23f', 1, '#0c0c12', 1.2); S.line([[x, y - 3], [x, y + 3]], 1.8, '#0c0c12'); }
        else if (kind === 'drone') { S.box(x - 7 * z, y - 4 * z, 14 * z, 8 * z, 3, '#8d95a3'); S.dot(x + 4 * d, y, 2.4, col); S.line([[x - 9 * z, y - 7], [x + 9 * z, y - 7]], 1.6, '#d8dee8', .5 + .5 * f); }
        else if (kind === 'ghost') { S.oval(x, y, 9 * z, 11 * z, col, .55); S.dot(x - 3 * z, y - 2, 1.8, '#0c0c12'); S.dot(x + 3 * z, y - 2, 1.8, '#0c0c12'); S.line([[x - 5 * d, y + 8], [x - 18 * d, y + 14 + 4 * f]], 5 * z, col, .35); }
        else if (kind === 'squirrel') { S.oval(x - 9 * d * z, y - 8 * z, 5 * z, 9 * z, '#b8703a', 1, '#0c0c12', 1.2, .4 * d); S.oval(x, y - 4 * z, 8 * z, 5 * z, '#a05a2c', 1, '#0c0c12', 1.2); S.dot(x + 8 * d * z, y - 8 * z, 4.4 * z, '#a05a2c'); }
        else if (kind === 'kin') { if (j < 13) S.att({ x: k > .98 ? x0 + Math.cos(a) * 30 : x, up: Math.max(0, -y - 14), face: k > .98 ? -d : 1, sx: .42, sy: .42, noShadow: 1, pose: f > 0 ? 'jab' : 'cross' }); }
        else { S.oval(x - 5 * d * z, y, 4.4 * z, 3.4 * z, col, 1, '#0c0c12', 1); S.dot(x, y, 2.4 * z, col); S.dot(x + 4 * d * z, y - 1, 3 * z, col); S.line([[x - 4, y + 4], [x + f * 2, y], [x + 4, y + 4]], 1, '#0c0c12'); }
      }
      S.word(p.word || 'SWARM!', G + 6, -H - 34, 2.32, col === '#15151c' ? '#8d95a3' : col, 27, .85); if (p.say) S.say('A', p.say, .1, 1.3); S.land(G + 10, 3.9);
    } },
    /* A small arrow, a small opponent, and a normal-sized explosion. */
    shrinkray: { dur: 4, ko: 2.55, hits: [[.55, 'cast', 'arrow'], [.7, 'hit', 'zap'], [2.2, 'cast', 'arrow'], [2.55, 'hit', 'smash', 'explosion']], draw(S, p) {
      const col = p.color || '#ff5a4b', k = S.o(.72, 1.25), z = lerp(1, .2, k) + .06 * Math.sin(S.s * 34) * pulse(k), shot = (t0, t1, y1) => { const q = S.q(t0, t1); if (q > 0 && q < 1) { const x = lerp(-G + 34, G - 6, q); S.line([[x - 34, -52 + (y1 + 52) * q], [x, -52 + (y1 + 52) * q]], 3.4, '#8a5a30'); S.dot(x, -52 + (y1 + 52) * q, 5, col); } };
      S.att({ pose: S.pose([[0, 'guard'], [.25, p.hand ? 'windup' : 'draw'], [.55, p.hand ? 'toss' : 'aim', 'snap'], [1.2, 'temple'], [1.8, p.hand ? 'windup' : 'draw'], [2.2, p.hand ? 'toss' : 'aim', 'snap'], [2.9, 'stand']]) });
      shot(.55, .72, chest(S)); shot(2.3, 2.55, -8); S.ring(G, chest(S) * z, 60 * (1 - k) + 6, 5, col, pulse(k)); S.burst(G, chest(S), 60, S.q(.7, 1), col);
      if (S.s < 2.55) S.def({ sx: z, sy: z, up: S.s > 1.4 ? 5 * Math.abs(Math.sin(S.s * 15)) : 0, x: G + (S.s > 1.4 ? 9 * Math.sin(S.s * 7) : 0), pose: S.pose([[0, 'dazed'], [.7, 'reel'], [1.3, 'stand'], [1.5, 'armsUp']]) }); else { const q = S.q(2.55, 3.05); if (q < 1) S.def({ x: G + 60 * q, up: 230 * q, rot: q * 14, mid: 1, sx: .2, sy: .2, pose: 'star', noShadow: 1, tint: 'burnt' }); else { const b = S.q(3.3, 3.7); if (b > 0) S.def({ x: G + 10, up: 220 * (1 - b * b) + 9 * b, rot: 1.45, pose: 'fallen', tint: 'burnt' }); } }
      S.word('hey!', G + 26, -44, 1.45, '#8fb8e0', 14, .7); S.boom(G, -20, 105, 2.55, .8, col); S.word('BOOM!', G, -S.HB - 26, 2.57, col, 30, .8); if (p.say) S.say('A', p.say, 1.15, .95); S.land(G + 10, 3.7);
    } },
    /* Too small to see. They swat at nothing, and then nothing hits back, very hard. */
    bugsize: { dur: 4, ko: 2.65, hits: [[.4, 'cast', 'wind'], [.9, 'hit', 'zap'], [1.25, 'hit', 'zap'], [1.6, 'hit', 'zap'], [1.95, 'hit', 'zap'], [2.65, 'hit', 'smash', 'star'], [3.7, 'fall']], draw(S, p) {
      const col = p.color || '#ffd23f', k = S.o(.35, .65), grow = S.o(2.5, 2.68), hits = [.9, 1.25, 1.6, 1.95], n = hits.filter(t => S.s >= t).length, H = S.HB;
      const a = S.s * 9, bx = S.s < .9 ? lerp(-G, G, S.e(.6, .9)) : G + Math.cos(a) * 34, by = S.s < .9 ? lerp(-20, -60, S.e(.6, .9)) : -H * .5 + Math.sin(a * 1.4) * 34, home = S.e(3.2, 3.7);
      if (S.s < .65) S.att({ sx: 1 - .94 * k, sy: 1 - .94 * k, pose: 'crouched' }); else if (S.s < 2.5) { for (let j = 1; j < 9; j++) { const b = a - j * .13; if (S.s > 1) S.dot(G + Math.cos(b) * 34, -H * .5 + Math.sin(b * 1.4) * 34, 2.6 - j * .24, col, 1 - j / 9); } S.oval(bx, by - 3, 6, 2 + 2 * Math.abs(Math.sin(S.s * 60)), '#ffffff', .8); S.dot(bx, by, 3.6, '#23232c'); S.glow(bx, by, 16, col, .8); }
      if (S.s < 2.65) S.def({ x: G + (n ? 4 * Math.sin(S.s * 40) : 0), tint: hits.some(t => S.on(t, t + .07)) ? 'white' : null, pose: S.pose([[0, 'dazed'], [.7, 'sway'], [.95, 'reel'], [1.25, 'overhead', 'snap'], [1.6, 'hook', 'snap'], [1.95, 'reel', 'snap'], [2.4, 'armsUp']]) }); else S.away(2.65, 3.8);
      if (S.s >= 2.5) S.att({ x: lerp(G - 34, -G, home), up: 24 * (1 - S.e(2.9, 3.2)), sx: lerp(.06, 1, grow), sy: lerp(.06, 1, grow), pose: S.pose([[2.5, 'crouched'], [2.62, 'uppercut', 'snap'], [3, 'uppercut'], [3.3, 'stand']]) });
      hits.forEach((t, j) => { S.burst(G + (j % 2 ? 16 : -16), -H * (.3 + .15 * j), 42, S.q(t, t + .22), col, 9); S.word('ZAP', G + (j % 2 ? 40 : -40), -H * .4 - 24 * j, t, col, 14, .32); }); S.burst(G, -H * .6, 110, S.q(2.65, 3), '#ffffff', 16); S.word(p.word || 'SURPRISE!', G - 4, -H - 36, 2.67, col, 27, .85); if (p.say) S.say('A', p.say, 3.05, .8);
    } },
    /* One finger. That is all somebody this size needs. */
    flick: { dur: 4, ko: 2.3, hits: [[.5, 'cast', 'wind'], [1.2, 'block'], [2.3, 'hit', 'smash', 'star'], [3.8, 'fall']], draw(S, p) {
      const col = p.color || '#8d6a4a', dark = S.e(.1, .7) * (1 - S.e(3.2, 3.7)), come = S.o(.5, 1.2) * (1 - S.e(2.8, 3.3)), cock = S.e(1.3, 1.9), go = S.o(2.24, 2.32), x = G - 118 - 260 * (1 - come), y = -58, c = S.c;
      S.fill('#05060f', .7 * dark); for (let j = 0; j < 40; j++) S.dot((S.hash(j) - .5) * 660, -330 + 330 * S.hash(j + 60), 1.3, '#ffffff', dark); S.att({ alpha: 1 - .75 * come, pose: S.pose([[0, 'guard'], [.4, 'raise'], [1.2, 'palm'], [2.2, 'palm'], [2.3, 'point', 'snap'], [3.2, 'stand']]) });
      if (S.s < 2.3) S.def({ x: G + 5 * S.e(1.2, 1.5), pose: S.pose([[0, 'dazed'], [.9, 'stand'], [1.3, 'reel'], [1.7, 'armsUp']]) }); else S.away(2.3, 3.9);
      if (come > 0) { c.save(); c.translate(x, y); S.box(-330, -52, 300, 112, 30, col, 1); S.box(-70, -62, 92, 122, 34, col, 1); for (const [yy, w] of [[-34, 40], [4, 34], [36, 28]]) S.box(-6, yy - 6, w, 30, 14, col, 1); S.line([[-250, -50], [-250, 56]], 6, p.trim || '#ffd23f'); S.line([[-230, -50], [-230, 56]], 3, p.trim || '#ffd23f');
        const a = lerp(-.25, -1.15, cock) * (1 - go) + .04 * go, l = lerp(76, 104, go); c.translate(6, -44); c.rotate(a); S.box(-8, -15, l, 30, 15, col, 1); S.box(l - 28, -10, 16, 13, 5, p.trim || '#ffd23f', .8); c.restore(); }
      S.text('!', G, -S.HB - 26, 26, '#ffd23f', S.on(1.25, 2.2) ? 1 : 0); S.burst(G - 6, chest(S), 120, S.q(2.3, 2.7), '#ffffff', 18); S.streaks(G + 150, -90, 150, 50, '#ffffff', S.on(2.32, 2.7) ? 1 : 0, 9); S.word(p.word || 'FLICK!', G - 40, -S.HB - 66, 2.32, p.trim || '#ffd23f', 30, .8); if (p.say) S.say('A', p.say, .15, 1.3);
    } },
    /* Red and blue lights, a pair of handcuffs, and a very long form to fill in. Nobody gets hurt. */
    arrest: { dur: 4.3, ko: 2.5, hits: [[.35, 'cast', 'zap'], [.95, 'block'], [1.35, 'block'], [1.75, 'block'], [2.5, 'hit', 'ice', 'star']], draw(S, p) {
      const H = S.HB, lights = S.e(.2, .6) * (1 - S.e(3.7, 4.2)), n = Math.floor(S.s * 5) % 2, cars = S.o(.3, .95) * (1 - S.q(3.6, 4.1) ** 2), cage = S.q(2.2, 2.5) ** 2 * (S.s < 3.8 ? 1 : 0), up = S.e(3.8, 4.2);
      S.fill(n ? '#30080c' : '#080c30', .6 * lights); S.glow(-330, -60, 260, '#ff3b2a', n ? .6 * lights : 0); S.glow(330, -60, 260, '#3b6aff', n ? 0 : .6 * lights);
      for (const d of [-1, 1]) { const x = d * lerp(430, 236, cars); S.shape([[x - 62, -10], [x - 60, -28], [x - 34, -32], [x - 20, -52], [x + 20, -52], [x + 34, -32], [x + 60, -28], [x + 62, -10]], '#15151c', cars); S.box(x - 16, -48, 32, 14, 2, '#bfe9ff', cars); S.box(x - 14, -60, 14, 8, 2, n ? '#ff3b2a' : '#5a1a1a', cars); S.box(x, -60, 14, 8, 2, n ? '#1a245a' : '#3b6aff', cars); if (cars > 0) { S.dot(x - 36, -8, 10, '#22222a'); S.dot(x + 36, -8, 10, '#22222a'); } }
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'raise'], [.8, 'point', 'snap'], [2.1, 'point'], [2.5, 'fist'], [3.3, 'stand']]) }); const cuffed = S.s > 1.35;
      if (S.s < 3.75) S.def({ pose: S.pose([[0, 'dazed'], [.6, 'sway'], [1, 'armsUp'], [1.35, 'hug', 'snap'], [2.4, 'hug'], [2.8, 'kneel']]) }); else S.fall(G, S.q(3.75, 4.1));
      for (let j = 0; j < 3; j++) S.dot(G + Math.sin(S.s * 9 + j * 2) * 16, -H * (.35 + .12 * j), 3, '#ff3b2a', S.on(.85, 2.3) ? .9 : 0);
      if (cuffed && S.s < 3.75) { const y = -H * (S.s < 2.6 ? .4 : .32); for (const d of [-9, 9]) S.oval(G - 26 + d, y, 7, 8, null, 1, '#d8dee8', 3.4); S.line([[G - 28, y], [G - 24, y]], 3, '#d8dee8'); } S.burst(G - 26, -H * .4, 40, S.q(1.35, 1.6), '#ffffff', 8); S.word('CLICK', G - 44, -H * .4 - 30, 1.36, '#d8dee8', 16, .5);
      if (cage > 0) { const top = lerp(-420, -H - 34, cage), w = 52; S.box(G - w, top, w * 2, 12, 2, '#5a616e'); for (let j = 0; j < 7; j++) S.line([[G - w + 5 + j * (w * 2 - 10) / 6, top + 10], [G - w + 5 + j * (w * 2 - 10) / 6, top + H + 32]], 5, '#8d95a3'); S.box(G - w, top + H + 26, w * 2, 9, 2, '#5a616e'); } S.land(G, 2.5, 76); S.word(p.word || 'BUSTED!', G - 6, -H - 66, 2.52, '#6fa8ff', 28, .95); if (p.say) S.say('A', p.say, .3, 1.5);
    } },
    /* No powers. Whatever was lying around. */
    clonk: { dur: 3.5, ko: 2, hits: [[.45, 'miss'], [1.15, 'cast', 'wind'], [2, 'hit', 'smash', 'star'], [3, 'fall']], draw(S, p) {
      const near = S.e(.2, .6) * (1 - S.e(2.7, 3.2)), x = lerp(-G, G - 52, near), wind = S.e(.7, 1.75), swing = S.o(1.9, 2.02), c = S.c, H = S.HA, ang = lerp(lerp(-.5, -2.5, wind), .35, swing) * (S.s > 2.4 ? lerp(1, -1.2, S.e(2.4, 2.8)) : 1), px = x + 20, py = -H * .52, ring = S.s > 2 ? Math.sin(S.s * 80) * 3 * (1 - S.q(2, 2.7)) : 0, obj = p.kind || 'pan', col = p.color || '#5a616e';
      if (S.s < 2) S.def({ pose: S.pose([[0, 'dazed'], [.6, 'dazed'], [1, 'stand'], [1.7, 'reel']]), face: S.on(.95, 1.6) ? -1 : 1 }); else if (S.s < 2.55) S.def({ x: G + ring * 1.5, sy: lerp(.72, 1, S.o(2, 2.25)), pose: 'dazed' }); else S.fall(G, S.q(2.55, 3));
      S.att({ x, up: 6 * wind * (1 - swing), pose: S.pose([[0, 'guard'], [.25, 'ready'], [.7, 'crouched'], [1.75, 'windup'], [1.9, 'windup'], [2.02, 'overhead', 'snap'], [2.6, 'stand']]) });
      if (S.on(.3, 3.4)) { c.save(); c.translate(px + ring, py); c.rotate(ang);
        if (obj === 'pan') { S.box(0, -4, 34, 8, 3, '#3a3a44'); S.oval(52, 0, 24, 22, '#23232c', 1, '#0c0c12'); S.oval(52, 0, 17, 15, '#3f3f4a'); } else if (obj === 'wrench') { S.box(0, -5, 52, 10, 3, col); S.shape([[48, -15], [70, -15], [62, -5], [62, 5], [70, 15], [48, 15]], col); }
        else if (obj === 'laptop') { S.box(8, -20, 54, 5, 2, '#b8c0c8'); S.box(8, -16, 54, 36, 3, '#d8dee8'); S.dot(35, 2, 5, '#8d95a3'); } else if (obj === 'bag') { S.line([[0, 0], [24, -9], [30, 6], [4, 4]], 3.4, '#4a2a16'); S.box(24, -18, 42, 34, 7, col); S.box(38, -6, 14, 8, 2, '#ffd23f'); }
        else if (obj === 'book') { S.box(10, -22, 44, 44, 3, col); S.box(14, -18, 38, 36, 1, '#f4efe0'); S.box(10, -22, 9, 44, 2, col); } else if (obj === 'cane') { S.line([[0, 0], [64, 0]], 7, '#0c0c12'); S.line([[0, 0], [64, 0]], 4.4, col); S.dot(66, 0, 5, '#ffffff'); }
        else if (obj === 'umbrella') { S.line([[0, 0], [28, 0]], 4, '#8a5a30'); S.shape([[24, -9], [70, 0], [24, 9]], col); } else if (obj === 'fish') { S.oval(36, 0, 30, 12, '#8fb8d0', 1, '#0c0c12'); S.shape([[8, 0], [-8, -12], [-8, 12]], '#6a98b4'); S.dot(56, -3, 3, '#0c0c12'); } else /* 'hammer' */ { S.box(0, -4, 30, 8, 3, '#8a5a30'); S.box(30, -17, 34, 34, 4, col); } c.restore(); }
      S.text('?', G, -S.HB - 22, 24, '#ffffff', S.on(1, 1.6) ? 1 : 0); S.burst(G, -S.HB * .9, 80, S.q(2, 2.35), '#ffd23f', 14); S.word(p.word || 'CLONK!', G, -S.HB - 36, 2.01, '#ffd23f', 30, .9); if (S.on(2.1, 3)) S.dizzy(G + 6, -S.HB - 8); if (p.say) S.say('A', p.say, 2.2, 1.05); S.land(G, 3);
    } },
    /* Shut inside a bubble of force that bounces off everything there is, and gets smaller. */
    forcefield: { dur: 4.2, ko: 2.75, hits: [[.4, 'cast', 'cosmic'], [.75, 'hit', 'ice'], [1.3, 'hit', 'smash'], [1.7, 'hit', 'smash'], [2.1, 'hit', 'smash'], [2.75, 'hit', 'ice', 'star'], [3.5, 'fall']], draw(S, p) {
      const col = p.color || '#8fd0ff', H = S.HB, on = S.o(.55, .8), path = [[.8, G, 0], [1.3, G + 70, -150], [1.7, G - 60, 0], [2.1, G + 60, -170], [2.5, G, -60], [2.75, G, -60]]; let bx = G, by = 0; for (let i = 1; i < path.length; i++) if (S.s >= path[i - 1][0]) { const k = S.q(path[i - 1][0], path[i][0]); bx = lerp(path[i - 1][1], path[i][1], k); by = lerp(path[i - 1][2], path[i][2], k); }
      const r = H * .66 * (1 - .28 * S.e(2.45, 2.75)), spin = (S.s - .8) * 6 * S.e(.8, 1.1);
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'lift'], [.6, 'palm', 'snap'], [1.3, 'raise'], [1.7, 'point'], [2.1, 'raise'], [2.45, 'palm'], [2.75, 'fist', 'snap'], [3.5, 'stand']]) }); S.glow(-G + 32, -54, 30, col, S.on(.35, 2.8) ? .8 : 0);
      if (S.s < 2.75) { S.def({ x: bx, up: -by, rot: spin, mid: 1, sx: r / H / .66, sy: r / H / .66, noShadow: by < -8, pose: S.pose([[0, 'dazed'], [.6, 'dazed'], [.9, 'armsUp'], [1.4, 'star'], [2.4, 'tuck']]) }); const cy = by - H * .5; S.oval(bx, cy, r * on, r * on, col, .22 * on, col, 4); S.oval(bx, cy, r * .9 * on, r * .9 * on, null, .5 * on, '#ffffff', 1.4); S.oval(bx - r * .4, cy - r * .45, r * .2, r * .11, '#ffffff', .8 * on, null, 1, -.6); }
      else { const q = S.q(2.95, 3.5); S.def({ up: (60) * (1 - q * q) + 9 * q, rot: 1.45 * q, pose: q < .5 ? 'limp' : 'fallen' }); }
      for (const [t, x, y] of [[1.3, G + 100, -230], [1.7, G - 60, 0], [2.1, G + 90, -240]]) { S.burst(x, y, 50, S.q(t, t + .25), col, 9); S.word('BOING', x, y - 20 + (y < -100 ? 50 : 0), t, col, 16, .38); } S.shards(G, -60 - H * .4, 130, S.q(2.75, 3.4), [col, '#ffffff'], 18, 10); S.word(p.word || 'POP!', G, -H - 80, 2.77, col, 30, .8); if (p.say) S.say('A', p.say, .2, 1.2); S.land(G, 3.5);
    } },
    /* The weather, all of it, in one place. ice: hail; sand: a sandstorm; otherwise lightning. */
    tempest: { dur: 4.4, ko: 2.7, hits: [[.3, 'cast', 'wind'], [1, 'cast', 'wind'], [1.5, 'hit', 'lightning'], [1.9, 'hit', 'lightning'], [2.3, 'hit', 'lightning'], [2.7, 'hit', 'lightning', 'explosion'], [4, 'fall']], draw(S, p) {
      const col = p.color || (p.sand ? '#d8b070' : '#9fd8ff'), dark = S.e(.1, .8) * (1 - S.e(3.3, 4)), blow = S.e(.6, 1.3) * (1 - S.e(3, 3.5)), H = S.HB, lift = 90 * S.e(1, 1.8), a = S.s * 8;
      S.fill(p.sand ? '#3a2a14' : '#0a1020', .75 * dark); for (let j = 0; j < 9; j++) { const x = -330 + j * 82 + 12 * Math.sin(S.s + j); S.oval(x, -300 + 8 * Math.sin(j), 74, 40, p.sand ? '#5a4426' : '#2c3448', dark); }
      S.att({ up: (p.sand ? 0 : 34) * S.e(.2, .9) * (1 - S.e(3.3, 3.9)), pose: S.pose([[0, 'guard'], [.3, 'armsUp'], [1.3, 'armsUp'], [1.5, 'lift', 'snap'], [2.6, 'lift'], [2.7, 'cutDown', 'snap'], [3.5, 'stand']]) }); S.glow(-G, -S.HA * .8, 60, '#ffffff', p.sand ? 0 : .5 * dark);
      const rings = front => { for (let j = 0; j < 15; j++) { const y = -j * 22, r = (22 + j * 9) * blow, x = G + Math.sin(S.s * 3 + j * .5) * 9, c = S.c; if (r < 2) continue; c.globalAlpha = .75 * blow; c.strokeStyle = j % 3 ? col : '#ffffff'; c.lineWidth = 9 - (j % 3) * 2; c.beginPath(); c.ellipse(x, y - 6, r, r * .26, 0, front ? 0 : Math.PI, front ? Math.PI : TAU); c.stroke(); c.globalAlpha = 1; } };
      rings(0); if (S.s < 2.7) S.def({ x: G + Math.cos(a) * 26 * S.e(1, 1.5), up: lift + 10 * Math.sin(S.s * 5), rot: S.s > 1 ? Math.sin(a) * .7 : 0, mid: 1, face: S.s > 1.2 && Math.cos(a) > 0 ? -1 : 1, noShadow: S.s > 1.2, tint: [1.5, 1.9, 2.3].some(t => S.on(t, t + .09)) ? 'white' : null, pose: S.pose([[0, 'dazed'], [.8, 'block'], [1.2, 'star']]) }); else S.away(2.7, 4.1, { up: lift, tint: p.sand || p.ice ? null : 'burnt' }); rings(1);
      for (let j = 0; j < 40; j++) { const q = (S.s * (1 + S.hash(j)) + S.hash(j + 4)) % 1, b = q * 9 + j, r = (30 + 130 * q) * blow; if (p.sand) S.dot(G + Math.cos(b) * r, -q * 310, 2.6, '#f0d8a0', blow * (1 - q)); else if (!p.ice) S.line([[(S.hash(j + 9) - .5) * 680 - q * 40, -320 + q * 330], [(S.hash(j + 9) - .5) * 680 - q * 40 - 5, -300 + q * 330]], 1.6, '#9fc8ff', .6 * dark); }
      [1.5, 1.9, 2.3, 2.7].forEach((t, j) => { if (S.on(t, t + .2)) { if (p.sand) S.burst(G, -lift - H * .4, 70, S.q(t, t + .2), '#f0d8a0', 10); else if (!p.ice) { S.bolt(G + (j % 2 ? 60 : -50), -330, G, -lift - H * .5, '#bfe4ff', j === 3 ? 7 : 4, j + Math.floor(S.s * 26)); S.fill('#ffffff', .18); } } }); if (p.ice) for (let j = 0; j < 36; j++) { const t = 1.1 + j * .045, q = S.q(t, t + .36); if (q > 0 && q < 1) { const x = G + (S.hash(j + 3) - .5) * 190, y = lerp(-330, j % 3 ? 0 : -lift - H * .5, q * q); S.shape([[x - 9, y - 46], [x + 9, y - 46], [x, y]], '#d8f4ff', 1, '#4aa8d8', 1.6); } S.shards(G + (S.hash(j + 3) - .5) * 190, 0, 40, S.q(t + .3, t + .7), '#d8f4ff', 5, 6); }
      S.boom(G, -lift - H * .4, 80, 2.7, .6, col); if (p.say) S.say('A', p.say, .3, 1.3, 30);
    } },
    /* Cracked round the waist, spun like a top, and let go. */
    lash: { dur: 3.9, ko: 2.5, hits: [[.55, 'cast', 'whip'], [.7, 'hit', 'jab'], [1.2, 'cast', 'whip'], [2.5, 'hit', 'whip', 'star'], [3.6, 'fall']], draw(S, p) {
      const col = p.color || S.col, out1 = S.o(.5, .7), wrap = S.on(.7, 2.35), spin = S.s < 1.2 ? 0 : (S.s - 1.2) * 19, y = chest(S), hx = -G + 36, hy = -56, whip = (x1, y1, wob, w) => { const pts = []; for (let j = 0; j <= 16; j++) { const k = j / 16; pts.push([lerp(hx, x1, k), lerp(hy, y1, k) + Math.sin(k * 9 - S.s * 22) * wob * pulse(k)]); } if (p.color) S.line(pts, w * 2.6, col, .35); S.line(pts, w + 2, '#0c0c12'); S.line(pts, w, col); };
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'windup'], [.55, 'point', 'snap'], [.9, 'point'], [1.2, 'drawPalm', 'snap'], [2.2, 'drawPalm'], [2.35, 'windup'], [2.5, 'cutDown', 'snap'], [3.2, 'stand']]) });
      if (S.s < 2.5) S.def({ x: G - 26 * S.e(1.1, 1.3) + 26 * S.e(1.4, 2.2), face: S.s > 1.2 && Math.cos(spin) < 0 ? -1 : 1, sx: S.s > 1.2 ? .35 + .65 * Math.abs(Math.cos(spin)) : 1, pose: S.pose([[0, 'dazed'], [.7, 'clutch'], [1.2, 'reel'], [1.4, 'stand']]) }); else S.away(2.5, 3.7);
      if (S.on(.5, 1.25)) whip(lerp(hx, G, out1), lerp(hy, y, out1), 16 * (1 - S.q(.7, 1)), 5); if (S.on(.7, 1.6)) for (let j = 0; j < 3; j++) S.oval(G - 26 * S.e(1.1, 1.3), y - 8 + j * 8, 21, 5, null, 1 - S.q(1.3, 1.6), col, 4.4);
      if (S.on(1.25, 2.4)) { for (let j = 0; j < 4; j++) S.oval(G, -8 - j * S.HB * .25, 32 + 4 * j, 7, null, .5, '#ffffff', 2.4); S.dizzy(G, -S.HB - 12); } if (S.on(2.4, 2.75)) { whip(G + 30, y, 20, 6); } S.burst(G, y, 105, S.q(2.5, 2.85), col, 16); S.word(p.word || 'CRACK!', G - 14, -S.HB - 36, 2.52, col, 30, .8); if (p.say) S.say('A', p.say, .85, 1.3);
    } },
    /* Both fists into the ground, and the ground passes it on. */
    quake: { dur: 4.1, ko: 2.3, hits: [[.35, 'cast', 'wind'], [1.2, 'hit', 'quake', 'rocks'], [1.6, 'hit', 'quake', 'rocks'], [1.95, 'hit', 'quake', 'rocks'], [2.3, 'hit', 'quake', 'rocks'], [3.8, 'fall']], draw(S, p) {
      const col = p.color || '#8a7a62', up = 120 * Math.sin(Math.PI * S.q(.4, 1.2)) , shake = S.on(1.2, 2.9) ? Math.sin(S.s * 70) * 4 : 0, c = S.c; c.save(); c.translate(shake * .4, shake);
      S.att({ up, pose: S.pose([[0, 'guard'], [.35, 'crouched'], [.55, 'armsUp'], [1.1, 'overhead'], [1.2, 'crouched', 'snap'], [2.6, 'crouched'], [3, 'roar'], [3.7, 'stand']]) });
      if (S.s < 2.3) S.def({ up: Math.abs(Math.sin((S.s - 1.2) * 14)) * 9 * S.e(1.3, 2), pose: S.pose([[0, 'dazed'], [1.1, 'dazed'], [1.4, 'sway'], [2, 'armsUp']]) }); else S.away(2.3, 3.9);
      for (let j = 0; j < 9; j++) { const t = 1.2 + j * .138, x = lerp(-G + 30, G, Math.min(1, j / 8)), g = S.o(t, t + .16) * (1 - S.e(3.1, 3.6)), h = (24 + j * 12) * g; if (g <= 0) continue; for (const d of [-1, 0, 1]) S.shape([[x - 13 + d * 14, 4], [x + d * 17, -h * (d ? .6 : 1)], [x + 13 + d * 14, 4]], d ? col : p.glow || '#a5937a'); if (p.glow) S.glow(x, 0, 36, p.glow, .7 * g); S.smoke(x, -4, 34, S.q(t, t + .5)); }
      c.restore(); for (let j = 0; j < 2; j++) S.oval(-G, 0, 330 * S.o(1.2 + j * .2, 1.9 + j * .2), 70 * S.o(1.2 + j * .2, 1.9 + j * .2), null, 1 - S.q(1.3 + j * .2, 1.9 + j * .2), p.glow || '#ffffff', 5); S.shards(G, -20, 150, S.q(2.3, 3), [col, '#5a4a3c'], 18, 13); S.burst(G, -50, 120, S.q(2.3, 2.65), p.glow || '#ffffff', 16); S.word(p.word || 'RUMBLE!', G - 20, -S.HB - 50, 2.32, p.glow || '#ffb347', 30, .85); if (p.say) S.say('A', p.say, .1, .9);
    } },
    /* The dark opens under their feet, and there are hands in it. */
    drag: { dur: 4.4, ko: 2.9, hits: [[.4, 'cast', 'shadow'], [1, 'hit', 'grip'], [1.6, 'cast', 'shadow'], [2.9, 'hit', 'shadow', 'dark'], [4.05, 'fall']], draw(S, p) {
      const col = p.color || '#15101f', open = S.o(.5, 1) * (1 - S.q(2.95, 3.25)), sink = S.e(1.3, 2.9), H = S.HB, c = S.c, eyes = p.eyes || '#ff3b5a', back = S.q(3.7, 4.05);
      S.fill('#05030a', .7 * S.e(.2, 1) * (1 - S.e(3.3, 3.9))); S.att({ pose: S.pose([[0, 'guard'], [.4, 'point'], [1, 'clutch', 'snap'], [2.7, 'clutch'], [2.9, 'fist', 'snap'], [3.7, 'stand']]) });
      S.oval(G, 2, 84 * open, 21 * open, '#000000', 1, p.color || '#3c2a5a', 4); for (let j = 0; j < 6; j++) if (open > .5) { S.dot(G - 55 + j * 22, 4 + 4 * Math.sin(j * 3), 1.8, eyes, Math.sin(S.s * 5 + j * 2) > -.3 ? open : 0); }
      const arm = (x, tx, ty, j) => { const g = S.o(.8 + j * .09, 1.15 + j * .09) * open; if (g <= 0) return; const pts = []; for (let i = 0; i <= 9; i++) { const k = i / 9 * g; pts.push([lerp(x, tx, k) + Math.sin(k * 7 + S.s * 5 + j) * 9 * pulse(k), lerp(4, ty, k)]); } S.line(pts, 11, '#0c0c12'); S.line(pts, 7.4, col); const e = pts[9]; for (let f = -1; f < 2; f++) S.line([e, [e[0] + f * 7, e[1] - 7]], 3.4, col); };
      arm(G - 60, G - 12, -H * .55 * (1 - sink), 0); arm(G + 58, G + 12, -H * .75 * (1 - sink), 1);
      if (S.s < 2.95) { c.save(); c.beginPath(); c.rect(G - 150, -500, 300, 504); c.clip(); S.def({ up: -H * 1.25 * sink, x: G + 3 * Math.sin(S.s * 22) * S.on(1, 2.8), noShadow: S.s > .7, pose: S.pose([[0, 'dazed'], [.9, 'reel'], [1.3, 'star'], [2, 'armsUp']]) }); c.restore(); } else if (back > 0) S.def({ up: 200 * (1 - back * back) + 9 * back, x: G + 8, rot: 1.45, pose: 'fallen', tint: 'purple' });
      arm(G - 28, G - 20, -H * .35 * (1 - sink), 2); arm(G + 30, G + 17, -H * .4 * (1 - sink), 3); arm(G, G + 4, -H * .9 * (1 - sink), 4); S.text('no no no', G + 46, -H * .6, 12, '#ffffff', S.on(1.7, 2.6) ? .9 : 0); S.ring(G, 0, 120 * S.o(2.9, 3.3), 6, eyes, 1 - S.q(2.9, 3.3), .28); S.word('GULP', G, -44, 2.92, p.color || '#5a3c8a', 27, .75); if (p.say) S.say('A', p.say, .2, 1.4); S.land(G + 8, 4.05);
    } },
    /* Straight through the floor. And then not quite all the way through. */
    phase: { dur: 4, ko: 2.4, hits: [[.5, 'cast', 'wind'], [1.1, 'cast', 'grip'], [1.6, 'cast', 'wind'], [2.4, 'hit', 'jab', 'star']], draw(S, p) {
      const col = p.color || '#8fd0ff', H = S.HB, c = S.c, near = S.e(.25, .95), x = lerp(-G, G - 8, near), sink = S.e(1.15, 1.75), gone = S.e(1.2, 1.8), out2 = S.e(2, 2.3), pop = S.q(3.4, 3.75), ghost = S.on(.3, 2.2);
      const clip = fn => { c.save(); c.beginPath(); c.rect(-500, -600, 1000, 602); c.clip(); fn(); c.restore(); };
      clip(() => { const y = S.s < 3.4 ? -H * .62 * sink : lerp(-H * .62, 9, Math.sin(pop * Math.PI / 2)); S.def({ up: y + (S.s > 3.4 ? 40 * pulse(pop) : 0), rot: S.s > 3.4 ? 1.45 * pop : 0, alpha: S.on(.95, 1.8) ? .6 : 1, tint: S.on(.95, 1.75) ? 'ice' : null, noShadow: sink > .1 && S.s < 3.6, pose: S.pose([[0, 'dazed'], [.9, 'reel'], [1.2, 'armsUp'], [2, 'armsUp'], [2.5, 'limp'], [3.4, 'limp'], [3.6, 'fallen']]) });
        if (S.s < 2) S.att({ x, up: -S.HA * 1.2 * gone, alpha: ghost ? .6 : 1, tint: ghost ? 'ice' : null, noShadow: gone > .1, pose: S.pose([[0, 'guard'], [.3, 'ready'], [.95, 'hug'], [1.8, 'hug']]) }); else S.att({ x: -G, up: -S.HA * 1.2 * (1 - out2), noShadow: out2 < .9, pose: S.pose([[2, 'armsUp'], [2.4, 'fist'], [3.4, 'stand']]) }); });
      for (const [gx, t] of [[G, 1.2], [-G, 2]]) for (let j = 0; j < 3; j++) S.oval(gx, 1, (30 + j * 22) * S.o(t, t + .5), (8 + j * 5) * S.o(t, t + .5), null, 1 - S.q(t + .1, t + .7), col, 3);
      if (S.on(2.35, 3.45)) { for (let j = 0; j < 7; j++) { const an = Math.PI + j / 6 * Math.PI; S.shape([[G + Math.cos(an) * 26, 3], [G + Math.cos(an) * 38, -3 + Math.sin(an) * 5], [G + Math.cos(an + .3) * 34, 6]], '#6a6258', 1, '#0c0c12', 1.4); } S.dizzy(G, -H * .4 - 24); } S.burst(G, -14, 64, S.q(2.4, 2.7), '#ffffff', 11); S.word(p.word || 'STUCK!', G, -H * .4 - 56, 2.42, col, 27, .9); if (p.say) S.say('A', p.say, 2.45, 1);
    } },
    /* Lights out. What happens next is only ever heard. */
    blackout: { dur: 4, ko: 2.8, hits: [[.5, 'cast', 'zap'], ...[1.05, 1.4, 1.75, 2.05, 2.3].map((t, i) => [t, 'hit', i % 2 ? 'smash' : 'jab']), [2.8, 'hit', 'smash', 'star']], draw(S, p) {
      const col = p.color || '#ffffff', dark = S.s < .5 ? 0 : S.s < .62 ? .5 : S.s < .7 ? .2 : 1 - S.e(3, 3.15), hits = [1.05, 1.4, 1.75, 2.05, 2.3], names = (p.word || 'THWACK,OOF,CRUNCH,OW,BONK').split(','), here = S.s > 1 && S.s < 2.95, H = S.HA;
      if (dark < .9) { S.att({ pose: S.pose([[0, 'guard'], [.45, 'crouched'], [2.9, 'stand']]) }); if (S.s < 2.8) S.def({ pose: 'dazed' }); else S.fall(G, 1); } S.fill('#000000', .97 * dark);
      if (dark > .9) { const x = S.s < 1 ? lerp(-G, G - 60, S.e(.8, 1)) : G + (hits.filter(t => S.s > t - .15).length % 2 ? 46 : -46), blink = S.on(.86, .92) ? .1 : 1; for (const d of [-7, 7]) S.oval(x + d, -H * .72, 4.6, 5 * blink, col); if (S.s < 1.05) for (const d of [-7, 7]) S.oval(G + d, -S.HB * .72, 6, 6, '#ffffff'); hits.forEach((t, j) => { const q = S.q(t, t + .13); if (q > 0 && q < 1) { S.glow(G, chest(S), 120, '#ffffff', .8 * (1 - q)); S.def({ tint: 'dark', noShadow: 1, pose: ['reel', 'limp', 'clutch', 'duck', 'kick'][j] }); S.att({ x: G + (j % 2 ? 44 : -44), face: j % 2 ? -1 : 1, tint: 'dark', noShadow: 1, pose: ['cross', 'highkick', 'hook', 'knee', 'uppercut'][j] }); } S.word(names[j] || 'POW', G + (S.hash(j) - .5) * 170, -70 - 105 * S.hash(j + 5), t, ['#ffd23f', '#ff9a3c', '#ff5a4b', '#8fd0ff', '#ff8fe0'][j], 21, .42); }); S.word(p.fin || 'THUD', G, -46, 2.8, '#ffffff', 26, .5); }
      S.dizzy(G + 24, -40, S.on(3.1, 3.9) ? 1 : 0); if (p.say) S.say('A', p.say, 3.1, .8);
    } },
    /* Suddenly there are two of them, and only one is winning. */
    copycat: { dur: 4.3, ko: 2.85, hits: [[.45, 'cast', 'spell'], ...[1.35, 1.65, 1.95, 2.25].map(t => [t, 'block']), [2.85, 'hit', 'smash', 'star'], [3.4, 'fall']], draw(S, p) {
      const col = p.color || '#8fa8ff', H = S.HB, swap = S.q(.45, .8), near = S.e(1, 1.3) * (1 - S.e(3.3, 3.7)), x = lerp(-G, G - 58, near), back = S.q(3.35, 3.65), c = S.c, wipe = (k, top, bottom) => { const y = -Math.max(H, S.HA) * 1.3 * (1 - k); for (const [fn, y0, y1] of [[top, -500, y], [bottom, y, 40]]) { c.save(); c.beginPath(); c.rect(x - 160, y0, 320, y1 - y0); c.clip(); fn(); c.restore(); } if (k > 0 && k < 1) { S.line([[x - 44, y], [x + 44, y]], 5, col, .9); S.glow(x, y, 50, col, .7); } };
      const mv = [[0, 'guard'], [1.2, 'guard'], [1.35, 'cross', 'snap'], [1.5, 'guard'], [1.65, 'sidekick', 'snap'], [1.8, 'guard'], [1.95, 'jab', 'snap'], [2.1, 'guard'], [2.25, 'hook', 'snap'], [2.45, 'crouched'], [2.75, 'crouched'], [2.85, 'uppercut', 'snap'], [3.2, 'stand']], me = () => S.att({ x, pose: S.pose([[0, 'guard'], [.4, 'raise'], [3.3, 'stand']]) }), you = () => S.def({ x, face: -1, pose: S.pose(mv) });
      if (S.s < .45 || back >= 1) me(); else if (S.s < .8) wipe(swap, you, me); else if (back <= 0) you(); else wipe(back, me, you);
      if (S.s < 2.85) S.def({ x: G + 3 * [1.35, 1.65, 1.95, 2.25].filter(t => S.s > t).length, pose: S.pose([[0, 'dazed'], [.8, 'reel'], [1.2, 'guard'], ...mv.slice(2, 9), [2.45, 'dazed']]) }); else S.fall(G, S.q(2.9, 3.4), { up: 40 * pulse(S.q(2.85, 3.4)) + 9 * S.q(2.9, 3.4) });
      [1.35, 1.65, 1.95, 2.25].forEach(t => S.burst(G - 28, -H * .5, 36, S.q(t, t + .18), '#ffffff', 8)); S.text('?', G, -H - 22, 26, '#ffffff', S.on(.8, 1.3) ? 1 : 0); S.text('!', G, -H - 22, 26, '#ffd23f', S.on(2.4, 2.8) ? 1 : 0); S.burst(G - 8, -H * .7, 100, S.q(2.85, 3.2), col, 16); S.word(p.word || 'COPYCAT!', G - 6, -H - 40, 2.87, col, 27, .85); if (p.say) S.say('A', p.say, .85, .9);
    } },
    /* It is out of anybody's hands. The coin decides. */
    coinflip: { dur: 4.1, ko: 2.75, hits: [[.4, 'cast', 'zap'], [1.6, 'block'], [2, 'cast', 'gun'], [2.75, 'hit', 'gun', 'star'], [3.4, 'fall']], draw(S, p) {
      const k = S.q(.4, 1.55), x = lerp(-G + 24, 0, k), y = -60 - 116 * Math.sin(Math.PI * k * .5) - 60 * pulse(k), spin = Math.cos(S.s * 26), down = S.s >= 1.55, a = 1 - S.q(3.1, 3.5), z = lerp(1, 3.4, S.e(1, 1.55));
      S.fill('#0c0a14', .6 * S.e(.2, .8) * (1 - S.e(3, 3.6))); S.att({ pose: S.pose([[0, 'guard'], [.3, 'raise'], [.42, 'lift', 'snap'], [1.5, 'temple'], [1.9, 'temple'], [2.1, 'point', 'snap'], [2.9, 'point'], [3.5, 'stand']]) });
      if (S.s < 2.75) S.def({ pose: S.pose([[0, 'dazed'], [.6, 'stand'], [1.5, 'armsUp'], [1.75, 'reel'], [2.2, 'block']]) }); else S.fall(G, S.q(2.8, 3.4));
      S.glow(x, y, 70 * z / 3, '#ffe9a8', S.on(.4, 3) ? .5 : 0); S.oval(x, y, 11 * z * (down ? 1 : Math.max(.12, Math.abs(spin))), 11 * z, '#d8dee8', S.s > .4 ? a : 0, '#0c0c12', 2.4); if (down) { S.dot(x - 11, y - 6, 4.6, '#5a616e', a); S.dot(x + 11, y - 6, 4.6, '#5a616e', a); S.line([[x - 13, y + 13], [x, y + 9], [x + 13, y + 13]], 3.4, '#5a616e', a); S.line([[x - 24, y - 24], [x + 20, y + 26]], 4, '#3a3c46', a); S.line([[x + 22, y - 22], [x - 19, y + 27]], 4, '#3a3c46', a); }
      S.text(p.word || 'BAD HEADS', x, y + 54, 19, '#ff5a4b', S.on(1.6, 3) ? 1 : 0); S.line([[-G + 44, -52], [G, chest(S)]], 4, '#ffe08a', S.on(2.72, 2.84) ? 1 : 0); S.glow(-G + 46, -54, 44, '#ffe08a', S.on(2.7, 2.85) ? 1 : 0); S.burst(G - 8, chest(S), 95, S.q(2.75, 3.1), '#ffd23f', 15); S.word('BANG!', G, -S.HB - 30, 2.77, '#ff5a4b', 28, .7); if (p.say) S.say('A', p.say, 1.65, 1); S.land(G, 3.4);
    } },
    /* One question. The clock is ticking, and it was a trick question. */
    quiz: { dur: 4.8, ko: 3.2, hits: [[.4, 'cast', 'zap'], [1.4, 'block'], [1.8, 'block'], [2.2, 'block'], [2.6, 'block'], [3.2, 'hit', 'smash', 'explosion']], draw(S, p) {
      const col = p.color || '#46d06a', q = S.o(.75, 1.05) * (S.s < 3.2 ? 1 : 0), left = Math.max(0, 3 - Math.floor((S.s - 1.6) / .5)), wrong = S.on(2.75, 3.2);
      S.fill('#04140a', .6 * S.e(.1, .7) * (1 - S.e(3.4, 4))); for (let j = 0; j < 9; j++) S.text('?', -330 + j * 82, -230 + 36 * Math.sin(S.s * 2 + j * 1.7), 24, col, .35 * S.e(.3, .9) * (1 - S.e(3.2, 3.6)));
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'point', 'snap'], [1.2, 'temple'], [2.6, 'temple'], [2.8, 'roar'], [3.6, 'stand']]) }); if (S.s < 3.2) S.def({ pose: S.pose([[0, 'dazed'], [.8, 'stand'], [1.4, 'temple'], [2.4, 'temple'], [2.75, 'armsUp']]) }); else S.away(3.2, 4.6, { tint: 'burnt' });
      if (q > 0) { S.box(-104 * q + 8, -222, 208 * q, 66, 10, '#101c14', 1, col); if (q > .95) { S.text(p.ask || 'RIDDLE ME THIS', 8, -206, 13.5, '#ffffff', 1, null); S.text(p.sub || 'What always falls and never gets hurt?', 8, -186, 9.6, col, 1, null); S.text(wrong ? 'WRONG!' : 'TIME: ' + left, 8, -168, 13, wrong || left < 2 ? '#ff5a4b' : '#ffd23f', 1, null); } }
      if (S.on(1, 3.2)) { const y = -S.HB - 6; S.box(G - 17, y - 22, 34, 30, 5, col); S.text('?', G, y - 6, 22, '#ffffff'); S.line([[G + 12, y - 22], [G + 22, y - 36]], 2.4, '#8a5a30'); S.dot(G + 22, y - 36, 3 + 2 * S.hash(Math.floor(S.s * 30)), '#ffd23f'); } S.text('uh...', G + 46, -S.HB, 13, '#ffffff', S.on(1.5, 2.6) ? .9 : 0);
      S.boom(G, -S.HB * .7, 115, 3.2, .85, col); S.flash(3.2, .2); S.word('KABOOM!', G - 10, -S.HB - 50, 3.23, col, 30, .85); if (p.say) S.say('A', p.say, .15, 1.1);
    } },
    /* Something soft, and there is a great deal of it. */
    engulf: { dur: 4.2, ko: 2.5, hits: [[.4, 'cast', 'water'], [1.2, 'hit', 'water'], [1.8, 'cast', 'grip'], [2.5, 'hit', 'water', 'dark'], [3.2, 'cast', 'throw'], [3.8, 'fall']], draw(S, p) {
      const col = p.color || '#8a6a4a', H = S.HB, melt = S.e(.2, .7), go = S.e(.6, 1.2), swell = S.e(1.1, 1.7), spit = S.q(3.15, 3.8), home = S.e(3.2, 3.8), x = lerp(-G, G, go) * 1 - 2 * G * home, w = (34 + 40 * swell) * (1 - .6 * home) * melt, h = lerp(S.HA * .75, H * 1.12, swell) * (1 - .9 * home) * melt, wob = Math.sin(S.s * 13) * 4, form = S.s > 3.75;
      if (S.s < .7 || form) S.att({ sy: form ? S.o(3.75, 4) : 1 - .8 * melt, sx: form ? 1 : 1 + .4 * melt, pose: S.s < .7 ? 'armsUp' : 'stand' });
      if (S.s < 1.3) S.def({ pose: S.pose([[0, 'dazed'], [.7, 'reel'], [1.1, 'armsUp']]) });
      if (S.on(.35, 3.8)) { const pts = []; for (let j = 0; j <= 16; j++) { const a = Math.PI + j / 16 * Math.PI; pts.push([x + Math.cos(a) * (w + wob * Math.sin(j * 1.3)), 3 + Math.sin(a) * (h + wob * Math.cos(j * 1.7 + S.s * 9))]); } S.shape(pts, col, 1, '#0c0c12', 3); for (const d of [-1, 1]) S.shape([[x + d * w, 4], [x + d * (w + 26), 4], [x + d * w * .8, -18]], col, .9, null); for (let j = 0; j < 5; j++) S.dot(x + (S.hash(j) - .5) * w, -h * S.hash(j + 5) * .8, 4 + 3 * Math.sin(S.s * 7 + j), '#ffffff', .14); for (const d of [-9, 9]) { S.oval(x + d + 6, -h * .82, 5, 6.5, '#ffffff', 1, '#0c0c12', 1.4); S.dot(x + d + 8, -h * .82, 2.4, '#0c0c12'); } S.shape([[x - 14, -h * .66], [x + 24, -h * .66], [x + 5, -h * .57 - 4 * Math.sin(S.s * 11)]], '#2a1a14', swell > .3 ? 1 : 0); }
      // Somebody is still in there, for a bit: an arm here, a foot there.
      if (S.on(1.3, 2.5)) { const n = Math.sin(S.s * 9); for (const [dx, dy, l] of [[w * .8, -H * .55, 20 + 9 * n], [-w * .85, -H * .4, -18 + 9 * n]]) { S.line([[x + dx, dy], [x + dx + l, dy - 9]], 12, '#0c0c12'); S.line([[x + dx, dy], [x + dx + l, dy - 9]], 8, col); S.dot(x + dx + l, dy - 9, 6, '#ffd9b0'); } S.text('mmmf!', x + 60, -H - 16, 13, '#ffffff', .9); }
      if (spit > 0) S.def({ x: G + 14, up: 110 * Math.sin(Math.PI * spit) + 9 * spit, rot: 1.45 + (1 - spit) * 6, mid: spit < .95 ? 1 : 0, pose: 'fallen' }); S.word(p.word || 'SPLORCH!', G, -H - 50, 2.52, col, 27, .8); S.shards(G, -30, 100, S.q(3.15, 3.7), col, 12, 7); if (p.say) S.say('A', p.say, .05, .9); S.land(G + 10, 3.8);
    } },
    /* A bear, a bull, a gorilla, and at the end something with a very long neck. */
    menagerie: { dur: 4.3, ko: 2.9, hits: [[.35, 'cast', 'spell'], [.95, 'hit', 'claw'], [1.35, 'cast', 'spell'], [1.75, 'hit', 'smash'], [2.15, 'cast', 'spell'], [2.9, 'hit', 'stomp', 'rocks'], [4, 'fall']], draw(S, p) {
      const col = p.color || '#5dbf5a', dk = p.dark || '#2f7a34', y0 = 2, run = (a, b) => lerp(-G, G - 62, S.e(a, b)), eye = (x, y) => { S.dot(x, y, 4, '#ffffff'); S.dot(x + 1, y, 2, '#0c0c12'); }, legs = (x, l, w, h, n) => { for (let j = 0; j < n; j++) { const a = Math.sin(S.s * 22 + j * 1.7) * 9; S.box(x - l / 2 + j * l / (n - 1) - w / 2 + a * .5, -h, w, h + y0, 4, dk); } };
      const poof = [.4, 1.3, 2.1, 3.4]; if (S.s < .45 || S.s > 3.45) S.att({ pose: S.s < .45 ? 'crouched' : 'fist' });
      if (S.on(.45, 1.35)) { const x = run(.5, .95) - 20 * S.e(1.05, 1.3); legs(x, 62, 15, 28, 4); S.oval(x, -46, 46, 27, col, 1, '#0c0c12'); S.oval(x + 44, -62, 20, 18, col, 1, '#0c0c12'); S.dot(x + 34, -78, 6, dk); S.oval(x + 58, -57, 9, 7, dk); eye(x + 48, -66); } // bear
      else if (S.on(1.35, 2.15)) { const x = lerp(-G, G - 74, S.e(1.4, 1.75)) - 14 * S.e(1.8, 2.1); legs(x, 70, 13, 30, 4); S.oval(x, -52, 50, 28, col, 1, '#0c0c12'); S.oval(x + 46, -56, 20, 17, col, 1, '#0c0c12'); S.shape([[x + 48, -70], [x + 74, -90], [x + 60, -66]], '#f4f1e4'); S.shape([[x + 36, -70], [x + 48, -94], [x + 48, -68]], '#f4f1e4'); eye(x + 52, -60); } // bull
      else if (S.on(2.15, 3.45)) { const g = S.o(2.15, 2.5), x = -40, st = S.s < 2.9 ? -70 * S.e(2.5, 2.75) * (1 - S.q(2.82, 2.9)) : 0; S.shape([[x - 70, -50 * g], [x - 160, -14], [x - 60, -20]], col); for (const d of [-44, -14, 26]) S.box(x + d - 12, -62 * g, 24, 62 * g + 2, 6, dk); S.oval(x, -86 * g, 74 * g, 44 * g, col, 1, '#0c0c12', 3); S.line([[x + 52, -100 * g], [x + 92, -190 * g], [x + 118, -238 * g]], 34, '#0c0c12'); S.line([[x + 52, -100 * g], [x + 92, -190 * g], [x + 118, -238 * g]], 28, col); S.oval(x + 134, -248 * g, 28, 17, col, 1, '#0c0c12', 3); eye(x + 138, -254 * g); S.box(x + 56, -60 * g + st, 30, 62 * g, 6, dk); if (st) S.box(G - 26, -90 + st * .2, 44, 40, 8, dk, 0); } // something from the Jurassic
      for (const t of poof) S.smoke(t === 2.1 ? -40 : t === 3.4 ? -G : lerp(-G, G - 60, t === 1.3 ? .5 : 0), -44, 80, S.q(t, t + .45), col, 13);
      if (S.s < 2.9) S.def({ x: G + 14 * S.o(.95, 1.1) + 14 * S.o(1.75, 1.9) - 28 * S.e(2, 2.6), rot: .25 * pulse(S.q(.95, 1.25)) + .35 * pulse(S.q(1.75, 2.1)), pose: S.pose([[0, 'dazed'], [.95, 'reel', 'snap'], [1.4, 'guard'], [1.75, 'limp', 'snap'], [2.3, 'stand'], [2.6, 'armsUp']]) }); else S.away(2.9, 4.1);
      S.burst(G - 20, -50, 70, S.q(.95, 1.25), '#ffffff', 11); S.burst(G - 20, -50, 80, S.q(1.75, 2.05), '#ffffff', 12); S.burst(G, -20, 125, S.q(2.9, 3.25), '#ffffff', 17); S.land(G, 2.9, 90); S.word(p.word || 'STAMPEDE!', G - 6, -S.HB - 40, 2.92, col, 28, .85); if (p.say) S.say('A', p.say, 3.5, .7);
    } },
    /* Chains, cuffs, a crate, more chains. He could get out of it. */
    chained: { dur: 4.3, ko: 2.9, hits: [[.4, 'cast', 'whip'], [.7, 'block'], [1, 'block'], [1.3, 'block'], [1.9, 'hit', 'smash'], [2.9, 'hit', 'smash', 'star']], draw(S, p) {
      const col = p.color || '#b8c0c8', H = S.HB, n = [.6, .9, 1.2, 1.5].filter(t => S.s >= t).length, box = S.q(1.7, 1.95) ** 2, rock = S.on(2.05, 2.85) ? Math.sin(S.s * 34) * .09 : 0, open = S.e(3.4, 3.7), c = S.c, link = (x1, y1, x2, y2, k = 1) => { const L = Math.hypot(x2 - x1, y2 - y1), m = Math.max(2, Math.round(L / 9)); for (let i = 0; i < m * k; i++) S.oval(lerp(x1, x2, i / m), lerp(y1, y2, i / m), i % 2 ? 6 : 4.4, i % 2 ? 3 : 4.2, null, 1, i % 2 ? col : '#8d95a3', 2.6, Math.atan2(y2 - y1, x2 - x1)); };
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'raise'], ...[.6, .9, 1.2, 1.5].map((t, i) => [t, i % 2 ? 'raise' : 'point', 'snap']), [1.95, 'fist'], [2.6, 'temple'], [3.2, 'stand']]) });
      if (S.s < 3.4) { S.def({ x: G + 2 * Math.sin(S.s * 40) * (n > 0 ? 1 : 0), pose: S.pose([[0, 'dazed'], [.6, 'reel'], [.9, 'hug'], [2, 'hug']]) }); [[-28, -.62, 28, -.3], [28, -.62, -28, -.3], [-28, -.2, 28, -.26], [-28, -.48, 28, -.48]].slice(0, n).forEach(([a, b, d, e]) => link(G + a, H * b, G + d, H * e)); if (n > 2) { S.box(G - 9, -H * .5, 18, 15, 3, '#ffd23f'); S.oval(G, -H * .5 - 2, 6, 7, null, 1, '#d8dee8', 3); } } else S.fall(G, 1);
      [.6, .9, 1.2, 1.5].forEach((t, j) => { const k = S.q(t - .16, t); if (k > 0 && k < 1) link(-G + 30, -54, lerp(-G + 30, G - 20, k), lerp(-54, -H * (.3 + j * .1), k)); S.word('CLINK', G + (j % 2 ? 50 : -40), -H - 10 - j * 9, t, col, 13, .32); });
      if (box > 0 && open < 1) { c.save(); c.globalAlpha = 1; c.translate(G, lerp(-380, 0, box)); c.rotate(rock); const w = 46, h = H * 1.2, a = 1 - open; S.box(-w, -h, w * 2, h, 3, '#a8683a', a); for (let i = 1; i < 5; i++) S.line([[-w + i * w * .4, -h], [-w + i * w * .4, 0]], 1.6, '#6a3a1a', a); if (S.s > 2.1 && a > .9) { link(-w, -h * .7, w, -h * .3); link(w, -h * .7, -w, -h * .3); } S.text(p.card || 'DO NOT OPEN', 0, -h * .85, 11, '#f4e8c8', a, null); c.restore(); } S.land(G, 1.95, 70);
      S.text('hello?', G + 70, -H * .9, 13, '#ffffff', S.on(2.1, 2.8) ? .9 : 0); S.burst(G, -H * .6, 100, S.q(2.9, 3.2), '#ffd23f', 15); S.word(p.word || 'TA-DA!', G - 6, -H - 60, 2.92, '#ffd23f', 29, .85); if (p.say) S.say('A', p.say, 2.1, 1);
    } },
    /* Good dog. Drop it. DROP it. */
    fetch: { dur: 4, ko: 2.6, hits: [[.35, 'cast', 'wind'], [.85, 'hit', 'claw'], [1.2, 'hit', 'jab'], [1.5, 'hit', 'jab'], [1.8, 'hit', 'jab'], [2.6, 'hit', 'smash', 'star'], [3.75, 'fall']], draw(S, p) {
      const near = S.e(.4, .82), home = S.e(3, 3.5), x = lerp(-G, G - 44, near) - (2 * G - 44) * home, shake = S.on(.9, 2.35), w = Math.sin((S.s - .9) * 15), H = S.HB, sx = x + 34, sy = 16;
      S.att({ x: x + (shake ? w * 4 : 0), up: S.s < .82 ? 14 * Math.abs(Math.sin(S.s * 10)) : 0, rot: shake ? w * .1 : 0, pose: S.pose([[0, 'guard'], [.3, 'crouched'], [.82, 'crouched'], [2.35, 'crouched'], [2.5, 'roar'], [3.2, 'stand']]) });
      if (S.s < .88) S.def({ pose: S.pose([[0, 'dazed'], [.5, 'stand'], [.8, 'reel']]) }); else if (shake) { const c = S.c; c.save(); c.translate(sx, -sy); c.rotate(-1.35 * 0 + 1.2 + w * 1.05); c.translate(-G, 0); S.def({ pose: 'star', noShadow: 1 }); c.restore(); S.streaks(sx + w * 60, -60, 40, 60, '#ffffff', .5, 5); } else if (S.s < 2.6) S.def({ x: lerp(sx, G, S.q(2.35, 2.6)), up: 90 * S.q(2.35, 2.6), rot: S.s * 12, mid: 1, pose: 'star', noShadow: 1 }); else S.away(2.6, 3.85, { up: 90 });
      [.95, 1.25, 1.55, 1.85, 2.1].forEach((t, j) => S.word(j % 2 ? 'RRRF' : 'GRRR', lerp(-30, G + 40, S.hash(j)), -70 - 60 * S.hash(j + 4), t, p.color || '#ffb347', 15, .32)); S.burst(G, -100, 90, S.q(2.6, 2.95), '#ffffff', 14); S.word(p.word || 'FETCH!', G - 20, -H - 44, 2.62, p.color || '#ffb347', 29, .8); S.text('woof!', -G + 34, -S.HA - 14, 15, '#ffffff', S.on(3.45, 3.95) ? 1 : 0); if (p.say) S.say('A', p.say, 3.4, .6); S.land(G - 6, .85, 40);
    } },
    /* The weapon goes up. The weapon comes down. kind: wand or saber, otherwise a sword. */
    disarm: { dur: 3.7, ko: 2.45, hits: [[.55, 'cast', 'blade'], [.95, 'block', 'blade'], [1.2, 'cast', 'throw'], [2.45, 'hit', 'smash', 'star'], [3.2, 'fall']], draw(S, p) {
      const col = p.color || '#dfe7f2', near = p.kind === 'wand' ? 0 : S.e(.3, .55) * (1 - S.e(2.7, 3.2)), up = S.q(.95, 2.45), y = -60 - S.HB * .5 * up - 210 * Math.sin(Math.PI * up), a = S.s < .95 ? -1.9 : S.s * 15, len = p.kind === 'wand' ? 30 : 54, x = G - 26 * (1 - up);
      S.att({ x: lerp(-G, G - 74, near), pose: S.pose([[0, 'guard'], [.4, 'gather'], [.58, 'cutHigh', 'snap'], [.8, 'gather'], [.96, p.kind === 'wand' ? 'point' : 'cutUp', 'snap'], [1.6, 'stand'], [2.2, 'temple'], [3.1, 'stand']]) });
      if (S.s < 2.45) S.def({ pose: S.pose([[0, 'dazed'], [.45, 'block'], [.95, 'armsUp', 'snap'], [1.4, 'stand'], [1.9, 'temple'], [2.3, 'armsUp']]) }); else S.fall(G, S.o(2.6, 3.2));
      if (S.s < 2.45 || S.s < 3.3) { const q = S.o(2.45, 2.9), X = S.s < 2.45 ? x : G + 60 * q, Y = S.s < 2.45 ? y : -S.HB - 20 + (S.HB + 16) * S.q(2.45, 2.85) ** 2 - 40 * pulse(q), r = S.s < 2.85 ? a : 0, u = [Math.cos(r) * len / 2, Math.sin(r) * len / 2]; S.line([[X - u[0], Y - u[1]], [X + u[0], Y + u[1]]], p.kind === 'wand' ? 5 : 8, '#0c0c12'); S.line([[X - u[0], Y - u[1]], [X + u[0], Y + u[1]]], p.kind === 'wand' ? 3 : 5, p.kind === 'wand' ? '#8a5a30' : p.kind === 'saber' ? '#ff6a5a' : '#d8dee8'); S.line([[X - u[0], Y - u[1]], [X - u[0] * .5, Y - u[1] * .5]], p.kind === 'wand' ? 4 : 8, '#5a4030'); }
      if (p.kind === 'wand') { S.line([[-G + 34, -54], [G - 26, chest(S)]], 5, col, S.on(.92, 1.1) ? .9 : 0); S.glow(-G + 34, -54, 40, col, S.on(.5, 1.1) ? .8 : 0); } else for (const t of [.55, .95]) S.slash(G - 74, -54, 46, t < .9 ? -1.8 : 1.4, t < .9 ? .5 : -1.6, S.q(t - .04, t + .24), col, 14);
      S.burst(G - 34, chest(S) - 6, 60, S.q(.95, 1.25), col, 12); S.text('?', G, -S.HB - 20, 24, '#ffffff', S.on(1.35, 1.9) ? 1 : 0); S.burst(G, -S.HB, 70, S.q(2.45, 2.8), '#ffd23f', 13); S.word(p.word || 'BONK!', G - 4, -S.HB - 42, 2.47, '#ffd23f', 29, .75); S.dizzy(G + 20, -26, S.on(3.2, 3.7) ? 1 : 0); if (p.say) S.say('A', p.say, .1, .95); S.land(G, 3.2);
    } },
    /* Everything that is not nailed down. kind: crate, book, chair or barrel, otherwise rocks. */
    hurl: { dur: 4, ko: 2.75, hits: [[.35, 'cast', 'grip'], [1.45, 'hit', 'smash'], [1.7, 'hit', 'smash'], [1.95, 'hit', 'smash'], [2.2, 'hit', 'smash'], [2.75, 'hit', 'smash', 'rocks'], [3.6, 'fall']], draw(S, p) {
      const col = p.color || '#8fd0ff', c = S.c, thing = (x, y, z, r) => {
        c.save(); c.translate(x, y); c.rotate(r);
        if (p.kind === 'crate') { S.box(-13 * z, -13 * z, 26 * z, 26 * z, 2, '#b8804a'); S.line([[-11 * z, -11 * z], [11 * z, 11 * z]], 3, '#7a4a24'); S.line([[11 * z, -11 * z], [-11 * z, 11 * z]], 3, '#7a4a24'); } else if (p.kind === 'book') { S.box(-11 * z, -14 * z, 22 * z, 28 * z, 2, '#7a2f3c'); S.box(-7 * z, -9 * z, 14 * z, 5 * z, 1, '#ffd23f', 1, null); S.line([[9 * z, -12 * z], [9 * z, 12 * z]], 3, '#f4e8c8'); }
        else if (p.kind === 'chair') { S.box(-11 * z, -2 * z, 22 * z, 5 * z, 1, '#a8683a'); S.box(-11 * z, -22 * z, 5 * z, 40 * z, 1, '#a8683a'); S.box(6 * z, 0, 5 * z, 18 * z, 1, '#a8683a'); } else if (p.kind === 'barrel') { S.box(-12 * z, -16 * z, 24 * z, 32 * z, 7, '#a8683a'); for (const d of [-8, 6]) S.box(-13 * z, d * z, 26 * z, 3 * z, 0, '#5a616e', 1, null); }
        else { S.shape([[-15, -4], [-6, -14], [9, -12], [16, 2], [7, 13], [-10, 11]].map(q => [q[0] * z, q[1] * z]), '#8a8078'); S.dot(-3 * z, -4 * z, 3 * z, '#a89e94'); } c.restore();
      };
      S.att({ pose: S.pose([[0, 'guard'], [.3, 'drawPalm'], [.6, 'lift'], [1.25, 'lift'], [1.35, 'point', 'snap'], [2.3, 'point'], [2.4, 'armsUp'], [2.65, 'palm', 'snap'], [3.4, 'stand']]) });
      const jolt = [1.45, 1.7, 1.95, 2.2].reduce((v, t) => v + pulse(S.q(t, t + .2)), 0); if (S.s < 2.75) S.def({ x: G + 9 * jolt, rot: .2 * jolt, pose: S.pose([[0, 'dazed'], [.7, 'stand'], [1.2, 'block'], [1.45, 'reel', 'snap'], [1.6, 'block'], [1.7, 'reel', 'snap'], [1.95, 'limp', 'snap'], [2.2, 'reel', 'snap'], [2.5, 'armsUp']]) }); else S.away(2.75, 3.8);
      for (let j = 0; j < 5; j++) { const big = j === 4, t = big ? 2.75 : 1.45 + j * .25, rise = S.e(.4 + j * .1, .95 + j * .1), k = S.q(t - .22, t), an = S.s * 2.4 + j * TAU / 5, x0 = -G + 74 * Math.cos(an) * rise, y0 = -8 - (S.HA + 24 + 16 * Math.sin(an)) * rise, z = big ? 1 + 1.2 * S.e(2.2, 2.5) : 1; if (S.s < t) thing(lerp(x0, G, k * k), lerp(y0, big ? -S.HB * .6 : chest(S), k * k), z, S.s * (3 + j)); else { S.shards(G - 8, big ? -S.HB * .6 : chest(S), big ? 110 : 60, S.q(t, t + (big ? .7 : .45)), p.kind === 'book' ? ['#f4e8c8', '#7a2f3c'] : p.kind ? ['#b8804a', '#7a4a24'] : ['#8a8078', '#a89e94'], big ? 18 : 8, 7); S.burst(G - 10, chest(S), big ? 110 : 45, S.q(t, t + .25), '#ffffff', 10); } if (S.s < t) S.glow(lerp(x0, G, k * k), lerp(y0, chest(S), k * k), 24, col, .35 * rise); }
      S.word(p.word || 'CRASH!', G - 10, -S.HB - 44, 2.77, col, 30, .85); if (p.say) S.say('A', p.say, .1, 1.1);
    } },
    /* Much smaller, with whiskers, and not at all happy about it. kind: toad, teapot or pumpkin, otherwise a ferret. */
    critter: { dur: 4.3, ko: 2.9, hits: [[.5, 'cast', 'spell'], [.95, 'hit', 'spell'], [1.5, 'block'], [1.95, 'block'], [2.4, 'block'], [2.9, 'hit', 'spell', 'star'], [3.75, 'fall']], draw(S, p) {
      const col = p.color || '#c98bff', c = S.c, b = S.s < 1.2 ? 0 : S.s < 2.9 ? Math.abs(Math.sin((S.s - 1.05) / .45 * Math.PI)) * (46 + 34 * S.q(1.2, 2.9)) : 0, x = G, run = S.s >= 2.9;
      S.att({ pose: S.pose([[0, 'guard'], [.4, 'drawPalm'], [.9, 'point', 'snap'], [1.2, 'lift'], [1.5, 'point'], [1.7, 'lift'], [1.95, 'point'], [2.15, 'lift'], [2.4, 'point'], [2.6, 'lift'], [2.9, 'point', 'snap'], [3.5, 'stand']]) });
      if (S.s < .97) S.def({ pose: S.pose([[0, 'dazed'], [.6, 'stand'], [.9, 'armsUp']]) }); else if (run) S.fall(G, S.o(3.1, 3.75), { tint: null });
      else {
        c.save(); c.translate(x, -b); c.rotate(.5 * Math.sin(S.s * 7)); c.scale(b < 6 ? 1.25 : .95, b < 6 ? .75 : 1.05);
        if (p.kind === 'toad') { S.oval(0, -14, 21, 14, '#6a9a4a', 1, '#0c0c12'); S.oval(-14, -3, 9, 5, '#6a9a4a', 1, '#0c0c12'); S.oval(13, -3, 9, 5, '#6a9a4a', 1, '#0c0c12'); for (const d of [-14, -2]) { S.oval(d, -28, 6, 7, '#ffffff', 1, '#0c0c12'); S.dot(d - 1, -28, 2.6, '#0c0c12'); } S.line([[-18, -13], [-6, -9], [4, -13]], 2.4, '#0c0c12'); }
        else if (p.kind === 'teapot') { S.oval(12, -18, 13, 11, null, 1, '#7aa0c8', 5); S.shape([[-14, -16], [-36, -32], [-31, -36], [-13, -26]], '#cfe0f4'); S.oval(0, -17, 20, 17, '#cfe0f4', 1, '#0c0c12'); S.oval(0, -33, 9, 4, '#7aa0c8', 1, '#0c0c12'); S.dot(0, -39, 4, '#7aa0c8'); for (const d of [-7, 5]) S.dot(d, -20, 2.6, '#0c0c12'); S.smoke(-36, -40, 16, (S.s * 1.4) % 1, '#ffffff', 5); }
        else if (p.kind === 'pumpkin') { for (const d of [-13, 13, 0]) S.oval(d, -17, 13, 17, '#ff8a2a', 1, '#0c0c12'); S.line([[0, -33], [3, -43]], 5, '#4a7a34'); for (const d of [-8, 8]) S.shape([[d - 4, -17], [d + 4, -17], [d, -25]], '#2a1a0c', 1, null); S.line([[-8, -10], [0, -7], [8, -10]], 3, '#2a1a0c'); }
        else { S.line([[20, -10], [34, -18], [44, -14]], 9, '#0c0c12'); S.line([[20, -10], [34, -18], [44, -14]], 6, '#f4f1e4'); for (const d of [-14, -5, 12, 19]) S.line([[d, -6], [d + 3 * Math.sin(S.s * 30 + d), 1]], 5, '#f4f1e4'); S.oval(3, -12, 23, 9, '#f4f1e4', 1, '#0c0c12'); S.oval(-22, -18, 11, 9, '#f4f1e4', 1, '#0c0c12'); S.dot(-18, -27, 4, '#f4f1e4'); S.dot(-25, -20, 2.4, '#0c0c12'); S.dot(-33, -17, 2.6, '#ff8fa8'); } c.restore();
        S.text('!', x + 32, -b - 46, 19, '#ffffff', S.on(1.2, 2.8) ? .9 : 0);
      }
      S.glow(-G + 34, -54, 40, col, S.on(.4, 1) ? .8 : 0); S.line([[-G + 34, -54], [G - 8, chest(S)]], 5, col, S.on(.86, 1.02) ? .9 : 0); if (S.on(1.2, 2.9)) for (let j = 0; j < 6; j++) { const k = (S.s + j / 6) % 1; S.dot(lerp(-G + 36, x - 20, k), lerp(-54, -b - 16, k) + 7 * Math.sin(k * 9 + j), 2.4, col, .8); }
      for (const t of [.95, 2.9]) { S.smoke(x, -34, 74, S.q(t, t + .6), col, 14); S.burst(x, -36, 84, S.q(t, t + .35), '#ffffff', 13); } S.word('POOF!', G, -S.HB - 26, .97, col, 24, .6); for (const t of [1.5, 1.95, 2.4]) S.word('boing', G + 48, -24, t, '#ffd23f', 13, .3); S.word(p.word || 'POOF!', G, -S.HB - 40, 2.92, col, 29, .8); if (p.say) S.say('A', p.say, 1.3, 1.3); S.land(G, 3.75);
    } },
    /* Twice round the pitch, and straight through the middle hoop. */
    quidditch: { dur: 4.4, ko: 2.85, hits: [[.4, 'cast', 'wind'], [1.2, 'cast', 'wind'], [2.35, 'hit', 'smash'], [2.85, 'hit', 'spell', 'star'], [3.95, 'fall']], draw(S, p) {
      const col = p.color || '#d63a34', on = S.e(.2, .6) * (1 - S.e(3.7, 4.1)), fly = S.on(.35, 3.95), hx = 40, hy = -205, k = S.q(2.35, 2.85), ang = S.s < 2.35 ? S.q(.5, 2.35) : 1;
      S.fill('#1c3a5a', .55 * on); for (const [d, h] of [[-70, 122], [0, 160], [70, 134]]) { const y = -h * on; S.line([[hx + d + 60, 0], [hx + d + 60, y + 24]], 7, '#0c0c12', on); S.line([[hx + d + 60, 0], [hx + d + 60, y + 24]], 4, '#e8c86a', on); S.oval(hx + d + 60, y, 22, 25, null, on, '#0c0c12', 9); S.oval(hx + d + 60, y, 22, 25, null, on, '#ffd23f', 5); }
      const back = S.e(3.2, 3.9), a = ang * TAU * 1.5 + Math.PI, ox = S.s < 2.35 ? lerp(-G, 0, S.e(.35, .8)) + 118 * Math.cos(a) * S.e(.5, .9) : -G, x = S.s < .35 ? -G : S.s < 2.35 ? lerp(ox, G - 48, S.e(2, 2.35)) : lerp(G - 48, -G, back), y = S.s < 2.35 ? lerp(-14, -84 + 30 * Math.sin(a * 2), S.e(.4, .9)) * (1 - S.e(2, 2.35)) - 10 * S.e(2, 2.35) : lerp(-10, 0, back) - 70 * pulse(back);
      if (fly) { const lft = -y; S.line([[x - 52, y - 24], [x + 46, y - 30]], 8, '#0c0c12'); S.line([[x - 52, y - 24], [x + 46, y - 30]], 5, '#8a5a30'); S.shape([[x - 46, y - 31], [x - 88, y - 42], [x - 92, y - 10], [x - 46, y - 18]], '#c9a05a'); S.att({ x, up: lft + 4, pose: S.s > 2.15 && S.s < 2.7 ? 'cutUp' : 'crouched' }); S.streaks(x - 90, y - 30, 70, 40, '#ffffff', S.on(.6, 2.35) ? .8 : 0); } else S.att({ pose: S.s > 3.9 ? 'armsUp' : 'guard' });
      if (S.s < 2.35) S.def({ rot: .1 * Math.sin(a), pose: S.pose([[0, 'dazed'], [.8, 'temple'], [1.6, 'stand'], [2.2, 'armsUp']]) }); else if (S.s < 3.3) { const m = S.q(2.35, 3.3), X = lerp(G, 100, k), Y = k < 1 ? lerp(34, 118, out(k)) : 118 + 20 * S.q(2.85, 3.3); S.def({ x: X + 170 * S.q(2.85, 3.3), up: Y, rot: m * 15, mid: 1, pose: 'star', noShadow: 1, sx: 1 - .6 * m, sy: 1 - .6 * m }); } else { const q = S.q(3.4, 3.95); S.def({ x: G + 10, up: 210 * (1 - q * q) + 9 * q, rot: 1.45 + (1 - q) * 4, pose: 'fallen' }); }
      S.burst(G - 10, chest(S), 80, S.q(2.35, 2.65), '#ffffff', 13); S.burst(100, -160, 80, S.q(2.85, 3.2), '#ffd23f', 16); S.word(p.word || 'TEN POINTS!', -10, -190, 2.87, col, 23, .95); if (p.say) S.say('A', p.say, .02, .7); S.land(G + 10, 3.95);
    } },
    /* Something silver, and very bright. kind: stag, doe, dog, cat, horse, hare, otter, goat, swan or phoenix. */
    patronus: { dur: 4, ko: 2.35, hits: [[.4, 'cast', 'rune'], [.9, 'cast', 'light'], [2.35, 'hit', 'light', 'star'], [3.4, 'fall']], draw(S, p) {
      const kind = p.kind || 'stag', col = p.color || '#cfe8ff', bird = kind === 'swan' || kind === 'phoenix', low = kind === 'otter' || kind === 'hare' ? .62 : kind === 'cat' || kind === 'dog' ? .8 : 1.15, k = S.q(1, 2.35), x = S.s < 2.35 ? lerp(-G + 40, G, k * k * .65 + k * .35) : G + 420 * S.q(2.35, 3), born = S.o(.75, 1.25), a = born * (1 - S.q(2.7, 3)), hop = Math.abs(Math.sin(S.s * 9)) * (kind === 'hare' ? 34 : 14), y = bird ? -86 - 16 * Math.sin(S.s * 8) : -hop, z = low * born * 1.1;
      S.fill('#05070f', .72 * S.e(.15, .7) * (1 - S.e(3, 3.5))); S.att({ pose: S.pose([[0, 'guard'], [.35, 'raise'], [.85, 'point', 'snap'], [2.7, 'point'], [3.4, 'stand']]) });
      if (S.s < 2.35) S.def({ pose: S.pose([[0, 'dazed'], [1, 'stand'], [1.6, 'block'], [2.1, 'armsUp']]) }); else S.fall(G + 22 * S.o(2.35, 2.8), S.o(2.5, 3.2));
      S.glow(-G + 36, -54, 60 + 40 * born, col, S.on(.3, 2.6) ? .8 : 0);
      if (a > 0) {
        const X = dx => x + dx * z, Y = dy => y + dy * z, L = (pts, w) => S.line(pts.map(q => [X(q[0]), Y(q[1])]), w * z, col, a), O = (dx, dy, rx, ry, rot = 0) => S.oval(X(dx), Y(dy), rx * z, ry * z, col, a, null, 1, rot); S.glow(X(0), Y(-50), 130 * z, col, .75 * a);
        for (let j = 0; j < 16; j++) { const t = (S.s * 1.3 + j / 16) % 1; S.dot(X(-40) - 130 * t, Y(-50) + (S.hash(j) - .5) * 70, 3.4 * (1 - t), '#ffffff', a * (1 - t)); }
        if (bird) { const f = Math.sin(S.s * 12) * 34; O(0, 0, 34, 15); L(kind === 'swan' ? [[26, -4], [44, -26], [52, -44], [64, -42]] : [[26, -4], [44, -14]], kind === 'swan' ? 9 : 12); O(kind === 'swan' ? 58 : 50, kind === 'swan' ? -44 : -18, 9, 8); for (const d of [0, 14]) S.shape([[X(-18 + d), Y(-4)], [X(-44 + d), Y(-40 - f)], [X(-10 + d), Y(-62 - f)], [X(20 + d), Y(-6)]], col, a, null); if (kind === 'phoenix') for (const d of [-8, 0, 8]) L([[-28, 2], [-66, 8 + d], [-104, 18 + d * 2 + 6 * Math.sin(S.s * 9 + d)]], 5); else S.shape([[X(-28), Y(-8)], [X(-54), Y(-16)], [X(-30), Y(8)]], col, a, null); S.dot(X(kind === 'swan' ? 60 : 53), Y(kind === 'swan' ? -46 : -20), 2, '#3a5a80', a); }
        else {
          const long = kind === 'otter' ? 1.2 : 1, neck = { 'stag': 34, 'doe': 32, 'horse': 34, 'goat': 22 }[kind] || 10, g = S.s * 17; for (let i = 0; i < 4; i++) { const s0 = Math.sin(g + i * 1.7) * 18; L([[-32 + i * 21, -36], [-32 + i * 21 + s0, -2]], 7); }
          O(0, -44, 44 * long, 17); L([[32, -50], [46, -56 - neck]], kind === 'horse' ? 18 : 13); O(56, -60 - neck, 17, 10, .35);
          if (kind === 'stag') for (const d of [0, 10]) { L([[46 + d, -68 - neck], [34 + d, -96 - neck], [44 + d, -122 - neck]], 4.4); L([[36 + d, -92 - neck], [58 + d, -108 - neck]], 3.8); L([[38 + d, -104 - neck], [22 + d, -116 - neck]], 3.8); } else if (kind === 'goat') L([[48, -68 - neck], [38, -88 - neck], [22, -88 - neck]], 5);
          else if (kind === 'hare') for (const d of [0, 9]) L([[46 + d, -66 - neck], [30 + d, -100 - neck]], 8); else if (kind === 'otter') for (const d of [0, 9]) O(44 + d, -70 - neck, 4, 4); else for (const d of [0, 9]) S.shape([[X(40 + d), Y(-64 - neck)], [X(43 + d), Y(-84 - neck)], [X(52 + d), Y(-66 - neck)]], col, a, null);
          if (kind === 'horse') { L([[44, -64 - neck], [32, -74], [24, -56]], 11); L([[-42, -50], [-66, -44], [-76, -20]], 10); } else if (kind === 'otter' || kind === 'cat' || kind === 'dog') L([[-40, -46], [-70, -56 + 8 * Math.sin(S.s * 11)], [-88, kind === 'otter' ? -40 : -78]], kind === 'otter' ? 10 : 7); else L([[-42, -50], [-52, -44]], 9); S.dot(X(58), Y(-63 - neck), 2.6, '#3a5a80', a);
        }
      }
      S.flash(2.35, .3, col, .8); S.burst(G, chest(S), 130, S.q(2.35, 2.75), '#ffffff', 18); S.word(p.word || 'WHOOOSH!', G - 10, -S.HB - 44, 2.37, '#8fc0ff', 27, .8); if (p.say) S.say('A', p.say, .12, 1.15); S.land(G + 30, 3.2);
    } },
    /* The eagles are coming. self: the bird is the attacker. */
    talons: { dur: 4.4, ko: 3.1, hits: [[.5, 'cast', 'wind'], [1.2, 'hit', 'claw'], [2, 'cast', 'wind'], [3.1, 'hit', 'smash', 'rocks']], draw(S, p) {
      const col = p.color || '#8a6238', dk = p.dark || '#5a3c20', dive = S.e(.5, 1.2), climb = S.e(1.25, 2.1), x = lerp(-300, G, dive), y = lerp(-280, -S.HB - 26, dive) - 330 * climb, gone = S.s > 2.2, f = Math.sin(S.s * 15) * (S.s < 1.1 ? 8 : 26), call = p.self ? 0 : 1, drop = S.q(2.6, 3.1) ** 2;
      if (call) S.att({ pose: S.pose([[0, 'guard'], [.3, 'call'], [1.1, 'point'], [2, 'stand'], [2.4, 'temple'], [3.3, 'fist'], [4, 'stand']]) }); else if (S.s < .4) S.att({ up: 260 * S.q(.15, .4) ** 2, pose: 'crouched' }); else if (S.s > 3.5) S.att({ up: 90 * (1 - S.o(3.5, 3.9)), pose: 'stand' });
      if (S.s < 1.2) S.def({ pose: S.pose([[0, 'dazed'], [.7, 'stand'], [1, 'armsUp']]) }); else if (S.s < 2.3) S.def({ x, up: -y - S.HB - 26, pose: Math.sin(S.s * 24) > 0 ? 'neck' : 'kick', noShadow: climb > .3 }); else if (S.s < 2.6) { S.text('...', G, -160, 26, '#ffffff', 1); } else if (S.s < 3.1) S.def({ up: 420 * (1 - drop), rot: Math.PI, mid: 1, pose: 'star' }); else S.def({ rot: 1.45, up: 9, x: G + 8, pose: 'fallen', sy: 1 - .4 * pulse(S.q(3.1, 3.3)) });
      if (S.on(.42, 2.3) && !gone) { const X = d => x + d, Y = d => y + d; for (const d of [-10, 10]) { S.line([[X(d), Y(2)], [X(d), Y(24)]], 5, '#ffd23f'); S.line([[X(d - 7), Y(30)], [X(d), Y(22)], [X(d + 7), Y(30)]], 4, '#ffd23f'); } for (const d of [-1, 1]) S.shape([[X(d * 8), Y(-28)], [X(d * 70), Y(-62 - f)], [X(d * 150), Y(-34 - f * 2)], [X(d * 128), Y(-14 - f * 1.6)], [X(d * 98), Y(-12 - f)], [X(d * 64), Y(-4 - f * .5)], [X(d * 12), Y(0)]], d < 0 ? dk : col); S.shape([[X(-14), Y(-14)], [X(-62), Y(-2)], [X(-58), Y(18)], [X(-8), Y(4)]], dk); S.oval(X(0), Y(-16), 30, 20, col, 1, '#0c0c12', 3); S.oval(X(30), Y(-38), 18, 16, p.head || '#f4f1e4', 1, '#0c0c12', 3); S.shape([[X(44), Y(-44)], [X(66), Y(-32)], [X(45), Y(-29)]], '#ffb02e'); S.dot(X(35), Y(-42), 3, '#0c0c12'); S.line([[X(28), Y(-49)], [X(42), Y(-45)]], 3, '#0c0c12'); }
      // High up and small, while everybody waits.
      if (S.on(1.95, 3.5)) { const X = lerp(-150, 130, S.q(1.95, 3.5)), Y = -176 - 14 * Math.sin(S.s * 3), w = 26, b = 9 * Math.sin(S.s * 11); S.line([[X - w, Y - b], [X - w * .4, Y - 7], [X, Y], [X + w * .4, Y - 7], [X + w, Y - b]], 7, '#0c0c12'); S.line([[X - w, Y - b], [X - w * .4, Y - 7], [X, Y], [X + w * .4, Y - 7], [X + w, Y - b]], 4, col); }
      S.oval(G, 0, 44 * S.q(2.5, 3.1), 10 * S.q(2.5, 3.1), '#000000', S.on(2.5, 3.1) ? .4 : 0); S.burst(G, chest(S), 60, S.q(1.2, 1.45), '#ffffff', 10); S.shards(x, y, 80, S.q(1.2, 2), col, 9, 8); S.word(p.cry || 'SKREEE!', -20, -210, .55, '#ffffff', 21, .6); S.burst(G, -8, 120, S.q(3.1, 3.45), '#ffffff', 17); S.land(G, 3.1, 100); S.word(p.word || 'SPLAT!', G - 8, -S.HB - 40, 3.12, '#ffd23f', 30, .85); if (p.say) S.say('A', p.say, 1.35, 1.1);
    } },
    /* One long note, and nobody can stand in front of it. kind: letter or pot, otherwise a horn; mouth: no instrument at all. */
    horn: { dur: 3.9, ko: 2.45, hits: [[.35, 'cast', 'wind'], [.8, 'cast', 'sonic'], [1.4, 'cast', 'sonic'], [2, 'cast', 'sonic'], [2.45, 'hit', 'sonic', 'star'], [3.6, 'fall']], draw(S, p) {
      const col = p.color || '#ffd98a', x = -G + 24, y = -S.HA * .66, blow = S.on(.8, 2.75), k = S.e(.8, 2.4), H = S.HB, q = p.kind === 'letter' ? 1 : p.kind === 'pot' ? 2 : p.mouth ? 3 : 0;
      S.att({ x: -G + (blow ? Math.sin(S.s * 60) : 0), pose: S.pose([[0, 'guard'], [.35, 'inhale'], [.75, 'inhale'], [.82, q === 0 || q === 3 ? 'roar' : 'point', 'snap'], [2.8, q === 0 || q === 3 ? 'roar' : 'point'], [3.4, 'stand']]) });
      if (blow) for (let j = 0; j < 6; j++) { const w = (S.s * 1.7 + j / 6) % 1, X = lerp(x + 30, G + 120, w), h = 16 + 86 * w; S.oval(X, y, 10 + 12 * w, h, null, (1 - w) * .9, col, 6 - 3 * w); }
      if (S.s < 2.45) S.def({ x: G + 26 * k + (blow ? Math.sin(S.s * 50) * 2 : 0), rot: .42 * k, pose: S.pose([[0, 'dazed'], [.8, 'block'], [1.4, 'temple'], [2, 'reel'], [2.4, 'armsUp']]) }); else S.away(2.45, 3.75, { x: G + 26 });
      if (blow) S.streaks(G + 60, -H * .5, 110, H, '#ffffff', k, 10);
      if (S.on(.35, 3)) { if (q === 0) { const pts = [[x - 12, y], [x + 8, y + 8], [x + 28, y + 2], [x + 46, y - 20]]; S.line(pts, 17, '#0c0c12'); S.line(pts, 13, p.trim || '#f4ecd8'); S.line([pts[0], pts[1]], 6, '#c9a05a'); S.oval(x + 47, y - 21, 13, 9, '#5a4030', 1, '#0c0c12', 2.4, .9); } else if (q === 1) { const g = blow ? Math.abs(Math.sin(S.s * 22)) * 13 : 2; S.shape([[x + 6, y - 18], [x + 56, y - 18], [x + 56, y + 2], [x + 6, y + 2]], '#d63a34'); S.shape([[x + 8, y + 4 + g], [x + 54, y + 4 + g], [x + 50, y + 18 + g], [x + 12, y + 18 + g]], '#d63a34'); S.shape([[x + 12, y + 2], [x + 50, y + 2], [x + 48, y + 5 + g], [x + 14, y + 5 + g]], '#5a0f14'); for (const d of [20, 42]) S.dot(x + d, y - 10, 3.4, '#0c0c12'); } else if (q === 2) { S.shape([[x + 12, y + 14], [x + 46, y + 14], [x + 41, y + 40], [x + 17, y + 40]], '#c0683a'); const up = 20 * S.o(.6, .8); S.oval(x + 29, y + 14 - up, 12, 15, '#b8945a', 1, '#0c0c12'); for (const d of [-12, -2, 8]) S.shape([[x + 29, y - up], [x + 25 + d, y - 24 - up], [x + 33 + d * .6, y - 20 - up]], '#5dbf5a'); S.oval(x + 30, y + 18 - up, 6, blow ? 8 : 2, '#4a1a14'); for (const d of [24, 35]) S.line([[x + d, y + 8 - up], [x + d + 4, y + 10 - up]], 2.4, '#0c0c12'); } }
      S.word(p.word || 'HROOOO!', -6, -H - 60, .85, col, 26, 1.5); S.burst(G + 26, chest(S), 100, S.q(2.45, 2.8), '#ffffff', 15); if (p.say) S.say('A', p.say, .05, .75);
    } },
    /* It was a very small seed. */
    tree: { dur: 4.3, ko: 3, hits: [[.4, 'cast', 'nature'], [.9, 'cast', 'rocks'], [1.6, 'cast', 'nature'], [3, 'hit', 'smash', 'star'], [4.05, 'fall']], draw(S, p) {
      const col = p.color || '#4a9a4a', wood = p.wood || '#7a5230', g = S.e(.85, 2.1), sink = S.e(3.45, 3.95), top = -168 * g * (1 - sink), tx = G - 86, wind = S.e(2.3, 2.75) - 2 * S.q(2.9, 3) + S.e(3.2, 3.6), X = tx + 44, seed = S.q(.35, .85), H = S.HB;
      S.att({ pose: S.pose([[0, 'guard'], [.3, 'toss'], [.45, 'point', 'snap'], [.9, 'lift'], [2.1, 'lift'], [2.7, 'raise'], [2.98, 'point', 'snap'], [3.6, 'stand']]) });
      if (seed > 0 && seed < 1) S.dot(lerp(-G + 30, X, seed), -54 - 60 * pulse(seed) + 54 * seed, 4.4, '#c9a05a'); S.smoke(X, 0, 40, S.q(.85, 1.4), '#a08060');
      if (S.s < 3) S.def({ rot: .07 * Math.sin(S.s * 30) * S.on(.9, 2), pose: S.pose([[0, 'dazed'], [.9, 'reel'], [1.5, 'temple'], [2.2, 'stand'], [2.6, 'armsUp']]) }); else S.away(3, 4.2);
      if (g > 0 && sink < .97) { const w = 26 * g * (1 - sink * .3); for (const d of [-1, 1, .4]) S.line([[X, -8], [X + d * 40 * g, 3]], 10 * g, wood); S.shape([[X - w, 3], [X - w * .6, top * .5], [X - w * .7, top], [X + w * .7, top], [X + w * .6, top * .5], [X + w, 3]], wood, 1, '#0c0c12', 3);
        const arm = (side, a) => { const L = 104 * g, p1 = [X + side * 14, top * .62], p2 = [p1[0] + Math.cos(a) * L * .55 * side, p1[1] + Math.sin(a) * L * .55], p3 = [p2[0] + Math.cos(a + .5) * L * .55 * side, p2[1] + Math.sin(a + .5) * L * .55]; S.line([p1, p2, p3], 19 * g, '#0c0c12'); S.line([p1, p2, p3], 14 * g, wood); S.dot(p3[0], p3[1], 15 * g * (1 - sink), col); S.dot(p3[0] + 9, p3[1] - 7, 11 * g * (1 - sink), col); return p3; }; arm(-1, -.7); arm(1, S.s < 2.3 ? -.7 : -.7 - .8 * Math.max(0, wind) + 1.35 * Math.max(0, -wind));
        for (let j = 0; j < 11; j++) { const a = j / 10 * TAU, w = j < 10 ? 1 : 0; S.dot(X + Math.cos(a) * 56 * g * w, top + Math.sin(a) * 34 * g * w - 12, 31 * g * (1 - sink), j % 2 ? col : p.leaf || '#5dbf5a'); } if (g > .8 && sink < .2) { for (const d of [-9, 9]) { S.oval(X + d, top * .72, 5, 6, '#ffe9a8', 1, '#0c0c12', 1.6); S.dot(X + d + 1, top * .72, 2.4, '#0c0c12'); } S.line([[X - 9, top * .6], [X, top * .58], [X + 9, top * .6]], 3.4, '#3a2414'); } }
      for (let j = 0; j < 10; j++) { const k = S.q(2.9 + j * .03, 3.9 + j * .02); if (k > 0 && k < 1) S.oval(X + (S.hash(j) - .3) * 190 * k, top * .8 + 150 * k, 6, 3, col, 1 - k, null, 1, S.s * 5 + j); }
      S.burst(G - 4, -H * .7, 100, S.q(3, 3.35), '#ffffff', 15); S.word(p.word || 'THWACK!', G + 4, -H - 46, 3.02, '#ffd23f', 29, .85); if (p.say) S.say('A', p.say, .9, 1.2);
    } },
    /* Best watched from a distance. They are not at a distance. */
    fireworks: { dur: 4.4, ko: 3, hits: [[.5, 'cast', 'fire'], [.95, 'cast', 'missile'], [1.25, 'hit', 'missile', 'explosion'], [1.55, 'hit', 'missile', 'explosion'], [1.85, 'hit', 'missile', 'explosion'], [3, 'hit', 'missile', 'explosion'], [4, 'fall']], draw(S, p) {
      const cols = ['#ff5a4b', '#ffd23f', '#5dff7a', '#58b8ff', '#ff8fc8', '#c98bff'], bx = -G + 46, k = S.q(2.05, 3), dx = lerp(bx, G - 20, k), dy = -40 - 170 * Math.sin(Math.PI * k ** .8) - 14 * k, pop = (x, y, at, r, j) => { const q = S.q(at, at + .7); if (q <= 0 || q >= 1) return; for (let i = 0; i < 20; i++) { const a = i / 20 * TAU, d = r * out(q); S.line([[x + Math.cos(a) * d * .7, y + Math.sin(a) * d * .7 + 20 * q * q], [x + Math.cos(a) * d, y + Math.sin(a) * d + 26 * q * q]], 4 * (1 - q) + 1, cols[(j + i % 2) % 6], 1 - q); } S.glow(x, y, r * 1.2, cols[j % 6], .7 * (1 - q)); };
      S.fill('#05060f', .6 * S.e(.1, .6) * (1 - S.e(3.6, 4.1))); S.att({ pose: S.pose([[0, 'guard'], [.3, 'crouched'], [.6, 'crouched'], [.9, 'armsUp', 'snap'], [2, 'point'], [2.9, 'duck'], [3.3, 'armsUp'], [4.1, 'stand']]) });
      if (S.s < 3) S.def({ x: G + 6 * Math.sin(S.s * 9), pose: S.pose([[0, 'dazed'], [.9, 'stand'], [1.25, 'duck', 'snap'], [1.55, 'reel', 'snap'], [1.85, 'duck', 'snap'], [2.3, 'stand'], [2.6, 'armsUp']]) }); else S.away(3, 4.15, { tint: 'burnt' });
      if (S.on(.2, 3.6)) { S.box(bx - 17, -24, 34, 24, 2, '#d63a34'); S.text(p.card || 'WHIZZ', bx, -12, 9, '#ffd23f', 1, null); if (S.s < .95) S.dot(bx + 10, -28, 3 + 3 * S.hash(Math.floor(S.s * 30)), '#ffe27a'); }
      [[1.25, -30, -190], [1.55, 90, -215], [1.85, 40, -150]].forEach(([t, x, y], j) => { const q = S.q(t - .32, t); if (q > 0 && q < 1) { const X = lerp(bx, x, q), Y = lerp(-24, y, q); S.line([[X, Y], [lerp(bx, x, Math.max(0, q - .2)), lerp(-24, y, Math.max(0, q - .2))]], 5, cols[j], .9); } pop(x, y, t, 74, j); });
      if (S.on(2.05, 3)) { for (let i = 13; i >= 0; i--) { const q = Math.max(0, k - i * .028), X = lerp(bx, G - 20, q), Y = -40 - 170 * Math.sin(Math.PI * q ** .8) - 14 * q + 9 * Math.sin(S.s * 13 + i); S.glow(X, Y, 26, cols[i % 6], .7); S.dot(X, Y, 15 - i * .8, cols[i % 6]); } jaws(S, dx - 6, dy, .55, .5 + .5 * Math.sin(S.s * 20), 'dragon', '#ff8a2a'); }
      pop(G, chest(S), 3, 170, 0); pop(G + 30, -150, 3.12, 110, 2); pop(G - 60, -120, 3.24, 110, 4); S.flash(3, .2); S.word(p.word || 'WHIZZ-BANG!', G - 26, -S.HB - 50, 3.03, '#ff5a4b', 27, .95); if (p.say) S.say('A', p.say, .9, 1.1);
    } },
    /* A cloud of cold steam, and something for the wall at home. */
    carbonite: { dur: 4.3, ko: 2.5, hits: [[.4, 'block'], [.8, 'cast', 'wind'], [1.5, 'cast', 'ice'], [2.5, 'hit', 'ice', 'rocks'], [3.4, 'hit', 'smash']], draw(S, p) {
      const H = S.HB, down = S.e(.6, 1.2), up = S.o(1.9, 2.5), w = Math.max(38, H * .4), h = H * 1.22, tip = S.q(3.05, 3.4) ** 2, c = S.c, col = p.color || '#8f98a4';
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'point', 'snap'], [1.6, 'point'], [2.4, 'stand'], [2.95, 'point'], [3.05, 'shove', 'snap'], [3.4, 'stand']]), x: lerp(-G, G - 84, S.e(2.5, 2.95)) - (2 * G - 84) * S.e(3.6, 4.2) });
      S.oval(G, 2, 54, 13, '#15151c', S.on(.3, 4.3) ? 1 : 0, col, 4); S.glow(G, 0, 80, '#ff9a4a', S.on(.8, 2) ? .7 : 0);
      if (S.s < 1.9) { c.save(); c.beginPath(); c.rect(G - 160, -500, 320, 503); c.clip(); S.def({ up: -(H + 20) * down, noShadow: 1, pose: S.pose([[0, 'dazed'], [.6, 'stand'], [.9, 'armsUp']]) }); c.restore(); }
      else { c.save(); c.beginPath(); c.rect(G - 500, -500, 1000, 508); c.clip(); c.translate(G + w * tip, 0); c.rotate(tip * Math.PI / 2); c.translate(-w * tip, (h + 14) * (1 - up)); S.box(-w, -h, w * 2, h, 4, '#4a4e58'); S.box(-w + 6, -h + 6, w * 2 - 12, h - 12, 3, col); c.save(); c.translate(-G, -H * .06); S.def({ pose: 'armsUp', tint: 'grey', noShadow: 1, sx: .94, sy: .94 }); c.restore(); S.box(-w + 6, -h + 6, w * 2 - 12, h - 12, 3, col, .34, null); for (let j = 0; j < 4; j++) S.dot(w - 3, -h * (.3 + j * .12), 2.2, j % 2 ? '#ff5a4b' : '#5dff7a'); c.restore(); }
      for (const t of [.8, 1.15, 1.5, 1.85, 2.15]) S.smoke(G, -40, 92, S.q(t, t + .8), '#e8f2fa', 12); S.word('KSSSSHH', G, -H - 40, 1.1, '#bfe4ff', 21, .9); S.word(p.word || 'FROZEN!', G - 4, -h - 34, 2.52, '#bfe4ff', 27, .75); S.word('CLANG!', G + 40, -70, 3.42, '#ffffff', 24, .6); S.land(G + 40, 3.4, 80); if (p.say) S.say('A', p.say, 1.5, 1.1);
    } },
    /* The rim is in place, and so is the opponent. oop: caught in the air first; rev: with a full turn. */
    dunk: { dur: 4.1, ko: 2.3, hits: [[.35, 'block'], [.6, 'block'], [1.1, 'cast', 'wind'], [2.3, 'hit', 'smash', 'star'], [3.3, 'fall']], draw(S, p) {
      const col = p.color || '#ff8a2a', k = S.q(1.05, 2.2), rim = -146, rx = G + 4, on = S.o(.1, .5) * (1 - S.q(3.7, 4)), x = lerp(-G + 40 * S.e(.3, 1), G - 34, k), up = k < 1 ? 178 * Math.sin(k * 1.9) * .62 + 20 * k : 0, hang = S.on(2.3, 2.85), shake = hang ? Math.sin(S.s * 44) * 4 : 0, home = S.e(2.85, 3.3);
      const by = S.s < 1.05 ? -10 - 34 * Math.abs(Math.cos(S.s * 12)) : 0;
      S.box(G + 74, rim - 52, 9, 60, 2, '#e8ecf4', on); S.line([[G + 84, 2], [G + 84, rim]], 7, '#5a616e', on); S.box(G + 62, rim - 58 + shake, 12, 66, 2, '#f4f8ff', on); S.line([[rx - 26, rim + shake], [G + 64, rim + shake]], 6, '#ff5a2a', on); for (let j = 0; j < 5; j++) S.line([[rx - 22 + j * 11, rim + shake], [rx - 12 + j * 6, rim + 28 + shake + (hang ? 8 : 0)]], 2, '#ffffff', on);
      if (S.s < 1.05) S.att({ x: -G + 40 * S.e(.3, 1), pose: S.pose([[0, 'guard'], [.2, 'crouched'], [1, 'crouched']]) }); else if (S.s < 2.85) S.att({ x: x - 6 * S.q(2.2, 2.3), up: S.s < 2.3 ? up : Math.max(20, -rim - S.HA * .95), rot: p.rev && k < .9 ? TAU * S.e(1.2, 2.1) : 0, mid: p.rev ? 1 : 0, pose: hang ? 'armsUp' : S.s > 2.15 ? 'slam' : 'armsUp', noShadow: 1 }); else S.att({ x: lerp(G - 40, -G, home), up: 60 * (1 - home) * (1 - home), pose: S.s < 3.4 ? 'land' : 'roar' });
      const ball = (X, Y, r = 13) => ball0(S, X, Y, r, S.s * 9); if (p.oop && S.s < 1.75) { const q = S.q(.5, 1.75); ball(lerp(-240, -20, q), -70 - 130 * Math.sin(q * 2.1)); } else if (S.s < 1.05) ball(x + 26, by); else if (S.s < 2.3) ball(x + 14, -up - S.HA - 12); else { const q = S.q(2.3, 2.46), r = S.q(2.46, 3.3); ball(r > 0 ? G - 90 * r : G, r > 0 ? -S.HB * (1 - r) - 60 * pulse(r) - 12 * r : lerp(rim, -S.HB, q)); }
      if (S.s < 2.4) S.def({ x: G + 8, pose: S.pose([[0, 'dazed'], [.9, 'stand'], [1.5, 'armsUp'], [2.2, 'armsUp']]) }); else S.fall(G + 8, S.o(2.7, 3.3), { sy: 1 - .45 * pulse(S.q(2.4, 2.8)) });
      S.streaks(x - 20, -up - 50, 90, 70, col, S.on(1.15, 2.25) ? .9 : 0); S.burst(rx, rim, 120, S.q(2.3, 2.7), col, 17); S.flash(2.3, .12); S.word(p.word || 'POSTERIZED!', -34, rim - 20, 2.33, col, 25, .95); if (p.say) S.say('A', p.say, 3.25, .8); S.land(G + 8, 3.3);
    } },
    /* They try one shot of their own. They should not have. */
    swat: { dur: 3.9, ko: 2.15, hits: [[.5, 'block'], [1.4, 'cast', 'throw'], [1.72, 'hit', 'smash'], [2.15, 'hit', 'smash', 'star'], [3.3, 'fall']], draw(S, p) {
      const col = p.color || '#ff8a2a', near = S.e(1, 1.65), x = lerp(-G, G - 58, near) - (2 * G - 58) * S.e(3, 3.7), hop = 62 * pulse(S.q(1.35, 2)), hy = -S.HB - 40;
      S.att({ x, up: hop, pose: S.pose([[0, 'stand'], [.8, 'ready'], [1.4, 'armsUp'], [1.6, 'raise'], [1.74, 'cutDown', 'snap'], [2.2, 'stand'], [2.4, 'point'], [3, 'point'], [3.6, 'stand']]) });
      if (S.s < 2.15) S.def({ up: 26 * pulse(S.q(1.3, 1.95)), pose: S.pose([[0, 'dazed'], [.35, 'stand'], [.7, 'crouched'], [1.35, 'armsUp', 'snap'], [1.8, 'armsUp']]) }); else S.fall(G, S.o(2.2, 2.9));
      let X = G - 24, Y = -12 - 40 * Math.abs(Math.cos(S.s * 9)); if (S.s > .75) { X = G - 8; Y = lerp(-50, hy, S.e(.75, 1.4)); } if (S.s >= 1.72) { const q = S.q(1.72, 1.94), r = S.q(1.94, 2.15); X = r > 0 ? lerp(G + 130, G + 6, r) : lerp(G - 8, G + 130, q); Y = r > 0 ? lerp(-34, -S.HB * .8, r) : lerp(hy, -34, q); } if (S.s >= 2.15) { const q = S.q(2.15, 3.2); X = G - 190 * q; Y = -S.HB * .8 * (1 - q) - 70 * Math.abs(Math.cos(q * 8)) * (1 - q) - 13; }
      ball0(S, X, Y, 13, S.s * 11); S.text('for three...', G + 34, -S.HB - 66, 13, '#ffffff', S.on(.8, 1.6) ? .9 : 0); S.burst(G - 8, hy, 80, S.q(1.72, 2), '#ffffff', 13); S.word('SWAT!', -10, hy - 24, 1.74, '#ffffff', 21, .42); S.burst(G + 4, -S.HB * .8, 95, S.q(2.15, 2.5), col, 14); S.word(p.word || 'REJECTED!', G - 26, -S.HB - 46, 2.17, col, 27, .85);
      if (p.finger || p.say) S.say('A', p.say, 2.4, 1.1); S.land(G, 2.95);
    } },
    /* Left, right, left, and there go the ankles. */
    crossover: { dur: 4.2, ko: 2.15, hits: [[.4, 'block'], [.75, 'block'], [1.1, 'block'], [1.45, 'block'], [1.8, 'cast', 'wind'], [2.15, 'fall'], [2.6, 'cast', 'throw'], [3.45, 'hit', 'spell', 'star']], draw(S, p) {
      const col = p.color || '#ff8a2a', beat = S.q(.3, 1.9), side = Math.sin(beat * Math.PI * 5), near = S.e(.2, .8), back = S.e(2.2, 2.6), x = lerp(-G, G - 78, near) + 17 * side * S.on(.3, 2) - (G + 20) * back, fk = S.q(2.65, 3.45), hx = G + 60, hy = -150, on = S.o(2, 2.4) * (1 - S.q(3.9, 4.2));
      S.line([[hx + 34, 2], [hx + 34, hy]], 6, '#5a616e', on); S.box(hx + 22, hy - 44, 9, 54, 2, '#f4f8ff', on); S.line([[hx - 20, hy], [hx + 22, hy]], 5, '#ff5a2a', on); for (let j = 0; j < 4; j++) S.line([[hx - 17 + j * 11, hy], [hx - 9 + j * 6, hy + 24 + (S.on(3.45, 3.7) ? 9 : 0)]], 1.8, '#ffffff', on);
      if (S.on(.3, 2)) for (const g of [.1, .2]) S.att({ x: x - 26 * Math.cos(beat * Math.PI * 5) * g * 5, alpha: .25, pose: 'crouched', noShadow: 1 });
      S.att({ x, rot: .1 * side * S.on(.3, 2), up: 34 * pulse(S.q(2.5, 2.95)), pose: S.pose([[0, 'guard'], [.3, 'crouched'], [2, 'crouched'], [2.35, 'ready'], [2.6, 'armsUp', 'snap'], [3.1, 'armsUp'], [3.5, 'temple'], [3.9, 'stand']]) });
      if (S.s < 2.15) { const w = S.q(.5, 2.15); S.def({ x: G - 14 * side * w, rot: -.42 * side * w, pose: S.pose([[0, 'dazed'], [.5, 'ready'], [1.1, 'sway'], [1.45, 'reel'], [1.8, 'sway'], [2.1, 'reel']]) }); S.line([[G - 26, 2], [G - 14, -6], [G - 2, 2], [G + 10, -6], [G + 22, 2]], 3, '#ffffff', S.on(1.4, 2.15) ? .8 : 0); } else S.fall(G, S.o(2.15, 2.6));
      if (S.s < 2.65) ball0(S, S.s < 2 ? x + 22 * -side + 8 : x + 18, S.s < 2.2 ? -8 - 26 * Math.abs(Math.cos(beat * Math.PI * 5)) : lerp(-34, -S.HA - 20, S.e(2.2, 2.6)), 12, S.s * 9); else ball0(S, fk < 1 ? lerp(x + 18, hx, fk) : hx, fk < 1 ? lerp(-S.HA - 40, hy, fk) - 70 * pulse(fk) : lerp(hy, -12, S.q(3.45, 3.8) ** 2), 12, -S.s * 9);
      S.word('CRACK!', G + 40, -26, 1.98, '#ffffff', 17, .5); S.dizzy(G + 22, -26, S.on(2.7, 4.1) ? 1 : 0); S.word(p.word || 'ANKLES!', G - 20, -S.HB - 44, 2.17, col, 28, .85); S.word('SWISH', hx - 6, hy - 58, 3.46, '#8fd0ff', 18, .6); if (p.say) S.say('A', p.say, 3.4, .75); S.land(G, 2.55);
    } },
    /* From the parking lot, with no time left. hook: a hook shot; bank: off the glass. */
    buzzer: { dur: 4.3, ko: 3, hits: [[.4, 'block'], [.9, 'block'], [1.4, 'block'], [1.75, 'cast', 'throw'], [3, 'hit', 'smash', 'star'], [3.06, 'cast', 'sonic'], [3.7, 'fall']], draw(S, p) {
      const col = p.color || '#ff8a2a', left = Math.max(0, 3 - S.s), k = S.q(1.75, 3), x0 = -G + 14, y0 = -S.HA - 34, on = S.o(.1, .4) * (1 - S.q(3.7, 4.1)), slow = 1 - .5 * S.on(1.8, 2.95);
      S.fill('#05060f', .5 * S.e(.2, .7) * (1 - S.e(3.3, 3.8))); S.box(-46, -176, 92, 30, 5, '#15151c', on, '#5a616e'); S.text('0:0' + left.toFixed(1), 0, -160, 19, left > 0 ? '#ff5a4b' : S.s % .3 < .15 ? '#ff5a4b' : '#5a1a14', on, null);
      S.att({ up: 40 * pulse(S.q(1.45, 2.1)), pose: S.pose([[0, 'guard'], [.3, 'crouched'], [1.3, 'crouched'], [1.72, p.hook ? 'raise' : 'armsUp', 'snap'], [2.6, p.hook ? 'raise' : 'lift'], [3.1, 'fist', 'snap'], [3.9, 'stand']]) });
      if (S.s < 3) S.def({ pose: S.pose([[0, 'dazed'], [1, 'stand'], [1.8, 'temple'], [2.5, 'stand'], [2.8, 'armsUp']]) }); else S.fall(G, S.o(3.1, 3.7), { sy: 1 - .4 * pulse(S.q(3, 3.3)) });
      const px = q => p.bank ? (q < .75 ? lerp(x0, G + 74, q / .75) : lerp(G + 74, G, (q - .75) / .25)) : lerp(x0, G, q), py = q => lerp(y0, -S.HB, q) - (p.hook ? 78 : 62) * Math.sin(q * Math.PI);
      if (p.bank) S.box(G + 86, -190, 9, 76, 2, '#f4f8ff', on); if (S.s < 1.72) ball0(S, -G + 24, S.s < 1.2 ? -10 - 34 * Math.abs(Math.cos(S.s * 6.3)) : lerp(-40, y0, S.e(1.2, 1.7)), 13, S.s * 8); else if (S.s < 3) { for (let j = 9; j > 0; j--) S.dot(px(Math.max(0, k - j * .03)), py(Math.max(0, k - j * .03)), 12 - j, col, .3); S.glow(px(k), py(k), 40, col, .8); ball0(S, px(k), py(k), 13, -S.s * 12 * slow); } else { const q = S.q(3, 3.9); ball0(S, G - 110 * q, -S.HB * (1 - q) - 60 * pulse(q) - 13 * q, 13, -S.s * 9); }
      S.burst(G, -S.HB, 110, S.q(3, 3.4), col, 16); S.word('BZZZZT!', -40, -130, 3.05, '#ff5a4b', 20, .75); S.word(p.word || 'BANG!', G - 14, -S.HB - 40, 3.02, col, 29, .85); if (p.say) S.say('A', p.say, .4, 1); for (let j = 0; j < 22; j++) { const q = S.q(3.05 + S.hash(j) * .3, 4.2); if (q > 0 && q < 1) S.shape([[0, 0], [6, 2], [5, 7]].map(v => [-190 + j * 18 + v[0] + 9 * Math.sin(S.s * 5 + j), -200 + 210 * q + v[1]]), ['#ff5a4b', '#ffd23f', '#58b8ff', '#5dff7a'][j % 4], 1 - q, null); } S.land(G, 3.7);
    } },
    /* The coach draws it up, and it goes exactly like that. */
    playbook: { dur: 4.6, ko: 3, hits: [[.3, 'cast', 'sonic'], [.9, 'block'], [1.2, 'block'], [1.5, 'block'], [2.4, 'cast', 'wind'], [2.7, 'hit', 'smash'], [2.85, 'hit', 'smash'], [3, 'hit', 'smash', 'star'], [4.1, 'fall']], draw(S, p) {
      const col = p.color || '#ffb347', b = S.o(.35, .7) * (1 - S.q(2.1, 2.4)), n = 5, run = (j) => { const q = S.q(2.15 + j * .1, 2.72 + j * .1); return [lerp(-G - 150 - j * 24, G - 14, q * q), -4, q]; };
      S.att({ pose: S.pose([[0, 'guard'], [.25, 'call', 'snap'], [.8, 'point'], [1.7, 'point'], [2.1, 'call', 'snap'], [2.9, 'fist'], [3.6, 'stand']]) }); S.word('TWEET!', -G + 30, -S.HA - 28, .28, '#ffffff', 17, .45);
      if (b > 0) { const X = -6, Y = -128, L = (pts, t, c2) => { const q = S.q(t, t + .35); if (q <= 0) return; const m = pts.length - 1, e = q * m, out2 = pts.slice(0, Math.floor(e) + 1); if (e < m) { const i = Math.floor(e); out2.push([lerp(pts[i][0], pts[i + 1][0], e - i), lerp(pts[i][1], pts[i + 1][1], e - i)]); } S.line(out2.map(v => [X + v[0], Y + v[1]]), 3, c2, b); }; S.box(X - 84, Y - 54, 168, 108, 7, '#f8f6ee', b, '#8a5a30'); S.oval(X + 56, Y, 22, 30, null, b, '#c9b8a0', 2); for (const [i, v] of [[-58, -32], [-62, 6], [-50, 36], [-18, -14], [-14, 26]].entries()) S.oval(X + v[0], Y + v[1], 7, 7, null, b * S.q(.7 + i * .06, .8 + i * .06), '#2a5ad0', 3); for (const d of [-7, 7]) S.line([[X + 50 + d, Y - 7], [X + 50 - d, Y + 7]], 4, '#e0302a', b); L([[-50, -32], [-10, -42], [36, -8]], .95, '#2a5ad0'); L([[-54, 6], [0, 6], [36, 0]], 1.25, '#2a5ad0'); L([[-42, 36], [4, 44], [38, 10]], 1.55, '#2a5ad0'); S.text(p.card || 'THIS ONE', X + 6, Y - 43, 9, '#5a4030', b, null); }
      if (S.s < 3) { const j = pulse(S.q(2.7, 2.85)) + pulse(S.q(2.85, 3)); S.def({ x: G + 8 * j, rot: .2 * j, pose: S.pose([[0, 'dazed'], [.9, 'temple'], [1.9, 'stand'], [2.3, 'armsUp'], [2.7, 'reel', 'snap']]) }); } else S.away(3, 4.2);
      for (let j = 0; j < n; j++) { const [x, , q] = run(j); if (q > 0 && S.s < 3.7) { const X = x + 560 * Math.max(0, S.s - 2.72 - j * .1), h = -42 + 5 * Math.abs(Math.sin(S.s * 18 + j)) * -1; if (X < 420) { for (const d of [0, 1]) S.line([[X, h + 26], [X + 14 * Math.sin(S.s * 20 + j + d * Math.PI), -1]], 6, '#0c0c12'); S.box(X - 11, h - 2, 22, 30, 6, j % 2 ? col : p.trim || '#f4f8ff'); S.text(String([23, 7, 33, 11, 5][j]), X, h + 11, 11, '#15151c', 1, null); S.oval(X, h - 14, 12, 12, '#ffd23f', 1, '#0c0c12'); S.dot(X + 4, h - 15, 1.8, '#0c0c12'); S.dot(X + 9, h - 15, 1.8, '#0c0c12'); } } }
      for (const t of [2.7, 2.85, 3]) S.burst(G - 12, chest(S), t === 3 ? 120 : 60, S.q(t, t + .3), '#ffffff', 13); S.smoke(G - 20, 0, 70, S.q(2.7, 3.5)); S.word(p.word || 'EXECUTED!', G - 20, -S.HB - 48, 3.02, col, 27, .9); if (p.say) S.say('A', p.say, 1.95, .95);
    } },
    /* A finger in the barrel, and they do the rest themselves. */
    backfire: { dur: 4.3, ko: 2.7, hits: [[.5, 'block'], [1.2, 'block'], [1.6, 'cast', 'grip'], [2.7, 'hit', 'gun', 'explosion'], [3.8, 'fall']], draw(S, p) {
      const near = S.e(.75, 1.15), x = lerp(-G, G - 92, near) - (2 * G - 92) * S.e(3, 3.6), bend = S.e(1.35, 1.9), gx = G - 18, gy = -S.HB * .5, shot = S.s >= 2.7, up = S.o(.35, .6), shut = S.s < 3.9;
      S.att({ x, pose: S.pose([[0, 'stand'], [.6, 'temple'], [1.15, 'point', 'snap'], [1.9, 'lift'], [2.1, 'temple'], [2.62, 'duck', 'snap'], [3, 'stand']]) });
      if (S.s < 3.15) S.def({ pose: S.s < 2.7 ? S.pose([[0, 'dazed'], [.4, 'aim'], [2.7, 'aim']]) : 'limp', tint: shot ? 'burnt' : null }); else S.fall(G, S.o(3.3, 3.8), { tint: 'burnt' });
      if (up > 0 && shut && S.s < 3.2) { const pts = [[gx + 24, gy + 3], [gx - 14, gy], [lerp(gx - 52, gx - 40, bend), lerp(gy, gy - 26, bend)], [lerp(gx - 66, gx - 18, bend), lerp(gy, gy - 42, bend)], [lerp(gx - 70, gx + 6, bend), lerp(gy, gy - S.HB * .3 + 2, bend)]]; S.line(pts, 13 * up, '#0c0c12'); S.line(pts, 9 * up, '#8d95a3'); S.line([pts[0], [gx + 2, gy + 1]], 13 * up, '#8a5a30'); if (shot) for (let j = 0; j < 6; j++) S.line([pts[4], [pts[4][0] + Math.cos(j * 1.05) * 17, pts[4][1] + Math.sin(j * 1.05) * 17]], 5, '#8d95a3'); }
      if (p.sign) { const q = S.o(.75, 1) * (1 - S.q(2.7, 2.9)); S.box(-52, -178, 120, 34, 3, '#f8f6ee', q, '#8a5a30'); S.text(p.sign, 8, -160, 13, '#d63a34', q, null); }
      S.say('B', p.foesay || 'Hold still!', .45, .8); S.say('A', p.say, 1.95, .7); S.boom(G - 6, -S.HB * .8, 95, 2.7, .8); S.flash(2.7, .16); S.smoke(G, -S.HB, 60, S.q(2.9, 3.8), '#4a4a52', 9); if (S.on(2.9, 3.4)) for (const d of [-8, 8]) S.dot(G - 6 + d, -S.HB * .72, 4, '#ffffff'); S.word(p.word || 'KABLAM!', G - 30, -S.HB - 50, 2.73, '#ff8a2a', 30, .85); S.land(G, 3.8);
    } },
    /* One pie. Then a rather larger pie. tomato: vegetables, from the balcony. */
    pie: { dur: 4, ko: 2.5, hits: [[.5, 'cast', 'throw'], [.9, 'hit', 'water'], [1.2, 'hit', 'water'], [1.5, 'hit', 'water'], [2.5, 'hit', 'water', 'star'], [3.4, 'fall']], draw(S, p) {
      const col = p.color || (p.tomato ? '#e0402c' : '#fff6e0'), hits = [.9, 1.2, 1.5], face = [-S.HB * .74, -S.HB * .5, -S.HB * .74], thing = (x, y, z, r) => { if (p.tomato) { S.oval(x, y, 11 * z, 10 * z, '#e0402c', 1, '#0c0c12'); S.star(x, y - 8 * z, 6 * z, '#4a9a4a', 1); } else { const c = S.c; c.save(); c.translate(x, y); c.rotate(r); S.shape([[-20, 4], [20, 4], [14, 13], [-14, 13]].map(q => [q[0] * z, q[1] * z]), '#c98a4a'); S.oval(0, 2 * z, 21 * z, 8 * z, col, 1, '#0c0c12'); S.dot(0, -7 * z, 6 * z, col); S.dot(0, -12 * z, 4 * z, '#e0302a'); c.restore(); } }, big = S.q(2.1, 2.5);
      S.att({ pose: S.pose([[0, 'guard'], [.45, 'windup'], [.65, 'toss', 'snap'], [.8, 'windup'], [.95, 'toss', 'snap'], [1.1, 'windup'], [1.25, 'toss', 'snap'], [1.6, 'stand'], [1.85, 'lift'], [2.12, 'toss', 'snap'], [3, 'stand']]) });
      const j = hits.reduce((v, t) => v + pulse(S.q(t, t + .22)), 0); if (S.s < 2.5) S.def({ x: G + 7 * j, rot: .16 * j, pose: S.pose([[0, 'dazed'], [.8, 'stand'], [.9, 'reel', 'snap'], [1.15, 'temple'], [1.2, 'reel', 'snap'], [1.5, 'limp', 'snap'], [2, 'temple'], [2.3, 'armsUp']]) }); else S.fall(G, S.o(2.7, 3.4));
      hits.forEach((t, i) => { const k = S.q(t - .32, t); if (k > 0 && k < 1) thing(lerp(-G + 28, G - 8, k), lerp(-60, face[i], k) - 38 * pulse(k), 1, -k * 1.4); if (S.s >= t && S.s < 2.6) { S.dot(G - 5 + i * 3, face[i], 14, col, .95); for (let d = 0; d < 4; d++) S.dot(G - 12 + d * 7, face[i] + 9 + 12 * S.q(t, t + 1.2) * S.hash(d + i), 4, col, .95); } S.shards(G - 8, face[i], 55, S.q(t, t + .4), col, 8, 5); });
      if (big > 0 && big < 1) thing(lerp(-G + 10, G, big), lerp(-S.HA - 60, -S.HB * .6, big) - 50 * pulse(big), 1 + 2.4 * S.o(1.75, 2.1), -big * 1.2); else if (S.on(1.75, 2.12)) thing(-G + 6, -S.HA - 48, 1 + 2.4 * S.o(1.75, 2.1), 0);
      S.shards(G, -S.HB * .6, 150, S.q(2.5, 3.2), col, 24, 10); if (S.s >= 2.5) for (let d = 0; d < 9; d++) S.oval(G - 44 + d * 13, 0, 11, 4, col, 1 - S.q(3.6, 4)); S.word(p.word || 'SPLAT!', G - 10, -S.HB - 46, 2.52, p.tomato ? '#e0402c' : '#ff8fc8', 31, .85); if (p.say) S.say('A', p.say, 2.75, 1.05); S.land(G, 3.4);
    } },
    /* The act is over. Somebody get the hook. */
    hook: { dur: 4.2, ko: 2.7, hits: [[.3, 'cast', 'light'], [1, 'block'], [1.6, 'cast', 'whip'], [2.1, 'hit', 'grip'], [2.7, 'hit', 'smash'], [3.7, 'fall']], draw(S, p) {
      const col = p.color || '#a8222c', on = S.o(.1, .5) * (1 - S.q(3.3, 3.8)), reach = S.o(1.6, 2.1), pull = S.q(2.2, 2.7) ** 2, x = G + 230 * pull, hx = lerp(G + 330, G + 22, reach) + 230 * pull, y = -S.HB * .55, beat = Math.sin(S.s * 12);
      S.fill('#0a0508', .7 * on); for (const d of [-1, 1]) for (let j = 0; j < 4; j++) S.box(d < 0 ? -330 + j * 34 : 210 + j * 34, -230, 34, 240, 3, j % 2 ? col : p.dark || '#7a141c', on); for (let j = 0; j < 9; j++) S.oval(-176 + j * 44, -204, 25, 17, j % 2 ? col : p.dark || '#7a141c', on, '#0c0c12');
      const c = S.c; if (on > 0) S.shape([[G - 12, -220], [G + 12, -220], [G + 52, 4], [G - 52, 4]], '#fff6c9', .2 * on, null); S.oval(G, 2, 54, 11, '#fff6c9', .3 * on);
      S.att({ pose: S.pose([[0, 'guard'], [.4, 'temple'], [1.1, 'stand'], [1.5, 'call', 'snap'], [2.2, 'point'], [2.8, 'armsUp'], [3.7, 'stand']]) });
      if (S.s < 1.6) S.def({ rot: .13 * beat * S.on(.4, 1.6), up: 5 * Math.abs(beat), pose: beat > 0 ? 'armsUp' : 'point' }); else if (S.s < 2.72) S.def({ x, rot: .5 * pull, pose: S.pose([[1.6, 'stand'], [2.1, 'clutch', 'snap'], [2.3, 'reel']]) }); else if (S.s > 3.1) { const q = S.q(3.1, 3.7); S.def({ x: lerp(G + 230, G + 10, q), up: 90 * pulse(q) + 9 * q, rot: 1.45 - 7 * (1 - q), pose: 'fallen' }); }
      if (S.on(1.6, 2.72)) { S.line([[hx + 420, y + 10], [hx, y + 6], [hx - 26, y + 2], [hx - 34, y - 16], [hx - 20, y - 26]], 11, '#0c0c12'); S.line([[hx + 420, y + 10], [hx, y + 6], [hx - 26, y + 2], [hx - 34, y - 16], [hx - 20, y - 26]], 7, '#f4f4f4'); for (let j = 0; j < 9; j++) S.line([[hx + 24 + j * 40, y + 6], [hx + 36 + j * 40, y + 8]], 7, '#d63a34'); }
      for (const [i, w] of (p.boo || 'BOO!,NEXT!,OFF!').split(',').entries()) S.word(w, -90 + i * 74, -96 - 26 * (i % 2), .7 + i * .28, '#ffffff', 15, .6); S.word('YOINK!', G - 6, -S.HB - 26, 2.22, '#ffd23f', 20, .5); S.word('CRASH!', G + 30, -90, 2.72, '#ffffff', 25, .6); S.shards(G + 110, -40, 90, S.q(2.72, 3.4), ['#8a5a30', '#f4f4f4'], 13, 9); if (p.say) S.say('A', p.say, 2.75, 1.1); S.land(G + 10, 3.7);
    } },
    /* What? It is evolving! */
    evolve: { dur: 4.4, ko: 3, hits: [[.4, 'cast', 'light'], [.9, 'cast', 'spell'], [1.4, 'cast', 'spell'], [1.9, 'cast', 'light'], [3, 'hit', 'smash', 'star'], [4, 'fall']], draw(S, p) {
      const col = p.color || '#bfe9ff', big = p.size || 2.1, k = S.q(.5, 1.95), flick = Math.sin(k * k * 60) > 0, grown = S.on(1.95, 3.7), z = S.s < .5 ? 1 : S.s < 1.95 ? (flick ? lerp(1, big, k) : 1) : lerp(big, 1, S.e(3.5, 3.9)), lunge = S.q(2.6, 3) ** 2, x = lerp(-G, G - 54 * Math.min(1.5, big) * .8, lunge) - (2 * G - 54 * Math.min(1.5, big) * .8) * S.e(3.2, 3.7);
      S.fill('#0a1430', .75 * S.e(.2, .7) * (1 - S.e(1.95, 2.3))); if (S.on(.5, 2.1)) for (let j = 0; j < 14; j++) { const a = j / 14 * TAU + S.s * .8; S.line([[-G + Math.cos(a) * 60, -50 + Math.sin(a) * 60], [-G + Math.cos(a) * (130 + 60 * k), -50 + Math.sin(a) * (130 + 60 * k)]], 5, col, .4); }
      S.glow(-G, -50, 60 + 90 * k, col, S.on(.3, 2.1) ? .8 : 0); S.att({ x, sx: z, sy: z, up: S.on(2.35, 3) ? 34 * pulse(S.q(2.4, 3)) : 0, tint: S.on(.5, 1.95) ? 'white' : null, pose: S.pose([[0, 'guard'], [.5, 'stand'], [1.95, 'armsUp', 'snap'], [2.3, 'roar'], [2.6, 'windup'], [3, p.pose || 'slam', 'snap'], [3.5, 'stand']]) });
      if (S.s < 3) S.def({ pose: S.pose([[0, 'dazed'], [.7, 'stand'], [1.3, 'block'], [2, 'reel', 'snap'], [2.5, 'armsUp']]) }); else S.away(3, 4.15); S.text('!?', G, -S.HB - 22, 26, '#ffffff', S.on(2, 2.6) ? 1 : 0);
      S.flash(1.95, .3, '#ffffff', .95); S.burst(-G, -60, 150, S.q(1.95, 2.4), col, 20); S.burst(G - 8, chest(S), 130, S.q(3, 3.4), '#ffffff', 18); S.text(p.name || 'What? It is evolving!', 0, -186, 14, '#ffffff', S.on(.45, 1.9) ? 1 : 0); S.word(p.word || 'WHAM!', G - 12, -S.HB - 46, 3.02, p.trim || '#ffd23f', 31, .85); if (p.say) S.say('A', p.say, 2, .7); S.land(-G + 10, 2.02, 70);
    } },
    /* A pose, a coloured explosion for no reason at all, and then something fifty meters tall. */
    megazord: { dur: 5, ko: 3.55, hits: [[.35, 'cast', 'light'], [.95, 'cast', 'missile'], [1.6, 'hit', 'stomp', 'rocks'], [2.1, 'hit', 'stomp', 'rocks'], [2.8, 'cast', 'light'], [3.55, 'hit', 'saber', 'explosion'], [4.75, 'fall']], draw(S, p) {
      const col = p.color || '#e0302a', trim = p.trim || '#ffd23f', on = S.o(1.35, 1.9) * (1 - S.q(4.3, 4.7)), rise = (1 - S.o(1.35, 1.9)) * 260 + 260 * S.q(4.3, 4.7), X = -34, step = pulse(S.q(1.6, 1.8)) + pulse(S.q(2.1, 2.3)), sw = S.s < 3.35 ? -1.95 + .1 * Math.sin(S.s * 9) : lerp(-1.95, .62, S.q(3.35, 3.55) ** 2), Y = v => v + rise - 5 * step, c = S.c;
      S.fill('#1a0f2a', .6 * on); S.att({ pose: S.pose([[0, 'guard'], [.25, 'circle'], [.55, 'cross'], [.9, 'star', 'snap'], [1.35, 'raise'], [3.3, 'raise'], [3.5, 'cutDown', 'snap'], [4.3, 'stand']]) }); S.boom(-G - 26, -30, 90, .92, .7, col); S.boom(-G + 24, -20, 60, .98, .6, trim);
      if (on > 0) { // legs, body, chest plate, head, sword
        for (const d of [-1, 1]) { S.box(X + d * 23 - 16, Y(-58), 32, 60, 3, d < 0 ? '#3a5ad0' : '#ffd23f', on); S.box(X + d * 23 - 20, Y(-10), 40, 12, 2, '#5a616e', on); } S.box(X - 42, Y(-138), 84, 82, 5, col, on); S.box(X - 28, Y(-128), 56, 34, 3, trim, on); S.shape([[X, Y(-124)], [X + 18, Y(-111)], [X, Y(-98)], [X - 18, Y(-111)]], '#f4f8ff', on); S.box(X - 60, Y(-140), 22, 62, 5, '#15151c', on);
        S.box(X - 17, Y(-172), 34, 34, 4, '#8d95a3', on); S.box(X - 10, Y(-160), 28, 8, 1, '#5dff7a', on); S.shape([[X - 16, Y(-170)], [X - 34, Y(-194)], [X - 6, Y(-174)]], trim, on); S.shape([[X + 16, Y(-170)], [X + 34, Y(-194)], [X + 6, Y(-174)]], trim, on);
        const sx = X + 44, sy = Y(-122), ex = sx + Math.cos(sw + .5) * 34, ey = sy + Math.sin(sw + .5) * 34; S.line([[sx, sy], [ex, ey]], 21, '#0c0c12', on); S.line([[sx, sy], [ex, ey]], 16, '#15151c', on); c.save(); c.translate(ex, ey); c.rotate(sw); S.box(-6, -14, 9, 28, 2, trim, on); S.shape([[4, -8], [104, -6], [122, 0], [104, 6], [4, 8]], '#e8f0fa', on); S.line([[8, 0], [108, 0]], 3, S.on(2.8, 3.6) ? col : '#b8c4d4', on); c.restore(); if (S.on(2.7, 3.55)) S.glow(ex + Math.cos(sw) * 80, ey + Math.sin(sw) * 80, 70, col, S.e(2.7, 3.2) * on);
      }
      S.slash(X + 40, -110, 130, -1.9, .7, S.q(3.36, 3.72), col, 26); if (S.s < 3.55) S.def({ x: G + 14 * S.e(1.4, 2), up: 7 * step, pose: S.pose([[0, 'dazed'], [.95, 'block'], [1.4, 'stand'], [1.8, 'reel'], [2.4, 'armsUp']]) }); else S.away(3.55, 4.85, { tint: 'burnt' }); S.text('...', G + 14, -S.HB - 20, 26, '#ffffff', S.on(2, 2.6) ? 1 : 0);
      for (const t of [1.6, 2.1]) S.land(X, t, 90); S.boom(G, -40, 130, 3.55, .95, col); S.flash(3.55, .2); S.word(p.word || 'FINAL STRIKE!', G - 40, -S.HB - 52, 3.58, col, 25, .95); S.say('A', p.say, .05, .85);
    } },
    /* Does not look back. Nobody cool ever looks back. */
    coolwalk: { dur: 4.3, ko: 2.35, hits: [[.45, 'cast', 'throw'], [1.1, 'block'], [1.6, 'block'], [2.35, 'hit', 'missile', 'explosion'], [2.7, 'hit', 'missile', 'explosion'], [4, 'fall']], draw(S, p) {
      const k = S.q(.45, .95), walk = S.on(1.05, 3.85), x = -G - 46 * S.q(1.05, 3.6), st = S.s * 7, col = p.color || '#ff9a3c', out2 = S.s >= 2.35;
      if (out2) S.fill('#ff7a1a', .35 * (1 - S.q(2.35, 3.6))); S.boom(G, -46, 150, 2.35, 1.1, col); S.boom(G + 60, -80, 110, 2.6, 1, col); S.boom(G - 40, -20, 100, 2.75, .9, '#ff5a2a'); S.fire(G, 0, 170, 130, S.e(2.4, 2.6) * (1 - S.q(3.5, 4)));
      if (S.s < 2.35) { S.def({ pose: S.pose([[0, 'dazed'], [.95, 'stand'], [1.3, 'duck'], [1.8, 'duck'], [2.1, 'armsUp']]) }); if (k > 0) { const X = lerp(-G + 28, G - 32, k), Y = k < 1 ? lerp(-56, -8, k) - 52 * pulse(k) : -8; S.oval(X, Y, 8, 10, '#4a5a3a', 1, '#0c0c12'); S.box(X - 3, Y - 15, 6, 6, 1, '#8d95a3'); if (Math.sin(S.s * S.s * 14) > 0) S.glow(X, Y - 8, 20, '#ff3b2a', 1); } S.text('uh-oh', G + 6, -S.HB - 18, 14, '#ffffff', S.on(1.2, 2.2) ? .9 : 0); S.word('BEEP', G - 34, -40, 1.1, '#ff5a4b', 12, .3); S.word('BEEP', G - 34, -40, 1.6, '#ff5a4b', 13, .3); S.word('BEEP', G - 34, -40, 1.95, '#ff5a4b', 14, .3); } else S.away(2.35, 4.1, { tint: 'burnt' });
      // Turned away, into the camera's light, in no hurry whatsoever.
      if (S.s < 1.05) S.att({ pose: S.pose([[0, 'guard'], [.3, 'windup'], [.48, 'toss', 'snap'], [.95, 'stand']]) }); else S.att({ x, face: S.s < 3.8 ? -1 : 1, up: walk ? 3 * Math.abs(Math.sin(st)) : 0, pose: MOVES.mix(P.stand, P.ready, walk ? .5 + .5 * Math.sin(st) : 0) });
      if (S.on(1.2, 3.8)) { const hy = -S.HA * .74; S.box(x - 24, hy - 5, 22, 9, 3, '#0c0c12', S.o(1.2, 1.4)); S.box(x + 1, hy - 5, 16, 9, 3, '#0c0c12', S.o(1.2, 1.4)); S.line([[x - 4, hy - 2], [x + 3, hy - 2]], 2.4, '#0c0c12', S.o(1.2, 1.4)); S.line([[x - 20, hy - 2], [x - 14, hy - 2]], 1.6, '#ffffff', .8); }
      for (let j = 0; j < 14; j++) { const q = S.q(2.4 + S.hash(j) * .4, 3.8); if (q > 0 && q < 1) S.dot(G - 330 * q * S.hash(j + 3), -60 - 130 * Math.sin(q * 2.8) * S.hash(j + 6), 4 * (1 - q) + 1, '#ffb02e'); } S.flash(2.35, .16); S.word(p.word || 'KABOOM!', G - 20, -S.HB - 50, 2.38, col, 33, .95); if (p.say) S.say('A', p.say, 2.75, 1.05);
    } },
    /* A tunnel, painted on. It works for some people. */
    tunnel: { dur: 4.4, ko: 2.9, hits: [[.4, 'cast', 'water'], [.7, 'cast', 'water'], [1.6, 'cast', 'wind'], [2.35, 'cast', 'sonic'], [2.9, 'hit', 'stomp', 'rocks'], [4, 'fall']], draw(S, p) {
      const w = S.q(.3, 1), tx = 4, on = S.o(.15, .4) * (1 - S.q(3.6, 4)), light = S.e(2.1, 2.9), t = S.q(2.7, 3.35), X = lerp(20, 520, t), slip = S.e(1.2, 1.6);
      S.shape([[tx - 58, 3], [tx - 64, -90], [tx - 40, -160], [tx + 22, -172], [tx + 58, -120], [tx + 62, 3]], p.color || '#b8784a', on, '#0c0c12', 3); if (w > 0) { S.shape([[tx - 34, 2], ...[0, 1, 2, 3, 4, 5, 6].map(j => [tx - Math.cos(j / 6 * Math.PI) * 34, -62 - Math.sin(j / 6 * Math.PI) * 42 * w]), [tx + 34, 2]], '#0c0c12', on * w, '#5a3a24'); S.line([[tx - 12, 2], [tx - 3, -40]], 2.4, '#ffffff', on * w); S.line([[tx + 12, 2], [tx + 3, -40]], 2.4, '#ffffff', on * w); }
      if (light > 0 && S.s < 3) { S.glow(tx, -52, 20 + 60 * light, '#fff6a8', light); S.dot(tx, -52, 4 + 16 * light, '#ffffff'); }
      S.att({ x: S.s < 1.2 ? lerp(-G, -64, S.e(0, .3)) : lerp(-64, -G - 8, slip), pose: S.pose([[0, 'guard'], [.35, 'raise'], [.55, 'cutDown'], [.75, 'raise'], [.95, 'cutUp'], [1.3, 'stand'], [1.7, 'temple'], [2.9, 'armsUp'], [3.7, 'stand']]) });
      if (S.s < 2.9) S.def({ x: G + 26 - 28 * S.e(1.5, 2.1), face: 1, pose: S.pose([[0, 'dazed'], [1.1, 'temple'], [1.6, 'ready'], [2.1, 'stand'], [2.5, 'armsUp', 'snap']]) }); else S.away(2.9, 4.15);
      if (S.on(2.7, 3.35)) { const c = S.c; c.save(); c.beginPath(); c.rect(tx, -500, 1200, 503); c.clip(); RIDE.train(S, X); c.restore(); S.streaks(X - 100, -50, 160, 80, '#ffffff', 1); }
      S.text('?', G, -S.HB - 20, 24, '#ffffff', S.on(1.1, 1.7) ? 1 : 0); S.word('CHOO CHOO!', tx, -138, 2.3, '#ffffff', 18, .55); S.burst(G - 6, chest(S), 130, S.q(2.9, 3.3), '#ffffff', 18); S.word(p.word || 'WHAM!', G - 4, -S.HB - 48, 2.92, '#ffd23f', 32, .85); if (p.say) S.say('A', p.say, 3.05, 1);
    } },
    /* But nothing happened. And then something did. */
    splash: { dur: 4.7, ko: 3.4, hits: [[.4, 'hit', 'water'], [.85, 'hit', 'water'], [1.3, 'hit', 'water'], [2.4, 'cast', 'water'], [3.4, 'hit', 'water', 'star'], [4.3, 'fall']], draw(S, p) {
      const col = p.color || '#3f8ae0', hop = S.s < 1.75 ? Math.abs(Math.sin(S.s / .45 * Math.PI)) : 0, rise = S.o(2.3, 2.75), snap = S.q(3.1, 3.4) ** 2, gone = S.e(3.75, 4.2);
      S.att({ up: 34 * hop, rot: S.s < 1.75 ? 1.2 * Math.sin(S.s * 7) : 0, mid: 1, pose: S.s < 1.75 ? 'star' : S.s < 2.3 ? 'limp' : 'armsUp' }); for (const t of [.45, .9, 1.35]) { S.smoke(-G, 0, 36, S.q(t, t + .4), '#8fc8f0', 7); S.word('splish', -G + 34, -70, t, '#8fc8f0', 13, .32); }
      S.box(-78, -196, 156, 26, 6, '#f8f6ee', S.on(1.5, 2.4) ? 1 : 0, '#3a4a6a'); S.text('But nothing happened!', 0, -183, 12.5, '#15151c', S.on(1.5, 2.4) ? 1 : 0, null);
      if (S.on(2.3, 4.2)) { S.fill('#081428', .5 * rise * (1 - gone)); const x0 = -G - 8, y = 200 * (1 - rise) + 200 * gone, X = lerp(x0 + 20, G - 96, snap), Y = lerp(-150, -52, snap) + y; S.line([[x0 - 50, 20 + y], [x0 - 72, -60 + y], [x0 - 20, -110 + y], [X + 4, Y]], 46, '#0c0c12'); S.line([[x0 - 50, 20 + y], [x0 - 72, -60 + y], [x0 - 20, -110 + y], [X + 4, Y]], 39, col); S.line([[x0 - 44, 20 + y], [x0 - 60, -58 + y], [x0 - 14, -100 + y], [X + 6, Y + 8]], 12, '#ffe9b8'); jaws(S, X, Y, .78, S.s < 3.4 ? .9 : .15, 'dragon', col); }
      if (S.s < 3.4) S.def({ pose: S.pose([[0, 'dazed'], [.7, 'stand'], [1.6, 'temple'], [2.4, 'reel', 'snap'], [2.8, 'armsUp']]) }); else S.away(3.4, 4.45); S.text('heh', G + 30, -S.HB - 12, 14, '#ffffff', S.on(.9, 2.1) ? .9 : 0);
      S.burst(G, chest(S), 130, S.q(3.4, 3.8), '#ffffff', 18); S.shards(G, -50, 140, S.q(3.4, 4.1), '#8fc8f0', 18, 8); S.word(p.word || 'CHOMP!', G - 10, -S.HB - 46, 3.42, col, 31, .85);
    } },
    /* A great glass drops over them, and the sand runs out. */
    hourglass: { dur: 4.5, ko: 3.3, hits: [[.4, 'cast', 'spell'], [.95, 'hit', 'stomp'], [1.5, 'cast', 'wind'], [3.3, 'hit', 'glass', 'star'], [4.1, 'fall']], draw(S, p) {
      const col = p.color || '#c9a2ff', drop = S.q(.55, .95) ** 2, y = -330 * (1 - drop), W = 52, T = S.HB + 118, mid = -T * .52, sand = S.q(1.2, 3.1), whole = S.on(.55, 3.3), shake = S.on(2.7, 3.3) ? 3 * Math.sin(S.s * 70) : 0, x = G + shake;
      S.fill('#1a1026', .35 * S.o(.2, .6) * (1 - S.q(3.4, 4)));
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'armsUp'], [.95, 'point', 'snap'], [2.6, 'point'], [3.1, 'drawPalm'], [3.3, 'palm', 'snap'], [3.9, 'stand']]) }); if (S.on(.2, 1)) S.glow(-G + 10, -S.HA - 14, 40 * S.o(.2, .6), col, .8);
      if (whole) S.shape([[x - W, y], [x - W, y - 16], [x - 9, y + mid], [x - W, y - T], [x + W, y - T], [x + 9, y + mid], [x + W, y - 16], [x + W, y]], '#dff2ff', .22, null);
      if (S.s < 3.3) S.def({ x: S.s < 1 ? G : x, pose: S.pose([[0, 'guard'], [.6, 'armsUp'], [1, 'reel', 'snap'], [1.5, 'armsUp'], [2.2, 'temple'], [2.9, 'dazed']]), sy: 1 - .5 * S.o(.95, 1.1) * (1 - S.o(1.1, 1.4)) }); else S.fall(G, S.q(3.45, 4.1));
      if (whole) {
        const left = 1 - sand, top = mid - (T + mid - 8) * left, half = 9 + (W - 13) * left; S.shape([[x - 7, y + mid - 2], [x - half, y + top], [x + half, y + top], [x + 7, y + mid - 2]], '#f0d489', left > .02 ? 1 : 0, null);
        if (S.on(1.2, 3.1)) S.line([[x, y + mid], [x, y - 8]], 4, '#f0d489'); S.shape([[x - W + 5, y - 2], [x - W * .5, y - 10 - 34 * sand], [x, y - 14 - (S.HB * .72) * sand], [x + W * .5, y - 10 - 34 * sand], [x + W - 5, y - 2]], '#f0d489', sand > 0 ? .95 : 0, null);
        S.shape([[x - W, y], [x - W, y - 16], [x - 9, y + mid], [x - W, y - T], [x + W, y - T], [x + 9, y + mid], [x + W, y - 16], [x + W, y]], null, 1, '#eaf6ff', 4); for (const yy of [0, -T]) S.box(x - W - 9, y + yy - 10, W * 2 + 18, 14, 4, col);
        for (const d of [-1, 1]) S.line([[x + d * (W + 3), y - 6], [x + d * (W + 3), y - T]], 5, col);
        if (S.s > 2.6) S.line([[x - 30, y - 40], [x - 12, y - 58], [x - 20, y - 74], [x + 8, y - 92]], 2.4, '#ffffff', S.q(2.6, 2.9));
      }
      S.land(G, .95, 70); S.word('tick', G - 78, -150, 1.6, col, 15, .4); S.word('tock', G + 82, -150, 2.2, col, 15, .4); S.flash(3.3, .16, '#ffffff', .7); S.shards(G, -90, 150, S.q(3.3, 4.2), '#dff2ff', 26, 11); S.smoke(G, -6, 90, S.q(3.3, 4), '#f0d489', 13); S.word('CRASH!', G, -S.HB - 50, 3.32, col, 32, .85);
    } },
    /* Two great wheels that need something to turn on. */
    cogs: { dur: 4.4, ko: 2.7, hits: [[.35, 'cast', 'metal'], [1, 'hit', 'stomp'], [1.6, 'hit', 'metal'], [2.1, 'hit', 'metal'], [2.7, 'hit', 'metal', 'star'], [4, 'fall']], draw(S, p) {
      const col = p.color || '#ffc24a', drop = S.q(.5, 1) ** 2, near = S.e(1.1, 1.6), leave = S.e(3.1, 3.8), r = 62, turn = S.s < 1.1 ? 0 : (S.s - 1.1) * 4.2, gap = lerp(150, 74, near) + 210 * leave, squeeze = S.q(1.5, 2.7) * (S.s < 3.1 ? 1 : 0), jig = S.on(1.6, 2.7) ? 4 * Math.sin(S.s * 60) : 0;
      const cog = (x, y, a, c1) => { const pts = []; for (let j = 0; j < 40; j++) { const an = a + j / 40 * Math.PI * 2, q = j % 4 < 2 ? r : r * .8; pts.push([x + Math.cos(an) * q, y + Math.sin(an) * q]); } S.shape(pts, c1, 1, '#0c0c12', 3); S.oval(x, y, r * .5, r * .5, '#5a4a30', 1, '#0c0c12', 3); for (let j = 0; j < 4; j++) S.line([[x, y], [x + Math.cos(a + j * Math.PI / 2) * r * .48, y + Math.sin(a + j * Math.PI / 2) * r * .48]], 7, c1); S.oval(x, y, 10, 10, '#e8e0cc', 1, '#0c0c12'); };
      S.att({ x: -G - 34 * S.e(.5, .9), pose: S.pose([[0, 'guard'], [.3, 'armsUp'], [1, 'drawPalm', 'snap'], [1.6, 'palm'], [2.6, 'palm'], [2.9, 'point'], [3.8, 'stand']]) });
      if (S.s < 3.1) S.def({ x: G + jig, sx: 1 - .72 * squeeze, sy: 1 + .28 * squeeze, pose: S.pose([[0, 'guard'], [.6, 'armsUp'], [1.4, 'star'], [2.4, 'star'], [2.8, 'limp']]) }); else { const k = S.q(3.1, 4); S.def({ x: G + 8 * k, sx: .28 + .5 * k, sy: 1.28 - .28 * k, rot: k * k * 1.45, up: 9 * k, pose: 'limp' }); }
      if (S.s > .5 && leave < 1) { const y = -r - 340 * (1 - drop); cog(G - gap, y, turn, col); cog(G + gap, y, -turn + .16, '#b9c0cc'); }
      for (const t of [1.6, 1.85, 2.1, 2.35, 2.6]) S.burst(G, -60 - 30 * S.hash(t), 44, S.q(t, t + .22), '#ffe27a', 9); S.land(G - 150, 1, 60); S.land(G + 150, 1, 60);
      S.word('grind', G - 10, -S.HB - 60, 1.65, '#b9c0cc', 18, .8); S.burst(G, chest(S), 120, S.q(2.7, 3.1), '#ffffff', 16); S.shards(G, -60, 120, S.q(2.7, 3.6), col, 12, 7); S.word('CLANK!', G, -S.HB - 58, 2.72, col, 32, .85);
    } },
    /* The chest was hungry. */
    seachest: { dur: 4.6, ko: 2.35, hits: [[.4, 'cast', 'wind'], [.8, 'hit', 'rocks'], [1.6, 'cast', 'wind'], [2.35, 'hit', 'stomp', 'star'], [2.95, 'hit', 'metal'], [3.8, 'hit', 'rocks']], draw(S, p) {
      const col = p.color || '#ff7ad0', rise = S.o(.6, 1), sink = S.q(3.3, 3.9) ** 2, y = 84 * (1 - rise) + 100 * sink, gulp = S.q(1.55, 2.2), shut = S.q(2.2, 2.35), open = S.o(1, 1.35) * (1 - shut), x = G + (S.on(2.4, 3.2) ? 4 * Math.sin(S.s * 34) : 0), W = 60, lid = -48 - 44 * open, c = S.c;
      S.att({ pose: S.pose([[0, 'guard'], [.3, 'point', 'snap'], [1.5, 'point'], [2.2, 'drawPalm'], [2.35, 'palm', 'snap'], [3.1, 'stand'], [3.7, 'armsUp'], [4.4, 'stand']]) });
      c.save(); c.beginPath(); c.rect(-1500, -1100, 3000, 1103); c.clip();
      if (S.s > .6 && sink < 1) { S.shape([[x - W, y - 46], [x - W - 4, y + lid - 30], [x + W + 4, y + lid - 30], [x + W, y - 46]], '#4a2f1c'); S.oval(x, y - 47, W - 4, 13, '#160c10', open > .05 ? 1 : 0, '#0c0c12'); if (open > .1) S.glow(x, y - 60, 90, '#ffe27a', .7 * open); }
      if (S.s < 2.25) S.def({ up: S.s < 1 ? 60 * S.o(.65, 1) : 60 + 74 * pulse(gulp) - 22 * gulp, sx: 1 - .55 * gulp, sy: 1 - .72 * gulp, rot: gulp * 4.5, mid: 1, noShadow: S.s > .7, pose: S.pose([[0, 'guard'], [.65, 'reel', 'snap'], [1.2, 'armsUp'], [1.6, 'star']]) });
      if (S.s > .6 && sink < 1) {
        S.box(x - W, y - 48, W * 2, 50, 5, '#8a5a30'); for (const d of [-44, 34]) S.box(x + d, y - 48, 10, 50, 1, '#d8b84a'); S.box(x - W - 4, y + lid - 32, W * 2 + 8, 32, 14, '#a06a38'); for (const d of [-44, 34]) S.box(x + d, y + lid - 32, 10, 32, 2, '#d8b84a');
        for (let j = 0; j < 7 && open > .15; j++) S.shape([[x - 52 + j * 15, y + lid], [x - 45 + j * 15, y + lid + 12 * open], [x - 38 + j * 15, y + lid]], '#fff6dc', 1, '#0c0c12', 1.6);
        const k = S.o(2.75, 2.95); if (k > 0) { S.ring(x, y - 58, 10, 5, '#b9c0cc'); S.box(x - 14 * k, y - 56, 28 * k, 24, 5, col); S.dot(x, y - 46, 4, '#0c0c12'); }
      }
      c.restore(); S.smoke(G, 0, 80, S.q(.6, 1.2), '#e8d2a0', 12); S.smoke(G, 0, 80, S.q(3.4, 4.2), '#e8d2a0', 12); S.word('GULP!', G, -S.HB - 26, 2.36, col, 32, .8); S.word('click', G + 72, -80, 2.95, '#b9c0cc', 15, .4);
      const m = S.o(3.85, 4.1); if (m > 0) { S.oval(G, 0, 62 * m, 11 * m, '#e8d2a0', 1, '#0c0c12'); S.line([[G - 20 * m, -5], [G + 20 * m, 5]], 6, '#d0342c'); S.line([[G + 20 * m, -5], [G - 20 * m, 5]], 6, '#d0342c'); }
    } },
    /* The longest night ends. Nobody is struck: there is just no fight left in them. */
    dawn: { dur: 4.8, ko: 3.4, hits: [[.4, 'cast', 'wind'], [1.4, 'cast', 'spell'], [2.4, 'cast', 'spell'], [3.4, 'hit', 'spell'], [4.3, 'fall']], draw(S, p) {
      const col = p.color || '#7fb8ff', night = S.o(.1, .7) * (1 - S.q(2.4, 3.6)), up = S.e(1, 3.1), sy = 60 - 190 * up, fade = 1 - S.q(4, 4.7), day = S.q(1.2, 2.6) * fade;
      S.fill('#050a1c', .86 * night); for (let j = 0; j < 26; j++) S.dot((S.hash(j) - .5) * 520, -70 - S.hash(j + 50) * 230, 1.2 + S.hash(j + 9) * 1.4, '#ffffff', night * (.5 + .5 * Math.sin(S.s * 5 + j)) * (1 - up));
      if (up > 0) { S.glow(0, sy, 340 * up, '#ffd9a0', .6 * day); for (let j = 0; j < 16; j++) { const a = Math.PI + (j + .5) / 16 * Math.PI, w = .06 + .02 * Math.sin(S.s * 3 + j); S.shape([[0, sy], [Math.cos(a - w) * 520, sy + Math.sin(a - w) * 520], [Math.cos(a + w) * 520, sy + Math.sin(a + w) * 520]], j % 2 ? col : '#fff0c8', .2 * day, null); } S.oval(0, sy, 46, 46, '#fff6dc', fade); S.ring(0, sy, 46, 5, col, .8 * fade); S.shape([[-1500, 0], [1500, 0], [1500, 900], [-1500, 900]], '#22304a', .5 * day, null); }
      S.att({ up: 16 * S.e(.5, 1.4) * (1 - S.e(3.9, 4.6)), pose: S.pose([[0, 'guard'], [.6, 'stand'], [1.3, 'armsUp'], [3.3, 'armsUp'], [4.2, 'stand']]) }); S.glow(-G, -S.HA * .5, 96, col, .55 * S.o(.4, 1.2) * fade);
      if (S.s < 3.6) S.def({ sy: 1 - .14 * S.e(2.5, 3.4), pose: S.pose([[0, 'guard'], [1, 'guard'], [1.7, 'temple'], [2.5, 'temple'], [3.4, 'limp']]) }); else S.fall(G, S.q(3.6, 4.4), { sy: .86 + .14 * S.q(3.6, 4) });
      for (let j = 0; j < 18; j++) { const v = S.q(2 + S.hash(j), 3.4 + S.hash(j)); if (v > 0 && v < 1) S.dot(G + (S.hash(j + 3) - .5) * 70, -v * 170, 3.2, j % 2 ? col : '#fff0c8', pulse(v)); } S.flash(3.4, .4, '#fff6dc', .75);
    } },
    /* It was only meant to be a repair job. */
    toolbox: { dur: 4.5, ko: 3, hits: [[.45, 'cast', 'wind'], [1.5, 'hit', 'jab'], [1.85, 'hit', 'jab'], [2.2, 'hit', 'metal'], [2.55, 'hit', 'metal'], [3, 'hit', 'stomp', 'star'], [4, 'fall']], draw(S, p) {
      const col = p.color || '#ff5a4a', fly = S.q(.45, 1.3), spill = 1 + .15 * Math.sin(S.s * 12), T = [1.5, 1.85, 2.2, 2.55], c = S.c, head = -S.HB * .9;
      const box = (x, y, rot) => { c.save(); c.translate(x, y); c.rotate(rot); S.line([[-18, -30], [-18, -44], [18, -44], [18, -30]], 6, '#3a3f4a'); S.box(-38, -32, 76, 34, 5, col); S.box(-38, -32, 76, 9, 3, '#ffffff', .35, null); S.box(-7, -24, 14, 10, 2, '#d8dee8'); c.restore(); };
      const tool = (k, x, y, rot) => { c.save(); c.translate(x, y); c.rotate(rot); if (k === 0) { S.line([[0, 16], [0, -12]], 7, '#b9c0cc'); S.shape([[-11, -10], [-11, -26], [-4, -18], [4, -18], [11, -26], [11, -10]], '#b9c0cc'); } else if (k === 1) { S.box(-5, -2, 10, 26, 4, col); S.line([[0, -2], [0, -26]], 4, '#d8dee8'); } else if (k === 2) { S.line([[0, 22], [0, -14]], 6, '#8a5a30'); S.box(-16, -24, 32, 13, 3, '#6a7280'); } else { S.shape(Array.from({ length: 6 }, (_, j) => [Math.cos(j * Math.PI / 3) * 15, Math.sin(j * Math.PI / 3) * 15]), '#d8b84a'); S.oval(0, 0, 6, 6, '#3a3f4a', 1, '#0c0c12'); } c.restore(); };
      S.att({ rot: S.on(.45, 1.1) ? .16 * Math.sin(S.s * 16) : 0, pose: S.pose([[0, 'guard'], [.25, 'windup'], [.45, 'armsUp', 'snap'], [1.1, 'armsUp'], [1.6, 'stand'], [2.8, 'stand'], [3.05, 'temple', 'snap'], [4.2, 'stand']]) });
      const n = T.filter(t => S.s >= t).length, last = n ? T[n - 1] : -9, dip = 1 - .16 * (1 - S.q(last, last + .22)) * (n ? 1 : 0); if (S.s < 3) S.def({ sy: dip, pose: S.pose([[0, 'guard'], [.8, 'stand'], [1.5, 'reel', 'snap'], [1.9, 'dazed']]) }); else S.fall(G, S.q(3.15, 4), { sy: .55 + .45 * S.q(3.1, 3.4) });
      if (S.s < .45) box(-G + 26, -34, 0); else if (S.s < 1.3) box(lerp(-G + 26, G, fly), -34 - 250 * Math.sin(fly * Math.PI * .62), fly * 9); else if (S.s < 3) { const y = lerp(-268, head, S.q(2.75, 3) ** 2); box(G, y, S.s < 2.75 ? Math.PI + .1 * Math.sin(S.s * 20) : Math.PI * (1 - S.q(2.75, 2.9))); } else { const k = S.q(3, 3.6); box(G + 74 * k, lerp(head, 0, k * k) - 40 * pulse(k), k * 6.28); }
      T.forEach((t, j) => { const d = S.q(t - .22, t) ** 2, b = S.q(t, t + .6), side = j % 2 ? 1 : -1; if (S.s < t - .22 || b >= 1) return; if (S.s < t) tool(j, G, lerp(-250, head, d), S.s * 14); else tool(j, G + side * 90 * b, head + 110 * b * b - 50 * pulse(b), S.s * 14); S.burst(G, head, 40, S.q(t, t + .2), '#ffe27a', 8); });
      if (S.on(1.9, 3)) S.dizzy(G, -S.HB - 12); S.burst(G, head, 120, S.q(3, 3.4), '#ffffff', 16); S.word('bonk', G - 62, head - 34, 1.5, '#b9c0cc', 15, .32); S.word('bonk', G + 62, head - 34, 2.2, '#b9c0cc', 15, .32); S.word('KLONK!', G, -S.HB - 56, 3.02, col, 31 * spill, .85); S.text('oops', -G - 6, -S.HA - 16, 14, '#ffffff', S.on(3.3, 4.3) ? 1 : 0);
    } },
    /* Sun Wukong: three plucked hairs become three more of him, the body-fixing spell holds the victim still, and from
       his cloud he brings down a staff grown as tall as the sky. giant: no tricks, he grows and swings Heaven's pillar. */
    monkeyking: { dur: p => p.giant ? 4.7 : 6, ko: p => p.giant ? 2.75 : 4.05, hits: p => p.giant ? [[.45, 'cast', 'wind'], [1.7, 'cast', 'quake'], [2.75, 'hit', 'quake', 'rocks'], [4.3, 'fall']]
      : [[.55, 'cast', 'wind'], [1.3, 'cast', 'smash'], [1.6, 'cast', 'smash'], [1.9, 'cast', 'smash'], [2.3, 'cast', 'rune'], [3.45, 'cast', 'quake'], [4.05, 'hit', 'quake', 'rocks'], [5.6, 'fall']], draw(S, p) {
      const col = p.color || '#ffcf4a', ko = p.giant ? 2.75 : 4.05, big = p.giant ? 1.5 : 1, grow = S.e(ko - 1, ko - .3), drop = S.q(ko - .16, ko) ** 2, back = S.e(ko + .5, ko + .95);
      const cloud = (x, y, a = 1) => { for (const [dx, dy, r] of [[-26, 3, 12], [-10, -2, 15], [9, -1, 16], [26, 4, 11], [0, 8, 14]]) S.dot(x + dx, y + dy, r + 2, '#0c0c12', a); for (const [dx, dy, r] of [[-26, 3, 12], [-10, -2, 15], [9, -1, 16], [26, 4, 11], [0, 8, 14]]) S.dot(x + dx, y + dy, r, dy > 2 ? '#ffe9b8' : '#fff8e6', a); };
      S.fill('#1a0f2a', .5 * grow * (1 - back));
      const hit = S.s >= ko, frozen = !p.giant && S.on(2.3, 4.05), up = p.giant ? 0 : S.e(2.6, 3.2) * 128 * (1 - S.e(ko + .85, ko + 1.4)), ax = p.giant ? -G : lerp(-G, -G + 26, S.e(2.6, 3.2) - S.e(ko + .85, ko + 1.4)), size = p.giant ? 1 + .75 * (S.e(.35, 1.1) - S.e(ko + 1, ko + 1.6)) : 1;
      if (!p.giant) {
        for (let j = 0; j < 9; j++) { const k = S.q(.45 + j * .02, .95); if (k > 0 && k < 1) S.line([[lerp(-G + 16, G - 60 + (j % 3) * 55, k), -S.HA * .75 - 40 * pulse(k) + j * 3], [lerp(-G + 16, G - 60 + (j % 3) * 55, k) - 9, -S.HA * .75 - 40 * pulse(k) + j * 3 + 3]], 2, col); }
        [[G - 56, 1, 0, 1.3], [G + 56, -1, 0, 1.6], [G - 4, 1, 74, 1.9]].forEach(([x, face, h, t], j) => {
          const from = .9 + j * .07, to = 2.4 + j * .06; S.smoke(x, -46 - h, 34, S.q(from - .05, from + .4), '#fff3d0'); S.smoke(x, -46 - h, 34, S.q(to - .04, to + .45), '#fff3d0');
          if (S.on(from, to)) S.att({ x: x + face * 10 * pulse(S.q(t - .12, t + .2)), up: h, face, noShadow: h > 0, pose: S.pose([[from, 'crouched'], [t - .15, 'cutHigh'], [t, 'cutDown', 'snap'], [t + .25, 'cutDown'], [to, 'ready']]) });
          S.burst(G, chest(S) - (j - 1) * 14, 44, S.q(t, t + .22), col, 9);
        });
      }
      // The staff itself: one iron pillar with a gold band at the end, straight down out of the sky.
      const w = (p.giant ? 50 : 34) * grow * (1 - back), tip = lerp(-S.HB - 128, -6, drop);
      const pillar = () => { if (w < 1) return; const x = G; S.box(x - w, -1200, w * 2, 1200 + tip, 3, '#4a2630'); S.box(x - w * .72, -1200, w * .4, 1200 + tip, 0, '#7a4650', 1, null); for (const [y, h] of [[tip - 34 * big, 34 * big], [tip - 150 * big, 12 * big]]) { S.box(x - w - 4, y, w * 2 + 8, h, 3, col); S.box(x - w * .7, y + 3, w * .45, h - 6, 0, '#fff3c4', .8, null); } S.glow(x, tip, w * 2.4, col, .5 * grow); };
      if (!hit) S.def({ pose: p.giant ? S.pose([[0, 'dazed'], [.8, 'stand'], [1.7, 'reel'], [2.6, 'block']]) : frozen ? 'reel' : S.pose([[0, 'dazed'], [1.2, 'block'], [1.3, 'reel', 'snap'], [1.5, 'block'], [1.62, 'reel', 'snap'], [1.8, 'block'], [1.92, 'reel', 'snap'], [2.3, 'reel']]), x: G + (S.on(1.3, 2.1) ? Math.sin(S.s * 40) * 2 : 0), tint: frozen ? 'gold' : null });
      else if (S.s < ko + 1) S.def({ pose: 'star', sy: .1, sx: 1.5 });
      else { const k = S.o(ko + 1, ko + 1.18); if (S.s < ko + 1.3) S.def({ pose: 'star', sy: lerp(.1, 1.12, k), sx: lerp(1.5, .95, k), up: 16 * pulse(S.q(ko + 1.05, ko + 1.3)) }); else S.fall(G, S.o(ko + 1.3, ko + 1.62)); }
      if (frozen) { const k = S.o(2.3, 2.55); S.oval(G, -4, 44 * k, 12 * k, null, .9, col, 3); for (let j = 0; j < 8; j++) { const a = j / 8 * TAU + S.s * 1.4; S.box(G + Math.cos(a) * 44 * k - 4, -8 + Math.sin(a) * 12 * k - 5, 8, 10, 1, col, .95, null); } }
      pillar();
      if (!p.giant) cloud(ax, -up + 6, S.e(2.55, 2.75) * (1 - S.e(ko + 1.3, ko + 1.5)));
      S.att({ x: ax, up: up + (up > 2 ? 4 * Math.sin(S.s * 6) : 0), sx: size, sy: size, noShadow: up > 4, pose: p.giant ? S.pose([[0, 'guard'], [.4, 'crouched'], [1, 'armsUp'], [ko - .3, 'overhead'], [ko, 'pound', 'snap'], [ko + .8, 'pound'], [ko + 1.5, 'guard']]) : S.pose([[0, 'guard'], [.25, 'temple'], [.5, 'point', 'snap'], [1, 'stand'], [2.1, 'gather'], [2.3, 'point', 'snap'], [2.6, 'crouched'], [3, 'stand'], [3.3, 'overhead'], [3.85, 'overhead'], [4.05, 'pound', 'snap'], [4.8, 'pound'], [5.4, 'guard']]) });
      if (p.giant) S.say('A', 'Grow!', .15, .75); else S.say('A', 'Freeze!', 2.2, .7);
      S.boom(G, -10, 70 * big, ko, .8, col); S.shards(G, -8, 170 * big, S.q(ko, ko + .9), '#8a7460', 20, 11); S.smoke(G, 0, 120 * big, S.q(ko, ko + 1), '#d8c4a0', 13); S.flash(ko, .14, '#fff3c4', .7);
      if (hit) for (let j = 0; j < 8; j++) { const a = Math.PI * (j + .5) / 8, L = 96 * big * S.o(ko, ko + .15) * (.7 + .5 * S.hash(j)); S.line([[G, 2], [G + Math.cos(a) * L * .5, 2 + Math.sin(a) * 9], [G + Math.cos(a) * L, 2 + Math.sin(a) * 15]], 3, '#0c0c12', .7 * (1 - S.e(ko + 1.2, ko + 1.8))); }
      S.word(p.word || 'DOOOM!', G - 8, -S.HB - 62, ko + .06, col, 38, .9); S.land(G, ko + 1.6);
    } },
    /* Godzilla. kiss: the plates light one after another, he takes hold and breathes straight down. pulse: heat, then two
       rings of thermonuclear fire. charge: a tackle, and the evolved beam from below. */
    atomic: { dur: p => p.kiss ? 5.1 : p.pulse ? 4.8 : 4.9, ko: p => p.kiss ? 3.15 : p.pulse ? 2.7 : 2.55, hits: p => p.kiss ? [[.35, 'cast', 'quake'], [.75, 'cast', 'quake'], [1.3, 'cast', 'beam'], [1.65, 'cast', 'beam'], [2, 'cast', 'beam'], [2.45, 'cast', 'wave'], [3.15, 'hit', 'wave', 'explosion'], [4, 'cast', 'sonic'], [4.4, 'fall']]
      : p.pulse ? [[.3, 'cast', 'fire'], [1.35, 'cast', 'fire'], [2.7, 'hit', 'fire', 'explosion'], [4.65, 'fall']] : [[.45, 'cast', 'quake'], [.85, 'cast', 'smash'], [1.2, 'cast', 'beam'], [1.8, 'cast', 'wave'], [2.55, 'hit', 'wave', 'explosion'], [4.75, 'fall']], draw(S, p) {
      const col = p.color || '#7fd0ff', H = S.HA / 100, plates = [[-30, -14], [-38, -36], [-40, -60], [-30, -84], [-12, -102]];
      const lit = (x, t0, step, off) => plates.forEach(([a, b], j) => { const k = S.o(t0 + j * step, t0 + j * step + .16) * (1 - S.e(off, off + .5)); S.glow(x + a * H, b * H, 30 * H * k, col, .95); S.glow(x - a * H, b * H, 24 * H * k, col, .6); });
      if (p.kiss) {
        const near = G - 64, ax = lerp(-G, near, S.e(.1, .95)) - (near + G) * S.e(4.35, 5.05), step = S.on(.1, .95) ? Math.abs(Math.sin(S.s * 9)) * 5 : 0, hold = S.o(.95, 1.25), my = -S.HA * .7, burn = S.on(2.45, 3.15), dead = S.s >= 3.15;
        S.fill('#04070f', .55 * S.e(1, 2) * (1 - S.e(3.2, 3.6))); lit(ax, 1.2, .2, 3.2);
        const k = S.q(1.2, 2.4), py = -S.HB * .5 - 18 * hold;
        S.att({ x: ax, up: step, pose: S.pose([[0, 'roar'], [.3, 'stand'], [.95, 'hug'], [1.2, 'hug'], [2.3, 'hug'], [2.45, 'hug', 'snap'], [3.2, 'hug'], [3.5, 'inhale'], [3.95, 'roar', 'snap'], [4.4, 'roar'], [4.7, 'guard']]) });
        if (!dead) S.def({ x: G + 4 * hold, up: 18 * hold, rot: -.34 * hold, mid: 1, pose: S.pose([[0, 'dazed'], [.95, 'reel'], [1.2, 'neck'], [1.6, 'kick'], [2, 'neck'], [2.4, 'star']]), tint: burn && Math.sin(S.s * 50) > -.3 ? 'glow' : null });
        else if (S.s < 4.1) S.def({ x: G, pose: S.pose([[3.15, 'star'], [3.45, 'stand'], [4.1, 'limp']]), tint: 'burnt' }); else S.fall(G, S.o(4.1, 4.4), { tint: 'burnt' });
        if (k > 0 && k < 1) S.glow(ax + 12, my, 34 * k, col, .9);
        if (burn) { const w = 24 * S.o(2.45, 2.55); S.beam(ax + 14, my, G - 8, py, w, col); S.glow(G - 6, py, 74 * S.q(2.45, 3.1), '#ffffff', .85); for (let j = 0; j < 9; j++) { const a = j / 9 * TAU + S.s * 3, L = 40 + 70 * S.q(2.5, 3.15) * S.hash(j + Math.floor(S.s * 20)); S.line([[G - 6 + Math.cos(a) * 16, py + Math.sin(a) * 16], [G - 6 + Math.cos(a) * L, py + Math.sin(a) * L]], 5, col, .8); } }
        S.boom(G - 4, py, 84, 3.15, .8, col); S.flash(3.15, .16, '#eaf8ff', .8); for (const t of [.35, .75]) S.land(ax + 10, t, 40); S.smoke(G, -S.HB, 26, S.q(3.5, 4.3), '#8d95a3'); S.word(p.word || 'SKREEONK!', -4, -S.HA - 34, 3.95, col, 30, .75); S.land(G, 4.38);
      } else if (p.pulse) {
        const heat = S.e(.1, 1.2) * (1 - S.e(3.1, 3.8)); S.fill('#2a0a04', .6 * heat); S.oval(-G, 3, 130 * heat, 20 * heat, '#ff6a1a', .75); S.oval(-G, 3, 74 * heat, 11 * heat, '#ffd27a', .9); lit(-G, .15, .1, 3.2); S.glow(-G, -S.HA * .5, 130 * heat, col, .55);
        for (let j = 0; j < 14; j++) { const q = (S.s * .8 + S.hash(j)) % 1; S.dot(-G + (S.hash(j + 5) - .5) * 250, -q * 170, 3.4 * (1 - q), j % 2 ? '#ffd27a' : col, heat); }
        const ring = (t, r, a) => { const k = S.q(t, t + .55); if (k > 0 && k < 1) { S.oval(-G, -S.HA * .45, r * out(k), r * .62 * out(k), '#fff0c8', .5 * a * (1 - k)); S.ring(-G, -S.HA * .45, r * out(k), 26 * (1 - k) + 3, col, 1 - k * .7, .62); S.ring(-G, -S.HA * .45, r * .84 * out(k), 10 * (1 - k), '#ffffff', 1 - k, .62); } };
        const slid = 14 * S.o(1.6, 1.9); if (S.s < 2.7) S.def({ x: G + slid, pose: S.pose([[0, 'dazed'], [1, 'block'], [1.55, 'block'], [1.7, 'reel', 'snap'], [2.3, 'block']]), tint: S.s > 1.6 ? 'red' : null }); else S.away(2.7, 4.75, { tint: 'burnt', x: G + slid });
        S.att({ pose: S.pose([[0, 'guard'], [.3, 'inhale'], [1.2, 'inhale'], [1.35, 'armsUp', 'snap'], [1.8, 'inhale'], [2.35, 'inhale'], [2.5, 'roar', 'snap'], [3.3, 'roar'], [3.9, 'guard']]), x: -G + (S.on(2, 2.5) ? Math.sin(S.s * 60) * 1.8 : 0) });
        ring(1.35, 210, .7); ring(2.5, 460, 1); ring(2.62, 420, .8); S.flash(2.55, .4, '#fff0c8', .95); S.boom(G + slid, chest(S), 80, 2.7, .8, col); S.word(p.word || 'FWOOOM!', 6, -S.HB - 58, 2.72, col, 38, .9);
      } else if (p.charge) {
        const rush = S.q(.4, .85) ** 2, ax = lerp(-G - 26 * S.e(.05, .35), G - 34, rush) - (2 * G - 34) * S.e(3.6, 4.4), fly = S.o(.85, 1.7), hx = G + 34 * fly, hy = 118 * fly, on = S.on(1.8, 2.95), w = 40 * S.o(1.8, 1.92) * (1 - S.q(2.6, 2.95)), mx = ax + 12, my = -S.HA * .74;
        S.fill('#10040f', .5 * S.e(.9, 1.5) * (1 - S.e(2.7, 3.2))); lit(ax, 1, .13, 2.8); if (S.on(.45, .9)) S.streaks(ax - 24, -S.HA * .45, 130, 70, col, .9);
        if (S.s < 2.55) S.def({ x: hx, up: hy, rot: fly * 5.2, mid: 1, noShadow: fly > .4, pose: S.pose([[0, 'dazed'], [.7, 'block'], [.86, 'reel', 'snap'], [1.2, 'star']]), tint: on ? 'glow' : null }); else S.away(2.55, 4.85, { tint: 'burnt', x: hx, up: hy });
        S.att({ x: ax, pose: S.pose([[0, 'guard'], [.3, 'crouched'], [.8, 'crouched'], [.86, 'shove', 'snap'], [1.1, 'inhale'], [1.7, 'inhale'], [1.8, 'roar', 'snap'], [2.8, 'roar'], [3.4, 'stand'], [4.4, 'guard']]) });
        if (S.on(1, 1.8)) S.glow(mx, my, 40 * S.q(1, 1.8), col, 1);
        if (on) { const ty = -hy - S.HB * .5, d = Math.hypot(hx - mx, ty - my), ux = (hx - mx) / d, uy = (ty - my) / d; S.beam(mx, my, mx + ux * 900, my + uy * 900, w, col); S.glow(mx, my, w * 1.3, '#ffffff', .9); S.glow(hx, ty, 60, '#ffffff', .7 * S.q(1.9, 2.5)); }
        S.burst(G - 6, chest(S), 80, S.q(.85, 1.1), '#ffffff', 14); S.land(G - 20, .86); S.boom(hx, -hy - S.HB * .5, 78, 2.55, .8, col); S.flash(2.55, .14, '#ffe4f8', .7); S.word(p.word || 'SKREEONK!', -10, -S.HA - 54, 2.62, col, 30, .85);
      }
    } },
    /* Maturin: night falls, thirteen stones close round the victim, and the star they make is thrown down to Earth. */
    fallingstar: { dur: 5.9, ko: 3.95, hits: [[.4, 'cast', 'cosmic'], [1.4, 'cast', 'mind'], [2.45, 'cast', 'cosmic'], [3.2, 'cast', 'wind'], [3.95, 'hit', 'cosmic', 'star'], [5.45, 'fall']], draw(S, p) {
      const col = p.color || '#c9a8ff', night = S.e(.1, .7) * (1 - S.e(4.3, 4.8)), rise = S.e(.3, 1.1) - S.e(4.3, 4.9), lift = S.e(1.3, 2.1) * 62, shut = S.e(2.1, 2.9), cx = G, cy = -lift - S.HB * .5, fling = S.q(3.2, 3.95), ex = 134, ey = -172;
      S.fill('#0a0620', .94 * night);
      for (let j = 0; j < 60; j++) S.dot((S.hash(j) - .5) * 620, -330 * S.hash(j + 70) + 20, .8 + 1.5 * S.hash(j + 140), j % 5 ? '#ffffff' : col, night * (.5 + .5 * Math.sin(S.s * 3 + j)));
      for (let j = 0; j < 3; j++) S.glow(-150 + j * 140, -120 - 50 * (j % 2), 120, ['#6a3ac8', '#2a4ac8', '#a83ab0'][j], .3 * night);
      // The Earth, small and far away, in the middle of the sky.
      S.glow(ex, ey, 46, '#7fb8ff', .6 * night); S.oval(ex, ey, 21, 21, '#2f6bd0', night, '#0c0c12', 2); for (const [a, b, r] of [[-7, -6, 7], [7, 3, 6], [-3, 10, 4]]) S.dot(ex + a, ey + b, r, '#4fae5a', night);
      S.glow(-G, -S.HA * .5 - 22 * rise, 150 * rise, col, .5); S.att({ x: -G - 6 * rise, up: 20 * rise + 4 * Math.sin(S.s * 1.7) * rise, sx: 1 + .42 * rise, sy: 1 + .42 * rise, noShadow: rise > .2, pose: S.pose([[0, 'stand'], [1.2, 'stand'], [1.5, 'raise'], [2.2, 'call'], [3.05, 'call'], [3.2, 'point', 'snap'], [4.2, 'point'], [4.8, 'stand']]) });
      const size = 1 - .8 * shut;
      if (S.s < 3.2) S.def({ x: cx, up: lift + S.HB * .5 * (1 - size), sx: size, sy: size, rot: .5 * Math.sin(S.s * 2) * S.q(1.3, 2) + shut * 5, mid: 0, noShadow: lift > 8, pose: S.pose([[0, 'dazed'], [1.2, 'stand'], [1.6, 'star'], [2.2, 'kick'], [2.6, 'star']]), tint: shut > .7 ? 'glow' : null });
      if (S.on(1.4, 3.2)) { const r = lerp(74, 17, shut), a0 = S.o(1.4, 1.7), Y = -lift - S.HB * .5; for (let j = 0; j < 13; j++) { const a = j / 13 * TAU + S.s * (1.2 + 3 * shut), x = cx + Math.cos(a) * r, y = Y + Math.sin(a) * r * .8, z = 8 - 3.5 * shut; S.line([[x, y], [cx + Math.cos(a + TAU / 13) * r, Y + Math.sin(a + TAU / 13) * r * .8]], 1.8, col, a0 * .9); S.shape([[x - z * .6, y + z], [x - z * .8, y - z * .4], [x, y - z * 1.3], [x + z * .8, y - z * .3], [x + z * .5, y + z]], '#e9dcff', a0); } S.glow(cx, Y, 70 * shut, '#fff6d0', .9); S.star(cx, Y, 24 * S.q(2.7, 3.1), '#fff3b0', S.q(2.7, 3)); }
      if (S.on(3.2, 3.95)) { const at = k => [lerp(G, ex, k), lerp(cy, ey, k) - 46 * pulse(k)], now = at(fling), z = lerp(1, .3, fling), tail = []; for (let i = 0; i <= 10; i++) tail.push(at(Math.max(0, fling - i * .045))); S.line(tail, 15 * z, col, .5); S.line(tail.slice(0, 7), 7 * z, '#fff3b0', .9); S.glow(now[0], now[1], 44 * z, '#fff6d0', .95); S.star(now[0], now[1], 24 * z, '#fff3b0', 1); }
      const k = S.q(3.95, 4.5); if (k > 0 && k < 1) { S.glow(ex, ey, 100 * out(k), '#ffe9a0', 1 - k); S.ring(ex, ey, 74 * out(k), 7 * (1 - k), '#ffffff', 1 - k, .5); S.burst(ex, ey, 74, S.q(3.95, 4.35), '#fff3b0', 14); }
      S.flash(3.95, .14, '#fff6d0', .5);
      // Back on the ground, where the star came down.
      if (S.s >= 4.85) { const q = S.q(4.85, 5.35); if (q < 1) { const y = -230 * (1 - q * q) - 24, x = G - 90 * (1 - q); S.line([[x - 48, y - 110], [x, y]], 20, col, .5); S.line([[x - 30, y - 70], [x, y]], 9, '#fff3b0'); S.glow(x, y, 46, '#fff6d0', .95); S.star(x, y, 23, '#fff3b0', 1); } else S.fall(G, 1, { tint: null }); }
      S.boom(G, -10, 60, 5.35, .5, '#ffe9a0'); S.land(G, 5.35);
      S.say('A', p.say, .75, 1.15, (22 + S.HA * .42) * rise); if (S.s > 3) S.say('A', 'Except this once.', 4.05, .95, (22 + S.HA * .42) * rise);
    } },
    /* Kurama: the nine tails fan out, red and blue chakra close into one black ball, down it goes, and out it comes.
       Behind the victim there used to be a mountain. */
    beastbomb: { dur: 5.4, ko: 2.75, hits: [[.3, 'cast', 'wind'], [1, 'cast', 'orb'], [1.85, 'cast', 'shadow'], [2.4, 'cast', 'wave'], [2.75, 'hit', 'wave', 'explosion'], [3.15, 'cast', 'quake'], [5.25, 'fall']], draw(S, p) {
      const col = p.color || '#9a4ae0', H = S.HA / 100, bx = -G + 34 * H, by = -S.HA * .98, ball = S.e(.5, 1.6), eat = S.e(1.65, 1.9), full = S.e(1.75, 1.95) * (1 - S.q(2.3, 2.42)), fired = S.s >= 2.4, show = S.e(.1, .5) * (1 - S.e(4.4, 4.9)), gone = S.s >= 3.15, mx = G + 100;
      S.fill('#160812', .5 * S.e(.3, 1.4) * (1 - S.e(3.3, 3.9)));
      const hill = (pts, c) => S.shape(pts.map(([x, y]) => [mx + x, y]), c, show); if (!gone) { hill([[-104, 0], [-62, -78], [-30, -64], [8, -168], [40, -112], [62, -124], [118, 0]], '#5a5f78'); hill([[-14, -112], [8, -168], [24, -140], [12, -130], [2, -138]], '#eef2f8'); } else hill([[-104, 0], [-78, -30], [-46, -14], [0, -8], [48, -16], [84, -28], [118, 0]], '#4a4a5c');
      // Chakra rising off the fanned tails.
      for (let j = 0; j < 18; j++) { const q = (S.s * .9 + S.hash(j)) % 1, a = -2.95 + 2.75 * (j % 9) / 8; S.dot(-G + Math.cos(a) * (50 + 40 * q) * H, -14 + Math.sin(a) * (54 + 46 * q) * H, 5 * (1 - q), '#ff8a3a', .8 * S.q(.1, .5) * (1 - S.e(2.5, 3))); }
      if (S.on(.4, 1.7)) for (let j = 0; j < 22; j++) { const q = (S.s * 1.5 + S.hash(j)) % 1, a = S.hash(j + 30) * TAU + q * 1.5, r = 96 * (1 - q); S.dot(bx + Math.cos(a) * r, by + Math.sin(a) * r, 5 * (.4 + q * .6), j % 3 ? '#4a8aff' : '#ff4a4a', q * S.q(.4, .7)); }
      S.att({ sx: 1 + .22 * full, sy: 1 + .06 * full, x: -G - 10 * (S.o(2.4, 2.5) - S.e(3, 3.6)), pose: S.pose([[0, 'roar'], [.45, 'inhale'], [1.6, 'inhale'], [1.9, 'brace'], [2.3, 'brace'], [2.4, 'roar', 'snap'], [3.2, 'roar'], [3.8, 'stand'], [5, 'guard']]) });
      if (S.s < 1.95) { const r = 25 * ball * (1 - .75 * eat), y = lerp(by, -S.HA * .68, eat), x = lerp(bx, -G + 8, eat); if (eat < 1) { S.glow(x, y, r * 2.4, col, .8); S.oval(x, y, r, r, '#1a0a26', 1, col, 3); S.dot(x - r * .3, y - r * .35, r * .22, '#e8c8ff', .9); } }
      if (S.on(1.95, 2.4)) for (const d of [-1, 1]) S.smoke(-G + d * 20, -S.HA * .66, 26, (S.s * 2.4) % 1, '#e8e0ee', 5);
      const slid = S.q(2.62, 3.15), x = fired ? lerp(-G + 30, mx, S.q(2.4, 3.15)) : 0;
      if (S.s < 2.75) S.def({ pose: S.pose([[0, 'dazed'], [1, 'stand'], [2.1, 'stand'], [2.4, 'block', 'snap'], [2.75, 'reel']]) }); else S.away(2.75, 5.35, { tint: 'burnt' });
      if (S.on(2.4, 3.15)) { S.beam(-G + 26, -S.HA * .62, x, -44, 26, col); S.glow(x, -44, 80, col, .9); S.oval(x, -44, 29, 26, '#1a0a26', 1, '#e8c8ff', 3); S.streaks(x - 20, -30, 120, 60, '#ffffff', .8, 7); }
      if (S.on(2.4, 4.4)) S.line([[-G + 40, 3], [Math.min(mx, fired ? lerp(-G + 40, mx, S.q(2.4, 3.15)) : 0), 3]], 11, '#3a2420', .8 * (1 - S.e(3.8, 4.4)));
      S.burst(G, chest(S), 80, S.q(2.75, 3), '#ffffff', 14);
      const k = S.q(3.15, 4.3); if (k > 0 && k < 1) { const r = 175 * out(Math.min(1, k * 1.5)); S.glow(mx, -30, r * 1.5, col, .8 * (1 - k)); S.oval(mx, -10, r, r * .86, '#f4e4ff', .9 * (1 - k)); S.ring(mx, -10, r, 12 * (1 - k), col, 1 - k, .86); }
      S.flash(3.15, .25, '#f4e4ff', .9); S.shards(mx, -50, 210, S.q(3.15, 4.2), '#6a6f88', 22, 13); S.smoke(mx, 0, 150, S.q(3.4, 4.8), '#b8a8b8', 12); S.word(p.word || 'KA-BOOOM!', G + 6, -S.HB - 74, 3.2, col, 36, 1);
    } },
    /* A loved one calls from the dark. It is not them. The soul goes down his throat, and he grows a little. */
    darkgate: { dur: 5.8, ko: 3.7, hits: [[.3, 'cast', 'mind'], [1.2, 'cast', 'mind'], [2.35, 'hit', 'whip'], [2.7, 'cast', 'drain'], [3.7, 'cast', 'shadow'], [4.5, 'fall']], draw(S, p) {
      const col = p.color || '#ff9a3c', H = S.HA / 100, dark = S.e(.1, .7) * (1 - S.e(4.4, 5)), walk = S.e(1, 2.2), x = G - 62 * walk, held = S.s >= 2.35, high = clamp(125 - S.HB, 16, 50), up = high * S.o(2.4, 2.75), k = S.e(2.7, 3.6), fed = S.e(3.5, 3.8) * (1 - S.e(4.5, 5.1)), mx = -G + 31 * H, my = -S.HA * .66;
      S.fill('#07050e', .72 * dark);
      // The gate behind him: a slab of scales in the rock, its seams alight.
      for (const d of [-1, 1]) { S.shape([[0, -206], [d * 62, -178], [d * 88, -96], [d * 84, 4], [0, 4]].map(([a, b]) => [-G + a + d * (4 + 10 * S.e(.3, 1.3)), b]), '#2a2836', .9 * dark); for (let j = 0; j < 4; j++) S.line([[-G + d * (22 + 10 * S.e(.3, 1.3)), -168 + j * 42], [-G + d * 78, -150 + j * 42]], 2, '#4a4660', .8 * dark); }
      S.line([[-G, -204], [-G, 2]], 14, col, .5 * dark * S.e(.3, 1.3));
      const ghost = S.q(.5, 1) * (1 - S.q(2.2, 2.4)), gx = -6 - 8 * walk, gy = -4 + 3 * Math.sin(S.s * 3);
      S.att({ sx: 1 + .14 * fed, sy: 1 + .14 * fed, alpha: .35 + .65 * Math.max(1 - S.q(.1, .5), S.q(2.05, 2.35)), pose: S.pose([[0, 'guard'], [.6, 'stand'], [2.15, 'stand'], [2.35, 'roar', 'snap'], [3.7, 'roar'], [3.9, 'stand'], [4.3, 'armsUp'], [5.2, 'guard']]) });
      // The one they miss most, held out as bait.
      if (ghost > 0) { S.glow(gx, gy - 48, 74, '#ffe9b8', .7 * ghost); S.shape([[gx - 16, gy - 2], [gx - 9, gy - 52], [gx + 9, gy - 52], [gx + 16, gy - 2]], '#fff3d6', .85 * ghost, null); S.oval(gx, gy - 66, 13, 15, '#fff3d6', .9 * ghost); S.line([[gx + 7, gy - 46], [gx + 27, gy - 40 - 5 * Math.sin(S.s * 5)]], 6, '#fff3d6', .85 * ghost); }
      for (const [t, str, dx] of [[.5, 'Come closer…', 30], [1.3, 'I am here…', 44]]) { const a = pulse(S.q(t, t + 1)); S.text(str, dx, -Math.max(112, Math.min(S.HB + 14, 150)) - 12 * S.q(t, t + 1), 14, '#ffe9b8', a); }
      const lift = S.s < 3.7 ? up : high * (1 - S.q(4.05, 4.3) ** 2);
      if (S.s < 4.3) S.def({ x: S.s < 4.05 ? x : lerp(x, G, S.q(4.05, 4.3)), up: lift + (S.s < 2.2 ? Math.abs(Math.sin(walk * 13)) * 3 : 0), tint: k > .8 ? 'dry' : k > .35 ? 'grey' : null, sx: 1 - .16 * k, pose: S.pose([[0, 'dazed'], [1, 'sway'], [2.2, 'stand'], [2.4, 'hang', 'snap'], [3.7, 'limp']]) }); else S.fall(G, S.o(4.3, 4.6), { tint: 'dry', sx: .84 });
      if (S.on(2.25, 4.1)) { const g = S.o(2.25, 2.4) * (1 - S.q(3.95, 4.1)), ty = -lift - S.HB * .34, pts = []; for (let j = 0; j <= 14; j++) { const q = j / 14 * g; pts.push([lerp(-G + 20, x + 4, q), lerp(-12, ty, q) + 26 * Math.sin(q * Math.PI)]); } S.line(pts, 15, '#0c0c12'); S.line(pts, 10.5, '#4a4655'); if (g > .95) for (const d of [-7, 3]) { S.line([[x - 17, ty + d], [x, ty + d + 6], [x + 17, ty + d - 2]], 9, '#0c0c12'); S.line([[x - 17, ty + d], [x, ty + d + 6], [x + 17, ty + d - 2]], 5.6, '#565362'); } }
      const hx = x, hy = -lift - S.HB * .72;
      if (held && S.on(2.6, 3.75)) { for (let j = 0; j < 26; j++) { const q = (S.s * 1.1 + S.hash(j)) % 1; S.dot(lerp(hx, mx, q), lerp(hy, my, q) + Math.sin(q * 8 + j) * 13 * pulse(q), 5.5 * (1 - q * .5), j % 4 ? col : '#ffffff', .8 * pulse(q)); } const q = S.e(2.8, 3.65), sx = lerp(hx, mx, q), sy = lerp(hy, my, q) - 18 * pulse(q); S.glow(sx, sy, 40, '#fff3d6', .85); S.oval(sx, sy, 12 * (1 - .5 * q), 14 * (1 - .5 * q), '#fff8e6', .95, col, 1.8); S.dot(sx - 4, sy - 2, 2, '#0c0c12'); S.dot(sx + 4, sy - 2, 2, '#0c0c12'); S.oval(sx, sy + 5, 2.4, 3.4, '#0c0c12'); }
      // Down it goes, lit from inside all the way.
      if (S.on(3.65, 4.4)) { const q = S.q(3.65, 4.3); S.glow(lerp(mx, -G, q), lerp(my, -S.HA * .22, q), 46, col, .95 * (1 - q * q)); } S.glow(-G, -S.HA * .35, 110, col, .55 * fed);
      S.say('A', p.say, 4.3, 1.4); S.word(p.word || 'GULP', -G + 18, -S.HA - 6, 3.72, col, 26, .7); S.land(G, 4.55);
    } },
    /* The lake stands up, holds its guest in place, and the guardian of Ta Lo goes straight through the middle. */
    guardian: { dur: 6.1, ko: 3.05, hits: [[.25, 'cast', 'water'], [1, 'cast', 'water'], [1.7, 'hit', 'water'], [2.7, 'cast', 'wind'], [3.05, 'hit', 'water', 'splash'], [4.45, 'fall']], draw(S, p) {
      const col = p.color || '#4fc4ee', pale = '#d8f6ff', lake = S.e(.1, .7) * (1 - S.e(4.5, 5.2)), col0 = S.o(.9, 1.5) * (1 - S.q(3.1, 3.5)), high = clamp(135 - S.HB, 30, 92), up = high * S.o(1, 1.6), wob = 5 * Math.sin(S.s * 5), top = -(up + 30) * (col0 > 0 ? 1 : 0);
      S.fill('#0a2a44', .5 * lake);
      const wave = (y, c, a, sp) => { const pts = [[-700, 90]]; for (let j = 0; j <= 46; j++) { const X = -700 + j * 1400 / 46; pts.push([X, y + 4.5 * Math.sin(X * .035 + S.s * sp)]); } pts.push([700, 90]); S.shape(pts, c, a, null); }; wave(-15, col, .5 * lake, 3);
      // Gone below at first, then up out of the lake, then through the column and round again.
      const dive = S.q(.35, .8), rise = S.q(1.55, 2.1), dash = S.q(2.7, 3.35), back = S.e(4, 4.6);
      if (S.s < .8) S.att({ up: 24 * pulse(S.q(.15, .55)) - 190 * dive * dive, rot: 1.1 * S.e(.3, .7), mid: 1, pose: 'guard' });
      // The pillar of water, and the ropes that hold whoever is in it.
      if (col0 > 0) { const w = 42 * col0, h = (up + S.HB + 26) * Math.min(1, col0 * 1.2), L = [], R = []; for (let j = 0; j <= 12; j++) { const q = j / 12, b = w * (1.25 - .3 * Math.sin(q * Math.PI)) + 4 * Math.sin(q * 11 - S.s * 9); L.push([G - b, -h * q]); R.unshift([G + b, -h * q]); } S.shape([...L, ...R], col, .62 * col0, pale, 3); for (let j = 0; j < 9; j++) { const q = (S.s * .9 + j / 9) % 1, a = S.s * 6 + j; S.line([[G + Math.cos(a) * w, -h * q], [G + Math.cos(a + .9) * w, -h * Math.min(1, q + .09)]], 4, pale, .7 * col0 * pulse(q)); } }
      if (S.s < 3.05) S.def({ up: up + (S.s > 1.5 ? wob : 0), pose: S.pose([[0, 'dazed'], [.9, 'stand'], [1.2, 'star'], [1.8, 'star'], [2.5, 'hang'], [3.05, 'hang']]) }); else { const q = S.q(3.05, 4.35); if (q < 1) S.def({ x: G + 26 * pulse(q), up: high + high * pulse(Math.min(1, q * 1.15)) - (high - 8) * q * q, rot: q * 7.3, mid: 1, pose: q < .8 ? 'star' : 'fallen' }); else S.fall(G, 1); }
      if (S.on(1.6, 3.05)) { const g = S.o(1.6, 1.8), y = -up - wob - S.HB * .42; for (const d of [-1, 1]) { const pts = []; for (let j = 0; j <= 10; j++) { const q = j / 10 * g; pts.push([G + d * lerp(128, 10, q), lerp(6, y, q) + Math.sin(q * 9 + S.s * 8) * 7 * (1 - q)]); } S.line(pts, 12, '#2f8ab8', .9); S.line(pts, 7, pale, .95); } S.ring(G, y, 19 * g, 7, pale, .95, .4); }
      for (let j = 0; j < 8; j++) S.oval(G + Math.sin(j * 5 + S.s * 2) * 26, -((S.s * .7 + S.hash(j)) % 1) * (up + 70), 3 + 3 * S.hash(j), 3 + 3 * S.hash(j), null, .8 * col0, pale, 1.6);
      if (S.on(1.5, 2.7)) { S.glow(-G, -60 - 46 * rise, 120, pale, .45 * rise); S.att({ up: -160 + 196 * out(rise) + 4 * Math.sin(S.s * 4), rot: -.18 * (1 - S.q(2.1, 2.5)) + .16 * S.q(2.45, 2.7), mid: 1, pose: S.pose([[1.5, 'armsUp'], [2.2, 'armsUp'], [2.45, 'roar', 'snap'], [2.7, 'guard']]) }); }
      if (S.on(2.7, 3.35)) { const X = lerp(-G, 330, dash ** 1.25), Y = 14 + .6 * high * pulse(Math.min(1, dash * 1.3)); S.line([[Math.max(-G - 20, X - 190), -Y - 40], [X - 24, -Y - 62]], 46, col, .45); S.streaks(X - 30, -Y - 60, 150, 84, pale, .9, 9); S.att({ x: X, up: Y, rot: .22, mid: 1, sx: 1.14, sy: .94, pose: 'guard' }); }
      if (S.s >= 4) { S.att({ x: lerp(-330, -G, back), up: 120 * (1 - back) ** 1.3, rot: .2 * (1 - back), mid: 1, pose: S.pose([[4, 'guard'], [4.7, 'stand'], [5.3, 'guard']]) }); S.streaks(lerp(-330, -G, back) - 40, -130 * (1 - back) - 50, 110, 60, pale, .6 * (1 - back), 6); }
      wave(-5, col, .62 * lake, -4); S.line([[-700, -5], [700, -5]], 1.6, pale, .35 * lake);
      if (S.on(.5, 1.2)) for (const d of [-1, 1]) S.smoke(-G + d * 14, -8, 52, S.q(.5, 1.2), pale, 8); if (S.on(1.6, 2.3)) S.smoke(-G, -12, 84, S.q(1.6, 2.3), pale, 12);
      S.burst(G, -high - 32, 130, S.q(3.05, 3.4), pale, 16);
      for (let j = 0; j < 34; j++) { const q = S.q(3.05, 4.1 + .5 * S.hash(j)), a = S.hash(j * 3) * TAU, d = 150 * out(q) * (.35 + .8 * S.hash(j * 7)); if (q > 0 && q < 1) S.dot(G + Math.cos(a) * d, -high - 32 + Math.sin(a) * d * .7 + 190 * q * q, 7 * (1 - q * .6) * (.5 + S.hash(j + 50)), j % 3 ? col : pale, .9 * (1 - q * .6)); }
      // What is left of the lake hangs in the air for a moment.
      ['#ff8a8a', '#ffd86b', '#8de88a', '#7ab8ff'].forEach((h, i) => { const pts = []; for (let j = 0; j <= 20; j++) { const a = Math.PI * (1 + j / 20); pts.push([G * .3 + Math.cos(a) * (150 - i * 9), -14 + Math.sin(a) * (150 - i * 9)]); } S.line(pts, 9, h, .42 * pulse(S.q(3.5, 5.1))); });
      S.say('A', p.say, 4.6, 1.4); S.word(p.word || 'SPLASH!', G - 30, -178, 3.08, '#2f9ad0', 32, .9); S.land(G, 4.4);
    } },
    /* The sky is swallowed by the Dark Dimension and the dread lord's own face fills it. Two dead worlds close like a fist. bargain = the victim asks for a deal. */
    darkdimension: { dur: 5.6, ko: 3.75, hits: [[.25, 'cast', 'shadow'], [1.3, 'cast', 'fire'], [2.45, 'cast', 'shadow'], [3.1, 'cast', 'fire'], [3.75, 'hit', 'fire', 'boom'], [4.75, 'fall']], draw(S, p) {
      const col = p.color || '#ff7a24', dark = S.e(.1, .9) * (1 - S.e(4.7, 5.4)), gone = S.e(.5, 1.05) * (1 - S.e(4.75, 5.25)), rise = S.o(.9, 1.7) * (1 - S.e(4.5, 5)), X = -18, Y = -112 + 60 * (1 - rise), R = 84 * rise, mouth = S.e(2.95, 3.2) * (1 - S.e(4.1, 4.4)), neon = ['#c03cff', '#2fd6c8', '#ff3c9a', '#5a6cff'];
      S.fill('#12061f', .93 * dark);
      // Ribbons of wrong-coloured light and dead worlds hanging in them.
      for (let j = 0; j < 9; j++) { const pts = [], y = -250 + j * 36; for (let i = 0; i <= 16; i++) pts.push([-420 + i * 52, y + 20 * Math.sin(i * .7 + j * 1.9 + S.s * 1.3) + 10 * Math.sin(i * 1.7 - S.s)]); S.line(pts, 9 + 9 * S.hash(j), neon[j % 4], .22 * dark); S.line(pts, 2.4, neon[j % 4], .6 * dark); }
      for (let j = 0; j < 7; j++) { const x = -250 + j * 84 + 6 * Math.sin(S.s + j), y = -40 - 190 * S.hash(j * 3), r = 7 + 11 * S.hash(j * 5); S.glow(x, y, r * 2.3, neon[(j + 1) % 4], .5 * dark); S.oval(x, y, r, r, '#2c1244', dark, neon[(j + 1) % 4], 2); S.dot(x - r * .3, y - r * .3, r * .28, '#4a2470', dark); }
      // His body burns away into the sky, and comes back at the end.
      S.att({ alpha: 1 - gone, sy: 1 + .25 * gone, up: 24 * gone, pose: S.pose([[0, 'guard'], [.35, 'armsUp'], [5, 'armsUp'], [5.5, 'guard']]) });
      if (S.on(.3, 1.3)) S.fire(-G, 0, 80, S.HA * 1.1, pulse(S.q(.3, 1.3))); if (S.on(4.6, 5.5)) S.fire(-G, 0, 80, S.HA, pulse(S.q(4.6, 5.5)));
      if (R > 1) {
        const T = [[0, 1.05], [-.5, .92], [-.86, .5], [-1.12, .1], [-.93, -.14], [-1.22, -.72], [-.82, -.6], [-.9, -1.3], [-.46, -.94], [-.3, -1.72], [.05, -1.04], [.42, -1.56], [.54, -.88], [.98, -1.2], [.86, -.54], [1.24, -.62], [.96, -.1], [1.14, .14], [.86, .5], [.5, .92]];
        const flame = (r, c, a, sp, edge) => { const at = (i, q) => { const [x, y] = T[i % T.length], tip = i % 2 && y < .2 ? 1 : 0, w = tip * .09; return [x + w * Math.sin(S.s * sp + i * 1.9), y + w * 1.4 * Math.sin(S.s * sp * .8 + i)]; }, pts = []; for (let i = 0; i < T.length; i++) { const a0 = at(i), b = at(i + 1); for (let j = 0; j < 5; j++) { const q = j / 5, bow = .09 * pulse(q) * (i % 2 ? 1 : -1); pts.push([X + r * (lerp(a0[0], b[0], q) + bow * (a0[1] < -.2 ? .6 : 0)), Y + r * (lerp(a0[1], b[1], q) + .1 * pulse(q) * (a0[1] < .1 ? 1 : .5))]); } } S.shape(pts, c, a, edge, 3); };
        S.glow(X, Y, R * 2.5, '#c0287a', .5 * rise); flame(R, '#a81f2c', rise, 7, '#1a0610'); flame(R * .87, col, rise, 9, null); flame(R * .68, '#ffb23c', rise, 11, null);
        // Ripples of light run over the face, like a stone dropped in burning water.
        for (let j = 0; j < 3; j++) { const q = (S.s * .5 + j / 3) % 1; S.ring(X, Y + R * .1, R * .8 * q, 2.4, '#fff0b0', .4 * rise * (1 - q), 1.05); }
        const ex = R * .33, ey = Y - R * .12, lit = .6 + .4 * S.e(2.2, 2.6);
        for (const d of [-1, 1]) { S.shape([[X + d * ex * .25, ey + R * .1], [X + d * ex * 1.75, ey - R * .2], [X + d * ex * 1.6, ey + R * .12], [X + d * ex * .7, ey + R * .19]], '#2a0614', rise, null); S.glow(X + d * ex, ey + R * .03, R * .3, '#fff6c0', lit * rise); S.oval(X + d * ex, ey + R * .04, R * .14, R * .065, '#ffffff', rise, null, 1, d * -.3); }
        S.shape([[X - R * .07, Y + R * .22], [X, Y + R * .1], [X + R * .07, Y + R * .22]], '#7a1420', .8 * rise, null);
        const open = R * (.07 + .2 * mouth + .03 * Math.sin(S.s * 13) * S.on(1.7, 2.9)); S.shape([[X - R * .42, Y + R * .36], [X - R * .2, Y + R * .42 - open * .3], [X, Y + R * .38 - open * .2], [X + R * .2, Y + R * .42 - open * .3], [X + R * .42, Y + R * .36], [X + R * .26, Y + R * .46 + open], [X, Y + R * .5 + open * 1.15], [X - R * .26, Y + R * .46 + open]], '#2a0614', rise, null);
        if (mouth > 0) S.glow(X, Y + R * .5, R * .5 * mouth, '#ffe27a', mouth);
      }
      // Whoever he is looking at hangs there, very small.
      const lift = 26 * S.e(1.4, 2.2) * (1 - S.q(4.3, 4.7) ** 2), shut = S.e(2.3, 3) * (1 - S.q(3.7, 3.78)), burnt = S.s >= 3.75;
      if (S.s < 4.3) S.def({ up: lift + 3 * Math.sin(S.s * 4) * S.e(1.5, 2), rot: burnt ? .25 * Math.sin(S.s * 30) * (1 - S.q(3.75, 4.2)) : 0, mid: 1, sx: 1 - .14 * shut, tint: burnt ? 'burnt' : null, pose: S.pose([[0, 'dazed'], [1, 'dazed'], [1.8, 'stand'], [2.6, 'stand'], [3, 'star'], [3.75, 'hang', 'snap'], [4.2, 'limp']]) }); else S.fall(G, S.o(4.3, 4.75), { tint: 'burnt' });
      if (S.on(2.1, 3.78)) for (const d of [-1, 1]) { const q = S.e(2.2, 3), x = G + d * lerp(210, 36, q), y = -lift - S.HB * .45; S.glow(x, y, 62, neon[d > 0 ? 1 : 0], .6); S.oval(x, y, 31, 31, '#2c1244', 1, '#0c0c12', 3); S.oval(x, y, 31, 31, null, 1, neon[d > 0 ? 1 : 0], 1.8); for (let j = 0; j < 4; j++) S.dot(x - 14 + 9 * j, y - 13 + 8 * ((j * 3) % 4), 3 + j % 3, '#4a2470'); }
      if (S.on(3.1, 4.15)) { const k = S.o(3.1, 3.3) * (1 - S.q(3.95, 4.15)), ty = -lift - S.HB * .5; S.beam(X, Y + R * .5, lerp(X, G, S.o(3.1, 3.3)), lerp(Y + R * .5, ty, S.o(3.1, 3.3)), 34 * k, col); if (S.s > 3.3) S.fire(G, ty + 30, 60, 90, k); }
      S.flash(3.75, .16, '#ffe2a0', .7); S.boom(G, -lift - S.HB * .45, 74, 3.75, .8, col);
      if (p.bargain) S.say('B', 'Dormammu, I\'ve come to bargain.', 1.3, 1.05);
      if (p.bargain) S.say('A', 'No.', 2.42, .6, 0); if (p.word) S.word(p.word, X + 4, Y - R * .9, 2.5, '#a81f2c', 30, .6); S.land(G, 4.72);
    } },
    /* The Rod goes up, the Negative Zone tears open, and the Wave comes through it. What is left gets the Rod itself. */
    annihilationwave: { dur: 5.4, ko: 3.85, hits: [[.35, 'cast', 'cosmic'], [1.1, 'cast', 'wind'], [1.9, 'hit', 'jab'], [2.3, 'hit', 'jab'], [2.7, 'hit', 'jab'], [3.45, 'cast', 'beam'], [3.85, 'hit', 'beam', 'boom'], [4.85, 'fall']], draw(S, p) {
      const col = p.color || '#ffd86a', H = S.HA / 100, dark = S.e(.2, .9) * (1 - S.e(4.6, 5.3)), rift = S.o(.55, 1.2) * (1 - S.e(4, 4.6)), rx = -G - 18, ry = -S.HA - 62, up = 30 * S.e(.2, .8) * (1 - S.e(4.7, 5.2));
      S.fill('#0c1030', .8 * dark);
      for (let j = 0; j < 26; j++) S.dot(-280 + 560 * S.hash(j), -270 * S.hash(j + 60), 1.1 + 1.3 * S.hash(j * 7), '#dfe6ff', .8 * dark);
      // The way into the Negative Zone: a ragged hole in the sky with a sick green light behind it.
      if (rift > 0) { const edge = (r, c, a, e) => S.shape(Array.from({ length: 26 }, (_, i) => { const a1 = i / 26 * TAU, q = (i % 2 ? .78 : 1.06 + .22 * S.hash(i)) * r; return [rx + Math.cos(a1) * 104 * q, ry + Math.sin(a1) * 50 * q]; }), c, a, e, 3); S.glow(rx, ry, 170 * rift, '#8dff6a', .5 * rift); edge(rift, '#8e5bd0', 1, '#0c0c12'); edge(rift * .84, '#10240e', 1, null); S.glow(rx, ry, 70 * rift, '#8dff6a', .7); }
      const bug = (x, y, a, z, c) => { const f = Math.sin(S.s * 60 + x) * 5 * z, u = Math.cos(a), v = Math.sin(a), q = (m, n) => [x + (u * m - v * n) * z, y + (v * m + u * n) * z]; for (const d of [-1, 1]) S.shape([q(1, 0), q(-9, d * (12 + f / z)), q(-13, d * 4)], '#d8ffe0', .8, '#0c0c12', 1); S.shape([q(11, 0), q(4, 5), q(-9, 4.5), q(-16, 0), q(-9, -4.5), q(4, -5)], c, 1, '#0c0c12', 1.6); for (const d of [-1, 1]) { S.line([q(10, d * 2), q(16, d * 5), q(18, d * 1.5)], 1.8, '#0c0c12'); S.dot(...q(6, d * 2.4), 1.6 * z, '#ffe14a'); } };
      S.att({ up, pose: S.pose([[0, 'guard'], [.35, 'armsUp'], [1.5, 'armsUp'], [1.8, 'point', 'snap'], [3, 'point'], [3.25, 'armsUp'], [3.5, 'point', 'snap'], [4.5, 'point'], [5.2, 'guard']]) });
      const rodX = S.on(1.8, 3.2) || S.s > 3.5 ? -G + 32 * H : -G + 8, rodY = S.on(1.8, 3.2) || S.s > 3.5 ? -up - S.HA * .5 : -up - S.HA * 1.02, charge = S.e(.3, .8) * (1 - S.e(1.4, 1.8)) + S.e(3.1, 3.5) * (1 - S.e(4.3, 4.6));
      S.glow(rodX, rodY, 54 * charge, col, .9); for (let j = 0; j < 6; j++) { const a = S.s * 6 + j * TAU / 6; S.dot(rodX + Math.cos(a) * 24 * charge, rodY + Math.sin(a) * 24 * charge, 2.6, '#ffffff', charge); }
      // Thousands of them, out of the hole and down.
      const in0 = S.e(1.2, 1.7), eaten = S.q(1.8, 3.1), lift = 34 * S.e(2, 2.9) * (1 - S.q(4.35, 4.8) ** 2), shot = S.s >= 3.85, cx = G, cy = -lift - S.HB * .48;
      if (S.s < 4.4) S.def({ x: G + (S.on(1.8, 3.3) ? 3 * Math.sin(S.s * 50) : 0), up: lift, rot: shot ? .3 * S.o(3.85, 4.1) : 0, mid: 1, tint: shot ? 'burnt' : null, pose: S.pose([[0, 'dazed'], [1.3, 'stand'], [1.8, 'star', 'snap'], [3.2, 'star'], [3.85, 'hang', 'snap'], [4.3, 'limp']]) }); else S.fall(G, S.o(4.4, 4.8), { tint: 'burnt' });
      if (S.on(1.1, 3.5)) for (let j = 0; j < 30; j++) { const q = (S.s * 1.15 + S.hash(j)) % 1; if (S.s - q / 1.15 < 1 || S.s - q / 1.15 > 2.7) continue; const bend = (S.hash(j * 3) - .5) * 120, at = k => [lerp(rx, cx, k) + bend * .25 * pulse(k), lerp(ry, cy, k * k) + bend * pulse(k) * .6], a = at(q), b = at(Math.min(1, q + .03)); bug(a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]), .7 + .8 * q, j % 3 ? '#6a8a3a' : '#7a4ab0'); }
      if (S.on(1.7, 3.88)) { const n = Math.round(30 * Math.min(1, in0 * eaten * 2.4)), fling = S.e(3.2, 3.85); for (let j = 0; j < n; j++) { const a = S.hash(j) * TAU + S.s * (j % 2 ? 7 : -6), r = (16 + 44 * S.hash(j * 5)) * (1 + 3.5 * fling); bug(cx + Math.cos(a) * r, cy + Math.sin(a) * r * .95, a + (j % 2 ? 1.6 : -1.6), 1.1, j % 3 ? '#6a8a3a' : '#7a4ab0'); } }
      if (S.on(3.5, 4.35)) { const k = S.o(3.5, 3.62) * (1 - S.q(4.1, 4.35)), g = S.o(3.5, 3.84); S.beam(rodX, rodY, lerp(rodX, cx + (shot ? 260 : 0), shot ? 1 : g), lerp(rodY, cy, g), 30 * k, col); }
      S.flash(3.85, .15, '#fff6d8', .7); S.boom(cx, cy, 78, 3.85, .8, col); S.burst(cx, cy, 130, S.q(3.85, 4.2), col, 14);
      S.word(p.word || 'SKREEE!', G - 6, -S.HB - 74, 1.95, '#6a8a3a', 26, .8); S.land(G, 4.78);
    } },
    /* Only the clothes are left. */
    vanish: { dur: 3.6, ko: 1.7, hits: [[.4, 'cast', 'saber'], [1.7, 'hit', 'saber'], [2.4, 'cast', 'wind']], draw(S, p) {
      const near = S.e(.2, .8), ax = lerp(-G, G - 54, near) - (2 * G - 54) * S.e(2.9, 3.5), col = p.color || '#ff4b4b', k = S.e(1.7, 2.2); S.att({ x: ax, pose: S.pose([[0, 'guard'], [.8, 'cutHigh'], [1.5, 'cutHigh'], [1.7, 'cutDown', 'snap'], [2.3, 'cutDown'], [2.8, 'stand']]) });
      S.def({ pose: S.pose([[0, 'guard'], [.7, 'guard'], [1.2, 'stand']]), alpha: 1 - k, tint: S.s > 1.5 ? '+empty' : null, noShadow: k > .3 }); S.slash(G - 8, chest(S), 58, -1.8, 1.4, S.q(1.62, 1.92), col, 20);
      if (k > 0) { const d = S.o(1.8, 2.4); S.shape([[G - 28, 0], [G - 20 + 4 * (1 - d), -12 - 50 * (1 - d)], [G + 2, -17 - 62 * (1 - d)], [G + 22 - 4 * (1 - d), -10 - 50 * (1 - d)], [G + 30, 0]], '#8a6a44', k); S.line([[G - 12, -3], [G - 4, -13], [G + 10, -4]], 2, '#5a4228', d); S.box(G + 22, -6, 20, 6, 2, '#b8c0c8', d); for (let j = 0; j < 16; j++) { const v = S.q(1.75 + S.hash(j) * .5, 2.8 + S.hash(j) * .5); if (v > 0 && v < 1) S.dot(G + (S.hash(j + 4) - .5) * 60, -20 - v * 150, 3, '#bfe6ff', pulse(v)); } } if (p.say) S.say('A', p.say, .15, 1.2);
    } },
    /* A stamp on the ground shakes a snow slope loose: it rolls over the victim, who is left in a drift with a hat of snow. */
    avalanche: { dur: 4.2, ko: 2.1, hits: [[.55, 'hit', 'stomp', 'rocks'], [1, 'cast', 'quake'], [1.5, 'cast', 'wind'], [2.1, 'hit', 'smash', 'rocks'], [3.9, 'fall']], draw(S, p) {
      const col = p.color || '#e6f4ff', shade = '#a9cfe8', front = lerp(G + 330, G - 34, S.q(1, 2.1) ** 1.5), rest = S.e(2.1, 2.6), melt = S.e(3.5, 3.95), shake = S.on(.55, 2.3) ? 3 * Math.sin(S.s * 60) : 0;
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'armsUp'], [.55, 'slam', 'snap'], [1.1, 'slam'], [1.6, 'point'], [2.6, 'point'], [3.1, 'stand']]) });
      S.land(-G + 20, .55, 54); S.word(p.word || 'RUMBLE!', 0, -150, .8, '#8fd0ff', 26, 1);
      if (S.s < 2.1) S.def({ x: G + shake, pose: S.pose([[0, 'dazed'], [1.2, 'dazed'], [1.6, 'armsUp']]) }); else if (melt < 1) { S.c.save(); S.c.beginPath(); S.c.rect(-1500, -1100, 3000, 1100); S.c.clip(); S.def({ up: -S.HB * .42 * (1 - melt), pose: 'dazed', tint: 'ice', noShadow: 1 }); S.c.restore(); } else S.fall(G, 1);
      if (S.on(1, 2.6)) for (let j = 0; j < 26; j++) { const back = S.hash(j) * 210, r = 15 + 22 * S.hash(j * 3), x = front + back + r * .4, y = -r * .5 - back * .62 * (1 - rest) * S.hash(j * 5) - 6 * Math.abs(Math.sin(S.s * 11 + j)); S.oval(x, y, r, r * .85, j % 4 ? col : shade, 1 - rest, '#7fa8c4', 1.6); }
      if (rest > 0 && melt < 1) { const h = 58 * rest * (1 - melt); S.shape([[G - 74, 2], [G - 52, -h * .5], [G - 22, -h * .92], [G + 8, -h], [G + 40, -h * .7], [G + 78, 2]], col, 1, '#7fa8c4'); S.line([[G - 40, -h * .3], [G - 10, -h * .5], [G + 22, -h * .36]], 3, shade); const top = -S.HB * .58 * (1 - melt); S.oval(G, top - 3, 15, 7, '#ffffff', 1 - melt, '#7fa8c4', 1.6); S.dizzy(G, top - 16, S.s > 2.7 ? 1 - melt : 0); }
      S.burst(G, -44, 104, S.q(2.1, 2.5), '#ffffff', 18); S.flash(2.1, .2, '#e8f6ff', .7);
      for (let j = 0; j < 30; j++) { const v = (S.s * (.35 + .3 * S.hash(j)) + S.hash(j * 7)) % 1; S.dot((S.hash(j * 3) - .5) * 460 - v * 40, -230 + v * 230, 1.6 + 1.8 * S.hash(j * 9), '#ffffff', .85 * S.e(.9, 1.5) * (1 - S.e(3.4, 4))); }
      if (p.say) S.say('A', p.say, 2.6, 1);
    } },
    /* A horn in a blizzard: he fades into the white, pale eyes open here and there in the dark, and one blow comes from behind. */
    wraith: { dur: 4.8, ko: 3, hits: [[.35, 'cast', 'wind'], [.95, 'cast', 'sonic'], [2.45, 'cast', 'shadow'], [3, 'hit', 'smash', 'star'], [4.55, 'fall']], draw(S, p) {
      const col = p.color || '#dff1ff', night = S.e(.2, .9) * (1 - S.e(3.7, 4.3)), gone = S.e(.5, 1.1), here = S.e(2.3, 2.7), left = S.e(3.4, 3.8), home = S.e(4, 4.5), behind = S.s > 2 && S.s < 3.85;
      S.fill('#0a1424', .8 * night);
      for (const [x, y, a, b] of [[-96, -96, 1.15, 1.6], [150, -70, 1.5, 1.95], [-30, -128, 1.85, 2.3]]) { const k = pulse(S.q(a, b)); for (const d of [-1, 1]) { S.glow(x + d * 8, y, 13 * k, '#bfe6ff', .8 * k); S.dot(x + d * 8, y, 2.8, '#ffffff', k); } }
      if (behind) S.att({ x: G + 58, face: -1, alpha: here * (1 - left), noShadow: 1, pose: S.pose([[0, 'fist'], [2.8, 'fist'], [3, 'point', 'snap'], [3.4, 'stand']]) }); else S.att({ alpha: S.s < 2 ? 1 - gone : home, noShadow: gone > .3 && home < .7, pose: 'stand' });
      if (S.s < 3) S.def({ x: G + (S.s > 1 ? 1.8 * Math.sin(S.s * 46) : 0), face: S.on(1.15, 1.6) || S.on(1.95, 2.45) ? -1 : 1, pose: S.pose([[0, 'dazed'], [1, 'guard'], [2.4, 'guard'], [2.7, 'armsUp']]), tint: S.on(2.93, 3) ? 'white' : null }); else S.fall(G, S.q(3.05, 3.75));
      for (let i = 0; i < 3; i++) S.ring(-G - 70, -70, 330 * S.o(.95 + i * .16, 1.9 + i * .16), 3, col, .5 * (1 - S.q(.95 + i * .16, 1.9 + i * .16)), .5);
      S.word('HROOOM!', -40, -150, .95, '#8fd0ff', 25, .9); S.say('D', p.say, 1.85, .85);
      for (let j = 0; j < 54; j++) { const v = (S.s * (.55 + .5 * S.hash(j)) + S.hash(j * 7)) % 1; S.dot(290 - v * 580 + 30 * Math.sin(j), -250 + S.hash(j * 3) * 250 + v * 40, 1.4 + 2.2 * S.hash(j * 9), '#ffffff', .85 * S.e(.15, .7) * (1 - S.e(4, 4.6))); }
      S.burst(G + 8, chest(S), 104, S.q(3, 3.4), '#ffffff', 16); S.flash(3, .18, '#e8f6ff', .7);
    } },
    /* Two cuts that cross: down through from either side, a still beat, and the X lights up. */
    crosscut: { dur: 3.5, ko: 2.05, hits: [[.55, 'cast', 'blade'], [.95, 'cast', 'blade'], [2.05, 'hit', 'blade', 'star'], [3.3, 'fall']], draw(S, p) {
      const col = p.color || '#c8d2dc', first = S.e(.35, .6), second = S.e(.75, 1), ax = lerp(-G, G + 58, first) - 116 * second - (G - (G - 58) + 14) * S.e(2.6, 3.1), y = chest(S), lit = S.q(1.75, 2.05), gone = 1 - S.q(2.2, 2.7);
      S.fill('#07070d', .45 * S.e(.2, .5) * (1 - S.e(2.1, 2.5)));
      if (S.s < 2.05) S.def({ x: G + (S.s > 1.75 ? 2.5 * Math.sin(S.s * 70) : 0), pose: S.pose([[0, 'dazed'], [.55, 'reel', 'snap'], [1.3, 'dazed']]), tint: S.on(1.98, 2.05) ? 'white' : null }); else S.fall(G, S.q(2.6, 3.3));
      S.att({ x: ax, face: second > .5 || first < .5 ? 1 : -1, pose: S.pose([[0, 'cutHigh'], [.35, 'cutHigh'], [.58, 'cutDown', 'snap'], [.75, 'cutHigh'], [.98, 'cutDown', 'snap'], [1.9, 'cutDown'], [2.5, 'stand']]) });
      if (S.on(.35, .62)) S.streaks(ax, -50, 120, 60, col); S.slash(G, y, 62, -2.5, .6, S.q(.42, .75), col, 18); S.slash(G, y, 62, -.6, -3.7, S.q(.82, 1.15), col, 18);
      if (S.s > 1.1 && gone > 0) for (const d of [-1, 1]) { const L = 26 + 46 * lit; S.line([[G - L * d, y - L], [G + L * d, y + L]], 4 + 10 * lit, col, (.35 + .5 * lit) * gone); S.line([[G - L * d, y - L], [G + L * d, y + L]], 1.6 + 3 * lit, '#ffffff', gone); }
      S.glow(G, y, 110 * lit, '#ffffff', .6 * gone); S.burst(G, y, 112, S.q(2.05, 2.45), col, 16); S.flash(2.05, .18); S.word(p.word || 'SHINNG!', G - 6, -S.HB - 34, 2.08, '#8fd0ff', 28, .8); if (p.say) S.say('A', p.say, 2.45, .95);
    } },
    /* Shield work by the numbers: left, right, up under the chin, and the shield comes down flat on top. */
    bulwark: { dur: 3.9, ko: 2.45, hits: [[.7, 'hit', 'smash', 'star'], [1.15, 'hit', 'smash', 'star'], [1.65, 'hit', 'smash', 'star'], [2.45, 'hit', 'smash', 'rocks'], [3.65, 'fall']], draw(S, p) {
      const col = p.color || '#b98a4a', near = S.e(.2, .55) * (1 - S.e(3, 3.5)), ax = lerp(-G, G - 62, near), beats = [.7, 1.15, 1.65], up = S.on(1.65, 2.45) ? 96 * Math.sin(S.q(1.65, 2.45) * Math.PI * .92) : 0, flat = S.on(2.45, 3.15) ? 1 - .5 * (1 - S.e(2.75, 3.15)) : 1, push = beats.map(t => pulse(S.q(t - .16, t + .16)));
      if (S.s < 3.15) S.def({ x: G + 9 * push[0] + 13 * push[1], up, rot: up ? -.35 * S.q(1.65, 2.1) + .35 * S.q(2.1, 2.45) : 0, mid: 1, sy: flat, sx: 2 - flat, pose: S.pose([[0, 'dazed'], [.7, 'reel', 'snap'], [1, 'dazed'], [1.15, 'reel', 'snap'], [1.5, 'dazed'], [1.65, 'star', 'snap'], [2.45, 'dazed', 'snap']]) }); else S.fall(G, S.q(3.15, 3.65));
      S.att({ x: ax, up: 34 * pulse(S.q(2.05, 2.5)), tint: '+empty', pose: S.pose([[0, 'guard'], [.54, 'windup'], [.7, 'cross', 'snap'], [.98, 'windup'], [1.15, 'cross', 'snap'], [1.45, 'windup'], [1.65, 'fist', 'snap'], [2.05, 'armsUp'], [2.45, 'slam', 'snap'], [2.9, 'slam'], [3.2, 'stand']]) });
      const low = S.s < 1.45 ? 0 : S.s < 2.05 ? 1 : 2, sx = ax + 24 + 20 * (push[0] + push[1]), sy = low === 1 ? -58 - 44 * S.o(1.5, 1.7) : low === 2 ? lerp(-150, -S.HB * .62, S.q(2.25, 2.45) ** 2) : -58, x = low === 2 && S.s < 3 ? lerp(sx, G - 6, S.e(2.05, 2.3)) : sx, thin = low === 2 && S.s < 3 ? .28 : 1;
      S.oval(x, sy, 25, 25 * thin, col, 1, '#0c0c12', 3); S.oval(x, sy, 18, 18 * thin, null, 1, '#5a3c1c', 2.2); S.oval(x, sy, 6.5, 6.5 * Math.max(.5, thin), '#d8dee8', 1, '#0c0c12', 2);
      beats.forEach((t, j) => { S.burst(G - 14, j === 2 ? -S.HB * .8 : chest(S), 52 + 8 * j, S.q(t, t + .28), '#ffe45c', 12); S.word(['ONE', 'TWO', 'THREE'][j], G - 4, -S.HB - 26, t, '#ffd23f', 19 + 4 * j, .4); });
      S.burst(G, -S.HB * .5, 104, S.q(2.45, 2.85), '#ffffff', 18); S.land(G, 2.45, 66); S.word(p.word || 'CLANG!', G - 4, -S.HB - 34, 2.47, '#ff8a4b', 32, .8); if (p.say) S.say('A', p.say, 2.85, .9);
    } },
    /* The Boys (2026-12-31): one of their own for everybody who has a way of winning nobody else does. */
    /* Rises slowly into the air, eyes aglow, and looks down once. halo: a second sun behind the head. ground: feet stay down. */
    godcomplex: { dur: 4.3, ko: 2.45, hits: [[.4, 'cast', 'wind'], [1.7, 'cast', 'beam'], [2.45, 'hit', 'beam', 'explosion'], [3.3, 'fall']], draw(S, p) {
      const col = p.color || '#ff3b2a', H = S.HA, up = (p.ground ? 0 : 92) * S.e(.2, 1.3) * (1 - S.e(3.5, 4.2)), hot = S.e(1, 1.7) * (1 - S.e(2.9, 3.3)), ey = -up - H * .8, beam = S.on(1.75, 2.95), sweep = lerp(34, chest(S) * -1, S.e(1.75, 2.4));
      S.fill('#120406', .55 * S.e(.2, .9) * (1 - S.e(3.4, 4))); if (p.halo) { const a = S.e(.7, 1.4) * (1 - S.e(3.3, 3.9)); S.glow(-G, ey, 120, '#ffd23f', .6 * a); S.ring(-G, ey - 6, 34, 5, '#ffd23f', a); for (let j = 0; j < 14; j++) { const an = j / 14 * TAU + S.s * .4; S.line([[-G + Math.cos(an) * 42, ey - 6 + Math.sin(an) * 42], [-G + Math.cos(an) * (56 + 8 * (j % 2)), ey - 6 + Math.sin(an) * (56 + 8 * (j % 2))]], 4, '#ffd23f', a); } }
      S.att({ up, pose: S.pose([[0, 'guard'], [.5, 'stand'], [1.6, 'stand'], [1.75, 'gaze', 'snap'], [2.95, 'gaze'], [3.4, 'stand']]) });
      if (S.s < 2.45) S.def({ x: G + (S.s > 1.75 ? 10 * S.q(1.75, 2.45) : 0), pose: S.pose([[0, 'guard'], [.8, 'sway'], [1.5, 'block'], [2.1, 'block'], [2.45, 'reel']]), tint: S.s > 2.2 ? 'red' : null }); else S.fall(G + 10, S.o(2.45, 3.3), { tint: 'burnt' });
      for (const d of [2, 9]) { S.dot(-G + d, ey, 3.2, col, hot); S.glow(-G + d, ey, 20, col, hot); if (beam) S.beam(-G + d, ey, G + 6 + d * .5, -sweep, 4.5, col, 1); } if (beam) for (let j = 0; j < 9; j++) S.dot(G + (S.hash(j + Math.floor(S.s * 20)) - .5) * 44, -sweep - S.hash(j * 3 + Math.floor(S.s * 20)) * 30, 2.4, '#ffe27a', .9);
      S.boom(G + 8, chest(S), 66, 2.45, .8, col); S.smoke(G + 16, 0, 40, S.q(3.2, 4.1), '#4a4444'); if (p.say) S.say('A', p.say, .15, 1.15, up * .55);
    } },
    /* Walks up, dragging it. Then the crowbar does the talking. */
    crowbar: { dur: 4.4, ko: 2.75, hits: [[.35, 'block', 'blade'], [.8, 'block', 'blade'], [1.55, 'hit', 'smash', 'star'], [2.1, 'hit', 'smash', 'star'], [2.75, 'hit', 'smash', 'star'], [3.5, 'fall']], draw(S, p) {
      const ax = lerp(-G - 40, G - 48, S.q(.1, 1.3)), H = S.HA, sw = S.s < 1.3 ? 1 : S.s < 1.55 ? lerp(1, -2.3, S.e(1.3, 1.45)) : S.s < 2.1 ? lerp(-.1, -2.3, S.e(1.75, 2)) : S.s < 2.75 ? lerp(.1, -2.6, S.e(2.3, 2.6)) : S.s < 3.2 ? .5 : 1;
      if (S.s < 1.3) for (let j = 0; j < 7; j++) S.line([[ax - 34, -2], [ax - 44 - S.hash(j + Math.floor(S.s * 24)) * 24, -4 - S.hash(j * 3 + Math.floor(S.s * 24)) * 22]], 2, '#ffd27a', .9);
      const push = 7 * (S.q(1.55, 1.7) + S.q(2.1, 2.25)); S.att({ x: ax, tint: '+empty', pose: S.pose([[0, 'stand'], [1.2, 'stand'], [1.42, 'raise'], [1.55, 'cutDown', 'snap'], [1.95, 'raise'], [2.1, 'cutDown', 'snap'], [2.55, 'cutHigh'], [2.75, 'cutUp', 'snap'], [3.4, 'stand']]) });
      if (S.s < 2.75) S.def({ x: G + push, pose: S.pose([[0, 'guard'], [1.1, 'blockLow'], [1.55, 'reel', 'snap'], [1.9, 'dazed'], [2.1, 'reel', 'snap'], [2.6, 'dazed']]) }); else S.fall(G + 14, S.o(2.75, 3.5), { up: 60 * pulse(S.q(2.75, 3.5)) + 9 * S.q(2.75, 3.5) });
      const hx = ax + (S.s < 1.3 ? -10 : 18), hy = -H * (S.s < 1.3 ? .34 : .5), an = S.s < 1.3 ? 2.35 : sw, L = 46, x1 = hx + Math.cos(an) * L, y1 = hy + Math.sin(an) * L, nx = Math.cos(an + 1.5), ny = Math.sin(an + 1.5), bar = [[hx - Math.cos(an) * 8, hy - Math.sin(an) * 8], [x1, y1], [x1 + nx * 9 + Math.cos(an) * 5, y1 + ny * 9 + Math.sin(an) * 5], [x1 + nx * 15, y1 + ny * 15]]; S.line(bar, 9, '#0c0c12'); S.line(bar, 5, '#8d95a2');
      for (const [t, w] of [[1.55, 'CLANG!'], [2.1, 'CLONK!'], [2.75, 'OI!']]) { S.burst(G - 4 + push, -S.HB * .7, 60 + (t > 2.5 ? 50 : 0), S.q(t, t + .3), '#ffd23f'); S.word(w, G + (t === 2.1 ? 26 : -20), -S.HB - 26 - (t > 2.5 ? 20 : 0), t, '#ffd23f', t > 2.5 ? 34 : 20, t > 2.5 ? .8 : .4); } if (p.say) S.say('A', p.say, 3.15, 1.1);
    } },
    /* Something under the skin gets out, grabs hold and does not let go. from: chest or hands. */
    tendrils: { dur: 4.5, ko: 3, hits: [[.5, 'cast', 'grip'], [1.2, 'hit', 'whip'], [1.95, 'hit', 'smash', 'rocks'], [2.45, 'hit', 'smash', 'rocks'], [3, 'hit', 'smash', 'rocks'], [4.1, 'fall']], draw(S, p) {
      const col = p.color || '#16121c', lite = p.lite || '#5a4a6a', hands = p.from === 'hands', grow = S.o(.4, 1.15), back = S.e(3.1, 3.7), held = S.on(1.2, 3), k = S.q(1.45, 3), sway = held && S.s > 1.45 ? Math.cos(k * TAU * 1.5) : 1, X = held ? lerp(-6, G, (sway + 1) / 2) + 8 : G, Y = held && S.s > 1.45 ? 14 + 86 * Math.abs(Math.sin(k * TAU * 1.5)) : 24 * S.e(1.2, 1.45), sx = -G + (hands ? 22 : 8), sy = -S.HA * (hands ? .5 : .46);
      S.fill(col, .35 * S.e(.2, .8) * (1 - S.e(3.2, 3.9))); S.att({ pose: S.pose([[0, 'guard'], [.35, hands ? 'cast' : 'inhale'], [.6, hands ? 'palm' : 'roar', 'snap'], [3, hands ? 'palm' : 'roar'], [3.5, 'stand']]) });
      if (S.s < 3) S.def({ x: X, up: held ? Y : 0, mid: 1, rot: held && S.s > 1.45 ? (1 - sway) * .9 : 0, pose: S.pose([[0, 'guard'], [.9, 'sway'], [1.2, 'hug', 'snap'], [3, 'hug']]) }); else S.away(3, 4.2);
      if (back < 1) for (let j = 0; j < 6; j++) { const r = grow * (1 - back), tx = lerp(sx, held ? X : G, r), ty = lerp(sy, -(held ? Y : 0) - S.HB * (.25 + j * .1), r), wob = Math.sin(S.s * 9 + j * 1.7) * 13 * r, pts = []; for (let i = 0; i <= 8; i++) { const q = i / 8; pts.push([lerp(sx, tx, q) + Math.sin(q * 7 + j) * 5 * r, lerp(sy, ty, q) - Math.sin(q * Math.PI) * (34 - j * 13) * r + wob * pulse(q)]); } S.line(pts, 9 - j * .6, '#0c0c12', r > .03 ? 1 : 0); S.line(pts, 6 - j * .5, col, r > .03 ? 1 : 0); S.line(pts, 1.6, lite, r > .03 ? .9 : 0); }
      if (held) for (let j = 0; j < 3; j++) S.oval(X, -Y - S.HB * (.3 + j * .14), 21, 6, null, 1, col, 5); for (const [t, x] of [[1.95, -6], [2.45, G], [3, -6]]) { S.land(x, t, 54); S.shards(x, -4, 60, S.q(t, t + .5), '#8a7a6a', 9, 7); } S.word(p.word || 'SLAM!', 0, -S.HB - 50, 3, lite, 32, .8); if (p.say) S.say('A', p.say, 3.4, .95);
    } },
    /* A glow in the chest, a wide blast, and whatever made the other one special leaves with it. */
    chestblast: { dur: 4.4, ko: 2.3, hits: [[.4, 'cast', 'fire'], [1.6, 'cast', 'beam'], [2.3, 'hit', 'fire', 'explosion'], [3.4, 'fall']], draw(S, p) {
      const col = p.color || '#ffb347', H = S.HA, cx = -G + 6, cy = -H * .46, heat = S.e(.3, 1.6), on = S.e(1.6, 1.75) * (1 - S.e(2.6, 2.9)), sh = heat * (1 - on) * (S.s < 1.6 ? 1 : 0);
      S.fill('#1a0c02', .6 * S.e(.2, 1) * (1 - S.e(3, 3.7))); S.att({ x: -G + Math.sin(S.s * 60) * 2.4 * sh, up: p.rise ? 30 * S.e(.9, 1.6) * (1 - S.e(2.9, 3.5)) : 0, pose: S.pose([[0, 'guard'], [.35, 'brace'], [1.5, 'brace'], [1.6, 'roar', 'snap'], [2.7, 'roar'], [3.2, 'limp'], [3.9, 'stand']]) });
      const y = cy - (p.rise ? 30 * S.e(.9, 1.6) * (1 - S.e(2.9, 3.5)) : 0); S.glow(cx, y, 20 + 70 * heat, col, (S.s < 2.9 ? heat : 1 - S.e(2.9, 3.4)) * .9); S.dot(cx, y, 5 + 6 * heat, '#fff6d8', S.s < 2.9 ? heat : 0); for (let j = 0; j < 12; j++) { const v = (S.s * 1.4 + S.hash(j)) % 1, an = S.hash(j * 5) * TAU; S.dot(cx + Math.cos(an) * 70 * (1 - v), y + Math.sin(an) * 70 * (1 - v), 2.4, col, sh * v); }
      if (on > 0) { const w = 1 + .06 * Math.sin(S.s * 50); S.shape([[cx, y - 8], [430, y - 130 * w], [430, 60], [cx, y + 8]], col, .55 * on, null); S.shape([[cx, y - 5], [430, y - 78 * w], [430, 30], [cx, y + 5]], '#ffe9a8', .7 * on, null); S.shape([[cx, y - 3], [430, y - 34], [430, -10], [cx, y + 3]], '#ffffff', .85 * on, null); }
      if (S.s < 2.3) S.def({ x: G + 16 * S.q(1.7, 2.3), pose: S.pose([[0, 'guard'], [1.2, 'sway'], [1.7, 'block', 'snap'], [2.3, 'block']]), tint: S.s > 1.75 ? 'white' : null }); else S.fall(G + 20, S.o(2.7, 3.4), { tint: 'grey' }); S.boom(G + 10, chest(S), 78, 2.3, .8, col);
      const lost = S.q(2.5, 3.9); if (lost > 0 && lost < 1) for (let j = 0; j < 16; j++) { const v = clamp(lost * 1.4 - S.hash(j) * .4, 0, 1); S.star(G + 18 + (S.hash(j * 3) - .5) * 60 + Math.sin(S.s * 4 + j) * 6, -30 - v * 170, 6 * pulse(v) + .1, j % 2 ? '#8fdcff' : '#d8b0ff', pulse(v)); } if (p.word) S.word(p.word, G, -S.HB - 60, 2.95, '#8fdcff', 24, .9); if (p.say) S.say('A', p.say, .35, 1.1);
    } },
    /* Gone. Then a line of dust through the other one, and he is standing on the far side. */
    runthrough: { dur: 4, ko: 1.75, hits: [[.55, 'cast', 'wind'], [1.75, 'hit', 'missile', 'zap'], [1.95, 'cast', 'wind'], [3.1, 'fall']], draw(S, p) {
      const col = p.color || '#58b8ff', run = S.q(1.62, 1.86), gone = S.s > .55 && S.s < 1.62, X = lerp(-430, 210, run);
      if (S.s < .55) { S.att({ pose: S.pose([[0, 'guard'], [.3, 'crouched'], [.55, 'ready']]), x: -G }); } else if (S.s < 2.3) { S.streaks(-G - 10, -40, 330, 70, col, 1 - S.q(.55, .85)); S.smoke(-G, 0, 44, S.q(.55, 1.05)); if (!gone && run < 1) { S.att({ x: X, pose: 'flykick', sx: 1.25 }); S.streaks(X, -44, 420, 78, col, 1, 16); } }
      if (S.s >= 1.86) S.att({ x: 176, face: -1, pose: S.pose([[1.86, 'crouched'], [2.3, 'stand'], [2.9, 'stand'], [3.3, 'armsUp']]) }); S.land(176, 1.86, 50);
      const spin = S.q(1.75, 3.1); if (S.s < 1.75) S.def({ face: Math.floor(S.s * 3) % 2 && gone ? -1 : 1, pose: S.pose([[0, 'guard'], [.8, 'stand'], [1.4, 'stand']]) }); else S.def({ x: G - 26 * S.e(2.6, 3.1), sx: S.s < 2.7 ? Math.cos((1 - (1 - S.q(1.75, 2.7)) ** 2) * TAU * 5) || .05 : 1, up: 34 * pulse(S.q(1.75, 2.7)) + 9 * S.e(2.7, 3.1), rot: -1.45 * S.e(2.7, 3.1), pose: S.s < 2.7 ? 'star' : 'fallen', noShadow: S.s < 2.7 });
      if (S.on(1.75, 2.7)) for (let j = 0; j < 5; j++) S.ring(G, -14 - j * 20, 30 + j * 5, 3, col, .7 * (1 - spin), .28); S.text('?', G, -S.HB - 18, 24, '#ffffff', S.on(.9, 1.6) ? 1 : 0); S.burst(G, chest(S), 120, S.q(1.75, 2.1), '#ffffff', 18); S.word(p.word || 'VRRRM!', G - 20, -S.HB - 40, 1.76, col, 30, .8); if (p.say) S.say('A', p.say, 2.4, 1.2);
    } },
    /* Every light in the place goes out and comes back through one pair of hands. */
    lightsout: { dur: 4.4, ko: 2.7, hits: [[.4, 'cast', 'zap'], [.8, 'cast', 'zap'], [1.2, 'cast', 'zap'], [2.4, 'cast', 'beam'], [2.7, 'hit', 'spell', 'star'], [3.6, 'fall']], draw(S, p) {
      const col = p.color || '#ffe9a0', H = S.HA, dark = S.e(.2, 1.5) * (1 - S.e(2.4, 2.6)), up = 40 * S.e(1.1, 2.1) * (1 - S.e(3.4, 4)), cx = -G, cy = -H * .52 - up, power = S.e(.5, 2.3); S.fill('#04050c', .86 * dark);
      [-190, -40, 110, 230].forEach((x, i) => { const t = .4 + i * .3, off = S.q(t, t + .12), y = -196 + (i % 2) * 12; S.line([[x, -420], [x, y - 10]], 2, '#15151c'); S.shape([[x - 13, y], [x - 6, y - 11], [x + 6, y - 11], [x + 13, y]], '#4a4f5c'); S.dot(x, y + 3, 6, off < 1 ? '#fff3c4' : '#3a3f4a'); S.glow(x, y + 10, 70, '#ffe9a0', off < 1 ? .7 : 0); if (S.on(t, t + .7)) S.bolt(x, y, cx + 10, cy, col, 3, i, 1 - S.q(t + .4, t + .7)); });
      S.glow(cx, cy, 30 + 90 * power, col, power * (1 - S.e(3, 3.6))); S.att({ up, pose: S.pose([[0, 'guard'], [.4, 'armsUp'], [1.6, 'gather'], [2.3, 'gather'], [2.45, 'palm', 'snap'], [3.1, 'palm'], [3.6, 'stand']]) });
      if (S.s < 2.7) S.def({ pose: S.pose([[0, 'guard'], [.7, 'sway'], [1.7, 'temple'], [2.5, 'block', 'snap']]) }); if (S.on(2.42, 3.1)) S.beam(cx + 26, cy, G + 8, chest(S), 34 * (1 - S.q(2.8, 3.1)), col); S.flash(2.42, .5, '#fffbe8', 1);
      if (S.s >= 2.7) S.fall(G + 6, S.o(3, 3.6), { tint: S.s < 3 ? 'white' : null }); const st = S.q(2.7, 3.6); if (st > 0 && st < 1) for (let j = 0; j < 10; j++) { const an = j / 10 * TAU + .3; S.star(G + Math.cos(an) * 120 * S.o(2.7, 3.5), chest(S) + Math.sin(an) * 80 * S.o(2.7, 3.5), 9 * (1 - st), col, 1 - st); } S.burst(G, chest(S), 130, S.q(2.7, 3.1), col, 20); if (p.say) S.say('A', p.say, 3.3, 1);
    } },
    /* A friend from the sea, and a big one. */
    whalefall: { dur: 4.5, ko: 2.8, hits: [[.4, 'cast', 'sonic'], [.8, 'cast', 'sonic'], [1.2, 'cast', 'sonic'], [2.8, 'hit', 'quake', 'splash'], [3.7, 'cast', 'water']], draw(S, p) {
      const col = p.color || '#3f9ae0', drop = S.q(2.3, 2.8) ** 2, y = lerp(-520, 0, drop), sq = 1 - .16 * pulse(S.q(2.8, 3.05)), shade = S.e(1.5, 2.7); S.fill('#06283a', .35 * S.e(.2, .8) * (1 - S.e(3.8, 4.3)));
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'temple'], [1.5, 'temple'], [1.8, 'call'], [2.8, 'call'], [3.3, 'armsUp']]) }); for (let j = 0; j < 4; j++) { const v = S.q(.4 + j * .3, 1.3 + j * .3); if (v > 0 && v < 1) S.ring(-G + 4, -S.HA * .82, 14 + 120 * v, 3, '#bfeaff', 1 - v); }
      S.oval(G + 14, 2, 100 * shade, 13 * shade, '#000000', .4 * shade); S.def({ x: G, sy: S.s < 2.8 ? 1 : .3, sx: S.s < 2.8 ? 1 : 1.25, pose: S.pose([[0, 'guard'], [1.2, 'stand'], [1.9, 'armsUp'], [2.7, 'duck']]) });
      if (S.s > 2.3) { const c = S.c; c.save(); c.translate(G + 18, y); c.scale(1.08, sq); S.shape([[-104, -30], [-96, -58], [-62, -78], [-8, -84], [44, -70], [84, -48], [112, -74], [134, -82], [126, -54], [140, -36], [112, -38], [82, -20], [36, -4], [-40, 0], [-88, -8]], '#3a5f7a'); S.shape([[-102, -24], [-60, -22], [0, -18], [52, -14], [34, -4], [-40, 0], [-88, -8]], '#d8e6ee'); for (let i = 0; i < 5; i++) S.line([[-90 + i * 24, -14], [-74 + i * 24, -6]], 2, '#8aa4b4'); S.dot(-70, -42, 5, '#15151c'); S.dot(-71, -43.5, 1.6, '#ffffff'); S.shape([[-24, -20], [0, 12], [18, -16]], '#2f4f68'); c.restore(); }
      const j0 = S.q(3.3, 4.2); if (j0 > 0 && j0 < 1) for (let j = 0; j < 14; j++) S.dot(G - 20 + (S.hash(j) - .5) * 60 * j0, -92 - 90 * pulse(Math.min(1, j0 * 1.2 - S.hash(j) * .2)), 5, '#bfeaff', 1 - j0); S.land(G + 10, 2.8, 120); S.shards(G, -14, 150, S.q(2.8, 3.5), ['#bfeaff', col], 22, 9); S.word(p.word || 'WHUMP!', G - 30, -128, 2.82, col, 32, .8); if (p.say) S.say('A', p.say, 3.2, 1.2);
    } },
    /* Straight through the window, both of them, all the way down. Only one lands on top. */
    towerdive: { dur: 4.7, ko: 3.05, hits: [[.75, 'hit', 'smash', 'rocks'], [.95, 'cast', 'glass'], [1.4, 'cast', 'wind'], [3.05, 'hit', 'quake', 'rocks'], [3.9, 'cast', 'wind']], draw(S, p) {
      const col = p.color || '#d8543a', run = S.q(.35, .75) ** 2, fall = S.on(.95, 3.05), v = S.q(.95, 3.05), after = S.e(3.6, 4.4);
      if (fall) { const c = S.c; S.fill('#0c1424', 1); for (let i = -1; i < 9; i++) for (let k = 0; k < 9; k++) { const y = 420 - ((v * v * 2600 + i * 130 + 5200) % 1040), x = -390 + k * 98; S.box(x, y, 74, 88, 3, (i * 3 + k) % 4 ? '#22365a' : '#ffe9a0', .85, '#0c0c12'); } for (let j = 0; j < 14; j++) { const x = (S.hash(j) - .5) * 600, y = -((S.s * 900 + S.hash(j * 7) * 700) % 700) + 260; S.line([[x, y], [x, y + 90]], 2, '#ffffff', .5); }
        const an = Math.sin(S.s * 5) * .2; S.def({ x: 26, up: 30, mid: 1, rot: 1.4 + an, pose: 'star' }); S.att({ x: -8, up: 66, mid: 1, rot: 1.25 + an, pose: 'hug' }); S.shards(0, -80, 200, S.q(.95, 1.7), '#cfe8ff', 20, 8); }
      else if (S.s < .95) { S.box(G + 44, -210, 10, 214, 2, '#cfe8ff', S.s < .82 ? .8 : 0); S.att({ x: lerp(-G, G - 26, run) + 60 * S.q(.75, .95), tint: '+empty', pose: S.s < .7 ? S.pose([[0, 'guard'], [.35, 'crouched']]) : 'hug' }); S.def({ x: G + 70 * S.q(.75, .95), pose: S.s < .75 ? 'guard' : 'reel' }); S.streaks(lerp(-G, G - 26, run), -44, 140, 70, col, run > .05 ? 1 : 0); S.shards(G + 48, -90, 130, S.q(.82, 1.3), '#cfe8ff', 16, 9); }
      else { S.fill('#0c1424', .5 * (1 - after)); S.shape([[G - 80, 2], [G - 46, 12], [G + 50, 12], [G + 86, 2], [G + 40, -4], [G - 40, -4]], '#3a3230'); S.def({ x: G + 8, rot: 1.45, up: 4, pose: 'fallen' }); S.att({ x: lerp(G - 4, -10, after), up: 14 * (1 - after), tint: '+empty', pose: S.pose([[3.05, 'crouched'], [3.6, 'crouched'], [4.1, 'stand']]) }); }
      S.flash(3.05, .2); S.land(G, 3.05, 120); S.shards(G, -6, 150, S.q(3.05, 3.8), ['#8a7a6a', '#5a4e48'], 20, 11); S.word(p.word || 'CRASH!', G - 20, -120, 3.08, col, 34, .8); if (p.say) S.say('A', p.say, 3.75, .9);
    } },
    /* He gets there. The clothes do not. */
    clothesoff: { dur: 4.2, ko: 2.55, hits: [[.5, 'cast', 'portal'], [1.05, 'cast', 'portal'], [1.3, 'block'], [1.75, 'cast', 'portal'], [2.55, 'hit', 'smash', 'star'], [3.4, 'fall']], draw(S, p) {
      const col = p.color || '#ffb347', spots = [[0, -G, 1], [.6, G + 62, -1], [1.3, 0, 1], [1.95, G - 44, 1]], i = S.s < .5 ? 0 : S.s < 1.2 ? 1 : S.s < 1.85 ? 2 : 3, [t, x, face] = spots[i], up = i === 2 ? 130 : 0;
      const pile = (px, at) => { const k = S.o(at, at + .25); if (k <= 0) return; S.shape([[px - 24, 0], [px - 17, -10 - 34 * (1 - k)], [px + 4, -14 - 40 * (1 - k)], [px + 22, -8 - 30 * (1 - k)], [px + 27, 0]], '#4a6a9a', 1); S.line([[px - 12, -4], [px, -10], [px + 14, -4]], 2, '#23366e'); S.box(px + 22, -7, 18, 7, 3, '#f2f2ee', k); }; pile(-G, .5);
      const vis = S.s < .5 || S.s > t; if (vis) S.att({ x, face, up: up ? 120 - 60 * S.q(1.3, 1.85) : 0, pose: i === 3 ? S.pose([[1.95, 'windup'], [2.45, 'windup'], [2.55, 'cross', 'snap'], [3, 'cross'], [3.4, 'hug']]) : i === 2 ? 'armsUp' : i ? 'ready' : S.pose([[0, 'guard'], [.35, 'gather']]) });
      for (const [a, px, py] of [[.5, -G, -45], [.6, G + 62, -45], [1.2, G + 62, -45], [1.3, 0, -165], [1.85, 0, -105], [1.95, G - 44, -45]]) { const k = S.q(a, a + .3); S.ring(px, py, 46 * k, 6 * (1 - k), col, 1 - k); S.burst(px, py, 46, k, col, 8); }
      if (S.s < 2.55) S.def({ face: S.on(.7, 1.3) ? -1 : 1, pose: S.pose([[0, 'guard'], [.7, 'sway'], [1.4, 'temple'], [2, 'sway']]) }); else S.away(2.55, 3.6); S.text('!', G, -S.HB - 18, 26, '#ffffff', S.on(.7, 1.2) || S.on(1.95, 2.4) ? 1 : 0);
      if (i === 3) { S.box(G - 64, -S.HA * .4, 40, 26, 6, '#8a5a3a', S.e(2.95, 3.15)); S.text('OOPS', G - 44, -S.HA * .4 + 13, 9, '#ffffff', S.e(2.95, 3.15), null); } S.burst(G, chest(S), 120, S.q(2.55, 2.95), '#ffffff', 16); S.word(p.word || 'BAMF!', G + 6, -S.HB - 40, 2.57, col, 32, .8); if (p.say) S.say('A', p.say, 3.1, 1, 0);
    } },
    /* Preaches until the pews shake loose. */
    sermon: { dur: 4.4, ko: 2.9, hits: [[.5, 'cast', 'sonic'], [1.1, 'cast', 'sonic'], [1.7, 'cast', 'sonic'], [2.5, 'cast', 'sonic'], [2.9, 'hit', 'sonic', 'rocks'], [3.7, 'fall']], draw(S, p) {
      const col = p.color || '#ffe07a', H = S.HA, on = S.e(.1, .5), full = S.q(2.4, 2.9); S.fill('#1a0f2e', .6 * on * (1 - S.e(3.6, 4.2)));
      for (const x of [-190, -10, 90, 210]) { S.shape([[x - 24, -60], [x - 24, -160], [x, -196], [x + 24, -160], [x + 24, -60]], x < -100 ? '#7a3a9a' : x < 50 ? '#2f8f9a' : x < 150 ? '#c9282d' : '#e0b82e', .7 * on); S.line([[x, -190], [x, -62]], 3, '#0c0c12', on); S.line([[x - 24, -120], [x + 24, -120]], 3, '#0c0c12', on); } S.shape([[-G - 20, -430], [-G + 20, -430], [-G + 62, 4], [-G - 62, 4]], '#fff3c4', .28 * on, null);
      S.att({ pose: S.pose([[0, 'guard'], [.4, 'armsUp'], [1, 'point'], [1.6, 'armsUp'], [2.2, 'inhale'], [2.45, 'roar', 'snap'], [3.2, 'roar'], [3.7, 'armsUp']]) }); S.shape([[-G + 12, 0], [-G + 8, -34], [-G + 50, -34], [-G + 46, 0]], '#7a5230', on); S.box(-G + 4, -40, 50, 8, 2, '#a07040', on);
      for (let j = 0; j < 9; j++) { const at = j < 4 ? .5 + j * .5 : 2.45 + (j - 4) * .12, v = S.q(at, at + .75); if (v > 0 && v < 1) { const r = 20 + 300 * v; S.line(Array.from({ length: 11 }, (_, i) => { const a = lerp(-.55, .55, i / 10); return [-G + 10 + Math.cos(a) * r, -H * .72 + Math.sin(a) * r]; }), (j < 4 ? 4 : 10) * (1 - v) + 1, col, 1 - v); } }
      const sh = S.on(.9, 2.9) ? Math.sin(S.s * 60) * (1.5 + 4 * full) : 0; if (S.s < 2.9) S.def({ x: G + sh + 14 * full, pose: S.pose([[0, 'guard'], [.9, 'temple'], [2.3, 'kneel'], [2.6, 'temple']]) }); else S.away(2.9, 4); S.word(p.word || 'AMEN!', G - 24, -S.HB - 50, 2.92, col, 34, .85); if (p.say) S.say('A', p.say, .55, 1.4);
    } },
    /* Nobody there. And yet. */
    unseen: { dur: 4.3, ko: 2.8, hits: [[.4, 'cast', 'wind'], [1.4, 'hit', 'smash', 'star'], [1.8, 'hit', 'smash', 'star'], [2.2, 'hit', 'smash', 'star'], [2.8, 'hit', 'smash', 'star'], [3.5, 'fall']], draw(S, p) {
      const fade = 1 - S.e(.3, .8) + S.e(3.5, 4), ax = S.s < 1.3 ? lerp(-G, G - 42, S.e(.7, 1.3)) : S.s < 1.65 ? G - 42 : S.s < 2.05 ? G + 42 : G - 42, face = S.on(1.65, 2.05) ? -1 : 1; S.att({ x: ax, face, alpha: Math.min(1, fade), noShadow: fade < .5, pose: S.pose([[0, 'stand'], [1.3, 'stand'], [1.4, 'jab', 'snap'], [1.7, 'windup'], [1.8, 'hook', 'snap'], [2.1, 'chamber'], [2.2, 'sidekick', 'snap'], [2.6, 'windup'], [2.8, 'uppercut', 'snap'], [3.4, 'stand']]) });
      if (fade < .5) { const c = S.c, H = S.HA; c.save(); c.setLineDash([5, 5]); S.oval(ax, -H * .76, H * .22, H * .22, null, .35, '#dff4ff', 1.6); S.line([[ax, -H * .52], [ax, -H * .2]], 1.6, '#dff4ff', .35); c.restore(); } for (let j = 0; j < 7; j++) { const t = .7 + j * .09, x = lerp(-G, G - 46, j / 6); S.oval(x, 2 - (j % 2) * 4, 6, 2.6, '#cfe4ee', S.s > t ? .75 * (1 - S.e(3, 3.6)) : 0); }
      const [hx, hr] = S.s < 1.4 ? [0, 0] : S.s < 1.8 ? [10, .12] : S.s < 2.2 ? [-10, -.12] : [14, .16]; if (S.s < 2.8) S.def({ x: G + hx, rot: hr * (1 - S.q(S.s < 1.8 ? 1.4 : S.s < 2.2 ? 1.8 : 2.2, S.s < 1.8 ? 1.75 : S.s < 2.2 ? 2.15 : 2.6)), face: S.on(1, 1.35) || S.on(1.85, 2.15) ? -1 : 1, pose: S.pose([[0, 'guard'], [.9, 'stand'], [1.4, 'reel', 'snap'], [1.7, 'sway'], [1.8, 'reel', 'snap'], [2.2, 'hop', 'snap'], [2.6, 'dazed']]) }); else S.fall(G + 14, S.o(2.8, 3.5), { up: 80 * pulse(S.q(2.8, 3.5)) + 9 * S.q(2.8, 3.5) });
      for (const [t, y] of [[1.4, .8], [1.8, .7], [2.2, .4], [2.8, .85]]) S.burst(G, -S.HB * y, t > 2.5 ? 100 : 48, S.q(t, t + .28), '#cfe4ee', 11); S.text('?!', G, -S.HB - 20, 24, '#ffffff', S.on(.9, 1.4) || S.on(2.3, 2.75) ? 1 : 0); S.word(p.word || 'POW?', G - 6, -S.HB - 46, 2.82, '#8fb8cc', 30, .8); if (p.say) S.say('A', p.say, 3.4, .85);
    } },
    /* Bigger. Bigger. Then one step. */
    stomp: { dur: 4.5, ko: 2.95, hits: [[.5, 'cast', 'quake'], [.95, 'cast', 'quake'], [1.4, 'cast', 'quake'], [2.95, 'hit', 'quake', 'rocks'], [3.9, 'cast', 'wind']], draw(S, p) {
      const col = p.color || '#ff8fc8', z = 1 + .55 * S.e(.45, .7) + .65 * S.e(.9, 1.15) + 1.2 * S.e(1.35, 1.75) - 2.4 * S.e(3.7, 4.3), ko = S.s >= 2.95, lift = S.e(1.9, 2.5), dn = S.q(2.7, 2.95) ** 2, back = S.e(3.4, 3.8), fy = lerp(-430, lerp(-150, 0, dn), lift) - 430 * back;
      S.att({ x: -G - 30 * (z - 1), sx: z, sy: z, pose: S.pose([[0, 'guard'], [.4, 'inhale'], [1.75, 'armsUp'], [1.95, 'knee'], [2.7, 'knee'], [2.95, 'stand', 'snap'], [4, 'stand']]) }); const sh = S.e(1.9, 2.8) * (1 - back); S.oval(G, 2, 80 * sh, 12 * sh, '#000000', .45 * sh);
      S.def({ x: G, sy: ko ? .14 : 1, sx: ko ? 1.6 : 1, pose: S.pose([[0, 'guard'], [.6, 'stand'], [1.5, 'sway'], [2.1, 'armsUp'], [2.7, 'duck']]) });
      if (lift > 0 && back < 1) { S.shape([[G - 18, fy - 500], [G + 34, fy - 500], [G + 32, fy - 60], [G - 16, fy - 60]], p.leg || '#7fb8ee'); S.shape([[G - 24, fy - 66], [G + 38, fy - 66], [G + 42, fy - 14], [G - 78, fy - 14], [G - 74, fy - 34], [G - 34, fy - 44]], p.leg || '#f2f2ee'); S.box(G - 82, fy - 16, 128, 14, 5, col); for (let i = 0; i < 3; i++) S.line([[G - 40 + i * 15, fy - 46 - i * 5], [G - 28 + i * 15, fy - 34 - i * 6]], 3, col); }
      if (ko && S.s < 3.3) { const k = Math.sin(S.s * 90) * 3; S.c.translate(k, 0); } S.land(G, 2.95, 130); S.shards(G, -6, 160, S.q(2.95, 3.7), '#8a7a6a', 20, 10); S.word(p.word || 'STOMP!', G - 40, -130, 2.97, col, 36, .85); if (p.say) S.say('A', p.say, 3.3, 1, 60);
    } },
    /* Too small to see, and right in the ear. */
    earful: { dur: 4.5, ko: 3.1, hits: [[.4, 'cast', 'spell'], [1.3, 'cast', 'wind'], [1.9, 'hit', 'sonic'], [2.4, 'block'], [3.1, 'hit', 'smash', 'star'], [3.9, 'fall']], draw(S, p) {
      const col = p.color || '#ff8fc8', z = 1 - .93 * S.e(.3, .7) + .93 * S.e(3.7, 4.2), H = S.HB, ear = -H * .74, run = S.q(.75, 1.25), climb = S.q(1.25, 1.7), inEar = S.on(1.7, 3.7), x = S.s < .75 ? -G : S.s < 1.25 ? lerp(-G, G - 16, run) : S.s < 1.7 ? G - 16 : S.s < 3.7 ? G - 14 : -20, y = S.s < 1.25 ? 0 : S.s < 1.7 ? -ear * climb : 0;
      if (!inEar) S.att({ x, up: y, sx: Math.max(.07, z), sy: Math.max(.07, z), pose: S.pose([[0, 'guard'], [.3, 'crouched'], [.75, 'ready'], [3.7, 'ready'], [4.1, 'armsUp']]) }); if (S.on(.7, 1.7)) { S.ring(x, -y - 4, 13, 2, col, .9); S.dot(x, -y - 4, 3, col); S.text('tiny!', x, -y - 26, 11, '#ffffff', .9); }
      const mad = S.on(1.8, 3.1); if (S.s < 3.1) S.def({ x: G + (mad ? Math.sin(S.s * 13) * 12 : 0), rot: mad ? Math.sin(S.s * 17) * .18 : 0, face: mad && Math.floor(S.s * 6) % 2 ? -1 : 1, pose: S.pose([[0, 'guard'], [.9, 'stand'], [1.8, 'temple', 'snap'], [2.3, 'hop'], [2.6, 'temple'], [2.95, 'windup'], [3.1, 'hook', 'snap']]) }); else S.fall(G, S.o(3.1, 3.9));
      if (S.on(1.8, 3)) { S.text(p.shout || 'HEY!', G - 46, ear - 26 + 4 * Math.sin(S.s * 20), 17 + 5 * pulse(S.s * 3 % 1), col, 1); for (let j = 0; j < 3; j++) { const v = (S.s * 2 + j / 3) % 1; S.ring(G - 6, ear, 8 + 30 * v, 2.4, col, 1 - v); } } S.burst(G, -H * .74, 90, S.q(3.1, 3.5), '#ffd23f', 14); S.word(p.word || 'OW!', G, -H - 40, 3.12, '#ffd23f', 32, .8); if (S.s > 3.5) S.dizzy(G + 20, -34); if (p.say) S.say('A', p.say, 4, .45);
    } },
    /* The world goes felt. */
    feltworld: { dur: 4.6, ko: 3, hits: [[.5, 'cast', 'spell'], [1.4, 'hit', 'smash', 'star'], [1.9, 'hit', 'smash', 'star'], [2.4, 'hit', 'smash', 'star'], [3, 'hit', 'smash', 'star'], [3.8, 'fall']], draw(S, p) {
      const on = S.e(.4, .8) * (1 - S.e(4.1, 4.5)), H = S.HB, felt = ['#e0589a', '#8fc23c', '#4cc0e0'][Math.floor(S.hash(5) * 3)]; S.fill('#ffd98a', .95 * on); if (on > 0) { for (let j = 0; j < 7; j++) S.shape([[-420 + j * 130, 4], [-360 + j * 130, -70 - 24 * (j % 2)], [-290 + j * 130, 4]], j % 2 ? '#7fc06a' : '#9ad07f', on, null); S.dot(-190, -190, 34, '#ff9a3c', on); for (const d of [-9, 9]) S.dot(-190 + d, -194, 4, '#15151c', on); S.line([[-202, -182], [-190, -175], [-178, -182]], 3, '#15151c', on); }
      const near = S.e(.8, 1.25), hits = [1.4, 1.9, 2.4], done = S.s >= 3; S.att({ x: lerp(-G, G - 50, near), pose: S.pose([[0, 'temple'], [.8, 'ready'], [1.3, 'windup'], [1.4, 'cross', 'snap'], [1.8, 'windup'], [1.9, 'hook', 'snap'], [2.3, 'windup'], [2.4, 'cross', 'snap'], [2.85, 'raise'], [3, 'slam', 'snap'], [3.7, 'temple'], [4.2, 'stand']]) });
      const k = S.o(3, 3.8), hx = G + 4 * Math.sin(S.s * 40) * (S.on(1.4, 2.7) ? 1 : 0), pose = done ? P.fallen : S.pose([[0, 'guard'], [1.4, 'reel', 'snap'], [1.75, 'sway'], [1.9, 'reel', 'snap'], [2.4, 'reel', 'snap'], [2.8, 'dazed']]); if (on < .5) S.def(done ? { x: G + 8, rot: 1.45, up: 9, pose } : { pose });
      else { const c = S.c; c.save(); c.translate(hx + 10 * k, done ? -14 * k : 0); c.rotate(1.4 * k + (S.on(1.4, 2.7) ? Math.sin(S.s * 22) * .14 : 0)); for (const d of [-1, 1]) { S.line([[d * 9, -H * .24], [d * 11, -2]], 11, '#0c0c12'); S.line([[d * 9, -H * .24], [d * 11, -2]], 8, felt); S.line([[d * 16, -H * .46], [d * 34, -H * (.34 + .16 * Math.sin(S.s * 12 + d))]], 10, '#0c0c12'); S.line([[d * 16, -H * .46], [d * 34, -H * (.34 + .16 * Math.sin(S.s * 12 + d))]], 7, felt); } S.oval(0, -H * .36, 19, H * .19, '#5a7ac8', 1, '#0c0c12'); const jaw = 5 + 7 * Math.abs(Math.sin(S.s * 11)); S.oval(0, -H * .7, 24, 21, felt, 1, '#0c0c12'); S.oval(0, -H * .66, 15, jaw, '#5a1a24', 1, '#0c0c12'); S.oval(0, -H * .64 + jaw * .4, 7, jaw * .4, '#ff8fa8', 1); for (const d of [-9, 9]) { S.oval(d, -H * .86, 9, 10, '#ffffff', 1, '#0c0c12'); S.dot(d + 3 * Math.sin(S.s * 13 + d), -H * .86 + 3 * Math.cos(S.s * 15 + d), 3.6, '#15151c'); } S.dot(0, -H * .74, 5, '#ff9a3c'); c.restore(); }
      for (const t of [...hits, 3]) { const v = S.q(t, t + .8); if (v > 0 && v < 1) for (let j = 0; j < 10; j++) { const an = S.hash(j + t * 9) * TAU; S.dot(G + Math.cos(an) * 80 * v, chest(S) + Math.sin(an) * 60 * v + 70 * v * v, 7 * (1 - v * .5), '#ffffff', 1 - v); } S.burst(G, chest(S), 60, S.q(t, t + .25), '#ffffff', 10); } S.word(p.word || 'FLUFF!', G, -H - 44, 3.02, '#e0589a', 30, .8); if (p.say) S.say('A', p.say, .2, 1);
    } },
    /* Stuck in the worst day, round and round, door after door. */
    nightmare: { dur: 4.7, ko: 3.2, hits: [[.4, 'cast', 'mind'], [1.2, 'cast', 'mind'], [1.8, 'block'], [2.4, 'block'], [3.2, 'hit', 'mind', 'dark'], [4, 'fall']], draw(S, p) {
      const col = p.color || '#9a7ae0', on = S.e(.6, 1.1) * (1 - S.e(3.5, 4)), H = S.HA; S.fill('#08060f', .93 * on); for (let i = 0; i < 6; i++) { const v = (S.s * .55 + i / 6) % 1, z = v * v * 2.6; if (on > 0) { S.oval(G * .6, -70, 80 * z, 100 * z, null, on * (1 - v), col, 2 + 4 * z); } }
      const door = Math.floor(S.q(1.1, 3.1) * 4), dq = S.q(1.1, 3.1) * 4 % 1; if (S.on(1.1, 3.1)) for (const x of [-20, 160]) { S.box(x - 24, -118, 48, 120, 2, '#3a2a3a', on); S.box(x - 19, -112, 38, 114, 2, (door + (x > 0 ? 1 : 0)) % 2 ? '#7a2a30' : '#2a4a6a', on); S.dot(x + 12, -54, 3, '#ffd23f', on); }
      for (const d of [-1, 1]) { const ex = 70 + d * 46, blink = Math.abs(Math.sin(S.s * 1.7)) < .1 ? .1 : 1; S.oval(ex, -196, 30, 15 * blink, '#ffffff', .85 * on, '#0c0c12'); S.dot(ex + 8 * Math.sin(S.s * 2), -196, 9 * blink, col, on); S.dot(ex + 8 * Math.sin(S.s * 2), -196, 4 * blink, '#0c0c12', on); }
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'gaze'], [3.2, 'gaze'], [3.6, 'temple'], [4.2, 'stand']]) }); for (const d of [2, 9]) S.glow(-G + d, -H * .8, 22, col, S.on(.35, 3.4) ? 1 : 0); if (S.on(.4, 1.1)) S.line(Array.from({ length: 20 }, (_, i) => [lerp(-G + 10, G - 8, i / 19), -H * .8 + Math.sin(i * 1.1 + S.s * 24) * 9]), 4, col, .9);
      if (S.on(1.1, 3.1)) S.def({ x: lerp(-20, 160, dq), pose: Math.floor(S.s * 9) % 2 ? 'ready' : 'sway', face: -1, alpha: Math.min(1, pulse(dq) * 4) }); else if (S.s < 3.2) S.def({ pose: S.pose([[0, 'guard'], [.6, 'temple'], [3.1, 'temple']]) }); else S.fall(G, S.o(3.4, 4), { tint: 'dark' }); S.text('...again?', 70, -140, 15, '#ffffff', S.on(1.7, 2.9) ? .5 + .5 * Math.sin(S.s * 7) : 0); S.word(p.word || 'AGAIN.', G, -S.HB - 40, 3.22, col, 26, .75); if (p.say) S.say('A', p.say, 3.75, .85);
    } },
    /* Swells up like a balloon, floats, and... comic relief: it is only air. */
    pressure: { dur: 4.4, ko: 2.9, hits: [[.5, 'cast', 'mind'], [1.3, 'cast', 'grip'], [2.9, 'hit', 'smash', 'star'], [3.7, 'fall']], draw(S, p) {
      const col = p.color || '#d63a4a', H = S.HB, k = S.e(.7, 2.8), up = 70 * S.e(1.6, 2.8), r = 24 + 34 * k + 2 * Math.sin(S.s * 30) * k, hx = G, hy = -H * .76 - up - r * .35; S.fill('#1a0408', .5 * S.e(.3, 1) * (1 - S.e(3.1, 3.7)));
      S.att({ pose: S.pose([[0, 'stand'], [.5, 'temple'], [2.75, 'temple'], [2.9, 'fist', 'snap'], [3.4, 'stand']]) }); for (const d of [2, 9]) { S.dot(-G + d, -S.HA * .8, 3, '#ffffff', S.on(.5, 2.95) ? 1 : 0); S.glow(-G + d, -S.HA * .8, 16, col, S.on(.5, 2.95) ? 1 : 0); } for (let j = 0; j < 4; j++) { const v = (S.s * 1.2 + j / 4) % 1; S.ring(hx, hy, 90 * (1 - v) + r * .6, 2.4, col, S.on(.6, 2.8) ? .7 * v : 0); }
      if (S.s < 2.9) { S.def({ x: G, up, rot: .07 * Math.sin(S.s * 7) * k, pose: S.pose([[0, 'guard'], [.7, 'temple'], [1.6, 'star']]) }); const a = S.e(.7, 1); S.dot(hx, hy, r, '#0c0c12', a); S.dot(hx, hy, r - 2.4, '#f08a8a', a); S.oval(hx - r * .4, hy - r * .42, r * .2, r * .13, '#ffffff', .7 * a, null, 0, -.6); for (const d of [-1, 1]) { S.oval(hx + d * r * .32, hy - r * .06, r * .19, r * .23, '#ffffff', a, '#0c0c12', 2); S.dot(hx + d * r * .32, hy - r * .06, r * .07, '#15151c', a); S.dot(hx + d * r * .6, hy + r * .26, r * .16, col, .5 * a); } S.oval(hx, hy + r * .38, r * .13, r * .15, '#5a1a24', a, '#0c0c12', 2); }
      else S.fall(G, S.o(3.05, 3.7), { up: up * (1 - S.q(2.9, 3.2)) + 9 }); S.burst(hx, -H * .76 - 80, 130, S.q(2.9, 3.3), '#ffffff', 20); S.shards(hx, -H * .76 - 80, 150, S.q(2.9, 3.9), [col, '#ffd23f', '#58b8ff', '#ffffff'], 26, 7); S.word(p.word || 'POP!', hx, -H - 80, 2.92, col, 36, .8); if (S.s > 3.6) S.dizzy(G + 20, -36); if (p.say) S.say('A', p.say, 3.3, 1);
    } },
    /* Up, out of sight, and down again like a bomb. fire: burning all the way. */
    divebomb: { dur: 4.2, ko: 2.45, hits: [[.4, 'cast', 'missile'], [1.5, 'cast', 'wind'], [2.45, 'hit', 'missile', 'explosion'], [3.4, 'fall']], draw(S, p) {
      const col = p.color || '#ff9a3c', up = S.q(.4, .9) ** 2 * 520, dn = S.q(2.1, 2.45) ** 2, aim = S.e(1.1, 2.3), rise = S.e(3, 3.5); if (S.s < .95) { S.att({ up, pose: S.s < .4 ? S.pose([[0, 'guard'], [.35, 'crouched']]) : 'armsUp' }); if (p.fire) S.fire(-G, -up - 20, 40, 90, 1); S.land(-G, .4, 60); }
      if (S.on(1.1, 2.45)) { S.oval(G, 2, 70 * aim, 11 * aim, null, 1, '#ff3b2a', 3); S.oval(G, 2, 34 * aim, 5 * aim, null, 1, '#ff3b2a', 3); S.oval(G, 2, 60 * aim, 9 * aim, '#000000', .35 * aim); S.text('wheeeee', G + 74, -190 + 30 * aim, 14, '#ffffff', S.on(1.4, 2.1) ? .9 : 0); }
      if (S.on(2.1, 2.45)) { const y = 620 * (1 - dn); S.def({ pose: 'duck' }); S.att({ x: G - 160 * (1 - dn), up: y, mid: 1, rot: 2.6, pose: 'armsUp' }); S.line([[G - 160 * (1 - dn) - 40, -y - 190], [G - 160 * (1 - dn), -y - 50]], 34, col, .6); if (p.fire) S.fire(G - 160 * (1 - dn), -y - 30, 60, 160, 1); }
      else if (S.s < 2.1) S.def({ pose: S.pose([[0, 'guard'], [.8, 'stand'], [1.5, 'sway'], [2, 'armsUp']]) }); else { S.shape([[G - 90, 2], [G - 50, 13], [G + 54, 13], [G + 92, 2], [G + 44, -4], [G - 44, -4]], '#3a3230'); S.att({ x: lerp(G - 8, 6, rise), pose: S.pose([[2.45, 'pound'], [3, 'crouched'], [3.5, 'stand']]) }); S.fall(G + 34, S.o(2.45, 3.4), { up: 130 * pulse(S.q(2.45, 3.4)) + 9 * S.q(2.45, 3.4), tint: 'burnt' }); if (p.fire) for (const x of [G - 60, G + 70, G + 10]) S.fire(x, 0, 30, 44, 1 - S.e(3.2, 4)); }
      S.flash(2.45, .2); S.boom(G, -30, 130, 2.45, 1, col); S.land(G, 2.45, 140); S.shards(G, -8, 170, S.q(2.45, 3.3), '#8a7a6a', 22, 11); S.word(p.word || 'BOMBS AWAY!', G - 40, -150, 2.5, col, 26, .85); if (p.say) S.say('A', p.say, 3.35, .8);
    } },
    /* Everything made of metal for a mile around. */
    scrapheap: { dur: 4.4, ko: 2.75, hits: [[.4, 'cast', 'quake'], [1.2, 'block', 'blade'], [1.5, 'block', 'blade'], [1.8, 'block', 'blade'], [2.2, 'block', 'blade'], [2.75, 'hit', 'smash', 'rocks'], [3.8, 'fall']], draw(S, p) {
      const col = p.color || '#b8c8ff', H = S.HB, held = S.s > 1.1 && S.s < 2.75, lift = 60 * S.e(1.6, 2.4) * (S.s < 2.75 ? 1 : 0), drop = S.q(2.55, 2.75) ** 2, y = lift * (1 - drop); S.att({ pose: S.pose([[0, 'guard'], [.35, 'cast'], [.8, 'lift'], [2.4, 'lift'], [2.6, 'pound', 'snap'], [3.4, 'stand']]) }); for (let j = 0; j < 4; j++) { const v = (S.s * 1.3 + j / 4) % 1; S.ring(-G + 16, -S.HA * .6, 16 + 170 * v, 3, col, S.on(.4, 2.6) ? .6 * (1 - v) : 0); }
      if (S.s < 3.3) S.def({ up: y, pose: S.pose([[0, 'guard'], [.9, 'sway'], [1.2, 'hug', 'snap']]) }); else S.fall(G, S.o(3.3, 3.8)); const junk = (j, x, yy, r, a) => { const c = S.c; c.save(); c.translate(x, yy); c.rotate(r); const k = j % 6; if (k === 0) { S.box(-24, -13, 48, 26, 3, '#c9563a', a); S.box(-15, -9, 30, 11, 2, '#bfe9ff', a); } else if (k === 1) { S.oval(0, 0, 12, 12, null, a, '#0c0c12', 9); S.oval(0, 0, 12, 12, null, a, '#8d95a2', 5); } else if (k === 2) { S.box(-9, -20, 18, 40, 3, '#5a6a7a', a); S.box(-12, -22, 24, 6, 2, '#8d95a2', a); } else if (k === 3) { S.box(-26, -4, 52, 8, 2, '#8d95a2', a); } else if (k === 4) { S.shape([[-14, -14], [14, -14], [14, 14], [-14, 14]], '#e03a34', a); S.text('STOP', 0, 0, 9, '#ffffff', a, null); } else { S.box(-13, -16, 26, 32, 5, '#7a8a9a', a); S.line([[-13, -6], [13, -6]], 2, '#0c0c12', a); } c.restore(); };
      const off = S.q(3.05, 3.8); if (off < 1) for (let j = 0; j < 17; j++) { const t0 = .8 + j * .055, v = S.q(t0, t0 + .5), an = S.hash(j) * TAU, tx = G + Math.cos(j * 2.4) * (10 + j % 3 * 9), ty = -H * (.14 + (j % 6) * .13) - y, x0 = Math.cos(an) * 420, y0 = -120 + Math.sin(an) * 260; if (v > 0) junk(j, lerp(x0, tx, v * v) + Math.cos(an) * 140 * off, Math.min(-6, lerp(y0, ty, v * v) + 60 * off * off - 40 * pulse(off)), j + (1 - v) * 7 + off * 5, 1 - off); }
      S.land(G, 2.75, 100); S.shards(G, -14, 120, S.q(2.75, 3.4), ['#b8c0c8', '#8d95a2'], 14, 8); S.word(p.word || 'KA-CLANG!', G - 20, -H - 56, 2.77, '#8d95a2', 27, .85); if (p.say) S.say('A', p.say, 3.4, .95);
    } },
    /* One word, one touch, and the other one does as told. */
    ordered: { dur: 4.5, ko: 3.1, hits: [[.5, 'cast', 'wind'], [1.2, 'cast', 'mind'], [1.9, 'cast', 'mind'], [3.1, 'hit', 'mind', 'star'], [3.8, 'fall']], draw(S, p) {
      const col = p.color || '#f0a8e0', near = S.e(.6, 1.15), ax = lerp(-G, G - 46, near) - 90 * S.e(3.4, 4), under = S.on(1.2, 3.6), H = S.HB; S.fill('#1a0c1c', .45 * S.e(.9, 1.3) * (1 - S.e(3.4, 3.9))); const g = S.q(.25, .9); if (g > 0 && g < 1) { S.shape([[-G + 24 + 30 * g, -46 - 70 * pulse(g)], [-G + 34 + 30 * g, -58 - 70 * pulse(g)], [-G + 42 + 30 * g, -44 - 70 * pulse(g)], [-G + 30 + 30 * g, -34 - 70 * pulse(g)]], '#ffffff', 1 - g * .4); }
      S.att({ x: ax, pose: S.pose([[0, 'stand'], [.6, 'stand'], [1.15, 'point'], [2.9, 'point'], [3.4, 'stand']]) }); S.def({ x: G, rot: 1.45 * S.o(3.1, 3.8), up: 9 * S.q(3.1, 3.8), pose: S.s < 3.1 ? S.pose([[0, 'guard'], [1.2, 'stand', 'snap'], [1.6, 'stand'], [1.75, 'raise', 'snap'], [2.2, 'raise'], [2.35, 'armsUp', 'snap'], [2.8, 'stand']]) : 'stand' });
      for (let j = 0; j < 5; j++) { const v = (S.s * 1.1 + j / 5) % 1; S.ring(G, -H * .78, 12 + 46 * v, 2.6, col, under ? .9 * (1 - v) : 0); } for (const d of [-7, 7]) if (under && S.s < 3.1) S.ring(G - 3 + d, -H * .78, 5, 2, col, 1); const words = [[1.25, p.a || 'Stand up straight.'], [2.05, p.b || 'Hands up.'], [2.75, p.say]]; words.forEach(([t, w], i) => { const k = Math.min(S.q(t, t + .1), 1 - S.q(t + (i < 2 ? .6 : .9), t + (i < 2 ? .7 : 1))); S.text(w, (ax + G) / 2, -H - 34, 15, col, k); });
      for (let j = 0; j < 3; j++) { const v = S.q(3.5 + j * .2, 4.3 + j * .1); if (v > 0 && v < 1) S.text('Z', G + 60 + j * 12, -20 - 60 * v, 13 + j * 4, '#ffffff', pulse(v)); }
    } },
    /* The bullet that takes the long way round. */
    ricochet: { dur: 3.9, ko: 2.25, hits: [[.7, 'cast', 'gun'], [1, 'block', 'blade'], [1.3, 'block', 'blade'], [1.6, 'block', 'blade'], [1.9, 'block', 'blade'], [2.25, 'hit', 'gun', 'star'], [3.1, 'fall']], draw(S, p) {
      const col = p.color || '#ffd23f', H = S.HA, pts = [[-G + 34, -H * .56], [-250, -190], [30, -232], [236, -150], [190, -6], [G + 8, -S.HB * .7]], t = [.7, 1, 1.3, 1.6, 1.9, 2.25]; S.box(-268, -214, 18, 40, 3, '#8d95a2'); S.box(8, -246, 46, 12, 3, '#8d95a2'); S.box(232, -174, 16, 46, 3, '#8d95a2'); S.box(168, -4, 46, 8, 3, '#8d95a2');
      S.att({ face: S.on(.45, 1.1) ? -1 : 1, pose: S.pose([[0, 'guard'], [.4, 'aim'], [1.5, 'aim'], [1.9, 'stand']]) }); if (S.s < 2.25) S.def({ pose: S.pose([[0, 'block'], [.8, 'block'], [1.1, 'stand'], [1.7, 'armsUp'], [2.1, 'stand']]) }); else S.fall(G, S.o(2.25, 3.1)); S.text('missed!', G, -S.HB - 20, 14, '#ffffff', S.on(1.05, 1.9) ? 1 : 0);
      for (let i = 0; i < 5; i++) { const k = S.q(t[i], t[i + 1]); if (k <= 0) continue; const [a, b] = [pts[i], pts[i + 1]], x = lerp(a[0], b[0], k), y = lerp(a[1], b[1], k); S.line([a, [x, y]], 3, col, .9 * (1 - S.q(2.3, 2.8))); if (k < 1) S.dot(x, y, 5, '#ffffff'); S.burst(b[0], b[1], 34, S.q(t[i + 1], t[i + 1] + .25), col, 8); if (i < 4) S.word('ping', b[0] + (i ? 0 : 20), b[1] - 14 + (i === 1 ? 40 : 0), t[i + 1], '#8d95a2', 12, .35); } S.burst(-G - 34, -H * .56, 40, S.q(.7, .9), col, 9); S.burst(G, -S.HB * .7, 100, S.q(2.25, 2.6), '#ffffff', 16); S.word(p.word || 'BULLSEYE!', G - 20, -S.HB - 44, 2.28, col, 26, .8); if (p.say) S.say('A', p.say, 2.75, 1);
    } },
    /* Rigged beforehand: a step back, a click, a cage and a current. */
    trapcage: { dur: 4.4, ko: 2.7, hits: [[.4, 'cast', 'throw'], [1.1, 'block'], [1.45, 'hit', 'smash'], [1.9, 'cast', 'zap'], [2.7, 'hit', 'lightning', 'zap'], [3.6, 'fall']], draw(S, p) {
      const col = p.color || '#7de0ff', H = Math.max(S.HB, 90) + 24, d = S.q(1.15, 1.45) ** 2 * (1 - S.e(3.05, 3.5)), y = -520 * (1 - d), live = S.on(1.9, 2.95); S.att({ pose: S.pose([[0, 'guard'], [.35, 'toss'], [.7, 'stand'], [1.75, 'raise'], [1.9, 'point', 'snap'], [2.9, 'point'], [3.4, 'stand']]) }); S.box(-G + 34, -S.HA * .5, 13, 20, 3, '#c9282d', S.on(1.75, 3.2) ? 1 : 0); S.line([[-G + 40, -2], [G - 40, -2]], 3, '#3a3f4a', S.e(.4, .8) * (1 - S.e(3.4, 3.8))); S.line([[G - 26, 0], [G + 26, 0]], 5, '#8d95a2', S.e(.6, .9) * (1 - S.e(3.4, 3.8)));
      const shock = live && Math.floor(S.s * 22) % 2; if (S.s < 3.45) S.def({ x: G + (live ? Math.sin(S.s * 80) * 3 : 0), bones: shock ? { col: '#eaffff' } : null, pose: S.pose([[0, 'guard'], [1, 'stand'], [1.2, 'duck'], [1.6, 'shove'], [1.9, 'star', 'snap'], [2.95, 'dazed']]), tint: S.s > 2.95 ? 'burnt' : null }); else S.fall(G, S.o(3.45, 4), { tint: 'burnt' });
      if (S.s > 1.1 && d > 0) { S.box(G - 52, y - H - 8, 104, 12, 3, '#4a4f5c'); for (let j = 0; j < 7; j++) S.line([[G - 46 + j * 15.3, y - H], [G - 46 + j * 15.3, y]], 4, j % 2 ? '#8d95a2' : '#6a6f7c'); S.box(G - 52, y - 6, 104, 8, 2, '#4a4f5c'); } if (live) for (let j = 0; j < 5; j++) S.bolt(G - 46 + S.hash(j + Math.floor(S.s * 20)) * 92, -H, G + (S.hash(j * 3 + Math.floor(S.s * 20)) - .5) * 40, -10 - S.hash(j) * 60, col, 2.6, j + Math.floor(S.s * 20)); S.glow(G, chest(S), 100, col, live ? .6 : 0);
      S.land(G, 1.45, 70); S.text('click', -G + 40, -S.HA - 6, 14, '#ffffff', S.on(1.88, 2.2) ? 1 : 0); S.word(p.word || 'BZZZT!', G, -H - 34, 2.72, col, 30, .8); if (p.say) S.say('A', p.say, .5, 1.1);
    } },
    /* All that noise, and nowhere for it to go. */
    gagged: { dur: 4.4, ko: 2.95, hits: [[.4, 'cast', 'sonic'], [1.15, 'hit', 'grip'], [1.6, 'cast', 'sonic'], [2.2, 'cast', 'sonic'], [2.95, 'hit', 'smash', 'star'], [3.7, 'fall']], draw(S, p) {
      const H = S.HB, near = S.e(.6, 1.1), away = S.e(1.4, 1.9), k = S.e(1.5, 2.85), ko = S.s >= 2.95, puff = ko ? 0 : k, x = G + (S.on(1.5, 2.95) ? Math.sin(S.s * 50) * 3 * k : 0); S.att({ x: lerp(-G, G - 38, near) - (2 * G - 50) * away, pose: S.pose([[0, 'block'], [.6, 'ready'], [1.05, 'windup'], [1.15, 'palm', 'snap'], [1.5, 'stand'], [2.6, 'blockLow'], [3.4, 'stand']]) });
      for (let j = 0; j < 4; j++) { const v = S.q(.2 + j * .16, .9 + j * .16); if (v > 0 && v < 1 && S.s < 1.15) S.ring(G - 14, -H * .74, 14 + 110 * v, 4 * (1 - v) + 1, '#ffe07a', 1 - v); } S.text('BLAH BLAH BLAH', G - 10, -H - 24, 14, '#ffe07a', S.s < 1.1 ? 1 : 0); S.text('mmmf!', G + 6, -H - 24 - 16 * k, 13 + 9 * k, '#ffffff', S.on(1.4, 2.9) ? 1 : 0);
      if (!ko) S.def({ x, sx: 1 + .5 * puff, sy: 1 + .1 * puff, tint: puff > .55 && Math.floor(S.s * 9) % 2 ? 'red' : null, pose: S.pose([[0, 'roar'], [1.15, 'reel', 'snap'], [1.5, 'temple'], [2.6, 'star']]) }); else S.away(2.95, 4.1); if (S.s > 1.15 && !ko) { S.box(x - 22 * (1 + .5 * puff), -H * .72, 44 * (1 + .5 * puff), 9, 3, '#15151c'); S.dot(x - 4, -H * .675, 7, '#c9282d'); }
      if (S.on(1.6, 2.95)) for (const d of [-1, 1]) { const v = (S.s * 3) % 1; S.dot(x + d * (28 + 30 * v), -H * .84 - 12 * v, 6 + 6 * v, '#ffffff', 1 - v); } S.burst(G, chest(S), 140, S.q(2.95, 3.35), '#ffe07a', 22); S.word(p.word || 'PFFFT!', G - 8, -H - 44, 2.97, '#ffe07a', 32, .8); if (p.say) S.say('A', p.say, 3.35, 1);
    } },
    /* Flies up for the big entrance and nods off halfway. */
    napdrop: { dur: 4.5, ko: 2.9, hits: [[.4, 'cast', 'wind'], [1.3, 'cast', 'wind'], [2.9, 'hit', 'quake', 'rocks'], [3.7, 'cast', 'wind']], draw(S, p) {
      const rise = S.e(.3, 1.2), over = S.e(.7, 1.6), dn = S.q(2.5, 2.9) ** 2, up = 112 * rise * (1 - dn), ax = lerp(-G, G + 2, over), ko = S.s >= 2.9; S.def({ sy: ko ? .35 : 1, sx: ko ? 1.3 : 1, pose: S.pose([[0, 'guard'], [1, 'block'], [1.7, 'block'], [2.1, 'stand'], [2.6, 'armsUp', 'snap']]) });
      const tip = S.e(1.7, 2.1); S.att({ x: ax, up: ko ? 30 : up, mid: 1, rot: 1.5 * tip, pose: S.pose([[0, 'guard'], [.4, 'armsUp'], [1.5, 'windup'], [1.8, 'limp'], [2.9, 'fallen']]) }); if (S.on(1.7, 2.6) || S.s > 3.1) for (let j = 0; j < 3; j++) { const v = (S.s * .8 + j / 3) % 1; S.text('Z', ax + 34 + 26 * v, -(ko ? 40 : up) - 40 - 60 * v, 12 + 12 * v, '#ffffff', pulse(v)); } S.text('?', G, -S.HB - 16, 24, '#ffffff', S.on(2, 2.5) ? 1 : 0);
      S.oval(G, 2, 60 * over, 9 * over, '#000000', .3 * over); S.land(G, 2.9, 110); S.shards(G, -6, 120, S.q(2.9, 3.5), '#8a7a6a', 16, 9); S.word(p.word || 'THUD.', G - 40, -110, 2.92, '#8d95a2', 32, .8); if (p.say) S.say('A', p.say, .35, 1);
    } },
    /* Two bodies, one fighter: this one takes the hit, that one gives it back. */
    twobodies: { dur: 4.2, ko: 2.75, hits: [[.55, 'block'], [.95, 'block'], [1.35, 'block'], [1.75, 'cast', 'spell'], [2.55, 'cast', 'beam'], [2.75, 'hit', 'beam', 'explosion'], [3.5, 'fall']], draw(S, p) {
      const col = p.color || '#8fdcff', sw = S.s > 1.75 && S.s < 3.4, tank = !sw, k = S.q(1.65, 1.95), dx = S.s < 1.55 ? lerp(G, -G + 48, S.e(.1, .45)) : lerp(-G + 48, G, S.e(1.55, 1.95)); S.att({ sx: tank ? 1.16 : .92, sy: tank ? 1.05 : .97, tint: S.on(1.68, 1.9) ? 'white' : null, pose: S.pose([[0, 'guard'], [.4, 'block'], [1.4, 'block'], [1.7, 'gather'], [2.4, 'gather'], [2.55, 'palm', 'snap'], [3.1, 'palm'], [3.5, 'stand']]) });
      if (S.s < 2.75) S.def({ x: dx, pose: S.pose([[0, 'guard'], [.45, 'windup'], [.55, 'jab', 'snap'], [.85, 'windup'], [.95, 'cross', 'snap'], [1.25, 'windup'], [1.35, 'hook', 'snap'], [1.6, 'hop'], [2, 'dazed'], [2.5, 'block']]) }); else S.away(2.75, 3.9); for (const t of [.55, .95, 1.35]) { S.ring(-G + 14, -S.HA * .5, 44 * S.o(t, t + .3), 5, '#ffffff', 1 - S.q(t, t + .3)); S.word('tink', -G + 20, -S.HA - 16, t, '#b8c0c8', 12, .3); }
      S.ring(-G, -S.HA * .45, 70 * k, 8 * (1 - k), col, 1 - k); S.burst(-G, -S.HA * .45, 80, k, col, 14); S.glow(-G + 22, -S.HA * .5, 40 * S.e(1.9, 2.5), col, S.on(1.9, 2.6) ? 1 : 0); if (S.on(2.55, 3.1)) S.beam(-G + 30, -S.HA * .52, G + 4, chest(S), 22 * (1 - S.q(2.9, 3.1)), col); S.boom(G, chest(S), 70, 2.75, .7, col); S.word(p.word || 'SWITCH!', -G + 6, -S.HA - 44, 1.76, col, 22, .6); if (p.say) S.say('A', p.say, 3.25, .9);
    } },
    /* A flame out of a lighter that grows until it walks all the way round. */
    lampfire: { dur: 4.3, ko: 2.75, hits: [[.4, 'cast', 'fire'], [1, 'cast', 'fire'], [1.7, 'cast', 'fire'], [2.75, 'hit', 'fire', 'explosion'], [3.6, 'fall']], draw(S, p) {
      const H = S.HA, lx = -G + 28, ly = -H * .56, k = S.e(.9, 1.7), ring = S.q(1.6, 2.7), out = 1 - S.e(3.2, 3.8); S.fill('#0c0604', .6 * S.e(.2, .7) * (1 - S.e(3.4, 4))); S.att({ pose: S.pose([[0, 'guard'], [.35, 'raise'], [1.1, 'raise'], [1.6, 'cast'], [2.6, 'cast'], [2.75, 'fist', 'snap'], [3.5, 'stand']]) }); S.fire(lx, ly - 6, 9 + 16 * k, 16 + 30 * k, S.e(.35, .5) * out); S.glow(lx, ly - 12, 40 + 50 * k, '#ff9a3c', .7 * S.e(.35, .6) * out);
      const n = 22; for (let j = 0; j < n; j++) { const q = j / n, a = clamp(k * 1.6 - q, 0, 1) * (1 - S.e(2.5, 2.8)); if (a > 0) S.fire(lerp(lx, G - 58, q), lerp(ly, -10, q) - 44 * Math.sin(q * Math.PI + S.s * 3) * (1 - q), 13, 20, a * .8); } for (let j = 0; j < 14; j++) { const an = j / 14 * TAU, a = clamp(ring * 1.5 - j / 14, 0, 1) * out; if (a > 0 && Math.sin(an) <= 0) S.fire(G + Math.cos(an) * 58, Math.sin(an) * 12, 26, 60 + 60 * S.e(2.3, 2.75), a); }
      if (S.s < 2.75) S.def({ x: G + Math.sin(S.s * 9) * 5 * k, face: Math.floor(S.s * 3) % 2 && ring > .2 ? -1 : 1, pose: S.pose([[0, 'guard'], [1.2, 'sway'], [2, 'armsUp'], [2.5, 'duck']]) }); else S.fall(G, S.o(2.75, 3.6), { tint: 'burnt' }); for (let j = 0; j < 14; j++) { const an = j / 14 * TAU, a = clamp(ring * 1.5 - j / 14, 0, 1) * out; if (a > 0 && Math.sin(an) > 0) S.fire(G + Math.cos(an) * 58, Math.sin(an) * 12, 26, 60 + 60 * S.e(2.3, 2.75), a); } S.boom(G, chest(S), 80, 2.75, .8, '#ff9a3c'); if (p.say) S.say('A', p.say, .5, 1.1);
    } },
    /* A snap of the fingers, a spark on a fuse, and a string of bangers that has been round their feet the whole time. */
    firestring: { dur: 4.4, ko: 3.1, hits: [[.55, 'cast', 'fire'], [1.75, 'hit', 'gun'], [2.05, 'hit', 'gun'], [2.35, 'hit', 'gun'], [2.65, 'hit', 'gun'], [3.1, 'hit', 'fire', 'explosion'], [3.9, 'fall']], draw(S, p) {
      const H = S.HB, col = p.color || '#ff8a3a', hx = -G + 26, hy = -S.HA * .56, k = S.q(.75, 1.7), n = 12, at = j => { const q = j / (n - 1), an = -.6 + q * TAU * 1.6; return [G + Math.cos(an) * (44 - q * 12), -4 - q * H * .72 + Math.sin(an) * 9, 1.7 + q * 1.25]; }, fuse = q => q < .15 ? [lerp(hx, -G + 40, q / .15), lerp(hy, -4, (q / .15) ** 2)] : [lerp(-G + 40, at(0)[0], (q - .15) / .85), -4 + Math.sin(q * 26) * 5];
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'raise'], [.55, 'point', 'snap'], [1.2, 'stand'], [2.9, 'stand'], [3.2, 'armsUp']]) }); S.word(p.word || 'SNAP!', hx + 6, hy - 40, .55, col, 24, .6); for (let j = 0; j < 9; j++) { const v = S.q(.55, 1), a = S.hash(j) * TAU; if (v > 0 && v < 1) S.dot(hx + Math.cos(a) * 44 * v, hy + Math.sin(a) * 36 * v + 26 * v * v, 3, j % 2 ? '#ffe27a' : col, 1 - v); }
      if (S.s < 3.1) S.line(Array.from({ length: 26 }, (_, i) => fuse(.15 + .85 * Math.max(i / 25, k > .15 ? (k - .15) / .85 : 0))), 2.4, '#c9b48a', k < 1 ? 1 : 0); if (k > 0 && k < 1) { const [x, y] = fuse(k); S.glow(x, y, 26, col, 1); S.dot(x, y, 4, '#fff6d8'); for (let j = 0; j < 5; j++) S.dot(x + (S.hash(j + Math.floor(S.s * 30)) - .5) * 24, y - S.hash(j * 3 + Math.floor(S.s * 30)) * 20, 1.8, '#ffe27a'); }
      const band = front => { for (let j = 0; j < n; j++) { const [x, y, t] = at(j); if ((Math.sin(-.6 + j / (n - 1) * TAU * 1.6) >= 0) !== front || S.s > t) continue; S.box(x - 4, y - 9, 8, 18, 2, '#e03a34'); S.line([[x, y - 9], [x + 3, y - 14]], 2, '#c9b48a'); } }; band(false);
      const dance = S.on(1.7, 3.1); if (S.s < 3.1) S.def({ x: G + (dance ? Math.sin(S.s * 34) * 4 : 0), up: dance ? 14 * Math.abs(Math.sin(S.s * 15)) : 0, pose: S.pose([[0, 'guard'], [.9, 'stand'], [1.4, 'duck'], [1.75, 'hop', 'snap'], [2.1, 'armsUp', 'snap'], [2.4, 'hop', 'snap'], [2.7, 'armsUp', 'snap']]) }); else S.away(3.1, 4.1, { tint: 'burnt' }); band(true);
      for (let j = 0; j < n; j++) { const [x, y, t] = at(j); S.burst(x, y, 34, S.q(t, t + .22), j % 2 ? '#ffe27a' : col, 9); S.smoke(x, y, 16, S.q(t, t + .7), '#b8b0a8'); if (j % 3 === 0) S.word('pop', x + (j % 2 ? 22 : -22), y - 24, t, '#ffd23f', 13, .35); } S.boom(G, chest(S), 88, 3.1, .8, col); if (p.say) S.say('A', p.say, 3.4, .9);
    } },
    /* Never raises a hand or a voice. The paperwork does it. */
    terminated: { dur: 4.4, ko: 2.7, hits: [[.5, 'cast', 'wind'], [1.3, 'block'], [2.7, 'hit', 'quake', 'rocks'], [3.6, 'cast', 'wind']], draw(S, p) {
      const col = p.color || '#c9282d', H = S.HB, roll = S.o(.5, 1.1), gone = S.e(3.7, 4.2), dn = S.q(2.45, 2.7) ** 2, up = S.e(3, 3.5), y = lerp(-520, -8, dn) - 520 * up, big = S.s >= 2.7;
      S.box(G - 72, -206, 144, 208 * roll, 3, '#f4efe0', roll > .02 ? 1 - gone : 0); if (roll > .9) { S.text(p.head || 'NOTICE', G, -190, 13, '#2a2a32', 1 - gone, null); for (let j = 0; j < 6; j++) S.line([[G - 58, -172 + j * 13], [G + (j % 3 === 2 ? 14 : 58), -172 + j * 13]], 2.4, '#a8a496', 1 - gone); }
      S.oval(G, 2, 74 * S.e(1.9, 2.6), 11 * S.e(1.9, 2.6), '#000000', .4 * S.e(1.9, 2.6) * (1 - up)); S.def({ x: G, sy: big ? .2 : 1, sx: big ? 1.45 : 1, pose: S.pose([[0, 'guard'], [.7, 'sway'], [1.3, 'stand'], [1.8, 'temple'], [2.3, 'armsUp', 'snap'], [2.65, 'duck']]) });
      S.att({ tint: '+empty', pose: S.pose([[0, 'stand'], [1.7, 'stand'], [1.95, 'raise'], [2.3, 'raise'], [2.45, 'point', 'snap'], [3, 'point'], [3.4, 'stand']]) }); if (S.s > 2.4 && up < 1) { S.box(G - 70, y - 26, 140, 26, 4, '#5a3a22'); S.shape([[G - 40, y - 26], [G - 18, y - 74], [G + 18, y - 74], [G + 40, y - 26]], '#7a5230'); S.dot(G, y - 92, 24, '#0c0c12'); S.dot(G, y - 92, 21.5, '#a07040'); }
      if (S.s > 3) { const c = S.c; c.save(); c.translate(G, -86); c.rotate(-.13); S.box(-66, -17, 132, 34, 4, null, 0); S.line([[-64, -16], [64, -16], [64, 16], [-64, 16], [-64, -16]], 4, col, S.e(3, 3.2) * (1 - gone)); S.text(p.word || 'TERMINATED', 0, 0, 18, col, S.e(3, 3.2) * (1 - gone), null); c.restore(); }
      S.land(G, 2.7, 110); S.shards(G, -6, 120, S.q(2.7, 3.3), '#8a7a6a', 14, 9); S.word('STAMP!', G - 60, -120, 2.72, col, 28, .6); if (p.say) S.say('A', p.say, .7, 1.4);
    } },
    /* He sits down, shuts his eyes, and gets up again as somebody else. */
    borrowed: { dur: 4.6, ko: 3, hits: [[.5, 'cast', 'mind'], [1.1, 'cast', 'mind'], [1.9, 'hit', 'smash', 'star'], [2.35, 'hit', 'smash', 'star'], [3, 'hit', 'smash', 'star'], [3.8, 'fall']], draw(S, p) {
      const col = p.color || '#c0a8e8', H = S.HB, k = S.q(.45, 1.05), back = S.q(3.05, 3.65), inside = S.on(1.05, 3.05), wisp = (q, r) => { if (q <= 0 || q >= 1) return; const a = r ? 1 - q : q, x = lerp(-G, G, a), y = -S.HA * .74 - 46 * pulse(a); S.glow(x, y, 34, col, .9); S.oval(x, y, 11, 13, '#f2ecff', .9, col, 2); for (const d of [-4, 4]) S.dot(x + d, y - 2, 2.2, '#2a1a3a'); for (let j = 1; j < 6; j++) { const b = clamp(a - (r ? -1 : 1) * j * .04, 0, 1); S.dot(lerp(-G, G, b), -S.HA * .74 - 46 * pulse(b), 9 - j * 1.3, col, .5 - j * .07); } };
      S.fill('#0e0818', .55 * S.e(.3, 1) * (1 - S.e(3.4, 4))); S.att({ tint: S.on(.5, 3.6) ? 'grey' : null, pose: S.pose([[0, 'guard'], [.35, 'temple'], [.6, 'kneel'], [3.6, 'kneel'], [4, 'stand']]) }); wisp(k); wisp(back, 1);
      if (S.s < 3) S.def({ x: G, rot: S.on(1.9, 2.1) ? -.16 : S.on(2.35, 2.55) ? .16 : 0, pose: S.pose([[0, 'guard'], [.95, 'sway'], [1.1, 'star', 'snap'], [1.35, 'armsUp'], [1.6, 'stand'], [1.75, 'fist'], [1.9, 'temple', 'snap'], [2.15, 'fist'], [2.35, 'temple', 'snap'], [2.6, 'windup'], [2.9, 'windup'], [3, 'uppercut', 'snap']]) }); else S.fall(G, S.o(3, 3.8), { up: 50 * pulse(S.q(3, 3.8)) + 9 * S.q(3, 3.8) });
      if (inside) { for (const d of [-7, 5]) { S.dot(G - 2 + d, -H * .78, 3, '#ffffff'); S.glow(G - 2 + d, -H * .78, 15, col, 1); } S.glow(G, -H * .5, 74, col, .35); } S.text(p.think || 'Oh, this one is roomy.', G, -H - 26, 13, col, S.on(1.25, 1.85) ? 1 : 0); for (const [t, w] of [[1.9, 'BONK'], [2.35, 'BONK'], [3, p.word || 'OUT COLD!']]) { S.burst(G - 4, -H * .8, t > 2.9 ? 100 : 46, S.q(t, t + .3), '#ffffff', 12); S.word(w, G + (t < 2 ? -28 : t < 2.9 ? 28 : 0), -H - 34, t, col, t > 2.9 ? 28 : 16, t > 2.9 ? .8 : .4); } if (p.say) S.say('A', p.say, 3.75, .75);
    } },
    /* Every step was planned: duck, hop, step back, and stand exactly on the mark. */
    foreseen: { dur: 4.8, ko: 3.25, hits: [[.4, 'cast', 'mind'], [1.05, 'block'], [1.6, 'block'], [2.15, 'block'], [3.25, 'hit', 'smash', 'rocks'], [4.1, 'cast', 'mind']], draw(S, p) {
      const col = p.color || '#b07cff', H = S.HB, dn = S.q(2.98, 3.25) ** 2, up = S.e(3.75, 4.3), big = S.s >= 3.25, y = lerp(-520, -10, dn), x = S.s < 1.75 ? G - 70 * S.e(1.3, 1.65) : G - 70 + 70 * S.e(2, 2.3), plan = [['duck', .55, 1.05], ['hop', 1.1, 1.6], ['back up', 1.65, 2.15], ['stand here', 2.2, 2.7]];
      for (let j = 0; j < 9; j++) S.line([[-420, -j * 48], [420, -j * 48]], 1, col, .2 * S.e(.2, .7) * (1 - up)); for (let j = -8; j < 9; j++) S.line([[j * 52, 10], [j * 52, -430]], 1, col, .2 * S.e(.2, .7) * (1 - up));
      S.line([[G - 17, -4], [G + 17, 8]], 6, '#e03a34', S.e(.3, .6) * (1 - up)); S.line([[G + 17, -4], [G - 17, 8]], 6, '#e03a34', S.e(.3, .6) * (1 - up)); S.att({ tint: '+empty', pose: S.pose([[0, 'stand'], [.35, 'temple'], [.9, 'stand'], [2.7, 'stand'], [2.95, 'raise'], [3.2, 'point', 'snap'], [3.7, 'stand']]) });
      plan.forEach(([w, a, b], j) => { const by = -206 + j * 27, k = S.o(a - .3, a), done = S.s > b; S.box(-G - 66, by, 118, 23, 4, '#17122a', .92 * k * (1 - up), col); S.text(j + 1 + '. ' + w, -G - 14, by + 12, 11, done ? '#8dffb0' : '#ffffff', k * (1 - up), null); if (done) S.line([[-G + 32, by + 11], [-G + 37, by + 17], [-G + 46, by + 5]], 3, '#8dffb0', 1 - up); });
      const ball = (a, b, yy) => { const q = S.q(a, b); if (q > 0 && q < 1) { S.dot(lerp(-430, 430, q), yy, 9, '#0c0c12'); S.dot(lerp(-430, 430, q), yy, 7, '#e0b82e'); } }; ball(.7, 1.3, -H * .8); ball(1.3, 1.9, -12); ball(1.85, 2.45, -H * .55);
      S.oval(G, 2, 56 * S.e(2.5, 3.2), 9 * S.e(2.5, 3.2), '#000000', .45 * S.e(2.5, 3.2) * (1 - up)); S.def({ x, up: 44 * pulse(S.q(1.4, 1.85)), sy: big ? .22 : 1, sx: big ? 1.4 : 1, pose: S.pose([[0, 'guard'], [.8, 'stand'], [.95, 'duck', 'snap'], [1.3, 'stand'], [1.45, 'hop', 'snap'], [1.85, 'stand'], [2.05, 'sway', 'snap'], [2.4, 'stand'], [2.8, 'stand'], [3, 'armsUp', 'snap']]) }); S.text('phew!', x, -H - 20, 14, '#ffffff', S.on(2.4, 2.95) ? 1 : 0);
      if (S.s > 2.95 && up < 1) { S.box(G - 42, y - 84, 84, 84, 6, '#5a6472', 1 - up); S.box(G - 33, y - 75, 66, 66, 4, '#77828f', 1 - up); S.ring(G, y - 42, 17, 5, '#c8d0d8', 1 - up); for (let j = 0; j < 3; j++) { const a = j * 2.1; S.line([[G, y - 42], [G + Math.cos(a) * 25, y - 42 + Math.sin(a) * 25]], 4, '#c8d0d8', 1 - up); } }
      S.land(G, 3.25, 110); S.shards(G, -6, 120, S.q(3.25, 3.9), '#8a7a6a', 15, 9); S.word(p.word || 'AS PLANNED!', G - 24, -H - 60, 3.27, col, 26, .8); if (p.say) S.say('A', p.say, 3.75, .95);
    } },
    // ---- Ben 10: the watch, and what comes out of it
    /* The dial is slapped and three aliens hit in a row, one green flash apart, before the watch times out. */
    herotime: { dur: 5, ko: 3.3, hits: [[.5, 'cast', 'beep'], [.95, 'hit', 'smash', 'star'], [1.5, 'cast', 'wind'], [2.3, 'hit', 'jab', 'star'], [2.75, 'cast', 'fire'], [3.3, 'hit', 'fire', 'boom'], [4.1, 'fall']], draw(S, p) {
      const col = p.color || '#5fd94a', H = S.HB, who = 'toons:Ben Tennyson|', f = [.75, 1.55, 2.5, 3.95], green = t => { S.flash(t, .22, col, .8); S.ring(-G, -S.HA * .5, 150 * S.o(t, t + .4), 9 * (1 - S.q(t, t + .4)), col, 1 - S.q(t, t + .4)); };
      S.fill('#0b2410', .4 * S.e(.3, .7) * (1 - S.e(4, 4.5)));
      for (let j = 0; j < 2; j++) S.shape([[-G, -40 + 34 * (j ? 1 : -1)], [-G - 300, -40 + 190 * (j ? 1 : -1)], [-G + 300, -40 + 190 * (j ? 1 : -1)]], col, .13 * S.e(.3, .8) * (1 - S.e(4, 4.5)), null);
      if (S.s < f[0]) { S.att({ pose: S.pose([[0, 'guard'], [.25, 'armsUp'], [.5, 'fist', 'snap']]) }); S.glow(-G + 14, -S.HA * .5, 46, col, S.q(.4, .7)); }
      else if (S.s < f[1]) { S.att({ as: who + 'Four Arms', sx: 1.45, sy: 1.45, x: lerp(-G, G - 62, S.e(.75, .95)), pose: S.pose([[.75, 'windup'], [.95, 'shove', 'snap'], [1.4, 'shove']]) }); S.burst(G, -H * .6, 90, S.q(.95, 1.3), '#ff8a6a'); S.word('WHAM!', G + 18, -H - 26, .95, '#d6392e', 26, .55); }
      else if (S.s < f[2]) { const a = (S.s - 1.55) * 15; for (let j = 5; j >= 0; j--) { const b = a - j * .22, x = G + Math.cos(b) * 64; S.att({ as: who + 'XLR8', x, up: 8 + 8 * Math.sin(b), face: Math.sin(b) > 0 ? -1 : 1, alpha: j ? .32 - j * .05 : 1, noShadow: j, pose: 'fist' }); } for (let j = 0; j < 4; j++) S.ring(G, -14 - j * 24, 66, 3, '#4fb4f0', .7, .24); S.word('ZIP!', G - 46, -H - 24, 1.7, '#3f84d6', 20, .5); }
      else if (S.s < f[3]) { S.att({ as: who + 'Heatblast', sx: 1.2, sy: 1.2, up: 16 * S.e(2.5, 2.8), pose: S.pose([[2.5, 'armsUp'], [2.95, 'armsUp'], [3.15, 'shove', 'snap'], [3.9, 'shove']]) }); const k = S.q(3.05, 3.3); if (k > 0 && k < 1) { const x = lerp(-G + 24, G, k); S.fire(x - 20, -H * .3, 60, 50); S.glow(x, -H * .5, 58, '#ffb23c', 1); S.dot(x, -H * .5, 20, '#ffe27a'); } }
      else S.att({ pose: S.pose([[3.95, 'kneel'], [4.3, 'hips'], [5, 'hips']]) });
      const spin = S.on(1.6, 2.5); if (S.s < 3.3) S.def({ x: G + 9 * S.on(.95, 1.2), sx: spin ? .1 + .9 * Math.abs(Math.cos(S.s * 22)) : 1, up: spin ? 8 : 0, pose: S.pose([[0, 'guard'], [.9, 'dazed'], [.95, 'reel', 'snap'], [1.5, 'dazed'], [1.7, 'star'], [2.5, 'limp'], [3.2, 'dazed']]) }); else S.fall(G, S.o(3.4, 4.1), { tint: 'burnt' });
      S.boom(G, -H * .45, 64, 3.3); S.smoke(G, 0, 60, S.q(3.4, 4.2), '#4a4038'); f.forEach(green);
      if (S.s > 4) { const on = Math.floor(S.s * 7) % 2; S.glow(-G + 20, -S.HA * .34, 20, on ? '#ff3b2a' : '#5a1410', .9); S.text('beep beep', -G + 48, -S.HA * .22, 10, '#ff8a7a', on ? 1 : .4); }
      S.say('A', p.say, .05, 1.1);
    } },
    /* A coin goes up small, and the wish comes down large. */
    wishcoin: { dur: 4.7, ko: 2.7, hits: [[.6, 'cast', 'beep'], [1.5, 'cast', 'wind'], [2.7, 'hit', 'smash', 'boom'], [4, 'fall']], draw(S, p) {
      const col = p.color || '#ffd23f', H = S.HB, up = S.q(.6, 1.25), dn = S.q(2.2, 2.7), r = 62, face = (x, y, q, sq) => { S.oval(x, y + 5, q, q * sq, '#a8761a', 1, '#0c0c12', 3); S.oval(x, y, q, q * sq, col, 1, '#0c0c12', 3); S.oval(x, y, q * .78, q * .78 * sq, null, 1, '#a8761a', 2.4); };
      S.att({ pose: S.pose([[0, 'guard'], [.4, 'duck'], [.6, 'armsUp', 'snap'], [1.6, 'hips'], [2.7, 'armsUp'], [3.6, 'laugh']]) });
      if (S.s < 1.25) { if (S.s > .25) face(-G + 24, -S.HA * .7 - 230 * up, 7, .25 + .75 * Math.abs(Math.cos(S.s * 24))); } S.twinkle(-G + 24, -230, 1.1);
      const sh = S.e(1.7, 2.6) * (1 - S.q(2.7, 2.8)); S.oval(G, 2, 66 * sh, 15 * sh, '#000000', .45 * sh);
      const flat = S.on(2.7, 3.35); if (S.s < 3.35) S.def({ sy: flat ? .2 : 1, sx: flat ? 1.5 : 1, pose: S.pose([[0, 'guard'], [1, 'salute'], [1.9, 'shrug'], [2.35, 'beg', 'snap'], [2.7, 'star']]) }); else S.fall(G, S.o(3.35, 4));
      if (dn > 0 && S.s < 3.5) { const y = lerp(-380, -H * .2 - 6, dn * dn), a = S.s < 2.7 ? .3 : .3; face(G, y, r, a); star(S, G, y, 15, '#fff3c0'); } else if (S.s < 4.4 && S.s >= 3.5) { const k = S.q(3.5, 4.4), x = G + 190 * k; face(x, -34, 34, 1); star(S, x, -34, 13, '#fff3c0'); }
      S.burst(G, -14, 120, S.q(2.7, 3.15), col); S.smoke(G, 0, 84, S.q(2.7, 3.4)); S.word(p.word || 'KA-CHING!', G - 10, -H - 18, 2.72, '#d6892e', 28); S.say('A', p.say, .05, 1.1);
    } },
    /* A small box lands at their feet. Everybody looks into the box. */
    boxglove: { dur: 4.9, ko: 3.05, hits: [[.5, 'cast', 'wind'], [1.9, 'hit', 'smash', 'star'], [2.5, 'cast', 'wind'], [3.05, 'hit', 'smash', 'star'], [4.2, 'fall']], draw(S, p) {
      const col = p.color || '#2f9aa0', H = S.HB, t = S.q(.5, .95), bx = lerp(-G + 20, G - 26, t), by = -80 * pulse(t) - 50 * (1 - t), pop = S.o(1.9, 2.05) * (1 - S.q(2.7, 3)), swing = S.q(2.45, 3.05), lift = S.s < 1.9 ? 0 : 70 * pulse(S.q(1.9, 3.1) * .8);
      if (swing > 0) { const a = lerp(-.95, .95, swing), X = Math.sin(a) * 190 + (swing < 1 ? -G + 90 - 20 * (1 - swing) : 0); const x = S.s < 3.05 ? lerp(-G - 40, G - 30, swing) : lerp(G - 30, -G, S.e(3.1, 3.9)), u = S.s < 3.05 ? 90 - 60 * pulse(swing) : 30 * (1 - S.e(3.1, 3.9)); if (S.s < 3.05) S.line([[x + 8, -u - S.HA * .7], [20 + X * .05, -420]], 3, '#e8e0c8'); S.att({ x, up: u, rot: S.s < 3.05 ? -.35 : 0, pose: S.pose([[2.45, 'kick'], [3.1, 'kick'], [3.9, 'hips']]) }); }
      else S.att({ up: 90 * S.e(2.1, 2.44), x: -G - 40 * S.e(2.1, 2.44), pose: S.pose([[0, 'guard'], [.3, 'windup'], [.5, 'shove', 'snap'], [1.2, 'hips'], [2.05, 'armsUp']]) });
      if (S.s < 3.05) S.def({ up: lift, rot: lift ? -.4 * S.q(1.9, 2.4) : 0, pose: S.pose([[0, 'guard'], [1, 'salute'], [1.35, 'bow'], [1.85, 'bow'], [1.95, 'reel', 'snap'], [3, 'star']]) }); else S.away(3.05, 4.2, { up: 40 });
      if (S.s > .5 && S.s < 4.1) { S.box(bx - 15, by - 26, 30, 26, 3, col); S.text('?', bx, by - 13, 16, '#ffffff', 1, null); if (pop > 0) { const y = by - 26 - 76 * pop, pts = []; for (let i = 0; i <= 12; i++) pts.push([bx + (i % 2 ? 7 : -7), lerp(by - 26, y, i / 12)]); S.line(pts, 3.4, '#9aa0ab'); S.oval(bx, y - 12, 21, 18, '#ef7a2a', 1, '#0c0c12', 3); S.oval(bx - 16, y - 5, 8, 9, '#ef7a2a', 1, '#0c0c12', 3); S.box(bx - 11, y, 22, 9, 3, '#f4f1e4'); } }
      S.word('BOING!', G + 34, -H - 30, 1.92, '#ef7a2a', 24, .6); S.burst(G, -H * .6, 90, S.q(3.05, 3.4), col); S.say('B', 'Ooh, for me?', 1.1, .75); S.say('A', p.say, 3.75, 1.05);
    } },
    /* Three spells go wrong. The fourth one was not a spell. */
    wrongspell: { dur: 5.3, ko: 3.7, hits: [[.5, 'cast', 'spell'], [1.25, 'cast', 'spell'], [2, 'cast', 'spell'], [2.75, 'cast', 'beep'], [3.7, 'hit', 'smash', 'splash'], [4.6, 'fall']], draw(S, p) {
      const col = p.color || '#3fc8c0', H = S.HB, hit = [.5, 1.25, 2], big = S.on(.6, 1.35) ? 1.45 : S.on(1.35, 2.1) ? .4 : 1, turned = S.on(2.1, 2.9), d = S.q(3.2, 3.7), pot = '#c9587a';
      S.att({ pose: S.pose([[0, 'guard'], [.4, 'armsUp'], [.5, 'point', 'snap'], [1, 'shrug'], [1.25, 'point', 'snap'], [1.75, 'shrug'], [2, 'point', 'snap'], [2.6, 'dazed'], [2.8, 'shrug'], [3.8, 'armsUp'], [4.5, 'bow']]) });
      hit.forEach((t, i) => { const k = S.q(t, t + .12); if (k > 0 && k < 1) S.bolt(-G + 30, -S.HA * .55, lerp(-G + 30, G, k), -H * .5, col, 4, i + 3); S.smoke(G, -H * .4, 60, S.q(t + .1, t + .6), ['#9fe8e0', '#f6c8e8', '#ffe9a0'][i], 11); for (let j = 0; j < 6; j++) star(S, G + Math.cos(j + i) * 70 * S.q(t + .1, t + .6), -H * .5 + Math.sin(j * 1.05 + i) * 60 * S.q(t + .1, t + .6), 6, '#ffe45c', S.on(t + .1, t + .6) ? 1 - S.q(t + .1, t + .6) : 0); S.word(['TOO BIG', 'TOO SMALL', 'WRONG WAY UP'][i], G - 4, -H - 48, t + .12, ['#2f9aa0', '#c0589a', '#d6892e'][i], 15, .62); });
      if (S.s < 3.7) S.def({ sx: big, sy: big, rot: turned ? Math.PI : 0, mid: 1, pose: S.pose([[0, 'guard'], [.6, 'flex'], [1.35, 'dazed'], [2.1, 'star'], [2.9, 'hips'], [3.3, 'laugh'], [3.65, 'beg', 'snap']]) }); else S.fall(G, S.o(3.95, 4.6), { sy: S.on(3.7, 3.95) ? .4 : 1 });
      if (d > 0 && S.s < 4.75) { const k = S.q(3.95, 4.6), x = G + 86 * k, y = lerp(-420, -H * .35 * (1 - k) - 4, d * d), a = 1 - S.q(4.5, 4.75), R = .5 * k; S.c.save(); S.c.translate(x, y); S.c.rotate(R); S.shape([[40, -42], [76, -66], [84, -56], [50, -18]], pot, a, '#0c0c12', 3); S.oval(-50, -36, 20, 22, null, a, '#0c0c12', 11); S.oval(-50, -36, 20, 22, null, a, pot, 6); S.oval(0, -38, 52, 40, pot, a, '#0c0c12', 3); S.oval(0, -76, 26, 7, '#f2d8a0', a, '#0c0c12', 3); S.oval(0, -87, 7, 7, '#f2d8a0', a, '#0c0c12', 3); S.c.restore(); if (k > .3) S.line([[x + 64, y - 20], [x + 92, 2]], 7, '#a8683a', a); }
      S.burst(G, -H * .4, 105, S.q(3.7, 4.1), '#f2d8a0'); S.word(p.word || 'CLANG!', G - 30, -H - 34, 3.72, pot, 32); S.say('A', p.say, 2.35, 1.2);
    } },
    /* A trunk, a broom and no patience: folded, packed, shut, labelled. */
    packedaway: { dur: 5.2, ko: 3.1, hits: [[.45, 'cast', 'spell'], [1.1, 'cast', 'wind'], [1.6, 'cast', 'wind'], [2.3, 'cast', 'wind'], [3.1, 'hit', 'smash', 'star'], [4.5, 'fall']], draw(S, p) {
      const col = p.color || '#7a5ac0', H = S.HB, X = G + 30, trunk = S.o(.45, .75), into = S.e(1.9, 2.4), shut = S.o(2.95, 3.1), open = S.o(4, 4.15), lid = (1 - shut) + open, hop = S.on(3.25, 4) ? 12 * Math.abs(Math.sin(S.s * 13)) : 0, bx = lerp(-G + 26, X - 34, S.e(1, 1.5)) + 14 * Math.sin(S.s * 16) * S.on(1, 2.3);
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'armsUp'], [.5, 'point', 'snap'], [1.9, 'armsUp'], [2.9, 'armsUp'], [3.1, 'fist', 'snap'], [3.6, 'hips'], [5, 'hips']]) });
      const back = -60 * lid; S.shape([[X - 54, -58 - hop], [X + 54, -58 - hop], [X + 50, -66 - hop + back], [X - 50, -66 - hop + back]], '#5a3c26', trunk); S.smoke(X, -20, 70, S.q(.45, .95), '#d8c8f0');
      if (S.s < 1.9) S.def({ x: G - 6 + 30 * S.e(1.3, 1.9), rot: .12 * Math.sin(S.s * 14) * S.on(1.2, 1.9), pose: S.pose([[0, 'guard'], [.8, 'dazed'], [1.1, 'shove'], [1.5, 'dance'], [1.8, 'armsUp']]) });
      else if (S.s < 3.05) S.def({ x: X, up: 100 * pulse(into) * (1 - into) + 20 * (1 - S.q(2.6, 2.95)), sx: 1 - .25 * into, sy: 1 - .62 * into, rot: 6.28 * into, mid: 1, pose: 'lotus', noShadow: 1 });
      else if (S.s > 4) S.fall(X - 8, S.o(4.05, 4.5), { up: 90 * pulse(S.q(4, 4.5)) + 9 * S.q(4.1, 4.5), sy: .75 + .25 * S.q(4.3, 4.6) });
      S.box(X - 54, -58 * trunk - hop, 108, 58 * trunk, 5, '#7a5230', trunk); for (const d of [-38, 26]) S.box(X + d, -58 * trunk - hop, 11, 58 * trunk, 1, '#d8b84a', trunk); if (lid < .5) { S.box(X - 57, -74 - hop, 114, 20, 8, '#8a5e38'); S.box(X - 8, -60 - hop, 16, 15, 3, '#d8b84a'); S.box(X - 24, -44 - hop, 48, 20, 2, '#f4f1e4', S.q(3.3, 3.4)); S.text('TIDY', X, -34 - hop, 12, col, S.q(3.3, 3.4), null); }
      const broom = S.e(.9, 1.1) * (1 - S.e(2.4, 2.7)); if (broom > 0) { S.line([[bx - 22, -112], [bx, -26]], 7, '#0c0c12', broom); S.line([[bx - 22, -112], [bx, -26]], 4, '#c8a05a', broom); S.shape([[bx - 8, -28], [bx + 9, -32], [bx + 22, -2], [bx - 12, -2]], '#e8c45a', broom); S.glow(bx, -60, 46, col, .6 * broom); S.smoke(bx + 16, 0, 34, (S.s * 2.2) % 1, '#d8cbb4', 6); }
      for (let j = 0; j < 9; j++) star(S, X - 60 + j * 15, -80 - 30 * ((S.s + j * .31) % 1), 4, '#ffe9a0', S.on(.5, 3) ? .8 * pulse((S.s + j * .31) % 1) : 0); S.word(p.word || 'CLICK!', X - 6, -H - 20, 3.12, col, 28); S.say('A', p.say, 3.35, 1.3);
    } },
    /* One punch, four comic panels, and the victim leaves through all of them. */
    panelbreak: { dur: 4.9, ko: 2.55, hits: [[.95, 'hit', 'smash', 'star'], [1.5, 'hit', 'smash', 'glass'], [2, 'hit', 'smash', 'glass'], [2.55, 'hit', 'smash', 'boom'], [4.1, 'fall']], draw(S, p) {
      const col = p.color || '#c9282d', H = S.HB, page = S.e(.15, .6) * (1 - S.e(3.3, 3.8)), at = [.95, 1.5, 2, 2.55], spot = [-150, -50, 50, 150], go = S.q(.95, 2.55), cols = ['#ffe27a', '#8fd0f0', '#f4a86a', '#b8e08a'];
      S.fill('#f4f1e4', .96 * page); spot.forEach((X, i) => { const br = S.q(at[i], at[i] + .5), a = page * (1 - br), y = -H * .55; if (a > 0) { S.box(X - 46, y - 78, 92, 156, 2, cols[i], a, '#0c0c12'); for (let a1 = 0; a1 < 20; a1++) S.dot(X - 36 + (a1 % 5) * 18, y - 64 + Math.floor(a1 / 5) * 42, 3.4, '#ffffff', .7 * a); } S.shards(X, y, 110, br, cols[i], 15, 14); });
      const hero = S.s < 3.3 ? lerp(-G - 110, 96, go) : lerp(96, -G, S.e(3.3, 3.9)), v = lerp(-112, 210, go);
      if (S.s < .9) S.def({ x: lerp(G, -112, S.e(.3, .6)), pose: S.pose([[0, 'guard'], [.6, 'salute'], [.9, 'dazed']]) }); else if (S.s < 2.55) S.def({ x: v, up: 24, rot: -.9 - go * 3, mid: 1, pose: 'star', noShadow: 1 }); else S.away(2.55, 4.1, { x: 150, up: 24 });
      S.att({ x: S.s < .9 ? -G - 110 * S.e(.3, .6) : hero, up: S.s > .9 && S.s < 2.55 ? 14 : 0, pose: S.pose([[0, 'guard'], [.6, 'windup'], [.95, 'shove', 'snap'], [1.3, 'windup'], [1.5, 'shove', 'snap'], [1.85, 'windup'], [2, 'shove', 'snap'], [2.35, 'windup'], [2.55, 'shove', 'snap'], [3.2, 'fist'], [3.9, 'flex']]) });
      if (S.on(1, 2.55)) S.streaks(hero - 26, -H * .5, 90, 80, '#0c0c12', .5); ['BAM!', 'CRASH!', 'POW!', p.word || 'THE END!'].forEach((w, i) => S.word(w, Math.min(78, spot[i] * .85), -H * 1.18 + (i % 2) * 20, at[i], i === 3 ? col : ['#d6892e', '#2f7ac0', '#3f9a5d'][i], i === 3 ? 34 : 22, i === 3 ? .9 : .5)); S.say('A', p.say, 3.75, 1.1);
    } },
    /* An old sailor stirs the sea with one finger and nods off before it has finished. */
    napwhirl: { dur: 5.4, ko: 3.6, hits: [[.5, 'cast', 'water'], [1.4, 'cast', 'water'], [2.3, 'cast', 'water'], [3.6, 'hit', 'water', 'splash'], [4.5, 'fall']], draw(S, p) {
      const col = p.color || '#2f9ac0', H = S.HB, k = S.e(.7, 1.7) * (1 - S.e(3.25, 3.6)), T = 210 * k, ang = S.s * 8, up = 118 * S.e(1.2, 2.3) * (1 - S.q(3.25, 3.6) ** 2), nap = S.e(2.3, 2.7) * (1 - S.q(3.6, 3.7));
      S.fill('#0a3048', .5 * S.e(.3, 1) * (1 - S.e(4, 4.6))); S.att({ rot: .05 * Math.sin(S.s * 3) * nap, pose: S.pose([[0, 'guard'], [.5, 'point'], [1, 'fist'], [1.4, 'point'], [1.8, 'fist'], [2.5, 'brood'], [3.55, 'brood'], [3.7, 'star', 'snap'], [4.2, 'salute'], [5, 'hips']]) });
      const ring = front => { for (let j = 0; j < 12; j++) { const r = (22 + 7 * j) * k, y = -4 - T * j / 12, pts = []; for (let i = 0; i <= 12; i++) { const a = (front ? 0 : Math.PI) + i / 12 * Math.PI; pts.push([G + 7 * Math.sin(S.s * 5 + j * .6) * k + Math.cos(a) * r, y + Math.sin(a) * r * .24]); } S.line(pts, 15, col, .55 * k); S.line(pts, 3, '#dff6ff', .7 * k); } for (let j = 0; j < 7; j++) { const a = ang * .6 + j * .9; if ((Math.sin(a) > 0) !== front) continue; const h = (j + .5) / 7, r = (26 + 84 * h) * k, x = G + Math.cos(a) * r, y = -T * h, d = Math.sin(a) > 0 ? -1 : 1, c = ['#ffb347', '#f2e24a', '#ff8a7a'][j % 3]; S.shape([[x - 9 * d, y], [x - 19 * d, y - 8], [x - 19 * d, y + 8]], c, k); S.oval(x, y, 12, 7, c, k, '#0c0c12', 2); S.dot(x + 6 * d, y - 2, 1.8, '#0c0c12', k); } };
      ring(false); if (S.s < 3.6) S.def({ up, sx: S.s > 1.2 ? .15 + .85 * Math.abs(Math.cos(S.s * 9)) : 1, rot: .25 * Math.sin(S.s * 6) * k, pose: S.pose([[0, 'guard'], [.8, 'dazed'], [1.3, 'star'], [3.2, 'star'], [3.55, 'beg']]) }); else S.fall(G, S.o(3.85, 4.5), { sy: S.s < 3.85 ? .5 : 1 }); ring(true);
      for (let j = 0; j < 3; j++) { const q = (S.s * .6 + j / 3) % 1; S.text('z', -G + 20 + 26 * q, -S.HA - 6 - 40 * q, 13 + 9 * q, '#dff6ff', nap * pulse(q)); }
      const b = S.q(3.6, 4.4); if (b > 0 && b < 1) for (let j = 0; j < 22; j++) { const a = -Math.PI * (j + .5) / 22, d = 130 * out(b) * (.5 + .5 * S.hash(j)); S.dot(G + Math.cos(a) * d, -10 + Math.sin(a) * d + 130 * b * b, 9 * (1 - b), j % 3 ? col : '#dff6ff', 1 - b * .5); } S.word(p.word || 'SPLOOSH!', G - 14, -H - 20, 3.62, col, 32); S.say('A', p.say, 4.15, 1.15);
    } },
    /* Barnacles do not hurry. One, then six, then no room left for the person. */
    barnacled: { dur: 5.2, ko: 3.3, hits: [[.45, 'cast', 'water'], [1, 'hit', 'jab'], [1.5, 'hit', 'jab'], [2, 'hit', 'jab'], [3.3, 'hit', 'water', 'rocks'], [4.2, 'fall']], draw(S, p) {
      const col = p.color || '#d8cfae', H = S.HB, N = 26, grow = S.q(.9, 2.5) * N, ball = S.q(2.95, 3.3), shell = (x, y, r, a) => { if (r <= 0) return; S.shape([[x - r, y + r * .6], [x - r * .45, y - r * .7], [x + r * .45, y - r * .7], [x + r, y + r * .6]], col, a, '#4a4436', 2); S.line([[x - r * .3, y + r * .4], [x - r * .15, y - r * .5]], 1.4, '#8a7f60', a); S.line([[x + r * .3, y + r * .4], [x + r * .15, y - r * .5]], 1.4, '#8a7f60', a); S.oval(x, y - r * .7, r * .42, r * .17, '#2a2620', a); };
      S.att({ pose: S.pose([[0, 'guard'], [.3, 'windup'], [.45, 'shove', 'snap'], [1, 'crossed'], [2.4, 'crossed'], [2.7, 'windup'], [2.95, 'shove', 'snap'], [3.7, 'crossed']]) });
      const t = S.q(.45, .85); if (t > 0 && t < 1) shell(lerp(-G + 24, G, t), -H * .55 - 40 * pulse(t), 8, 1);
      if (S.s < 3.3) S.def({ x: G + (S.s > 2.4 ? 1.5 * Math.sin(S.s * 50) : 0), pose: S.pose([[0, 'guard'], [.9, 'salute'], [1.2, 'shrug'], [1.7, 'armsUp'], [2.1, 'star'], [2.5, 'star']]), tint: S.s > 2.2 ? 'stone' : null }); else S.fall(G, S.o(3.5, 4.2));
      if (S.s < 3.3) for (let j = 0; j < N; j++) { const g = clamp(grow - j, 0, 1), y = -H * (.1 + .84 * S.hash(j * 7 + 1)), w = y < -H * .5 ? 24 : 15; shell(G + (S.hash(j * 5 + 2) - .5) * 2 * w * H / 100, y, (7 + 6 * S.hash(j)) * g * H / 100, 1); }
      if (ball > 0 && ball < 1) { const x = lerp(-G + 26, G, ball); S.oval(x, -H * .5, 21, 19, '#4fb4e0', .95, '#0c0c12', 2.4); S.dot(x - 7, -H * .5 - 6, 5, '#e8f8ff'); S.streaks(x - 18, -H * .5, 60, 26, '#bfe9ff'); }
      S.shards(G, -H * .5, 140, S.q(3.3, 4.1), col, 24, 15); S.burst(G, -H * .5, 100, S.q(3.3, 3.7), '#8fd8f4'); S.word(p.word || 'CRACK!', G - 8, -H - 24, 3.32, '#2f7a9a', 32); S.say('B', 'It itches.', 1.25, .8); S.say('A', p.say, 3.85, 1.2);
    } },
    /* The tide comes in dark, and an anchor comes down with somebody's name on it. */
    anchordrop: { dur: 5.2, ko: 2.9, hits: [[.5, 'cast', 'water'], [1.5, 'cast', 'whip'], [2.9, 'hit', 'smash', 'boom'], [3.4, 'cast', 'water'], [4.5, 'fall']], draw(S, p) {
      const col = p.color || '#3a4a6a', H = S.HB, tide = S.e(.4, 1.3) * (1 - S.e(4, 4.6)), d = S.q(2.4, 2.9), sink = S.e(3.1, 3.6) * (1 - S.e(4, 4.3)), y = S.s < 2.9 ? lerp(-460, -16, d * d) : -16 + 90 * S.e(3.1, 3.7), iron = '#6a7284';
      S.fill('#060a16', .72 * tide); S.att({ pose: S.pose([[0, 'guard'], [.5, 'crossed'], [1.5, 'armsUp'], [2.35, 'armsUp'], [2.5, 'fist', 'snap'], [2.9, 'kneel', 'snap'], [3.8, 'crossed']]) }); S.glow(-G, -S.HA * .5, 80, '#8ac8a0', .35 * tide);
      if (S.s < 4) S.def({ up: -H * .95 * sink, alpha: 1 - S.q(3.5, 3.65), sy: S.s > 2.9 ? .55 : 1, pose: S.pose([[0, 'guard'], [1, 'dazed'], [1.7, 'salute'], [2.3, 'salute'], [2.6, 'beg', 'snap'], [2.9, 'star']]) }); else S.fall(G, S.o(4.15, 4.5), { up: 110 * pulse(S.q(4, 4.5)) + 9 * S.q(4.2, 4.5) });
      if (d > 0 && S.s < 3.9) { const a = 1 - S.q(3.6, 3.9); for (let j = 0; j < 15; j++) S.oval(G, y - 122 - j * 24, j % 2 ? 5 : 9, 13, null, a, '#9aa4b4', 4); S.line([[G, y - 108], [G, y - 6]], 20, '#0c0c12', a); S.line([[G, y - 108], [G, y - 6]], 14, iron, a); S.line([[G - 30, y - 88], [G + 30, y - 88]], 15, '#0c0c12', a); S.line([[G - 30, y - 88], [G + 30, y - 88]], 9, iron, a); const arc = []; for (let i = 0; i <= 10; i++) { const an = Math.PI * i / 10; arc.push([G + Math.cos(an) * 56, y - 44 + Math.sin(an) * 40]); } S.line(arc, 21, '#0c0c12', a); S.line(arc, 15, iron, a); for (const s of [-1, 1]) S.shape([[G + s * 70, y - 38], [G + s * 56, y - 72], [G + s * 40, y - 40]], iron, a); S.oval(G, y - 114, 12, 12, null, a, iron, 6); }
      for (let j = 0; j < 3; j++) { const pts = [], Y = 10 - j * 9; for (let i = 0; i <= 26; i++) pts.push([-420 + i * 33, Y - 20 * tide + 6 * Math.sin(i * .9 + S.s * (3 + j) + j * 2)]); pts.push([440, 300], [-420, 300]); S.shape(pts, ['#101a30', col, '#22304e'][j], .34 * tide, null); S.line(pts.slice(0, 27), 2, '#8ab0d0', .5 * tide); }
      const ch = S.q(1.5, 2.3); for (let j = 0; j < 8; j++) S.dot(G - 40 + j * 11, 4 - 30 * ((S.s + j * .27) % 1), 4, '#9fc8e0', .7 * sink); S.text('creeeak', G, -H - 46, 14, '#9ab0c8', pulse(ch)); S.burst(G, -20, 110, S.q(2.9, 3.3), '#8ab0d0'); S.word(p.word || 'THOOM!', G - 30, -H - 34, 2.92, col, 34); S.say('A', p.say, .55, 1.5);
    } },
    /* Roped together: one cuts the steps, the other cuts the mountain. */
    icepillar: { dur: 5.3, ko: 3.7, hits: [[.5, 'cast', 'ice'], [1.1, 'cast', 'quake'], [1.9, 'hit', 'jab', 'rocks'], [2.3, 'hit', 'jab', 'rocks'], [2.7, 'hit', 'jab', 'rocks'], [3.7, 'hit', 'ice', 'rocks'], [4.5, 'fall']], draw(S, p) {
      const col = p.color || '#a8dcf4', H = S.HB, up = 150 * S.o(1, 1.5), tip = S.q(3, 3.7) ** 2, chops = [1.9, 2.3, 2.7], n = chops.filter(t => S.s >= t).length, walk = S.e(1.4, 1.8) * (1 - S.e(3.9, 4.4)), ax = lerp(-G, G - 62, walk), swing = chops.some(t => S.on(t - .05, t + .12));
      S.fill('#123048', .45 * S.e(.3, .9) * (1 - S.e(4.2, 4.8))); for (let j = 0; j < 22; j++) { const q = (S.s * .35 + S.hash(j)) % 1; S.dot(-260 + j * 25 + 16 * Math.sin(S.s + j), -270 + 280 * q, 2.6, '#ffffff', .8 * S.e(.3, .8) * (1 - S.e(4.4, 5))); }
      if (S.s > 1 && S.s < 3.72) { S.c.save(); S.c.translate(G + 34, 0); S.c.rotate(1.45 * tip); S.c.translate(-G - 34, 0); S.shape([[G - 36 + n * 9, 2], [G - 36, -44], [G - 30, -up], [G + 34, -up], [G + 44, -up * .4], [G + 38, 2]], col, .95, '#2f6a8a', 3); for (let j = 0; j < 4; j++) S.line([[G - 22 + j * 14, -up + 10], [G - 26 + j * 16, -up * .35]], 3, '#f4fcff', .7); S.def({ up: up + 1, noShadow: 1, pose: S.pose([[0, 'guard'], [1.05, 'duck'], [1.6, 'dazed'], [2, 'shrug'], [2.7, 'dance'], [3.1, 'armsUp'], [3.6, 'star']]) }); S.c.restore(); }
      else if (S.s <= 1) S.def({ pose: 'guard' }); else S.def({ x: lerp(G + 76, G + 10, S.e(4.1, 4.5)), up: 9, rot: 1.45, pose: 'fallen', tint: S.s < 4.2 ? 'ice' : null });
      if (S.s > 1.4 && S.s < 4.4) S.line([[ax - 46, -34], [ax - 24, -26 + 4 * Math.sin(S.s * 9)], [ax, -36]], 3, '#e8b84a');
      S.att({ x: ax, rot: swing ? .2 : 0, pose: S.pose([[0, 'guard'], [.5, 'armsUp'], [1, 'kneel', 'snap'], [1.6, 'windup'], [1.9, 'shove', 'snap'], [2.1, 'windup'], [2.3, 'shove', 'snap'], [2.5, 'windup'], [2.7, 'shove', 'snap'], [3.1, 'point'], [4.4, 'armsUp']]) });
      chops.forEach(t => S.shards(G - 30, -24, 60, S.q(t, t + .45), '#e8f8ff', 9, 8)); S.shards(G + 80, -24, 150, S.q(3.7, 4.5), col, 26, 17); S.smoke(G + 60, 0, 90, S.q(3.7, 4.5), '#e8f6ff'); S.text('crrrk', G, -H * .4, 16, '#f4fcff', S.on(2.75, 3.1) ? 1 : 0); S.word(p.word || 'TIMBER!', G - 10, -H - 20, 3.05, '#2f7ab0', 28, .8); S.say('A', p.say, 4, 1.15);
    } },
    /* He draws the circle with the point of a burning sword, steps in, and closes it. */
    emberring: { dur: 5, ko: 3.3, hits: [[.5, 'cast', 'fire'], [1.2, 'cast', 'fire'], [2.3, 'cast', 'blade'], [3.3, 'hit', 'blade', 'boom'], [4.2, 'fall']], draw(S, p) {
      const col = p.color || '#ff7a2a', H = S.HB, draw = S.e(.6, 1.8), close = 1 - .75 * S.e(2.9, 3.3), on = S.e(.6, .9) * (1 - S.e(3.4, 3.9)), R = 92 * close, jump = S.q(2.5, 3.3), x = S.s < 2.5 ? lerp(-G, -G + 10, S.e(.3, .6)) : S.s < 3.6 ? lerp(-G + 10, G - 44, S.e(2.5, 3.25)) : lerp(G - 44, -G, S.e(3.7, 4.3));
      S.fill('#200a06', .6 * S.e(.3, 1.2) * (1 - S.e(3.8, 4.5)));
      const ring = front => { for (let j = 0; j < 44; j++) { const q = j / 44; if (q > draw) break; const a = Math.PI + q * TAU; if ((Math.sin(a) > 0) !== front) continue; const X = G + Math.cos(a) * R, Y = Math.sin(a) * R * .26, h = (26 + 16 * S.hash(j + Math.floor(S.s * 14))) * on; S.shape([[X - 8, Y], [X + 3 * Math.sin(S.s * 12 + j), Y - h], [X + 8, Y]], j % 2 ? col : '#ffb23c', .9 * on, null); S.shape([[X - 4, Y], [X, Y - h * .55], [X + 4, Y]], '#fff0b0', on, null); } };
      ring(false); if (S.s < 3.3) S.def({ pose: S.pose([[0, 'guard'], [.8, 'salute'], [1.5, 'dazed'], [2, 'dance'], [2.8, 'armsUp'], [3.25, 'beg']]) }); else S.fall(G, S.o(3.55, 4.2), { tint: 'burnt' });
      S.att({ x, up: 96 * pulse(jump), pose: S.pose([[0, 'guard'], [.5, 'sword'], [.7, 'point', 'snap'], [1.8, 'point'], [2.3, 'sword'], [3.1, 'sword'], [3.3, 'kneel', 'snap'], [3.7, 'kneel'], [4.3, 'salute']]) }); ring(true);
      if (S.on(.6, 1.85)) { const a = Math.PI + draw * TAU, X = G + Math.cos(a) * R, Y = Math.sin(a) * R * .26; S.glow(X, Y, 30, '#fff0b0', 1); S.line([[x + 20, -S.HA * .5], [X, Y]], 2, col, .35); }
      S.slash(G - 30, -H * .5, 92, -1.9, 1.1, S.q(3.14, 3.5), col, 24); S.boom(G, -H * .4, 78, 3.3, .9, col); for (let j = 0; j < 16; j++) { const q = (S.s * .5 + S.hash(j)) % 1; S.dot(G - 110 + j * 14, -180 * q, 2.6, '#ffc86a', on * (1 - q)); } S.word(p.word || 'FWOOM!', G - 8, -H - 26, 3.32, col, 32); S.say('A', p.say, 1.9, 1.1);
    } },
    /* A spring, two pans, a clock and eleven seconds of confidence. */
    contraption: { dur: 5.4, ko: 3.8, hits: [[.4, 'hit', 'jab', 'star'], [.8, 'hit', 'jab', 'star'], [1.2, 'hit', 'jab', 'star'], [1.7, 'cast', 'beep'], [2.6, 'cast', 'beep'], [3.2, 'cast', 'beep'], [3.8, 'hit', 'missile', 'boom'], [4.6, 'fall']], draw(S, p) {
      const col = p.color || '#e0a03a', H = S.HB, b = clamp(S.q(.3, 1.4) * 4, 0, 4), go = S.q(1.8, 2.9), x = lerp(-G + 46, G - 42, go), hop = S.on(1.8, 2.9) ? 6 * Math.abs(Math.sin(S.s * 15)) : 0, y = -hop, beep = Math.floor(S.s * (S.s > 2.9 ? 10 : 4)) % 2, part = i => clamp(b - i, 0, 1), drop = i => -70 * (1 - part(i));
      S.att({ pose: S.pose([[0, 'guard'], [.3, 'windup'], [.4, 'duck', 'snap'], [.7, 'windup'], [.8, 'duck', 'snap'], [1.1, 'windup'], [1.2, 'duck', 'snap'], [1.7, 'hips'], [3.1, 'armsUp'], [3.6, 'duck'], [4.3, 'duck'], [4.8, 'shrug']]) });
      if (S.s < 3.8) S.def({ pose: S.pose([[0, 'guard'], [.9, 'hips'], [1.8, 'laugh'], [2.9, 'bow'], [3.4, 'salute'], [3.7, 'beg', 'snap']]) }); else S.fall(G, S.o(3.9, 4.6), { tint: 'burnt' });
      if (S.s < 3.8) { const st = S.on(1.8, 2.9) ? 9 * Math.sin(S.s * 15) : 0; if (part(0)) for (const d of [-1, 1]) { S.line([[x + d * 9, y - 18 + drop(0)], [x + d * 11 + d * st, -3 + drop(0)]], 5, '#6a7284', part(0)); S.box(x + d * 11 + d * st - 8, -6 + drop(0), 17, 7, 3, '#3a3f4a', part(0)); } if (part(1)) { S.box(x - 21, y - 52 + drop(1), 42, 36, 6, col, part(1)); S.oval(x, y - 34 + drop(1), 11, 11, '#f4f1e4', part(1), '#0c0c12'); S.line([[x, y - 34], [x + 8 * Math.cos(S.s * 5), y - 34 + 8 * Math.sin(S.s * 5)]], 2, '#c0392b', part(1)); } if (part(2)) { S.oval(x, y - 64 + drop(2), 18, 13, '#8fa0b4', part(2), '#0c0c12'); for (const d of [-7, 7]) S.oval(x + d, y - 65 + drop(2), 5, 5, beep && S.s > 1.6 ? '#ff4a3a' : '#f4f1e4', part(2), '#0c0c12', 2); } if (part(3)) { S.line([[x, y - 76 + drop(3)], [x - 4, y - 84], [x + 4, y - 90], [x, y - 98 + drop(3)]], 2.6, '#9aa0ab', part(3)); S.dot(x, y - 100 + drop(3), 4.5, beep ? '#ff4a3a' : '#7a1a14', part(3)); S.oval(x - 30, y - 34, 8, 11 * (.3 + .7 * Math.abs(Math.cos(S.s * 6))), null, part(3), '#d8b84a', 4); } }
      [.4, .8, 1.2].forEach(t => S.burst(-G + 46, -30, 38, S.q(t, t + .25), '#ffe27a', 8)); S.text('tick', x, -122, 13, '#ffffff', S.on(2.9, 3.75) && beep ? 1 : 0); S.boom(G - 12, -H * .4, 104, 3.8, 1, col); S.flash(3.8, .16, '#fff3c0'); for (let j = 0; j < 5; j++) { const k = S.q(3.8, 4.8), a = -2.7 + j * .55; if (k > 0 && k < 1) S.oval(G + Math.cos(a) * 190 * k, -30 + Math.sin(a) * 190 * k + 240 * k * k, 8, 8, '#8fa0b4', 1 - k, '#0c0c12', 3); } S.smoke(G, 0, 80, S.q(3.9, 4.9), '#4a4038'); S.word(p.word || 'KABOOM!', G - 24, -H - 26, 3.82, '#d6592e', 34); S.say('A', p.say, 1.55, 1.2);
    } },
    /* One word on the radio. Three old friends were already in the air. */
    wingmates: { dur: 5.1, ko: 3.4, hits: [[.45, 'cast', 'beep'], [1.7, 'cast', 'wind'], [2.3, 'cast', 'beam'], [2.7, 'hit', 'beam', 'star'], [3.05, 'hit', 'beam', 'star'], [3.4, 'hit', 'beam', 'boom'], [4.3, 'fall']], draw(S, p) {
      const col = p.color || '#ffb23c', H = S.HB, planes = [[0, -205, '#8a9ab0'], [-64, -250, '#b0784a'], [-64, -160, '#6a8a70']], shots = [2.7, 3.05, 3.4];
      S.fill('#1a2c4a', .4 * S.e(.5, 1.2) * (1 - S.e(3.9, 4.6))); S.att({ pose: S.pose([[0, 'guard'], [.4, 'salute', 'snap'], [1.5, 'salute'], [2, 'point'], [3.4, 'point'], [3.9, 'salute'], [5, 'hips']]) }); for (let j = 0; j < 3; j++) { const q = (S.s * 1.4 + j / 3) % 1; S.ring(-G + 12, -S.HA * .85, 8 + 24 * q, 2.6, '#9fe0ff', S.on(.4, 1.5) ? 1 - q : 0); }
      const fly = S.q(1.6, 4.1); planes.forEach(([dx, py, c], i) => { const x = -430 + 900 * fly + dx, y = py + 46 * pulse(fly) + 4 * Math.sin(S.s * 7 + i), L = a => a.map(q => [x + q[0], y + q[1]]); if (fly <= 0 || fly >= 1) return; S.line([[x - 120, y], [x - 34, y]], 5, '#ffffff', .4); S.glow(x - 32, y, 20, '#8fd8ff', .9); S.shape(L([[-14, -3], [-34, -25], [-20, -25], [8, -4]]), c); S.shape(L([[40, 2], [6, -9], [-28, -8], [-34, 0], [-28, 8], [10, 8]]), c); S.shape(L([[-8, 4], [-36, 27], [-20, 27], [14, 5]]), c); S.oval(x + 9, y - 6, 10, 5, '#f2e24a', 1, '#0c0c12', 2);
        const t = shots[i], k = S.q(t - .22, t); if (k > 0 && k < 1) { const sx = x + 30, bx = lerp(sx, G, k), by = lerp(y, -H * .5, k), ex = lerp(sx, G, Math.max(0, k - .3)), ey = lerp(y, -H * .5, Math.max(0, k - .3)); S.line([[ex, ey], [bx, by]], 9, col, .5); S.line([[ex, ey], [bx, by]], 4, '#fff6d0'); } });
      if (S.s < 3.4) S.def({ x: G + 5 * (S.on(2.7, 2.85) - S.on(3.05, 3.2)), pose: S.pose([[0, 'guard'], [1, 'shrug'], [1.7, 'salute'], [2.6, 'armsUp'], [2.7, 'reel', 'snap'], [2.95, 'dazed'], [3.05, 'reel', 'snap'], [3.35, 'dazed']]) }); else S.fall(G, S.o(3.55, 4.3), { tint: 'burnt' });
      shots.slice(0, 2).forEach((t, i) => S.burst(G, -H * (.4 + .25 * i), 60, S.q(t, t + .3), col)); S.boom(G, -H * .45, 84, 3.4, .9, col); S.smoke(G, 0, 64, S.q(3.5, 4.5), '#4a4038'); S.word(p.word || 'DIRECT HIT!', G - 34, -H - 32, 3.42, '#3f6ab0', 24); S.say('A', p.say, .5, 1.3);
    } },
    /* The shot goes off the wrong way. He waits for it: it goes all the way round and arrives from behind. */
    longwayround: { dur: 5.3, ko: 3.45, hits: [[.35, 'cast', 'wind'], [1.3, 'cast', 'beam'], [3.25, 'cast', 'beam'], [3.45, 'hit', 'beam', 'boom'], [4.5, 'fall']], draw(S, p) {
      const col = p.color || '#8fe8e0', H = S.HB, y = -Math.max(52, H * .5), by = -S.HA * .5, ride = S.o(0, .8), bx = lerp(-G - 330, -G - 34, ride), back = S.on(1.3, 3), night = S.e(.9, 1.5) * (1 - S.e(4, 4.7));
      S.fill('#0c1226', .7 * night); for (let j = 0; j < 30; j++) S.dot(-330 + 660 * S.hash(j), -300 + 270 * S.hash(j + 50), 1 + 1.3 * S.hash(j + 90), '#e8f0ff', night * (.4 + .6 * Math.abs(Math.sin(S.s * 2 + j))));
      // a small planet: the shot is seen going round it while everybody waits
      const orb = S.e(1.6, 1.9) * (1 - S.e(3.1, 3.35)), px = 0, py = -196, a = Math.PI - S.q(1.75, 3.2) * TAU * .98;
      if (orb > 0) { S.oval(px, py, 34 * orb, 34 * orb, '#c98a4a', orb, '#0c0c12', 3); S.oval(px - 8, py - 8, 14 * orb, 6 * orb, '#e0b070', orb, null); S.oval(px + 9, py + 12, 11 * orb, 5 * orb, '#a86a34', orb, null); for (let i = 0; i < 12; i++) S.dot(px + Math.cos(a + i * .09) * 54 * orb, py + Math.sin(a + i * .09) * 54 * orb, (5 - i * .36) * orb, i ? col : '#ffffff', orb * (1 - i / 13)); }
      // the bike: a long low sled on two glowing rings
      const hy = -20 + 3 * Math.sin(S.s * 5), L = q => q.map(([x, v]) => [bx + x, hy + v]);
      if (ride < 1) S.streaks(bx - 60, hy, 90, 40, col, .7 * (1 - ride)); for (const d of [-38, 40]) { S.glow(bx + d, hy + 14, 22, col, .8); S.oval(bx + d, hy + 12, 17, 6, null, 1, col, 4); }
      S.shape(L([[-62, -4], [-50, -18], [-14, -12], [22, -14], [44, -26], [50, -22], [66, -2], [40, 8], [-44, 8]]), '#b8643a', 1, '#0c0c12', 3); S.shape(L([[-46, -16], [-14, -11], [-16, -4], [-50, -4]]), '#2f5560'); S.line(L([[44, -25], [34, -40], [26, -40]]), 4, '#2a2018');
      S.att({ x: lerp(-G - 330, -G, ride), up: 14 * (1 - S.e(.7, .95)), face: back ? -1 : 1, pose: S.pose([[0, 'guard'], [.85, 'point', 'snap'], [1.2, 'point'], [1.6, 'shrug'], [2.2, 'crossed'], [3.1, 'crossed'], [3.45, 'hips'], [4.6, 'salute']]) });
      const out1 = S.q(1.3, 1.42), fade = 1 - S.q(1.5, 1.8); if (out1 > 0 && fade > 0) S.beam(-G - 20, by, lerp(-G - 20, -620, out1), by, 13 * fade, col, fade);
      const inn = S.q(3.25, 3.45), gone = 1 - S.q(3.75, 4.05); if (inn > 0 && gone > 0) S.beam(620, y, lerp(620, S.s < 3.45 ? G : G - 60, inn), y, 20 * gone, col, gone);
      if (S.s < 3.45) S.def({ pose: S.pose([[0, 'guard'], [.9, 'duck', 'snap'], [1.5, 'shrug'], [2, 'laugh'], [3, 'laugh'], [3.25, 'shrug']]) }); else S.fall(G - 26 * S.o(3.45, 4), S.o(3.75, 4.5), { tint: S.on(3.45, 3.7) ? 'glow' : 'burnt' });
      S.flash(3.45, .14, '#e8fffc'); S.burst(G, y, 90, S.q(3.45, 3.95), col); S.smoke(G, 0, 60, S.q(4.1, 4.8)); S.word(p.word || 'WELCOME BACK!', G + 6, -H - 34, 3.47, '#b8643a', 24); S.say('A', p.say, 1.65, 1.3);
    } },
    /* Backed against a tree: two arrows pin the sleeves, the shield pins the neck, and the third arrow ends it. */
    treepin: { dur: 5.2, ko: 3.5, hits: [[.5, 'cast', 'arrow'], [.72, 'block', 'rocks'], [1.25, 'cast', 'arrow'], [1.47, 'block', 'rocks'], [2, 'cast', 'throw'], [2.3, 'hit', 'smash'], [3.28, 'cast', 'arrow'], [3.5, 'hit', 'smash', 'star'], [4.75, 'fall']], draw(S, p) {
      const H = S.HB, tx = G + 20, grow = S.o(0, .28), sway = S.on(.72, .95) || S.on(1.47, 1.7) || S.on(2.3, 2.6) || S.on(3.5, 3.9) ? 2.2 * Math.sin(S.s * 60) : 0, free = S.q(4.05, 4.2), slide = S.q(4.2, 4.75);
      S.fill('#1a2414', .3 * S.e(0, .4) * (1 - S.e(4.6, 5.1)));
      // the tree, and leaves that come down at every hit
      S.shape([[-30, 4], [-19, -40], [-17, -250 * grow], [19, -250 * grow], [21, -40], [34, 4]].map(([x, y]) => [tx + x + sway * (-y / 250), y]), '#6a4a32', 1, '#0c0c12', 3);
      for (const [x, y, l] of [[-8, -30, 46], [6, -70, 60], [-4, -140, 50], [9, -170, 40]]) S.line([[tx + x, y * grow], [tx + x + 2, (y - l) * grow]], 2, '#4a3222', .8);
      for (const [x, y, r] of [[-52, -250, 46], [48, -256, 48], [0, -286, 56]]) S.oval(tx + x + sway * 1.6, y * grow, r * grow, r * .74 * grow, '#4f7a35', 1, '#0c0c12', 3);
      for (const [t, n] of [[.72, 5], [1.47, 5], [2.3, 8], [3.5, 12]]) { const k = S.q(t, t + 1.5); if (k > 0 && k < 1) for (let j = 0; j < n; j++) S.oval(tx - 90 + 180 * S.hash(j + t * 40) + 14 * Math.sin(S.s * 5 + j), -240 + 236 * k * (.7 + .3 * S.hash(j + 9)), 6, 3, j % 2 ? '#7fa845' : '#c98a3a', 1 - k * k, null, 0, S.s * 4 + j); }
      // the victim: each arm is caught in turn, then the neck, and nothing helps
      const pinned = S.s >= 2.3, tug = S.on(2.55, 3.3) ? 2.4 * Math.sin(S.s * 34) : 0;
      if (slide < 1) S.def({ x: G + 4 + tug - 4 * free, up: 9 * (1 - S.q(4.05, 4.2)) * S.o(2.3, 2.4), rot: slide * slide * -1.35, pose: S.s < 4.05 ? S.pose([[0, 'guard'], [.66, 'block'], [.74, 'reel', 'snap'], [1.1, 'dazed'], [1.47, 'star', 'snap'], [2.2, 'star'], [2.3, 'neck', 'snap'], [2.6, 'kick'], [2.85, 'neck'], [3.1, 'kick'], [3.3, 'neck'], [3.5, 'star', 'snap'], [3.9, 'limp']]) : 'limp', tint: S.on(3.5, 3.62) ? 'white' : null });
      else S.def({ x: G - 2, up: 9, rot: -1.35, pose: 'limp' });
      // three arrows: [loosed, lands, x, y]
      const shots = [[.5, .72, G - 20, -H * .5], [1.25, 1.47, G + 30, -H * .52], [3.28, 3.5, G + 2, -H * .36]], from = [-G + 34, -S.HA * .52];
      shots.forEach(([t0, t1, x, y], i) => {
        const k = S.q(t0, t1), a = Math.atan2(y - from[1], x - from[0]); if (k <= 0 || free >= 1) return;
        if (k < 1) { const px = lerp(from[0], x, k), py = lerp(from[1], y, k) - 10 * pulse(k); S.streaks(px - 30, py, 80, 12, '#f2ead8', .8, 5); DROP.arrow(S, px, py, a, '#3a2c22'); }
        else { const w = a + .1 * Math.sin((S.s - t1) * 50) * (1 - S.q(t1, t1 + .5)); S.line([[x, y], [x - Math.cos(w) * 42, y - Math.sin(w) * 42]], 3.6, '#3a2c22', 1 - free); for (const d of [-1, 1]) S.line([[x - Math.cos(w) * 42, y - Math.sin(w) * 42], [x - Math.cos(w) * 50, y - Math.sin(w) * 50 + d * 6]], 3, '#1c1c24', 1 - free); }
        S.burst(x, y, i === 2 ? 96 : 34, S.q(t1, t1 + .35), i === 2 ? '#ffe45c' : '#c8a878', i === 2 ? 16 : 9);
      });
      // the shield: thrown flat, and its two lower points bite into the trunk on each side of the neck
      const sk = S.q(2, 2.3), drop = S.q(4.05, 4.5);
      if (sk > 0) { const x = sk < 1 ? lerp(-G + 20, G + 4, sk) : G + 4 - 46 * drop, y = sk < 1 ? lerp(-S.HA * .6, -H * .62 - 9, sk) - 26 * pulse(sk) : lerp(-H * .62 - 9, -7, drop * drop), c = S.c;
        c.save(); c.translate(x, y); c.rotate(sk < 1 ? sk * TAU * 2 : drop * 1.5); S.shape([[-25, -24], [-9, -17], [9, -17], [25, -24], [27, 3], [18, 26], [10, 8], [-10, 8], [-18, 26], [-27, 3]], '#4c4d54', 1, '#0c0c12', 3); S.line([[-18, -13], [18, -13]], 2.4, '#8d95a2'); S.oval(0, -4, 6, 6, '#8d95a2', 1, '#0c0c12'); c.restore(); }
      S.burst(G + 4, -H * .66, 60, S.q(2.3, 2.62), '#dfe6ee', 12);
      S.att({ x: -G + 46 * S.e(2.45, 3) - 46 * S.e(4.5, 5), tint: S.on(1.8, 2.5) ? '+empty' : null, pose: S.pose([[0, 'nock'], [.2, 'nock'], [.45, 'draw'], [.52, 'aim', 'snap'], [.8, 'nock'], [1.2, 'draw'], [1.27, 'aim', 'snap'], [1.6, 'windup'], [1.95, 'windup'], [2.05, 'toss', 'snap'], [2.45, 'stand'], [2.75, 'nock'], [3.2, 'draw'], [3.3, 'aim', 'snap'], [3.9, 'aim'], [4.2, 'stand']]) });
      S.word('THUNK!', G - 50, -H - 26, .72, '#8a6a42', 20, .5); S.word('THUNK!', G + 60, -H - 30, 1.47, '#8a6a42', 20, .5); S.word('CLANG!', G - 6, -H - 44, 2.32, '#8d95a2', 26, .6); S.word(p.word || 'THREE!', G + 84, -H * .62, 3.52, '#a8763a', 28, .8);
      S.flash(3.5, .14); S.land(G - 20, 4.75);
    } },
    /* A hatch opens overhead. Delivery, delivery, delivery, and a bill. */
    cargodrop: { dur: 5.2, ko: 3.2, hits: [[.45, 'cast', 'beep'], [1, 'cast', 'wind'], [2, 'hit', 'smash', 'star'], [2.6, 'hit', 'smash', 'star'], [3.2, 'hit', 'smash', 'boom'], [4.4, 'fall']], draw(S, p) {
      const col = p.color || '#3f9a9a', H = S.HB, ship = S.e(.8, 1.5) * (1 - S.e(3.5, 4.1)), sy = -330 + 78 * ship, t = [2, 2.6, 3.2], cs = ['#b8743a', '#7a8a9a', col], open = S.o(1.5, 1.8);
      S.att({ pose: S.pose([[0, 'guard'], [.35, 'fist'], [1, 'fist'], [1.6, 'point', 'snap'], [3.2, 'hips'], [3.9, 'salute']]) }); S.dot(-G + 22, -S.HA * .62, 4, S.on(.4, 1) ? '#ff5a3a' : '#5a1a14', S.on(.3, 1.2) ? 1 : 0);
      if (ship > 0) { const X = G + 6; S.shape([[X - 190, sy - 8], [X - 120, sy - 44], [X + 90, sy - 50], [X + 170, sy - 14], [X + 120, sy + 16], [X - 150, sy + 16]], '#6a7282', ship, '#0c0c12', 3); S.shape([[X - 150, sy - 12], [X - 122, sy - 32], [X - 92, sy - 32], [X - 96, sy - 12]], '#ffd88a', ship); S.box(X + 60, sy - 66, 60, 26, 5, '#8a92a2', ship); S.box(X - 40, sy + 8, 80, 9, 1, '#15151c', ship); for (const d of [-1, 1]) S.shape([[X + d * 40, sy + 14], [X + d * (40 + 6 * open), sy + 14 + 30 * open], [X + d * (34 + 6 * open), sy + 14 + 30 * open], [X + d * 34, sy + 14]], '#8a92a2', ship * open); S.shape([[X - 34, sy + 16], [X + 34, sy + 16], [X + 62, 4], [X - 62, 4]], '#ffe9a0', .2 * open * ship, null); for (const d of [-130, 110]) S.glow(X + d, sy + 20, 26, '#8fd8ff', .8 * ship); }
      const hits = t.filter(q => S.s >= q).length, squash = [1, .78, .55, .3][hits]; if (S.s < 4) S.def({ sy: squash, sx: 1 + .14 * hits, pose: S.pose([[0, 'guard'], [1, 'salute'], [1.7, 'shrug'], [2, 'duck', 'snap'], [2.6, 'kneel', 'snap'], [3.2, 'star', 'snap']]) }); else S.fall(G, S.o(4, 4.4));
      t.forEach((q, i) => { const k = S.q(q - .45, q); if (k <= 0) return; const rest = -H * squash - i * 38 + (hits > i + 1 ? 0 : 0), fly = S.q(4, 4.6), x = G + (i - 1) * 9 + [-130, 120, 170][i] * fly, y = k < 1 ? lerp(sy + 30, -H * [1, .78, .55][i] - i * 38, k * k) : lerp(rest, -2, S.o(4, 4.5)), a = 1 - S.q(4.7, 5), w = 60; S.box(x - w / 2, y - 38, w, 38, 3, cs[i], a); S.line([[x - w / 2 + 4, y - 34], [x + w / 2 - 4, y - 4]], 3, '#15151c', .5 * a); S.line([[x + w / 2 - 4, y - 34], [x - w / 2 + 4, y - 4]], 3, '#15151c', .5 * a); });
      t.forEach((q, i) => S.smoke(G, -H * .4, 56, S.q(q, q + .5))); const bill = S.q(3.6, 3.95); if (bill > 0 && S.s < 5) { const y = lerp(-240, -H * .34, bill) , x = G - 52 + 12 * Math.sin(bill * 9); S.box(x - 17, y - 24, 34, 44, 1, '#f8f4e4', 1 - S.q(4.8, 5)); S.text('PAID', x, y - 2, 11, '#c0392b', 1 - S.q(4.8, 5), null); } S.word(p.word || 'DELIVERED!', G - 22, -H - 78, 3.22, col, 24); S.say('A', p.say, .3, 1.4);
    } },
    /* A meeting, a very long table, and a decision that had already been made. */
    declined: { dur: 5.1, ko: 3.2, hits: [[.4, 'cast', 'beep'], [1.2, 'cast', 'wind'], [3.2, 'hit', 'smash', 'boom'], [4.4, 'fall']], draw(S, p) {
      const col = p.color || '#b8322a', H = S.HB, room = S.e(.2, .7) * (1 - S.e(3.9, 4.4)), sheet = S.e(.9, 1.6), d = S.q(2.85, 3.2), lift = S.e(3.5, 3.95), y = S.s < 2.85 ? -330 + 20 * Math.sin(S.s * 2) : S.s < 3.5 ? lerp(-330, -H * .2, d * d) : lerp(-H * .2, -420, lift);
      S.fill('#12151e', .88 * room); for (let j = 0; j < 7; j++) S.box(-270 + j * 82, -250, 62, 150, 2, '#26344e', .8 * room, '#0c0c12'); for (let j = 0; j < 24; j++) S.dot(-262 + S.hash(j) * 540, -110 - 126 * S.hash(j + 30), 1.7, '#ffe9a0', .8 * room);
      S.att({ pose: S.pose([[0, 'guard'], [.4, 'hips'], [1, 'point', 'snap'], [1.6, 'crossed'], [2.6, 'crossed'], [2.85, 'armsUp'], [3.2, 'fist', 'snap'], [3.9, 'crossed']]) });
      const sh = S.e(2.5, 3.1) * (1 - S.q(3.5, 3.8)); S.oval(G, 2, 64 * sh, 13 * sh, '#000000', .6 * sh); const flat = S.on(3.2, 4); if (S.s < 4) S.def({ sy: flat ? .18 : 1, sx: flat ? 1.5 : 1, pose: S.pose([[0, 'guard'], [.8, 'shrug'], [1.6, 'bow'], [2.3, 'bow'], [2.6, 'salute'], [3, 'beg', 'snap'], [3.2, 'star']]) }); else S.fall(G, S.o(4.05, 4.4));
      if (room > 0) { S.shape([[-G + 34, -36], [G - 34, -36], [G - 24, -28], [-G + 24, -28]], '#6a4a34', room); for (const q of [-G + 40, G - 46]) S.box(q, -28, 7, 29, 1, '#4a3222', room); S.box(-26 + 30 * (sheet - 1), -41, 52 * sheet, 5, 1, '#f8f4e4', room); S.line([[-16, -39], [14, -39]], 1.5, '#8a8f9a', room * sheet); }
      if (S.s > 1.7 && S.s < 4) { S.box(G - 9, y - 130, 18, 84, 5, '#a8683a'); S.oval(G, y - 138, 19, 19, '#a8683a', 1, '#0c0c12', 3); S.box(G - 54, y - 48, 108, 30, 5, '#3a3f4a'); S.box(G - 50, y - 18, 100, 12, 1, col); }
      const ink = S.q(3.5, 3.6) * (1 - S.q(4.7, 5)); S.c.save(); S.c.translate(G, -H * 1.02); S.c.rotate(S.flip ? .14 : -.14); S.box(-62, -17, 124, 34, 4, '#f8f4e4', .92 * ink, col); S.text('DECLINED', 0, 1, 20, col, ink, null); S.c.restore(); S.smoke(G, 0, 88, S.q(3.2, 3.9)); S.word(p.word || 'STAMP!', G - 46, -H - 46, 3.22, col, 30, .55); S.say('A', p.say, 1.35, 1.35);
    } },
    /* The floor is the first thing to overheat. */
    meltline: { dur: 5.1, ko: 3.1, hits: [[.5, 'cast', 'fire'], [1.5, 'hit', 'quake', 'rocks'], [2.2, 'cast', 'fire'], [3.1, 'hit', 'fire', 'boom'], [4.3, 'fall']], draw(S, p) {
      const col = p.color || '#ff7a2a', H = S.HB, heat = S.e(.3, 1.4) * (1 - S.e(3.8, 4.5)), run = S.q(1.5, 2.5), pool = S.e(2.3, 3), blow = S.q(3.1, 4) , up = 150 * pulse(S.q(3.1, 4.2)), crack = Array.from({ length: 13 }, (_, i) => [lerp(-G + 16, G, i / 12), (i % 2 ? 5 : -4) + 5 * (S.hash(i) - .5)]);
      S.fill('#1c0603', .62 * heat); for (let j = 0; j < 4; j++) { const pts = []; for (let i = 0; i <= 12; i++) pts.push([-G - 46 + j * 30 + 6 * Math.sin(i * .8 + S.s * 7 + j), -10 - i * 15]); S.line(pts, 3, '#ffb27a', .28 * heat); } S.glow(-G, -S.HA * .5, 120 * heat, col, .55 * heat);
      const n = Math.floor(run * 12), line = crack.slice(0, n + 1), a = 1 - S.e(4, 4.6); if (S.s > 1.5 && line.length > 1) { S.line(line, 17, '#2a0c06', a); S.line(line, 10, col, a); S.line(line, 4, '#fff0a0', a); line.forEach(([x, y], i) => S.fire(x, y, 15, 24, .6 * a * (i % 3 === 0 ? 1 : 0), ['#ffe27a', col, '#c0301a'])); } S.oval(G, 3, 56 * pool, 13 * pool, '#2a0c06', a); S.oval(G, 3, 48 * pool, 10 * pool, col, a); S.oval(G, 3, 28 * pool, 5 * pool, '#fff0a0', a);
      S.att({ pose: S.pose([[0, 'guard'], [.5, 'flex'], [1.2, 'flex'], [1.4, 'armsUp'], [1.5, 'kneel', 'snap'], [2.6, 'kneel'], [3.1, 'armsUp', 'snap'], [4, 'crossed']]), tint: S.on(.9, 1.5) && Math.floor(S.s * 12) % 2 ? 'glow' : null }); S.smoke(-G, 0, 60, S.q(1.5, 2.2), '#7a5a4a');
      if (S.s > 3.1 && blow < 1) { const h = 240 * pulse(blow) ** .5; for (const [w, c, al] of [[62, '#c0301a', .8], [42, col, .95], [18, '#fff0a0', 1]]) S.shape([[G - w * .6, 4], [G - w * .42, -h * .6], [G - w * .7, -h], [G, -h * 1.12], [G + w * .7, -h], [G + w * .42, -h * .6], [G + w * .6, 4]], c, al * (1 - blow ** 3), null); for (let j = 0; j < 14; j++) { const A = -2.6 + j * .16; S.dot(G + Math.cos(A) * 190 * blow, -90 + Math.sin(A) * 170 * blow + 270 * blow * blow, 7 * (1 - blow), j % 2 ? col : '#ffe27a'); } }
      if (S.s < 3.1) S.def({ up: S.s > 2.3 ? 9 * Math.abs(Math.sin(S.s * 14)) : 0, pose: S.pose([[0, 'guard'], [1.5, 'dazed'], [2.2, 'bow'], [2.5, 'dance'], [3.05, 'armsUp']]) }); else if (S.s < 3.95) S.def({ up, rot: 7 * S.q(3.1, 4.2), mid: 1, pose: 'star', tint: 'burnt', noShadow: 1 }); else S.fall(G, S.o(3.95, 4.3), { up: Math.max(9 * S.q(3.95, 4.3), up), tint: 'burnt' });
      S.flash(3.1, .16, '#ffe9c0'); S.word(p.word || 'ERUPT!', G - 40, -H - 34, 3.12, col, 34); S.say('A', p.say, .3, 1.15);
    } },
    /* Two streams of fire cross, close round the victim and climb as one turning column. */
    firetornado: { dur: 4.8, ko: 3.1, hits: [[.45, 'cast', 'fire'], [1, 'cast', 'fire'], [2, 'cast', 'fire'], [3.1, 'hit', 'fire', 'boom'], [4, 'fall']], draw(S, p) {
      const col = p.color || '#ff8a24', H = S.HB, k = S.e(1, 1.9) * (1 - S.e(3.1, 3.5)), lift = 44 * S.e(1.4, 2.8) * (1 - S.q(3.15, 3.9) ** 2), T = 250 * k;
      S.fill('#2a0a04', .55 * S.e(.3, 1.2) * (1 - S.e(3.7, 4.4)));
      const back = front => { for (let j = 0; j < 30; j++) { const h = (j / 30 + S.s * .55) % 1, a = S.s * 11 + j * 2.4; if ((Math.sin(a) > 0) !== front) continue; const r = (26 + 62 * h) * k, x = G + Math.cos(a) * r, y = -6 - T * h; S.glow(x, y, 25, j % 2 ? col : '#ff5a1c', .85 * k); S.dot(x, y, 9 * (1 - h * .5), j % 3 ? '#ffe27a' : '#fff3c0', k); } for (let j = 0; j < 7; j++) { const r = (28 + 9 * j) * k, y = -8 - T * j / 7, pts = []; for (let i = 0; i <= 10; i++) { const a = (front ? 0 : Math.PI) + i / 10 * Math.PI; pts.push([G + Math.cos(a) * r, y + Math.sin(a) * r * .24]); } S.line(pts, 7, j % 2 ? col : '#ffc23c', .6 * k); } };
      S.att({ up: 14 * S.e(.3, .8) * (1 - S.e(4, 4.5)), pose: S.pose([[0, 'guard'], [.35, 'armsUp'], [.55, 'shove', 'snap'], [1.7, 'shove'], [2, 'armsUp'], [3, 'armsUp'], [3.1, 'fist', 'snap'], [4, 'hips']]) });
      const q = S.q(.5, 1) * (1 - S.q(1.9, 2.2)); if (q > 0) for (const d of [-1, 1]) for (let j = 0; j < 16; j++) { const h = ((j / 16 + S.s * 1.6) % 1) * Math.min(1, q * 1.2), x = lerp(-G + 26, G, h), y = -H * .45 + d * 32 * Math.sin(h * Math.PI * 1.5); S.dot(x, y, 8 + 4 * h, j % 2 ? col : '#ffe27a', .9 * Math.min(1, q * 2)); }
      back(false); if (S.s < 3.15) S.def({ up: lift, sx: S.s > 1.3 ? .1 + .9 * Math.abs(Math.cos(S.s * 12)) : 1, pose: S.pose([[0, 'guard'], [.8, 'dazed'], [1.3, 'star'], [3, 'star']]), tint: S.s > 2.6 ? 'burnt' : null }); else S.fall(G, S.o(3.2, 4), { up: lift + 9 * S.q(3.2, 4), tint: 'burnt' }); back(true);
      S.boom(G, -H * .6, 88, 3.1, .9, col); S.flash(3.1, .18, '#fff3c0'); S.word(p.word || 'FWOOSH!', G - 8, -H - 16, 3.12, col, 30); S.smoke(G, 0, 44, S.q(3.9, 4.7), '#4a4038'); S.say('A', p.say, 3.7, 1);
    } },
    /* Somebody throws a stick. The beast brings back the thrower. */
    fetchdog: { dur: 5.2, ko: 3.5, hits: [[.55, 'cast', 'wind'], [1.5, 'cast', 'wind'], [2.1, 'hit', 'smash', 'star'], [2.7, 'hit', 'smash', 'star'], [3.5, 'hit', 'smash', 'rocks'], [4.1, 'fall']], draw(S, p) {
      const col = p.color || '#e8792a', H = S.HB, go = S.e(1.3, 2.05), shake = S.on(2.05, 3.3), a = Math.sin((S.s - 2.05) * 12), x = S.s < 2.05 ? lerp(-G, G - 46, go) : S.s < 3.3 ? G - 46 : lerp(G - 46, -G, S.e(4, 4.7)), stick = S.q(.5, 1.1);
      if (S.s < 1.1) { const sx = lerp(G - 18, -G + 26, stick), sy = -H * .6 - 70 * pulse(stick), r = S.s * 16; S.line([[sx - 15 * Math.cos(r), sy - 15 * Math.sin(r)], [sx + 15 * Math.cos(r), sy + 15 * Math.sin(r)]], 8, '#0c0c12'); S.line([[sx - 15 * Math.cos(r), sy - 15 * Math.sin(r)], [sx + 15 * Math.cos(r), sy + 15 * Math.sin(r)]], 5, '#9a6636'); } else if (S.s < 1.5) S.shards(-G + 24, -S.HA * .5, 40, S.q(1.1, 1.5), '#9a6636', 9, 5);
      S.say('B', 'Fetch, boy!', .15, .9); S.text('...', -G, -S.HA - 20, 20, '#ffffff', S.on(1.1, 1.4)); if (S.on(1.35, 2.05)) S.streaks(x - 26, -30, 90, 70, col);
      // He grabs the thrower by the collar and shakes them like an old slipper.
      if (S.s < 2.05) S.def({ pose: S.pose([[0, 'windup'], [.5, 'point', 'snap'], [1.2, 'hips'], [1.6, 'dazed'], [1.9, 'beg']]) }); else if (shake) S.def({ x: G - 8 + 20 * a, up: 32 + 18 * Math.abs(a), rot: 1.1 * a, mid: 1, pose: 'star' }); else if (S.s < 3.5) { const k = S.q(3.3, 3.5); S.def({ x: G, up: 120 * pulse(.5 + k * .5), rot: 3 * k, mid: 1, pose: 'star' }); } else S.fall(G, S.o(3.5, 4));
      S.att({ x, up: S.on(1.35, 2.05) ? 26 * pulse(S.q(1.35, 2.05) * 2 % 1) : 0, rot: shake ? .12 * a : 0, face: S.on(4, 4.7) ? -1 : 1, pose: S.pose([[0, 'guard'], [1.1, 'duck'], [1.35, 'shove', 'snap'], [2.1, 'fist'], [3.3, 'armsUp', 'snap'], [3.8, 'stand'], [4.7, 'duck']]) });
      if (shake) for (let j = 0; j < 3; j++) S.slash(G - 8, -H * .7, 46 + j * 11, -2.4, -.7, ((S.s - 2.05) * 1.9 + j * .3) % 1, '#ffffff', 5); S.burst(G, -14, 110, S.q(3.5, 3.85), col); S.smoke(G, 0, 80, S.q(3.5, 4.2)); S.word(p.word || 'CHOMP!', G - 20, -H - 46, 2.08, col, 28, .7); S.word('THUD!', G, -H - 20, 3.5, '#ffd23f', 28, .6); S.dizzy(G + 40, -30, S.e(4.1, 4.3)); S.say('A', p.say, 4, 1.1);
    } },
    /* Green crystal grows round the victim until there is only a gem, and the gem is cracked with one knuckle. */
    crystalcage: { dur: 4.8, ko: 3.25, hits: [[.5, 'cast', 'rocks'], [1.1, 'cast', 'ice'], [1.6, 'cast', 'ice'], [2.05, 'cast', 'ice'], [3.25, 'hit', 'ice', 'rocks'], [3.9, 'fall']], draw(S, p) {
      const col = p.color || '#9fe0c4', H = S.HB, whole = S.s < 3.25, walk = S.e(2.35, 2.95), spike = (x, y, w, h, l, k) => { if (k <= 0) return; const t = [x + l * h * k, y - h * k]; S.shape([[x - w, y + 3], [x - w * .7 + l * h * k * .8, y - h * k * .78], t, [x + w * .75 + l * h * k * .8, y - h * k * .74], [x + w, y + 3]], col, .93, '#1d5a48', 2.4); S.shape([[x - w * .1, y + 2], t, [x + w * .75 + l * h * k * .8, y - h * k * .74], [x + w, y + 3]], '#ffffff', .32, null); S.line([[x - w * .1, y], t], 1.6, '#ffffff', .8); };
      S.att({ x: lerp(-G, G - 56, walk) - 40 * S.e(3.7, 4.3), pose: S.pose([[0, 'guard'], [.35, 'windup'], [.5, 'kneel', 'snap'], [2.2, 'kneel'], [2.4, 'stand'], [2.95, 'stand'], [3.1, 'windup'], [3.25, 'fist', 'snap'], [3.6, 'fist'], [4, 'crossed']]) });
      if (S.s < 2.4) for (let j = 0; j < 7; j++) { const k = S.o(.5 + j * .08, .8 + j * .08) * (1 - S.e(1.9, 2.35)); spike(lerp(-G + 32, G - 30, j / 6), 0, 9, 22 + 16 * (j % 2) + j * 2, .25, k); }
      if (whole) { for (let j = 0; j < 3; j++) spike(G - 30 + j * 30, -2, 20, H * (1 + .25 * (j === 1)), (j - 1) * -.05, S.o(1.3 + j * .1, 1.7 + j * .1)); S.def({ tint: S.s > 1.9 ? 'ice' : null, pose: S.pose([[0, 'guard'], [1, 'dazed'], [1.3, 'armsUp', 'snap'], [3.25, 'armsUp']]) }); [[-40, .8, -.28, 1.05], [38, .75, .26, 1.15], [-22, .62, -.05, 1.5], [22, .68, .06, 1.6], [0, .5, 0, 1.75]].forEach(([d, h, l, t]) => spike(G + d, 4, 17, H * h, l, S.o(t, t + .3))); S.oval(G, -H * .55, 50, H * .68, '#d8fff0', .3 * S.e(1.9, 2.2), '#ffffff', 2); for (let j = 0; j < 5; j++) { const q = (S.s * .9 + j * .23) % 1; S.star(G - 40 + 80 * S.hash(j), -H * (.2 + S.hash(j * 3)), 8 * pulse(q), '#ffffff', S.s > 1.9 ? 1 : 0); } }
      else S.fall(G, S.o(3.35, 3.9), { tint: S.s < 3.5 ? 'ice' : null });
      S.shards(G, -H * .5, 190, S.q(3.25, 4.3), col, 34, 15); S.shards(G, -H * .5, 130, S.q(3.25, 4), '#ffffff', 14, 8); S.burst(G - 10, -H * .55, 120, S.q(3.25, 3.6), '#ffffff'); S.flash(3.25, .12); S.text('tink', G - 30, -H * .9, 13, '#ffffff', S.on(3.14, 3.27)); S.word(p.word || 'KRSSHH!', G, -H - 34, 3.27, '#4cc79a', 30); S.say('A', p.say, 3.75, 1);
    } },
    /* Ninety laps in the time it takes to finish one sentence; the wind does the rest. */
    lapping: { dur: 4.7, ko: 2.9, hits: [[.5, 'cast', 'wind'], [1, 'cast', 'wind'], [1.5, 'cast', 'wind'], [2, 'cast', 'wind'], [2.9, 'hit', 'jab', 'star'], [3.9, 'fall']], draw(S, p) {
      const col = p.color || '#4fb4f0', H = S.HB, run = S.on(.55, 2.75), t = S.s - .55, a = Math.min(t, 2.2) * (7 + 6 * t), R = 165, at = b => [Math.cos(b) * R - 8, -24 + Math.sin(b) * 26], lap = Math.max(0, Math.min(90, Math.floor(90 * S.q(.55, 2.75) ** 1.6))), dizzy = S.e(1, 1.6);
      S.fill('#0a1830', .35 * S.e(.5, .9) * (1 - S.e(3, 3.5)));
      for (let j = 0; j < 4; j++) S.ring(-8, -24 - j * 9, R - j * 3, 6 - j, j % 2 ? '#15151c' : col, .55 * S.e(.9, 1.5) * (1 - S.e(2.75, 3)), .13);
      const pack = front => { if (run) for (let j = 8; j >= 0; j--) { const b = a - j * .16, [x, y] = at(b); if ((Math.sin(b) > 0) !== front) continue; S.att({ x, up: -y - 24 + 4, face: Math.sin(b) > 0 ? -1 : 1, alpha: j ? .34 - j * .035 : 1, noShadow: j, sx: .92 + .1 * Math.sin(b), sy: .92 + .1 * Math.sin(b), pose: Math.floor(S.s * 20) % 2 ? 'shove' : 'fist' }); } };
      pack(false); if (S.s < .55) S.att({ pose: S.pose([[0, 'guard'], [.35, 'duck']]) });
      if (S.s < 2.9) S.def({ sx: S.s > 1.1 ? .1 + .9 * Math.abs(Math.cos(S.s * 9)) : 1, rot: .16 * Math.sin(S.s * 7) * dizzy, pose: S.pose([[0, 'hips'], [.9, 'hips'], [1.3, 'dazed'], [2, 'star'], [2.8, 'limp']]) }); else S.fall(G, S.o(3.3, 3.9)); pack(true);
      if (S.s >= 2.75) S.att({ x: G - 42 - (G + 20) * S.e(3.3, 3.5), pose: S.pose([[2.75, 'point'], [3.2, 'point'], [3.5, 'crossed']]) });
      S.say('B', 'You will never catch me off g...', .12, 1.15); const live = S.e(.7, .9) * (1 - S.e(3.4, 3.7)); S.box(-42, -H - 92, 84, 30, 6, '#15151c', live, col); S.text('LAP ' + lap, 0, -H - 76, 17, '#ffffff', live, null);
      S.burst(G - 16, -H * .55, 60, S.q(2.9, 3.2), '#ffffff', 10); S.word(p.word || 'poke', G, -H - 20, 2.9, col, 20, .6); S.dizzy(G, -H - 6, S.s > 1.3 && S.s < 3.4 ? 1 : 0); S.land(G + 20, 3.9); S.say('A', p.say, 3.65, .95);
    } },
    /* A tiny scientist goes in at the ear, finds the levers and drives the body into the nearest wall, politely. */
    nervepinch: { dur: 5.4, ko: 3.9, hits: [[.55, 'cast', 'wind'], [1.15, 'cast', 'beep'], [2, 'cast', 'beep'], [2.6, 'hit', 'smash', 'star'], [3.2, 'hit', 'smash', 'star'], [3.9, 'hit', 'beep', 'star'], [4.5, 'fall']], draw(S, p) {
      const col = p.color || '#7fd84a', H = S.HB, hop = S.q(.45, 1.1), inside = S.on(1.1, 4.1), big = S.e(1.3, 1.6) * (1 - S.e(3.95, 4.2)), bx = -34, by = -116, R = 62 * big, pull = S.on(1.9, 2.6) ? 0 : S.on(2.6, 3.2) ? 1 : S.on(3.2, 3.8) ? 2 : 3;
      if (!inside) S.att({ x: S.s < 1.1 ? lerp(-G, G - 12, hop) : lerp(G - 20, -G, S.o(4.1, 4.6)), up: S.s < 1.1 ? H * .86 * hop + 34 * pulse(hop) : H * .5 * (1 - S.q(4.1, 4.5)), sx: 1 - .5 * hop * (S.s < 1.1), sy: 1 - .5 * hop * (S.s < 1.1), pose: S.s < 1.1 ? S.pose([[0, 'guard'], [.4, 'duck'], [.5, 'armsUp']]) : S.pose([[4.1, 'armsUp'], [4.6, 'hips']]) });
      if (S.s < 3.9) S.def({ rot: inside ? .06 * Math.sin(S.s * 14) : 0, up: S.on(2.6, 2.9) ? 24 * pulse(S.q(2.6, 2.9)) : 0, face: S.on(3.2, 3.8) && Math.floor(S.s * 8) % 2 ? -1 : 1, pose: S.pose([[0, 'guard'], [1.2, 'temple'], [1.9, 'star', 'snap'], [2.5, 'star'], [2.6, 'temple', 'snap'], [3, 'armsUp'], [3.2, 'dance', 'snap'], [3.45, 'flex'], [3.7, 'dance'], [3.9, 'limp', 'snap']]) }); else S.fall(G, S.o(3.95, 4.5));
      // What it looks like in there.
      if (R > 2) { S.line([[bx + R * .8, by + 10], [G - 6, -H * .82]], 2, col, big); S.dot(G - 4, -H * .82, 4, col, big); S.oval(bx, by, R * 1.2, R, '#f2a8b8', 1, '#0c0c12', 3.4); for (let j = 0; j < 6; j++) { const pts = []; for (let i = 0; i <= 9; i++) pts.push([bx + R * (-.95 + j * .36) + 7 * Math.sin(i * 1.7 + j), by - R * .76 + i * R * .11]); S.line(pts, 3, '#d87a94', .9); } S.box(bx - R * .68, by + R * .24, R * 1.36, R * .34, 4, '#3a4048');
        ['#ff5a4a', '#ffd23f', '#6ab8ff'].forEach((c, j) => { const on = pull === j, x = bx + R * (-.15 + j * .32), a = on ? .8 : -.3; S.line([[x, by + R * .26], [x + R * .3 * Math.sin(a), by - R * .12 * Math.cos(a)]], 4, '#d8dee8'); S.dot(x + R * .3 * Math.sin(a), by - R * .12 * Math.cos(a), 6, c); if (on) S.glow(x, by, 30, c, .8); });
        S.att({ x: bx - R * .42, up: -by - R * .2, sx: .5 * big * 50 / S.HA * 1.4, sy: .5 * big * 50 / S.HA * 1.4, noShadow: 1, pose: pull < 3 ? 'point' : 'temple' }); if (S.on(3.55, 3.95)) S.text('click', bx, by - R - 10, 14, '#ffffff'); }
      for (const t of [2.6, 3.2]) { S.burst(G, -H * .8, 60, S.q(t, t + .3), '#ffffff'); S.word(t < 3 ? 'BONK' : 'BOOGIE', G + 10, -H - 26, t, t < 3 ? '#ffd23f' : '#ff8fc8', 18, .5); } S.ring(G, -H * .8, 90 * S.o(3.9, 4.3), 5, col, 1 - S.q(3.9, 4.3)); S.word(p.word || 'OFF', G, -H - 26, 3.92, col, 24, .6); S.say('A', p.say, 4.4, .95);
    } },
    /* One set of hands holds the victim still. The other set has all day. */
    fourfists: { dur: 4.8, ko: 3.35, hits: p => [[.5, 'cast', 'wind'], [.95, 'cast', 'grip'], ...[1.35, 1.6, 1.85, 2.1, 2.35].map(t => [t, 'hit', 'smash', 'star']), [3.35, 'hit', 'smash', 'boom'], [4, 'fall']], draw(S, p) {
      const col = p.color || '#ff5a3c', H = S.HB, go = S.e(.45, .9), x = lerp(-G, G - 66, go) - 20 * S.e(3.5, 4), punch = S.on(1.3, 2.5), n = Math.floor((S.s - 1.35) / .25), q = ((S.s - 1.35) / .25) % 1, up = S.s < 2.6 ? 20 * S.e(.95, 1.2) : S.s < 3.35 ? 20 + 50 * S.e(2.6, 2.95) * (1 - S.q(3.15, 3.35) ** 2) - 20 * S.q(3.15, 3.35) : 0, hands = '#c42e24';
      const arm = (pts, r) => { S.line(pts, 21, '#0c0c12'); S.line(pts, 16, hands); S.oval(...pts[pts.length - 1], r, r, hands, 1, '#0c0c12', 2.6); }, z = S.HA / 100;
      S.att({ x, pose: S.pose([[0, 'flex'], [.45, 'shove', 'snap'], [1.1, 'stand'], [2.6, 'stand'], [2.9, 'armsUp'], [3.35, 'bow', 'snap'], [3.8, 'flex'], [4.8, 'flex']]) });
      if (S.s < 3.35) S.def({ up, x: G + (punch ? 7 * pulse(q) : 0), rot: punch ? .1 * (n % 2 ? 1 : -1) * pulse(q) : 0, pose: S.pose([[0, 'guard'], [.95, 'limp', 'snap'], [1.3, 'dazed'], [2.6, 'star'], [3.3, 'star']]) }); else S.fall(G, S.o(3.35, 4), { sy: 1 - .5 * (1 - S.q(3.35, 3.8)) });
      if (S.on(.95, 3.35)) for (const d of [-1, 1]) arm([[x + 22 * z, -S.HA * .42], [(x + G) / 2, -up - H * .5 + d * 24], [G + d * 17, -up - H * .32]], 11);
      if (punch) for (const d of [0, 1]) { const k = n % 2 === d ? pulse(q) : 0; arm([[x + 20 * z, -S.HA * .5], [x + 34 * z, -S.HA * (.72 - d * .3)], [lerp(x + 46 * z, G - 12, k), -up - H * (.78 - d * .14)]], 14); } if (punch) { S.burst(G - 10, -up - H * .7, 52, q, n % 2 ? '#ffd23f' : '#ffffff', 9); S.text('x' + (n + 1), G + 46, -H - 30 - up, 20, '#ffd23f'); }
      S.burst(G, -10, 150, S.q(3.35, 3.75), col, 16); S.smoke(G, 0, 120, S.q(3.35, 4.2)); S.shards(G, 0, 120, S.q(3.35, 4.1), '#8a8078', 16); for (let j = 0; j < 7; j++) { const a = -2.9 + j * .45; S.line([[G, 2], [G + Math.cos(a) * -60 * S.o(3.35, 3.5), 2 + 8 * Math.sin(j * 2)]], 3, '#15151c', S.e(3.35, 3.4) * (1 - S.e(4.4, 4.8))); } S.word(p.word || 'KA-WHAM!', G, -H - 30, 3.36, col, 32); S.say('A', p.say, 3.9, .9);
    } },
    /* A bombing run: three balls of slime from above, and the last one sets hard. */
    slimedrop: { dur: 4.8, ko: 3, hits: [[.4, 'cast', 'wind'], [1.3, 'hit', 'water', 'splash'], [1.8, 'hit', 'water', 'splash'], [3, 'hit', 'water', 'splash'], [3.9, 'fall']], draw(S, p) {
      const col = p.color || '#b8d83a', dark = '#5c7016', H = S.HB, buzz = 5 * Math.sin(S.s * 9), fly = S.e(.2, .8) * (1 - S.e(3.5, 4.2)), x = S.s < 3.5 ? lerp(-G, G - 34, S.e(.3, 1.2)) + 30 * Math.sin(S.s * 2.4) * S.e(1, 1.4) * (1 - S.e(2.4, 2.8)) : lerp(G - 34, -G, S.e(3.5, 4.2)), up = (H + 62 + buzz) * fly, hit = [1.3, 1.8, 3], pile = S.o(1.3, 1.5) * .28 + S.o(1.8, 2) * .27 + S.o(3, 3.15) * .6;
      if (S.s < 3.3) S.def({ rot: S.on(1.3, 1.5) ? .2 : S.on(1.8, 2) ? -.2 : 0, pose: S.pose([[0, 'guard'], [1, 'salute'], [1.3, 'duck', 'snap'], [1.7, 'shrug'], [1.8, 'duck', 'snap'], [2.3, 'beg'], [3, 'star', 'snap']]) }); else S.fall(G, S.o(3.35, 3.9));
      const lie = S.q(3.35, 3.9), M = G + H * .42 * lie, blob = (k, a) => { if (k <= 0) return; const w = 26 + 38 * k + 34 * lie, h = H * 1.12 * Math.min(1, k), pts = [[M - w, 4]]; for (let j = 0; j <= 10; j++) { const t = j / 10, an = Math.PI - t * Math.PI; pts.push([M + Math.cos(an) * w * (1 - .1 * Math.sin(j * 2.2)), 2 - Math.sin(an) * h * (1 + .07 * Math.sin(j * 1.9 + S.s * 3))]); } pts.push([M + w, 4]); S.shape(pts, col, a, dark, 3.4); for (let j = 0; j < 6; j++) { const r = 4 + 5 * S.hash(j), q = (S.s * .6 + j * .17) % 1; S.oval(M + (S.hash(j * 3) - .5) * w * 1.1, -h * (.15 + .65 * S.hash(j * 7)), r * q, r * q, '#e4f58a', a, dark, 1.4); } };
      blob(pile * (1 - .42 * lie), .9); if (S.s > 3.05) for (const d of [-9, 9]) { const y = -H * .78 * (1 - .5 * lie); S.oval(M + d, y, 6, 7, '#ffffff', 1, '#0c0c12', 2); S.dot(M + d, y, 2.6, '#0c0c12'); }
      hit.forEach((t, j) => { const k = S.q(t - .42, t), r = j > 1 ? 32 : 15; if (k > 0 && k < 1) { const y = lerp(-up + 4, -H * .8, k * k); S.oval(G, y, r, r * 1.25, col, 1, dark, 3); S.oval(G - r * .3, y - r * .3, r * .25, r * .3, '#f4ffc0'); } const b = S.q(t, t + .6); if (b > 0 && b < 1) for (let i = 0; i < 12; i++) { const a = -Math.PI * i / 11, d = (40 + 50 * S.hash(i + j * 9)) * S.o(t, t + .6) * (j > 1 ? 1.5 : 1); S.dot(G + Math.cos(a) * d, -H * .6 + Math.sin(a) * d + 120 * b * b, 8 * (1 - b), i % 2 ? col : dark); } S.word(['splat', 'SPLAT', p.word || 'GLOOOP!'][j], G + 20 * (j % 2 ? 1 : -1), -H - 20, t, '#8aa81e', 17 + j * 7, .55); });
      S.att({ x, up, pose: S.pose([[0, 'guard'], [.25, 'duck'], [.5, 'star'], [3.4, 'star'], [4.2, 'hips']]) }); for (let j = 0; j < 5; j++) { const q = (S.s * .6 + j * .2) % 1; S.line([0, 1, 2, 3, 4].map(i => [G - 50 + j * 25 + 6 * Math.sin(i * 1.6 + S.s * 4), -H * .6 - 60 * q - i * 8]), 3, '#8aa81e', pulse(q) * S.e(3.2, 3.6)); } S.say('A', p.say, 3.8, .95);
    } },
    /* Deep water, no light, and then one small friendly one. Everybody follows it once. */
    angler: { dur: 5.4, ko: 3.35, hits: [[.4, 'cast', 'water'], [1.3, 'cast', 'mind'], [3.35, 'hit', 'smash', 'splash'], [4.4, 'fall']], draw(S, p) {
      const col = p.color || '#3f8ab8', H = S.HB, sea = S.e(.2, .9) * (1 - S.e(4, 4.7)), dark = S.e(1, 1.5) * (1 - S.e(3.25, 3.4)), come = S.e(1.9, 3.05), lx = -28 + 5 * Math.sin(S.s * 2), ly = -H * .8 + 4 * Math.sin(S.s * 3), vx = lerp(G, 14, come), snap = S.o(3.3, 3.4), gone = S.on(3.35, 4);
      S.fill(col, .5 * sea); S.fill('#04101e', .45 * sea); for (let j = 0; j < 8; j++) { const q = (S.s * .25 + S.hash(j)) % 1; S.oval(-240 + j * 68, -260 * q, 3 + 4 * S.hash(j * 3), 3 + 4 * S.hash(j * 3), null, .6 * sea, '#cfeaff', 1.6); }
      if (!S.on(1.35, 3.95)) S.att({ up: 12 * sea, pose: S.pose([[0, 'guard'], [.5, 'armsUp'], [1.2, 'stand'], [3.95, 'stand'], [4.5, 'hips']]) });
      if (S.s < 3.35) S.def({ x: vx, up: (10 + 5 * Math.sin(S.s * 3)) * sea, rot: -.16 * come, pose: S.pose([[0, 'guard'], [1, 'dazed'], [1.8, 'stand'], [2.2, 'shove'], [3.3, 'point']]) });
      S.fill('#02060e', .8 * dark); if (dark > 0) { S.glow(lx, ly, 110, '#f4ffb0', .75 * dark); S.glow(vx, -H * .6, 60, '#f4ffb0', .2 * dark * come); S.dot(lx, ly, 9, '#fbffd8', dark); S.def({ x: vx, up: 10 + 5 * Math.sin(S.s * 3), rot: -.16 * come, alpha: .55 * dark, noShadow: 1, pose: S.pose([[1.8, 'stand'], [2.2, 'shove'], [3.3, 'point']]) }); S.text('ooh...', vx + 18, -H - 30, 13, '#e8ffb0', S.on(1.75, 2.7) ? dark : 0); }
      // The rest of him was behind it all along.
      const see = S.e(2.75, 3.15) * (1 - S.e(3.75, 4.05)); if (see > 0) { const X = -48, Y = -H * .58, op = 1 - snap, grey = '#8fa8ac'; for (const d of [-1, 1]) { const o = d * 46 * op; S.shape([[X - 110, Y + d * 8], [X - 92, Y + d * 66 + o * .6], [X - 20, Y + d * 74 + o], [X + 62, Y + d * 34 + o], [X + 74, Y + d * 6 + o], [X - 40, Y + d * 4 + o * .2]], grey, see, '#0c0c12', 3.4); for (let j = 0; j < 7; j++) { const tx = X - 30 + j * 16, b = Y + d * 5 + o * (.25 + j * .12), l = 20 + 9 * (j % 2); S.shape([[tx - 6, b], [tx + 6, b], [tx + 1, b - d * l]], '#fffdf0', see, '#0c0c12', 1.8); } } S.oval(X - 18, Y - 48 - 46 * op, 13, 13, '#eaff8a', see, '#0c0c12', 3); S.dot(X - 14, Y - 48 - 46 * op, 5, '#0c0c12', see); S.line([[X - 30, Y - 74 - 46 * op], [X - 14, Y - 122 - 30 * op], [X + 34, Y - 122 - 20 * op], [lx, ly]], 4, grey, see); S.glow(lx, ly, 30, '#f4ffb0', see); S.dot(lx, ly, 8, '#fbffd8', see); }
      S.flash(3.35, .14); S.word(p.word || 'SNAP!', 30, -H - 52, 3.36, col, 36, .7); if (gone && S.s > 3.6) S.text('ptoo', -6, -H - 24, 15, '#ffffff', S.on(3.75, 4.1)); if (S.s >= 3.85) { const k = S.q(3.85, 4.35); S.def({ x: lerp(-10, G + 10, k), up: 60 * pulse(k) + 9 * k, rot: 1.45 + 5 * (1 - k), pose: 'fallen', tint: '+empty' }); for (let j = 0; j < 6; j++) S.dot(G - 20 + j * 10, -6 - 20 * ((S.s * 1.4 + j * .3) % 1), 3, '#9fd8f0', S.e(4.3, 4.5)); } S.say('B', p.say, 1.85, 1.15, 12);
    } },
    /* He pours himself over an old wreck, and it stands up as something with a great many guns. */
    upgradecar: { dur: 5.2, ko: 3.5, hits: [[.5, 'cast', 'beep'], [1.1, 'cast', 'beep'], [1.8, 'cast', 'beep'], [2.5, 'cast', 'beam'], [3.5, 'hit', 'beam', 'boom'], [4.2, 'fall']], draw(S, p) {
      const col = p.color || '#5fe04a', H = S.HB, here = S.o(0, .35), melt = S.e(.6, 1.1), up = S.e(1.3, 2), back = S.e(4, 4.5), X = -G - 4, drop = -260 * (1 - here ** 2), m = up * (1 - back), sleek = S.s > 1.1 && S.s < 4.25, body = sleek ? '#15151c' : '#9a8a6a', fire = S.on(2.75, 3.75);
      if (melt < 1 || S.s > 4.2) S.att({ up: S.s < 1.1 ? 46 * melt : 0, sy: S.s < 1.1 ? 1 - .8 * melt : S.e(4.2, 4.45), sx: S.s < 1.1 ? 1 + .9 * melt : 1, alpha: S.s < 1.1 ? 1 : S.e(4.2, 4.35), pose: S.pose([[0, 'guard'], [.5, 'armsUp'], [4.2, 'hips']]) });
      const a = (1 - S.e(4.2, 4.4)), y = drop - 34 * m, L = pts => pts.map(q => [X + q[0], y + q[1]]), circuit = (pts, w = 3) => { if (sleek) { S.line(L(pts), w + 4, col, .3 * a); S.line(L(pts), w, col, a); } };
      // Legs, hull, cabin and guns; the wreck is the same hull in rust with flat tyres.
      for (const d of [-44, 40]) { if (m > .05) { S.line([[X + d, y - 14], [X + d * 1.3, -18 * m - 4]], 15, '#0c0c12', a); S.line([[X + d, y - 14], [X + d * 1.3, -18 * m - 4]], 10, body, a); S.box(X + d * 1.3 - 15, -10, 30, 11, 3, body, a); circuit([[d, -14], [d * 1.3, 20 * m - 14]]); } S.oval(X + d, y - 11, 14, sleek ? 14 : 10, '#22222a', a, '#0c0c12', 3); S.oval(X + d, y - 11, 6, 6, sleek ? col : '#8a8078', a); }
      S.shape(L([[-72, -14], [-74, -38], [-40, -46], [-24, -72], [22, -72], [40, -46], [74, -38], [74, -14]]), body, a, '#0c0c12', 3); S.shape(L([[-32, -48], [-20, -66], [18, -66], [32, -48]]), sleek ? col : '#bfd8e0', (sleek ? .9 : .8) * a); circuit([[-68, -28], [-38, -28], [-28, -38], [26, -38], [36, -28], [70, -28]]); if (sleek) { S.ring(X, y - 27, 10, 3, col, a); S.dot(X, y - 27, 5, col, a); } else if (S.s < 1.2) { S.dot(X - 50, y - 24, 7, '#7a4a2a'); S.dot(X + 20, y - 20, 5, '#7a4a2a'); S.text('SCRAP', X, y - 26, 12, '#4a3a2a', a, null); S.smoke(X + 60, -40, 20, (S.s * 1.3) % 1, '#8a8a8a', 5); }
      if (m > .1) for (const [gx, gy, r] of [[-10, -84, 1], [6, -102, .8], [62, -32, .7]]) { const k = S.o(1.7, 2.2) * (1 - back); S.box(X + gx - 16, y + gy - 9 * r, (40 + 34 * r) * k, 18 * r, 5, '#22222a', a, '#0c0c12'); S.box(X + gx + (24 + 34 * r) * k - 8, y + gy - 12 * r, 10, 24 * r, 3, col, a * k); const ch = S.e(2.3, 2.75); S.glow(X + gx + 34, y + gy, 26 * ch, col, ch); }
      if (melt > 0 && S.s < 1.5) for (let j = 0; j < 7; j++) S.oval(X - 54 + j * 18, drop - 76 + 26 * Math.min(1, S.q(.9 + j * .03, 1.35)), 14, 20 * melt * (1 - S.q(1.2, 1.5)), '#15151c', 1, col, 1.5);
      if (S.s < 3.55) S.def({ x: G + 6 * S.e(2, 2.4), pose: S.pose([[0, 'laugh'], [1, 'laugh'], [1.4, 'dazed'], [2, 'armsUp'], [3.5, 'armsUp']]), tint: S.on(2.85, 3.55) ? 'glow' : null }); else S.fall(G, S.o(3.6, 4.2), { tint: 'burnt' });
      if (fire) for (const [gx, gy, w] of [[40, -84, 17], [50, -102, 13], [86, -32, 12]]) S.beam(X + gx, y + gy, G, -H * .55, w * pulse(S.q(2.75, 3.75)) ** .4, col); S.boom(G, -H * .5, 84, 3.5, .9, col); S.flash(3.5, .18, '#dfffd0'); S.word(p.word || 'BZZAPP!', G, -H - 40, 3.52, col, 30); S.say('A', p.say, 4.25, .9);
    } },
    /* The victim looks left, looks right, and never thinks of looking at their own shadow. */
    ghostride: { dur: 5.2, ko: 3.6, hits: [[.6, 'cast', 'shadow'], [1.5, 'cast', 'wind'], [2.15, 'cast', 'wind'], [2.95, 'cast', 'shadow'], [3.6, 'hit', 'shadow', 'star'], [4.3, 'fall']], draw(S, p) {
      const col = p.color || '#a65cff', H = S.HB, dark = S.e(.2, 1) * (1 - S.e(4.3, 4.9)), fade = S.e(.5, 1), grow = S.e(2.2, 3.1) * (1 - S.e(4.1, 4.5)), open = S.e(3.05, 3.4), Y = -6 - 118 * grow, R = 54 * grow;
      S.fill('#07040f', .72 * dark); S.att({ alpha: S.s < 4.3 ? 1 - fade : S.e(4.4, 4.8), up: 9 + 4 * Math.sin(S.s * 3), pose: S.pose([[0, 'guard'], [.5, 'crossed'], [4.4, 'hips']]) });
      // The eye slides along the floor and into the shadow.
      const k = S.e(1, 2); if (S.on(.85, 2.2)) { const x = lerp(-G, G, k); S.oval(x, 3, 30, 7, '#000000', .8); S.glow(x, 2, 30, col, .8); S.oval(x, 2, 9, 4, '#ffffff'); S.dot(x, 2, 2.6, col); }
      const sh = S.e(1.8, 2.4) * (1 - S.e(4.1, 4.5)); S.oval(G, 3, 30 + 34 * sh, 8 + 5 * sh, '#000000', .85 * sh); if (sh > 0 && grow < .1) { const b = S.hash(Math.floor(S.s * 3)) > .25 ? 1 : .1; S.glow(G + 20, 3, 26, col, sh); S.oval(G + 20, 3, 8, 4 * b, '#ffffff', sh); S.dot(G + 20, 3, 2.6, col, sh); }
      if (grow > 0) { const X = G + 30, pts = [[G - 20, 5]], n = 12; for (let j = 0; j <= n; j++) { const a = Math.PI * 1.12 - j / n * Math.PI * 1.24; pts.push([X + Math.cos(a) * R * (1.05 + .05 * Math.sin(S.s * 9 + j * 2)), Y - Math.sin(a) * R * 1.12]); } pts.push([G + 66, 5]); S.shape(pts, '#120a20', .95 * Math.min(1, grow * 2), col, 2.4);
        for (const d of [-1, 1]) for (let j = 0; j < 4; j++) { const w = Math.sin(S.s * 7 + j + d); S.line([[X + d * R * .7, Y + R * (.5 + j * .18)], [X + d * (R + 34) + 12 * w, Y + R * (.1 + j * .4)], [lerp(X + d * (R + 40), G + d * 20, open), lerp(Y + R * (.3 + j * .5), -H * (.3 + j * .12), open)]], 5 - j * .6, j % 2 ? col : '#2a1640', grow); }
        S.glow(X, Y - 6, R * 1.1, col, .6 * grow); S.oval(X, Y - 6, R * .46, R * .46 * (.35 + .65 * open), '#f4ecff', grow, '#0c0c12', 3); S.dot(X + 3 * Math.sin(S.s * 30) * open, Y - 6, R * .2, col, grow); S.dot(X, Y - 6, R * .09, '#0c0c12', grow); S.line([[X - R * .9, Y - 6], [X - R * .46, Y - 6]], 4, '#3a2a54', grow); S.line([[X, Y - R * 1.05], [X, Y - R * .5]], 4, '#3a2a54', grow); }
      if (S.s < 3.65) S.def({ face: S.on(1.1, 1.5) || S.on(3.3, 3.7) ? -1 : 1, up: S.on(3.4, 3.65) ? 34 * pulse(S.q(3.4, 3.65) * .5) : 0, x: G + (S.s > 2.3 && S.s < 3.3 ? 1.6 * Math.sin(S.s * 50) : 0), tint: S.s > 3.4 ? 'white' : null, pose: S.pose([[0, 'guard'], [1, 'dazed'], [1.9, 'shrug'], [2.4, 'stand'], [3.3, 'stand'], [3.42, 'star', 'snap']]) }); else S.fall(G, S.o(3.65, 4.3), { tint: S.s < 4.4 ? 'white' : null });
      S.say('B', 'Hello? Anybody?', 1.05, .85); S.text('?', G - 32, -H - 18, 24, '#ffffff', S.on(1.95, 2.5)); S.flash(3.6, .14, col, .7); S.burst(G, -H * .6, 120, S.q(3.6, 4), col); S.word(p.word || 'EEEEK!', G - 50, -H - 34, 3.5, col, 28, .8); S.say('A', p.say, 2.95, .65, -20);
    } },
    /* The most powerful being there is stands quite still, because it is in a meeting. Then the vote goes through. */
    motioncarried: { dur: 6.2, ko: 4.35, hits: [[.4, 'cast', 'magic'], [1.5, 'cast', 'mind'], [2.3, 'cast', 'mind'], [3.1, 'cast', 'beep'], [3.6, 'cast', 'magic'], [4.35, 'hit', 'magic', 'boom'], [5.3, 'fall']], draw(S, p) {
      const col = p.color || '#5fe04a', H = S.HB, sky = S.e(.2, .9) * (1 - S.e(5.2, 5.8)), court = S.e(.7, 1.1) * (1 - S.e(3.35, 3.7)), rip = S.q(3.6, 4.35), un = S.q(4.0, 4.35), ret = S.e(4.75, 5.05);
      S.fill('#03040c', .96 * sky); for (let j = 0; j < 46; j++) { const t = .5 + .5 * Math.sin(S.s * 3 + j * 2); S.dot(-330 + 660 * S.hash(j), 20 - 330 * S.hash(j * 3 + 1), .8 + 1.9 * S.hash(j * 5), j % 6 ? '#ffffff' : col, sky * (.4 + .6 * t)); }
      for (let j = 0; j < 40; j++) { const a = j * .42 + S.s * .25, r = 4 + j * 3.6; S.dot(20 + Math.cos(a) * r * 1.5, -190 + Math.sin(a) * r * .5, 2.4, j % 3 ? '#8a9cff' : '#ffffff', .45 * sky); }
      S.att({ up: 7 * sky, pose: S.pose([[0, 'stand'], [.5, 'stand'], [3.5, 'stand'], [3.6, 'armsUp', 'snap'], [4.25, 'armsUp'], [4.35, 'fist', 'snap'], [5.3, 'crossed']]) }); S.glow(-G, -S.HA * .5, 74, col, .3 * sky * S.e(3.4, 3.6));
      // Two faces argue it out over his head: the angry one and the kind one, and a very small Ben between them.
      if (court > 0) { const Y = -S.HA - 46, face = (x, mad) => { const yes = S.s > (mad ? 2.9 : 2.3), talk = S.on(mad ? 1.2 : 1.8, mad ? 1.8 : 2.4) ? 3 * Math.abs(Math.sin(S.s * 18)) : 0, k = mad ? '#ff6a5a' : '#6ac8ff'; S.glow(x, Y, 50, k, .5 * court); S.shape([[x - 24, Y - 24], [x, Y - 34], [x + 24, Y - 24], [x + 22, Y + 12], [x, Y + 32], [x - 22, Y + 12]], '#171a2c', court, k, 2.6); for (const d of [-1, 1]) { S.oval(x + d * 10, Y - 4, 5.5, mad ? 3.4 : 5, col, court); S.line([[x + d * 17, Y - (mad ? 17 : 12)], [x + d * 4, Y - (mad ? 9 : 15)]], 3, k, court); } S.oval(x, Y + 14, 8, 2 + talk, k, court); S.text(yes ? 'AYE' : mad ? 'NAY' : '...', x, Y - 47, 14, yes ? '#8dffb0' : '#ff8a7a', court); };
        face(-G - 52, 1); face(-G + 56, 0); S.att({ as: 'toons:Ben Tennyson', x: -G + 2, up: S.HA + 20, sx: .42, sy: .42, noShadow: 1, alpha: court, pose: S.pose([[.7, 'shrug'], [1.5, 'beg'], [2.9, 'beg'], [3, 'armsUp', 'snap']]) }); S.text('MOTION: STOP THEM', -G + 2, Y - 62, 11, '#ffffff', court * S.e(1, 1.2)); }
      // Carried: the victim is folded out of the universe, star by star, and then put back where they were.
      if (S.s < 4.35) S.def({ up: 16 * rip, tint: rip > .55 ? 'glow' : S.s > 3.55 ? 'grey' : null, dust: un || undefined, pose: S.pose([[0, 'guard'], [.9, 'dazed'], [1.5, 'hips'], [3.1, 'hips'], [3.5, 'dazed'], [3.7, 'star', 'snap']]) }); else if (S.s > 4.75) S.fall(G, S.o(4.9, 5.3), { alpha: ret });
      for (let j = 0; j < 3; j++) { const q = S.q(3.6 + j * .22, 4.35 + j * .05); S.ring(G, -H * .5, 120 * (1 - q), 3 + 4 * q, j % 2 ? '#ffffff' : col, q > 0 && q < 1 ? 1 : 0); } if (rip > 0) for (let j = 0; j < 26; j++) { const t = S.q(3.7 + j * .02, 4.2 + j * .03), a = j * 2.4 + S.s * 4, r = 70 * pulse(t); S.star(G + Math.cos(a) * r, -H * .5 + Math.sin(a) * r, 5 * (1 - t * .5), j % 3 ? '#ffffff' : col, t > 0 && t < 1 ? 1 : 0); }
      if (S.s >= 4.35) { const q = S.o(4.35, 5); S.ring(G, -H * .5, 260 * q, 13 * (1 - q), '#ffffff', 1 - q); S.burst(G, -H * .5, 150, S.q(4.35, 4.8), col, 18); S.glow(G, -H * .5, 60 * (1 - ret), '#ffffff', .9 * (1 - ret)); } S.flash(4.35, .3); S.word(p.word || 'RULED OUT!', G - 10, -H - 42, 4.4, col, 27, .8); S.say('A', p.say, 5.1, 1);
    } },
  };
  function heart(S, x, y, r, col, a = 1) { if (a <= 0 || r <= 0) return; const c = S.c; c.globalAlpha = Math.min(1, a); c.beginPath(); c.moveTo(x, y + r); c.bezierCurveTo(x - r * 1.7, y - r * .2, x - r * .9, y - r * 1.4, x, y - r * .45); c.bezierCurveTo(x + r * .9, y - r * 1.4, x + r * 1.7, y - r * .2, x, y + r); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = '#0c0c12'; c.lineWidth = 2.2; c.stroke(); c.globalAlpha = 1; }

  const of = (v, p) => typeof v === 'function' ? v(p) : v;
  const LEAD = .6, FREEZE = .16; // the pause before it starts: they square up, everything holds, the name comes up
  // ------------------------------------------------------------ what any finisher can have on top of its act
  /* Options every line of the table may use, so that two who share an act still do not look or sound alike:
   *   say="..."     their own words; $foe becomes the opponent's name. Said by the act where it has a place for it, otherwise over the knockout
   *   after="..."   said once the other one is down
   *   shared        several people may say this (Death Eaters, Rangers)
   *   pace=1.2      faster (or slower) than usual
   *   drift=leaves  what fills the air and bursts out on the knockout (DRIFT below)
   *   aura=#rrggbb  a light round the one who does it
   *   sky=#rrggbb   the colour the whole scene is bathed in
   *   end=bow       how they stand there afterwards (any pose) */
  const COMMON = ['say', 'silent', 'after', 'shared', 'pace', 'drift', 'aura', 'sky', 'end'];
  const readFor = str => clamp(.55 + str.length * .034, 1, 2.1); // seconds it takes to read
  const speaks = new Map(), hasOwnPlace = name => { if (!speaks.has(name)) speaks.set(name, /\bp\.say\b/.test(String(ACTS[name].draw))); return speaks.get(name); };
  const curve = (S, x, y, pts, col, a, w = 1.4) => S.shape(pts.map(q => [x + q[0], y + q[1]]), col, a, '#0c0c12', w);
  const spin = (r, pts) => pts.map(([x, y]) => [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]);
  const round = (n, f) => Array.from({ length: n }, (_, i) => f(i / n * TAU, i));
  // draw(S, x, y, r = size, t = turn, col, a = alpha); way: how it moves (1 falls, -1 rises, 0 hangs about); col: its own colours when the act gives none
  const DRIFT = {
    leaves: { way: 1, col: ['#7fc45a', '#d8a83a', '#c9563a'], draw: (S, x, y, r, t, col, a) => curve(S, x, y, spin(t, [[-r, 0], [-r * .3, -r * .55], [r, 0], [-r * .3, r * .55]]), col, a) },
    petals: { way: 1, col: ['#ffb8d8', '#ffffff', '#ff8fc8'], draw: (S, x, y, r, t, col, a) => S.oval(x, y, r * .8, r * .42, col, a, '#0c0c12', 1.2, t) },
    feathers: { way: 1, col: ['#ffffff', '#d8dee8'], draw: (S, x, y, r, t, col, a) => { curve(S, x, y, spin(t, [[-r * 1.3, 0], [-r * .4, -r * .4], [r, -r * .1], [-r * .4, r * .35]]), col, a); S.line(spin(t, [[-r * 1.5, 0], [r * .7, 0]]).map(q => [x + q[0], y + q[1]]), 1.1, '#0c0c12', a * .7); } },
    embers: { way: -1, col: ['#ffe27a', '#ff9a3c', '#ff5a2a'], draw: (S, x, y, r, t, col, a) => { S.glow(x, y, r * 1.5, col, a * .8); S.dot(x, y, r * .32, '#fff6d8', a); } },
    snow: { way: 1, col: ['#ffffff', '#bfe9ff'], draw: (S, x, y, r, t, col, a) => { for (let i = 0; i < 3; i++) { const q = t + i * Math.PI / 3; S.line([[x - Math.cos(q) * r * .7, y - Math.sin(q) * r * .7], [x + Math.cos(q) * r * .7, y + Math.sin(q) * r * .7]], 1.7, col, a); } } },
    stars: { way: 0, col: ['#ffe45c', '#ffffff'], draw: (S, x, y, r, t, col, a) => S.star(x, y, r * .8, col, a) },
    hearts: { way: -1, col: ['#ff5a8a', '#ff8fc8'], draw: (S, x, y, r, t, col, a) => heart(S, x, y, r * .7, col, a) },
    bones: { way: 1, col: ['#f0ead8'], draw: (S, x, y, r, t, col, a) => { const e = spin(t, [[-r, 0], [r, 0]]); S.line(e.map(q => [x + q[0], y + q[1]]), 4, col, a); for (const q of e) for (const d of [-1, 1]) S.dot(x + q[0] + d * Math.sin(t) * 3, y + q[1] - d * Math.cos(t) * 3, 2.9, col, a); } },
    coins: { way: 1, col: ['#ffd23f'], draw: (S, x, y, r, t, col, a) => S.oval(x, y, Math.max(1, r * .7 * Math.abs(Math.cos(t * 2))), r * .7, col, a, '#8a5a10', 1.8) },
    notes: { way: -1, col: ['#ffffff', '#8fd0ff', '#ffd23f'], draw: (S, x, y, r, t, col, a) => { S.oval(x, y, r * .42, r * .32, col, a, '#0c0c12', 1.2, -.3); S.line([[x + r * .38, y], [x + r * .38, y - r * 1.2], [x + r * .85, y - r * .8]], 2, col, a); } },
    bats: { way: -1, col: ['#2a2434', '#4a3a5a'], draw: (S, x, y, r, t, col, a) => { const f = Math.sin(t * 9) * r * .5; curve(S, x, y, [[-r * 1.3, -f], [-r * .5, -r * .2], [-r * .2, -r * .45], [0, -r * .2], [r * .2, -r * .45], [r * .5, -r * .2], [r * 1.3, -f], [r * .5, r * .3], [0, r * .5], [-r * .5, r * .3]], col, a, 1); } },
    cards: { way: 1, col: ['#ffffff'], draw: (S, x, y, r, t, col, a) => { curve(S, x, y, spin(t, [[-r * .5, -r * .75], [r * .5, -r * .75], [r * .5, r * .75], [-r * .5, r * .75]]), col, a); S.dot(x, y, r * .2, '#e03a34', a); } },
    runes: { way: -1, col: ['#ffb347', '#8fd0ff'], draw: (S, x, y, r, t, col, a) => { S.ring(x, y, r * .8, 1.6, col, a); const q = [[0, -r * .5], [r * .4, r * .1], [-r * .3, r * .1], [0, r * .5]]; S.line(q.map(v => [x + v[0], y + v[1]]), 1.7, col, a); } },
    bubbles: { way: -1, col: ['#bfe9ff'], draw: (S, x, y, r, t, col, a) => { S.ring(x, y, r * .7, 1.8, col, a); S.dot(x - r * .25, y - r * .25, r * .15, '#ffffff', a); } },
    skulls: { way: -1, col: ['#e8e4d8'], draw: (S, x, y, r, t, col, a) => { S.oval(x, y, r * .7, r * .65, col, a, '#0c0c12', 1.5); S.box(x - r * .35, y + r * .3, r * .7, r * .45, 2, col, a); for (const d of [-1, 1]) S.dot(x + d * r * .28, y, r * .18, '#0c0c12', a); } },
    gears: { way: 1, col: ['#b8c0c8', '#8d95a2'], draw: (S, x, y, r, t, col, a) => { curve(S, x, y, round(16, (an, i) => { const q = i % 2 ? r * .6 : r * .9; return [Math.cos(an + t) * q, Math.sin(an + t) * q]; }), col, a); S.dot(x, y, r * .25, '#0c0c12', a); } },
    sparks: { way: 0, col: ['#8fd0ff', '#ffe45c'], draw: (S, x, y, r, t, col, a) => S.line([[-r, -r * .5], [-r * .1, r * .05], [r * .05, -r * .35], [r, r * .5]].map(v => [x + v[0], y + v[1]]), 2.2, col, a * (Math.sin(t * 13) > -.3 ? 1 : .15)) },
    crystals: { way: 0, col: ['#9fe6ff', '#c98bff'], draw: (S, x, y, r, t, col, a) => curve(S, x, y, spin(t * .3, [[0, -r], [r * .45, -r * .1], [0, r], [-r * .45, -r * .1]]), col, a) },
    webs: { way: 0, col: ['#ffffff'], draw: (S, x, y, r, t, col, a) => { for (let i = 0; i < 4; i++) { const q = t * .2 + i * Math.PI / 4; S.line([[x - Math.cos(q) * r, y - Math.sin(q) * r], [x + Math.cos(q) * r, y + Math.sin(q) * r]], 1, col, a); } S.ring(x, y, r * .5, 1, col, a); S.ring(x, y, r * .85, 1, col, a); } },
    eyes: { way: 0, col: ['#ffffff', '#ffe45c'], draw: (S, x, y, r, t, col, a) => { const open = Math.abs(Math.sin(t * .8)) < .12 ? .08 : .5; S.oval(x, y, r, r * open, col, a, '#0c0c12', 1.6); S.dot(x, y, r * open * .6, '#0c0c12', a); } },
    drops: { way: 1, col: ['#58b8ff', '#8fd8ff'], draw: (S, x, y, r, t, col, a) => curve(S, x, y, [[0, -r], [r * .5, r * .2], [r * .3, r * .65], [-r * .3, r * .65], [-r * .5, r * .2]], col, a) },
    candy: { way: 1, col: ['#ff8fc8', '#8dffb0', '#ffd23f'], draw: (S, x, y, r, t, col, a) => { for (const d of [-1, 1]) curve(S, x, y, spin(t, [[d * r * .4, 0], [d * r, -r * .4], [d * r, r * .4]]), col, a); S.dot(x, y, r * .5, '#0c0c12', a); S.dot(x, y, r * .4, col, a); } },
    stones: { way: 1, col: ['#8a7a6a', '#6a5a4a'], draw: (S, x, y, r, t, col, a) => curve(S, x, y, round(6, (an, i) => { const q = r * (.55 + .25 * (i % 3) / 2); return [Math.cos(an + t) * q, Math.sin(an + t) * q]; }), col, a) },
    gems: { way: 0, col: ['#a65cff', '#58a8ff', '#ff5a4b', '#ff9a3c', '#5dbf5a', '#ffd23f'], draw: (S, x, y, r, t, col, a) => { S.glow(x, y, r * 1.5, col, a * .6); S.oval(x, y, r * .45, r * .6, col, a, '#ffffff', 1.3); } },
    rings: { way: -1, col: ['#ffd23f', '#ffb347'], draw: (S, x, y, r, t, col, a) => S.oval(x, y, r * .8, r * .8 * (.35 + .6 * Math.abs(Math.cos(t))), null, a, col, 3) },
    moons: { way: 0, col: ['#f4f0d0', '#c9d8ff'], draw: (S, x, y, r, t, col, a) => curve(S, x, y, round(18, (an, i) => i < 10 ? [Math.cos(an + 1.2) * r * .8, Math.sin(an + 1.2) * r * .8] : [Math.cos(an + 1.2) * r * .3 - r * .1, Math.sin(an + 1.2) * r * .3]), col, a) },
    planets: { way: 0, col: ['#ff9a5a', '#8fd0ff', '#c98bff', '#8dd08a'], draw: (S, x, y, r, t, col, a) => { S.dot(x, y, r * .6, '#0c0c12', a); S.dot(x, y, r * .5, col, a); S.oval(x, y, r, r * .28, null, a, '#f0e0b0', 1.5, -.35); } },
    pages: { way: 1, col: ['#f4efe0'], draw: (S, x, y, r, t, col, a) => { curve(S, x, y, spin(Math.sin(t) * .8, [[-r * .6, -r * .8], [r * .6, -r * .8], [r * .6, r * .8], [-r * .6, r * .8]]), col, a); for (const d of [-.35, 0, .35]) S.line([[x - r * .35, y + d * r], [x + r * .35, y + d * r]], 1, '#8a8478', a); } },
    atoms: { way: 0, col: ['#8fd0ff', '#8dffb0'], draw: (S, x, y, r, t, col, a) => { for (const q of [0, 1.05, 2.1]) S.oval(x, y, r, r * .35, null, a, col, 1.3, q + t * .2); S.dot(x, y, r * .2, '#ffffff', a); } },
    code: { way: 1, col: ['#5dff7a', '#8fe8ff'], draw: (S, x, y, r, t, col, a) => { for (let i = 0; i < 3; i++) S.text(Math.floor(t * 3 + i) % 2 ? '1' : '0', x, y + i * r * .9, r, col, a * (1 - i * .3), null); } },
    flies: { way: 0, col: ['#3a3a30', '#8dff6a'], draw: (S, x, y, r, t, col, a) => { const j = Math.sin(t * 17) * 3, k = Math.cos(t * 13) * 3; S.dot(x + j, y + k, r * .28, col, a); for (const d of [-1, 1]) S.oval(x + j + d * r * .3, y + k - r * .2, r * .32, r * .14, '#ffffff', a * .6, null, 0, d * .5); } },
    balls: { way: 1, col: ['#ff8a2a'], draw: (S, x, y, r, t, col, a) => { S.dot(x, y, r * .75, '#0c0c12', a); S.dot(x, y, r * .65, col, a); S.line([[x - r * .6, y], [x + r * .6, y]], 1.2, '#0c0c12', a); S.line([[x, y - r * .6], [x, y + r * .6]], 1.2, '#0c0c12', a); } },
    fluff: { way: 1, col: ['#ff8fc8', '#8dd05a', '#58b8ff', '#ffb347'], draw: (S, x, y, r, t, col, a) => { for (let i = 0; i < 6; i++) { const q = t + i; S.line([[x, y], [x + Math.cos(q) * r * .7, y + Math.sin(q) * r * .7]], 3, col, a); } } },
  };
  const driftCol = (S, f, j) => { const own = DRIFT[f.opts.drift].col; return own[j % own.length]; };
  // Hanging in the air behind everything, and thrown out from the victim when the blow lands.
  function drift(S, f, dur) {
    const d = DRIFT[f.opts.drift], a0 = S.e(0, .5) * (1 - S.q(dur - .35, dur)); if (!d || a0 <= 0) return;
    for (let j = 0; j < 22; j++) {
      const h = S.hash(j * 3 + 401), g = S.hash(j * 7 + 402), v = (h + S.s * (.1 + .12 * g)) % 1, x = -330 + 660 * ((g + j * .137) % 1) + Math.sin(S.s * 1.4 + j) * 16, y = d.way > 0 ? -330 + 330 * v : d.way < 0 ? -330 * v : -20 - 300 * h + Math.sin(S.s * 1.7 + j * 2) * 12;
      d.draw(S, x, y, 7 + 5 * S.hash(j + 403), j * 1.7 + S.s * (1 + g), driftCol(S, f, j), .8 * a0 * (d.way ? pulse(v) : .55 + .45 * Math.sin(S.s * 2 + j * 1.9)));
    }
  }
  function driftBurst(S, f, ko) {
    const d = DRIFT[f.opts.drift], k = S.q(ko, ko + 1.15); if (!d || k <= 0 || k >= 1) return;
    for (let j = 0; j < 16; j++) { const an = (j + S.hash(j + 411)) / 16 * TAU, r = 150 * out(k) * (.45 + .75 * S.hash(j * 5 + 412)); d.draw(S, G + Math.cos(an) * r, Math.min(-3, chest(S) + Math.sin(an) * r * .8 + (d.way > 0 ? 60 : -24) * k * k), 9 + 5 * S.hash(j + 413), j + S.s * 4, driftCol(S, f, j), 1 - k * k); }
  }

  // How long an act takes and when it lands, for the timeline.
  function plan(name, p = {}) {
    const A = ACTS[name], v = p.pace || 1, ko = of(A.ko, p); let dur = of(A.dur, p); if (p.say && !hasOwnPlace(name)) dur = Math.max(dur, ko + .45 + readFor(p.say));
    if (p.after) dur = Math.max(dur, ko + .75 + readFor(p.after));
    return { lead: LEAD, freeze: FREEZE, dur: dur / v, ko: ko / v, hits: of(A.hits, p).map(h => [h[0] / v, ...h.slice(1)]) };
  }
  /* Draws the finisher `f` ({ act, opts }) at `s` seconds after the act began (negative during the pause before it). */
  function play(o, f) {
    const p = f.opts || {}, A = ACTS[f.act], v = p.pace || 1, ko = of(A.ko, p), dur = plan(f.act, p).dur * v, S = stage(o.s > 0 ? { ...o, s: o.s * v, talk: 2.1 } : o); o.c.save(); o.c.lineCap = 'round';
    try {
      if (o.s < 0) { S.fill('#000000', .35 * clamp((o.s + LEAD) / .15, 0, 1)); S.def({ pose: 'dazed' }); S.dizzy(G, -S.HB * .94); S.att({ pose: 'guard' }); S.flash(FREEZE - LEAD, .2, '#ffffff', .5); return; }
      S.fill('#000000', .35 * (1 - clamp(o.s / .4, 0, 1))); if (p.sky) S.fill(p.sky, .42 * S.e(.1, .7) * (1 - S.q(dur - .4, dur))); if (p.drift) drift(S, { opts: p }, dur);
      const att = S.att, from = Math.max(ko + .55, dur - 1.15), e = p.end ? S.e(from, from + .3) : 0;
      S.att = q => {
        if (p.aura && q.alpha !== 0) S.glow((q.x === undefined ? -G : q.x), -(q.up || 0) - S.HA * .5, S.HA * (.85 + .07 * Math.sin(S.s * 9)), p.aura, .6 * S.e(.1, .5) * (q.alpha === undefined ? 1 : q.alpha));
        if (e > 0) { const was = typeof q.pose === 'string' ? P[q.pose] : q.pose || P.guard; q = { ...q, pose: MOVES.mix(was, P[p.end], e) }; } att(q);
      };
      A.draw(S, p); if (p.drift) driftBurst(S, { opts: p }, ko); if (p.say && !hasOwnPlace(f.act)) S.say('A', p.say, ko + .35, readFor(p.say)); if (p.after) S.say('A', p.after, ko + .65, readFor(p.after));
    } finally { o.c.restore(); }
  }

  const api = { ACTS, COMMON, DRIFT, OBJ, RIDE, DROP, POSES: P, TINT, LEAD, FREEZE, G, plan, play };
  if (root) root.DA_FINISHER_ACTS = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
