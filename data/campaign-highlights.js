/* Campaign highlights: what a Campaign remembers about itself, and the highlight screens made from it.
 *
 * The Campaign keeps a small log beside its saved history (S.campaign.stats): every fight as numbers,
 * lineup edits, Variant Surges and time played. The log only watches; no result, draft or roster reads it.
 *
 *   ensure(v)              -> the log, started if there is none. `from` is the first challenge it covers in full
 *   edit(v), surge(v, s), fight(v, f), clock(v, playing, now), pause()
 *   highlights(v)          -> every highlight that can be told: [{key, title, value, text, note, team, rows}]
 *   pick(list, seed, n)    -> {first, more}: a short varying selection and the rest
 *
 * A lineup edit is a change to a spot that was already filled: a swap, a removal or a move. Filling an
 * empty spot is drafting, not editing. Time counts only while the Campaign is on screen, and a pause of
 * more than IDLE without a tap counts as IDLE.
 */
(function (root) {
  'use strict';
  const IDLE = 5 * 60000;
  const num = x => Number.isFinite(Number(x)) ? Number(x) : 0;
  const plural = (n, one, many = one + 's') => n + ' ' + (n === 1 ? one : many);
  let last = null;

  function ensure(v) {
    const s = v.stats;
    if (s && Array.isArray(s.fights) && Array.isArray(s.surges) && s.edits) return s;
    // A Campaign already under way when the log arrived: its earlier challenges cannot be counted, only named as missing.
    const step = num(v.step), begun = !!num(v.attempts?.[step]);
    return v.stats = { from: step + (begun ? 1 : 0), ms: 0, edits: {}, surges: [], fights: [] };
  }
  function edit(v) { const s = ensure(v); s.edits[v.step] = num(s.edits[v.step]) + 1; }
  function surge(v, o) { ensure(v).surges.push({ step: v.step, id: o.id, base: o.base, form: o.name, fizzled: !!o.fizzled }); }
  function fight(v, f) { ensure(v).fights.push({ step: v.step, ...f }); }
  function clock(v, playing, now) {
    if (playing && last !== null && now > last) ensure(v).ms += Math.min(IDLE, now - last);
    last = now;
  }
  const pause = () => { last = null; };

  // What a character is credited with in each sport: the same figure the match report leads with.
  const SCORING = {
    brawl: ['Most damage dealt', 'damage'], basketball: ['Top scorer', 'points'], football: ['Most touchdowns', 'touchdowns'],
    soccer: ['Top scorer', 'goals'], hockey: ['Top scorer', 'goals'], baseball: ['Most runs', 'runs'], volleyball: ['Most kills', 'kills'],
  };
  const best = (list, score) => list.reduce((a, b) => a === null || score(b) > score(a) ? b : a, null);
  const say = n => Math.round(n).toLocaleString('en-US');
  function duration(ms) {
    const m = Math.max(1, Math.round(ms / 60000)), h = Math.floor(m / 60);
    return h ? h + 'h ' + (m % 60) + 'm' : plural(m, 'minute');
  }

  function highlights(v) {
    const s = ensure(v), out = [], from = num(s.from), covered = x => x.step >= from;
    const history = v.history || [], name = i => history[i]?.name || 'challenge ' + (i + 1), brawl = v.sport === 'brawl';
    const fights = s.fights.filter(covered), wins = fights.filter(f => f.win && f.cleared), surges = s.surges.filter(covered), counted = Math.max(0, history.length - from);
    const note = from > 0 ? 'Counted from challenge ' + (from + 1) + ' on, when the game began keeping track.' : '';
    const add = (key, title, value, text, more = {}) => out.push({ key, title, value: String(value), text, note: '', team: [], rows: [], ...more });

    const top = best(wins, f => num(f.rating));
    if (top) add('best-team', 'Best team', num(top.rating).toFixed(1) + ' rating', 'Your strongest winning lineup. It beat ' + top.rival + ' in ' + name(top.step) + '.', { team: top.team, note });

    const tally = new Map();
    for (const f of fights) for (const [id, who, amount, form] of f.scored || []) {
      const t = tally.get(id) || { id, who, form, total: 0, high: 0, at: 0 };
      t.total += num(amount); if (num(amount) > t.high) Object.assign(t, { high: num(amount), at: f.step, who, form });
      tally.set(id, t);
    }
    const scorers = [...tally.values()].filter(t => t.total > 0).sort((a, b) => b.total - a.total), lead = scorers[0], [label, unit] = SCORING[v.sport] || ['Top scorer', 'points'];
    if (lead) add('top-scorer', label, lead.who, say(lead.total) + ' ' + unit + ' in this Campaign. The biggest day was ' + say(lead.high) + ' in ' + name(lead.at) + '.', { team: [[lead.id, lead.form || '']], rows: scorers.slice(1, 4).map(t => [t.who, say(t.total)]), note });

    // Scores come from the saved history, so these two cover every challenge even in an older Campaign.
    const games = history.flatMap((h, i) => (h.finalRounds?.length ? h.finalRounds.map(r => [r.ourPoints, r.theirPoints, r.name]) : [String(h.score || '').split('–')]).map(([a, b, rival]) => ({ i, us: Number(a), them: Number(b), rival })))
      .filter(g => Number.isFinite(g.us) && Number.isFinite(g.them) && g.us > g.them);
    const lineup = i => (history[i]?.ids || []).map(id => [id, '']);
    const over = g => (g.rival ? 'Against ' + g.rival + ' in ' : 'In ') + name(g.i) + '.';
    const close = best(games, g => -(g.us - g.them) * 1000 + g.them), wide = best(games, g => g.us - g.them);
    if (close) add('narrowest', 'Narrowest victory', close.us + '–' + close.them, over(close) + (close.us - close.them === 1 ? ' It came down to one.' : ''), { team: lineup(close.i) });
    if (wide && close && wide.us - wide.them > close.us - close.them) add('biggest', 'Biggest blowout', wide.us + '–' + wide.them, over(wide) + ' It was never close.', { team: lineup(wide.i) });

    if (brawl) {
      const armies = new Map();
      for (const f of fights) if (f.army) { const a = armies.get(f.army) || { name: f.army, used: 0, won: 0 }; a.used++; a.won += f.win ? 1 : 0; armies.set(f.army, a); }
      const list = [...armies.values()].sort((a, b) => b.used - a.used || b.won - a.won);
      if (list[0]) add('army', 'Favorite army', list[0].name, 'Marched with you in ' + plural(list[0].used, 'battle') + (list[0].won ? ' and won ' + (list[0].won === list[0].used && list[0].won > 1 ? 'every one' : list[0].won) + '.' : '.'), { rows: list.slice(1, 4).map(a => [a.name, plural(a.used, 'battle')]), note });
      const long = best(fights.filter(f => f.rounds), f => f.rounds);
      if (long) add('longest', 'Longest battle', plural(long.rounds, 'round'), (long.win ? 'You outlasted ' : 'You went down to ') + long.rival + ' in ' + name(long.step) + '.', { team: long.team, note });
    } else {
      const long = best(fights, f => f.us + f.them);
      if (long) add('longest', v.sport === 'volleyball' ? 'Longest match' : 'Highest-scoring game', v.sport === 'volleyball' ? plural(long.us + long.them, 'set') : long.us + '–' + long.them, (long.win ? 'A win over ' : 'A loss to ') + long.rival + ' in ' + name(long.step) + '.', { team: long.team, note });
    }

    if (surges.length) {
      const worked = surges.filter(x => !x.fizzled), flat = surges.length - worked.length, star = worked[worked.length - 1];
      add('surges', 'Variant Surges', plural(surges.length, 'surge'), (star ? worked.length + ' worked, like ' + star.base + ' becoming ' + star.form + '.' : 'None of them worked.') + (star && flat ? ' ' + flat + ' fizzled.' : ''), { team: star ? [[star.id, star.form]] : [], note });
    }
    if (counted) {
      const steps = Array.from({ length: counted }, (_, i) => i + from), total = steps.reduce((n, i) => n + num(s.edits[i]), 0), most = best(steps, i => num(s.edits[i]));
      add('edits', 'Lineup edits', (total / counted).toFixed(1) + ' per win', total ? plural(total, 'change') + ' in all. You tinkered most before winning ' + name(most) + ': ' + plural(num(s.edits[most]), 'edit') + '.' : 'You never changed a single pick.', { note });
    }
    if (s.ms >= 60000) add('time', 'Campaign time', duration(s.ms), 'Drafting, battling and celebrating' + (history.length ? ', about ' + duration(s.ms / Math.max(1, counted || history.length)) + ' per challenge.' : '.'), { note });

    const tries = history.map((_, i) => Math.max(1, num(v.attempts?.[i]))), hard = best(tries.map((n, i) => ({ n, i })), x => x.n), clean = tries.filter(n => n === 1).length;
    if (hard && hard.n > 1) add('toughest', 'Toughest challenge', name(hard.i), 'It took you ' + hard.n + ' attempts.', { team: lineup(hard.i) });
    if (clean) add('first-try', 'First-try wins', clean + ' of ' + history.length, clean === history.length ? 'You never lost. A perfect Campaign.' : 'Challenges you beat at the first attempt.');
    return out;
  }

  // Best team opens, then a few others in an order that changes from one celebration to the next.
  function pick(list, seed = 1, n = 4) {
    let h = seed >>> 0;
    const rand = () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const lead = list.filter(x => x.key === 'best-team'), rest = list.filter(x => x.key !== 'best-team');
    for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
    const all = lead.concat(rest);
    return { first: all.slice(0, n), more: all.slice(n) };
  }

  const api = { ensure, edit, surge, fight, clock, pause, highlights, pick, IDLE };
  if (root) root.DA_CAMPAIGN_STATS = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
