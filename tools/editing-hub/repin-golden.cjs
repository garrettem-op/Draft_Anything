#!/usr/bin/env node
'use strict';
/* Editing hub: re-pin the seeded Version 1 golden digests after an owner edit that changes them.
 *
 *   node tools/editing-hub/repin-golden.cjs --reason "<what changed and why>" [--check]
 *
 * Ratings, synergy tags and blurbs feed every sport, so a hub edit legitimately moves the seeded parity
 * fixtures in tests/fixtures/option-c-v1-golden.json (option-c-shadow, research-moves and archetype-groups
 * read it). This recomputes them the same way those tests do, records a revision (date, reason, which
 * fixtures changed, the previous digests) as earlier attribute corrections did, and writes the new ones.
 * Run it only after the change set's own edits are in and nothing else in the working tree differs.
 * --check prints what would change and writes nothing.
 */
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..', '..');
const { loadApp } = require(path.join(root, 'tests/helpers/option-c-app-harness.cjs'));
const { runParityFixtures } = require(path.join(root, 'tests/helpers/option-c-parity-fixtures.cjs'));

const args = process.argv.slice(2);
const reasonAt = args.indexOf('--reason');
const reason = reasonAt >= 0 ? args[reasonAt + 1] : null;
const check = args.includes('--check');
if (!check && (!reason || reason.length < 20)) { console.error('usage: repin-golden.cjs --reason "<what changed, at least 20 characters>" [--check]'); process.exit(2); }

const file = path.join(root, 'tests/fixtures/option-c-v1-golden.json');
const golden = JSON.parse(fs.readFileSync(file, 'utf8'));
const now = runParityFixtures(loadApp({ search: '?researchPowers=0' }), false).digests;
const noArch = runParityFixtures(loadApp({ skip: (s) => s.startsWith('data/option-c/') || s.includes('archetype-groups') }), false).digests;

const changed = Object.keys(golden.digests).filter((id) => now[id] !== golden.digests[id]);
const prevNoArch = golden.noArchetypeDigests || {};
const changedNoArch = Object.keys(prevNoArch).filter((id) => noArch[id] !== prevNoArch[id]);
console.log(JSON.stringify({ changed, changedNoArch }, null, 2));
if (check || (!changed.length && !changedNoArch.length)) process.exit(0);

const today = new Date();
const date = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
golden.revisions = golden.revisions || [];
golden.revisions.push({
  date, reason, changed,
  previousDigests: Object.fromEntries(changed.map((id) => [id, golden.digests[id]])),
  ...(changedNoArch.length ? { changedNoArchetype: changedNoArch, previousNoArchetypeDigests: Object.fromEntries(changedNoArch.map((id) => [id, prevNoArch[id]])) } : {}),
});
for (const id of changed) golden.digests[id] = now[id];
if (golden.noArchetypeDigests) for (const id of changedNoArch) golden.noArchetypeDigests[id] = noArch[id];
fs.writeFileSync(file, JSON.stringify(golden, null, 2) + '\n');
console.log('re-pinned ' + changed.length + ' digests (' + changedNoArch.length + ' without archetypes)');
