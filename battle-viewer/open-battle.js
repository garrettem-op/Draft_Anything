/* Open battle (beta): watch a finished Battle Royale as one large running fight in 3D.
 *
 * The game has already played the battle. This file turns its replay (record.js) into the few facts
 * the open field needs (who fell to whom, in what order, with which move, and how fast each army
 * shrank), and shows battle-viewer/open/ in a full-screen frame. The field decides everything else
 * by itself: paths, targets, duels and rescues differ each time, the knockouts and the winner never do.
 *
 * Nothing here decides or changes a result, and no character numbers are handed over. The 3D files
 * (about 2 MB) load only when somebody opens an open battle.
 */
(function (root) {
  'use strict';
  const VERSION = '20270101-shangchi1';

  // How an attack looks: only the drawing style and colour (attack-looks.js).
  function lookOf(LOOKS, who, move) {
    const l = LOOKS.find(who, move) || {}, out = { style: l.style || 'smash' };
    for (const k of ['color', 'sky', 'rain']) if (l[k]) out[k] = l[k];
    return out;
  }
  const plainMove = move => !move || /^Standard attack$/i.test(move);

  /* replay: what DA_BATTLE_REPLAYS.replayFor() returns. AV and LOOKS: avatars.js and attack-looks.js.
   * Returns { battle, cast }, or null when the replay cannot be shown.
   * People are keyed by side, because both teams can have picked the same character. */
  function fromReplay(replay, AV, LOOKS) {
    if (!replay || (replay.winner !== 0 && replay.winner !== 1)) return null;
    const people = new Map(), cast = [], armies = replay.sides.every(s => s.army);
    const sides = replay.sides.map((s, side) => ({
      name: s.name,
      army: armies ? { id: s.army.id, name: s.army.name, units: s.army.units,
        // The walkers, tanks, beasts or flyers the engine gave this army on this battlefield (open/support.js).
        ...(s.army.support ? { support: { name: s.army.support.name, kind: s.army.support.kind, heavy: !!s.army.support.heavy } } : {}) } : null,
      f: s.fighters.filter(f => f.look).map(f => {
        const id = side + '/' + f.id, who = f.look.who, spec = {};
        for (const [k, v] of Object.entries(AV.spec(f.look))) if (v !== null && v !== undefined && v !== 0 && v !== '' && k !== 'seed') spec[k] = v;
        const row = LOOKS.ROWS.get(who);
        const moves = row ? [...row.moves].map(([k, l]) => ({ name: l.shown || k, ...lookOf(LOOKS, who, k) })) : [];
        if (!moves.length && f.powerMove) moves.push({ name: LOOKS.shown(who, f.powerMove), ...lookOf(LOOKS, who, f.powerMove) });
        people.set(id, { who, fell: !(f.endHp > 0) });
        // `base` finds the small extras in open/wardrobe.js; a form does not wear its base character's. `of` finds how tall they are (open/sizes.js).
        cast.push({ id, who, of: f.look.id, base: who.includes('|') ? '' : f.look.id, n: f.name, s: spec, b: lookOf(LOOKS, who, ''), m: moves });
        return { id, role: f.role };
      }),
    }));
    // The side that id is on, looking at `side` first.
    const find = (side, id) => [side, 1 - side].map(s => s + '/' + id).find(k => people.has(k)) || null;

    const last = Math.max(1, replay.events.length - 1), fallen = new Set(), kos = [];
    const fall = (v, k, at, e) => {
      if (!v || fallen.has(v) || !people.get(v).fell) return;
      const own = k && k[0] === v[0], who = k && people.get(k).who, plain = plainMove(e.move);
      kos.push({ v, k, at: +at.toFixed(3), move: plain ? '' : who ? LOOKS.shown(who, e.move) : e.move,
        look: who ? lookOf(LOOKS, who, plain ? '' : e.move) : null,
        ...(own ? { own: 1 } : {}), ...(e.controller ? { by: e.controller } : {}) });
      fallen.add(v);
    };
    replay.events.forEach((e, i) => {
      if (e.ko) fall(find(e.friendlyFire ? e.side : 1 - e.side, e.target), find(e.side, e.attacker), i / last, e);
      else if (e.type === 'wear' && e.hp === 0) fall(find(e.side, e.fighter), null, i / last, e);
    });
    // Anyone the result lists as down whose fall is not in the trace (a very long battle is cut off).
    for (const [id, p] of people) if (p.fell && !fallen.has(id)) fall(id, null, 1, {});
    if (!kos.length || sides.some(s => !s.f.length)) return null;
    if (!sides[replay.winner].f.some(f => !fallen.has(f.id))) return null;

    // How much of each army is still standing, over the course of the battle.
    const curve = [0, 1].map(side => {
      const points = [];
      if (armies) replay.events.forEach((e, i) => {
        if (!e.army) return;
        const a = e.army[side], left = Object.values(a.units).reduce((x, y) => x + y, 0) + (a.independent || 0);
        const share = +(left / replay.sides[side].army.units).toFixed(3);
        if (!points.length || points[points.length - 1][1] !== share) points.push([+(i / last).toFixed(3), share]);
      });
      return points;
    });
    return { battle: { winner: replay.winner, sides, kos, curve }, cast };
  }

  let frame = null, show = null, covered = null, back = null;
  function close() {
    if (!frame) return;
    frame.remove(); frame = show = null;
    if (covered) { covered.classList.remove('da-battle-covered'); covered.inert = false; covered = null; }
    if (back && back.isConnected) back.focus();
    back = null;
  }
  // Opens the field over the page. `app` is the element to hide behind it. False when it cannot be shown.
  function open(replay, app) {
    const doc = root.document, next = fromReplay(replay, root.DA_AVATARS, root.DA_ATTACK_LOOKS);
    if (!doc || !doc.body || !next) return false;
    close();
    show = next; back = doc.activeElement;
    frame = doc.createElement('iframe');
    frame.className = 'da-open-battle';
    frame.title = 'Open battle: ' + replay.sides.map(s => s.name).join(' against ');
    frame.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:9999;background:#15110e';
    frame.allow = 'fullscreen';
    frame.src = 'battle-viewer/open/index.html?v=' + VERSION;
    frame.addEventListener('load', () => { if (frame && frame.contentWindow) frame.contentWindow.focus(); });
    if (app) { covered = app; app.classList.add('da-battle-covered'); app.inert = true; }
    doc.body.appendChild(frame);
    return true;
  }

  const api = { fromReplay, open, close, current: () => show, isOpen: () => !!frame };
  if (root) root.DA_OPEN_BATTLE = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
