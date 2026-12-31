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

test('Variant Surge odds: the hub writes owner overrides, and the game uses them', () => {
  const dir = scratch();
  const s = { chars: [
    { k: 'mcu:Silver Surfer', forms: [{ n: 'Silver Surfer Black', pct: 100, lands: 21 }] },
    { k: 'mcu:Iron Man', forms: ['Bleeding Edge Iron Man', 'Model Prime Iron Man', 'Superior Iron Man', 'Godbuster Iron Man', 'Nanotech Mark L'].map((n) => ({ n, pct: 20 })) },
  ] };
  const pick = { 'Bleeding Edge Iron Man': 10, 'Model Prime Iron Man': 10, 'Superior Iron Man': 50, 'Godbuster Iron Man': 20, 'Nanotech Mark L': 10 };
  const r = run({ id: 'set-t6', ops: [
    { t: 'odds', k: 'mcu:Silver Surfer', f: 'lands', key: 'Silver Surfer Black', from: 21, to: 45 },
    { t: 'odds', k: 'mcu:Iron Man', f: 'pick', from: {}, to: pick },
    { t: 'odds', k: 'mcu:Iron Man', f: 'pick', from: {}, to: { 'Superior Iron Man': 100 } },
    { t: 'odds', k: 'mcu:Silver Surfer', f: 'lands', key: 'Silver Surfer Black', from: 21, to: 140 },
  ] }, dir, s);
  assert.deepEqual(r.applied, [0, 1]);
  assert.deepEqual(r.manual.map((m) => m.i), [2, 3]);
  const block = /const VARIANT_ODDS_OVERRIDES=\{\n[\s\S]*?\};\n/.exec(read(dir, 'data/campaign-strategy.js'))[0];
  const parsed = require('node:vm').runInNewContext(block + 'VARIANT_ODDS_OVERRIDES');
  assert.deepEqual(JSON.parse(JSON.stringify(parsed)), { 'mcu:Iron Man': { pick }, 'mcu:Silver Surfer': { lands: { 'Silver Surfer Black': 45 } } });

  // The game side: the same overrides, set in a loaded game, change the odds the player sees and rolls.
  const { loadApp } = require('./helpers/option-c-app-harness.cjs');
  const app = loadApp();
  app.sandbox.ov = JSON.parse(JSON.stringify(parsed));
  const out = app.run(`(()=>{const f=n=>getCands('mashup').find(c=>c.pool==='mcu'&&c.n===n);
    const before=variantSurgeSuccessChance(f('Silver Surfer'));Object.assign(VARIANT_ODDS_OVERRIDES,ov);
    const im=variantOdds(f('Iron Man'));const res={before,after:variantSurgeSuccessChance(f('Silver Surfer')),
      im:Object.fromEntries(im.map(x=>[x.form.name,Math.round(x.percent*10)/10]))};
    for(const k of Object.keys(ov))delete VARIANT_ODDS_OVERRIDES[k];res.reset=variantSurgeSuccessChance(f('Silver Surfer'));return JSON.stringify(res);})()`);
  const o = JSON.parse(out);
  assert.equal(o.after, 45); assert.equal(o.reset, o.before); assert.notEqual(o.before, 45);
  assert.deepEqual(o.im, pick);
});

test('terrains: field values and background music', (t) => {
  const dir = scratch();
  const r = run({ id: 'set-t7', ops: [
    { t: 'terrain', k: 'Hoth', f: 'frontage', from: 30, to: 28 },
    { t: 'terrain', k: 'Dragon\u2019s volcano', f: 'challenges', from: 'dragon,fire,earth', to: ['dragon', 'fire'] },
    { t: 'terrain', k: 'Hoth', f: 'medium', from: 'land', to: 'air' },
    { t: 'terrain', k: 'Hoth', f: 'name', from: 'Hoth', to: 'Ice planet' },
    { t: 'terrain', k: 'Hoth', f: 'medium', from: 'land', to: 'lava' },
    { t: 'terrain', k: 'Atlantis', f: 'music', from: null, to: { asset: '0123456789abcdef0123456789abcdef' } },
  ] }, dir, {});
  assert.deepEqual(r.applied, [0, 1, 2]);
  assert.deepEqual(r.manual.map((m) => m.i), [3, 4, 5]);
  assert.match(r.manual[2].why, /read_asset/);
  const battle = read(dir, 'army-beta/battle.js');
  assert.match(battle, /\n  \{name:'Hoth', frontage:28, range:1, medium:'air', space:'open'\},\n/);
  assert.match(battle, /\{name:'Dragon\\u2019s volcano', frontage:24, range:0\.45, medium:'land', space:'open', challenges:\['dragon','fire'\]\},/);
  const fields = require('node:vm').runInNewContext(/const fields = (\[[\s\S]*?\n\]);/.exec(battle)[1]);
  assert.equal(fields.length, 15); assert.equal(fields[0].name, 'Thermopylae');

  if (require('node:child_process').spawnSync('ffmpeg', ['-version']).status !== 0) return t.skip('ffmpeg not installed here; the apply session has it');
  const music = fs.mkdtempSync(path.join(os.tmpdir(), 'hub-music-')), id = 'fedcba9876543210fedcba9876543210';
  require('node:child_process').spawnSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=1', '-c:a', 'libopus', path.join(music, id + '.webm')]);
  const m = run({ id: 'set-t8', ops: [{ t: 'terrain', k: 'Dragon\u2019s volcano', f: 'music', from: null, to: { asset: id } }] }, dir, {}, { musicDir: music });
  assert.deepEqual(m.manual, []);
  assert.ok(fs.statSync(path.join(dir, 'assets/music/dragons-volcano.mp3')).size > 1000);
  const win = {}; require('node:vm').runInNewContext(read(dir, 'data/terrain-music.js'), { window: win }); const map = win.DA_TERRAIN_MUSIC;
  assert.equal(JSON.stringify(map), JSON.stringify({ 'Dragon\u2019s volcano': 'assets/music/dragons-volcano.mp3' }));
  const off = run({ id: 'set-t9', ops: [{ t: 'terrain', k: 'Dragon\u2019s volcano', f: 'music', from: 'x', to: null }] }, dir, {});
  assert.deepEqual(off.manual, []);
  assert.ok(!fs.existsSync(path.join(dir, 'assets/music/dragons-volcano.mp3')));
  assert.doesNotMatch(read(dir, 'data/terrain-music.js'), /volcano/);
});

test('the game ships no terrain music the map does not point at', () => {
  const map = require('../data/terrain-music.js');
  const dir = path.join(root, 'assets/music');
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.mp3')) : [];
  const fields = require('node:vm').runInNewContext(/const fields = (\[[\s\S]*?\n\]);/.exec(read(root, 'army-beta/battle.js'))[1]);
  for (const [name, rel] of Object.entries(map)) {
    assert.ok(fields.some((f) => f.name === name), 'music for unknown terrain ' + name);
    assert.ok(fs.existsSync(path.join(root, rel)), rel);
  }
  for (const f of files) assert.ok(Object.values(map).includes('assets/music/' + f), 'unused music file ' + f);
});

test('audited Campaign switches cover every audited challenge, The Shorties included', () => {
  const dir = scratch();
  const r = run({ id: 'set-shorties', ops: [
    { t: 'char', k: 'mcu:Wolverine', f: 'camp', key: 'shorties', from: 0, to: 1, why: 'Owner ruling: five foot three is short enough for this test.' },
  ] }, dir, snap);
  assert.deepEqual(r.manual, []);
  assert.match(read(dir, 'data/campaign-audits/shorties.js'), /"mcu:Wolverine": \["yes",/);
});
