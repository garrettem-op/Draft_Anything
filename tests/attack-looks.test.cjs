/* Battle Viewer: the reviewed attack looks (battle-viewer/attack-looks.js) stay true to the roster. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const { describe } = require('../battle-viewer/record.js');
const looks = require('../battle-viewer/attack-looks.js');
const effects = require('../battle-viewer/effects.js');
const moves = require('../battle-viewer/moves.js');
const viewer = require('../battle-viewer/viewer.js');

const app = loadApp();
const env = app.run('({characterAbilityTags,DA_BRAWL_COMBAT})');
const engine = fs.readFileSync(require.resolve('../data/brawl-combat.js'), 'utf8');
// Every character and every form, keyed the way the looks file names them.
const everyone = app.run(`(()=>{const m={};for(const pool of [...new Set(getCands('mashup').map(c=>c.pool)),'nba'])for(const c of getCands(pool)){const k=c.pool+':'+c.n;m[k]=c;
  for(const f of CAMPAIGN_VARIANTS[k]||[])m[k+'|'+f.name]={...c,n:f.name,variantBase:c.n,variantAbilities:DA_VARIANT_ABILITY_API.variantAbilityProfile(c,f)};}return m;})()`);
const signature = c => env.DA_BRAWL_COMBAT.signatureOf(c);

test('every reviewed look belongs to a real character, names moves they have, and can be drawn', () => {
  assert.ok(looks.ROWS.size >= 285);
  for (const [who, row] of looks.ROWS) {
    const c = everyone[who]; assert.ok(c, who + ' is not on the roster');
    assert.equal(looks.whoOf(c), who);
    const main = signature(c);
    if (main && who.startsWith('mcu:')) assert.ok(row.moves.has(main.move), who + ': no look for ' + main.move);
    for (const [move, look] of row.moves) {
      assert.ok(main && (main.move === move || engine.includes(who + '|' + main.move) && engine.includes(move)), who + ' has no move called ' + move);
      if (look.shown) { assert.match(look.source, /^https:\/\//, who + ': a new name needs its source'); assert.equal(looks.shownFor(c.n, move), look.shown, who); }
    }
    for (const look of [row.basic, ...row.moves.values()]) {
      assert.ok(effects.COLOR[look.style] || effects.FIGHTS.has(look.style), who + ': ' + look.style);
      assert.ok(!look.pose || moves.CASTS[look.pose], who + ': ' + look.pose);
      assert.ok(!look.finish || moves.MOVES[look.finish], who + ': ' + look.finish);
    }
  }
});

test('one line per character or form, and Marvel is complete', () => {
  const lines = fs.readFileSync(require.resolve('../battle-viewer/attack-looks.js'), 'utf8').split('\n').filter(l => /^[a-z]+:.* \| /.test(l)).map(l => l.split(' | ')[0]);
  assert.equal(new Set(lines).size, lines.length);
  for (const pool of ['mcu']) assert.deepEqual(Object.keys(everyone).filter(k => k.startsWith(pool + ':') && !looks.ROWS.has(k)), []);
});

const fighter = (who, id, slot) => { const c = everyone[who]; return { id, name: c.n, role: 'hero', slot, maxHp: 100, endHp: 0, kos: 0, dmg: 0, powerMove: '', pool: c.pool, size: c.a[3], tags: env.characterAbilityTags(c) || [], image: '', look: describe(env, c) }; };
function knockout(attacker, target, move, ally) {
  const A = fighter(attacker, 'a', 'd1'), T = fighter(target, 't', ally ? 'd3' : 'd2'), other = fighter('mcu:Captain America', 'x', 'd2');
  const main = signature(everyone[attacker]);
  return viewer.build({ version: 1, field: null, winner: 0, rounds: 1, line: '', armyStart: null, armyEnd: null,
    sides: [{ name: 'A', commander: '', army: null, fighters: ally ? [A, T] : [A] }, { name: 'B', commander: '', army: null, fighters: [ally ? other : T] }],
    events: [{ round: 1, type: 'hit', side: 0, attacker: 'a', target: 't', move: move || 'Standard attack', domain: move && main ? main.domain : 'physical', incoming: 150, absorbed: 100, hp: 0, ko: true, ...(ally ? { friendlyFire: true, controller: 'Professor X' } : {}) }] });
}

test('somebody who fights from range never kicks or punches, attacking or defending', () => {
  for (const who of ['mcu:Doctor Strange', 'mcu:Wong', 'mcu:Scarlet Witch', 'mcu:Professor X', 'mcu:Magneto', 'mcu:Storm', 'mcu:Doctor Doom']) {
    for (const move of ['', signature(everyone[who]).move]) assert.equal(knockout(who, 'mcu:Hulk', move).duels[0].finish, 'cast', who + ': ' + (move || 'ordinary attack'));
    const D = knockout('mcu:Hulk', who, '').duels[0], own = D.contacts.filter(q => q.by === 'B');
    assert.ok(own.length && own.every(q => q.cast), who + ' answers from range');
  }
});

test('only real spellcasters throw spells with an ordinary attack', () => {
  const casts = who => { const f = fighter(who, 'a', 'd1'); return effects.ordinary({ who, look: f.look, figure: require('../battle-viewer/avatars.js').spec(f.look) }).style === 'spell'; };
  for (const who of ['toons:Po', 'toons:Katara', 'toons:Mickey Mouse', 'dc:Shazam', 'dc:Black Adam', 'games:Tifa Lockhart', 'games:Kirby|Hypernova Kirby', 'games:Jigglypuff', 'harrypotter:Basilisk', 'harrypotter:Argus Filch', 'harrypotter:Jacob Kowalski', 'harrypotter:Sirius Black|Sirius (Animagus Dog)', 'mcu:Rocket', 'mcu:America Chavez', 'starwars:Yoda']) assert.equal(casts(who), false, who);
  for (const who of ['harrypotter:Harry Potter', 'dc:Zatanna', 'lotr:Gandalf', 'toons:Maleficent']) assert.equal(casts(who), true, who);
});

test('an attack on an ally shows both of them, facing each other', () => {
  for (const [who, move] of [['mcu:Hulk', ''], ['mcu:Cyclops', 'Optic blast']]) {
    const D = knockout(who, 'mcu:Black Widow', move, true).duels[0];
    assert.ok(!D.solo && D.att && D.def && D.att !== D.def && D.att.side === D.def.side, who);
    assert.equal(D.def.name, 'Black Widow');
  }
});

test('a generic label is replaced for players only, and the animation still knows the move', () => {
  const generic = signature(everyone['mcu:Doctor Strange']).move;
  assert.equal(generic, 'Mystic arts');
  assert.equal(looks.shown('mcu:Doctor Strange', generic), 'Seven Suns of Cinnibus');
  assert.equal(looks.shown('mcu:Wong', 'Never heard of it'), 'Never heard of it');
  assert.equal(app.run(`daShownMove('Doctor Strange','Mystic arts')`), 'Seven Suns of Cinnibus', 'the written report uses the same name');
});
