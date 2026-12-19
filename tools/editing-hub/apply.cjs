#!/usr/bin/env node
'use strict';
/* Editing hub: apply a saved change set to the repository.
 *
 *   node tools/editing-hub/apply.cjs <changeset.json> [--root <repo>] [--report <out.json>]
 *
 * A change set is what the hub page saves: { id, ops: [{ t, k, f, key?, from, to, why? }] }.
 * This script makes the edits that are pure data surgery (text, sliders, synergy membership, audited
 * Campaign records, item and army numbers). Every other op is listed under "manual" with the reason, and
 * the apply session does it by hand following docs/EDITING_HUB.md. The script never guesses: if it cannot
 * find exactly one place to edit, the op goes to "manual".
 *
 * Conflicts (main changed since the hub's snapshot) are checked separately by verify.cjs --before, against a
 * fresh extract, so this script assumes the ops it gets are current.
 */
const fs = require('node:fs');
const path = require('node:path');

const ATTRS = ['spd', 'agi', 'str', 'siz', 'lep', 'end', 'tch', 'acc', 'ref', 'iq', 'clu', 'ldr'];
const BUILTIN = ['nba', 'mcu', 'toons', 'muppets', 'games', 'pokemon', 'starwars'];
const AUDITED = ['sword', 'dragon', 'archer', 'gunslinger', 'martial-arts', 'shapeshifter', 'royalty', 'undead', 'earth', 'animal'];
const ARMY_RATINGS = ['meleeOffense', 'rangedOffense', 'meleeDefense', 'rangedDefense', 'antiAir', 'antiArmor', 'mobility', 'moraleResilience'];

class Manual extends Error {}
const manual = (why) => { throw new Manual(why); };

function makeRepo(root) {
  const cache = new Map();
  return {
    root,
    read(rel) { if (!cache.has(rel)) cache.set(rel, fs.readFileSync(path.join(root, rel), 'utf8')); return cache.get(rel); },
    write(rel, text) { cache.set(rel, text); fs.writeFileSync(path.join(root, rel), text); },
    exists(rel) { return fs.existsSync(path.join(root, rel)); },
    list(dir) { return fs.readdirSync(path.join(root, dir)); },
  };
}

const splitKey = (k) => { const i = k.indexOf(':'); return [k.slice(0, i), k.slice(i + 1)]; };
const sq = (s) => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";
const slugLabel = (s) => String(s).trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40);
const clampAttr = (v) => { const n = Math.round(Number(v)); if (!Number.isFinite(n) || n < 1 || n > 99) manual('attribute must be a whole number 1 to 99, got ' + v); return n; };
const cleanText = (v, max = 400) => { const s = String(v ?? '').replace(/\s+/g, ' ').trim(); if (!s) manual('empty text'); if (s.length > max) manual('text longer than ' + max); return s; };
const onlyOne = (matches, what) => { if (matches.length !== 1) manual(matches.length ? what + ' found ' + matches.length + ' times' : what + ' not found'); return matches[0]; };

// ---------- pool rows ----------
// Built-in pools: one row per line in index.html between `POOLS.<pool> = {` and the next `POOLS.` line.
function builtinBlock(repo, pool) {
  const text = repo.read('index.html');
  const start = text.indexOf('\nPOOLS.' + pool + ' = {');
  if (start < 0) manual('pool block for ' + pool + ' not found');
  const end = text.indexOf('\nPOOLS.', start + 10);
  return { text, start, end: end < 0 ? text.length : end };
}
const ROW = /^(\[\s*)("(?:[^"\\]|\\.)*")(\s*,\s*)("(?:[^"\\]|\\.)*")(\s*,\s*)("(?:[^"\\]|\\.)*")(\s*,\s*)\[([0-9,\s]+)\]/;
function editBuiltinRow(repo, pool, name, edit) {
  const b = builtinBlock(repo, pool);
  const lines = b.text.slice(b.start, b.end).split('\n');
  const hits = lines.map((l, i) => [l, i]).filter(([l]) => { const m = ROW.exec(l); return m && JSON.parse(m[2]) === name; });
  const [line, idx] = onlyOne(hits, 'row for ' + pool + ':' + name);
  const m = ROW.exec(line);
  const parts = { emoji: JSON.parse(m[4]), blurb: JSON.parse(m[6]), attrs: m[8].split(',').map((x) => Number(x.trim())) };
  edit(parts);
  const sep = m[8].includes(', ') ? ', ' : ',';
  const rebuilt = m[1] + m[2] + m[3] + JSON.stringify(parts.emoji) + m[5] + JSON.stringify(parts.blurb) + m[7] + '[' + parts.attrs.join(sep) + ']';
  lines[idx] = rebuilt + line.slice(m[0].length);
  repo.write('index.html', b.text.slice(0, b.start) + lines.join('\n') + b.text.slice(b.end));
}
// Registered pools: rows inside the "Name|blurb|archetype|labels|key=value" string of DA_REGISTER_POOL.
function registerFile(repo, pool) {
  const hits = repo.list('data').filter((f) => /^pools-.*\.js$/.test(f))
    .filter((f) => new RegExp("DA_REGISTER_POOL\\(\\s*'" + pool + "'").test(repo.read('data/' + f)));
  return 'data/' + onlyOne(hits, 'register file for pool ' + pool);
}
function editRegisterRow(repo, pool, name, edit) {
  const rel = registerFile(repo, pool), text = repo.read(rel);
  // Rows are separated by a literal \n escape inside one double-quoted string.
  const re = /(^|"|\\n)([^"|\n\\]+)\|([^"\n]*?)(?=\\n|")/g;
  const hits = [];
  for (let m; (m = re.exec(text));) if (m[2].trim() === name) hits.push(m);
  const m = onlyOne(hits, 'row for ' + pool + ':' + name);
  const fields = (m[2] + '|' + m[3]).split('|');
  const row = { name: fields[0], blurb: fields[1], arch: fields[2], labels: (fields[3] || '').split(',').map((s) => s.trim()).filter(Boolean),
    adj: Object.fromEntries((fields[4] || '').split(',').map((s) => s.trim()).filter(Boolean).map((s) => s.split('=').map((x) => x.trim()))) };
  edit(row);
  if (/[|"\\\n]/.test(row.blurb) || row.labels.some((l) => /[|,"\\]/.test(l))) manual('text holds a character the pool file cannot store (| , " or \\)');
  const adj = Object.entries(row.adj).sort((a, b) => ATTRS.indexOf(a[0]) - ATTRS.indexOf(b[0])).map(([k, v]) => k + '=' + v).join(',');
  const out = [row.name, row.blurb, row.arch, row.labels.join(','), adj];
  while (out.length > 3 && !out[out.length - 1]) out.pop();
  const start = m.index + m[1].length;
  repo.write(rel, text.slice(0, start) + out.join('|') + text.slice(m.index + m[0].length));
}
function archetypeBase(repo, arch) {
  const core = repo.read('data/new-pool-core.js');
  const m = new RegExp('\\b' + arch + ':\\[([0-9,]+)\\]').exec(core);
  if (!m) manual('unknown archetype ' + arch);
  return m[1].split(',').map(Number);
}
function editRow(repo, k, edit) {
  const [pool, name] = splitKey(k);
  if (BUILTIN.includes(pool)) return editBuiltinRow(repo, pool, name, (p) => edit(p, 'builtin'));
  if (pool === 'rangers') manual('Power Rangers live in data/ranger-mantles.js');
  return editRegisterRow(repo, pool, name, (p) => edit(p, 'register'));
}

// ---------- synergy groups ----------
function synDefLine(repo, gid) {
  const [pool, slug] = splitKey(gid);
  const text = repo.read('index.html');
  const start = text.indexOf('\nconst SYN_DEF = {');
  if (start < 0) manual('SYN_DEF not found');
  const end = text.indexOf('\n};', start);
  const lines = text.slice(start, end).split('\n');
  let inPool = false; const hits = [];
  lines.forEach((l, i) => {
    const pm = /^ {2}([a-z]+): \[/.exec(l); if (pm) inPool = pm[1] === pool;
    if (inPool && l.trimStart().startsWith('[' + sq(slug) + ',')) hits.push(i);
  });
  const idx = onlyOne(hits, 'synergy group ' + gid);
  const raw = lines[idx].trim().replace(/,\s*$/, '');
  const tuple = Function('"use strict";return (' + raw + ')')();
  return {
    tuple,
    save(t) {
      const indent = /^\s*/.exec(lines[idx])[0];
      lines[idx] = indent + '[' + [sq(t[0]), sq(t[1]), String(t[2]), '[' + t[3].map(sq).join(', ') + ']'].join(', ') + '],';
      repo.write('index.html', text.slice(0, start) + lines.join('\n') + text.slice(end));
    },
  };
}
const isRegisterGroup = (gid) => !BUILTIN.includes(splitKey(gid)[0]) && !/^(arch|tag):/.test(gid) && splitKey(gid)[0] !== 'rangers';

function setMembership(repo, k, gid, on, snapGroups) {
  const [pool, name] = splitKey(k);
  if (/^(arch|tag):/.test(gid)) manual('archetype and colour groups need sourced members in data/archetype-groups.js');
  if (splitKey(gid)[0] !== pool) manual('a pool synergy tag can only hold characters from its own pool');
  if (BUILTIN.includes(pool)) {
    const s = synDefLine(repo, gid), t = s.tuple, has = t[3].includes(name);
    if (on && !has) t[3].push(name); if (!on && has) t[3] = t[3].filter((x) => x !== name);
    return s.save(t);
  }
  const label = snapGroups && snapGroups[gid] ? snapGroups[gid].name : null;
  if (!label) manual('group label for ' + gid + ' not in the hub snapshot');
  editRegisterRow(repo, pool, name, (row) => {
    row.labels = row.labels.filter((l) => pool + ':' + slugLabel(l) !== gid);
    if (on) row.labels.push(label);
  });
}
function renameGroup(repo, gid, to, snapGroups) {
  const name = cleanText(to, 60);
  if (/^(arch|tag):/.test(gid)) {
    const rel = 'data/archetype-groups.js', text = repo.read(rel), slug = splitKey(gid)[1];
    const re = new RegExp('(slug: "' + slug.replace(/[-]/g, '\\-') + '",\\s*\\n\\s*name: )"((?:[^"\\\\]|\\\\.)*)"', 'g');
    const hits = [...text.matchAll(re)]; const m = onlyOne(hits, 'group ' + gid);
    return repo.write(rel, text.slice(0, m.index) + m[1] + JSON.stringify(name) + text.slice(m.index + m[0].length));
  }
  if (BUILTIN.includes(splitKey(gid)[0])) { const s = synDefLine(repo, gid); s.tuple[1] = name; return s.save(s.tuple); }
  const pool = splitKey(gid)[0], rel = registerFile(repo, pool), old = snapGroups && snapGroups[gid] && snapGroups[gid].name;
  if (!old) manual('group label for ' + gid + ' not in the hub snapshot');
  if (/[|,"\\]/.test(name)) manual('tag name holds | , " or \\');
  // The id comes from the label, so a rename gives the tag a new id; every member row is updated together.
  let text = repo.read(rel), n = 0;
  text = text.replace(/(^|"|\\n)([^"|\n\\]+)\|([^"\n|]*)\|([^"\n|]*)\|([^"\n|]*)/g, (all, lead, nm, blurb, arch, labels) => {
    const ls = labels.split(',').map((s) => s.trim());
    if (!ls.some((l) => slugLabel(l) === slugLabel(old))) return all;
    n++; return lead + nm + '|' + blurb + '|' + arch + '|' + ls.map((l) => (slugLabel(l) === slugLabel(old) ? name : l)).join(',');
  });
  if (!n) manual('no rows carry the label ' + old);
  repo.write(rel, text);
}
function setGroupStrength(repo, gid, to) {
  const v = Math.round(Number(to)) / 100;
  if (!(v >= 0 && v <= 1)) manual('strength must be 0 to 100');
  if (!BUILTIN.includes(splitKey(gid)[0])) manual('only built-in pool synergy tags have their own strength (archetype groups and labels use fixed strengths)');
  const s = synDefLine(repo, gid); s.tuple[2] = v; s.save(s.tuple);
}

// ---------- text records ----------
function editSource(repo, k, field, to) {
  const rel = 'data/character-sources.js', text = repo.read(rel);
  const re = new RegExp('^(\\s*)' + JSON.stringify(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ': (\\[.*\\])(,?)\\s*$', 'gm');
  const m = onlyOne([...text.matchAll(re)], 'source record for ' + k);
  const rec = JSON.parse(m[2]);
  if (field === 'from') rec[0] = cleanText(to, 120);
  else { const d = cleanText(to, 319); if (d.length < 30) manual('description must be at least 30 characters'); rec[1] = d; }
  repo.write(rel, text.slice(0, m.index) + m[1] + JSON.stringify(k) + ': ' + JSON.stringify(rec) + m[3] + text.slice(m.index + m[0].length));
}
const RULINGS = 'docs/OWNER_RULINGS.md';
const RULINGS_URL = 'https://github.com/garrettem-op/Draft_Anything/blob/main/' + RULINGS;
// Every ruling GMAN makes in the hub is written down here, one section per change set, so the game's
// "yes needs a source" gates can cite it when he gave no link of his own.
function logRuling(repo, setId, line) {
  const head = '# Owner rulings from the editing hub\n\nEach section is one change set GMAN saved in the editing hub. These are owner rulings: they overrule research where they disagree, and a game record that cites this file rests on the ruling below, not on a canon source.\n';
  let text = repo.exists(RULINGS) ? repo.read(RULINGS) : head;
  const anchor = '\n## ' + setId + '\n';
  if (!text.includes(anchor)) text = text.replace(/\s*$/, '\n') + anchor + '\n';
  const at = text.indexOf(anchor) + anchor.length + 1;
  const next = text.indexOf('\n## ', at);
  const end = next < 0 ? text.length : next;
  const body = text.slice(at, end).replace(/\s*$/, '');
  repo.write(RULINGS, text.slice(0, at) + (body ? body + '\n' : '') + '- ' + line + '\n' + text.slice(end));
  return RULINGS_URL + '#' + setId.toLowerCase().replace(/[^a-z0-9-]/g, '');
}
function editAudit(repo, k, tag, to, why, setId) {
  const rel = 'data/campaign-audits/' + tag + '.js', text = repo.read(rel);
  let reason = String(why || '').trim();
  const link = (/https:\/\/\S+/.exec(reason) || [null])[0];
  reason = reason.replace(/https:\/\/\S+/g, '').replace(/\s+/g, ' ').trim();
  if (reason.length < 30) manual('an audited challenge ruling needs a reason of at least 30 characters (hub "Your reason" box)');
  if (/"/.test(reason)) reason = reason.replace(/"/g, "'");
  const src = link || logRuling(repo, setId || 'hub', k + ' · ' + tag + ' = ' + (to ? 'yes' : 'no') + ': ' + reason);
  const rec = to ? ['yes', 'Owner ruling (GMAN, editing hub): ' + reason, src] : ['no', 'Owner ruling (GMAN, editing hub): ' + reason];
  const re = new RegExp('^ ' + JSON.stringify(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ': \\[.*\\],?\\s*$', 'gm');
  const hits = [...text.matchAll(re)];
  if (hits.length > 1) manual('audit record for ' + k + ' found more than once');
  const line = ' ' + JSON.stringify(k) + ': ' + JSON.stringify(rec) + ',';
  if (hits.length) { const m = hits[0]; return repo.write(rel, text.slice(0, m.index) + line + text.slice(m.index + m[0].length)); }
  const at = text.indexOf('={\n'); if (at < 0) manual('audit file layout not recognised');
  repo.write(rel, text.slice(0, at + 3) + line + '\n' + text.slice(at + 3));
}

// ---------- forms ----------
function editForm(repo, k, attr, to) {
  const [base, form] = [k.slice(0, k.lastIndexOf('|')), k.slice(k.lastIndexOf('|') + 1)];
  const v = Math.round(Number(to)); if (!Number.isFinite(v) || v < -40 || v > 40) manual('form change must be -40 to 40');
  const hits = [];
  for (const f of repo.list('data').filter((x) => x.endsWith('.js'))) {
    const text = repo.read('data/' + f);
    for (const q of [sq(form), JSON.stringify(form)]) {
      let i = -1;
      while ((i = text.indexOf('name:' + q, i + 1)) >= 0 || (i = text.indexOf('"name":' + q, i + 1)) >= 0) {
        const near = text.slice(i, i + 300), c = /changes:?"?\s*:?\s*\{([^}]*)\}/.exec(near);
        if (c) hits.push({ f, i: i + c.index, len: c[0].length, body: c[1], ctx: text.slice(Math.max(0, i - 4000), i) });
        if (i < 0) break;
      }
    }
  }
  // Prefer the hit inside the base character's block when the form name is shared.
  const own = hits.filter((h) => h.ctx.lastIndexOf(JSON.stringify(base)) > h.ctx.lastIndexOf(']') - 4000 && (h.ctx.includes(sq(base)) || h.ctx.includes(JSON.stringify(base))));
  const h = onlyOne(own.length ? own : hits, 'form ' + k);
  const quoted = /"/.test(h.body.split(':')[0] || '');
  const obj = Function('"use strict";return ({' + h.body + '})')();
  if (v) obj[attr] = v; else delete obj[attr];
  const body = Object.entries(obj).sort((a, b) => ATTRS.indexOf(a[0]) - ATTRS.indexOf(b[0])).map(([a, n]) => (quoted ? JSON.stringify(a) : a) + ':' + n).join(',');
  const text = repo.read('data/' + h.f);
  const seg = text.slice(h.i, h.i + h.len).replace(/\{[^}]*\}/, '{' + body + '}');
  repo.write('data/' + h.f, text.slice(0, h.i) + seg + text.slice(h.i + h.len));
}

// ---------- items ----------
function itemBlock(repo, id) {
  const rel = 'data/items.js', text = repo.read(rel);
  const start = onlyOne([...text.matchAll(new RegExp("\\{id:'" + id.replace(/[-]/g, '\\-') + "'", 'g'))], 'item ' + id).index;
  let depth = 0, i = start, q = null;
  for (; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '\\') i++; else if (ch === q) q = null; continue; }
    if (ch === "'" || ch === '"' || ch === '`') q = ch;
    else if (ch === '{') depth++;
    else if (ch === '}' && --depth === 0) break;
  }
  return { rel, text, start, end: i + 1, body: text.slice(start, i + 1) };
}
const jsLit = (v) => Array.isArray(v) ? '[' + v.map(jsLit).join(',') : v && typeof v === 'object'
  ? '{' + Object.entries(v).map(([k, x]) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)) + ':' + jsLit(x)).join(',') + '}'
  : typeof v === 'string' ? sq(v) : String(v);
function editItem(repo, id, field, to) {
  const b = itemBlock(repo, id);
  let body = b.body;
  if (['name', 'effectText', 'best', 'limits'].includes(field)) {
    const re = new RegExp('([{,]\\s*' + field + ":)'((?:[^'\\\\]|\\\\.)*)'");
    const m = re.exec(body); if (!m) manual('item ' + id + ' has no ' + field + ' field to edit');
    body = body.slice(0, m.index) + m[1] + sq(cleanText(to, 400)) + body.slice(m.index + m[0].length);
  } else if (field === 'weight') {
    const m = /([{,]\s*weight:)([0-9.]+)/.exec(body); const v = Number(to);
    if (!(v >= 0 && v <= 5)) manual('weight must be 0 to 5');
    if (m) body = body.slice(0, m.index) + m[1] + v + body.slice(m.index + m[0].length);
    else body = body.slice(0, -1) + ',weight:' + v + '}';
  } else if (field.startsWith('effect.')) {
    const m = /([{,]\s*effect:)\{/.exec(body); if (!m) manual('item ' + id + ' has no effect object');
    let i = m.index + m[0].length - 1, depth = 0;
    for (; i < body.length; i++) { if (body[i] === '{') depth++; else if (body[i] === '}' && --depth === 0) break; }
    const objText = body.slice(m.index + m[1].length, i + 1);
    if (/[`'"]|\(/.test(objText.replace(/'[^']*'/g, ''))) manual('effect object uses code, not plain values');
    const obj = Function('"use strict";return (' + objText + ')')();
    const pathParts = field.slice(7).split('.');
    let o = obj; for (const p of pathParts.slice(0, -1)) { if (!o[p] || typeof o[p] !== 'object') manual('effect path ' + field + ' not found'); o = o[p]; }
    const last = pathParts[pathParts.length - 1], old = o[last];
    if (typeof old === 'number') { const v = Number(to); if (!Number.isFinite(v)) manual('effect value must be a number'); o[last] = v; }
    else if (typeof old === 'boolean') o[last] = String(to) === 'true';
    else if (Array.isArray(old)) o[last] = String(to).split(',').map((s) => s.trim()).filter(Boolean);
    else if (typeof old === 'string') o[last] = String(to);
    else manual('effect path ' + field + ' not found');
    body = body.slice(0, m.index + m[1].length) + jsLit(obj) + body.slice(i + 1);
  } else manual('item field ' + field + ' is applied by hand');
  repo.write(b.rel, b.text.slice(0, b.start) + body + b.text.slice(b.end));
}

// ---------- armies ----------
function editArmy(repo, id, field, key, to) {
  const apply = (a) => {
    if (field === 'name') a.name = cleanText(to, 80);
    else if (field === 'unitType') { a.deployment.unitType = cleanText(to, 80); }
    else if (field === 'units') { const v = Math.round(Number(to)); if (!(v >= 1 && v <= 100000)) manual('units must be a positive whole number'); a.deployment.units = v; }
    else if (field === 'attr' && ARMY_RATINGS.includes(key)) a.ratings[key] = clampRating(to);
    else manual('army field ' + field + ' is applied by hand');
  };
  const rel = 'army-beta/catalog.js', text = repo.read(rel);
  const m = /^(globalThis\.DA_ARMY_CATALOG=)(\[.*\])(;?\s*)$/s.exec(text); if (!m) manual('army catalog layout not recognised');
  const list = JSON.parse(m[2]); const a = onlyOne(list.filter((x) => x.id === id), 'army ' + id); apply(a);
  repo.write(rel, m[1] + JSON.stringify(list) + m[3]);
  const prof = 'army-beta/profiles/' + id + '.json';
  if (repo.exists(prof)) { const p = JSON.parse(repo.read(prof)); apply(p); repo.write(prof, JSON.stringify(p, null, 2) + '\n'); }
}
const clampRating = (v) => { const n = Math.round(Number(v)); if (!(n >= 0 && n <= 99)) manual('rating must be 0 to 99'); return n; };
function editDoctrine(repo, id, field, to) {
  const rel = 'army-beta/battle.js', text = repo.read(rel);
  const m = onlyOne([...text.matchAll(new RegExp('^(\\s*' + id + ":\\s*\\{id:'" + id + "'.*)$", 'gm'))], 'doctrine ' + id);
  let line = m[1];
  if (field === 'summary') {
    const r = /summary:'((?:[^'\\]|\\.)*)'/.exec(line); if (!r) manual('doctrine has no summary');
    line = line.slice(0, r.index) + 'summary:' + sq(cleanText(to, 200)) + line.slice(r.index + r[0].length);
  } else {
    const v = Number(to); if (!(v >= 0 && v <= 5)) manual('doctrine numbers must be 0 to 5');
    const r = new RegExp('([{,\\s]' + field + ':\\s*)([0-9.]+)').exec(line); if (!r) manual('doctrine ' + id + ' has no ' + field);
    line = line.slice(0, r.index) + r[1] + v + line.slice(r.index + r[0].length);
  }
  repo.write(rel, text.slice(0, m.index) + line + text.slice(m.index + m[0].length));
}

// ---------- dispatch ----------
function applyOp(repo, op, snap) {
  const { t, k, f, key, to } = op;
  if (t === 'char') {
    if (f === 't') return editRow(repo, k, (p, kind) => { p.blurb = cleanText(to, 120); });
    if (f === 'emoji') return editRow(repo, k, (p, kind) => { if (kind !== 'builtin') manual('icons for this pool come from its archetype'); p.emoji = String(to).trim(); });
    if (f === 'attr') {
      const i = ATTRS.indexOf(key); if (i < 0) manual('unknown attribute ' + key);
      const v = clampAttr(to);
      return editRow(repo, k, (p, kind) => {
        if (kind === 'builtin') p.attrs[i] = v;
        else { const base = archetypeBase(repo, p.arch); if (base[i] === v) delete p.adj[key]; else p.adj[key] = String(v); }
      });
    }
    if (f === 'from' || f === 'desc') return editSource(repo, k, f, to);
    if (f === 'group') return setMembership(repo, k, key, !!to, snap && snap.groups);
    if (f === 'camp') {
      if (AUDITED.includes(key)) return editAudit(repo, k, key, !!to, op.why, op.set);
      manual('the 16 core Campaign tags need a disposition record and a matching ability or trait grant');
    }
    if (f === 'abilities') manual('ability records are written by hand in data/character-abilities.js');
  }
  if (t === 'form' && f === 'attr') return editForm(repo, k, key, to);
  if (t === 'group') {
    if (f === 'name') return renameGroup(repo, k, to, snap && snap.groups);
    if (f === 'strength') return setGroupStrength(repo, k, to);
    manual('creating or deleting a tag is done by hand');
  }
  if (t === 'suggest') { if (f === 'build') manual('building a suggested item follows docs/V3_ITEMS.md (catalog entry, ITEM_LOOK drawing, effect hook)'); return; }
  if (t === 'army') return editArmy(repo, k, f, key, to);
  if (t === 'doctrine') return editDoctrine(repo, k, f, to);
  if (t === 'item') { if (f === 'delete' || f === 'create') manual('adding or removing an item is done by hand'); return editItem(repo, k, f, to); }
  manual('no automatic edit for ' + t + '.' + f);
}

function run(changeset, root, snap) {
  const repo = makeRepo(root);
  const report = { id: changeset.id, applied: [], manual: [] };
  (changeset.ops || []).forEach((op, i) => {
    try { applyOp(repo, { ...op, set: changeset.id }, snap); report.applied.push(i); }
    catch (e) { if (e instanceof Manual) report.manual.push({ i, op: [op.t, op.k, op.f, op.key].filter((x) => x != null).join(' '), why: e.message }); else throw e; }
  });
  return report;
}

module.exports = { run, applyOp, slugLabel };

if (require.main === module) {
  const args = process.argv.slice(2);
  const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
  const file = args.find((a, i) => !a.startsWith('--') && !(i && args[i - 1].startsWith('--')));
  if (!file) { console.error('usage: apply.cjs <changeset.json> [--root repo] [--snap hub.json] [--report out.json]'); process.exit(2); }
  const root = path.resolve(opt('--root') || path.join(__dirname, '..', '..'));
  const snap = opt('--snap') ? JSON.parse(fs.readFileSync(opt('--snap'), 'utf8')) : null;
  const report = run(JSON.parse(fs.readFileSync(file, 'utf8')), root, snap);
  const out = JSON.stringify(report, null, 2);
  if (opt('--report')) fs.writeFileSync(opt('--report'), out + '\n');
  console.log(out);
}
