'use strict';
/* The value a hub op refers to, read from a hub snapshot (the extractor's output).
 * Used before applying (is the op's `from` still what main has?) and after (did `to` land?). */
const ATTRS = ['spd', 'agi', 'str', 'siz', 'lep', 'end', 'tch', 'acc', 'ref', 'iq', 'clu', 'ldr'];
const NOT_READ = Symbol('not-read');
function valueOf(snap, op) {
  const { t, k, f, key } = op;
  if (t === 'char') {
    const c = snap.chars.find((x) => x.k === k); if (!c) return undefined;
    if (f === 't') return c.t; if (f === 'emoji') return c.e;
    if (f === 'from' || f === 'desc') return c[f] || '';
    if (f === 'attr') return c.a[ATTRS.indexOf(key)];
    if (f === 'camp') return c.cs[key] ? c.cs[key][0] : 0;
    if (f === 'group') return c.g.includes(key) ? 1 : 0;
    if (f === 'abilities') return c.ab.map((a) => a.fam).sort().join(',');
  }
  if (t === 'form') {
    const i = k.lastIndexOf('|'), c = snap.chars.find((x) => x.k === k.slice(0, i));
    const fm = c && (c.forms || []).find((x) => x.n === k.slice(i + 1)); return fm ? (fm.ch[key] || 0) : undefined;
  }
  if (t === 'group') {
    const g = snap.groups[k];
    if (f === 'name') return g ? g.name : undefined; if (f === 'strength') return g ? Math.round(g.str * 100) : undefined;
    if (f === 'delete') return !g; if (f === 'create') return g ? { name: g.name } : null;
  }
  if (t === 'rule') { const r = snap.rules.find((x) => x.rule === k); if (f === 'name') return r ? r.name : undefined; if (f === 'delete') return !r; }
  if (t === 'army') {
    const a = snap.armies.find((x) => x.id === k); if (!a) return undefined;
    if (f === 'attr') return a.ratings[key]; if (f === 'doctrine') return a.doctrine || ''; if (f === 'support') return a.support;
    return a[f];
  }
  if (t === 'doctrine') return (snap.doctrines[k] || {})[f];
  if (t === 'item') {
    const it = snap.items.find((x) => x.id === k);
    if (f === 'delete') return !it; if (f === 'create') return it ? { name: it.name } : null; if (!it) return undefined;
    if (f.startsWith('effect.')) { const v = f.slice(7).split('.').reduce((o, p) => (o == null ? o : o[p]), it.effect); return Array.isArray(v) ? v.join(',') : v; }
    return it[f];
  }
  if (t === 'odds') {
    const c = snap.chars.find((x) => x.k === k); if (!c || !c.forms) return undefined;
    if (f === 'pick') { const o = {}; for (const fm of c.forms) o[fm.n] = fm.pct; return o; }
    if (f === 'lands') { const fm = c.forms.find((x) => x.n === key); return fm ? fm.lands : undefined; }
  }
  if (t === 'terrain') {
    const tr = (snap.terrains || []).find((x) => x.name === k); if (!tr) return undefined;
    if (f === 'challenges') return (tr.challenges || []).join(',');
    if (f === 'music') return tr.music || null;
    return tr[f];
  }
  return NOT_READ;
}
// Loose equality: numbers by value, text by trimmed whitespace, lists by content.
function same(a, b) {
  if (typeof a === 'number' || typeof b === 'number') return Math.abs(Number(a) - Number(b)) < 0.051;
  if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a)) {
    const ka = Object.keys(a).sort(), kb = Object.keys(b).sort();
    return ka.join('|') === kb.join('|') && ka.every((x) => same(a[x], b[x]));
  }
  if (typeof a === 'string' || typeof b === 'string') return String(a ?? '').replace(/\s+/g, ' ').trim() === String(b ?? '').replace(/\s+/g, ' ').trim();
  return JSON.stringify(a) === JSON.stringify(b);
}
module.exports = { valueOf, same, NOT_READ };
