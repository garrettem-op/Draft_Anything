/* Draft Anything: power tier filter (setup option, every drafting mode).
 *
 * Players choose which power tiers of characters may appear, on top of the talent pools they picked.
 * Example: switch off "God tier" and no cosmic entity, reality-bender or god-level form is ever offered,
 * dealt, drafted by the CPU or reachable through a power surge.
 *
 * A character's tier is read from the battle engine's own signature attack, so the filter and the fights
 * always agree (no second list to keep in step):
 *   God tier   intrinsic cosmic rank (Galactus, Odin, the Spectre...), a flagship Apex form, or a reviewed
 *              signature of power tier 4 or 5 (planetary, cosmic or reality-affecting; the paramount power
 *              of a high-powered setting). Rubric: docs/option-c/POWER_TIERS.md.
 *   Super tier power tier 3: a major power, decisive against ordinary superhumans (Thor, Superman class).
 *   Powered    power tier 1 or 2: a real power, a powered weapon or a device with a real effect.
 *   No powers  no signature power at all: athletes, soldiers, sword masters, everyday heroes.
 *
 * Player-facing text uses these plain labels only; no tier numbers or ratings are shown (owner rule).
 * Characters from "Any topic" pools made in the browser have no engine data and are never filtered out.
 */
(function powerTierFilter(root) {
  'use strict';
  const TIERS = Object.freeze([
    Object.freeze({ id: 'god', label: 'God tier', hint: 'Gods, cosmic beings, reality-benders' }),
    Object.freeze({ id: 'super', label: 'Super tier', hint: 'Major powers, city- and army-scale' }),
    Object.freeze({ id: 'powered', label: 'Powered', hint: 'Real powers, powered weapons, gadgets' }),
    Object.freeze({ id: 'normal', label: 'No powers', hint: 'Athletes, warriors, everyday heroes' })
  ]);
  const ALL = Object.freeze(TIERS.map(t => t.id));
  const STORE_KEY = 'da.tierFilter.v1';
  // Pools whose characters carry engine data. Anything else (a generated topic pool) passes every filter.
  const CLASSIFIED = new Set(['nba', 'mcu', 'toons', 'muppets', 'games', 'pokemon', 'starwars', 'dc', 'lotr',
    'harrypotter', 'actionmovies', 'anime', 'rangers']);

  function normalize(tiers) {
    if (tiers === 'all' || !Array.isArray(tiers)) return ALL.slice();
    const picked = new Set(tiers);
    const out = ALL.filter(id => picked.has(id));
    return out.length ? out : ALL.slice();
  }
  const isAll = tiers => normalize(tiers).length === ALL.length;
  const signature = tiers => normalize(tiers).join(',');

  const combat = () => root && root.DA_BRAWL_COMBAT;
  const variantApi = () => (typeof VARIANT_ABILITIES_API !== 'undefined' ? VARIANT_ABILITIES_API : root && root.VARIANT_ABILITIES_API) || null;

  const tierCache = new Map();
  function tierOf(c) {
    if (!c || !c.pool) return 'normal';
    const key = c.pool + ':' + (c.variantBase ? c.variantBase + '|' : '') + c.n;
    if (tierCache.has(key)) return tierCache.get(key);
    const bc = combat();
    const ability = bc && typeof bc.signatureOf === 'function' ? bc.signatureOf(c) : null;
    let tier = 'normal';
    if (ability) {
      const intrinsic = typeof bc.intrinsicPowerOf === 'function' && bc.intrinsicPowerOf(c, ability);
      const apex = typeof bc.apexRankOf === 'function' ? bc.apexRankOf(c, ability) : 0;
      const t = Number(ability.tier) || 0;
      tier = intrinsic || apex === 2 || t >= 4 ? 'god' : t >= 3 ? 'super' : t >= 1 ? 'powered' : 'normal';
    }
    if (bc) tierCache.set(key, tier); // never cache before the engine has loaded
    return tier;
  }
  function allows(c, tiers) {
    if (!c || !CLASSIFIED.has(c.pool)) return true;
    return normalize(tiers).includes(tierOf(c));
  }

  // filter(list, tiers): the list itself when every tier is on, else a cached filtered copy.
  const listCache = new WeakMap();
  function filter(list, tiers) {
    if (!Array.isArray(list) || isAll(tiers)) return list;
    const sig = signature(tiers);
    let bySig = listCache.get(list);
    if (!bySig) listCache.set(list, bySig = new Map());
    if (!bySig.has(sig)) bySig.set(sig, list.filter(c => allows(c, tiers)));
    return bySig.get(sig);
  }

  // Forms (power surges) are filtered the same way: a base hero whose god-level form is switched off keeps
  // only the forms still allowed. The form is read exactly as the draft builds it (variantRoster).
  function formCandidate(base, form) {
    const api = variantApi();
    const abilities = api && typeof api.variantAbilityProfile === 'function' ? api.variantAbilityProfile(base, form) : null;
    return { ...base, n: form.name, variantBase: base.n, variantAbilities: abilities };
  }
  function filterForms(base, forms, tiers = active) {
    if (!base || !Array.isArray(forms) || !forms.length || isAll(tiers) || !CLASSIFIED.has(base.pool)) return forms;
    const allowed = normalize(tiers);
    return forms.filter(f => f && allowed.includes(tierOf(formCandidate(base.variantBase ? { ...base, n: base.variantBase, variantBase: undefined, variantAbilities: undefined } : base, f))));
  }

  // The tiers in force for the screen being played (the page sets this on every render): the player's own
  // setting, a saved Campaign's locked setting, or a Head-to-Head room's agreed rule.
  let active = ALL.slice();
  function setActive(tiers) { active = normalize(tiers); return active; }
  function getActive() { return active.slice(); }

  function load(storage) {
    try {
      const raw = storage && storage.getItem(STORE_KEY);
      return normalize(raw ? JSON.parse(raw) : null);
    } catch (e) { return ALL.slice(); }
  }
  function save(storage, tiers) {
    try { if (storage) storage.setItem(STORE_KEY, JSON.stringify(normalize(tiers))); } catch (e) { /* storage full or blocked */ }
  }
  // Toggle one tier; at least one tier always stays on.
  function toggle(tiers, id) {
    const cur = normalize(tiers);
    if (!ALL.includes(id)) return cur;
    if (cur.includes(id)) return cur.length > 1 ? cur.filter(x => x !== id) : cur;
    return normalize([...cur, id]);
  }
  function summary(tiers) {
    const cur = normalize(tiers);
    if (cur.length === ALL.length) return 'All power tiers';
    return TIERS.filter(t => cur.includes(t.id)).map(t => t.label).join(' + ');
  }

  // Setup panel. opts: { tiers, scope, count, disabled, note }. Clicks arrive as data-act="tier-toggle"
  // (or "tier-all") with data-scope and data-tier. Reuses the Mashup selector's styles.
  function panelHTML(opts) {
    const o = opts || {}, cur = normalize(o.tiers), scope = String(o.scope || 'c');
    const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    const dis = o.disabled ? ' disabled' : '';
    const buttons = TIERS.map(t => {
      const on = cur.includes(t.id);
      return '<button class="mashup-option tier-option" type="button" data-act="tier-toggle" data-scope="' + esc(scope) + '" data-tier="' + t.id + '" aria-pressed="' + on + '"' + dis + '>'
        + '<span class="mashup-check">' + (on ? '✓' : '＋') + '</span><span><b>' + esc(t.label) + '</b><small>' + esc(t.hint) + '</small></span></button>';
    }).join('');
    const count = Number.isFinite(o.count) ? '<div class="note mashup-status">' + o.count + ' characters available' + (o.short ? ' · Too few for this sport, switch a tier back on' : '') + '</div>' : '';
    return '<div class="panel mashup-config tier-config" role="group" aria-label="Choose character power tiers">'
      + '<div class="sec"><div><h3 class="h">Power tiers</h3><span class="note">' + esc(o.note || 'Choose which kinds of characters can appear across your selected pools, for you and every opponent.') + '</span></div>'
      + '<span class="num">' + cur.length + '/' + ALL.length + ' on</span></div>'
      + (isAll(cur) ? '' : '<div class="mashup-tools"><button class="btn small" data-act="tier-all" data-scope="' + esc(scope) + '"' + dis + '>Allow all tiers</button></div>')
      + '<div class="mashup-options">' + buttons + '</div>' + count + '</div>';
  }

  const api = Object.freeze({ TIERS, ALL, STORE_KEY, normalize, isAll, signature, tierOf, allows, filter, filterForms,
    setActive, getActive, load, save, toggle, summary, panelHTML });
  if (root) root.DA_TIER_FILTER = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
