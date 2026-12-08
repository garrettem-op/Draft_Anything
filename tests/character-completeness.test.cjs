const test = require('node:test');
const assert = require('node:assert/strict');
const { gaps, baseline } = require('../tools/character-completeness.cjs');

const g = gaps();
const old = new Set(baseline());

test('every new character is complete, including every variant it has (shipped together)', () => {
  const fresh = [...g.keys()].filter(id => !old.has(id));
  assert.deepEqual(fresh.map(id => id + ': ' + g.get(id).join('; ')), [],
    'Add the missing research/variant work in the same PR (docs/ADDING_A_CHARACTER.md)');
});

test('grandfathered list only shrinks: finished characters must be removed from the baseline', () => {
  const done = [...old].filter(id => !g.has(id));
  assert.deepEqual(done, [], 'Run node tools/character-completeness.cjs --write to drop completed characters');
});
