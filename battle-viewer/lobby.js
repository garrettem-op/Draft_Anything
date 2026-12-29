/* Hero-select lobby for the game's own draft screens.
 *
 * The game's character lists are drawn as a grid of stand-in toy figures (avatars.js). Tapping a
 * figure shows it large with its name; "Lock in" (or a second tap) makes the pick through the game's
 * own pick action, so nothing about drafting rules lives here. No character numbers are shown.
 *
 *   hex(c)            -> HTML for a small figure portrait (drawn when it scrolls into view)
 *   previewHTML(o)    -> HTML for the preview strip of a picker ({pickAct, infoAct, slot, slotName, current, readOnly, label, note})
 *   lineupHTML(o)     -> HTML for a team's live line-up canvas ({kind:'group'|'strip', team, key, sel, picks:[[slot, character|null]]})
 *   lineup()          -> what the line-ups drew last frame (for tests)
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
  // A form can have a look of its own, so it is not kept under its base character's id.
  const figKey = c => c.id + (c.variantBase ? '~' + c.n : '');
  function figure(c) {
    if (!specs.has(figKey(c))) specs.set(figKey(c), root.DA_AVATARS.spec(root.DA_BATTLE_RECORDER.describe(root, c)));
    return specs.get(figKey(c));
  }
  // A figure portrait. `full` shows the whole toy; otherwise head and shoulders.
  function hex(c, o = {}) {
    if (!c || !ready()) return '';
    known.set(figKey(c), c);
    return '<span class="' + (o.cls || 'hero-hex') + '"><canvas class="hero-fig" data-fig="' + esc(figKey(c)) + '"' + (o.full ? ' data-full="1"' : '') + ' width="' + (o.px || 112) + '" height="' + (o.px || 112) + '" aria-hidden="true"></canvas></span>';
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
    if (o.current) known.set(figKey(o.current), o.current);
    return '<div class="picker-current hero-preview" aria-live="polite" data-pick-act="' + esc(o.pickAct) + '" data-info-act="' + esc(o.infoAct || '') + '" data-slot="' + esc(o.slot || '') +
      '" data-slot-name="' + esc(o.slotName || '') + '" data-current="' + esc(o.current ? figKey(o.current) : '') + '"' + (o.readOnly ? ' data-read-only="1"' : '') +
      (o.label ? ' data-label="' + esc(o.label) + '"' : '') + (o.note ? ' data-note="' + esc(o.note) + '"' : '') + '></div>';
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
    const info = box.dataset.infoAct ? '<button type="button" class="btn info-button" data-act="' + esc(box.dataset.infoAct) + '" data-cid="' + esc(c.id) + '" aria-label="About ' + esc(c.n) + ': where they are from" title="Character info">&#9432;</button>' : '';
    box.innerHTML = hex(c, { cls: 'hero-stage', full: true, px: 240 }) +
      '<span class="who"><small>' + (cid ? '' : box.dataset.label ? esc(box.dataset.label) + ' · ' : 'Currently at ' + esc(box.dataset.slotName) + ' · ') + esc(typeof root.characterFromLabel === 'function' ? root.characterFromLabel(c) : typeof root.universeLabel === 'function' ? root.universeLabel(c.pool) : '') + '</small><b>' + esc(c.n) + '</b><small>' + esc(c.t || '') + '</small></span>' +
      '<span class="hero-preview-actions">' + info + (cid && !box.dataset.readOnly ? '<button type="button" class="btn primary hero-lock" data-act="' + esc(box.dataset.pickAct) + '" data-cid="' + esc(c.id) + '">Lock in</button>' : cid ? '' : '<span class="note">' + esc(box.dataset.note || 'Selected') + '</span>') + '</span>';
  }
  function sync() {
    if (!ready()) return;
    for (const box of doc.querySelectorAll('.hero-preview')) fillPreview(box);
    if (!doc.querySelector('.hero-preview')) preview = null;
    for (const cv of doc.querySelectorAll('canvas.hero-fig:not([data-done]):not([data-watch])')) {
      cv.dataset.watch = '1';
      if (seen) seen.observe(cv); else paint(cv);
    }
    startLineups();
    syncSheet();
  }

  // ------------------------------------------------------------ live team line-up
  // The drafted figures of a team standing together and moving: everyone breathes, flyers hover,
  // big characters are drawn big, and a character who has just been locked in makes an entrance.
  // Looks only: it reads the roster the game already holds and changes nothing.
  const lineups = new Map(); // key -> Map(slot -> {id, since})
  const stageSpecs = new Map();
  const still = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const now = () => (root.performance ? root.performance.now() : Date.now()) / 1000;
  const hash01 = (s, salt) => { let h = 2166136261 ^ salt; for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return ((h >>> 0) % 10007) / 10007; };
  function lineupHTML(o) {
    if (!ready()) return '';
    for (const [, c] of o.picks) if (c) known.set(figKey(c), c);
    const cv = '<canvas class="lobby-lineup ' + esc(o.kind) + '" data-team="' + esc(o.team) + '" data-key="' + esc(o.key) + '" data-sel="' + esc(o.sel || '') + '" data-picks="' +
      esc(o.picks.map(([slot, c]) => slot + '=' + (c ? figKey(c) : '')).join('|')) + '" aria-hidden="true"></canvas>';
    return o.kind === 'group' ? '<div class="lobby-stage">' + cv + '</div>' : cv;
  }
  // How a character carries itself on the stage: {scale, hover, entrance}.
  function manner(c) {
    const d = root.DA_BATTLE_RECORDER.describe(root, c), tags = d.tags || [], s = figure(c), size = c.a ? c.a[3] : 50;
    const giant = tags.includes('giant-sized');
    const hover = tags.includes('natural-flight') || tags.includes('powered-flight') || !!s.ghostly;
    const scale = Math.max(.58, Math.min(1.5, .58 + size / 100 * .86)) * (giant ? 1.22 : 1);
    const caster = ['spellcaster', 'self-teleport', 'telekinesis', 'portals'].some(t => tags.includes(t));
    const entrance = hover ? 'swoop' : giant || size >= 88 ? 'slam' : caster ? 'appear' : size <= 38 ? 'flip' : hash01(c.id, 3) < .5 ? 'leap' : 'cheer';
    const element = s.aura || (tags.includes('fire-control') ? 'fire' : tags.includes('electric-control') ? 'electric' : tags.includes('ice-control') ? 'ice' : null);
    return { scale, hover, entrance, element, phase: hash01(c.id, 1) * 6.28, pace: .85 + hash01(c.id, 2) * .4, slow: giant || size >= 88 };
  }
  const manners = new Map();
  const mannerOf = c => { if (!manners.has(figKey(c))) manners.set(figKey(c), manner(c)); return manners.get(figKey(c)); };
  function stageSpec(c) {
    if (!stageSpecs.has(figKey(c))) stageSpecs.set(figKey(c), Object.assign({}, figure(c), { height: 1.12 }));
    return stageSpecs.get(figKey(c));
  }
  const ENTER = 1.5, GLYPH = { swoop: '➶', slam: '!', appear: '✦', flip: '♪', leap: '★', cheer: '!' };
  const ELEMENT = { fire: '#ff8a2a', electric: '#fff36b', ice: '#9fe8ff', psychic: '#ff8fd8', cosmic: '#ffe9a0', water: '#6fb8ff', dark: '#9a6bff', fury: '#ff2f2a' };
  const ease = x => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);
  // Draws one figure with its feet at (x, floor). h is the height of an average-sized figure.
  function drawActor(g, c, x, floor, h, t, since, lead) {
    const m = mannerOf(c), age = t - since, entering = !still && age >= 0 && age < ENTER, u = age / ENTER;
    let dy = 0, sx = 1, sy = 1, rot = 0, alpha = 1, flipX = 1, shake = 0;
    const lift = m.hover ? h * (.2 + .05 * Math.sin(t * 1.7 * m.pace + m.phase)) : 0;
    if (!still) {
      const b = Math.sin(t * (m.slow ? 1.3 : 2.2) * m.pace + m.phase);
      sy = 1 + .022 * b; sx = 1 - .014 * b; rot = (m.hover ? .05 : .018) * Math.sin(t * 1.1 * m.pace + m.phase * 1.7);
      // Now and then a grounded figure hops or looks about.
      const cycle = 5 + m.phase, k = ((t + m.phase * 3) % cycle) / .7;
      if (!m.hover && !m.slow && k < 1) dy -= h * .1 * Math.sin(k * Math.PI);
      if (m.slow && k < 1) rot += .03 * Math.sin(k * Math.PI * 2);
    }
    if (entering) {
      if (m.entrance === 'swoop') { const e = ease(u * 1.6); dy -= (1 - e) * h * 2.4; x += (1 - e) * h * .9 * lead; rot += (1 - e) * .5 * lead; }
      else if (m.entrance === 'slam') { const fall = Math.min(1, u / .32); dy -= (1 - fall * fall) * h * 2.6; if (u > .32) { const r = (u - .32) / .68; sy *= 1 - .22 * Math.exp(-r * 7) * Math.cos(r * 16); sx *= 1 + .16 * Math.exp(-r * 7) * Math.cos(r * 16); shake = Math.exp(-r * 6); } }
      else if (m.entrance === 'appear') { const e = ease(u * 2.2); alpha = e; const pop = 1 + .28 * Math.sin(Math.min(1, u * 1.8) * Math.PI); sx *= e * pop; sy *= e * pop; }
      else if (m.entrance === 'flip') { const hop = Math.abs(Math.sin(u * Math.PI * 2)); dy -= hop * h * .55 * (1 - u * .4); flipX = Math.cos(u * Math.PI * 4); }
      else if (m.entrance === 'leap') { dy -= Math.sin(Math.min(1, u * 1.25) * Math.PI) * h * .7; rot += Math.sin(u * Math.PI * 2) * .22; if (u > .8) { sy *= 1 - .1 * Math.sin((u - .8) * 5 * Math.PI); } }
      else { const hop = Math.abs(Math.sin(u * Math.PI * 3)); dy -= hop * h * .3 * (1 - u * .5); sy *= 1 + .08 * hop; rot += .12 * Math.sin(u * Math.PI * 6); }
    }
    const k = m.scale, fh = h * k;
    // shadow on the floor
    const air = Math.min(1, (lift - dy) / (h * 1.2));
    g.save(); g.globalAlpha = .34 * (1 - air * .6) * alpha; g.fillStyle = '#04050c'; g.beginPath(); g.ellipse(x, floor, fh * .3 * (1 - air * .45), fh * .07 * (1 - air * .45), 0, 0, 7); g.fill(); g.restore();
    if (entering && m.entrance === 'slam' && u > .32) { const r = (u - .32) / .68; g.save(); g.globalAlpha = .5 * (1 - r); g.strokeStyle = '#d9d2c0'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, floor, fh * (.3 + r * .7), fh * (.06 + r * .1), 0, 0, 7); g.stroke(); g.restore(); }
    g.save(); g.translate(x, floor - lift + dy); g.rotate(rot); g.scale(sx * flipX, sy); g.globalAlpha = alpha;
    try { root.DA_AVATARS.draw(g, stageSpec(c), 0, -fh * .51, fh); } catch (e) { /* a figure that cannot be drawn is left out */ }
    g.restore();
    if (entering) {
      // The entrance flourish: a burst behind the head and a short emote mark, fading out.
      const fade = u < .15 ? u / .15 : Math.max(0, 1 - (u - .55) / .45), top = floor - lift + dy - fh * 1.08, col = ELEMENT[m.element] || '#ffe27a';
      g.save(); g.globalAlpha = fade * .9; g.strokeStyle = col; g.lineWidth = Math.max(1.5, h * .035); g.lineCap = 'round';
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + u * 1.5, r0 = fh * (.5 + u * .25), r1 = r0 + fh * .16; g.beginPath(); g.moveTo(x + Math.cos(a) * r0, floor - lift + dy - fh * .55 + Math.sin(a) * r0); g.lineTo(x + Math.cos(a) * r1, floor - lift + dy - fh * .55 + Math.sin(a) * r1); g.stroke(); }
      const bs = Math.max(11, h * .3) * (1 + .25 * Math.sin(Math.min(1, u * 3) * Math.PI));
      g.fillStyle = col; g.strokeStyle = '#0c0c12'; g.lineWidth = Math.max(2, bs * .16); g.font = '900 ' + bs + 'px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      const gy = Math.max(bs, top - bs * .1 - u * h * .15); g.strokeText(GLYPH[m.entrance], x + fh * .34, gy); g.fillText(GLYPH[m.entrance], x + fh * .34, gy);
      g.restore();
    }
    return { shake, entering };
  }
  // Where each slot stands in the group picture: a back row and a front row, fractions of the stage.
  function groupSpots(n) {
    const back = Math.ceil(n / 2), front = n - back, out = [];
    for (let i = 0; i < back; i++) out.push([(i + .5) / back, .66, .88]);
    for (let i = 0; i < front; i++) out.push([(i + 1) / (front + 1), .94, 1]);
    return out;
  }
  let lastReport = [];
  function paintLineup(cv, t) {
    const team = cv.closest('.lobby-team'); if (team && !team.classList.contains('live')) team.classList.add('live');
    const w = cv.clientWidth, hgt = cv.clientHeight;
    if (!w || !hgt) return null;
    const dpr = Math.min(2, root.devicePixelRatio || 1);
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(hgt * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(hgt * dpr); }
    const picks = (cv.dataset.picks || '').split('|').filter(Boolean).map(x => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; });
    const key = cv.dataset.key, first = !lineups.has(key), state = lineups.get(key) || new Map();
    lineups.set(key, state);
    const theirs = cv.dataset.team === 'theirs';
    picks.forEach(([slot, id], i) => {
      const was = state.get(slot);
      // Whoever is already there when the lobby opens is simply standing; a new arrival enters.
      if (!was || was.id !== id) state.set(slot, { id, since: first || !id ? -1e9 : t + (theirs ? .45 : 0) });
    });
    const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, hgt);
    const strip = cv.classList.contains('strip'), actors = [];
    if (strip) {
      const box = cv.getBoundingClientRect(), label = theirs ? 13 : 14, h = (hgt - label) * (theirs ? .58 : .56);
      for (const b of cv.parentNode.querySelectorAll('.lobby-slot')) {
        const slot = b.dataset.slot || '', r = b.getBoundingClientRect();
        actors.push({ slot, x: r.left - box.left + r.width / 2, floor: hgt - label - 2, h });
      }
      // The rival's strip has no slot ids on its rows: they are in the same order as the picks.
      actors.forEach((a, i) => { if (!a.slot && picks[i]) a.slot = picks[i][0]; });
    } else {
      const spots = groupSpots(picks.length), h = Math.min(hgt * .36, w * .38);
      picks.forEach(([slot], i) => actors.push({ slot, x: (.08 + spots[i][0] * .84) * w, floor: spots[i][1] * hgt - 4, h: h * spots[i][2] }));
    }
    const report = [];
    let shake = 0;
    const drawn = actors.map(a => ({ a, st: state.get(a.slot), c: known.get((state.get(a.slot) || {}).id) })).filter(x => x.c).sort((p, q) => p.a.floor - q.a.floor);
    for (const { a, st, c } of drawn) {
      const m = mannerOf(c), limit = strip ? Math.min(m.scale, 1.42) : m.scale;
      const res = drawActor(g, c, a.x, a.floor, a.h * limit / m.scale, t, st.since, theirs ? 1 : -1);
      shake = Math.max(shake, res.shake);
      report.push({ key, kind: strip ? 'strip' : 'group', slot: a.slot, id: c.id, scale: +m.scale.toFixed(2), hover: m.hover, entrance: m.entrance, entering: res.entering });
    }
    // A heavy landing rattles the stage for a moment.
    const off = shake > .05 ? Math.round(Math.sin(t * 70) * shake * 4) : 0;
    if (cv.style.marginTop !== (off ? off + 'px' : '')) cv.style.marginTop = off ? off + 'px' : '';
    return report;
  }
  let looping = false;
  function loop() {
    const list = doc.querySelectorAll('canvas.lobby-lineup');
    if (!list.length) { looping = false; lineups.clear(); lastReport = []; return; }
    const t = now(), report = [];
    for (const cv of list) { const r = paintLineup(cv, t); if (r) report.push(...r); }
    lastReport = report;
    if (still) { looping = false; return; }
    root.requestAnimationFrame(loop);
  }
  function startLineups() {
    if (!ready() || !doc.querySelector('canvas.lobby-lineup')) return;
    if (still) { loop(); return; }
    if (!looping) { looping = true; root.requestAnimationFrame(loop); }
  }

  // ------------------------------------------------------------ the picker as a sheet (phones)
  // Dragging the picker up covers the teams and fills the screen; swiping it down brings the teams back.
  // The state lives on <html>, so it survives the game redrawing the lobby after every pick.
  const SHEET = '.picker.open.lobby:not(.v3-lobby)', page = doc && doc.documentElement;
  const isFull = () => !!page && page.classList.contains('lobby-full') && !page.classList.contains('lobby-moving');
  const grabHTML = () => '<button type="button" class="lobby-grab" aria-expanded="' + isFull() + '" aria-label="' + (isFull() ? 'Shrink the character list' : 'Show the character list full screen') + '"><i></i></button>';
  let lift = 0, shift = 0, settleTimer = 0, drag = null;
  const setShift = y => { shift = y; page.style.setProperty('--lobby-shift', y + 'px'); };
  const label = () => { for (const b of doc.querySelectorAll('.lobby-grab')) { b.setAttribute('aria-expanded', isFull()); b.setAttribute('aria-label', isFull() ? 'Shrink the character list' : 'Show the character list full screen'); } };
  // How far up the picker can go: from its half-screen place to the top of the lobby.
  function measure(main) {
    const box = main.closest('.picker'), up = page.classList.contains('lobby-full') ? lift : 0;
    lift = Math.max(0, Math.round(main.offsetTop + up - parseFloat(root.getComputedStyle(box).paddingTop)));
    page.style.setProperty('--lobby-lift', lift + 'px');
    return lift;
  }
  function rest(full) {
    root.clearTimeout(settleTimer);
    page.classList.remove('lobby-moving', 'lobby-settling');
    page.classList.toggle('lobby-full', full); setShift(0); label();
  }
  // Lay the picker out at full height once, then only slide it, so a drag stays smooth over 1,000+ tiles.
  function liftOff(main) {
    root.clearTimeout(settleTimer); page.classList.remove('lobby-settling');
    const from = page.classList.contains('lobby-full') ? shift : null;
    measure(main); setShift(from === null ? lift : from);
    page.classList.add('lobby-full', 'lobby-moving');
  }
  function settle(full) {
    if (still) return rest(full);
    const main = doc.querySelector(SHEET + ' .lobby-main');
    if (main) main.getBoundingClientRect(); // start the slide from where it is now
    page.classList.add('lobby-settling'); setShift(full ? 0 : lift);
    settleTimer = root.setTimeout(() => rest(full), 240);
  }
  function watchSheet(main) {
    main.dataset.sheet = '1';
    main.querySelector('.lobby-grab').addEventListener('click', () => { const full = isFull(); liftOff(main); settle(!full); });
    main.addEventListener('touchstart', e => {
      drag = null;
      if (e.touches.length !== 1 || root.innerWidth > 899) return;
      const list = e.target.closest('.plist'), head = e.target.closest('.lobby-grab, .picker-head, .picker-current');
      // On the list itself only a pull down from its very top moves the picker; anything else scrolls it.
      if (!head && !(list && isFull() && list.scrollTop <= 0)) return;
      const t = e.touches[0];
      drag = { x: t.clientX, y: t.clientY, list: !head, on: false, from: 0, last: t.clientY, at: e.timeStamp, speed: 0 };
    }, { passive: true });
    main.addEventListener('touchmove', e => {
      if (!drag) return;
      const t = e.touches[0], dx = t.clientX - drag.x, dy = t.clientY - drag.y;
      if (!drag.on) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) { if (drag.list && dy > 0 && e.cancelable) e.preventDefault(); return; }
        if (Math.abs(dx) > Math.abs(dy) || (drag.list && dy < 0)) { drag = null; return; }
        liftOff(main); drag.on = true; drag.y = t.clientY; drag.from = shift;
      }
      if (e.cancelable) e.preventDefault();
      const dt = Math.max(1, e.timeStamp - drag.at);
      drag.speed = .6 * (t.clientY - drag.last) / dt + .4 * drag.speed; drag.last = t.clientY; drag.at = e.timeStamp;
      setShift(Math.max(0, Math.min(lift, drag.from + t.clientY - drag.y)));
    }, { passive: false });
    const end = e => {
      const d = drag; drag = null;
      if (!d || !d.on) return;
      const speed = e.timeStamp - d.at > 80 ? 0 : d.speed; // a finger that stopped first is not a flick
      settle(Math.abs(speed) > .25 ? speed < 0 : shift < lift / 2);
    };
    main.addEventListener('touchend', end); main.addEventListener('touchcancel', end);
  }
  function syncSheet() {
    if (page.classList.contains('lobby-moving')) { const m = doc.querySelector(SHEET + ' .lobby-main'); if (!m) rest(false); else if (!m.dataset.sheet && m.querySelector('.lobby-grab')) watchSheet(m); return; }
    const main = doc.querySelector(SHEET + ' .lobby-main');
    if (!main || !main.querySelector('.lobby-grab')) { if (page.classList.contains('lobby-full')) rest(false); return; }
    if (!main.dataset.sheet) watchSheet(main);
    if (!isFull()) return;
    // A dealt card is placed on a team spot, so the teams have to be in view.
    if (main.closest('.picker').querySelector('.lobby-slot.target')) rest(false); else measure(main);
  }

  if (doc) {
    root.addEventListener('resize', () => { if (isFull()) syncSheet(); });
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

  root.DA_HERO_LOBBY = { hex, grabHTML, previewHTML, lineupHTML, sync, ready, lockedPreview: () => preview, lineup: () => lastReport.slice() };
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
