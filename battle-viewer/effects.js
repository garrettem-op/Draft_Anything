/* Battle Viewer prototype: attack animations.
 *
 * Presentation only. An attack's look is chosen from what the engine already reports about it:
 * the move's name, its damage type, and who throws it. Nothing here changes what the attack does.
 *
 * styleOf(attack)        -> { style, color, lunge, impact }
 * draw(ctx, fx)          -> the wind-up and travel, before the blow lands
 * drawImpact(ctx, fx)    -> what the landing looks like
 */
(function (root) {
  'use strict';

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = t => 1 - (1 - t) * (1 - t);
  const easeInOut = t => t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
  function hash(n) {
    n = (n ^ 61) ^ (n >>> 16); n = (n + (n << 3)) | 0; n ^= n >>> 4; n = Math.imul(n, 0x27d4eb2d); n ^= n >>> 15;
    return (n >>> 0) / 4294967296;
  }

  // First match wins, so the more specific families come first.
  const RULES = [
    ['lightning', /lightning|thunder|electr|volt|shock(?!wave)|spark|static/],
    ['shadow', /black breath/],
    ['swarm', /construct/],
    ['cosmic', /infinity/],
    ['flame', /flamethrower|breath|incinerat|fire stream/],
    ['saber', /saber|soresu|ataru|makashi|djem so|juyo|vaapad|shien|niman|shii-cho/],
    ['eyebeam', /\bvision|optic|omega|\beye/],
    ['beam', /laser/],
    ['whip', /whip|lash\b|chain|tentacle|lasso|\btail/],
    ['ice', /\bice|\bicy|frost|aurora|blizzard|freez|snow|\bcold|cryo/],
    ['water', /water|hydro|\bsurf|tidal|bubble|aqua|liquid|whirlpool/],
    ['quake', /earth|quake|\brock|stone|\bsand|ground|pillar|seismic|fissure|\bdig/],
    ['sonic', /sonic|\bboom|\bsing|scream|\broar|voice|shout|screech|howl|unrelenting|canary/],
    ['wind', /gust|\bwind|storm|tornado|hurricane|cyclone|whirlwind|\bair\b/],
    ['fire', /fire|fier|\bheat|\bburn|inferno|solar|ember|blaze|lava|magma|phoenix|flame/],
    ['toxin', /toxin|poison|venom|\bgas\b|powder|spore|\bacid|\bsting|smog|sludge|stench/],
    ['shadow', /shadow|\bdark|soul|death|necro|drain|night|corrupt/],
    ['cosmic', /cosmic|celestial|infinity|judg|annihilat|divine|\bgod|\bstar|galax|\bnova/],
    ['reality', /reality|dimension|creation|matter|dream|endless|multivers|\btime|chaos|transmut|cartoon|revision/],
    ['grip', /telekine|choke|force (pull|push|grip)|levitat|magnet|gravity/],
    ['mind', /psionic|psychic|\bpsy|\bmind|telepath|empath|hypno|sleep|illusion|\bfear|confus|holograph/],
    ['swarm', /\bants?\b|plant|\bvine|swarm|summon|clone|\bweb|insect|\bbees?\b|\bbats?\b|\bbirds?\b|construct/],
    ['rune', /mystic|eldritch|sorcer|\brune|arcane/],
    ['spell', /spell|wand|charm|\bhex|curse|jinx|duel|magic|witch|wizard|staff|force/],
    ['gun', /\bgun|rifle|pistol|blaster|bullet|\bshot|arrow|\bbow\b|sniper|firearm|marksm/],
    ['missile', /missile|rocket|grenade|\bbomb|explosi|detonat|mortar|cannon|artillery|invention|gadget|weapon/],
    ['beam', /beam|\bray\b|laser|repulsor|plasma|blast|energy|projection|discharge|emission|\blight/],
    ['claw', /claw|talon|fang|\bbite|feral/],
    ['blade', /sword|blade|katana|\baxe|spear|trident|slash|scythe|dagger|knife|\bhorn|spike/],
    ['spin', /\bspin|whirl|roll|tornado kick|cyclone kick/],
    ['smash', /smash|crush|punch|fist|strike|\bram|slam|stomp|brute|\bblow|kick|charge|dash|tackle|combat|martial|technique/],
  ];
  const BY_DOMAIN = { energy: 'beam', tech: 'missile', elemental: 'fire', magic: 'spell', psychic: 'mind', control: 'mind',
    cosmic: 'cosmic', reality: 'reality', time: 'reality', melee: 'smash', physical: 'smash', toxin: 'toxin', shadow: 'shadow' };
  const COLOR = { lightning: '#fff36b', flame: '#ff8a2a', saber: '#6fd0ff', eyebeam: '#ff4d4d', whip: '#ffd27a', ice: '#a8ecff',
    water: '#5fb4ff', quake: '#c9a36a', sonic: '#e8f0ff', wind: '#d6f5ee', fire: '#ff9a3c', toxin: '#9cff6b', shadow: '#a678ff',
    cosmic: '#fff3b0', reality: '#ff7bf0', grip: '#c58bff', mind: '#ff8fd8', swarm: '#c8e06a', rune: '#ffb347', spell: '#ff6b6b',
    gun: '#ffe08a', missile: '#ffb070', beam: '#7df9ff', claw: '#ffe9a8', blade: '#eaf4ff', spin: '#9fe8ff', smash: '#ffe9a8',
    jab: '#ffe9a8', cross: '#ffe9a8', combo: '#ffe9a8', swoop: '#dff3ff', stomp: '#e0c69a', volley: '#ffe08a', rebound: '#fff3b0' };
  const LUNGE = new Set(['saber', 'claw', 'blade', 'spin', 'smash', 'jab', 'cross', 'combo', 'swoop', 'stomp']);
  const IMPACT = { fire: 'explosion', flame: 'explosion', missile: 'explosion', ice: 'frost', water: 'splash', quake: 'rocks', smash: 'rocks',
    stomp: 'rocks', reality: 'glitch', toxin: 'cloud', shadow: 'dark', cosmic: 'star', lightning: 'zap', rune: 'star', mind: 'rings', sonic: 'rings' };
  const SPELL = ['#ff5a5a', '#5ad1ff', '#ffd95a', '#c58bff', '#7dff9a'];
  const SABER = ['#58b8ff', '#5dff7a', '#ff4b4b', '#c77dff', '#ffe45c'];

  function tint(style, move, seed) {
    const m = move.toLowerCase();
    if (style === 'spell') return /killing|death/.test(m) ? '#58ff6a' : /stun|disarm/.test(m) ? '#ff5a5a' : SPELL[Math.floor(hash(seed) * SPELL.length)];
    if (style === 'saber') return /sith|dark|red/.test(m) ? '#ff4b4b' : SABER[Math.floor(hash(seed) * SABER.length)];
    if (style === 'lightning') return /force|sith|dark/.test(m) ? '#b79bff' : COLOR.lightning;
    if (style === 'whip' || style === 'blade' || style === 'smash' || style === 'beam' || style === 'eyebeam') {
      if (/fire|fier|flame|heat/.test(m)) return style === 'eyebeam' ? '#ff4d4d' : '#ff8a2a';
      if (/\bice|frost|cold/.test(m)) return '#a8ecff';
      if (/gamma|green|plant/.test(m)) return '#8dff6a';
      if (/dark|shadow|chaos/.test(m)) return '#c58bff';
      if (/omega/.test(m)) return '#ff3d3d';
    }
    return COLOR[style];
  }

  /* attack: { type, sig, move, domain, seed, by: { role, giant, flyer, id } } */
  function styleOf(attack) {
    let style;
    if (attack.type === 'rebound') style = 'rebound';
    else if (attack.by && attack.by.role === 'troops') style = 'volley';
    else if (!attack.sig) style = attack.by && attack.by.giant ? 'stomp' : attack.by && attack.by.flyer ? 'swoop' : ['jab', 'cross', 'combo'][Math.floor(hash(attack.seed * 7 + 3) * 3)];
    else {
      const m = (attack.move || '').toLowerCase();
      const rule = RULES.find(r => r[1].test(m));
      style = rule ? rule[0] : BY_DOMAIN[attack.domain] || 'beam';
      // A physical-type move never fires a projectile just because of a word in its name.
      if ((attack.domain === 'melee' || attack.domain === 'physical') && !LUNGE.has(style) && style !== 'whip' && style !== 'quake') style = 'smash';
    }
    // One look per fighter for moves that are theirs (a saber keeps its colour), per attack otherwise.
    const own = attack.by && attack.by.id ? [...attack.by.id].reduce((a, ch) => a * 31 + ch.charCodeAt(0) | 0, 7) : attack.seed;
    return { style, color: attack.sig ? tint(style, attack.move || '', own) : COLOR[style], lunge: LUNGE.has(style), impact: IMPACT[style] || 'burst' };
  }

  // ------------------------------------------------------------ drawing helpers
  const dot = (c, x, y, r) => { c.beginPath(); c.arc(x, y, Math.max(.1, r), 0, 7); c.fill(); };
  const line = (c, x1, y1, x2, y2) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
  function glowLine(c, pts, col, w) {
    for (const [width, alpha, colour] of [[w * 3.2, .22, col], [w * 1.5, .7, col], [w * .55, 1, '#fff']]) {
      c.globalAlpha = alpha; c.strokeStyle = colour; c.lineWidth = width; c.beginPath();
      pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
    }
    c.globalAlpha = 1;
  }
  function jagged(x1, y1, x2, y2, seed, amp, n) {
    const pts = [[x1, y1]], dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
    for (let i = 1; i < n; i++) { const o = (hash(seed + i * 13) - .5) * 2 * amp; pts.push([x1 + dx * i / n + nx * o, y1 + dy * i / n + ny * o]); }
    pts.push([x2, y2]); return pts;
  }
  function star(c, x, y, r, points, rot) {
    c.beginPath();
    for (let i = 0; i < points * 2; i++) { const a = rot + i * Math.PI / points, rr = i % 2 ? r * .38 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    c.closePath(); c.fill();
  }

  /* fx: { style, color, u (0..1 over the attack), k (0..1 up to the landing), t, ax, ay, bx, by,
   *       power, seed, rA, rT, big } */
  function draw(c, fx) {
    const { style, color: col, u, k, t, ax, ay, bx, by, power, seed, rA, rT } = fx;
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
    const P = q => [ax + dx * q, ay + dy * q];
    const ang = Math.atan2(dy, dx);
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    switch (style) {
      case 'lightning': {
        if (u < .22) { c.globalAlpha = u / .22; c.fillStyle = col; dot(c, ax, ay, rA + 6 + hash(seed + Math.floor(t * 40)) * 8); }
        else if (u < .78) {
          const flick = Math.floor(t * 28), sky = /thunder|storm|god/i.test(fx.move || '');
          const from = sky ? [bx + (hash(seed) - .5) * 160, by - 620] : [ax, ay];
          for (let j = 0; j < 3; j++) glowLine(c, jagged(from[0], from[1], bx, by, seed + flick * 7 + j * 101, 26 + j * 10, 9), col, (5 - j) * power * .8);
          const mid = jagged(from[0], from[1], bx, by, seed + flick * 7, 26, 9)[4 + (flick % 3)];
          glowLine(c, jagged(mid[0], mid[1], mid[0] + nx * 70 + ux * 50, mid[1] + ny * 70 + uy * 50, seed + flick, 12, 4), col, 2);
        }
        break;
      }
      case 'flame': {
        if (u > .08 && u < .86) {
          const reach = Math.min(1, (u - .08) / .3);
          for (let j = 0; j < 46; j++) {
            const ph = (t * 2.4 + j / 46) % 1, q = ph * reach, sp = (hash(seed + j) - .5) * 2 * (8 + q * 62);
            const p = P(q); c.globalAlpha = (1 - ph) * .75;
            c.fillStyle = ph < .3 ? '#fff2a8' : ph < .65 ? col : '#d2401c';
            dot(c, p[0] + nx * sp, p[1] + ny * sp, (5 + ph * 15) * power * .8);
          }
        }
        break;
      }
      case 'beam': {
        if (u <= .25) { c.globalAlpha = u / .25; c.fillStyle = col; dot(c, ax, ay, 8 + u * 60); c.fillStyle = '#fff'; dot(c, ax, ay, 4 + u * 20); }
        else if (u < .8) glowLine(c, [[ax, ay], [bx, by]], col, 7 * power * (1 + Math.sin(t * 60) * .12));
        break;
      }
      case 'eyebeam': {
        if (u > .2 && u < .82) {
          const zig = /omega/i.test(fx.move || '');
          for (const s of [-1, 1]) {
            const ox = nx * 6 * s, oy = ny * 6 * s;
            const pts = zig ? [[ax + ox, ay + oy], [ax + ox + dx * .35, ay + oy], [ax + ox + dx * .35, by + oy], [bx, by]] : [[ax + ox, ay + oy], [bx + ox * .3, by + oy * .3]];
            glowLine(c, pts, col, 3.2 * power);
          }
        }
        break;
      }
      case 'ice': {
        if (k < 1) for (let j = 0; j < 7; j++) {
          const kk = clamp(k * 1.25 - j * .04, 0, 1); if (!kk || kk >= 1) continue;
          const off = (j - 3) * 16 * (1 - kk), p = P(easeInOut(kk)), x = p[0] + nx * off, y = p[1] + ny * off;
          c.globalAlpha = .95; c.fillStyle = j % 2 ? '#fff' : col;
          c.beginPath(); c.moveTo(x + ux * 16, y + uy * 16); c.lineTo(x - ux * 8 + nx * 5, y - uy * 8 + ny * 5); c.lineTo(x - ux * 8 - nx * 5, y - uy * 8 - ny * 5); c.fill();
          c.globalAlpha = .3; c.strokeStyle = col; c.lineWidth = 3; line(c, x, y, x - ux * 34, y - uy * 34);
        }
        break;
      }
      case 'water': {
        if (u < .8) for (let j = 0; j < 40; j++) {
          const q = clamp(k * 1.2 - j * .016, 0, 1); if (!q || q >= 1) continue;
          const p = P(q), w = Math.sin(q * 9 + t * 8) * 16; c.globalAlpha = .8 - j * .012;
          c.fillStyle = j % 4 ? col : '#e9f6ff'; dot(c, p[0] + nx * w, p[1] + ny * w, (9 - j * .15) * power * .8);
        }
        break;
      }
      case 'quake': case 'stomp': {
        const g = style === 'stomp' ? clamp((u - .45) / .3, 0, 1) : clamp(u / .55, 0, 1);
        if (g > 0 && u < .95) {
          const sx = style === 'stomp' ? bx - ux * 30 : ax + ux * rA, sy = (style === 'stomp' ? by - uy * 30 : ay + uy * rA) + 14;
          const ex = lerp(sx, bx, g), ey = lerp(sy, by + 14, g);
          const pts = jagged(sx, sy, ex, ey, seed, 14, Math.max(2, Math.round(10 * g)));
          c.globalAlpha = .85; c.strokeStyle = '#2b1d10'; c.lineWidth = 7; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
          c.strokeStyle = col; c.lineWidth = 2; c.stroke();
          pts.forEach((p, i) => { const h = Math.sin(clamp(g * pts.length - i, 0, 1) * Math.PI) * 18; if (h > 1) { c.globalAlpha = .9; c.fillStyle = i % 2 ? '#8a6a44' : col; c.beginPath(); c.moveTo(p[0] - 8, p[1]); c.lineTo(p[0] + (hash(seed + i) - .5) * 8, p[1] - h); c.lineTo(p[0] + 8, p[1]); c.fill(); } });
        }
        break;
      }
      case 'sonic': {
        for (let j = 0; j < 6; j++) {
          const q = clamp(k * 1.3 - j * .09, 0, 1); if (!q || q >= 1) continue;
          const p = P(q); c.globalAlpha = .85 * (1 - q * .6); c.strokeStyle = col; c.lineWidth = 4 * power;
          c.beginPath(); c.arc(p[0] - ux * 30, p[1] - uy * 30, 30 + q * 46, ang - .7, ang + .7); c.stroke();
        }
        break;
      }
      case 'wind': {
        if (u > .1 && u < .9) {
          const g = clamp((u - .1) / .35, 0, 1), cx = lerp(ax, bx, easeOut(g)), cy = lerp(ay, by, easeOut(g));
          for (let j = 0; j < 5; j++) {
            c.globalAlpha = .7 - j * .1; c.strokeStyle = j % 2 ? '#fff' : col; c.lineWidth = 3;
            const r = (14 + j * 11) * power, a0 = t * (9 - j) + j * 1.3;
            c.beginPath(); c.ellipse(cx, cy - j * 7, r, r * .45, 0, a0, a0 + 4.2); c.stroke();
          }
        }
        break;
      }
      case 'fire': case 'missile': {
        const count = style === 'missile' ? 3 : 1;
        for (let m = 0; m < count; m++) {
          const kk = clamp(k * (1 + m * .12) - m * .1, 0, 1); if (!kk || kk >= 1) continue;
          const bend = (style === 'missile' ? (m - 1) * 90 : 26) * Math.sin(kk * Math.PI);
          const pos = q => { const p = P(easeInOut(q)), b = (style === 'missile' ? (m - 1) * 90 : 26) * Math.sin(q * Math.PI); return [p[0] + nx * b, p[1] + ny * b - (style === 'fire' ? Math.sin(q * Math.PI) * 20 : 0)]; };
          for (let j = 1; j < 12; j++) {
            const q = Math.max(0, kk - j * .028), p = pos(q); c.globalAlpha = (1 - j / 12) * .55;
            c.fillStyle = style === 'missile' ? '#c9c9c9' : j < 4 ? '#ffe08a' : col; dot(c, p[0] + (hash(seed + j + m * 40) - .5) * 9, p[1] + (hash(seed + j + m * 40 + 7) - .5) * 9, (style === 'missile' ? 4 + j * .7 : 13 - j) * power * .8);
          }
          const head = pos(kk); c.globalAlpha = 1;
          if (style === 'missile') { c.fillStyle = '#eee'; c.strokeStyle = col; c.lineWidth = 5; const back = pos(Math.max(0, kk - .03)); line(c, back[0], back[1], head[0], head[1]); dot(c, head[0], head[1], 4); }
          else { c.fillStyle = col; dot(c, head[0], head[1], 13 * power); c.fillStyle = '#fff6c9'; dot(c, head[0], head[1], 7 * power); }
          void bend;
        }
        break;
      }
      case 'toxin': {
        for (let j = 0; j < 16; j++) {
          const q = clamp(k * 1.25 - j * .03, 0, 1); if (!q) continue;
          const p = P(easeOut(q)), w = (hash(seed + j) - .5) * 60 * q; c.globalAlpha = .34 * (u > .8 ? (1 - u) / .2 : 1);
          c.fillStyle = j % 3 ? col : '#d8ff9a'; dot(c, p[0] + nx * w + Math.sin(t * 3 + j) * 5, p[1] + ny * w + Math.cos(t * 2 + j) * 5, (12 + q * 16) * power * .8);
        }
        break;
      }
      case 'shadow': {
        if (u < .85) for (let j = 0; j < 4; j++) {
          const g = clamp(k * 1.15 - j * .05, 0, 1); if (!g) continue;
          const side = (j - 1.5) * 46, wob = Math.sin(t * 9 + j * 2) * 18;
          const mx = ax + dx * .5 * g + nx * (side + wob), my = ay + dy * .5 * g + ny * (side + wob), ex = ax + dx * g, ey = ay + dy * g;
          c.globalAlpha = .85; c.strokeStyle = '#1a0b2b'; c.lineWidth = 9 - j; c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo(mx, my, ex, ey); c.stroke();
          c.strokeStyle = col; c.lineWidth = 2.5; c.stroke();
        }
        break;
      }
      case 'cosmic': {
        if (u < .3) { c.globalAlpha = u / .3; c.fillStyle = col; star(c, ax, ay, rA + 20 + u * 60, 6, t * 3); }
        else if (u < .88) {
          const w = (30 + Math.sin(t * 40) * 5) * power, g = c.createLinearGradient(bx - w, 0, bx + w, 0);
          g.addColorStop(0, 'rgba(255,243,176,0)'); g.addColorStop(.5, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,243,176,0)');
          c.fillStyle = g; c.fillRect(bx - w, by - 900, w * 2, 900 + rT * .4);
          c.globalAlpha = .5; c.fillStyle = col; c.beginPath(); c.ellipse(bx, by + rT * .3, w * 1.6, w * .6, 0, 0, 7); c.fill();
          c.globalAlpha = 1; c.fillStyle = '#fff';
          for (let j = 0; j < 8; j++) star(c, bx + (hash(seed + j) - .5) * w * 3, by - ((t * 300 + j * 97) % 500), 5, 4, t * 4 + j);
        }
        break;
      }
      case 'reality': {
        if (u > .1 && u < .9) {
          const tick = Math.floor(t * 18);
          for (let j = 0; j < 14; j++) {
            const x = bx + (hash(seed + tick * 5 + j) - .5) * 170, y = by + (hash(seed + tick * 5 + j + 40) - .5) * 170, w = 8 + hash(seed + j) * 46;
            c.globalAlpha = .65; c.fillStyle = 'hsl(' + Math.floor(hash(seed + tick + j * 3) * 360) + ' 95% 62%)'; c.fillRect(x - w / 2, y - 4, w, 4 + hash(seed + j + tick) * 12);
          }
          c.globalAlpha = .9; c.strokeStyle = col; c.lineWidth = 3;
          for (let j = 0; j < 3; j++) { const r = 24 + j * 22 + Math.sin(t * 8 + j) * 6; c.save(); c.translate(bx, by); c.rotate(t * (j % 2 ? -2 : 2) + j); c.strokeRect(-r, -r, r * 2, r * 2); c.restore(); }
          c.globalAlpha = .5; c.strokeStyle = '#fff'; c.lineWidth = 1.5; line(c, ax, ay, bx, by);
        }
        break;
      }
      case 'grip': {
        if (u > .12 && u < .9) {
          const g = clamp((u - .12) / .4, 0, 1), r = lerp(rT + 46, rT + 6, easeOut(g));
          c.globalAlpha = .55; c.strokeStyle = col; c.lineWidth = 2; c.setLineDash([6, 8]); line(c, ax, ay, bx, by); c.setLineDash([]);
          c.globalAlpha = .9; c.lineWidth = 5;
          for (let j = 0; j < 5; j++) { const a = j * 1.2566 + t * 1.5; c.beginPath(); c.arc(bx, by, r, a, a + .7); c.stroke(); line(c, bx + Math.cos(a) * r, by + Math.sin(a) * r, bx + Math.cos(a) * (r - 12), by + Math.sin(a) * (r - 12)); }
          c.globalAlpha = .25; c.fillStyle = col; dot(c, bx, by, r);
        }
        break;
      }
      case 'mind': {
        for (let j = 0; j < 4; j++) { const q = clamp(k * 1.2 - j * .12, 0, 1); if (!q || q >= 1) continue; const p = P(q); c.globalAlpha = .8 * (1 - q * .5); c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.arc(p[0], p[1], 10 + q * 26, 0, 7); c.stroke(); }
        if (u > .5 && u < .98) { c.globalAlpha = .9; c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); for (let a = 0; a < 16; a += .25) { const r = a * 2.6; c.lineTo(bx + Math.cos(a + t * 6) * r, by - rT - 14 + Math.sin(a + t * 6) * r * .6); } c.stroke(); }
        break;
      }
      case 'swarm': {
        if (u < .95) for (let j = 0; j < 30; j++) {
          const q = clamp(k * 1.2 - hash(seed + j) * .25, 0, 1), p = P(easeInOut(q)), buzz = q >= 1 ? 26 : 16;
          c.globalAlpha = .95; c.fillStyle = j % 4 ? col : '#3b3b1e';
          dot(c, p[0] + Math.sin(t * 13 + j * 2.1) * buzz + nx * (hash(seed + j * 3) - .5) * 50 * (1 - q), p[1] + Math.cos(t * 11 + j * 1.7) * buzz, 3.2);
        }
        break;
      }
      case 'rune': {
        const g = clamp(u / .35, 0, 1);
        if (u < .85) {
          c.save(); c.translate(ax + ux * (rA + 18), ay + uy * (rA + 18)); c.globalAlpha = g; c.strokeStyle = col; c.lineWidth = 3;
          const r = 30 * g * power; c.rotate(t * 3); c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.strokeRect(-r * .7, -r * .7, r * 1.4, r * 1.4);
          c.rotate(.785); c.strokeRect(-r * .7, -r * .7, r * 1.4, r * 1.4); c.beginPath(); c.arc(0, 0, r * .45, 0, 7); c.stroke(); c.restore();
        }
        if (u > .32 && k < 1) for (let j = 0; j < 3; j++) { const q = clamp((u - .32) / .23 - j * .12, 0, 1); if (!q || q >= 1) continue; const p = P(q), o = (j - 1) * 22 * Math.sin(q * Math.PI); c.fillStyle = col; c.globalAlpha = 1; dot(c, p[0] + nx * o, p[1] + ny * o, 7 * power); c.fillStyle = '#fff'; dot(c, p[0] + nx * o, p[1] + ny * o, 3 * power); }
        break;
      }
      case 'spell': {
        if (u < .2) { c.globalAlpha = 1; c.fillStyle = col; star(c, ax + ux * rA, ay + uy * rA, 6 + u * 60, 4, t * 10); }
        else if (k <= 1 && u < .62) {
          const g = clamp((u - .2) / .3, 0, 1), h = P(g), tail = P(Math.max(0, g - .45));
          glowLine(c, [tail, h], col, 3.5 * power);
          c.fillStyle = '#fff'; star(c, h[0], h[1], 11 * power, 4, t * 14);
          for (let j = 0; j < 6; j++) { c.globalAlpha = .8; c.fillStyle = col; const q = P(Math.max(0, g - hash(seed + j) * .4)); dot(c, q[0] + (hash(seed + j * 3 + Math.floor(t * 20)) - .5) * 16, q[1] + (hash(seed + j * 5 + Math.floor(t * 20)) - .5) * 16, 2); }
        }
        break;
      }
      case 'gun': case 'volley': {
        const shots = style === 'volley' ? 12 : 5, arrow = /arrow|\bbow\b/i.test(fx.move || '');
        for (let j = 0; j < shots; j++) {
          const q = clamp(k * 1.5 - j * (style === 'volley' ? hash(seed * 7 + j) * .04 + .02 : .1), 0, 1); if (!q || q >= 1) continue;
          const sx = style === 'volley' ? ax + (hash(seed + j * 3) - .5) * 150 : ax + ux * rA, sy = style === 'volley' ? ay + (hash(seed + j * 3 + 1) - .5) * 150 : ay + uy * rA;
          const lift = arrow ? Math.sin(q * Math.PI) * 30 : 0, tl = arrow ? .1 : .07;
          c.globalAlpha = .95; c.strokeStyle = col; c.lineWidth = arrow ? 3 : 2.6;
          line(c, lerp(sx, bx, Math.max(0, q - tl)), lerp(sy, by, Math.max(0, q - tl)) - lift, lerp(sx, bx, q), lerp(sy, by, q) - lift);
          if (style === 'gun' && q < .12) { c.fillStyle = '#fff6c9'; star(c, sx + ux * 8, sy + uy * 8, 13, 5, j); }
        }
        break;
      }
      case 'whip': {
        if (u > .1 && u < .85) {
          const g = clamp((u - .1) / .45, 0, 1), snap = Math.sin(g * Math.PI) * 150 * (1 - g * .5), ex = ax + dx * easeOut(g), ey = ay + dy * easeOut(g);
          c.globalAlpha = .95; c.strokeStyle = '#2b1d10'; c.lineWidth = 6; c.beginPath(); c.moveTo(ax, ay); c.bezierCurveTo(ax + dx * .3 + nx * snap, ay + dy * .3 + ny * snap, ax + dx * .7 - nx * snap * .6, ay + dy * .7 - ny * snap * .6, ex, ey); c.stroke();
          c.strokeStyle = col; c.lineWidth = 3; c.stroke();
        }
        break;
      }
      case 'saber': case 'blade': case 'claw': case 'cross': case 'combo': case 'jab': case 'swoop': case 'smash': case 'spin': {
        // The attacker is already moving in; these draw the weapon work at the point of contact.
        const swings = style === 'saber' ? [.3, .44, .58] : style === 'combo' ? [.38, .56] : style === 'cross' ? [.4, .5] : [.42];
        swings.forEach((s0, j) => {
          const s = (u - s0) / .26; if (s < 0 || s > 1) return;
          const flip = style === 'cross' || style === 'saber' ? (j % 2 ? -1 : 1) : 1, base = ang + Math.PI;
          c.globalAlpha = 1 - s; c.lineWidth = (style === 'saber' ? 7 : fx.big ? 8 : 5) * power;
          const arcs = style === 'claw' ? 3 : 1;
          for (let a = 0; a < arcs; a++) {
            const r = rT + 8 + a * 9, from = base - 1.15 * flip + s * .6 * flip, to = base + 1.15 * flip + s * .6 * flip;
            if (style === 'saber') { c.strokeStyle = col; c.globalAlpha = (1 - s) * .35; c.lineWidth = 16 * power; c.beginPath(); c.arc(bx, by, r, Math.min(from, to), Math.max(from, to)); c.stroke(); c.globalAlpha = 1 - s; c.lineWidth = 5 * power; c.strokeStyle = '#fff'; }
            else c.strokeStyle = col;
            c.beginPath(); c.arc(bx, by, r, Math.min(from, to), Math.max(from, to)); c.stroke();
          }
        });
        if (style === 'spin' && u > .1 && u < .6) for (let j = 0; j < 3; j++) { c.globalAlpha = .6; c.strokeStyle = col; c.lineWidth = 4; const a0 = t * 26 + j * 2.1; c.beginPath(); c.arc(fx.px, fx.py, rA + 6, a0, a0 + 1.3); c.stroke(); }
        if (style === 'saber' && u > .1 && u < .75) { const a0 = ang + Math.sin(t * 22) * 1.1; glowLine(c, [[fx.px + Math.cos(a0) * rA * .6, fx.py + Math.sin(a0) * rA * .6], [fx.px + Math.cos(a0) * (rA + 34), fx.py + Math.sin(a0) * (rA + 34)]], col, 3.5); }
        if (style === 'swoop' && u > .12 && u < .55) { c.globalAlpha = .5; c.strokeStyle = col; c.lineWidth = 3; for (const s of [-1, 1]) line(c, fx.px + nx * 14 * s, fx.py + ny * 14 * s, fx.px + nx * 14 * s - ux * 46, fx.py + ny * 14 * s - uy * 46); }
        break;
      }
      case 'rebound': {
        if (k < 1) { c.globalAlpha = .5 + k * .5; c.fillStyle = col; dot(c, ax, ay, rA + 6 + Math.sin(k * 40) * 4 + k * 14); c.strokeStyle = '#fff'; c.lineWidth = 3; line(c, ax, ay, lerp(ax, bx, k), lerp(ay, by, k)); }
        break;
      }
      default: break;
    }
    c.restore();
  }

  /* fx: { impact, style, color, s (0..1 over the burst), v (seconds since landing), bx, by, R, rT, seed, big, ko, t } */
  function drawImpact(c, fx) {
    const { impact, color: col, s, v, bx, by, R, rT, seed } = fx;
    c.save(); c.lineCap = 'round';
    const sparks = (count, colour, reach) => { for (let j = 0; j < count; j++) { const a = hash(seed * 11 + j) * 6.283, sp = (30 + hash(seed * 11 + j + 99) * reach) * easeOut(s); c.globalAlpha = 1 - s; c.fillStyle = j % 3 ? colour : '#fff'; dot(c, bx + Math.cos(a) * sp, by + Math.sin(a) * sp, 3.2 * (1 - s) + 1); } };
    if (s < 1) {
      c.globalAlpha = (1 - s) * .9; c.strokeStyle = col; c.lineWidth = (fx.big ? 8 : 5) * (1 - s) + 1;
      c.beginPath(); c.arc(bx, by, rT * .6 + R * easeOut(s), 0, 7); c.stroke();
      if (fx.ko) { c.globalAlpha = (1 - s) * .35; c.fillStyle = '#fff'; dot(c, bx, by, R * easeOut(s)); }
    }
    switch (impact) {
      case 'explosion':
        if (s < 1) { c.globalAlpha = (1 - s) * .8; c.fillStyle = '#ff7a1a'; dot(c, bx, by, R * .9 * easeOut(s)); c.fillStyle = '#ffe9a8'; dot(c, bx, by, R * .5 * easeOut(s) * (1 - s)); sparks(14, col, R); }
        for (let j = 0; j < 6; j++) { const age = v - j * .04; if (age < 0 || age > 1.1) continue; c.globalAlpha = .32 * (1 - age / 1.1); c.fillStyle = '#3a3a3a'; dot(c, bx + (hash(seed + j) - .5) * R * .9, by + (hash(seed + j + 9) - .5) * R * .5 - age * 46, 10 + age * 26); }
        break;
      case 'frost':
        if (v < 1) { c.globalAlpha = 1 - v; c.strokeStyle = '#fff'; c.lineWidth = 3; for (let j = 0; j < 6; j++) { const a = j * 1.047 + .3, r = (rT + 26) * easeOut(clamp(v / .2, 0, 1)); line(c, bx, by, bx + Math.cos(a) * r, by + Math.sin(a) * r); line(c, bx + Math.cos(a) * r * .6, by + Math.sin(a) * r * .6, bx + Math.cos(a + .5) * r * .85, by + Math.sin(a + .5) * r * .85); } c.globalAlpha = (1 - v) * .3; c.fillStyle = col; dot(c, bx, by, rT + 14); }
        break;
      case 'splash':
        if (s < 1) { for (let j = 0; j < 12; j++) { const a = -Math.PI * hash(seed + j), sp = (40 + hash(seed + j + 5) * R) * easeOut(s); c.globalAlpha = 1 - s; c.fillStyle = j % 2 ? col : '#e9f6ff'; dot(c, bx + Math.cos(a) * sp, by + Math.sin(a) * sp * .8 + s * s * 40, 5 * (1 - s) + 1.5); } c.globalAlpha = (1 - s) * .6; c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.ellipse(bx, by + rT * .5, R * easeOut(s), R * .35 * easeOut(s), 0, 0, 7); c.stroke(); }
        break;
      case 'rocks':
        if (v < 1.1) { const fade = 1 - v / 1.1; c.globalAlpha = fade * .8; c.strokeStyle = '#2b1d10'; c.lineWidth = 3; for (let j = 0; j < 7; j++) { const a = hash(seed + j) * 6.283, r = (rT + 20 + hash(seed + j + 3) * R * .7) * easeOut(clamp(v / .15, 0, 1)); const pts = jagged(bx, by + rT * .4, bx + Math.cos(a) * r, by + rT * .4 + Math.sin(a) * r * .5, seed + j * 9, 6, 4); c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); } }
        if (s < 1) { for (let j = 0; j < 8; j++) { const a = -Math.PI * hash(seed + j * 3), sp = (30 + hash(seed + j) * R * .8) * easeOut(s); c.globalAlpha = 1 - s; c.fillStyle = j % 2 ? '#8a6a44' : '#5c4630'; c.fillRect(bx + Math.cos(a) * sp - 4, by + Math.sin(a) * sp + s * s * 50 - 4, 8, 8); } }
        break;
      case 'glitch':
        if (s < 1) for (let j = 0; j < 10; j++) { c.globalAlpha = (1 - s) * .8; c.fillStyle = 'hsl(' + Math.floor(hash(seed + j) * 360) + ' 95% 62%)'; const w = 20 + hash(seed + j + 3) * 80; c.fillRect(bx + (hash(seed + j + 7) - .5) * R * 2 - w / 2, by + (hash(seed + j + 11) - .5) * R * 1.4, w, 5); }
        break;
      case 'cloud':
        for (let j = 0; j < 8; j++) { if (v > 1.3) break; c.globalAlpha = .3 * (1 - v / 1.3); c.fillStyle = j % 2 ? col : '#d8ff9a'; dot(c, bx + (hash(seed + j) - .5) * 80 + Math.sin(v * 2 + j) * 8, by + (hash(seed + j + 4) - .5) * 60 - v * 12, 18 + v * 16); }
        break;
      case 'dark':
        if (s < 1) { c.globalAlpha = (1 - s) * .7; c.fillStyle = '#1a0b2b'; dot(c, bx, by, R * .8 * easeOut(s)); sparks(10, col, R); }
        break;
      case 'star':
        if (s < 1) { c.globalAlpha = 1 - s; c.fillStyle = '#fff'; star(c, bx, by, R * 1.1 * easeOut(s), 8, s * 1.5); c.fillStyle = col; star(c, bx, by, R * .7 * easeOut(s), 8, -s * 1.5 + .39); sparks(16, col, R * 1.3); }
        break;
      case 'zap':
        if (v < .5) { const flick = Math.floor(fx.t * 30); for (let j = 0; j < 5; j++) { const a = hash(seed + j + flick) * 6.283; glowLine(c, jagged(bx, by, bx + Math.cos(a) * (rT + 40), by + Math.sin(a) * (rT + 40), seed + flick + j * 7, 8, 4), col, 2 * (1 - v / .5)); } }
        break;
      case 'rings':
        for (let j = 0; j < 3; j++) { const q = clamp(v / .7 - j * .18, 0, 1); if (!q || q >= 1) continue; c.globalAlpha = (1 - q) * .8; c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.arc(bx, by, rT + q * R, 0, 7); c.stroke(); }
        break;
      default:
        if (s < 1) sparks(fx.big ? 16 : 8, col, R);
    }
    c.restore();
  }

  const api = { styleOf, draw, drawImpact, RULES, LUNGE };
  if (root) root.DA_BATTLE_FX = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
