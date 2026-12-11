/* Battle Viewer in the game: every Battle Royale result can be watched as an animated battle.
 *
 * Loaded by the game page after its main script. It asks the recorder to keep what a replay needs
 * for each Battle Royale the game resolves (record.js `install`), and gives the result screens one
 * call, button(), that returns a "Watch the battle" button and opens the battle by itself the
 * first time a result is shown. The battle is a full-screen overlay; the result screen is
 * underneath when it ends or is skipped.
 *
 * Nothing here decides or changes a result, and no character numbers are shown.
 */
(function (root) {
  'use strict';
  if (!root || typeof root.playGame !== 'function' || !root.DA_BATTLE_RECORDER) return;

  const replays = root.DA_BATTLE_RECORDER.install(root);
  const doc = typeof document !== 'undefined' && document.body ? document : null;
  const offers = new Map(), seen = new Set(), KEEP = 40;
  let overlay = null, player = null;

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
    if (doc && !seen.has(key)) {
      // Open by itself once the result screen is really on the page.
      root.setTimeout(() => {
        if (seen.has(key) || overlay) return;
        if ([...doc.querySelectorAll('[data-battle-watch]')].some(b => b.dataset.battleWatch === key)) open(key);
      }, 60);
    }
    return '<p class="da-battle-watch"><button type="button" class="btn primary" data-battle-watch="' + esc(key) + '">&#9654; Watch the battle</button></p>';
  }

  function close() {
    if (player) { player.destroy(); player = null; }
    if (overlay) { overlay.remove(); overlay = null; }
    if (doc) doc.removeEventListener('keydown', onKey, true);
  }
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    else if (e.code === 'Space' && player) { e.preventDefault(); e.stopPropagation(); player.toggle(); }
  }

  function open(key) {
    const offer = offers.get(key);
    if (!doc || !offer || !root.DA_BATTLE_VIEWER) return false;
    let replay;
    try { replay = replays.replayFor(offer.combat, offer.names); } catch (e) { replay = null; if (root.console) root.console.warn('Battle viewer could not build this replay:', e); }
    if (!replay || !replay.events.length) return false;
    seen.add(key); close();

    overlay = doc.createElement('div');
    overlay.className = 'da-theater';
    overlay.setAttribute('role', 'dialog'); overlay.setAttribute('aria-modal', 'true'); overlay.setAttribute('aria-label', 'Battle Royale: ' + offer.names.join(' against '));
    overlay.innerHTML = '<div class="da-theater-stage"><canvas></canvas></div>' +
      '<div class="da-theater-bar"><button type="button" data-t="play">Pause</button><button type="button" data-t="restart">Restart</button>' +
      '<span class="da-theater-speeds"><button type="button" data-speed="1" class="on">1x</button><button type="button" data-speed="2">2x</button><button type="button" data-speed="4">4x</button></span>' +
      '<input type="range" min="0" max="1000" value="0" aria-label="Battle timeline">' +
      '<button type="button" data-t="close" class="go">Skip to result</button></div>';
    doc.body.appendChild(overlay);
    const canvas = overlay.querySelector('canvas'), scrub = overlay.querySelector('input'), playBtn = overlay.querySelector('[data-t=play]'), closeBtn = overlay.querySelector('[data-t=close]');
    player = root.DA_BATTLE_VIEWER.create(canvas, replay, {});
    let scrubbing = false;
    player.onFrame(p => {
      const ended = p.time >= p.duration;
      playBtn.textContent = p.playing ? 'Pause' : ended ? 'Replay' : 'Play';
      closeBtn.textContent = ended ? 'Continue' : 'Skip to result';
      if (!scrubbing) scrub.value = Math.round(p.time / p.duration * 1000);
    });
    overlay.addEventListener('click', e => {
      const t = e.target.closest('button'); if (!t || !player) return;
      if (t.dataset.t === 'close') close();
      else if (t.dataset.t === 'play') { if (player.time >= player.duration) player.seek(0); player.toggle(); }
      else if (t.dataset.t === 'restart') { player.seek(0); player.play(); }
      else if (t.dataset.speed) { for (const b of overlay.querySelectorAll('[data-speed]')) b.classList.toggle('on', b === t); player.setSpeed(Number(t.dataset.speed)); }
    });
    scrub.addEventListener('input', () => { scrubbing = true; player.seek(scrub.value / 1000 * player.duration); });
    scrub.addEventListener('change', () => { scrubbing = false; });
    doc.addEventListener('keydown', onKey, true);
    player.play();
    closeBtn.focus();
    return true;
  }

  if (doc) {
    const css = doc.createElement('style');
    css.textContent = '.da-theater{position:fixed;inset:0;z-index:9999;background:#05060c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:10px;box-sizing:border-box}' +
      '.da-theater-stage{flex:1 1 auto;min-height:0;width:100%;display:flex;align-items:center;justify-content:center}' +
      '.da-theater canvas{display:block;max-width:100%;max-height:100%;aspect-ratio:16/9;width:min(100%,calc((100vh - 86px)*16/9));height:auto;border-radius:10px;background:#111}' +
      '.da-theater-bar{flex:0 0 auto;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;width:min(100%,980px)}' +
      '.da-theater-bar button{font:600 15px system-ui,sans-serif;color:#fff;background:#232842;border:1px solid #3a4268;border-radius:8px;padding:9px 14px;min-height:40px;cursor:pointer}' +
      '.da-theater-bar button.on{background:#3d5bf0;border-color:#3d5bf0}.da-theater-bar button.go{background:#f2c81e;border-color:#f2c81e;color:#1b1b24}' +
      '.da-theater-bar input{flex:1 1 160px;min-width:120px}.da-theater-speeds{display:inline-flex;gap:4px}' +
      '.da-battle-watch{margin:12px 0}';
    doc.head.appendChild(css);
    doc.addEventListener('click', e => {
      const b = e.target && e.target.closest && e.target.closest('[data-battle-watch]');
      if (b) { e.preventDefault(); open(b.dataset.battleWatch); }
    });
  }

  root.DA_BATTLE_THEATER = { button, open, close, replays, isOpen: () => !!overlay };
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
