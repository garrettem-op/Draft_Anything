'use strict';
// Where every draftable character is from (owner request 2026-12-17): the info card names the specific
// film, show, game, comic or book with its year, plus a short description of who they are.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { ROOT } = require('../tools/ability-audit-lib.cjs');
const { loadSources, draftable, check } = require('../tools/character-sources.cjs');

const bases = draftable();
const sources = loadSources();

test('every draftable character has a specific source and a description', () => {
  const r = check(sources, bases);
  assert.deepStrictEqual(r.problems, []);
  assert.deepStrictEqual(r.missing, [], 'missing source: ' + r.missing.slice(0, 10).join(', '));
  assert.ok(bases.size >= 1419);
});

test('the checker rejects missing years, thin descriptions and stale ids', () => {
  const one = new Set(['actionmovies:Achilles']);
  const ok = ['Troy (2004)', 'The greatest warrior of the Greek army at Troy.'];
  assert.equal(check({ 'actionmovies:Achilles': ok }, one).problems.length, 0);
  assert.equal(check({ 'actionmovies:Achilles': ['Troy', ok[1]] }, one).problems.length, 1);
  assert.equal(check({ 'actionmovies:Achilles': [ok[0], 'Greek'] }, one).problems.length, 1);
  assert.equal(check({ 'actionmovies:Achilles': [...ok, 'http://x'] }, one).problems.length, 1);
  assert.equal(check({ 'actionmovies:Achilles': ok, 'actionmovies:Nobody': ok }, one).problems.length, 1);
  assert.equal(check({}, one).missing.length, 1);
});

test('the examples GMAN gave read as the specific work, not the pool', () => {
  assert.equal(sources['actionmovies:Achilles'][0], 'Troy (2004)');
  assert.equal(sources['mcu:Iron Man'][0], 'Iron Man (2008)');
  assert.equal(sources['dc:Superman'][0], 'Action Comics #1 (1938)');
  assert.match(sources['nba:Michael Jordan'][0], /Chicago Bulls/);
  for (const [id, [from]] of Object.entries(sources)) {
    assert.notEqual(from, 'Action Movies', id);
    assert.notEqual(from, 'Marvel Cinematic Universe', id);
  }
});

test('index.html loads the data and the info card shows it', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.match(html, /<script src="data\/character-sources\.js\?v=/);
  const campaign = fs.readFileSync(path.join(ROOT, 'data', 'campaign.js'), 'utf8');
  const ctx = vm.createContext({ window: { DA_CHARACTER_SOURCES: sources, DA_CHARACTER_GUIDES: {} }, POOLS: {}, GROUPS: {},
    universeLabel: id => ({ actionmovies: 'Action Movies' })[id] || id,
    esc: s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]) });
  vm.runInContext(campaign, ctx, { filename: 'data/campaign.js' });
  // In the game, candidate ids are slugs ('actionmovies:achilles'); the record is found by pool and roster name.
  const c = { id: 'actionmovies:achilles', pool: 'actionmovies', n: 'Achilles' };
  const o = ctx.campaignOrigin(c);
  assert.equal(o.work, 'Troy (2004)');
  assert.equal(o.universe, 'Action Movies');
  const card = ctx.characterInfoHTML(c, 'x-close');
  assert.match(card, /Troy \(2004\)/);
  assert.match(card, /greatest warrior of the Greek army/);
  assert.match(card, /Talent pool: Action Movies/);
  assert.match(card, /data-act="x-close"/);
  // A form shows its base's record.
  assert.equal(ctx.campaignOrigin({ id: 'actionmovies:achilles', pool: 'actionmovies', n: 'Some Form', variantBase: 'Achilles' }).work, 'Troy (2004)');
  assert.equal(ctx.characterFromLabel(c), 'Troy (2004)');
});
