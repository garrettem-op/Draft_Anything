'use strict';
/* Ruling challenges in the editing hub (tools/editing-hub/challenges.cjs): turning Supabase dispute
 * rows into hub documents, and the owner's decisions back into SQL. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { toDoc, importDocs, writeback, writebackSql } = require('../tools/editing-hub/challenges.cjs');

const row = {
  id: '460D3626-26DF-47E8-A55A-E2536A726587', pool: 'toons', name: 'Maui', tag: 'aquatic',
  status: 'accepted_provisional', research_verdict: 'supports', confidence: '0.980',
  claim: 'Literally the god   deity of the sea', source_url: 'http://not-https.example',
  specific_feat: "Shark Maui dives into the ocean. It's canon.", rationale: 'Shapeshifting via the hook.',
  continuity: 'Moana 2', decision_reason: 'Supported by cited evidence.',
  sources: ['https://d23.com/meet-the-characters-of-moana-2/', 'javascript:alert(1)'], created_at: '2026-11-28 07:49:10.609004+00',
};
const snap = { chars: [{ k: 'toons:Maui', cs: { aquatic: [0, 10, 7], magic: [1, 4, 5] } }] };

test('a dispute row becomes a hub challenge document', () => {
  const d = toDoc(row, snap);
  assert.equal(d.id, '460d3626-26df-47e8-a55a-e2536a726587');
  assert.equal(d.k, 'toons:Maui');
  assert.equal(d.rule, 'aquatic');
  assert.equal(d.claim, 'Literally the god deity of the sea');
  assert.equal(d.sourceUrl, '', 'only https links are kept');
  assert.deepEqual(d.sources, ['https://d23.com/meet-the-characters-of-moana-2/']);
  assert.equal(d.status, 'open');
  assert.equal(d.found, true);
  assert.equal(d.inGame, false);
  assert.equal(d.confidence, 0.98);
  assert.equal(toDoc({ ...row, tag: 'magic' }, snap).inGame, true);
  assert.equal(toDoc({ ...row, name: 'Nobody' }, snap).found, false);
  assert.throws(() => toDoc({ ...row, id: "x'; drop table" }), /uuid/);
});

test('import skips challenges already in the hub', () => {
  const other = { ...row, id: '548889c7-9c58-4d8c-835b-85e85813b115', pool: 'mcu', name: 'Jean Grey', tag: 'flight' };
  const out = importDocs([row, other], snap, ['460d3626-26df-47e8-a55a-e2536a726587']);
  assert.deepEqual(out.map((x) => x.path), ['challenges/548889c7-9c58-4d8c-835b-85e85813b115']);
});

test('writeback: approve records the fact for all players, deny rejects, open and synced are left alone', () => {
  const base = toDoc(row, snap);
  const r = writeback([
    { ...base, status: 'approved', note: "Maui's shark form counts" },
    { ...base, id: '548889c7-9c58-4d8c-835b-85e85813b115', status: 'denied' },
    { ...base, id: '89fd3352-5b91-4227-a4ea-1ab68cbccfae', status: 'open' },
    { ...base, id: 'd93abe86-4028-432a-a199-acbf963b0792', status: 'approved', synced: true },
  ]);
  assert.deepEqual(r.ids, ['460d3626-26df-47e8-a55a-e2536a726587', '548889c7-9c58-4d8c-835b-85e85813b115']);
  assert.match(r.sql, /^begin;\n/);
  assert.match(r.sql, /commit;\n$/);
  assert.match(r.sql, /insert into public\.character_knowledge \(/);
  assert.match(r.sql, /set status = 'approved', reviewed_at = now\(\), reviewer_note = 'Owner ruling \(GMAN, editing hub\): Maui''s shark form counts'/);
  assert.match(r.sql, /set status = 'rejected'/);
  assert.match(r.sql, /'Shark Maui dives into the ocean\. It''s canon\.'/, 'quotes are doubled, never raw');
  assert.doesNotMatch(r.sql, /89fd3352|d93abe86/);
  assert.equal(writeback([{ ...base }]).sql, '');
  assert.throws(() => writebackSql({ ...base, status: 'open' }), /not decided/);
});
