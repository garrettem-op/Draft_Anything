/* Run with: node --test tests/story-roles.test.cjs */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const SR = require('../data/story-roles.js');
const ArchetypeGroups = require('../data/archetype-groups.js');

const app = loadApp();
const roster = JSON.parse(app.run(`JSON.stringify(Object.keys(POOLS).flatMap(p => getCands(p)).map(c => ({ pool: c.pool, n: c.n })))`));
const roleOf = key => { const i = key.indexOf(':'); return SR.roleOf({ pool: key.slice(0, i), n: key.slice(i + 1) }); };

test('every listed character is a real roster entry with exactly one role', () => {
  const live = new Set(roster.map(c => c.pool + ':' + c.n)), seen = new Map();
  for (const [role, pools] of Object.entries(SR.members)) {
    assert.ok(SR.ROLES[role], 'unknown role ' + role);
    assert.notEqual(role, 'hero', 'heroes are deduced, never listed');
    for (const [pool, names] of Object.entries(pools)) for (const n of names) {
      const key = pool + ':' + n;
      assert.ok(live.has(key), key + ' is not on the roster');
      assert.ok(!seen.has(key), key + ' is listed as ' + seen.get(key) + ' and ' + role);
      seen.set(key, role);
    }
  }
});

test('heroes are everyone left over, and the NBA has no story role', () => {
  for (const c of roster) {
    if (c.pool === 'nba') assert.equal(SR.roleOf(c), null, c.n);
    else assert.ok(SR.ROLES[SR.roleOf(c)], c.pool + ':' + c.n);
  }
  for (const [key, role] of Object.entries({
    'dc:Superman': 'hero', 'mcu:Thanos': 'villain', 'dc:Joker': 'villain', 'mcu:Deadpool': 'antihero',
    'toons:Master Splinter': 'support', 'mcu:Jimmy Woo': 'observer',
  })) assert.equal(roleOf(key), role, key);
  assert.equal(SR.roleOf({ pool: 'mcu', n: 'Some Form', variantBase: 'Thanos' }), 'villain', 'a form keeps its base label');
});

test('guides who also fight as heroes count as both (owner ruling 2026-12-27)', () => {
  const roles = (pool, n) => SR.rolesOf({ pool, n });
  assert.deepEqual(roles('starwars', 'Yoda'), ['support', 'hero']);
  assert.deepEqual(roles('lotr', 'Gandalf'), ['support', 'hero']);
  assert.deepEqual(roles('dc', 'Alfred Pennyworth'), ['support']);
  assert.deepEqual(roles('nba', 'Michael Jordan'), []);
  for (const [pool, names] of Object.entries(SR.alsoHero)) for (const n of names) assert.equal(SR.roleOf({ pool, n }), 'support', pool + ':' + n);
});

test('agrees with the sourced Anti-Heroes chemistry group', () => {
  for (const m of ArchetypeGroups.groups.find(g => g.slug === 'antiheroes').members)
    assert.equal(roleOf(m.pool + ':' + m.name), 'antihero', m.pool + ':' + m.name);
});
