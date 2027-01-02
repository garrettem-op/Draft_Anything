'use strict';
/* Invincible pool (added 2026-12-17 at GMAN's request; research in research/option-c/batches/claude-invincible-20261217-*.json).
   The pool is wired into the game, every character has its own reviewed kit (or, for the two unpowered humans, none),
   documented comic results hold in the arena, and the Emperor Mark form keeps its own kit. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const { CORE } = require('../data/brawl-attack-profiles.js');
const { VARIANT_ABILITY_PROFILES } = require('../data/variant-abilities.js');
const CATALOG = require('../data/campaign-variant-expansion.js');

const NAMES = ['Invincible', 'Omni-Man', 'Thragg', 'Conquest', 'Anissa', 'Thaedus', 'Kregg', 'Kid Omni-Man', 'Atom Eve', 'Allen the Alien', 'Battle Beast', 'Space Racer',
  'The Immortal', 'Robot', 'Rex Splode', 'Dupli-Kate', 'Monster Girl', 'Shrinking Ray', 'Black Samson', 'Bulletproof', 'Darkwing', 'War Woman', 'Cecil Stedman',
  'Angstrom Levy', 'Dinosaurus', 'Powerplex', 'Red Rush', 'Aquarus', 'Martian Man', 'Green Ghost', 'Darkwing II', 'Mauler Twins'];
const UNPOWERED = ['Darkwing', 'Cecil Stedman'];
const app = loadApp();
const DUEL = `const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = (p, n) => { const c = getCands(p).find(c => c.n === n); if (!c) throw new Error('no ' + n); return c; };
  const T = (c) => ({ rating: 80, rows: [{ pos, cand: c, fit: fitIn('brawl', c, pos) }] });
  const duel = (a, b, n = 200) => { const ta = T(find('invincible', a)), tb = T(find('invincible', b)); let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(ta, tb, [80, 80], rngFrom('inv|' + s)).winner === 0) w++; return w / n; };`;
const run = (body) => JSON.parse(app.run(`JSON.stringify((() => { ${DUEL} ${body} })())`));

test('the Invincible pool is a built-in, Mashup-selectable pool with all 32 researched characters', () => {
  const r = JSON.parse(app.run(`JSON.stringify({ builtin: BUILTIN.includes('invincible'), names: getCands('invincible').map(c => c.n), mashup: getCands('mashup').filter(c => c.pool === 'invincible').length, label: UNIVERSE_LABEL.invincible })`));
  assert.equal(r.builtin, true);
  assert.deepEqual(r.names, NAMES);
  assert.equal(r.mashup, NAMES.length);
  assert.equal(r.label, 'Invincible');
});

test('every powered Invincible character has its own kit; Darkwing and Cecil fight as unpowered humans', () => {
  for (const n of NAMES) {
    const id = 'invincible:' + n;
    if (UNPOWERED.includes(n)) assert.equal(CORE[id], undefined, id);
    else assert.ok(CORE[id] && CORE[id].source && CORE[id].limit, id);
  }
  assert.equal(CORE['invincible:Thragg'].tier, 4);
});

test('Emperor Mark keeps his own reviewed kit, never the base profile', () => {
  const forms = CATALOG['invincible:Invincible'];
  assert.deepEqual(forms.map(f => f.name), ['Emperor Mark']);
  const key = 'invincible:Invincible|Emperor Mark';
  assert.ok(CORE[key] && VARIANT_ABILITY_PROFILES[key], key);
  assert.notEqual(CORE[key].move, CORE['invincible:Invincible'].move);
  assert.equal(CORE[key].tier, 4);
});

test('documented results hold: Thragg over Omni-Man (#76), Omni-Man over Mark (#11-12), Battle Beast over Mark (#19), Kid Omni-Man over the Maulers (#52)', () => {
  const r = run(`return { thragg: duel('Thragg', 'Omni-Man'), nolan: duel('Omni-Man', 'Invincible'), beast: duel('Battle Beast', 'Invincible'), kid: duel('Kid Omni-Man', 'Mauler Twins'), eve: duel('Atom Eve', 'Invincible') };`);
  assert.ok(r.thragg >= 0.7, 'Thragg vs Omni-Man ' + r.thragg);
  assert.ok(r.nolan > 0.55, 'Omni-Man vs Invincible ' + r.nolan);
  assert.ok(r.beast >= 0.65, 'Battle Beast vs Invincible ' + r.beast);
  assert.ok(r.kid >= 0.65, 'Kid Omni-Man vs Mauler Twins ' + r.kid);
  assert.ok(r.eve > 0.2 && r.eve < 0.6, 'Atom Eve vs Invincible stays a contest ' + r.eve);
});

test('Space Racer: his gun can end a fight with a Viltrumite, but Omni-Man still usually beats him', () => {
  const r = run(`return { nolan: duel('Space Racer', 'Omni-Man'), anissa: duel('Space Racer', 'Anissa'), thragg: duel('Space Racer', 'Thragg'), samson: duel('Space Racer', 'Black Samson') };`);
  assert.ok(r.nolan >= 0.08 && r.nolan <= 0.4, 'vs Omni-Man ' + r.nolan);
  assert.ok(r.anissa >= 0.08 && r.anissa <= 0.5, 'vs Anissa ' + r.anissa);
  assert.ok(r.thragg <= 0.1, 'Thragg dodges the shot: ' + r.thragg);
  assert.ok(r.samson >= 0.4, 'vs Black Samson ' + r.samson);
});
