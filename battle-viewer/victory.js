/* Campaign victory celebration: what plays when the player taps "Claim championship".
 *
 * A pop-up with a trophy and the winning team cheering, confetti, fireworks, a short victory jingle
 * and a cheering crowd. The tune is original, and like the battle sounds (sounds.js) everything is
 * made in the browser with Web Audio, so there are no audio files to download or license.
 *
 * It is laid over the page and changes nothing in the game: closing it leaves the finished Campaign
 * page underneath. Fireworks are planned up front (`show`) so each bang lands on its own burst.
 *
 *   show(seed)               -> [{at, burst, x, y, hue, size}] rockets, in seconds and screen fractions
 *   score(seed)              -> every sound of the celebration as plain data
 *   render(ctx, out, seed, at) -> schedules that score on any audio context (also an offline one)
 *   celebrate({team, sub, players, seed, highlights}) / close() / isOpen()
 *     highlights: {first, more} from data/campaign-highlights.js, shown one per screen after the pop-up
 */
(function (root) {
  'use strict';
  const MUTE_KEY = 'da-victory-muted', VOLUME = .5, LENGTH = 12;
  function rng(seed) {
    let s = (seed | 0) || 1;
    return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }

  // ---------------------------------------------------------------- the plan
  const HUES = [44, 350, 205, 130, 285, 25];
  function show(seed = 1) {
    const r = rng(seed), out = [];
    // The first three go up together with the last note of the jingle, then they come one by one.
    for (const [i, x] of [.18, .82, .5].entries()) out.push({ burst: 1.62 + i * .16, x, y: .16 + r() * .08, hue: HUES[i], size: 1.15 });
    for (let t = 2.7; t < LENGTH - 2; t += .5 + r() * .55) out.push({ burst: t, x: (out.length % 2 ? .62 : .06) + r() * .32, y: .08 + r() * .3, hue: HUES[Math.floor(r() * HUES.length)], size: .75 + r() * .45 });
    for (let i = 0; i < 5; i++) out.push({ burst: LENGTH - 1.7 + i * .13, x: .1 + i * .2, y: .1 + r() * .16, hue: HUES[i], size: 1.2 });
    return out.map(f => ({ at: Math.max(0, f.burst - .75), ...f }));
  }

  // The jingle: seconds, note (semitones from A4), length. D major, a run up, a dip and a long landing.
  const LEAD = [[0, 0, .1], [.12, 5, .1], [.24, 7, .1], [.36, 9, .16], [.56, 7, .1], [.68, 9, .1], [.8, 12, .22], [1.08, 10, .12], [1.22, 12, .12], [1.36, 14, .16], [1.6, 17, 1.1]];
  const UNDER = [[.36, 5, .16], [.8, 9, .22], [1.36, 10, .16], [1.6, 9, 1.1], [1.6, 12, 1.1]];
  const BASS = [[0, -19, .3], [.36, -19, .3], [.8, -14, .24], [1.08, -12, .24], [1.36, -12, .2], [1.6, -19, 1.2]];
  const hz = n => 440 * Math.pow(2, n / 12);
  const tone = (wave, at, from, to, dur, gain, attack = .006, pan = 0, hold = 0) => ({ kind: 'tone', wave, at, from, to, dur, gain, attack, pan, hold });
  const noise = (type, at, from, to, dur, gain, attack = .004, pan = 0, q = .8) => ({ kind: 'noise', type, at, from, to, dur, gain, attack, pan, q, hold: 0 });
  function score(seed = 1) {
    const r = rng(seed + 99), out = [];
    for (const [at, n, d] of LEAD) { out.push(tone('square', at, hz(n), hz(n), d + .06, .15, .006, -.1, .6), tone('triangle', at, hz(n + 12), hz(n + 12), d + .06, .1, .006, .1, .5)); }
    for (const [at, n, d] of UNDER) out.push(tone('square', at, hz(n), hz(n), d + .05, .06, .008, .25, .6));
    for (const [at, n, d] of BASS) out.push(tone('triangle', at, hz(n), hz(n), d + .05, .34, .006, 0, .5));
    // A shimmer on the landing note.
    [17, 21, 24, 29].forEach((n, i) => out.push(tone('sine', 1.66 + i * .07, hz(n + 12), hz(n + 12), .5, .05, .004, i % 2 ? .4 : -.4)));
    for (const f of show(seed)) {
      const pan = (f.x - .5) * 1.4, p = .9 + r() * .2;
      if (f.burst > 2.4) out.push(tone('sine', f.at, 620 * p, 1700 * p, .68, .022, .2, pan));
      out.push(tone('sine', f.burst, 118 * p, 34, .5, .42 * f.size, .003, pan), noise('lowpass', f.burst, 1500 * p, 120, .5, .34 * f.size, .003, pan));
      for (let i = 0; i < 9; i++) out.push(noise('highpass', f.burst + .16 + r() * .6, 3200 + r() * 2600, 2600, .035, .07 + r() * .07, .001, pan + (r() - .5) * .4));
    }
    // The crowd: a roar that swells after the jingle, with clapping over it.
    out.push(noise('bandpass', 1.5, 620, 900, 4.6, .2, .7, -.4, .7), noise('bandpass', 1.6, 1050, 760, 5.2, .15, .9, .4, .9), noise('bandpass', LENGTH - 2, 700, 850, 2.6, .16, .5, 0, .7));
    for (let t = 1.7; t < LENGTH; t += .02 + r() * .035) { const near = t < 5 ? 1 : t < LENGTH - 2 ? .45 : .8; out.push(noise('bandpass', t, 1100 + r() * 1300, 900, .03, .09 * near * (.4 + r() * .6), .001, r() * 1.6 - .8, 1.4)); }
    return out;
  }

  const buffers = new WeakMap();
  function noiseFor(ctx) {
    let b = buffers.get(ctx);
    if (!b) { b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = b.getChannelData(0), r = rng(7); for (let i = 0; i < d.length; i++) d[i] = r() * 2 - 1; buffers.set(ctx, b); }
    return b;
  }
  function render(ctx, out, seed, at) {
    let end = at;
    score(seed).forEach((l, i) => {
      const t = at + l.at, stop = t + l.dur, g = ctx.createGain();
      let src, dest = out;
      if (ctx.createStereoPanner) { dest = ctx.createStereoPanner(); dest.pan.value = Math.max(-1, Math.min(1, l.pan)); dest.connect(out); }
      if (l.kind === 'noise') {
        src = ctx.createBufferSource(); src.buffer = noiseFor(ctx); src.loop = true;
        const f = ctx.createBiquadFilter(); f.type = l.type; f.Q.value = l.q;
        f.frequency.setValueAtTime(l.from, t); f.frequency.exponentialRampToValueAtTime(l.to, stop);
        src.connect(f); f.connect(g); src.start(t, i * .137 % 1.8);
      } else {
        src = ctx.createOscillator(); src.type = l.wave;
        src.frequency.setValueAtTime(l.from, t); src.frequency.exponentialRampToValueAtTime(l.to, stop);
        src.connect(g); src.start(t);
      }
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(l.gain, t + l.attack);
      if (l.hold) g.gain.setValueAtTime(l.gain, t + Math.max(l.attack, l.dur * l.hold));
      g.gain.exponentialRampToValueAtTime(.0001, stop);
      g.connect(dest); src.stop(stop + .02); end = Math.max(end, stop + .02);
    });
    return end;
  }
  function bus(ctx) {
    const g = ctx.createGain(), c = ctx.createDynamicsCompressor(); g.gain.value = VOLUME;
    c.threshold.value = -12; c.knee.value = 8; c.ratio.value = 12; c.attack.value = .002; c.release.value = .15;
    g.connect(c); c.connect(ctx.destination); return g;
  }

  const api = { show, score, render, bus, LENGTH, celebrate: () => false, close() {}, isOpen: () => false };
  if (root) root.DA_VICTORY = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  const doc = typeof document !== 'undefined' && document.body ? document : null;
  if (!root || !doc) return;

  // ---------------------------------------------------------------- on screen
  const CSS = `
.da-victory{position:fixed;inset:0;z-index:90;display:grid;place-items:center;overflow:hidden;color:#f7ecd4;
  padding:max(14px,env(safe-area-inset-top)) 14px max(14px,env(safe-area-inset-bottom));
  background:radial-gradient(ellipse at 50% 45%,rgba(52,36,8,.93),rgba(6,9,18,.96) 72%);animation:da-vic-fade .25s ease-out}
.da-victory canvas.sky{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.da-victory canvas.sky.front{z-index:2}
.da-victory-card{position:relative;z-index:1;box-sizing:border-box;width:min(100%,600px);max-height:100%;overflow:hidden auto;text-align:center;
  display:grid;justify-items:center;gap:8px;padding:clamp(14px,3vh,26px) clamp(14px,4vw,30px);border-radius:20px;border:2px solid #e5b53a;
  background:linear-gradient(160deg,#2c2008,#171204 55%,#2c2008);box-shadow:0 0 0 6px rgba(229,181,58,.16),0 0 70px rgba(229,160,15,.4),0 24px 70px #000a;
  animation:da-vic-pop .6s cubic-bezier(.2,1.5,.4,1) both}
.da-victory-card .cup{width:clamp(76px,15vh,124px);height:auto;filter:drop-shadow(0 0 18px rgba(255,200,60,.6));animation:da-vic-cup 1.1s .25s cubic-bezier(.3,1.6,.5,1) both}
.da-victory-card .eyebrow{color:#e8cf8e}
.da-victory-card h2{margin:0;font-family:var(--f-display);font-weight:900;text-transform:uppercase;line-height:.88;font-size:clamp(42px,11vw,82px);color:#ffcf4a;text-shadow:0 3px 0 #7c4f00,0 0 30px rgba(255,190,50,.5)}
.da-victory-card p{margin:0;font-size:15px;color:#e9dcbd;overflow-wrap:anywhere}
.da-victory-card p b{color:#fff;font-size:18px}
.da-victory-card canvas.team{width:100%;height:clamp(84px,18vh,150px);display:block}
.da-victory-card .acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%}
.da-victory-card .acts .btn.primary{flex:1 1 200px}
.da-victory-card .acts .btn:not(.primary){background:#ffffff14;border-color:#ffffff33;color:#f7ecd4}
.da-victory-card h3{margin:0;font-family:var(--f-display);font-weight:800;text-transform:uppercase;font-size:clamp(24px,6vw,36px);line-height:1;color:#f7ecd4}
.da-victory-card .value{font-family:var(--f-display);font-weight:900;text-transform:uppercase;line-height:.95;font-size:clamp(44px,12vw,84px);color:#ffcf4a;text-shadow:0 3px 0 #7c4f00,0 0 30px rgba(255,190,50,.5);overflow-wrap:anywhere;text-wrap:balance}
.da-victory-card .value.long{font-size:clamp(32px,8.5vw,56px)}
.da-victory-card.told{align-content:center;gap:12px;min-height:min(100%,430px)}
.da-victory-card .small{font-size:12.5px;color:#c9b98f}
.da-victory-card .rest{list-style:none;margin:0;padding:0;width:min(100%,360px);display:grid;gap:4px;font-size:15px}
.da-victory-card .rest li{display:flex;justify-content:space-between;gap:12px;padding:5px 10px;border-radius:8px;background:#ffffff12;text-align:left}
.da-victory-card .dots{display:flex;gap:7px}.da-victory-card .dots i{width:8px;height:8px;border-radius:50%;background:#ffffff33}.da-victory-card .dots i.on{background:#ffcf4a}
@keyframes da-vic-next{from{opacity:0;transform:translateX(60px)}}
@keyframes da-vic-prev{from{opacity:0;transform:translateX(-60px)}}
@keyframes da-vic-fade{from{opacity:0}}
@keyframes da-vic-pop{from{opacity:0;transform:scale(.4) translateY(40px)}}
@keyframes da-vic-cup{0%{transform:scale(0) rotate(-25deg)}60%{transform:scale(1.15) rotate(6deg)}100%{transform:none}}
@media (max-height:520px){.da-victory-card{width:min(100%,720px);gap:4px}.da-victory-card .cup{display:none}.da-victory-card h2,.da-victory-card .value,.da-victory-card .value.long{font-size:40px}.da-victory-card.told{gap:5px;min-height:0;padding-block:10px}.da-victory-card.told h3{font-size:22px}.da-victory-card.told .value{font-size:32px}.da-victory-card.told canvas.team{height:70px}.da-victory-card .rest{width:100%;display:flex;justify-content:center;font-size:13px}}
@media (prefers-reduced-motion:reduce){.da-victory,.da-victory-card,.da-victory-card .cup{animation:none}}`;
  const CUP = `<svg class="cup" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="da-cup" x1="0" x2="1"><stop offset="0" stop-color="#b97808"/><stop offset=".35" stop-color="#ffe58a"/><stop offset=".6" stop-color="#f3b321"/><stop offset="1" stop-color="#a96a04"/></linearGradient></defs>
<path d="M32 24H12c0 24 8 36 28 39M88 24h20c0 24-8 36-28 39" fill="none" stroke="url(#da-cup)" stroke-width="8" stroke-linecap="round"/>
<path d="M28 12h64c0 38-8 60-32 64C36 72 28 50 28 12z" fill="url(#da-cup)" stroke="#7c4f00" stroke-width="2"/><path d="M54 74h12v16H54z" fill="#d7930f"/><path d="M40 90h40l5 18H35z" fill="#5a3a06" stroke="#e5b53a" stroke-width="2"/>
<path d="M60 24l5.6 11.6 12.8 1.7-9.4 8.8 2.4 12.7L60 52.6l-11.4 6.2 2.4-12.7-9.4-8.8 12.8-1.7z" fill="#fff6d0"/></svg>`;
  const COLOURS = ['#ffcf4a', '#ff5d5d', '#4aa8ff', '#57d67c', '#c77dff', '#ff9f43', '#ffffff'];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const store = () => { try { return root.localStorage || null; } catch (e) { return null; } };
  const muted = () => { try { return store()?.getItem(MUTE_KEY) === '1'; } catch (e) { return false; } };
  let open = null;

  function startSound(seed) {
    const Ctx = root.AudioContext || root.webkitAudioContext;
    if (!Ctx) return null;
    try {
      const ctx = new Ctx(), master = ctx.createGain(); master.gain.value = muted() ? 0 : 1; master.connect(bus(ctx));
      // Called from the player's own tap, which is what lets a phone play sound.
      if (ctx.state === 'suspended') { const p = ctx.resume(); if (p && p.catch) p.catch(() => {}); }
      render(ctx, master, seed, ctx.currentTime + .08);
      return { ding: i => {
        // A soft two-note chime as each highlight turns up, a step higher every time.
        const t = ctx.currentTime + .02, base = [5, 7, 9, 12, 14, 17][i % 6];
        [base, base + 5].forEach((n, k) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = hz(n); g.gain.setValueAtTime(.0001, t + k * .09); g.gain.exponentialRampToValueAtTime(.16, t + k * .09 + .008); g.gain.exponentialRampToValueAtTime(.0001, t + k * .09 + .32); o.connect(g); g.connect(master); o.start(t + k * .09); o.stop(t + k * .09 + .35); });
      }, mute: m => { master.gain.value = m ? 0 : 1; }, close: () => { try { const p = ctx.close(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* already closed */ } } };
    } catch (e) { return null; }
  }

  function figures(players) {
    if (!root.DA_AVATARS || !root.DA_BATTLE_RECORDER) return [];
    return players.filter(Boolean).slice(0, 10).flatMap((c, i) => {
      try {
        const size = c.a ? c.a[3] : 50;
        return [{ spec: { ...root.DA_AVATARS.spec(root.DA_BATTLE_RECORDER.describe(root, c)), height: 1.12 }, scale: Math.max(.72, Math.min(1.15, .7 + size / 100 * .45)), phase: i * 1.9 }];
      } catch (e) { return []; }
    });
  }
  const CHEER = { af: [-58, -78], ab: [-122, -102], lf: [80, 92], lb: [100, 88], reach: [1.15, 1.15, 1, 1], leg: 10, lean: 0, rot: 0, turn: 0, x: 0, y: 0 };
  function fit(cv) {
    const dpr = Math.min(2, root.devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    return [g, w, h];
  }
  function drawTeam(cv, team, t, still) {
    const [g, w, h] = fit(cv);
    if (!w || !team.length) return;
    const edge = Math.min(14, w * .03), gap = (w - edge * 2) / team.length, size = Math.min(h * .66, gap * 1.75);
    team.forEach((f, i) => {
      const beat = still ? 0 : Math.abs(Math.sin(t * 4.2 + f.phase)), fh = size * f.scale, x = edge + gap * (i + .5), floor = h - 5, up = beat * h * .12;
      g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(x, floor, fh * .26 * (1 - beat * .3), fh * .05, 0, 0, 7); g.fill();
      g.save(); g.translate(x, floor - up); g.rotate(still ? 0 : Math.sin(t * 2.1 + f.phase) * .06);
      try { root.DA_AVATARS.draw(g, f.spec, 0, -fh * .51, fh, { pose: CHEER }); } catch (e) { /* a figure that cannot be drawn is left out */ }
      g.restore();
    });
  }

  function celebrate(o = {}) {
    close();
    const seed = o.seed || 1, still = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (!doc.getElementById('da-victory-css')) { const s = doc.createElement('style'); s.id = 'da-victory-css'; s.textContent = CSS; doc.head.appendChild(s); }
    const el = doc.createElement('div'); el.className = 'da-victory';
    const told = o.highlights && o.highlights.first && o.highlights.first.length ? o.highlights : null;
    const screens = told ? told.first.slice() : [], extra = told ? told.more.slice() : [];
    let team = figures(o.players || []), at = -1; // -1 is the champion card, then one screen per highlight
    const soundBtn = () => '<button type="button" class="btn" data-vic="sound" aria-pressed="' + !muted() + '">' + (muted() ? 'Sound off' : 'Sound on') + '</button>';
    const btn = (act, label, main) => '<button type="button" class="btn' + (main ? ' primary' : '') + '" data-vic="' + act + '">' + label + '</button>';
    function champion() {
      return CUP + '<span class="eyebrow">' + esc(o.sub || 'Campaign complete') + '</span><h2 id="da-victory-title">Campaign Champion!</h2>' +
        (o.team ? '<p><b>' + esc(o.team) + '</b><br>beat every challenge and took the Multiverse Siege.</p>' : '') +
        (team.length ? '<canvas class="team" aria-hidden="true"></canvas>' : '') +
        '<div class="acts">' + (told ? btn('next', 'See your highlights', true) + btn('close', 'Skip') : btn('close', 'See your ten victories', true)) + soundBtn() + '</div>';
    }
    function highlight(h) {
      const end = at === screens.length - 1;
      return '<span class="eyebrow">Campaign highlight ' + (at + 1) + ' of ' + screens.length + '</span><h3 id="da-victory-title">' + esc(h.title) + '</h3>' +
        '<div class="value' + (h.value.length > 14 ? ' long' : '') + '">' + esc(h.value) + '</div>' + (team.length ? '<canvas class="team" aria-hidden="true"></canvas>' : '') + '<p>' + esc(h.text) + '</p>' +
        (h.rows.length ? '<ol class="rest">' + h.rows.map(([k, x]) => '<li><span>' + esc(k) + '</span><b>' + esc(x) + '</b></li>').join('') + '</ol>' : '') +
        (h.note ? '<p class="small">' + esc(h.note) + '</p>' : '') +
        '<div class="dots" aria-hidden="true">' + screens.map((_, i) => '<i' + (i === at ? ' class="on"' : '') + '></i>').join('') + '</div>' +
        '<div class="acts">' + (!end ? btn('next', 'Next', true) : extra.length ? btn('more', 'View ' + extra.length + ' more', true) : btn('close', 'See your ten victories', true)) +
        btn('back', 'Back') + (end && !extra.length ? '' : btn('close', 'Done')) + soundBtn() + '</div>';
    }
    el.innerHTML = '<canvas class="sky" aria-hidden="true"></canvas><div class="da-victory-card" role="dialog" aria-modal="true" aria-labelledby="da-victory-title">' + champion() + '</div><canvas class="sky front" aria-hidden="true"></canvas>';
    const card = el.querySelector('.da-victory-card');
    doc.body.appendChild(el);
    const app = doc.getElementById('app'); if (app) app.inert = true;
    const [back, front] = el.querySelectorAll('canvas.sky'), r = rng(seed + 5);
    let stage = el.querySelector('canvas.team');
    const state = open = { el, app, raf: 0, sound: startSound(seed) };
    el.addEventListener('click', e => {
      const act = e.target.closest('[data-vic]')?.dataset.vic;
      if (act === 'close') close();
      if (act === 'more') screens.push(...extra.splice(0));
      if (act === 'next' || act === 'more') go(1);
      if (act === 'back') go(-1);
      if (act === 'sound') {
        const off = !muted(); try { store()?.setItem(MUTE_KEY, off ? '1' : '0'); } catch (err) { /* not remembered */ }
        state.sound?.mute(off); e.target.textContent = off ? 'Sound off' : 'Sound on'; e.target.setAttribute('aria-pressed', String(!off));
      }
    });
    // Turns to the next or previous screen and sends up a handful of confetti with it.
    function go(step) {
      const to = Math.max(-1, Math.min(screens.length - 1, at + step));
      if (to === at) return;
      at = to; team = figures(at < 0 ? o.players || [] : screens[at].players || []);
      card.innerHTML = at < 0 ? champion() : highlight(screens[at]);
      card.classList.toggle('told', at >= 0); card.scrollTop = 0;
      card.style.animation = 'none'; void card.offsetWidth; card.style.animation = still ? '' : (step > 0 ? 'da-vic-next' : 'da-vic-prev') + ' .32s ease-out';
      stage = card.querySelector('canvas.team');
      card.querySelector('.btn.primary').focus({ preventScroll: true });
      if (still) { stillLife(); return; }
      state.sound?.ding(Math.max(0, at)); state.puff = true;
    }
    state.go = go;
    doc.addEventListener('keydown', onKey, true);
    el.querySelector('.btn.primary').focus({ preventScroll: true });

    const paper = [], sparks = [], rockets = show(seed).map(f => ({ ...f }));
    const flake = (x, y, vx, vy) => paper.push({ x, y, vx, vy, w: 5 + r() * 6, h: 8 + r() * 7, c: COLOURS[Math.floor(r() * COLOURS.length)], a: r() * 6.28, va: (r() - .5) * 9, tilt: r() * 6.28, vt: 4 + r() * 7, front: r() < .22 });
    let last = 0, start = 0, rain = 0, volley = 0;
    function frame(ms) {
      if (open !== state) return;
      if (!start) start = last = ms;
      const t = (ms - start) / 1000, dt = Math.min(.05, (ms - last) / 1000); last = ms;
      const [g, W, H] = fit(back), [gf] = fit(front), unit = Math.min(W, H * 1.3);
      // Confetti cannons from both lower corners, twice, then a steady fall from above.
      if (volley < 2 && t > volley * 1.6 + .1) { volley++; for (let i = 0; i < 80; i++) { const side = i % 2; flake(side ? W + 6 : -6, H * .86, (side ? -1 : 1) * W * (.25 + r() * .75), -H * (.75 + r() * .85)); } }
      if (state.puff) { state.puff = false; for (let i = 0; i < 36; i++) flake(W * (.3 + r() * .4), H * .3, (r() - .5) * W * 1.3, -H * (.2 + r() * .4)); }
      if (t < LENGTH) for (rain += dt * Math.min(34, W / 16); rain > 1; rain--) flake(r() * W, -14, (r() - .5) * 50, 60 + r() * 60);
      for (const f of rockets) {
        if (f.done || t < f.at) continue;
        const u = (t - f.at) / (f.burst - f.at), x = f.x * W, y = H + (f.y * H - H) * (1 - Math.pow(1 - Math.min(1, u), 2));
        if (u < 1) { sparks.push({ x: x + (r() - .5) * 3, y, vx: 0, vy: 30, life: .35, age: 0, hue: 44, s: 1.8 }); continue; }
        f.done = true;
        for (let i = 0; i < 64; i++) { const a = i / 64 * 6.283, v = unit * f.size * (i % 3 ? .42 : .24) * (.86 + r() * .28); sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .95 + r() * .6, age: 0, hue: i % 3 ? f.hue : 48, s: 2.4, drag: 1.7 }); }
        sparks.push({ x, y, vx: 0, vy: 0, life: .22, age: 0, hue: f.hue, flash: unit * .26 * f.size });
      }
      // On a phone the pop-up fills the width, so the fireworks go off in front of it instead of behind.
      const gs = W < 700 ? gf : g; gs.save(); gs.globalCompositeOperation = 'lighter'; gs.lineCap = 'round';
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i]; p.age += dt; if (p.age >= p.life) { sparks.splice(i, 1); continue; }
        const k = 1 - p.age / p.life;
        if (p.flash) { const gr = gs.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.flash); gr.addColorStop(0, `hsla(${p.hue},100%,85%,${.7 * k})`); gr.addColorStop(1, 'hsla(0,0%,0%,0)'); gs.fillStyle = gr; gs.fillRect(p.x - p.flash, p.y - p.flash, p.flash * 2, p.flash * 2); continue; }
        if (p.drag) { const d = Math.exp(-p.drag * dt); p.vx *= d; p.vy = p.vy * d + 90 * dt; }
        p.x += p.vx * dt; p.y += p.vy * dt;
        gs.strokeStyle = `hsla(${p.hue},100%,${62 + 25 * k}%,${Math.min(1, k * 1.6)})`; gs.lineWidth = p.s * (.5 + k * .6);
        gs.beginPath(); gs.moveTo(p.x, p.y); gs.lineTo(p.x - p.vx * .045, p.y - p.vy * .045 + .1); gs.stroke();
      }
      gs.restore();
      for (let i = paper.length - 1; i >= 0; i--) {
        const p = paper[i], d = Math.exp(-1.5 * dt);
        p.vx *= d; p.vy = p.vy < 0 ? p.vy * d + 420 * dt : Math.min(150, p.vy + 210 * dt); p.x += (p.vx + Math.sin(p.tilt * .5) * 28) * dt; p.y += p.vy * dt; p.a += p.va * dt * .5; p.tilt += p.vt * dt;
        if (p.y > H + 20) { paper.splice(i, 1); continue; }
        const c = p.front && at < 0 ? gf : g; // highlight screens keep their text clear
         c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.scale(1, Math.cos(p.tilt)); c.fillStyle = p.c; c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); c.restore();
      }
      if (stage) drawTeam(stage, team, t, false);
      state.raf = root.requestAnimationFrame(frame);
    }
    // With reduced motion asked for, the page holds one still picture: confetti laid out, nobody moving.
    function stillLife() {
      if (open !== state) return;
      const [g, W, H] = fit(back), q = rng(seed); fit(front);
      for (let i = 0; i < 90; i++) { g.save(); g.translate(q() * W, q() * H); g.rotate(q() * 6.28); g.fillStyle = COLOURS[i % COLOURS.length]; g.fillRect(-4, -6, 8, 4 + q() * 8); g.restore(); }
      if (stage) drawTeam(stage, team, 0, true);
    }
    if (still) { stillLife(); state.resize = stillLife; root.addEventListener('resize', stillLife); }
    else state.raf = root.requestAnimationFrame(frame);
    return true;
  }
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (open && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); open.go(e.key === 'ArrowRight' ? 1 : -1); return; }
    if (e.key !== 'Tab' || !open) return;
    const all = [...open.el.querySelectorAll('button')], i = all.indexOf(doc.activeElement);
    e.preventDefault(); all[(i + (e.shiftKey ? -1 : 1) + all.length) % all.length].focus();
  }
  function close() {
    if (!open) return;
    const s = open; open = null;
    root.cancelAnimationFrame(s.raf); s.sound?.close(); s.el.remove();
    if (s.resize) root.removeEventListener('resize', s.resize);
    if (s.app) s.app.inert = false;
    doc.removeEventListener('keydown', onKey, true);
  }
  Object.assign(api, { celebrate, close, isOpen: () => !!open });
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
