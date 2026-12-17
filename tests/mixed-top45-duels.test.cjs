'use strict';
/* Regression duels for Wario and the Action Movies seven from the top-45 adds (2026-12-14,
   research/option-c/batches/claude-{games,actionmovies}-20261214-top45.json). Each check follows a documented result
   or keeps a close fight close. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const DUEL = `const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = (n) => { const i = n.indexOf(':'), c = getCands(n.slice(0, i)).find(c => c.n === n.slice(i + 1)); if (!c) throw new Error('no ' + n); return c; };
  const T = (c) => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 200) => { const ta = T(find(a)), tb = T(find(b)); let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(ta, tb, [80, 80], rngFrom('mixed45|' + s)).winner === 0) w++; return w / n; };`;
const PAIRS = [['actionmovies:Hellboy', "actionmovies:Frankenstein's Monster"], ['actionmovies:Snake Eyes', 'actionmovies:Storm Shadow'], ['actionmovies:RoboCop', 'actionmovies:John McClane'], ['actionmovies:Hellboy', 'actionmovies:Pennywise'], ['games:Wario', 'games:Mario']];
const r = JSON.parse(loadApp().run(`JSON.stringify((() => { ${DUEL} return Object.fromEntries(${JSON.stringify(PAIRS)}.map(([a, b]) => [a + '|' + b, duel(a, b)])); })())`));
const at = (k) => r[k] + ' (' + k + ')';

test('powered fighters beat ordinary ones: Hellboy over the Monster, RoboCop over McClane, Hellboy over Pennywise', () => {
  assert.ok(r["actionmovies:Hellboy|actionmovies:Frankenstein's Monster"] > 0.6, at("actionmovies:Hellboy|actionmovies:Frankenstein's Monster"));
  assert.ok(r['actionmovies:RoboCop|actionmovies:John McClane'] > 0.8, at('actionmovies:RoboCop|actionmovies:John McClane'));
  assert.ok(r['actionmovies:Hellboy|actionmovies:Pennywise'] > 0.5, at('actionmovies:Hellboy|actionmovies:Pennywise'));
});

test('rivals stay close: Snake Eyes edges Storm Shadow; Wario vs Mario is not a blowout', () => {
  const se = r['actionmovies:Snake Eyes|actionmovies:Storm Shadow'];
  assert.ok(se > 0.45 && se < 0.75, at('actionmovies:Snake Eyes|actionmovies:Storm Shadow'));
  const w = r['games:Wario|games:Mario'];
  assert.ok(w > 0.25 && w < 0.75, at('games:Wario|games:Mario'));
});
