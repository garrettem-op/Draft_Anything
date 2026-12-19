'use strict';
/* Ruling challenges in the editing hub.
 *
 * Players challenge a Campaign ruling in the game ("this character should count for Flight").
 * The character-knowledge edge function researches the claim and stores it in the Supabase table
 * public.character_disputes. This script moves those challenges into the hub and the owner's
 * decisions back out:
 *
 *   node tools/editing-hub/challenges.cjs import <disputes.json> [--snap hub.json] [--have ids.json]
 *     disputes.json: rows from the SQL in IMPORT_SQL. Prints the hub documents to write
 *     (collection "challenges", one per dispute), skipping ids already in the hub (--have).
 *
 *   node tools/editing-hub/challenges.cjs writeback <challenges.json>
 *     challenges.json: hub challenge documents. Prints one SQL script that records every decided,
 *     not yet synced challenge in Supabase (approve: dispute approved + knowledge fact for all
 *     players; deny: dispute rejected), plus the ids to mark synced.
 *
 * Approving in the hub also saves a change set that gives the character the Campaign tag in the
 * game data (an owner ruling); the apply session turns that into a pull request as usual. */

const fs = require('node:fs');

// Only challenges the owner has not decided yet come into the hub.
const IMPORT_SQL = `select id, pool, name, tag, status, research_verdict, confidence, claim, source_url,
  specific_feat, rationale, continuity, decision_reason, sources, created_at
from public.character_disputes
where reviewed_at is null and status in ('accepted_provisional','inconclusive','rejected')
order by created_at;`;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const text = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
const httpsOnly = (list) => (Array.isArray(list) ? list : []).map(String).filter((u) => /^https:\/\/\S+$/.test(u)).slice(0, 8);

/** One Supabase dispute row -> the hub's challenge document (without the path). */
function toDoc(row, snap) {
  if (!UUID.test(String(row.id))) throw new Error('dispute id is not a uuid: ' + row.id);
  const pool = text(row.pool, 40), name = text(row.name, 130), rule = text(row.tag, 30);
  const k = pool + ':' + name;
  const doc = {
    id: String(row.id).toLowerCase(), k, pool, name, rule,
    claim: text(row.claim, 700), sourceUrl: httpsOnly([row.source_url])[0] || '',
    feat: text(row.specific_feat, 500), rationale: text(row.rationale, 1000),
    continuity: text(row.continuity, 200), aiStatus: text(row.status, 30),
    aiVerdict: text(row.research_verdict, 30), aiReason: text(row.decision_reason, 300),
    confidence: Number(row.confidence) || 0, sources: httpsOnly(row.sources),
    createdAt: Date.parse(row.created_at) || Date.now(), status: 'open',
  };
  if (snap) {
    const c = (snap.chars || []).find((x) => x.k === k);
    doc.found = !!c;
    doc.inGame = !!(c && c.cs && c.cs[rule] && c.cs[rule][0]);
  }
  return doc;
}

function importDocs(rows, snap, have = []) {
  const skip = new Set(have.map((x) => String(x).toLowerCase()));
  return rows.filter((r) => !skip.has(String(r.id).toLowerCase())).map((r) => ({ path: 'challenges/' + String(r.id).toLowerCase(), data: toDoc(r, snap) }));
}

// SQL literals: every value goes through these, never string-joined raw.
const lit = (v) => "'" + String(v ?? '').replace(/'/g, "''") + "'";
const jlit = (v) => lit(JSON.stringify(v)) + '::jsonb';

/** SQL for one decided challenge. Re-running it is harmless: every statement checks state first. */
function writebackSql(ch) {
  if (!UUID.test(String(ch.id))) throw new Error('challenge id is not a uuid: ' + ch.id);
  if (ch.status !== 'approved' && ch.status !== 'denied') throw new Error('challenge ' + ch.id + ' is not decided');
  const id = lit(String(ch.id).toLowerCase()) + '::uuid';
  const note = text('Owner ruling (GMAN, editing hub)' + (ch.note ? ': ' + ch.note : ''), 500);
  const open = `id = ${id} and status not in ('approved','revoked') and reviewed_at is null`;
  if (ch.status === 'denied') {
    return [
      `insert into public.character_knowledge_reviews (dispute_id, pool, name, tag, action, before_value, after_value, note)
  select id, pool, name, tag, 'reject', null, '{"status":"rejected"}'::jsonb, ${lit(note)} from public.character_disputes where ${open};`,
      `update public.character_disputes set status = 'rejected', reviewed_at = now(), reviewer_note = ${lit(note)} where ${open};`,
    ].join('\n');
  }
  const feat = text(ch.feat || ch.claim || 'Owner ruling (GMAN, editing hub).', 500);
  const sources = httpsOnly([...(ch.sources || []), ch.sourceUrl].filter(Boolean));
  const after = { pool: ch.pool, name: ch.name, tag: ch.rule, feat, kind: 'verified_ability', sources, status: 'approved', source_dispute_id: String(ch.id).toLowerCase() };
  return [
    `insert into public.character_knowledge_reviews (dispute_id, pool, name, tag, action, before_value, after_value, note)
  select d.id, d.pool, d.name, d.tag, 'approve', to_jsonb(k), ${jlit(after)}, ${lit(note)}
  from public.character_disputes d left join public.character_knowledge k on k.pool = d.pool and k.name = d.name and k.tag = d.tag
  where d.${open.replace(/ and /g, ' and d.')};`,
    `insert into public.character_knowledge (pool, name, tag, feat, kind, sources, status, source_dispute_id, approved_at, updated_at)
  select pool, name, tag, ${lit(feat)}, 'verified_ability', ${jlit(sources)}, 'approved', id, now(), now() from public.character_disputes where ${open}
  on conflict (pool, name, tag) do update set feat = excluded.feat, kind = excluded.kind, sources = excluded.sources, status = 'approved',
    source_dispute_id = excluded.source_dispute_id, approved_at = excluded.approved_at, updated_at = excluded.updated_at;`,
    `update public.character_disputes set status = 'approved', reviewed_at = now(), reviewer_note = ${lit(note)} where ${open};`,
  ].join('\n');
}

function writeback(challenges) {
  const todo = challenges.filter((c) => (c.status === 'approved' || c.status === 'denied') && !c.synced);
  return { ids: todo.map((c) => c.id), sql: todo.length ? 'begin;\n' + todo.map(writebackSql).join('\n') + '\ncommit;\n' : '' };
}

module.exports = { IMPORT_SQL, toDoc, importDocs, writebackSql, writeback };

if (require.main === module) {
  const [cmd, file, ...rest] = process.argv.slice(2);
  const arg = (name) => { const i = rest.indexOf(name); return i >= 0 ? rest[i + 1] : null; };
  const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
  if (cmd === 'sql') { process.stdout.write(IMPORT_SQL + '\n'); }
  else if (cmd === 'import' && file) {
    const snap = arg('--snap') ? readJson(arg('--snap')) : null;
    const have = arg('--have') ? readJson(arg('--have')) : [];
    process.stdout.write(JSON.stringify(importDocs(readJson(file), snap, have), null, 1) + '\n');
  } else if (cmd === 'writeback' && file) {
    const docs = readJson(file).map((d) => d.data || d);
    process.stdout.write(JSON.stringify(writeback(docs), null, 1) + '\n');
  } else {
    process.stderr.write('usage: challenges.cjs sql | import <disputes.json> [--snap hub.json] [--have ids.json] | writeback <challenges.json>\n');
    process.exit(2);
  }
}
