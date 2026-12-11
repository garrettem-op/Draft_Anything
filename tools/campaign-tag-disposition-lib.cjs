'use strict';
/* Campaign eligibility disposition gate (add-a-character protocol, section 4).
 *
 * Every NEW base character and every NEW surge form needs a documented disposition for each of the
 * 16 live Campaign research tags before its addition counts as complete. A disposition is one of:
 *   yes         qualifies; the runtime grant must exist and agree
 *   no          researched negative backed by specific evidence (never "we found nothing")
 *   unresolved  a genuinely open case: names the disputed fact and the evidence that would settle it.
 *               It stays visibly open and blocks completion for that entry.
 *
 * Records live in data/campaign-dispositions/*.cjs (one module per batch) and are validated here.
 * Required identities = retroactive scope (docs/campaign-tag-retro-scope.json)
 *                     + every live identity that is not in the historical backlog
 *                       (docs/campaign-tag-backlog-baseline.json, which may only shrink).
 */
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, loadGame, POWER_TAGS } = require('./ability-audit-lib.cjs');

const TRAITS = ['women', 'red', 'kids', 'mortal'];
const TAGS = [...POWER_TAGS, ...TRAITS];
const DECISIONS = new Set(['yes', 'no', 'unresolved']);
const DIR = path.join(ROOT, 'data/campaign-dispositions');
const SCOPE_FILE = path.join(ROOT, 'docs/campaign-tag-retro-scope.json');
const BACKLOG_FILE = path.join(ROOT, 'docs/campaign-tag-backlog-baseline.json');
const OPEN_FILE = path.join(ROOT, 'docs/campaign-tag-retro-open.json');

const MIN_WHY = 60;
const MIN_FACT = 25;
const PLACEHOLDER = [
  /no individually evidenced/i, /must be assessed/i, /omission from a curated list/i,
  /do not silently inherit/i, /needs-form-specific-review/i, /\bTBD\b/, /\bTODO\b/i, /placeholder/i,
  /not proof that/i, /lorem ipsum/i, /^n\/?a\.?$/i
];
/* A "no" must come from something that was found, not from something that was not. */
const ABSENCE_AS_EVIDENCE = [
  /\bno (evidence|information|source|data|record)\b/i, /\bnot (indexed|documented|found|listed|mentioned|reviewed|researched)\b/i,
  /\bunverified\b/i, /\bunknown\b/i, /\bmissing\b/i, /\babsence of\b/i, /\bcould not\b/i, /\bnothing (found|documented)\b/i
];
const isText = (s, n = 1) => typeof s === 'string' && s.trim().length >= n;
const isLink = s => /^https:\/\/[^\s/]+\.[^\s]+/.test(String(s || ''));

function loadLedger() {
  const records = Object.create(null), origin = Object.create(null);
  if (!fs.existsSync(DIR)) return { records, origin };
  for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.cjs') && !f.startsWith('_')).sort()) {
    const mod = require(path.join(DIR, f));
    for (const [id, rec] of Object.entries(mod.records || {})) {
      if (records[id]) throw Error('Duplicate disposition record ' + id + ' in ' + f + ' and ' + origin[id]);
      records[id] = rec; origin[id] = f;
    }
  }
  return { records, origin };
}

function liveIdentities(game) {
  const { CAMPAIGN_VARIANTS } = require('../data/campaign-strategy.js');
  const bases = game.roster.map(c => c.id);
  const forms = [];
  for (const [base, list] of Object.entries(CAMPAIGN_VARIANTS)) for (const f of list) forms.push(base + '|' + f.name);
  return { bases, forms, all: new Set([...bases, ...forms]) };
}

const readJson = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);
const retroScope = () => readJson(SCOPE_FILE, { bases: [], forms: [] });
const backlog = () => new Set(readJson(BACKLOG_FILE, { grandfathered: [] }).grandfathered);

/* Problems with one record. `id` is "pool:Name" or "pool:Name|Form". */
function validateRecord(id, rec, live) {
  const out = [];
  const isForm = id.includes('|');
  if (!rec) return ['no disposition record'];
  if (rec.identity !== id) out.push('identity must be the exact roster identity ' + JSON.stringify(id) + ', got ' + JSON.stringify(rec.identity));
  if (!live.all.has(id)) out.push('identity is not a live roster record or catalog form');
  if (!isText(rec.continuity, 20)) out.push('continuity or portrayal is missing (name the exact incarnation and media)');
  const sources = rec.sources && typeof rec.sources === 'object' ? rec.sources : {};
  if (!Object.keys(sources).length) out.push('no sources');
  for (const [k, s] of Object.entries(sources)) {
    if (!isLink(s && s.url)) out.push('source ' + k + ': url must be an https link');
    if (!isText(s && s.locator, 8)) out.push('source ' + k + ': needs a precise locator (page section, issue, scene, timestamp, named move)');
  }
  if (isForm) {
    if (!rec.formDelta || !isText(rec.formDelta.changes, 30) || !isText(rec.formDelta.carriesOver, 30))
      out.push('form needs formDelta.changes and formDelta.carriesOver (what changes, what carries over, why)');
  }
  const tags = rec.tags && typeof rec.tags === 'object' ? rec.tags : {};
  for (const t of Object.keys(tags)) if (!TAGS.includes(t)) out.push('unknown tag ' + t);
  const seen = new Map();
  for (const t of TAGS) {
    const d = tags[t];
    if (!d) { out.push(t + ': no disposition'); continue; }
    if (!DECISIONS.has(d.decision)) { out.push(t + ': decision must be yes, no or unresolved'); continue; }
    const why = d.why;
    if (!isText(why, MIN_WHY)) out.push(t + ': rationale must be specific (' + MIN_WHY + '+ characters)');
    else {
      if (PLACEHOLDER.some(r => r.test(why))) out.push(t + ': rationale is placeholder text');
      if (d.decision === 'no' && ABSENCE_AS_EVIDENCE.some(r => r.test(why))) out.push(t + ': a "no" cannot rest on missing evidence; use unresolved');
      const key = why.trim().toLowerCase();
      if (seen.has(key)) out.push(t + ': rationale duplicates ' + seen.get(key));
      else seen.set(key, t);
    }
    if (d.decision === 'unresolved') {
      if (!isText(d.disputed, MIN_FACT)) out.push(t + ': unresolved must name the disputed fact');
      if (!isText(d.needed, MIN_FACT)) out.push(t + ': unresolved must name the evidence needed to resolve it');
    } else {
      const refs = Array.isArray(d.src) ? d.src : [];
      if (!refs.length) out.push(t + ': ' + d.decision + ' needs traceable evidence (src)');
      for (const r of refs) if (!sources[r]) out.push(t + ': src ' + r + ' is not a listed source');
    }
  }
  return out;
}

/* Pure: which identities need a complete disposition. */
function requiredFrom(liveAll, scope, old) {
  const retro = new Set([...scope.bases, ...scope.forms]);
  const fresh = [...liveAll].filter(id => !old.has(id) && !retro.has(id));
  return { retro, fresh: new Set(fresh) };
}
function requiredIds(game) {
  const live = liveIdentities(game);
  return { ...requiredFrom(live.all, retroScope(), backlog()), live };
}

function evaluate(game = loadGame()) {
  const { records } = loadLedger();
  const { retro, fresh, live } = requiredIds(game);
  const problems = {}, open = [];
  const check = (id, kind) => {
    const rec = records[id], p = validateRecord(id, rec, live);
    if (p.length) problems[id] = p;
    if (rec && rec.tags) for (const [t, d] of Object.entries(rec.tags))
      if (d && d.decision === 'unresolved') open.push({ id, tag: t, kind, disputed: d.disputed, needed: d.needed });
  };
  for (const id of retro) check(id, 'retro');
  for (const id of fresh) check(id, 'new');
  return { problems, open, retro, fresh, records };
}

module.exports = {
  TAGS, TRAITS, DECISIONS, SCOPE_FILE, BACKLOG_FILE, OPEN_FILE, DIR,
  loadLedger, liveIdentities, retroScope, backlog, validateRecord, requiredFrom, requiredIds, evaluate
};
