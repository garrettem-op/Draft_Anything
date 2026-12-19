#!/usr/bin/env node
'use strict';
/* Editing hub: check a change set against a fresh snapshot of the game.
 *   node tools/editing-hub/verify.cjs <changeset.json> <snapshot.json> --before   conflicts: main no longer has `from`
 *   node tools/editing-hub/verify.cjs <changeset.json> <snapshot.json> --after    misses: the game does not show `to`
 * Exit 1 if any op fails the check. Ops the snapshot cannot read (abilities, suggestions) are listed as "unchecked". */
const fs = require('node:fs');
const { valueOf, same, NOT_READ } = require('./value.cjs');
const [file, snapFile, mode] = process.argv.slice(2);
if (!file || !snapFile || !['--before', '--after'].includes(mode)) { console.error('usage: verify.cjs <changeset.json> <snapshot.json> --before|--after'); process.exit(2); }
const cs = JSON.parse(fs.readFileSync(file, 'utf8')), snap = JSON.parse(fs.readFileSync(snapFile, 'utf8'));
const out = { ok: [], bad: [], unchecked: [] };
(cs.ops || []).forEach((op, i) => {
  const label = [op.t, op.k, op.f, op.key].filter((x) => x != null).join(' ');
  if (op.t === 'char' && op.f === 'abilities') {
    // Families present after the edit, deleted ones removed.
    const want = (mode === '--before' ? op.from : op.to.filter((a) => !a.del)).map((a) => a.fam).sort().join(',');
    const have = valueOf(snap, op);
    return (same(have, want) ? out.ok : out.bad).push({ i, op: label, want, have });
  }
  let have = valueOf(snap, op);
  // A label-based tag (DC, Middle-earth...) takes its id from its name, so a rename moves it to a new id.
  if (op.t === 'group' && op.f === 'name' && have === undefined && mode === '--after') {
    const pool = op.k.split(':')[0];
    if (Object.entries(snap.groups).some(([id, g]) => id.startsWith(pool + ':') && same(g.name, op.to))) have = op.to;
  }
  if (have === NOT_READ) return out.unchecked.push({ i, op: label });
  let want = mode === '--before' ? op.from : op.to;
  // The game rescales pick chances to 100 and shows them to one decimal.
  if (op.t === 'odds' && op.f === 'pick' && want && typeof want === 'object') {
    const sum = Object.values(want).reduce((a, b) => a + Number(b), 0) || 1;
    const close = have && Object.keys(want).length === Object.keys(have).length && Object.keys(want).every((n) => Math.abs(100 * want[n] / sum - have[n]) <= 0.15);
    return (close ? out.ok : out.bad).push({ i, op: label, want, have });
  }
  // Music arrives as an mp3 path in the game; the hub op carries the uploaded asset.
  if (op.t === 'terrain' && op.f === 'music' && want && want.asset) want = require('./apply.cjs').musicPath(op.k);
  if (op.f === 'create' && mode === '--after') return (have ? out.ok : out.bad).push({ i, op: label, want: 'exists', have: have ? 'exists' : 'missing' });
  (same(have, want) ? out.ok : out.bad).push({ i, op: label, want, have });
});
console.log(JSON.stringify(out, null, 2));
process.exit(out.bad.length ? 1 : 0);
