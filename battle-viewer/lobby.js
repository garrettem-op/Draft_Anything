/* Hero-select lobby for the game's own draft screens.
 *
 * The game's character lists are drawn as a grid of stand-in toy figures (avatars.js). Tapping a
 * figure shows it large with its name; "Lock in" (or a second tap) makes the pick through the game's
 * own pick action, so nothing about drafting rules lives here. No character numbers are shown.
 *
 *   hex(c)            -> HTML for a small figure portrait (drawn when it scrolls into view)
 *   previewHTML(o)    -> HTML for the preview strip of a picker ({pickAct, infoAct, slot, slotName, current})
 *   sync()            -> draw pending figures and refresh the preview (runs by itself after every render)
 */
(function (root) {
  'use strict';
  if (!root) return;
  const doc = typeof document !== 'undefined' ? document : null;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const known = new Map(), specs = new Map();
  let preview = null; // {slot, cid}

  const ready = () => !!(doc && root.DA_AVATARS && root.DA_BATTLE_RECORDER);
  function figure(c) {
    if (!specs.has(c.id)) specs.set(c.id, root.DA_AVATARS.spec(root.DA_BATTLE_RECORDER.describe(root, c)));
    return specs.get(c.id);
  }
  // A figure portrait. `full` shows the whole toy; otherwise head and shoulders.
  function hex(c, o = {}) {
    if (!c || !ready()) return '';
    known.set(c.id, c);
    return '<span class="' + (o.cls || 'hero-hex') + '"><canvas class="hero-fig" data-fig="' + esc(c.id) + '"' + (o.full ? ' data-full="1"' : '') + ' width="' + (o.px || 112) + '" height="' + (o.px || 112) + '" aria-hidden="true"></canvas></span>';
  }
  function paint(cv) {
    const c = known.get(cv.dataset.fig); cv.dataset.done = '1';
    if (!c) return;
    const px = cv.width / 2, g = cv.getContext('2d');
    g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, px, px);
    try {
      if (cv.dataset.full) root.DA_AVATARS.draw(g, figure(c), px / 2, px * .56, px * .78);
      else root.DA_AVATARS.draw(g, figure(c), px / 2, px / 2, px * .86, { bust: true });
    } catch (e) { if (root.console) root.console.warn('Figure could not be drawn for', c.n, e); }
  }
  const seen = doc && root.IntersectionObserver ? new root.IntersectionObserver(items => {
    for (const it of items) if (it.isIntersecting) { seen.unobserve(it.target); paint(it.target); }
  }, { rootMargin: '300px' }) : null;

  function previewHTML(o) {
    if (!ready()) return '';
    if (o.current) known.set(o.current.id, o.current);
    return '<div class="picker-current hero-preview" aria-live="polite" data-pick-act="' + esc(o.pickAct) + '" data-info-act="' + esc(o.infoAct || '') + '" data-slot="' + esc(o.slot || '') +
      '" data-slot-name="' + esc(o.slotName || '') + '" data-current="' + esc(o.current ? o.current.id : '') + '"' + (o.readOnly ? ' data-read-only="1"' : '') + '></div>';
  }
  function fillPreview(box) {
    const slot = box.dataset.slot;
    if (preview && preview.slot !== slot) preview = null;
    const grid = box.parentNode && box.parentNode.querySelector('.hero-grid');
    let cid = preview ? preview.cid : '';
    // The previewed character may have been taken or filtered out since.
    const tile = cid && grid ? [...grid.querySelectorAll('.cand[data-cid]')].find(b => b.dataset.cid === cid) : null;
    if (cid && (!tile || tile.disabled)) { preview = null; cid = ''; }
    if (grid) for (const b of grid.querySelectorAll('.cand.sel')) if (b !== tile) b.classList.remove('sel');
    if (tile) tile.classList.add('sel');
    const shown = cid || box.dataset.current, c = known.get(shown);
    const state = shown + '|' + (cid ? 'pick' : 'current');
    if (box.dataset.state === state) return;
    box.dataset.state = state;
    if (!c) { box.innerHTML = '<p class="hero-preview-hint">Tap a character to see them, then lock in your pick.</p>'; return; }
    const info = box.dataset.infoAct ? '<button type="button" class="btn info-button" data-act="' + esc(box.dataset.infoAct) + '" data-cid="' + esc(c.id) + '" aria-label="Where is ' + esc(c.n) + ' from?" title="Character origin">&#9432;</button>' : '';
    box.innerHTML = hex(c, { cls: 'hero-stage', full: true, px: 240 }) +
      '<span class="who"><small>' + (cid ? '' : 'Currently at ' + esc(box.dataset.slotName) + ' · ') + esc(typeof root.universeLabel === 'function' ? root.universeLabel(c.pool) : '') + '</small><b>' + esc(c.n) + '</b><small>' + esc(c.t || '') + '</small></span>' +
      '<span class="hero-preview-actions">' + info + (cid && !box.dataset.readOnly ? '<button type="button" class="btn primary hero-lock" data-act="' + esc(box.dataset.pickAct) + '" data-cid="' + esc(c.id) + '">Lock in</button>' : cid ? '' : '<span class="note">Selected</span>') + '</span>';
  }
  function sync() {
    if (!ready()) return;
    for (const box of doc.querySelectorAll('.hero-preview')) fillPreview(box);
    if (!doc.querySelector('.hero-preview')) preview = null;
    for (const cv of doc.querySelectorAll('canvas.hero-fig:not([data-done]):not([data-watch])')) {
      cv.dataset.watch = '1';
      if (seen) seen.observe(cv); else paint(cv);
    }
  }

  if (doc) {
    // First tap previews, second tap (or Lock in) picks. The pick itself is the game's own action.
    root.addEventListener('click', e => {
      const tile = e.target && e.target.closest && e.target.closest('.hero-grid .cand[data-cid]');
      if (!tile || tile.disabled || !ready()) return;
      const box = tile.closest('.picker') && tile.closest('.picker').querySelector('.hero-preview');
      if (!box || (preview && preview.cid === tile.dataset.cid && preview.slot === box.dataset.slot && !box.dataset.readOnly)) { preview = null; return; }
      e.preventDefault(); e.stopPropagation();
      preview = { slot: box.dataset.slot, cid: tile.dataset.cid };
      sync();
    }, true);
    let queued = false;
    const later = () => { if (queued) return; queued = true; root.requestAnimationFrame(() => { queued = false; sync(); }); };
    const start = () => { new root.MutationObserver(later).observe(doc.body, { childList: true, subtree: true }); sync(); };
    if (doc.body) start(); else doc.addEventListener('DOMContentLoaded', start);
  }

  root.DA_HERO_LOBBY = { hex, previewHTML, sync, ready, lockedPreview: () => preview };
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
