/* Battle Viewer in the game: every Battle Royale result can be watched as an animated battle.
 *
 * Loaded by the game page after its main script. It asks the recorder to keep what a replay needs
 * for each Battle Royale the game resolves (record.js `install`). Result screens add a replay
 * button, and the game renderer calls afterRender() to present a fresh replay before the browser
 * paints the result. The report stays hidden and inert through the rotation prompt, playback
 * and exit transition. It is revealed once the overlay closes.
 *
 * Nothing here decides or changes a result, and no character numbers are shown.
 */
(function (root) {
  'use strict';
  if (!root || typeof root.playGame !== 'function' || !root.DA_BATTLE_RECORDER) return;

  const replays = root.DA_BATTLE_RECORDER.install(root);
  const doc = typeof document !== 'undefined' && document.body ? document : null;
  const offers = new Map(), seen = new Set(), pending = new Set(), KEEP = 40;
  let overlay = null, player = null, coveredApp = null, music = null;
  // Terrain background music (data/terrain-music.js). The player's mute choice is remembered.
  const MUTE_KEY = 'da-terrain-music-muted';
  const store = () => { try { return root.localStorage || null; } catch (e) { return null; } };
  const musicMuted = () => store()?.getItem(MUTE_KEY) === '1';
  function musicFor(replay) {
    const name = replay && replay.field && replay.field.name;
    const src = name && root.DA_TERRAIN_MUSIC ? root.DA_TERRAIN_MUSIC[name] : null;
    if (!src || typeof root.Audio !== 'function') return null;
    try { const a = new root.Audio(src); a.loop = true; a.volume = 0.5; a.preload = 'auto'; return a; } catch (e) { return null; }
  }
  function musicPlay() {
    if (!music || musicMuted()) return;
    try { const p = music.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* autoplay refused */ }
  }
  // Hit sounds (battle-viewer/sounds.js), with their own remembered switch.
  const SOUND_KEY = 'da-battle-sounds-muted';
  let sounds = null;
  const soundMuted = () => store()?.getItem(SOUND_KEY) === '1';
  function musicPause() { if (music) try { music.pause(); } catch (e) { /* ignore */ } }
  const FADE = 700, LINGER = 1600;

  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  // Two results can share a match key (a tournament played again), so the fight itself is part of the key.
  const keyOf = (combat, seed) => [seed, combat.winner, combat.rounds, ...(combat.sides || []).map(s => s.damage + '/' + s.kos)].join('|');

  /* For a result screen's HTML. Returns '' when this fight was not kept (for example a result
   * restored from an earlier visit). */
  function button(combat, leftName, rightName, seed) {
    if (!replays.has(combat)) return '';
    const key = keyOf(combat, seed);
    offers.delete(key); offers.set(key, { combat, names: [leftName || 'Your team', rightName || 'Opponent'] });
    while (offers.size > KEEP) offers.delete(offers.keys().next().value);
    if (!seen.has(key)) pending.add(key);
    return '<p class="da-battle-watch"><button type="button" class="btn primary" data-battle-watch="' + esc(key) + '">&#9654; Watch the battle</button>' +
      (root.DA_OPEN_BATTLE ? ' <button type="button" class="btn" data-battle-open="' + esc(key) + '">Open battle (beta)</button>' : '') + '</p>';
  }

  function afterRender(app) {
    const fresh = new Set(pending);
    pending.clear();
    if (overlay || !fresh.size) return;
    for (const button of app.querySelectorAll('[data-battle-watch]')) {
      const key = button.dataset.battleWatch;
      if (fresh.has(key) && !seen.has(key) && open(key, app)) break;
    }
  }

  const win = doc ? doc.defaultView : null;
  const media = q => win && win.matchMedia ? win.matchMedia(q) : { matches: false };
  // A phone or tablet held upright: the battle is laid out sideways and the player is asked to turn it.
  const upright = () => media('(orientation: portrait)').matches && (media('(pointer: coarse)').matches || media('(max-width: 820px)').matches);
  let fading = 0, layoutTimer = 0;
  function layout() {
    if (!overlay) return;
    overlay.classList.toggle('turned', upright());
    if (player) player.resize();
  }
  function onResize() { layout(); if (win) { win.clearTimeout(layoutTimer); layoutTimer = win.setTimeout(layout, 250); } }
  // Best effort: real full screen and a landscape lock where the browser allows them (it needs the
  // player's tap, and iPhones allow neither; the sideways layout covers those).
  function goFullScreen() {
    try {
      const el = overlay, req = el && (el.requestFullscreen || el.webkitRequestFullscreen);
      const done = req ? req.call(el) : null;
      const lock = () => { try { const o = win.screen && win.screen.orientation; const p = o && o.lock ? o.lock('landscape') : null; if (p && p.catch) p.catch(() => {}); } catch (e) { /* not supported */ } };
      if (done && done.then) done.then(lock, () => {}); else lock();
    } catch (e) { /* not supported */ }
  }
  function leaveFullScreen() {
    try { const o = win.screen && win.screen.orientation; if (o && o.unlock) o.unlock(); } catch (e) { /* not supported */ }
    try {
      if (doc.fullscreenElement || doc.webkitFullscreenElement) { const p = (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc); if (p && p.catch) p.catch(() => {}); }
    } catch (e) { /* not supported */ }
  }
  function close() {
    if (win) { win.clearTimeout(fading); win.clearTimeout(layoutTimer); win.removeEventListener('resize', onResize); win.removeEventListener('orientationchange', onResize); }
    fading = 0;
    if (player) { player.destroy(); player = null; }
    if (sounds) { sounds.close(); sounds = null; }
    if (music) { musicPause(); music.removeAttribute('src'); music = null; }
    if (overlay) { leaveFullScreen(); overlay.remove(); overlay = null; }
    if (doc) doc.removeEventListener('keydown', onKey, true);
    if (coveredApp) {
      coveredApp.classList.remove('da-battle-covered');
      coveredApp.inert = false;
      coveredApp = null;
    }
  }
  // Keep the report covered until the exit transition is complete.
  function fadeOut() {
    if (!overlay || fading) return;
    overlay.classList.add('leaving');
    fading = win.setTimeout(close, FADE);
  }
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    else if (e.code === 'Space' && player) { e.preventDefault(); e.stopPropagation(); player.toggle(); }
  }

  function open(key, app = doc?.getElementById('app')) {
    const offer = offers.get(key);
    if (!doc || !offer) return false;
    seen.add(key);
    if (!root.DA_BATTLE_VIEWER) return false;
    try {
      const replay = replays.replayFor(offer.combat, offer.names);
      if (!replay?.events.length) return false;
      close();
      if (app) {
        coveredApp = app;
        app.classList.add('da-battle-covered');
        app.inert = true;
      }
      show(offer, replay);
      return true;
    } catch (error) {
      close();
      root.console?.warn('Battle viewer could not open this replay:', error);
      return false;
    }
  }

  // The same fight as one large running battle in 3D (open-battle.js). Only ever opened by its button.
  function openField(key) {
    const offer = offers.get(key);
    if (!doc || !offer || !root.DA_OPEN_BATTLE) return false;
    try {
      const shown = root.DA_OPEN_BATTLE.open(replays.replayFor(offer.combat, offer.names), doc.getElementById('app'));
      if (!shown && typeof root.toast === 'function') root.toast('This battle can\u2019t be shown as an open battle.');
      return shown;
    } catch (error) {
      root.DA_OPEN_BATTLE.close();
      root.console?.warn('Open battle could not start:', error);
      return false;
    }
  }

  function show(offer, replay) {
    overlay = doc.createElement('div');
    overlay.className = 'da-theater';
    overlay.setAttribute('role', 'dialog'); overlay.setAttribute('aria-modal', 'true'); overlay.setAttribute('aria-label', 'Battle Royale: ' + offer.names.join(' against '));
    overlay.innerHTML = '<div class="da-theater-frame"><div class="da-theater-stage"><canvas></canvas></div>' +
      '<div class="da-theater-bar"><button type="button" data-t="play">Pause</button><button type="button" data-t="restart">Restart</button>' +
      '<span class="da-theater-speeds"><button type="button" data-speed="1" class="on">1x</button><button type="button" data-speed="2">2x</button><button type="button" data-speed="4">4x</button></span>' +
      '<input type="range" min="0" max="1000" value="0" aria-label="Battle timeline">' +
      '<button type="button" data-t="sound" hidden aria-pressed="false">Sound on</button>' +
      '<button type="button" data-t="music" hidden aria-pressed="false">Music on</button>' +
      '<button type="button" data-t="close" class="go">Skip to result</button></div>' +
      '<div class="da-theater-turn" hidden><div class="da-theater-phone" aria-hidden="true"></div><h2>Turn your phone sideways</h2>' +
      '<p>The battle plays full screen in landscape. Your battle report follows it.</p>' +
      '<p><button type="button" data-t="start" class="go">Start the battle</button> <button type="button" data-t="close">Skip to result</button></p></div></div>';
    doc.body.appendChild(overlay);
    const canvas = overlay.querySelector('canvas'), scrub = overlay.querySelector('input'), playBtn = overlay.querySelector('[data-t=play]'), closeBtn = overlay.querySelector('.da-theater-bar [data-t=close]');
    const turn = overlay.querySelector('.da-theater-turn');
    sounds = root.DA_BATTLE_SOUNDS ? root.DA_BATTLE_SOUNDS.create(win) : null;
    player = root.DA_BATTLE_VIEWER.create(canvas, replay, { onCue: cue => { if (sounds && !soundMuted()) sounds.play(cue); } });
    const soundBtn = overlay.querySelector('[data-t=sound]');
    const soundLabel = () => { soundBtn.textContent = soundMuted() ? 'Sound off' : 'Sound on'; soundBtn.setAttribute('aria-pressed', String(!soundMuted())); };
    if (sounds) { soundBtn.hidden = false; soundLabel(); }
    music = musicFor(replay);
    const musicBtn = overlay.querySelector('[data-t=music]');
    const musicLabel = () => { musicBtn.textContent = musicMuted() ? 'Music off' : 'Music on'; musicBtn.setAttribute('aria-pressed', String(!musicMuted())); };
    if (music) { musicBtn.hidden = false; musicLabel(); }
    let wasPlaying = false;
    let scrubbing = false, started = false, finished = false;
    const start = gesture => {
      if (started || !player) return;
      started = true; turn.hidden = true;
      if (gesture) goFullScreen();
      layout(); player.seek(0); player.play(); musicPlay(); closeBtn.focus();
    };
    player.onFrame(p => {
      const ended = p.time >= p.duration;
      playBtn.textContent = p.playing ? 'Pause' : 'Play';
      if (music && started && p.playing !== wasPlaying) { if (p.playing) musicPlay(); else musicPause(); }
      wasPlaying = p.playing;
      if (!scrubbing) scrub.value = Math.round(p.time / p.duration * 1000);
      // The battle is over: hold the final scene for a moment, then fade to the report.
      if (ended && started && !scrubbing && !finished) { finished = true; fading = win.setTimeout(() => { fading = 0; fadeOut(); }, LINGER); }
      if (!ended && finished && !overlay.classList.contains('leaving')) { finished = false; win.clearTimeout(fading); fading = 0; }
    });
    overlay.addEventListener('click', e => {
      if (sounds && !soundMuted()) sounds.wake(); // any tap lets the browser play sound
      const t = e.target.closest('button'); if (!t || !player) return;
      if (t.dataset.t === 'close') { win.clearTimeout(fading); fading = 0; fadeOut(); }
      else if (t.dataset.t === 'start') start(true);
      else if (t.dataset.t === 'sound') { try { store()?.setItem(SOUND_KEY, soundMuted() ? '0' : '1'); } catch (err) { /* private mode */ } soundLabel(); if (sounds && !soundMuted()) sounds.wake(); }
      else if (t.dataset.t === 'music') { const off = !musicMuted(); try { store()?.setItem(MUTE_KEY, off ? '1' : '0'); } catch (err) { /* private mode */ } musicLabel(); if (off) musicPause(); else if (player.playing !== false) musicPlay(); }
      else if (t.dataset.t === 'play') { if (player.time >= player.duration) player.seek(0); player.toggle(); }
      else if (t.dataset.t === 'restart') { player.seek(0); player.play(); }
      else if (t.dataset.speed) { for (const b of overlay.querySelectorAll('[data-speed]')) b.classList.toggle('on', b === t); player.setSpeed(Number(t.dataset.speed)); }
    });
    scrub.addEventListener('input', () => { scrubbing = true; player.seek(scrub.value / 1000 * player.duration); });
    scrub.addEventListener('change', () => { scrubbing = false; });
    doc.addEventListener('keydown', onKey, true);
    win.addEventListener('resize', onResize); win.addEventListener('orientationchange', onResize);
    if (upright()) {
      // Wait for the player: turning the phone starts the battle, and so does the button.
      player.pause(); turn.hidden = false;
      const turned = () => { if (!turn.isConnected || started) return; if (!upright()) start(false); else win.setTimeout(turned, 300); };
      win.setTimeout(turned, 300);
      turn.querySelector('[data-t=start]').focus();
    } else start(false);
  }

  if (doc) {
    const css = doc.createElement('style');
    css.textContent = '.da-theater{--tw:100vw;--th:100vh;position:fixed;inset:0;z-index:9999;background:#05060c;opacity:1;transition:opacity ' + FADE + 'ms ease;animation:da-theater-in .35s ease}' +
      // The frame, not the overlay, is what turns: a full-screen element cannot be rotated itself.
      '.da-theater-frame{position:absolute;left:0;top:0;width:var(--tw);height:var(--th);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:10px;box-sizing:border-box}' +
      '@supports (height:100dvh){.da-theater{--th:100dvh}}' +
      '@keyframes da-theater-in{from{opacity:0}to{opacity:1}}' +
      '.da-theater.leaving{opacity:0;pointer-events:none}' +
      // A phone held upright: lay the battle out along the long side, so it is upright once the phone is turned.
      '.da-theater.turned{--tw:100vh;--th:100vw}.da-theater.turned .da-theater-frame{left:100%;transform:rotate(90deg);transform-origin:top left}' +
      '@supports (height:100dvh){.da-theater.turned{--tw:100dvh}}' +
      '.da-theater-stage{flex:1 1 auto;min-height:0;width:100%;display:flex;align-items:center;justify-content:center}' +
      '.da-theater canvas{display:block;max-width:100%;max-height:100%;aspect-ratio:16/9;width:min(100%,calc((var(--th) - 86px)*16/9));height:auto;border-radius:10px;background:#111}' +
      '.da-theater-bar{flex:0 0 auto;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;width:min(100%,980px)}' +
      '.da-theater button{font:600 15px system-ui,sans-serif;color:#fff;background:#232842;border:1px solid #3a4268;border-radius:8px;padding:9px 14px;min-height:40px;cursor:pointer}' +
      '.da-theater-bar button.on{background:#3d5bf0;border-color:#3d5bf0}.da-theater button.go{background:#f2c81e;border-color:#f2c81e;color:#1b1b24}' +
      '.da-theater-bar input{flex:1 1 160px;min-width:120px}.da-theater-speeds{display:inline-flex;gap:4px}' +
      '.da-theater-turn{position:absolute;inset:0;z-index:2;background:rgba(5,6,12,.94);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:20px;font:500 16px system-ui,sans-serif}' +
      '.da-theater-turn[hidden]{display:none}.da-theater-turn h2{margin:6px 0 0;font:800 24px system-ui,sans-serif}.da-theater-turn p{margin:0;max-width:34em;color:#c9d0de}' +
      '.da-theater-phone{width:46px;height:84px;border:4px solid #f2c81e;border-radius:10px;box-sizing:border-box;animation:da-theater-tilt 2.2s ease-in-out infinite}' +
      '.da-theater.turned .da-theater-phone{animation-name:da-theater-tilt-back}' +
      '@keyframes da-theater-tilt{0%,25%{transform:rotate(0)}60%,100%{transform:rotate(90deg)}}' +
      '@keyframes da-theater-tilt-back{0%,25%{transform:rotate(-90deg)}60%,100%{transform:rotate(0)}}' +
      '@media (max-height:520px),(max-width:520px){.da-theater-frame{padding:4px;gap:4px}.da-theater canvas{width:min(100%,calc((var(--th) - 52px)*16/9));border-radius:6px}.da-theater-bar button{font-size:13px;padding:5px 10px;min-height:34px}.da-theater-bar{gap:5px;flex-wrap:nowrap}.da-theater-bar input{min-width:60px}}' +
      '@media (prefers-reduced-motion:reduce){.da-theater,.da-theater-phone{animation:none}}' +
      '.da-battle-covered{visibility:hidden}.da-battle-watch{margin:12px 0;display:flex;flex-wrap:wrap;gap:8px}';
    doc.head.appendChild(css);
    doc.addEventListener('click', e => {
      const b = e.target && e.target.closest && e.target.closest('[data-battle-watch]');
      if (b) { e.preventDefault(); open(b.dataset.battleWatch); return; }
      const o = e.target && e.target.closest && e.target.closest('[data-battle-open]');
      if (o) { e.preventDefault(); openField(o.dataset.battleOpen); }
    });
  }

  root.DA_BATTLE_THEATER = { button, afterRender, open, close, replays, isOpen: () => !!overlay };
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
