'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { gaps, fresh, baseline, load } = require('../tools/figure-finisher-completeness.cjs');

test('everybody added since 2027-01-02 has an original figure and a finisher of their own', () => {
  const found = gaps(load()), old = baseline();
  assert.deepEqual(fresh(found, old), [], 'see docs/ADDING_A_CHARACTER.md, "Figure and finisher"');
  const done = Object.keys(old).filter(who => !found.has(who)); assert.deepEqual(done, [], 'finished: run node tools/figure-finisher-completeness.cjs --write');
});

test('the check notices a missing figure, a missing finisher and a borrowed one', () => {
  const at = { ids: ['toons:New Kid', 'toons:New Kid|Big'], looks: { 'toons:new-kid': {} }, rows: [{ who: 'toons:New Kid', act: 'a' }, { who: 'toons:Old', act: 'a' }] };
  assert.deepEqual([...gaps(at)], [['toons:New Kid', ['finisher']], ['toons:New Kid|Big', ['figure', 'finisher']]]);
  assert.deepEqual(fresh(gaps(at), { 'toons:New Kid': ['finisher'] }), [['toons:New Kid|Big', ['figure', 'finisher']]]);
});
