const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const lib = require('../tools/campaign-tag-disposition-lib.cjs');
const fx = require('./fixtures/campaign-tag-dispositions.cjs');
const { loadGame } = require('../tools/ability-audit-lib.cjs');

const B = 'games:Fixture Fighter', F = B + '|Fixture Fury';
const live = { all: new Set([B, F]) };
const has = (list, re) => list.some(p => re.test(p));

test('gate passes complete synthetic base and form examples', () => {
  assert.deepEqual(lib.validateRecord(B, fx.base(B), live), []);
  assert.deepEqual(lib.validateRecord(F, fx.form(F), live), []);
});

test('gate fails a new base with 16 placeholder entries', () => {
  const p = lib.validateRecord(B, fx.placeholderBase(B), live);
  assert.ok(p.length >= 16, 'every placeholder tag is reported');
  for (const t of fx.TAGS) assert.ok(has(p, new RegExp('^' + t + ':')), t);
  assert.ok(has(p, /placeholder/));
});

test('gate fails a new form with only one reviewed tag', () => {
  const p = lib.validateRecord(F, fx.oneTagForm(F), live);
  assert.equal(p.filter(x => /: no disposition$/.test(x)).length, 15);
});

test('gate requires the exact roster identity, continuity, specific rationale and traceable evidence', () => {
  const r = fx.base(B);
  r.identity = 'games:Someone Else'; r.continuity = 'short'; r.tags.fire.why = 'too short';
  r.tags.ice.src = ['missing-source']; r.tags.tech.src = [];
  const p = lib.validateRecord(B, r, live);
  assert.ok(has(p, /exact roster identity/));
  assert.ok(has(p, /continuity/));
  assert.ok(has(p, /^fire: rationale must be specific/));
  assert.ok(has(p, /^ice: src missing-source/));
  assert.ok(has(p, /^tech: no needs traceable evidence/));
  const loc = fx.base(B); loc.sources.s1.locator = '';
  assert.ok(has(lib.validateRecord(B, loc, live), /locator/));
});

test('missing evidence can never become a researched no', () => {
  const r = fx.base(B);
  r.tags.psychic.why = 'No evidence of any psychic ability was found for this character in the sources read.';
  assert.ok(has(lib.validateRecord(B, r, live), /^psychic: a "no" cannot rest on missing evidence/));
});

test('a form must record what changes and what carries over', () => {
  const r = fx.form(F); delete r.formDelta;
  assert.ok(has(lib.validateRecord(F, r, live), /formDelta/));
});

test('unresolved names the disputed fact and the evidence needed, and stays open', () => {
  const r = fx.base(B);
  r.tags.kids = { decision: 'unresolved', why: 'The fixture character is shown as a teenager in the comic but an adult in the game.' };
  const p = lib.validateRecord(B, r, live);
  assert.ok(has(p, /^kids: unresolved must name the disputed fact/));
  assert.ok(has(p, /^kids: unresolved must name the evidence needed/));
  r.tags.kids.disputed = 'Whether the roster means the teenage comic incarnation or the adult game incarnation.';
  r.tags.kids.needed = 'A roster-scope ruling or an official age statement for the exact incarnation in the research record.';
  assert.deepEqual(lib.validateRecord(B, r, live), []);
});

test('required set: retroactive scope plus every identity outside the backlog', () => {
  const r = lib.requiredFrom(new Set(['a:Old', 'a:Old|Form', 'a:Fresh', 'a:Fresh|Form', 'a:Retro']),
    { bases: ['a:Retro'], forms: [] }, new Set(['a:Old', 'a:Old|Form']));
  assert.deepEqual([...r.retro], ['a:Retro']);
  assert.deepEqual([...r.fresh].sort(), ['a:Fresh', 'a:Fresh|Form']);
});

test('backlog only shrinks: every entry is a live identity outside the retroactive scope', () => {
  const game = loadGame(), liveIds = lib.liveIdentities(game).all, scope = lib.retroScope();
  const retro = new Set([...scope.bases, ...scope.forms]);
  for (const id of lib.backlog()) { assert.ok(liveIds.has(id), 'stale backlog entry ' + id); assert.ok(!retro.has(id), 'retro id in backlog ' + id); }
  assert.equal(scope.bases.length, 38);
  assert.equal(scope.forms.length, 11);
});

test('live roster: every required base and form is complete', () => {
  const r = lib.evaluate();
  assert.deepEqual(r.problems, {});
  assert.equal(r.retro.size, 49);
  assert.deepEqual(r.open.filter(o => o.kind === 'new'), []);
});

test('retroactive open items are committed and match the live ledger', () => {
  const r = lib.evaluate();
  const open = r.open.filter(o => o.kind === 'retro').map(({ id, tag, disputed, needed }) => ({ id, tag, disputed, needed }))
    .sort((a, b) => (a.id + a.tag).localeCompare(b.id + b.tag));
  const committed = JSON.parse(fs.readFileSync(lib.OPEN_FILE, 'utf8')).open;
  assert.deepEqual(committed, open);
});

test('the generated in-game disposition notes are current with the ledger (run tools/campaign-disposition-runtime.cjs --write)',()=>{
  const {spawnSync}=require('node:child_process');
  const r=spawnSync(process.execPath,[require('node:path').join(__dirname,'..','tools','campaign-disposition-runtime.cjs'),'--check'],{encoding:'utf8'});
  assert.equal(r.status,0,r.stdout+r.stderr);
});
