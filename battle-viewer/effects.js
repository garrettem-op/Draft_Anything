/* Battle Viewer prototype: attack animations.
 *
 * Presentation only. An attack's look is chosen from what the engine already reports about it:
 * the move's name, its damage type, and who throws it. Nothing here changes what the attack does.
 *
 * styleOf(attack)        -> { style, color, lunge, impact }
 * draw(ctx, fx)          -> the wind-up and travel, before the blow lands
 * drawImpact(ctx, fx)    -> what the landing looks like
 * drawAfter(ctx, fx)     -> what clings to the target afterwards (flames, frost, sparks)
 * drawMark(ctx, mark, t) -> what stays on the ground (scorch, cracks, ice, shell casings)
 *
 * Every effect follows the same few cartoon rules: wind up before the release, stretch in flight,
 * spray in the direction of the hit, travel in arcs, and leave something behind.
 */
(function (root) {
  'use strict';

  const LOOKS = root && root.DA_ATTACK_LOOKS || (typeof module !== 'undefined' && module.exports && typeof require === 'function' ? require('./attack-looks.js') : null);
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
    ['orb', /force[- ]?field|\bbarrier/],
    ['flame', /flamethrower|breath|incinerat|fire stream/],
    ['saber', /saber|soresu|ataru|makashi|djem so|juyo|vaapad|shien|niman|shii-cho/],
    ['eyebeam', /\bvision|optic|omega|\beye/],
    ['beam', /laser/],
    ['web', /\bweb/],
    ['arrow', /arrow|\bbow\b|archer/],
    ['wave', /kamehameha|getsuga|hadou?ken|galick/],
    ['throw', /boomerang|shield (throw|toss)|batarang|\bdisc\b/],
    ['whip', /whip|\blash|chain|tentacle|lasso|\btail/],
    ['ice', /\bice|\bicy|frost|aurora|blizzard|freez|snow|\bcold|cryo/],
    ['water', /water|hydro|\bsurf|tidal|bubble|aqua|liquid|whirlpool/],
    ['quake', /earth|quake|\brock(?!et)|stone|\bsand|ground|pillar|seismic|fissure|\bdig/],
    ['sonic', /sonic|\bboom|\bsing|scream|\broar|voice|shout|screech|howl|unrelenting|canary/],
    ['wind', /gust|\bwind|storm|tornado|hurricane|cyclone|whirlwind|\bair\b/],
    ['fire', /fire|fier|\bheat|\bburn|inferno|solar|ember|blaze|lava|magma|phoenix|flame/],
    ['toxin', /toxin|poison|venom|\bgas\b|powder|spore|\bacid|\bsting|smog|sludge|stench/],
    ['shadow', /shadow|\bdark|soul|death|necro|drain|night|corrupt/],
    ['cosmic', /cosmic|celestial|infinity|judg|annihilat|divine|\bgod|\bstar|galax|\bnova/],
    ['reality', /reality|dimension|creation|matter|dream|endless|multivers|\btime|chaos|transmut|cartoon|revision/],
    ['grip', /telekine|choke|force (pull|push|grip)|levitat|magnet|gravity|\bforce\b/],
    ['mind', /psionic|psychic|\bpsy|\bmind|telepath|empath|hypno|sleep|illusion|\bfear|confus|holograph/],
    ['swarm', /\bants?\b|plant|\bvine|swarm|summon|clone|insect|\bbees?\b|\bbats?\b|\bbirds?\b|construct/],
    ['rune', /mystic|eldritch|sorcer|\brune|arcane/],
    ['spell', /spell|wand|charm|\bhex|curse|jinx|magic|witch|wizard/],
    ['gun', /\bgun|rifle|pistol|blaster|bullet|\bshot|sniper|firearm|marksm/],
    ['missile', /missile|rocket|grenade|\bbomb|explosi|detonat|mortar|cannon|artillery|invention|gadget|weapon/],
    ['beam', /beam|\bray\b|laser|repulsor|plasma|blast|energy|projection|discharge|emission|\blight/],
    ['claw', /claw|talon|fang|\bbite|feral/],
    ['blade', /sword|blade|katana|\baxe|spear|staff|trident|slash|scythe|dagger|knife|\bhorn|spike/],
    ['spin', /\bspin|whirl|roll|tornado kick|cyclone kick/],
    ['smash', /smash|crush|punch|fist|strike|\bram|slam|stomp|brute|\bblow|kick|charge|dash|tackle|combat|martial|technique/],
  ];
  const BY_DOMAIN = { energy: 'beam', tech: 'missile', elemental: 'fire', magic: 'spell', psychic: 'mind', control: 'mind',
    cosmic: 'cosmic', reality: 'reality', time: 'reality', melee: 'smash', physical: 'smash', toxin: 'toxin', shadow: 'shadow' };
  const COLOR = { lightning: '#fff36b', flame: '#ff8a2a', saber: '#6fd0ff', eyebeam: '#ff4d4d', whip: '#ffd27a', ice: '#a8ecff',
    water: '#5fb4ff', quake: '#c9a36a', sonic: '#e8f0ff', wind: '#d6f5ee', fire: '#ff9a3c', toxin: '#9cff6b', shadow: '#a678ff',
    cosmic: '#fff3b0', reality: '#ff7bf0', grip: '#c58bff', mind: '#ff8fd8', swarm: '#c8e06a', rune: '#ffb347', spell: '#ff6b6b',
    gun: '#ffe08a', missile: '#ffb070', beam: '#7df9ff', claw: '#ffe9a8', blade: '#eaf4ff', spin: '#9fe8ff', smash: '#ffe9a8',
    jab: '#ffe9a8', cross: '#ffe9a8', combo: '#ffe9a8', swoop: '#dff3ff', stomp: '#e0c69a', volley: '#ffe08a', rebound: '#fff3b0', arrow: '#f4e3b8', throw: '#dfe7f2', ball: '#e07a2c', portal: '#ffb347', construct: '#5dff7a', web: '#f4f6ff', vines: '#5bbf5a',
    wave: '#8fdcff', orb: '#8fdcff', arc: '#bfe6ff', drain: '#ff5a7a', notes: '#ffd95a', anvil: '#8d95a3', backfire: '#ffb84d', blitz: '#ffe45c' };
  const LUNGE = new Set(['saber', 'claw', 'blade', 'spin', 'smash', 'jab', 'cross', 'combo', 'swoop', 'stomp', 'blitz']);
  const IMPACT = { fire: 'explosion', flame: 'explosion', missile: 'explosion', ice: 'frost', water: 'splash', quake: 'rocks', smash: 'rocks',
    stomp: 'rocks', reality: 'glitch', toxin: 'cloud', shadow: 'dark', cosmic: 'star', lightning: 'zap', rune: 'star', mind: 'rings', sonic: 'rings',
    portal: 'star', construct: 'star', vines: 'rocks', wave: 'explosion', orb: 'explosion', drain: 'dark', notes: 'rings', anvil: 'rocks', backfire: 'explosion', blitz: 'zap' };
  // How the arms are held to let each style go (CASTS in moves.js); 'both' when nothing is said.
  const POSE = { gun: 'aim', arrow: 'bow', eyebeam: 'gaze', flame: 'roar', sonic: 'roar', notes: 'roar', quake: 'pound', vines: 'pound', mind: 'temple', reality: 'call', cosmic: 'call', swarm: 'call', anvil: 'call', backfire: 'call',
    whip: 'lash', throw: 'toss', ball: 'toss', web: 'palm', beam: 'palm', spell: 'palm', missile: 'aim', rune: 'swirl', portal: 'swirl', wave: 'wave', orb: 'lift', grip: 'grip', drain: 'grip', arc: 'lash' };
  // Where an ordinary attack is not hand to hand, by what the figure carries. A blade in the hand always comes first.
  const BY_PROP = { wand: 'spell', gun: 'gun', bow: 'arrow' }, MELEE_PROP = new Set(['sword', 'saber', 'saber2', 'axe', 'scythe', 'hammer', 'club', 'spear', 'trident', 'shield']);
  // Words for ordinary attacks that say how somebody fights hand to hand.
  const FIGHTS = new Set(['hand', 'fists', 'brute', 'beast', 'blade']);
  // Styles that throw something have no pose of their own before the release, so they gather power first.
  const GATHER = new Set(['ice', 'water', 'sonic', 'fire', 'missile', 'toxin', 'shadow', 'mind', 'swarm', 'quake', 'wave', 'web', 'vines', 'notes', 'portal']);
  // Styles that kick the attacker back as they go off (in field units).
  const RECOIL = { gun: 7, missile: 16, beam: 9, fire: 9, eyebeam: 5, flame: 6, sonic: 7, cosmic: 6, ice: 5, spell: 4, rune: 5, wave: 14, orb: 10, arrow: 4, construct: 6 };
  const RELEASE = .22; // share of an attack spent winding up
  /* A barrage: ten shots one after another, high over the fighters and down on the target, the last of them
   * the blow that counts. What each style rains: */
  const RAIN = { ball: 'ball', throw: 'disc', arrow: 'arrow', gun: 'tracer', missile: 'rocket', lightning: 'bolt', ice: 'shard', fire: 'fireball', flame: 'fireball', water: 'drop', quake: 'rock', blade: 'sword',
    beam: 'comet', wave: 'comet', orb: 'comet', cosmic: 'comet', spell: 'comet', rune: 'comet', shadow: 'comet', arc: 'comet', swarm: 'petal' };
  // Things a barrage can be made of besides what its style says.
  const SHAPES = new Set(['egg', 'fruit', 'turnip', 'needle']);
  const RAIN_SHOTS = 10, RAIN_FIRST = .12, RAIN_FLIGHT = .16, RAIN_GAP = (.55 - RAIN_FIRST - RAIN_FLIGHT) / (RAIN_SHOTS - 1), RAIN_TIME = 3;
  // When each shot of a barrage leaves and lands, as shares of the attack.
  const rainShots = Array.from({ length: RAIN_SHOTS }, (_, j) => [RAIN_FIRST + j * RAIN_GAP, RAIN_FIRST + j * RAIN_GAP + RAIN_FLIGHT]);
  // Names that say so themselves, for attacks nobody has reviewed yet.
  const RAINS = /barrage|volley|\brain|\bhail|shower|salvo|meteor|blizzard|rapid fire|rock slide|icicle/i;
  const AFTER = { explosion: 'burn', frost: 'frost', zap: 'shock', cloud: 'fumes', dark: 'gloom' };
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

  const plainBlow = seed => ['jab', 'cross', 'combo'][Math.floor(hash(seed * 7 + 3) * 3)];
  // How somebody's ordinary attack is thrown: a word in FIGHTS, 'stomp', 'swoop', or a style thrown from range.
  function ordinary(by) {
    const said = LOOKS && LOOKS.find(by.who, ''); if (said) return said;
    const prop = by.figure && by.figure.prop, own = by.look || {};
    if (prop && MELEE_PROP.has(prop)) return { style: by.giant ? 'stomp' : by.flyer ? 'swoop' : 'blade' };
    if (own.pool === 'nba') return { style: 'ball' };
    if (BY_PROP[prop]) return { style: BY_PROP[prop] };
    // Having a magic power does not make somebody a spellcaster: those who are have a line in attack-looks.js.
    return { style: by.giant ? 'stomp' : by.flyer ? 'swoop' : by.figure && by.figure.species === 'creature' ? 'beast' : 'hand' };
  }
  /* How somebody holds their own in a close-up: 'hand', 'fists', 'brute', 'beast', 'blade' or 'giant', or
   * 'cast' for those who keep their distance. */
  function kindOf(by) {
    const s = ordinary(by).style;
    if (s === 'blade' || s === 'saber') return 'blade';
    if (FIGHTS.has(s)) return s === 'hand' && by.giant ? 'giant' : s;
    if (s === 'claw') return 'beast';
    if (s === 'stomp') return 'giant';
    if (s === 'swoop' || s === 'blitz') return by.figure && MELEE_PROP.has(by.figure.prop) && by.figure.prop !== 'shield' ? 'blade' : 'hand';
    return LUNGE.has(s) ? 'brute' : 'cast';
  }
  /* attack: { type, sig, move, domain, seed, by: { role, giant, flyer, id, who, figure, look } } */
  function styleOf(attack) {
    let style, said = null;
    if (attack.type === 'rebound') style = 'rebound';
    else if (attack.by && attack.by.role === 'troops') style = 'volley';
    else if (!attack.sig) { said = ordinary(attack.by || {}); style = FIGHTS.has(said.style) ? said.style === 'beast' ? 'claw' : plainBlow(attack.seed) : said.style; }
    else if ((said = LOOKS && attack.by && LOOKS.find(attack.by.who, attack.move))) style = said.style;
    else {
      const m = (attack.move || '').toLowerCase();
      const rule = RULES.find(r => r[1].test(m));
      style = rule ? rule[0] : BY_DOMAIN[attack.domain] || 'beam';
      // A physical-type move never fires a projectile just because of a word in its name.
      if ((attack.domain === 'melee' || attack.domain === 'physical') && !LUNGE.has(style) && style !== 'whip' && style !== 'quake' && !/vision|\bbeams?\b|\bblasts?\b|\bblaster|rifle|pistol|cannon|arrow|missile|breath/.test(m)) style = 'smash';
    }
    // One look per fighter for moves that are theirs (a saber keeps its colour), per attack otherwise.
    const own = attack.by && attack.by.id ? [...attack.by.id].reduce((a, ch) => a * 31 + ch.charCodeAt(0) | 0, 7) : attack.seed;
    if (said) return { style, color: said.color || (attack.sig ? tint(style, attack.move || '', own) : COLOR[style]), lunge: LUNGE.has(style) && !said.rain, impact: IMPACT[style] || 'burst', recoil: LUNGE.has(style) ? 0 : RECOIL[style] || 0,
      pose: said.pose || POSE[style] || 'both', rain: said.rain && RAIN[style] ? 1 : 0, shape: said.shape || '', sky: said.sky || 0, finish: said.finish || '' };
    return { style, pose: POSE[style] || 'both', rain: attack.sig && RAIN[style] && !LUNGE.has(style) && RAINS.test(attack.move || '') ? 1 : 0, sky: 0, finish: '', color: attack.sig ? tint(style, attack.move || '', own) : COLOR[style], lunge: LUNGE.has(style), impact: IMPACT[style] || 'burst', recoil: LUNGE.has(style) ? 0 : RECOIL[style] || 0 };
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

  // A streak of light: bright at the head, thin and clear at the tail.
  function streak(c, x, y, ang, len, w, col) {
    c.save(); c.translate(x, y); c.rotate(ang);
    c.fillStyle = col; c.beginPath(); c.moveTo(w, 0); c.quadraticCurveTo(w * .4, w, -len * .3, w * .45); c.lineTo(-len, 0); c.lineTo(-len * .3, -w * .45); c.quadraticCurveTo(w * .4, -w, w, 0); c.fill();
    c.restore();
  }
  function glow(c, x, y, r, col, alpha) {
    if (r <= 0 || alpha <= 0) return;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,0)');
    const was = c.globalAlpha; c.globalAlpha = alpha; c.fillStyle = g; dot(c, x, y, r); c.globalAlpha = was;
  }
  // The path of a weapon: a crescent, thick where the blade is and thin where it came from.
  function crescent(c, x, y, r, from, to, width, col, alpha) {
    const N = 14, ring = (w, k0) => {
      c.beginPath();
      for (let i = 0; i <= N; i++) { const q = i / N, a = lerp(from, to, q), rr = r + w * q; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
      for (let i = N; i >= 0; i--) { const q = i / N, a = lerp(from, to, q), rr = r - w * k0 * q; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
      c.closePath(); c.fill();
    };
    c.globalAlpha = alpha * .8; c.fillStyle = col; ring(width, .8);
    c.globalAlpha = alpha; c.fillStyle = '#fff'; ring(width * .45, .5);
  }
  // Power gathering in the hand: motes pulled inward and a core that swells, gone at the release.
  function gather(c, x, y, u, t, seed, col, power) {
    if (u < RELEASE) {
      const g = u / RELEASE;
      glow(c, x, y, (14 + 34 * g) * power, col, .7 * g);
      for (let j = 0; j < 9; j++) {
        const q = (g * 1.6 + hash(seed + j)) % 1, a = hash(seed + j * 5) * 6.283 + q * 2, d = (1 - q) * 46;
        c.globalAlpha = q * .9; c.fillStyle = j % 3 ? col : '#fff'; dot(c, x + Math.cos(a) * d, y + Math.sin(a) * d, 1.5 + q * 2);
      }
      c.globalAlpha = 1; c.fillStyle = '#fff'; dot(c, x, y, (2 + 7 * g + Math.sin(t * 50) * .8) * power);
    } else if (u < RELEASE + .14) {
      const g = (u - RELEASE) / .14;
      c.globalAlpha = 1 - g; c.strokeStyle = col; c.lineWidth = 5 * (1 - g) + 1; c.beginPath(); c.arc(x, y, (12 + 34 * easeOut(g)) * power, 0, 7); c.stroke();
    }
  }
  const PALETTE = { ice: ['#dff7ff', '#8fdcff', '#3f9fe0'], rock: ['#d9b98a', '#9a744a', '#5c4128'] };
  // One spike out of the ground: a lit face, a dark face and a bright tip.
  function spike(c, x, y, h, w, lean, pal, alpha) {
    if (h < 2) return;
    const tx = x + lean * h, ty = y - h, mx = x + lean * h * .25 + w * .12;
    c.globalAlpha = alpha;
    c.fillStyle = pal[2]; c.beginPath(); c.moveTo(x - w, y); c.lineTo(tx, ty); c.lineTo(x + w, y); c.lineTo(x, y + w * .45); c.fill();
    c.fillStyle = pal[1]; c.beginPath(); c.moveTo(x - w, y); c.lineTo(tx, ty); c.lineTo(mx, y + w * .4); c.fill();
    c.fillStyle = pal[0]; c.beginPath(); c.moveTo(lerp(x - w, tx, .55), lerp(y, ty, .55)); c.lineTo(tx, ty); c.lineTo(lerp(mx, tx, .5), lerp(y, ty, .5)); c.fill();
  }
  /* Spikes bursting out of the ground from the attacker to the target, each bigger than the last,
   * with a cluster round the target. o: { x0, y0, x1, y1, front (0..1), melt (0..1), cluster (0..1),
   * seed, power, pal, rows, rT } */
  function erupt(c, o) {
    const dx = o.x1 - o.x0, dy = o.y1 - o.y0, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len, list = [];
    const pop = q => q <= 0 ? 0 : q < 1 ? 1.25 * easeOut(q) : 1.25 - .25 * Math.min(1, (q - 1) * 2);
    for (let i = 0; i < o.rows; i++) {
      const q = (i + .5) / o.rows, up = pop((o.front * 1.12 - q) * 9);
      if (!up) continue;
      const size = lerp(.3, 1, q) * o.power;
      for (const side of [0, -1, 1]) {
        if (side && q < .15) continue;
        const j = i * 3 + side + 1, off = side * (7 + q * 30) * (.7 + hash(o.seed + j * 5) * .6) + (hash(o.seed + j) - .5) * 14;
        const h = (side ? 30 : 58) * size * (.8 + hash(o.seed + j * 7) * .45) * up * (1 - o.melt);
        list.push([o.x0 + dx * q * .93 + nx * off, o.y0 + dy * q * .93 + ny * off * .6, h, (side ? 11 : 17) * (.5 + size * .5), (dx / len) * (.15 + hash(o.seed + j * 17) * .4) + side * nx * .4]);
      }
    }
    if (o.cluster > 0) for (let j = 0; j < 9; j++) {
      const a = j / 9 * 6.283 + hash(o.seed + j * 11) * .5, r = o.rT * (1.05 + hash(o.seed + j * 3) * .4), front = Math.sin(a) > 0;
      const h = (front ? 34 : 78) * o.power * (.75 + hash(o.seed + j * 13) * .5) * pop(o.cluster * 1.6) * (1 - o.melt);
      list.push([o.x1 + Math.cos(a) * r, o.y1 + Math.sin(a) * r * .45, h, 17 * (.6 + o.power * .4), Math.cos(a) * .45]);
    }
    list.sort((p, q) => p[1] - q[1]);
    for (const p of list) spike(c, p[0], p[1], p[2], p[3], p[4], o.pal, 1 - o.melt * .5);
  }

  // One shot of a barrage, pointing the way it flies.
  function shot(c, kind, x, y, dir, r, col, t, j) {
    const ink = '#1c1c24';
    if (kind === 'rocket') for (let q = 1; q < 7; q++) { c.globalAlpha = .4 * (1 - q / 7); c.fillStyle = q < 3 ? '#ffd06a' : '#c9c9c9'; dot(c, x - Math.cos(dir) * q * 8, y - Math.sin(dir) * q * 8, 3 + q * .9); }
    if (kind === 'fireball') { glow(c, x, y, r * 3, col, .5); for (let q = 0; q < 3; q++) { c.globalAlpha = .75; streak(c, x, y, dir + Math.sin(t * 24 + q * 2 + j) * .16, r * (4.6 - q), r * (1 - q * .22), q % 2 ? '#ffd06a' : col); } }
    if (kind === 'comet') { glow(c, x, y, r * 2.4, col, .6); c.globalAlpha = .85; streak(c, x, y, dir, r * 5, r * .8, col); }
    if (kind === 'tracer') { c.globalAlpha = .95; streak(c, x, y, dir, 44, 3.2, col); }
    if (kind === 'ball') { c.globalAlpha = .28; streak(c, x, y, dir, r * 3.4, r * .9, col); }
    c.globalAlpha = 1; c.save(); c.translate(x, y); c.rotate(dir); c.lineJoin = 'round';
    switch (kind) {
      case 'ball': c.rotate(t * 14 + j); c.fillStyle = col; dot(c, 0, 0, r); c.strokeStyle = '#2b1d10'; c.lineWidth = 1.5; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); line(c, -r, 0, r, 0); line(c, 0, -r, 0, r); break;
      case 'disc': c.rotate(t * 20 + j); c.fillStyle = col; c.strokeStyle = ink; c.lineWidth = 1.6; c.beginPath(); c.roundRect(-r * .65, -r * .95, r * 1.3, r * 1.9, r * .25); c.fill(); c.stroke(); c.fillStyle = '#fff'; dot(c, 0, 0, r * .3); break;
      case 'arrow': c.strokeStyle = '#8a5a30'; c.lineWidth = 2.6; line(c, -26, 0, 0, 0); c.fillStyle = col; c.beginPath(); c.moveTo(9, 0); c.lineTo(-3, -5); c.lineTo(-3, 5); c.fill(); c.strokeStyle = col; c.lineWidth = 2; for (const s of [-1, 1]) line(c, -20, 0, -28, s * 5); break;
      case 'rocket': c.fillStyle = '#eef1f5'; c.strokeStyle = ink; c.lineWidth = 1.5; c.beginPath(); c.moveTo(10, 0); c.lineTo(4, -4); c.lineTo(-9, -4); c.lineTo(-9, 4); c.lineTo(4, 4); c.closePath(); c.fill(); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(10, 0); c.lineTo(4, -4); c.lineTo(4, 4); c.fill(); c.fillRect(-10, -7, 4, 14); break;
      case 'shard': c.fillStyle = col; c.beginPath(); c.moveTo(r * 1.9, 0); c.lineTo(-r * 1.2, -r * .55); c.lineTo(-r * 1.6, 0); c.lineTo(-r * 1.2, r * .55); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(r * 1.9, 0); c.lineTo(-r * 1.2, -r * .55); c.lineTo(-r * .9, 0); c.fill(); break;
      case 'drop': c.fillStyle = col; c.beginPath(); c.moveTo(-r * 2.2, 0); c.quadraticCurveTo(0, -r, r * .6, -r * .5); c.quadraticCurveTo(r * 1.2, 0, r * .6, r * .5); c.quadraticCurveTo(0, r, -r * 2.2, 0); c.fill(); c.fillStyle = '#fff'; dot(c, r * .3, -r * .2, r * .22); break;
      case 'rock': c.rotate(t * 5 + j); c.fillStyle = '#8a6a44'; c.strokeStyle = '#2b1d10'; c.lineWidth = 1.6; c.beginPath(); for (let q = 0; q < 7; q++) { const a = q * .898, rr = r * (.95 + hash(j * 9 + q) * .5); c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#c9a36a'; dot(c, -r * .3, -r * .35, r * .3); break;
      case 'sword': c.fillStyle = col; c.strokeStyle = ink; c.lineWidth = 1.2; c.beginPath(); c.moveTo(16, 0); c.lineTo(9, -3.4); c.lineTo(-10, -3.4); c.lineTo(-10, 3.4); c.lineTo(9, 3.4); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#5c4630'; c.fillRect(-13, -7, 3.4, 14); c.fillRect(-21, -2, 8, 4); break;
      case 'egg': c.rotate(t * 9 + j); c.fillStyle = '#fffdf0'; c.strokeStyle = ink; c.lineWidth = 1.5; c.beginPath(); c.ellipse(0, 0, r * 1.25, r * .95, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#5bbf5a'; dot(c, r * .45, -r * .2, r * .3); dot(c, -r * .4, r * .3, r * .26); dot(c, -r * .3, -r * .45, r * .2); break;
      case 'fruit': {
        // Cherry, orange, apple, melon, in turn.
        const [skin, two] = [['#e8303a', 1], ['#ff9a2e', 0], ['#e8303a', 0], ['#5bbf5a', 0]][j % 4]; c.rotate(Math.sin(t * 8 + j) * .6); c.strokeStyle = '#3f7a35'; c.lineWidth = 2; line(c, 0, -r * .5, r * .5, -r * 1.7); if (two) line(c, r * .9, -r * .3, r * .5, -r * 1.7);
        c.fillStyle = skin; c.strokeStyle = ink; c.lineWidth = 1.4; for (const x0 of two ? [-r * .4, r * .9] : [0]) { c.beginPath(); c.arc(x0, 0, r * (two ? .7 : 1), 0, 7); c.fill(); c.stroke(); } c.fillStyle = '#fff'; dot(c, -r * .45, -r * .3, r * .2); break;
      }
      case 'turnip': c.rotate(t * 7 + j); c.fillStyle = '#5bbf5a'; for (const a of [-.5, 0, .5]) { c.beginPath(); c.ellipse(Math.sin(a) * r, -r * 1.35, r * .28, r * .75, a, 0, 7); c.fill(); } c.fillStyle = '#fff'; c.strokeStyle = ink; c.lineWidth = 1.5; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke(); c.fillStyle = ink; dot(c, -r * .3, -r * .1, 1.3); dot(c, r * .3, -r * .1, 1.3); break;
      case 'needle': c.strokeStyle = '#8fa3b8'; c.lineWidth = 3; line(c, -16, 0, 9, 0); c.strokeStyle = '#fff'; c.lineWidth = 1.3; line(c, -16, 0, 11, 0); break;
      case 'petal': c.rotate(Math.sin(t * 9 + j * 2) * .8); c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, r * 1.2, r * .5, 0, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.2; line(c, -r, 0, r, 0); break;
      case 'comet': case 'fireball': c.fillStyle = '#fff'; dot(c, 0, 0, r * .55); break;
      default: c.fillStyle = '#fff'; dot(c, 0, 0, 2);
    }
    c.restore();
  }
  function drawRain(c, fx) {
    const { style, color: col, u, t, ax, ay, bx, by, seed, rA, rT } = fx, kind = fx.shape || RAIN[style], byHand = /^(ball|disc|arrow|egg|fruit|turnip|needle)$/.test(kind), footT = fx.footT || rT, dir = bx < ax ? -1 : 1, r = (kind === 'ball' ? 9.5 : kind === 'rock' || kind === 'shard' ? 11 : 8) * clamp(fx.power, .85, 1.25);
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    if (!byHand && u < .5) glow(c, ax, ay, (12 + 20 * clamp(u / RAIN_FIRST, 0, 1) + Math.sin(t * 40) * 3), col, .6 * clamp((.5 - u) / .1, 0, 1));
    // Out of the sky comes a downpour: two more fall round the target for each one that counts.
    if (fx.sky && kind !== 'bolt') for (let j = 0; j < RAIN_SHOTS * 2; j++) {
      const q = (u - RAIN_FIRST - j * RAIN_GAP / 2) / RAIN_FLIGHT; if (q <= 0 || q >= 1.3) continue;
      const ex = bx + (hash(seed + j * 19) - .5) * 190, ey = by + footT * (.7 + hash(seed + j * 23) * .5), sx = ex - dir * 90, sy = by - 300, v = Math.min(1, q);
      if (q < 1) shot(c, kind, lerp(sx, ex, v), lerp(sy, ey, v), Math.atan2(ey - sy, ex - sx), r * (.8 + hash(seed + j) * .5), col, t, j + 40);
      else { c.globalAlpha = 1 - (q - 1) / .3; c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.ellipse(ex, ey, 6 + 40 * (q - 1), 3 + 14 * (q - 1), 0, 0, 7); c.stroke(); }
    }
    rainShots.forEach(([off, on], j) => {
      const last = j === RAIN_SHOTS - 1, q = (u - off) / (on - off); if (q <= 0) return;
      // They come down all over the target; the last one is dead centre.
      const ex = last ? bx : bx + (hash(seed + j * 7) - .5) * rT * 2.2, ey = last ? by : by + (hash(seed + j * 11) - .62) * footT * 1.1;
      if (kind === 'bolt') {
        const v = (u - on + .03) / .08; if (v < 0 || v > 1) return;
        const x0 = ex - dir * (30 + hash(seed + j) * 60), flick = Math.floor(t * 30), pts = jagged(x0, by - 420, ex, last ? by : by + footT, seed + j * 31 + flick, 20, 9); glowLine(c, pts, col, 3.6 * (1 - v * .6)); glowLine(c, jagged(pts[4][0], pts[4][1], pts[4][0] + (j % 2 ? 46 : -46), pts[4][1] + 60, seed + j + flick, 9, 4), col, 1.5);
        glow(c, ex, last ? by : by + footT, 30, col, .8 * (1 - v)); return;
      }
      // From above they fall straight; from the hand they go up and over. Bullets fly flat.
      const sx = fx.sky ? ex - dir * (70 + hash(seed + j) * 60) : ax + dir * rA * .5, sy = fx.sky ? by - 260 - hash(seed + j * 3) * 60 : ay, high = fx.sky ? 0 : kind === 'tracer' ? 4 : 62 + hash(seed + j * 5) * 46;
      const at = v => [lerp(sx, ex, v), lerp(sy, ey, v) - Math.sin(v * Math.PI) * high];
      if (q < 1) {
        const p = at(q), b = at(Math.max(0, q - .06));
        shot(c, kind, p[0], p[1], Math.atan2(p[1] - b[1], p[0] - b[0]), r, col, t, j);
        if (kind === 'tracer' && q < .3) { c.globalAlpha = 1; c.fillStyle = '#fff6c9'; star(c, sx + dir * 12, sy, 6 + 12 * (1 - q / .3), 5, j * 1.7); }
      } else {
        // Each one leaves its mark: a puff, and a ball or a stone bounces off.
        const v = (u - on) / .13; if (v > 1) return;
        c.globalAlpha = (1 - v) * .8; c.strokeStyle = kind === 'ball' ? '#fff' : col; c.lineWidth = 3 * (1 - v) + .6; c.beginPath(); c.arc(ex, ey, 5 + 17 * easeOut(v), 0, 7); c.stroke();
        for (let i = 0; i < 4; i++) { const a = hash(seed + j * 13 + i) * 6.283, d = 8 + 20 * easeOut(v); c.lineWidth = 2; line(c, ex + Math.cos(a) * d * .7, ey + Math.sin(a) * d * .7, ex + Math.cos(a) * d, ey + Math.sin(a) * d); }
        if (kind === 'rocket' || kind === 'fireball') { c.fillStyle = '#ff7a1a'; c.globalAlpha = .7 * (1 - v); dot(c, ex, ey, 14 * easeOut(v)); c.fillStyle = '#ffe9a8'; dot(c, ex, ey, 8 * (1 - v)); }
        if ((kind === 'ball' || kind === 'rock') && !last) { const w = hash(seed + j * 17) < .5 ? -1 : 1; c.globalAlpha = 1 - v * v; shot(c, kind, ex + w * 46 * v, ey - 34 * v + 66 * v * v, 0, r * (kind === 'rock' ? .6 : 1), col, t, j); }
      }
    });
    c.restore();
  }

  /* fx: { style, color, rain, sky, u (0..1 over the attack), k (0..1 from the release to the landing), t, ax, ay, bx, by,
   *       power, seed, rA, rT, big, footA, footT (how far the feet are below ax/ay and bx/by), air (no ground here) } */
  function draw(c, fx) {
    const { style, color: col, u, k, t, ax, ay, bx, by, power, seed, rA, rT } = fx;
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
    const P = q => [ax + dx * q, ay + dy * q];
    const ang = Math.atan2(dy, dx);
    const footA = fx.footA || 0, footT = fx.footT || 0;
    if (fx.rain && RAIN[style]) { drawRain(c, fx); return; }
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    if (GATHER.has(style)) gather(c, ax + ux * rA * .9, ay + uy * rA * .9, u, t, seed, col, Math.min(1.4, power));
    switch (style) {
      case 'lightning': {
        if (u < .22) { c.globalAlpha = u / .22; c.fillStyle = col; dot(c, ax, ay, rA + 6 + hash(seed + Math.floor(t * 40)) * 8); }
        else if (u < .78) {
          const flick = Math.floor(t * 28), sky = fx.sky || /thunder|storm|god/i.test(fx.move || '');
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
        if (!fx.air) {
          erupt(c, { x0: ax + ux * rA, y0: ay + footA, x1: bx, y1: by + footT, front: k, cluster: clamp((u - .5) / .12, 0, 1), melt: clamp((u - .84) / .16, 0, 1), seed, power: clamp(power, .8, 1.5), pal: PALETTE.ice, rows: 19, rT });
          break;
        }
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
        const g = style === 'stomp' ? clamp((u - .45) / .3, 0, 1) : k;
        if (g > 0 && u < .95) {
          const sx = style === 'stomp' ? bx - ux * 30 : ax + ux * rA, sy = style === 'stomp' ? by - uy * 30 + footT : ay + uy * rA + footA;
          const ex = lerp(sx, bx, g), ey = lerp(sy, by + footT, g);
          const pts = jagged(sx, sy, ex, ey, seed, 14, Math.max(2, Math.round(10 * g)));
          c.globalAlpha = .85; c.strokeStyle = '#2b1d10'; c.lineWidth = 7; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
          c.strokeStyle = col; c.lineWidth = 2; c.stroke();
          erupt(c, { x0: sx, y0: sy, x1: bx, y1: by + footT, front: g, cluster: clamp((u - .5) / .12, 0, 1), melt: clamp((u - .8) / .15, 0, 1), seed, power: clamp(power, .7, 1.5) * (style === 'stomp' ? .6 : .9), pal: PALETTE.rock, rows: style === 'stomp' ? 3 : 17, rT });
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
          if (style === 'fire') {
            // A stretched fireball: tongues of flame that lag behind the head.
            const h0 = pos(kk), h1 = pos(Math.max(0, kk - .04)), dir = Math.atan2(h0[1] - h1[1], h0[0] - h1[0]);
            glow(c, h0[0], h0[1], 52 * power, col, .55);
            for (let j = 0; j < 5; j++) { const wag = Math.sin(t * 26 + j * 1.9) * .16; c.globalAlpha = .75 - j * .1; streak(c, h0[0], h0[1], dir + wag + (j - 2) * .09, (62 + hash(seed + j) * 46) * power, (13 - j * 1.6) * power, j % 2 ? '#ffd06a' : col); }
          }
          for (let j = 1; j < 12; j++) {
            const q = Math.max(0, kk - j * .028), p = pos(q); c.globalAlpha = (1 - j / 12) * .55;
            c.fillStyle = style === 'missile' ? '#c9c9c9' : j < 4 ? '#ffe08a' : col; dot(c, p[0] + (hash(seed + j + m * 40) - .5) * 9, p[1] + (hash(seed + j + m * 40 + 7) - .5) * 9, (style === 'missile' ? 4 + j * .7 : 13 - j) * power * .8);
          }
          const head = pos(kk); c.globalAlpha = 1;
          if (style === 'missile') { c.fillStyle = '#eee'; c.strokeStyle = col; c.lineWidth = 5; const back = pos(Math.max(0, kk - .03)); line(c, back[0], back[1], head[0], head[1]); dot(c, head[0], head[1], 4); }
          else {
            const back = pos(Math.max(0, kk - .04)), dir = Math.atan2(head[1] - back[1], head[0] - back[0]);
            for (const [r, colour] of [[14, col], [8, '#fff6c9']]) { c.fillStyle = colour; c.beginPath(); c.ellipse(head[0], head[1], r * power * 1.45, r * power * .85, dir, 0, 7); c.fill(); }
          }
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
      case 'gun': case 'volley': case 'arrow': {
        const arrow = style === 'arrow', shots = style === 'volley' ? 12 : arrow ? 3 : 5;
        for (let j = 0; j < shots; j++) {
          const q = clamp(k * 1.5 - j * (style === 'volley' ? hash(seed * 7 + j) * .04 + .02 : .1), 0, 1); if (!q || q >= 1) continue;
          const spread = style !== 'volley' ? (hash(seed * 3 + j) - .5) * 26 : 0;
          const sx = style === 'volley' ? ax + (hash(seed + j * 3) - .5) * 150 : ax + ux * rA, sy = style === 'volley' ? ay + (hash(seed + j * 3 + 1) - .5) * 150 : ay + uy * rA;
          const ex = bx + nx * spread, ey = by + ny * spread, lift = arrow ? Math.sin(q * Math.PI) * 30 : 0, tl = arrow ? .1 : .07;
          const x = lerp(sx, ex, q), y = lerp(sy, ey, q) - lift;
          c.globalAlpha = .95;
          if (style === 'gun' && !arrow) {
            streak(c, x, y, Math.atan2(ey - sy, ex - sx), 54, 3.4, col); c.fillStyle = '#fff'; dot(c, x, y, 2.2);
            if (q < .16) { const f = 1 - q / .16; glow(c, sx + ux * 8, sy + uy * 8, 40, '#fff1a8', .8 * f); c.globalAlpha = 1; c.fillStyle = '#fff6c9'; star(c, sx + ux * 10, sy + uy * 10, 8 + 14 * f, 5, j * 1.7); }
          } else {
            const q0 = Math.max(0, q - tl), x0 = lerp(sx, ex, q0), y0 = lerp(sy, ey, q0) - (arrow ? Math.sin(q0 * Math.PI) * 30 : 0);
            c.strokeStyle = arrow ? '#8a5a30' : col; c.lineWidth = arrow ? 3 : 2.6; line(c, x0, y0, x, y);
            if (arrow) { const a = Math.atan2(y - y0, x - x0); c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(9, 0); c.lineTo(-3, -5); c.lineTo(-3, 5); c.fill(); c.restore(); c.strokeStyle = col; for (const s of [-1, 1]) line(c, x0, y0, x0 - Math.cos(a + s * .5) * 9, y0 - Math.sin(a + s * .5) * 9); }
          }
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
            // The blade sweeps through: the head of the crescent leads and the tail catches up.
            const lead = easeOut(clamp(s / .55, 0, 1)), tail = clamp((s - .35) / .65, 0, 1);
            crescent(c, bx, by, r, lerp(from, to, tail), lerp(from, to, lead), (style === 'saber' ? 13 : style === 'claw' ? 6 : fx.big ? 17 : 10) * power, col, 1 - s * s);
          }
        });
        if (style === 'spin' && u > .1 && u < .6) for (let j = 0; j < 3; j++) { c.globalAlpha = .6; c.strokeStyle = col; c.lineWidth = 4; const a0 = t * 26 + j * 2.1; c.beginPath(); c.arc(fx.px, fx.py, rA + 6, a0, a0 + 1.3); c.stroke(); }
        if (style === 'saber' && u > .1 && u < .75) { const a0 = ang + Math.sin(t * 22) * 1.1; glowLine(c, [[fx.px + Math.cos(a0) * rA * .6, fx.py + Math.sin(a0) * rA * .6], [fx.px + Math.cos(a0) * (rA + 34), fx.py + Math.sin(a0) * (rA + 34)]], col, 3.5); }
        if (style === 'swoop' && u > .12 && u < .55) { c.globalAlpha = .5; c.strokeStyle = col; c.lineWidth = 3; for (const s of [-1, 1]) line(c, fx.px + nx * 14 * s, fx.py + ny * 14 * s, fx.px + nx * 14 * s - ux * 46, fx.py + ny * 14 * s - uy * 46); }
        break;
      }
      case 'throw': case 'ball': {
        // Out in an arc, spinning, and a thrown weapon comes back to the hand.
        const home = u > .55 && style === 'throw', q = home ? clamp((u - .6) / .36, 0, 1) : k; if (!q || (q >= 1 && (home || style === 'ball'))) break;
        const g = home ? 1 - q : q, bend = Math.sin(g * Math.PI), at = v => { const p = P(v); return [p[0], p[1] - Math.sin(v * Math.PI) * (style === 'ball' ? 88 : home ? -26 : 34)]; }, p = at(g), r = (style === 'ball' ? 11 : 12) * Math.min(1.5, power + .2);
        for (let j = 1; j < 8; j++) { const b = at(clamp(g - (home ? -1 : 1) * j * .025, 0, 1)); c.globalAlpha = .4 * (1 - j / 8); c.fillStyle = col; dot(c, b[0], b[1], r * (1 - j * .09)); }
        c.save(); c.globalAlpha = 1; c.translate(p[0], p[1]); c.rotate(t * 22 * (ux < 0 ? -1 : 1));
        if (style === 'ball') { c.fillStyle = col; dot(c, 0, 0, r); c.strokeStyle = '#2b1d10'; c.lineWidth = 1.6; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); line(c, -r, 0, r, 0); line(c, 0, -r, 0, r); c.beginPath(); c.arc(-r * 1.2, 0, r, -.8, .8); c.stroke(); c.beginPath(); c.arc(r * 1.2, 0, r, 2.34, 3.94); c.stroke(); }
        else { c.fillStyle = '#1d2430'; dot(c, 0, 0, r * 1.18); c.fillStyle = col; dot(c, 0, 0, r); c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.arc(0, 0, r * .62, 0, 4.4); c.stroke(); }
        c.restore(); void bend;
        break;
      }
      case 'portal': {
        // A ring of sparks opens by the caster, another over the target, and the blow comes out of the second.
        for (const [x, y, s0, R0] of [[ax + ux * (rA + 24), ay, .08, 30], [bx - ux * 6, by - rT - 74, .26, 40]]) {
          const g = clamp((u - s0) / .16, 0, 1) * clamp((.92 - u) / .12, 0, 1); if (!g) continue;
          const R = R0 * g * Math.min(1.3, power + .2); c.save(); c.translate(x, y); c.scale(y === ay ? .45 : 1, y === ay ? 1 : .42);
          c.globalAlpha = .75; c.fillStyle = '#160c2a'; dot(c, 0, 0, R); c.globalAlpha = 1; c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, R, 0, 7); c.stroke();
          for (let j = 0; j < 14; j++) { const a = j * .449 + t * 9, l = 6 + hash(seed + j + Math.floor(t * 24)) * 13; c.lineWidth = 2; c.strokeStyle = j % 2 ? '#fff2c0' : col; line(c, Math.cos(a) * R, Math.sin(a) * R, Math.cos(a + .35) * (R + l), Math.sin(a + .35) * (R + l)); }
          c.restore();
        }
        const f = clamp((u - .42) / .13, 0, 1); if (f && u < .8) { const y0 = by - rT - 74; glowLine(c, [[bx - ux * 6, y0], [bx, lerp(y0, by, f)]], col, 7 * power * clamp((.8 - u) / .2, 0, 1) + 1); }
        break;
      }
      case 'construct': {
        // A fist of hard light, on a stream from the hand.
        if (u < .1 || u > .86) break;
        const g = easeInOut(clamp((u - .16) / .39, 0, 1)), p = P(g * .94), fade = clamp((.86 - u) / .16, 0, 1), r = (17 + 12 * g) * Math.min(1.5, power + .2);
        c.globalAlpha = .4 * fade; c.strokeStyle = col; c.lineWidth = 10; line(c, ax, ay, p[0], p[1]); c.globalAlpha = .9 * fade; c.strokeStyle = '#fff'; c.lineWidth = 2; line(c, ax, ay, p[0], p[1]);
        c.save(); c.translate(p[0], p[1]); c.rotate(ang); if (ux < 0) c.scale(1, -1); glow(c, 0, 0, r * 2.1, col, .5 * fade);
        c.globalAlpha = .85 * fade; c.fillStyle = col; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.roundRect(-r, -r * .85, r * 1.7, r * 1.7, r * .4); c.fill(); c.stroke();
        for (let j = 0; j < 4; j++) { c.beginPath(); c.roundRect(r * .3, -r * .85 + j * r * .43, r * .75, r * .4, r * .18); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(-r * .3, r * .2, r * .95, r * .42, r * .2); c.fill(); c.stroke();
        c.restore(); break;
      }
      case 'web': {
        if (u < RELEASE || u > .95) break;
        const g = easeOut(k), p = P(g), fade = clamp((.95 - u) / .2, 0, 1); c.globalAlpha = .95 * fade; c.strokeStyle = col;
        for (const s of [-1, 0, 1]) { c.lineWidth = s ? 1.6 : 3; c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo((ax + p[0]) / 2 + nx * s * 16, (ay + p[1]) / 2 + ny * s * 16, p[0] + nx * s * 12 * g, p[1] + ny * s * 12 * g); c.stroke(); }
        if (k >= 1) { const R = (rT + 20) * easeOut(clamp((u - .55) / .1, 0, 1)); c.lineWidth = 2; for (let j = 0; j < 8; j++) { const a = j * .785 + .2; line(c, bx, by, bx + Math.cos(a) * R, by + Math.sin(a) * R * 1.15); }
          for (const q of [.45, .75, 1]) { c.beginPath(); for (let j = 0; j <= 8; j++) { const a = j * .785 + .2; c.lineTo(bx + Math.cos(a) * R * q, by + Math.sin(a) * R * 1.15 * q); } c.stroke(); } }
        break;
      }
      case 'vines': {
        // Stems break out of the ground round the target and close on it.
        if (u < RELEASE || u > .96) break;
        const g = clamp((u - RELEASE) / .3, 0, 1), fade = clamp((.96 - u) / .16, 0, 1), y0 = by + footT;
        for (let j = 0; j < 7; j++) {
          const side = j % 2 ? 1 : -1, x0 = bx + side * (rT * .6 + hash(seed + j) * 34), h = (rT * 1.5 + 34 + hash(seed + j * 3) * 34) * easeOut(clamp(g * 1.3 - j * .05, 0, 1)); if (h < 3) continue;
          const x1 = x0 + side * 26, x2 = bx - side * (6 + hash(seed + j * 5) * 16);
          for (const [w, colour] of [[10, '#1c2f16'], [6, col]]) { c.globalAlpha = fade; c.strokeStyle = colour; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x1, y0 - h * .7, lerp(x0, x2, g), y0 - h); c.stroke(); }
          for (let l = 1; l < 4; l++) { const q = l / 4, lx = lerp(x0, x1, q * .8), ly = y0 - h * q * .85; c.fillStyle = l % 2 ? col : '#a6e08a'; c.beginPath(); c.ellipse(lx + side * 7, ly, 8, 3.6, side * -.6, 0, 7); c.fill(); }
        }
        break;
      }
      case 'wave': {
        // Gathered between the hands, then a river of light with a round head.
        if (u < RELEASE || u > .9) break;
        const g = easeOut(k), head = P(g), fade = clamp((.9 - u) / .18, 0, 1), w = 15 * power * (.85 + .15 * Math.sin(t * 50)) * fade;
        c.globalAlpha = .3; c.strokeStyle = col; c.lineWidth = w * 3; line(c, ax, ay, head[0], head[1]); c.globalAlpha = .85; c.lineWidth = w * 1.8; line(c, ax, ay, head[0], head[1]);
        c.globalAlpha = 1; c.strokeStyle = '#fff'; c.lineWidth = w * .8; line(c, ax, ay, head[0], head[1]); glow(c, head[0], head[1], w * 3.4, col, .8 * fade); c.fillStyle = '#fff'; dot(c, head[0], head[1], w * 1.15);
        for (let j = 0; j < 4; j++) { const q = (t * 3 + j / 4) % 1 * g, p = P(q); c.globalAlpha = .7 * fade; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.ellipse(p[0], p[1], w * .5, w * 1.5, ang, 0, 7); c.stroke(); }
        break;
      }
      case 'orb': {
        // Raised overhead, growing, then thrown; or, aimed, grown at the end of the arm.
        if (u > .56) break;
        const aimed = fx.pose === 'aim' || fx.pose === 'palm', out = aimed ? (ux < 0 ? -1 : 1) * rA * 1.5 : 0;
        const grow = easeOut(clamp(u / .34, 0, 1)), q = easeInOut(clamp((u - .34) / .21, 0, 1)), r = (10 + (aimed ? 16 : 26) * grow) * Math.min(1.5, power + .1), x = lerp(ax + out, bx, q), y = lerp(ay, by, q) - (1 - q) * r * .6;
        glow(c, x, y, r * 2.2, col, .7); c.globalAlpha = .95; c.fillStyle = col; dot(c, x, y, r); c.globalAlpha = .9; c.fillStyle = '#fff'; dot(c, x - r * .15, y - r * .15, r * .6);
        c.strokeStyle = '#fff'; c.lineWidth = 2; for (let j = 0; j < 5; j++) { const a = j * 1.257 + t * 7; c.globalAlpha = .8; c.beginPath(); c.arc(x, y, r * (1.1 + .08 * j), a, a + .8); c.stroke(); }
        break;
      }
      case 'arc': {
        // A cut that leaves the blade and flies.
        if (!k || u > .62) break;
        const g = easeInOut(k), p = P(g), r = (30 + 22 * g) * power; c.save(); c.translate(p[0], p[1]); c.rotate(ang);
        for (let j = 3; j >= 0; j--) { c.globalAlpha = j ? .16 * (4 - j) : 1; c.fillStyle = j ? col : '#fff'; c.beginPath(); c.arc(-r * .5 - j * 12, 0, r, -1.1, 1.1); c.quadraticCurveTo(-r * .1 - j * 12, 0, -r * .5 - j * 12 + r * Math.cos(1.1), -r * Math.sin(1.1)); c.fill(); if (!j) { c.strokeStyle = col; c.lineWidth = 3; c.stroke(); } }
        c.restore(); break;
      }
      case 'drain': {
        // The target's strength runs back to the attacker.
        if (u < .15 || u > .95) break;
        const g = clamp((u - .15) / .2, 0, 1) * clamp((.95 - u) / .15, 0, 1); glow(c, bx, by, rT * 1.7, col, .55 * g); glow(c, ax, ay, rA * (.8 + u), col, .5 * g);
        for (let j = 0; j < 26; j++) { const q = (t * 1.5 + j / 26) % 1, p = P(1 - q), w = Math.sin(q * 7 + j * 1.7) * 20 * Math.sin(q * Math.PI); c.globalAlpha = g * (.4 + .6 * q); c.fillStyle = j % 3 ? col : '#fff'; dot(c, p[0] + nx * w, p[1] + ny * w, 2.5 + 4 * (1 - q)); }
        break;
      }
      case 'notes': {
        for (let j = 0; j < 7; j++) {
          const q = clamp(k * 1.35 - j * .07, 0, 1); if (!q || q >= 1) continue; const p = P(q), x = p[0] + nx * Math.sin(q * 8 + j) * 26, y = p[1] + ny * Math.sin(q * 8 + j) * 26, s = 1 + q * .5;
          c.save(); c.translate(x, y); c.rotate(Math.sin(t * 7 + j) * .3); c.scale(s, s); c.globalAlpha = .95; for (const [w, colour] of [[5, '#1c1c24'], [2.2, j % 2 ? col : '#fff']]) { c.strokeStyle = c.fillStyle = colour; c.lineWidth = w; c.beginPath(); c.moveTo(5, 4); c.lineTo(5, -14); c.lineTo(13, -9); c.stroke(); c.beginPath(); c.ellipse(1, 5, 5 + w * .3, 3.6 + w * .3, -.4, 0, 7); c.fill(); } c.restore();
        }
        break;
      }
      case 'anvil': {
        // Straight out of a cartoon: something heavy, from very high up.
        if (u < .2 || u > .9) break;
        const q = clamp((u - .26) / .29, 0, 1), y = lerp(by - 520, by - rT * .7, q * q) - (u > .55 ? Math.abs(Math.sin((u - .55) * 16)) * 16 * (1 - (u - .55) / .35) : 0), s = Math.min(1.5, power + .3), fade = clamp((.9 - u) / .1, 0, 1);
        c.globalAlpha = .35 * q; c.fillStyle = '#000'; c.beginPath(); c.ellipse(bx, by + footT, 34 * q * s, 10 * q * s, 0, 0, 7); c.fill(); c.globalAlpha = fade; c.save(); c.translate(bx, y); c.scale(s, s);
        c.fillStyle = col; c.strokeStyle = '#1c1c24'; c.lineWidth = 3; c.beginPath(); for (const [px, py] of [[-34, -24], [26, -24], [26, -12], [12, -6], [10, 6], [20, 14], [20, 20], [-20, 20], [-20, 14], [-10, 6], [-12, -4], [-26, -12]]) c.lineTo(px, py); c.closePath(); c.fill(); c.stroke(); c.restore();
        break;
      }
      case 'backfire': {
        // Up goes the sign, and the target's own shotgun, aimed at the attacker, bends round and goes off in the target's face.
        const d = ux < 0 ? -1 : 1, up = clamp(u / .16, 0, 1) * clamp((1 - u) / .08, 0, 1), face = by - footT * .5;
        if (up > 0) {
          const w = 78, h = 44, sy = ay - 74 - 10 * easeOut(up) + Math.sin(t * 9) * 1.5; c.save(); c.globalAlpha = up; c.strokeStyle = '#6b4a2a'; c.lineWidth = 5; line(c, ax + d * 17, ay + 8, ax + d * 17, sy);
          c.translate(ax + d * 17, sy - h / 2); c.rotate(Math.sin(t * 7) * .04); c.fillStyle = '#ffd95a'; c.strokeStyle = '#1c1c24'; c.lineWidth = 3; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 4); c.fill(); c.stroke();
          c.fillStyle = '#1c1c24'; c.font = '900 17px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('DUCK', 0, -9); c.fillText('SEASON', 0, 10); c.restore();
        }
        const g = clamp((u - .14) / .12, 0, 1); if (!g || u > .95) break;
        const turn = easeInOut(clamp((u - .32) / .17, 0, 1)), boom = clamp((u - .55) / .4, 0, 1), hx = bx - d * rT * .55, hy = by - footT * .02;
        c.save(); c.globalAlpha = g * (u > .85 ? (.95 - u) / .1 : 1); c.lineCap = 'round';
        // The stock stays in the target's hands; only the barrel turns round.
        const tipX = lerp(hx - d * 50, bx - d * rT * .5, turn), tipY = lerp(hy - 6, face, turn), midX = hx - d * lerp(26, 44, turn), midY = lerp(hy - 3, face + 14, turn);
        for (const [lw, colour] of [[11, '#1c1c24'], [6.5, '#8d95a3']]) { c.strokeStyle = colour; c.lineWidth = lw; c.beginPath(); c.moveTo(hx, hy); c.quadraticCurveTo(midX, midY, tipX, tipY); c.stroke(); }
        for (const [lw, colour] of [[14, '#1c1c24'], [9, '#8a5a30']]) { c.strokeStyle = colour; c.lineWidth = lw; line(c, hx, hy, hx + d * 22, hy + 9); }
        if (boom) {
          // Petals of split barrel, a flash and a cloud of soot.
          c.strokeStyle = '#5b6370'; c.lineWidth = 3.5; for (const s of [-1.1, -.4, .4, 1.1]) line(c, tipX, tipY, tipX + d * Math.cos(s) * 11, tipY + Math.sin(s) * 11);
          if (boom < .35) { const f = 1 - boom / .35; c.globalAlpha = f; c.fillStyle = '#ffe08a'; star(c, tipX + d * 10, tipY, 34 + 20 * boom, 9, t * 5); c.fillStyle = '#fff'; star(c, tipX + d * 10, tipY, 20, 7, -t * 5); }
          for (let j = 0; j < 9; j++) { c.globalAlpha = .55 * (1 - boom); c.fillStyle = j % 3 ? '#2a2a2e' : '#77777f'; dot(c, bx + (hash(seed + j) - .5) * 52, face + (hash(seed + j + 9) - .5) * 34 - boom * 40, 8 + boom * 18); }
        }
        c.restore(); break;
      }
      case 'blitz': {
        // Too fast to follow: a zigzag of light through the target, hit after hit.
        if (u < .16 || u > .85) break;
        const tick = Math.floor(t * 26), g = clamp((u - .16) / .3, 0, 1); glowLine(c, jagged(fx.hx === undefined ? ax : fx.hx, fx.hy === undefined ? ay : fx.hy, lerp(ax, bx, g), lerp(ay, by, g), seed + tick, 16, 7), col, 3 * power);
        if (u > .4) for (let j = 0; j < 4; j++) { const a = hash(seed + tick * 3 + j) * 6.283, R = rT + 34; glowLine(c, [[bx + Math.cos(a) * R, by + Math.sin(a) * R], [bx - Math.cos(a) * R, by - Math.sin(a) * R]], col, 2.4); }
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

  /* fx: { impact, style, color, s (0..1 over the burst), v (seconds since landing), bx, by, R, rT, seed, big, ko, t,
   *       dir (the way the blow was travelling), foot, air } */
  function drawImpact(c, fx) {
    const { impact, color: col, s, v, bx, by, R, rT, seed } = fx;
    c.save(); c.lineCap = 'round';
    const dir = fx.dir || 0;
    // Sparks fly on through the target, the way the blow was going, and fall in arcs.
    const sparks = (count, colour, reach) => {
      c.lineCap = 'round';
      for (let j = 0; j < count; j++) {
        const back = j % 5 === 4, a = dir + (back ? Math.PI : 0) + (hash(seed * 11 + j) - .5) * (back ? 2.6 : 1.5), far = (50 + hash(seed * 11 + j + 99) * reach * 1.5) * (back ? .5 : 1);
        const at = q => [bx + Math.cos(a) * far * easeOut(q), by + Math.sin(a) * far * easeOut(q) - 26 * q + 62 * q * q];
        const h = at(s), p = at(Math.max(0, s - .12));
        c.globalAlpha = 1 - s * s; c.strokeStyle = j % 3 ? colour : '#fff'; c.lineWidth = 4.2 * (1 - s) + 1; line(c, p[0], p[1], h[0], h[1]);
      }
    };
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
        if (!fx.air && v < 1.5) {
          // The spikes break into shards that tumble away, and snow hangs in the air.
          const w = clamp((v - .42) / .7, 0, 1);
          if (w > 0 && w < 1) for (let j = 0; j < 16; j++) { const a = -Math.PI * hash(seed + j), d = (20 + hash(seed + j * 3) * R) * easeOut(w), x = bx + Math.cos(a) * d * 1.3, y = by + (fx.foot || 0) + Math.sin(a) * d * .8 + 60 * w * w, r = 7 * (1 - w) + 2, q = w * 9 + j; c.globalAlpha = 1 - w; c.fillStyle = j % 2 ? '#dff7ff' : '#8fdcff'; c.beginPath(); for (let i = 0; i < 3; i++) c.lineTo(x + Math.cos(q + i * 2.1) * r, y + Math.sin(q + i * 2.1) * r); c.fill(); }
          for (let j = 0; j < 14; j++) { c.globalAlpha = .8 * (1 - v / 1.5); c.fillStyle = '#fff'; dot(c, bx + (hash(seed + j * 9) - .5) * R * 2.4 + Math.sin(v * 3 + j) * 10, by - 50 + hash(seed + j * 4) * 70 + v * 34, 2.2); }
          glow(c, bx, by + (fx.foot || 0), R * .9 + v * 30, '#dff7ff', .4 * (1 - v / 1.5));
        }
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

  /* What clings to a figure after the blow. fx: { kind, v (seconds since landing), life, t, x, y, w, h, seed } */
  function drawAfter(c, fx) {
    const { kind, v, life, t, x, y, w, h, seed } = fx, fade = clamp(v / .12, 0, 1) * clamp((life - v) / (life * .6), 0, 1);
    if (fade <= 0) return;
    c.save(); c.lineCap = 'round';
    if (kind === 'burn') {
      glow(c, x, y, h * .62, '#ff8a2a', .32 * fade);
      for (let j = 0; j < 9; j++) {
        const ph = (t * 1.7 + hash(seed + j)) % 1, fx0 = x + (hash(seed + j * 3) - .5) * w * 1.5, fy = y + h * .42 - hash(seed + j * 7) * h * .6 - ph * 22, r = (11 - ph * 8) * fade;
        c.globalAlpha = .85 * (1 - ph) * fade; c.fillStyle = ph < .35 ? '#ffe27a' : ph < .7 ? '#ff9a3c' : '#e0451c';
        c.beginPath(); c.moveTo(fx0 - r * .6, fy); c.quadraticCurveTo(fx0 - r * .7, fy - r, fx0 + Math.sin(t * 14 + j) * 4, fy - r * 2.4); c.quadraticCurveTo(fx0 + r * .7, fy - r, fx0 + r * .6, fy); c.fill();
      }
    } else if (kind === 'frost') {
      c.globalAlpha = .3 * fade; c.fillStyle = '#a8ecff'; c.beginPath(); c.ellipse(x, y, w * 1.05, h * .5, 0, 0, 7); c.fill();
      for (let j = 0; j < 7; j++) spike(c, x + (j - 3) * w * .33, y + h * .46 + (j % 2) * 5, (15 + hash(seed + j) * 15) * fade, 5, (j - 3) * .09, PALETTE.ice, .95 * fade);
    } else if (kind === 'shock') {
      const flick = Math.floor(t * 22);
      if (hash(seed + flick) > .35) for (let j = 0; j < 2; j++) { const a = hash(seed + flick * 3 + j) * 6.283, b = a + 1.6; glowLine(c, jagged(x + Math.cos(a) * w * .9, y + Math.sin(a) * h * .4, x + Math.cos(b) * w * .9, y + Math.sin(b) * h * .4, seed + flick + j, 7, 4), '#fff36b', 1.6 * fade); }
    } else {
      const col = kind === 'fumes' ? '#9cff6b' : '#7a4bd0';
      for (let j = 0; j < 7; j++) { const ph = (t * .9 + hash(seed + j)) % 1; c.globalAlpha = .5 * (1 - ph) * fade; c.fillStyle = col; dot(c, x + (hash(seed + j * 3) - .5) * w * 1.7, y + h * .3 - ph * h * .8, 3 + ph * 6); }
    }
    c.restore();
  }

  /* What a blow leaves on the ground. mark: { kind, t, x, y, R, seed, dir } */
  function drawMark(c, m, t) {
    const age = t - m.t, grow = easeOut(clamp(age / .15, 0, 1)), hold = 1 - .55 * clamp((age - 4) / 6, 0, 1), { x, y, R, seed } = m;
    c.save();
    if (m.kind === 'scorch') {
      c.fillStyle = '#140d08';
      for (let j = 0; j < 4; j++) { c.globalAlpha = .17 * hold; c.beginPath(); c.ellipse(x + (hash(seed + j) - .5) * R * .5, y + (hash(seed + j + 5) - .5) * R * .2, R * (.95 - j * .17) * grow, R * (.42 - j * .07) * grow, 0, 0, 7); c.fill(); }
      if (age < 2.4) for (let j = 0; j < 8; j++) { const p = 1 - age / 2.4; c.globalAlpha = p * (.5 + .5 * Math.sin(t * 9 + j * 2)); c.fillStyle = '#ff8a2a'; dot(c, x + (hash(seed + j * 3) - .5) * R * 1.3, y + (hash(seed + j * 5) - .5) * R * .5, 2); }
    } else if (m.kind === 'crack') {
      c.globalAlpha = .6 * hold; c.strokeStyle = '#21160c'; c.lineCap = 'round';
      for (let j = 0; j < 7; j++) { const a = j * .9 + hash(seed + j) * .6, r = R * (.6 + hash(seed + j * 3) * .5) * grow, pts = jagged(x, y, x + Math.cos(a) * r, y + Math.sin(a) * r * .45, seed + j * 9, 6, 4); c.lineWidth = 3; c.beginPath(); pts.forEach((p, i) => { if (i) { c.lineTo(p[0], p[1]); } else c.moveTo(p[0], p[1]); }); c.stroke(); }
      c.fillStyle = '#6b5236'; for (let j = 0; j < 6; j++) dot(c, x + (hash(seed + j * 7) - .5) * R * 1.7, y + (hash(seed + j * 11) - .5) * R * .7, 2.5);
    } else if (m.kind === 'ice') {
      // Ice melts: the patch is gone after a while.
      const left = 1 - clamp((age - 2) / 5, 0, 1); if (left > 0) {
        c.globalAlpha = .4 * left; c.fillStyle = '#c4f0ff'; c.beginPath(); c.ellipse(x, y, R * grow, R * .42 * grow, 0, 0, 7); c.fill();
        c.globalAlpha = .7 * left; c.strokeStyle = '#fff'; c.lineWidth = 1.5; for (let j = 0; j < 6; j++) { const a = j * 1.05 + hash(seed); line(c, x, y, x + Math.cos(a) * R * .8 * grow, y + Math.sin(a) * R * .33 * grow); }
      }
    } else if (m.kind === 'shells') {
      // Casings jump out of the gun one after another, bounce and lie where they stop.
      for (let j = 0; j < 5; j++) {
        const v = age - j * .09; if (v < 0) continue;
        const q = clamp(v / .45, 0, 1), px = x - Math.cos(m.dir) * (8 + hash(seed + j) * 34) * q + (hash(seed + j * 3) - .5) * 26 * q, py = y + (hash(seed + j * 5) - .5) * 18 * q, up = 34 * (1 - q) + Math.abs(Math.sin(q * Math.PI * 1.7)) * 20 * (1 - q);
        c.save(); c.translate(px, py - up); c.rotate(q * 9 + j); c.globalAlpha = hold; c.fillStyle = '#e8b53a'; c.fillRect(-3.5, -1.5, 7, 3); c.restore();
      }
    }
    c.restore();
  }

  const api = { styleOf, ordinary, kindOf, COLOR, FIGHTS, RAIN, SHAPES, RAIN_TIME, rainShots, draw, drawImpact, drawAfter, drawMark, RULES, LUNGE, AFTER, RELEASE };
  if (root) root.DA_BATTLE_FX = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
