/* Battle Viewer: hit sounds.
 *
 * Every sound is made in the browser from noise and simple tones (Web Audio), so there are no audio
 * files to download or license. The viewer hands over cues (viewer.js, `cues`): a cast as an attack is
 * released and an impact as it lands. The same few recipes are used throughout, each time at a
 * slightly different pitch, so repeated blows do not sound like a loop.
 *
 * recipe(cue)                  -> the layers a cue is made of (plain data)
 * render(ctx, out, cue, at)    -> schedules a cue on any audio context (also an offline one)
 * create(win)                  -> { play(cue), wake(), close() } for live playback
 */
(function (root) {
  'use strict';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const vary = seed => { const x = Math.sin((seed + 1) * 127.1) * 43758.5453; return x - Math.floor(x); };

  // Layers. N = filtered noise: [type, from Hz, to Hz, seconds, gain, attack, delay, Q].
  // T = tone: [wave, from Hz, to Hz, seconds, gain, attack, delay].
  const N = (type, from, to, dur, gain, attack = .004, delay = 0, q = .8) => ({ n: 1, type, from, to, dur, gain, attack, delay, q });
  const T = (type, from, to, dur, gain, attack = .004, delay = 0) => ({ type, from, to, dur, gain, attack, delay });
  const CAST = {
    swing: [N('bandpass', 500, 2200, .2, .34, .08, 0, 1.2)],
    fire: [N('bandpass', 300, 1300, .42, .5, .09), N('lowpass', 700, 200, .4, .3, .05)],
    gun: [0, 1, 2, 3, 4].flatMap(i => [N('highpass', 1800, 700, .07, .42, .001, i * .072), T('triangle', 240, 60, .08, .3, .001, i * .072)]),
    missile: [N('bandpass', 250, 1700, .5, .5, .12), T('sawtooth', 90, 160, .4, .08, .1)],
    beam: [T('sawtooth', 760, 190, .4, .13, .01), T('square', 1500, 420, .3, .05, .01), N('bandpass', 2600, 1200, .3, .12, .01)],
    zap: [N('highpass', 2600, 1500, .34, .3, .002, 0, 2), T('sawtooth', 1900, 90, .16, .14, .002), T('square', 120, 90, .32, .1, .01)],
    ice: [0, 1, 2, 3].map(i => N('bandpass', 2600 + i * 700, 4200 + i * 500, .09, .32, .002, i * .075, 5)).concat(T('sine', 1700, 2600, .3, .06, .02)),
    quake: [N('lowpass', 160, 90, .6, .9, .08), T('sine', 62, 40, .55, .5, .05)],
    water: [N('bandpass', 420, 1500, .45, .45, .1, 0, 1.4)],
    wind: [N('bandpass', 380, 1500, .5, .45, .16, 0, 2.2)],
    sonic: [T('sawtooth', 320, 900, .36, .14, .04), T('sawtooth', 327, 930, .36, .14, .04)],
    magic: [T('sine', 620, 1240, .34, .16, .03), T('triangle', 930, 1860, .3, .09, .05, .05), N('highpass', 5200, 7600, .28, .06, .05)],
    dark: [T('sine', 190, 80, .5, .34, .08), N('bandpass', 700, 220, .5, .22, .12, 0, 2)],
    whip: [N('bandpass', 700, 3600, .2, .3, .12, 0, 2), N('highpass', 3000, 2000, .05, .5, .001, .24)],
    saber: [T('sawtooth', 95, 150, .4, .16, .06), T('sawtooth', 191, 296, .4, .09, .06), N('bandpass', 900, 1900, .3, .12, .1)],
  };
  const HIT = {
    thud: [T('sine', 170, 48, .17, .9, .002), N('lowpass', 1500, 260, .1, .6, .001), N('highpass', 2400, 1800, .035, .25, .001)],
    slice: [N('highpass', 3400, 2100, .1, .4, .001), T('sine', 150, 55, .13, .6, .002), T('triangle', 2300, 1700, .14, .05, .001)],
    boom: [T('sine', 120, 32, .5, 1, .003), N('lowpass', 1300, 110, .55, .85, .003), N('highpass', 2600, 1500, .06, .25, .001)],
    shatter: [N('highpass', 3200, 5200, .16, .42, .001)].concat([0, 1, 2, 3, 4].map(i => T('sine', 2300 + i * 460, 2100 + i * 420, .13, .09, .001, .02 + i * .045)), T('sine', 140, 50, .16, .6, .002)),
    rocks: [T('sine', 105, 36, .34, .95, .002), N('lowpass', 750, 130, .38, .8, .002), N('bandpass', 900, 500, .06, .4, .001, .1, 2), N('bandpass', 700, 400, .06, .3, .001, .19, 2)],
    zap: [N('highpass', 2000, 3400, .2, .4, .001, 0, 2), T('square', 180, 60, .16, .2, .001), T('sine', 130, 50, .14, .5, .002)],
    splash: [N('bandpass', 1300, 380, .36, .7, .004), T('sine', 260, 90, .12, .35, .002)],
    chime: [T('sine', 1320, 1300, .4, .15, .002), T('sine', 1980, 1960, .3, .08, .002), T('sine', 150, 55, .16, .6, .002)],
    block: [N('bandpass', 1500, 700, .05, .5, .001, 0, 1.2), T('sine', 210, 90, .07, .45, .001)],
    clash: [T('triangle', 2500, 2100, .16, .12, .001), T('triangle', 3700, 3300, .11, .07, .001), N('highpass', 3600, 2600, .05, .35, .001)],
    miss: [N('bandpass', 1700, 700, .16, .16, .05, 0, 1.6)],
  };
  // A knockout adds weight under whatever landed the blow; the body coming down is a cue of its own.
  const KO = [T('sine', 92, 26, .75, 1, .003), N('lowpass', 900, 80, .7, .6, .003)], FALL = [T('sine', 95, 42, .16, .5, .002), N('lowpass', 520, 160, .14, .4, .002)];
  const CAST_OF = { fire: 'fire', flame: 'fire', gun: 'gun', volley: 'gun', missile: 'missile', beam: 'beam', eyebeam: 'beam', lightning: 'zap', ice: 'ice', quake: 'quake', water: 'water', wind: 'wind', toxin: 'wind',
    sonic: 'sonic', spell: 'magic', rune: 'magic', cosmic: 'magic', mind: 'magic', reality: 'magic', rebound: 'magic', grip: 'dark', shadow: 'dark', swarm: 'wind', whip: 'whip', saber: 'saber',
    wave: 'beam', orb: 'beam', construct: 'magic', portal: 'magic', drain: 'dark', notes: 'sonic', web: 'whip', vines: 'quake', blitz: 'zap', arrow: 'whip' };
  // Narrow, airy sounds carry less than a thump at the same gain, so they are lifted to match.
  const LIFT = { ice: 3.2, water: 2.8, wind: 2.8, swing: 2, fire: 2, missile: 2, beam: 1.6, sonic: 1.6, magic: 1.6, saber: 1.7, zap: 1.2 };
  const HIT_OF = { explosion: 'boom', frost: 'shatter', splash: 'splash', rocks: 'rocks', glitch: 'chime', star: 'chime', rings: 'chime', zap: 'zap', dark: 'thud', cloud: 'thud' };
  const SLICE = new Set(['saber', 'blade', 'claw', 'gun', 'volley', 'whip', 'arrow', 'throw', 'arc']);

  /* cue: { kind: 'cast' | 'hit' | 'miss' | 'block' | 'ko' | 'fall', style, impact, power (0..1), pan (-1..1), seed } */
  function recipe(cue) {
    if (cue.kind === 'cast') return CAST[CAST_OF[cue.style] || 'swing'];
    if (cue.kind === 'miss') return HIT.miss;
    if (cue.kind === 'fall') return FALL;
    if (cue.kind === 'block') return cue.style === 'blade' ? HIT.clash : HIT.block;
    const body = HIT[HIT_OF[cue.impact] || (SLICE.has(cue.style) ? 'slice' : 'thud')];
    return cue.kind === 'ko' ? body.concat(KO) : body;
  }

  const noise = new WeakMap();
  function noiseFor(ctx) {
    let b = noise.get(ctx);
    if (!b) {
      b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = b.getChannelData(0);
      let s = 12345; for (let i = 0; i < d.length; i++) { s = Math.imul(s, 1103515245) + 12345 | 0; d[i] = (s >>> 16 & 32767) / 16384 - 1; }
      noise.set(ctx, b);
    }
    return b;
  }
  // Schedules one cue and returns when it is over.
  function render(ctx, out, cue, at) {
    const pitch = .92 + vary(cue.seed || 0) * .16, loud = (cue.kind === 'cast' ? .4 : cue.kind === 'miss' ? .5 : .55) + .45 * clamp(cue.power || 0, 0, 1), lift = cue.kind === 'cast' ? LIFT[CAST_OF[cue.style] || 'swing'] || 1 : cue.kind === 'miss' ? 2.4 : 1;
    let dest = out, end = at;
    if (ctx.createStereoPanner) { dest = ctx.createStereoPanner(); dest.pan.value = clamp(cue.pan || 0, -1, 1) * .6; dest.connect(out); }
    for (const l of recipe(cue)) {
      const t = at + l.delay, stop = t + l.dur, g = ctx.createGain();
      let src;
      if (l.n) {
        src = ctx.createBufferSource(); src.buffer = noiseFor(ctx); src.loop = true;
        const f = ctx.createBiquadFilter(); f.type = l.type; f.Q.value = l.q;
        f.frequency.setValueAtTime(l.from * pitch, t); f.frequency.exponentialRampToValueAtTime(l.to * pitch, stop);
        src.connect(f); f.connect(g); src.start(t, vary((cue.seed || 0) + l.delay * 100) * .9);
      } else {
        src = ctx.createOscillator(); src.type = l.type;
        src.frequency.setValueAtTime(l.from * pitch, t); src.frequency.exponentialRampToValueAtTime(l.to * pitch, stop);
        src.connect(g); src.start(t);
      }
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(.0002, l.gain * loud * lift), t + l.attack); g.gain.exponentialRampToValueAtTime(.0001, stop);
      g.connect(dest); src.stop(stop + .02); end = Math.max(end, stop + .02);
    }
    return end;
  }
  // Everything goes through one limiter, so a pile-up of blows cannot clip.
  function bus(ctx, volume) {
    const g = ctx.createGain(), c = ctx.createDynamicsCompressor(); g.gain.value = volume;
    c.threshold.value = -12; c.knee.value = 8; c.ratio.value = 14; c.attack.value = .002; c.release.value = .12;
    g.connect(c); c.connect(ctx.destination); return g;
  }

  const VOLUME = .5, VOICES = 7, GAP = .035;
  function create(win) {
    const Ctx = win && (win.AudioContext || win.webkitAudioContext);
    if (!Ctx) return null;
    let ctx = null, out = null, last = -1, live = [], closed = false;
    // Browsers only allow sound after a tap, so the context is made on first use and woken by the next tap if need be.
    const ready = () => { if (closed) return false; try { if (!ctx) { ctx = new Ctx(); out = bus(ctx, VOLUME); } if (ctx.state === 'suspended') { const p = ctx.resume(); if (p && p.catch) p.catch(() => {}); } return ctx.state === 'running'; } catch (e) { return false; } };
    return {
      wake: ready,
      play(cue) {
        if (!ready()) return false;
        const now = ctx.currentTime; live = live.filter(t => t > now);
        // Sped-up battles pile blows on top of each other: knockouts always sound, the rest gives way.
        if (cue.kind !== 'ko' && (live.length >= VOICES || now - last < GAP)) return false;
        last = now; live.push(render(ctx, out, cue, now)); return true;
      },
      close() { closed = true; if (ctx) { try { const p = ctx.close(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* already closed */ } ctx = null; } },
    };
  }

  const api = { create, render, recipe, bus, VOLUME };
  if (root) root.DA_BATTLE_SOUNDS = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
