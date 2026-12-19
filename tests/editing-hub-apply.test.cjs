'use strict';
/* Editing hub apply script (tools/editing-hub/apply.cjs): the data surgery it does for each kind of
 * hub edit, on a scratch copy of the files it touches. The end-to-end check (snapshot before and after,
 * verify.cjs) needs a browser and runs in the apply session; see docs/EDITING_HUB.md. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { run } = require('../tools/editing-hub/apply.cjs');
const { valueOf, same } = require('../tools/editing-hub/value.cjs');

const root = path.join(__dirname, '..');
function scratch() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hub-apply-'));
  fs.cpSync(path.join(root, 'index.html'), path.join(dir, 'index.html'));
  fs.cpSync(path.join(root, 'data'), path.join(dir, 'data'), { recursive: true });
  fs.cpSync(path.join(root, 'army-beta'), path.join(dir, 'army-beta'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'docs'));
  return dir;
}
const read = (dir, rel) => fs.readFileSync(path.join(dir, rel), 'utf8');
const snap = { groups: { 'dc:justice-league': { name: 'Justice League' } } };

test('built-in pool rows: blurb, attribute and synergy membership', () => {
  const dir = scratch();
  const r = run({ id: 'set-t1', ops: [
    { t: 'char', k: 'mcu:Thor', f: 'attr', key: 'str', from: 99, to: 96 },
    { t: 'char', k: 'mcu:Thor', f: 't', from: 'God of Thunder', to: 'God of Thunder, king of Asgard' },
    { t: 'char', k: 'mcu:Thor', f: 'group', key: 'mcu:revengers', from: 1, to: 0 },
    { t: 'char', k: 'mcu:Thor', f: 'group', key: 'mcu:guardians', from: 0, to: 1 },
    { t: 'group', k: 'mcu:orig', f: 'name', from: 'Original Avengers', to: 'The Original Six' },
    { t: 'group', k: 'mcu:orig', f: 'strength', from: 100, to: 90 },
  ] }, dir, snap);
  assert.deepEqual(r.manual, []);
  const html = read(dir, 'index.html');
  assert.match(html, /\n\["Thor","⚡","God of Thunder, king of Asgard",\[97,83,96,85,99,99,87,92,88,84,89,88\]\]/);
  assert.match(html, /\['orig', 'The Original Six', 0\.9, \[/);
  assert.match(html, /\['guardians', [^\n]*'Thor'\]\],/);
  assert.doesNotMatch(/\['revengers'[^\n]*/.exec(html)[0], /'Thor'/);
});

test('registered pool rows: attribute override and label membership; sources; audited ruling with its log', () => {
  const dir = scratch();
  const r = run({ id: 'set-t2', ops: [
    { t: 'char', k: 'dc:Superman', f: 'attr', key: 'siz', from: 78, to: 80 },
    { t: 'char', k: 'dc:Superman', f: 'group', key: 'dc:justice-league', from: 1, to: 0 },
    { t: 'char', k: 'mcu:Thor', f: 'from', from: 'Thor (2011)', to: 'Thor (2011 film)' },
    { t: 'char', k: 'dc:Superman', f: 'camp', key: 'royalty', from: 0, to: 1, why: 'Kal-El is the last son of the House of El, Krypton nobility.' },
  ] }, dir, snap);
  assert.deepEqual(r.manual, []);
  assert.match(read(dir, 'data/pools-dc.js'), /"Superman\|Kryptonian protector with flight and heat vision\|cosmic\|Super Family\|siz=80,iq=89,ldr=99\\n/);
  assert.match(read(dir, 'data/character-sources.js'), /"mcu:Thor": \["Thor \(2011 film\)",/);
  const audit = read(dir, 'data/campaign-audits/royalty.js');
  assert.match(audit, /"dc:Superman": \["yes","Owner ruling \(GMAN, editing hub\): Kal-El[^"]*","https:\/\/github\.com\/garrettem-op\/Draft_Anything\/blob\/main\/docs\/OWNER_RULINGS\.md#set-t2"\],/);
  assert.match(read(dir, 'docs/OWNER_RULINGS.md'), /## set-t2\n\n- dc:Superman · royalty = yes: Kal-El/);
});

test('armies, fighting styles and items', () => {
  const dir = scratch();
  const r = run({ id: 'set-t3', ops: [
    { t: 'army', k: 'crazy-88', f: 'attr', key: 'meleeOffense', from: 82, to: 85 },
    { t: 'army', k: 'crazy-88', f: 'units', from: 88, to: 90 },
    { t: 'doctrine', k: 'phalanx', f: 'ward', from: 0.3, to: 0.32 },
    { t: 'item', k: 'power-stone', f: 'effect.strike.share', from: 0.3, to: 0.4 },
    { t: 'item', k: 'power-stone', f: 'effectText', from: '', to: 'Every blow lands much harder. The stone burns its holder each round.' },
  ] }, dir, snap);
  assert.deepEqual(r.manual, []);
  const cat = JSON.parse(/=(\[.*\])/s.exec(read(dir, 'army-beta/catalog.js'))[1]).find((a) => a.id === 'crazy-88');
  assert.equal(cat.ratings.meleeOffense, 85); assert.equal(cat.deployment.units, 90);
  assert.equal(JSON.parse(read(dir, 'army-beta/profiles/crazy-88.json')).ratings.meleeOffense, 85);
  assert.match(read(dir, 'army-beta/battle.js'), /phalanx: +\{id:'phalanx', +name:'Phalanx', +ward:0\.32,/);
  const items = read(dir, 'data/items.js');
  assert.match(items, /effect:\{strike:\{share:0\.4,every:1\},drain:\{rate:0\.03,from:2\}\}/);
  assert.match(items, /effectText:'Every blow lands much harder\. The stone burns its holder each round\.'/);
});

test('edits that need research or judgement are handed to the apply session, never guessed', () => {
  const dir = scratch();
  const r = run({ id: 'set-t4', ops: [
    { t: 'char', k: 'mcu:Thor', f: 'camp', key: 'women', from: 0, to: 1, why: 'x' },
    { t: 'char', k: 'dc:Superman', f: 'camp', key: 'royalty', from: 0, to: 1, why: 'too short' },
    { t: 'char', k: 'mcu:Thor', f: 'abilities', from: [], to: [] },
    { t: 'char', k: 'mcu:Thor', f: 'attr', key: 'str', from: 99, to: 140 },
    { t: 'char', k: 'mcu:Nobody Here', f: 't', from: '', to: 'Someone' },
    { t: 'item', k: 'power-stone', f: 'delete', from: false, to: true },
    { t: 'suggest', k: 'senzu-bean', f: 'build', from: false, to: true },
    { t: 'suggest', k: 'senzu-bean', f: 'engine.heal.below', from: 0.33, to: 0.25 },
  ] }, dir, snap);
  assert.deepEqual(r.manual.map((m) => m.i), [0, 1, 2, 3, 4, 5, 6]);
  assert.deepEqual(r.applied, [7], 'a suggestion field edit travels inside its build op');
  assert.equal(read(dir, 'index.html'), read(root, 'index.html'));
});

test('verify reads the value each op points at from a hub snapshot', () => {
  const s = { chars: [{ k: 'mcu:Thor', t: 'God of Thunder', e: '⚡', a: [97, 83, 99, 85, 99, 99, 87, 92, 88, 84, 89, 88], g: ['mcu:orig'], cs: { sword: [0, 0, 0] }, ab: [{ fam: 'flight' }], forms: [{ n: 'King Thor', ch: { str: 8 } }] }],
    groups: { 'mcu:orig': { name: 'Original Avengers', str: 1 } }, rules: [], armies: [], doctrines: {}, items: [] };
  assert.equal(valueOf(s, { t: 'char', k: 'mcu:Thor', f: 'attr', key: 'str' }), 99);
  assert.equal(valueOf(s, { t: 'char', k: 'mcu:Thor', f: 'group', key: 'mcu:orig' }), 1);
  assert.equal(valueOf(s, { t: 'form', k: 'mcu:Thor|King Thor', f: 'attr', key: 'str' }), 8);
  assert.equal(valueOf(s, { t: 'group', k: 'mcu:orig', f: 'strength' }), 100);
  assert.ok(same(' God  of Thunder', 'God of Thunder'));
  assert.ok(same(0.4, '0.4'));
});
