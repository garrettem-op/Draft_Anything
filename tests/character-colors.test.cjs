'use strict';
// Main color for every roster identity (owner request 2026-12-12: "Primary Color" for all characters).
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { loadGame, ROOT } = require('../tools/ability-audit-lib.cjs');
const { auditedIdentities } = require('../tools/campaign-audited-challenges.cjs');
const { COLORS, loadColors, check } = require('../tools/character-colors.cjs');

const game = loadGame();
const live = auditedIdentities(game);
const colors = loadColors();

test('every live identity and form has exactly one valid main color', () => {
  const r = check(colors, live);
  assert.deepStrictEqual(r.problems, []);
  assert.deepStrictEqual(r.missing, [], 'missing main color: ' + r.missing.slice(0, 10).join(', '));
  assert.ok(live.all.size >= 1637);
});

test('the checker rejects unknown colors, thin bases and stale ids', () => {
  const one = { all: new Set(['mcu:Iron Man']) };
  assert.equal(check({ 'mcu:Iron Man': ['red', 'red-and-gold Iron Man armor'] }, one).problems.length, 0);
  assert.equal(check({ 'mcu:Iron Man': ['crimson', 'red-and-gold Iron Man armor'] }, one).problems.length, 1);
  assert.equal(check({ 'mcu:Iron Man': ['red', 'red'] }, one).problems.length, 1);
  assert.equal(check({ 'mcu:Iron Man': ['red', 'red-and-gold armor'], 'mcu:Nobody': ['red', 'red-and-gold armor'] }, one).problems.length, 1);
  assert.equal(check({}, one).missing.length, 1);
  assert.ok(COLORS.includes('gray') && COLORS.length === 11);
});

test('owner rulings and sourced categories hold', () => {
  assert.equal(colors['mcu:Ghost Rider (Johnny Blaze)'][0], 'red');
  assert.equal(colors['pokemon:Pikachu'][0], 'yellow');
  assert.match(colors['pokemon:Pikachu'][2], /^https:\/\/bulbapedia/);
  assert.equal(colors['rangers:Pink Ranger'][0], 'pink');
  assert.equal(colors['games:Sonic the Hedgehog|Super Sonic'][0], 'yellow');
});

test('index.html loads the main color data', () => {
  assert.match(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), /<script src="data\/character-colors\.js\?v=/);
});
