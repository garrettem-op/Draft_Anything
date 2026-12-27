/* Battle Viewer: hand-to-hand fighting.
 *
 * Presentation only. The engine says who hits whom and how hard; this file decides how a close-range
 * blow is fought out: which punches and kicks are thrown, what the other fighter does about them, and
 * which move ends the exchange. Every blow thrown before the deciding one is blocked, dodged or jumped,
 * so nothing on screen claims damage the engine did not report.
 *
 * POSES                     -> how the arms and legs are held (plain data, see below)
 * exchange(o)               -> a whole exchange: poses over time for both fighters, sparks, dust, sounds
 * shot(o)                   -> a knockout from range: gather, let go, hit
 * strike(o)                 -> one ordinary blow: poses over time for the attacker
 * sample(track, t)          -> the pose at a moment (a pure function of time)
 *
 * A pose holds four limbs, each [upper, lower] in degrees with 0 = toward the opponent, 90 = down and
 * -90 = up: af / ab the front and rear arm, lf / lb the front and rear leg. `reach` stretches a limb that
 * is thrown out ([af, ab, lf, lb]), `leg` is the length of a leg segment, lean tips the figure (radians),
 * rot turns it head over heels (turns), turn spins it on the spot (turns), x and y move it (y up).
 */
(function (root) {
  'use strict';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function hash(n) {
    n = (n ^ 61) ^ (n >>> 16); n = (n + (n << 3)) | 0; n ^= n >>> 4; n = Math.imul(n, 0x27d4eb2d); n ^= n >>> 15;
    return (n >>> 0) / 4294967296;
  }
  const pose = o => ({ af: [70, -50], ab: [100, -35], lf: [62, 98], lb: [118, 92], reach: [1, 1, 1, 1], leg: 16, lean: 0, rot: 0, turn: 0, x: 0, y: 0, ...o });
  const POSES = {
    // As the figure stands when nothing is going on.
    rest: pose({ af: [82, 90], ab: [98, 90], lf: [88, 90], lb: [92, 90], leg: 6 }),
    guard: pose({}),
    ready: pose({ lean: -.1, x: -7, af: [120, -30], ab: [150, 20], lf: [70, 104], lb: [122, 88] }),
    jab: pose({ lean: .12, x: 8, af: [-6, -2], reach: [1.35, 1, 1, 1], lf: [48, 95], lb: [128, 112] }),
    cross: pose({ lean: .2, x: 12, ab: [-4, -4], af: [110, -30], reach: [1, 1.9, 1, 1], lf: [42, 96], lb: [134, 122] }),
    hook: pose({ lean: .16, x: 10, af: [-28, 24], reach: [1.3, 1, 1, 1], lf: [50, 95], lb: [128, 108] }),
    crouched: pose({ lean: .14, x: -2, af: [100, 40], ab: [120, -20], lf: [22, 128], lb: [150, 58] }),
    uppercut: pose({ lean: -.12, x: 12, y: 10, af: [-42, -84], reach: [1.4, 1, 1, 1], ab: [130, 60], lf: [74, 96], lb: [108, 122] }),
    chamber: pose({ lean: -.14, x: -3, af: [80, -60], ab: [140, 40], lf: [-10, 108], lb: [92, 90] }),
    sidekick: pose({ lean: -.3, x: 5, af: [120, 30], ab: [160, 60], lf: [-2, -2], lb: [96, 92], reach: [1, 1, 1.6, 1] }),
    highkick: pose({ lean: -.42, x: 7, af: [130, 60], ab: [170, 120], lf: [-34, -30], lb: [96, 90], reach: [1, 1, 1.6, 1] }),
    knee: pose({ lean: -.1, x: 14, y: 6, af: [60, -20], ab: [120, -10], lf: [-22, 78], lb: [104, 112] }),
    sweep: pose({ lean: -.24, x: 6, af: [130, 40], ab: [120, 80], lf: [34, 30], lb: [168, 40], reach: [1, 1, 1.6, 1] }),
    flykick: pose({ lean: -.2, x: 12, y: 25, af: [140, 60], ab: [200, 180], lf: [4, 4], lb: [128, 190], reach: [1, 1, 1.55, 1] }),
    leap: pose({ lean: .1, x: -4, y: 46, af: [-60, -100], ab: [-110, -80], lf: [30, 120], lb: [110, 170] }),
    axekick: pose({ lean: -.08, x: 10, y: 30, af: [170, 120], ab: [200, 150], lf: [26, 22], lb: [120, 180], reach: [1, 1, 1.55, 1] }),
    overhead: pose({ lean: -.2, x: -4, af: [-120, -80], ab: [-130, -90] }),
    slam: pose({ lean: .34, x: 14, af: [14, 34], ab: [10, 30], reach: [1.4, 1.8, 1, 1], lf: [40, 100], lb: [140, 118] }),
    cutHigh: pose({ lean: -.12, x: -3, af: [-104, -84], ab: [120, 10] }),
    cutDown: pose({ lean: .2, x: 12, af: [22, 30], reach: [1.35, 1, 1, 1], ab: [150, 120], lf: [44, 96], lb: [134, 116] }),
    cutLow: pose({ lean: .06, x: -2, af: [130, 150], ab: [110, -30], lf: [50, 108], lb: [134, 78] }),
    cutUp: pose({ lean: -.06, x: 12, af: [-30, -46], reach: [1.35, 1, 1, 1], ab: [140, 100] }),
    // Something thrown or fired: draw it in, then let it go and ride the kick.
    gather: pose({ lean: -.2, x: -4, af: [120, 10], ab: [140, 40], lf: [66, 104], lb: [130, 84] }),
    cast: pose({ lean: .1, x: 4, af: [-6, -4], ab: [-4, -6], reach: [1.3, 1.7, 1, 1], lf: [46, 96], lb: [132, 116] }),
    // Other ways to let something go: one open hand, a levelled weapon, a drawn bow, the eyes, the mouth, arms
    // raised to the sky, fists into the ground, a hand to the temple, an overarm throw, both hands cupped.
    drawPalm: pose({ lean: -.14, x: -4, af: [150, 20], ab: [120, 60], lf: [66, 104], lb: [126, 86] }),
    palm: pose({ lean: .08, x: 5, af: [-6, -8], ab: [140, 110], reach: [1.45, 1, 1, 1], lf: [48, 96], lb: [130, 114] }),
    raise: pose({ lean: -.04, af: [50, 10], ab: [70, 0], lf: [66, 98], lb: [118, 88] }),
    aim: pose({ lean: -.05, x: -2, af: [0, 0], ab: [40, -16], reach: [1.3, 1.1, 1, 1], lf: [60, 96], lb: [126, 104] }),
    nock: pose({ lean: -.04, af: [20, 0], ab: [30, 0], lf: [64, 96], lb: [122, 96] }),
    draw: pose({ lean: -.12, x: -2, af: [-4, -4], ab: [200, 10], reach: [1.4, 1, 1, 1], lf: [58, 94], lb: [126, 100] }),
    brace: pose({ lean: -.08, af: [110, 70], ab: [80, 120], lf: [70, 98], lb: [112, 86] }),
    gaze: pose({ lean: .16, x: 3, af: [120, 80], ab: [70, 110], lf: [62, 98], lb: [122, 96] }),
    inhale: pose({ lean: -.26, x: -5, af: [140, 100], ab: [60, 110], lf: [68, 98], lb: [120, 88] }),
    roar: pose({ lean: .24, x: 6, af: [150, 170], ab: [130, 160], lf: [48, 98], lb: [130, 112] }),
    call: pose({ lean: -.08, y: 3, af: [-70, -84], ab: [-112, -96], reach: [1.25, 1.25, 1, 1], lf: [74, 92], lb: [106, 88] }),
    pound: pose({ lean: .36, x: 4, af: [58, 72], ab: [70, 84], reach: [1.2, 1.2, 1, 1], lf: [14, 130], lb: [164, 48] }),
    focus: pose({ lean: -.08, af: [70, -20], ab: [60, -110], lf: [76, 92], lb: [106, 90] }),
    temple: pose({ lean: .05, x: 2, af: [4, -10], ab: [36, -128], reach: [1.2, 1, 1, 1], lf: [70, 94], lb: [112, 94] }),
    windup: pose({ lean: -.24, x: -6, af: [-140, -100], ab: [30, 10], lf: [58, 100], lb: [130, 90] }),
    toss: pose({ lean: .24, x: 9, af: [12, 22], ab: [140, 120], reach: [1.35, 1, 1, 1], lf: [42, 96], lb: [136, 124] }),
    circle: pose({ lean: -.04, af: [-50, -30], ab: [60, 20], lf: [68, 98], lb: [118, 88] }),
    cup: pose({ lean: -.1, x: -6, af: [130, 150], ab: [120, 160], lf: [48, 108], lb: [138, 74] }),
    lift: pose({ lean: -.06, y: 4, af: [-80, -92], ab: [-100, -88], reach: [1.35, 1.35, 1, 1], lf: [76, 92], lb: [104, 88] }),
    clutch: pose({ lean: -.04, x: 2, af: [-16, -40], ab: [130, 80], reach: [1.3, 1, 1, 1], lf: [66, 96], lb: [116, 92] }),
    hang: pose({ y: 24, lean: -.12, af: [-60, -110], ab: [-120, -70], lf: [74, 100], lb: [104, 126] }),
    // What the other fighter does about it.
    block: pose({ lean: -.1, x: -5, af: [-24, -96], ab: [-10, -84], lf: [58, 100], lb: [122, 98] }),
    blockLow: pose({ lean: -.06, x: -4, af: [58, 20], ab: [70, 8], lf: [18, 104], lb: [96, 92] }),
    duck: pose({ lean: .16, x: 0, af: [40, -70], ab: [70, -60], lf: [12, 136], lb: [168, 44] }),
    sway: pose({ lean: -.42, x: -8, af: [80, -20], ab: [120, 0], lf: [70, 88], lb: [122, 102] }),
    hop: pose({ y: 26, af: [-20, -60], ab: [-160, -110], lf: [24, 126], lb: [60, 150] }),
    reel: pose({ lean: -.34, x: -9, af: [-20, 30], ab: [-150, -110], lf: [58, 84], lb: [128, 112] }),
    tuck: pose({ y: 34, af: [50, 100], ab: [70, 110], lf: [10, 150], lb: [20, 156], lean: 0 }),
    land: pose({ lean: .3, x: 0, af: [64, 80], ab: [150, 180], lf: [16, 132], lb: [160, 50] }),
    sprawl: pose({ af: [-50, -30], ab: [-150, -120], lf: [50, 20], lb: [130, 170], leg: 13 }),
    fallen: pose({ af: [-30, 0], ab: [-140, -170], lf: [70, 84], lb: [112, 104], leg: 11 }),
  };
  const RUN = [pose({ lean: .24, af: [20, -60], ab: [160, 70], lf: [28, 84], lb: [140, 168] }), pose({ lean: .24, af: [150, 60], ab: [30, -50], lf: [138, 170], lb: [34, 86] })];

  /* Ways to let an attack go: [gather, release, how far above the middle of the figure it leaves (share of its height)]. */
  const CASTS = {
    both: ['gather', 'cast', .02], palm: ['drawPalm', 'palm', .06], aim: ['raise', 'aim', .08], bow: ['nock', 'draw', .08],
    gaze: ['brace', 'gaze', .29], roar: ['inhale', 'roar', .2], call: ['gather', 'call', .3], pound: ['overhead', 'pound', -.2],
    temple: ['focus', 'temple', .3], toss: ['windup', 'toss', .12], swirl: ['circle', 'cast', .05], wave: ['cup', 'cast', .04],
    lift: ['lift', 'toss', .66], grip: ['drawPalm', 'clutch', .1], lash: ['windup', 'toss', .1],
  };

  // Blows: how it winds up, how it lands, how high, and what defends against it.
  const MOVES = {
    jab: { wind: 'ready', hit: 'jab', at: 'high', defence: ['block', 'sway'] },
    cross: { wind: 'ready', hit: 'cross', at: 'high', defence: ['block', 'sway', 'duck'] },
    hook: { wind: 'ready', hit: 'hook', at: 'high', defence: ['duck', 'block'] },
    sidekick: { wind: 'chamber', hit: 'sidekick', at: 'mid', defence: ['blockLow'] },
    highkick: { wind: 'chamber', hit: 'highkick', at: 'high', defence: ['duck', 'block'] },
    knee: { wind: 'crouched', hit: 'knee', at: 'mid', defence: ['blockLow'] },
    sweep: { wind: 'crouched', hit: 'sweep', at: 'low', defence: ['hop'] },
    cutDown: { wind: 'cutHigh', hit: 'cutDown', at: 'high', defence: ['block', 'sway'], blade: 1 },
    cutUp: { wind: 'cutLow', hit: 'cutUp', at: 'mid', defence: ['block', 'sway'], blade: 1 },
    uppercut: { wind: 'crouched', hit: 'uppercut', at: 'high', defence: ['sway'] },
    flykick: { wind: 'crouched', hit: 'flykick', at: 'high', defence: ['block', 'duck'] },
    axekick: { wind: 'leap', hit: 'axekick', at: 'high', defence: ['duck'], long: 1 },
    spinkick: { wind: 'chamber', hit: 'highkick', at: 'high', defence: ['duck'], spin: 1, long: 1 },
    slam: { wind: 'overhead', hit: 'slam', at: 'mid', defence: ['sway'], long: 1 },
    // Fighters who do not box: claws, and a quick blast from somebody who keeps their distance.
    swipe: { wind: 'cutHigh', hit: 'cutDown', at: 'high', defence: ['block', 'sway'] },
    swipeUp: { wind: 'cutLow', hit: 'cutUp', at: 'mid', defence: ['block', 'sway'] },
    pounce: { wind: 'crouched', hit: 'slam', at: 'mid', defence: ['sway'], long: 1 },
    bolt: { wind: 'drawPalm', hit: 'palm', at: 'mid', defence: ['block', 'sway'], cast: 1 },
    spincut: { wind: 'cutHigh', hit: 'cutDown', at: 'high', defence: ['sway'], spin: 1, long: 1, blade: 1 },
  };
  const FINISH = { hand: ['spinkick', 'uppercut', 'flykick', 'axekick', 'spinkick', 'cross'], blade: ['spincut', 'cutDown', 'cutUp', 'spincut'], giant: ['slam', 'slam', 'uppercut'],
    fists: ['cross', 'uppercut', 'hook'], brute: ['slam', 'uppercut', 'cross'], beast: ['pounce', 'swipe', 'swipeUp'], cast: ['bolt'] };
  const BASIC = { hand: ['jab', 'cross', 'hook', 'sidekick', 'highkick', 'knee'], blade: ['cutDown', 'cutUp', 'cutDown', 'sidekick'], giant: ['slam', 'hook', 'cross'],
    fists: ['jab', 'cross', 'hook'], brute: ['cross', 'hook', 'cross'], beast: ['swipe', 'swipeUp'], cast: ['bolt'] };
  // Who follows the scripts below to the letter, and who can turn a somersault out of trouble.
  const BOXES = new Set(['hand', 'blade', 'giant']), FLIPS = new Set(['hand', 'blade']);
  // Exchanges. A = the fighter whose blow the engine reports, B = the one it lands on. `flip`: that fighter
  // is pushed off, flips clear, lands and comes back in. 'a' and 'b' are picked from the fighter's own basics.
  const ROUTINES = [
    ['A:jab', 'A:cross', 'B:sidekick', 'A:flip'],
    ['A:a', 'B:b', 'A:hook', 'B:jab', 'A:a'],
    ['A:cross', 'A:sweep', 'B:cross', 'A:knee'],
    ['B:a', 'A:sidekick', 'B:flip', 'A:a'],
    ['A:a', 'A:b', 'B:highkick', 'A:jab'],
    ['B:jab', 'B:highkick', 'A:sweep', 'B:cross'],
  ];
  const kindOf = o => o.kind || (o.blade ? 'blade' : o.giant ? 'giant' : 'hand');
  const pick = (list, seed) => list[Math.floor(hash(seed) * list.length) % list.length];
  // The move's own name decides where it can: a punch is a punch, a kick is a kick.
  function finisher(o) {
    if (MOVES[o.finish]) return o.finish;
    const m = (o.move || '').toLowerCase(), kind = kindOf(o);
    if (kind !== 'blade' && kind !== 'beast') {
      if (/uppercut/.test(m)) return 'uppercut';
      if (/spin|roundhouse|whirl/.test(m)) return 'spinkick';
      if (/kick/.test(m)) return pick(['spinkick', 'flykick', 'axekick'], o.seed);
      if (/slam|smash|crush|stomp|hammer|pound/.test(m)) return 'slam';
      if (/punch|fist|\bblow/.test(m)) return pick(['cross', 'uppercut'], o.seed);
    }
    return pick(FINISH[kindOf(o)], o.seed * 5 + 1);
  }

  const lerp = (a, b, k) => a + (b - a) * k;
  const two = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  function mix(a, b, k) {
    if (k <= 0) return a; if (k >= 1) return b;
    const o = { af: two(a.af, b.af, k), ab: two(a.ab, b.ab, k), lf: two(a.lf, b.lf, k), lb: two(a.lb, b.lb, k), reach: a.reach.map((v, i) => lerp(v, b.reach[i], k)) };
    for (const key of ['leg', 'lean', 'rot', 'turn', 'x', 'y']) o[key] = lerp(a[key], b[key], k);
    return o;
  }
  const running = t => { const k = .5 + .5 * Math.sin(t * 21); return { ...mix(RUN[0], RUN[1], k), y: Math.abs(Math.cos(t * 21)) * 4 }; };
  /* A track is a list of keys { t, p, way }: the figure is in pose p at time t, and `way` is how it gets
   * there from the key before ('snap' for a blow, 'soft' otherwise, 'run' while covering ground). */
  function sample(track, t) {
    if (!track.length) return null;
    if (t <= track[0].t) return track[0].p;
    let i = track.length - 1; while (track[i].t > t) i--;
    const a = track[i], b = track[i + 1];
    if (!b) return a.p;
    const k = clamp((t - a.t) / Math.max(1e-6, b.t - a.t), 0, 1);
    if (b.way === 'run') { const r = running(t); return k < .15 ? mix(a.p, r, k / .15) : k > .82 ? mix(r, b.p, (k - .82) / .18) : r; }
    if (b.way === 'flip') {
      // Head over heels, tucked in the middle, landing where key b says.
      const p = k < .3 ? mix(a.p, POSES.tuck, k / .3) : k > .7 ? mix(POSES.tuck, b.p, (k - .7) / .3) : POSES.tuck;
      return { ...p, y: Math.sin(k * Math.PI) * 62, x: lerp(a.p.x, b.p.x, k), rot: b.p.rot * k - (k >= 1 ? b.p.rot : 0), lean: lerp(a.p.lean, b.p.lean, k) };
    }
    return mix(a.p, b.p, b.way === 'snap' ? k * k * k : k * k * (3 - 2 * k));
  }
  const put = (track, t, p, way, more) => { while (track.length && track[track.length - 1].t >= t) track.pop(); track.push({ t, p: { ...(typeof p === 'string' ? POSES[p] : p), ...more }, way }); };
  // One blow: gather, land at time `at`, hold it for a moment, come back to guard.
  function blow(track, name, at, wind, hold, back) {
    const m = MOVES[name], hit = POSES[m.hit];
    put(track, at - wind * .45, m.wind, 'soft');
    if (m.spin) {
      put(track, at - wind * .4, m.wind, 'soft', { turn: 0 });
      put(track, at, hit, 'soft', { turn: 1 }); put(track, at + hold, hit, 'soft', { turn: 1 });
      put(track, at + hold + back, 'guard', 'soft', { turn: 1 }); put(track, at + hold + back + .001, 'guard', 'soft');
      return;
    }
    put(track, at, hit, 'snap'); put(track, at + hold, hit, 'soft'); put(track, at + hold + back, 'guard', 'soft');
  }

  const RUN_IN = .42, BEAT = .25, LONG = .42, FLIP = .62;
  /* o: { t0, seed, move, ko, a: {blade, giant}, b: {blade, giant} }
   * -> { t0, ti, end, A, B (tracks), contacts: [{ t, by, at, blade, dodge }], dust: [{ t, who, x }], finish }
   * ti is the moment the deciding blow lands. */
  function exchange(o) {
    const A = [], B = [], contacts = [], dust = [], tracks = { A, B }, kit = { A: o.a, B: o.b };
    put(A, o.t0, 'rest'); put(B, o.t0, 'rest');
    put(A, o.t0 + RUN_IN, 'guard', 'run'); put(B, o.t0 + RUN_IN, 'guard', 'run');
    let t = o.t0 + RUN_IN + .04;
    const script = ROUTINES[Math.floor(hash(o.seed * 11 + 5) * ROUTINES.length) % ROUTINES.length];
    script.forEach((step, i) => {
      const [who, what] = step.split(':'), foe = who === 'A' ? 'B' : 'A';
      if (what === 'flip' && !FLIPS.has(kindOf(kit[who]))) {
        // Pushed off by the last blow: slides back on their feet and walks back in.
        const track = tracks[who]; t += .06;
        put(track, t, 'reel', 'snap'); put(track, t + .24, 'crouched', 'soft', { x: -44 }); put(track, t + .34, 'crouched', 'soft', { x: -44 });
        dust.push({ t: t + .04, who, x: -20 }, { t: t + .2, who, x: -44 });
        put(track, t + .6, 'guard', 'soft'); put(tracks[foe], t + .1, 'guard', 'soft'); t += .62;
        return;
      }
      if (what === 'flip') {
        // Pushed off by the last blow: flips clear, lands low, runs back in.
        const track = tracks[who]; t += .06;
        put(track, t, 'reel', 'snap'); put(track, t + FLIP * .62, 'land', 'flip', { x: -74, rot: -1 });
        put(track, t + FLIP * .62 + .001, 'land', 'soft', { x: -74 }); put(track, t + FLIP * .62 + .1, 'land', 'soft', { x: -70 });
        dust.push({ t, who, x: -9 }, { t: t + FLIP * .62, who, x: -74 });
        t += FLIP * .62 + .1; put(track, t + .26, 'guard', 'soft'); put(tracks[foe], t + .1, 'guard', 'soft'); t += .28;
        return;
      }
      const own = BASIC[kindOf(kit[who])];
      // A fighter with a blade opens with it; bare hands follow the script.
      const name = what === 'a' || what === 'b' || !BOXES.has(kindOf(kit[who])) ? pick(own, o.seed * 3 + i * 17) : kindOf(kit[who]) === 'blade' && /jab|cross|hook/.test(what) ? (i % 2 ? 'cutUp' : 'cutDown') : what;
      const m = MOVES[name], reply = pick(m.defence, o.seed * 13 + i * 7), at = t + BEAT * .72;
      blow(tracks[who], name, at, BEAT * .72, .05, .13);
      const d = tracks[foe], dodge = /duck|sway|hop/.test(reply);
      put(d, at - (dodge ? .02 : .01), reply, 'snap'); put(d, at + .09, reply, 'soft'); put(d, at + .22, 'guard', 'soft');
      contacts.push({ t: at, by: who, at: m.at, blade: !!m.blade && kindOf(kit[foe]) === 'blade', dodge, cast: !!m.cast });
      t += BEAT;
    });
    const finish = finisher({ ...o.a, move: o.move, finish: o.finish, seed: o.seed }), m = MOVES[finish], ti = t + (m.long ? LONG : BEAT) + .06;
    blow(A, finish, ti, ti - t, o.ko ? .5 : .2, .22);
    put(B, ti - .12, 'guard', 'soft'); put(B, ti, 'guard', 'soft'); put(B, ti + .05, 'reel', 'snap'); put(B, ti + .24, 'reel', 'soft', { x: -30 });
    const end = ti + (o.ko ? 1.3 : .95);
    dust.push({ t: ti + .02, who: 'A', x: 0 });
    put(A, end - .5, 'guard', 'soft'); put(A, end, 'rest', 'run');
    if (!o.ko) { put(B, end - .5, 'guard', 'soft'); put(B, end, 'rest', 'run'); }
    return { t0: o.t0, ti, end, in: RUN_IN, out: .5, A, B, contacts, dust, finish, at: m.at };
  }
  /* A knockout from range: they square up with room between them, the attacker gathers and lets go, the
   * other braces and is hit. o: { t0, d, release, grip, cast (a name in CASTS) } -> as exchange(), plus `t`, when the attack starts.
   * o.volley: the [leaves, lands] times of a barrage, as shares of d. */
  function shot(o) {
    const many = o.volley ? o.volley.map(q => q[0]) : null;
    const A = [], B = [], go = o.t0 + RUN_IN, t = go + .08, ti = t + o.d * .55, off = t + o.d * o.release, end = ti + 1.35, how = CASTS[o.cast] || CASTS.both;
    put(A, o.t0, 'rest'); put(B, o.t0, 'rest'); put(A, go, 'guard', 'run'); put(B, go, 'guard', 'run');
    put(A, off - .07, how[0], 'soft'); put(A, off, how[1], 'snap');
    // A barrage: whoever throws or shoots by hand does it again and again, one arm after the other.
    if (many && /^(toss|bow|aim|palm)$/.test(o.cast)) for (let i = 2; i < many.length; i += 2) { const at = t + o.d * many[i]; put(A, at - .09, how[0], 'soft'); put(A, at, how[1], 'snap'); }
    put(A, ti + .45, how[1], 'soft'); put(A, end - .5, 'guard', 'soft'); put(A, end, 'rest', 'run');
    if (o.grip) { put(B, off, 'guard', 'soft'); put(B, off + .2, 'hang', 'soft'); put(B, ti, 'hang', 'soft'); }
    else if (many) { put(B, off, 'ready', 'soft'); o.volley.forEach((q, i) => put(B, t + o.d * q[1], i % 3 === 1 ? 'duck' : i % 3 ? 'sway' : 'block', 'soft')); }
    else { put(B, off, 'ready', 'soft'); put(B, ti - .02, 'block', 'soft'); }
    return { t0: o.t0, t, ti, end, in: RUN_IN, out: .5, A, B, contacts: [], dust: [], finish: 'cast', at: 'mid' };
  }
  /* The same gather and release for an attack thrown at normal size, in the time it already takes. o: { t, d, ti, release, cast } */
  function cast(o) {
    const track = [], how = CASTS[o.cast] || CASTS.both, off = o.t + o.d * o.release;
    put(track, o.t, 'rest'); put(track, off - .04, how[0], 'soft'); put(track, off + .02, how[1], 'snap');
    put(track, Math.max(o.ti, off + .06), how[1], 'soft'); put(track, Math.max(o.t + o.d, o.ti + .25), 'rest', 'soft');
    return { track, name: 'cast' };
  }
  /* An ordinary blow, thrown in the time the attack already takes. o: { t, d, ti, seed, style, by: {blade, giant} } */
  function strike(o) {
    const kind = kindOf(o.by), track = [];
    const name = o.style === 'swoop' ? 'flykick' : o.style === 'stomp' ? 'slam' : o.style === 'spin' ? 'spinkick' : o.style === 'jab' ? pick(kind === 'hand' ? ['jab', 'sidekick', 'hook'] : BASIC[kind], o.seed)
      : o.sig ? finisher({ ...o.by, move: o.move, finish: o.finish, seed: o.seed }) : pick(BASIC[kind], o.seed * 7 + 2);
    put(track, o.t, 'rest');
    if (o.style === 'combo' && o.d > .5) blow(track, kind === 'blade' ? 'cutUp' : kind === 'beast' ? 'swipeUp' : 'jab', o.ti - .16, .1, .02, .04);
    blow(track, name, o.ti, Math.min(.3, o.ti - o.t - .03), .07, .12);
    put(track, Math.max(o.t + o.d, o.ti + .25), 'rest', 'soft');
    return { track, name };
  }
  // The fighter who takes (or slips) an ordinary close-range blow.
  function reaction(o) {
    const track = []; put(track, o.ti - .1, 'rest');
    if (o.miss) { put(track, o.ti - .01, pick(['duck', 'sway', 'hop'], o.seed), 'soft'); put(track, o.ti + .12, pick(['duck', 'sway', 'hop'], o.seed), 'soft'); }
    else { put(track, o.ti, 'guard', 'soft'); put(track, o.ti + .05, 'reel', 'snap'); put(track, o.ti + .14, 'reel', 'soft'); }
    put(track, o.ti + .4, 'rest', 'soft');
    return track;
  }

  const api = { POSES, MOVES, ROUTINES, CASTS, FINISH, BASIC, exchange, shot, cast, strike, reaction, sample, mix };
  if (root) root.DA_BATTLE_MOVES = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
