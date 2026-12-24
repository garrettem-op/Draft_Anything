'use strict';
/* Owner ruling 2026-12-24 ("Off, and build forms where it fits"): a power from one story, or from a temporary
   identity, does not belong to the regular character. Follows the Alfred / The Outsider ruling. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const OFF = {
  'mcu:Hawkeye': ['giants'], 'mcu:Ned Leeds': ['flight', 'electric', 'healing'], 'mcu:The Thing': ['magic'],
  'mcu:The Punisher': ['magic', 'tech', 'teleport', 'healing'], 'mcu:Taserface': ['tech'], 'mcu:Echo': ['fire'],
  'mcu:Mantis': ['fire'], 'mcu:Mysterio': ['magic', 'teleport'], 'mcu:Red Skull': ['psychic'], 'mcu:Shang-Chi': ['giants'],
  'mcu:Happy Hogan': ['tech'], 'mcu:Valkyrie': ['magic'], 'mcu:Mystique': ['electric'],
  'dc:Commissioner James Gordon': ['tech'], 'dc:Joker': ['healing'], 'dc:Doomsday': ['flight'], 'dc:Power Girl': ['psychic'],
  'dc:Nightwing': ['psychic'],
};

test('one-story powers stay off the regular characters', () => {
  const tags = JSON.parse(loadApp().run('JSON.stringify(CHARACTER_ABILITY_TAGS)'));
  for (const [id, off] of Object.entries(OFF)) {
    const i = id.indexOf(':'), have = tags[id.slice(0, i)][id.slice(i + 1)] || [];
    for (const t of off) assert.ok(!have.includes(t), id + ' must not have ' + t);
  }
});

test('Old Man Logan keeps his claws and healing, not the borrowed pieces of armor', () => {
  const forms = require('../data/variant-form-research.js')['mcu:Wolverine|Old Man Logan'];
  assert.equal(forms.flight.decision, 'no');
  assert.equal(forms.tech.decision, 'no');
  assert.equal(forms.healing.decision, 'yes');
});
