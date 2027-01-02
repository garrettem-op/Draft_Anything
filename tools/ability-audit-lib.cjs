/* Shared, read-only loader for the character ability audit.
   Loads the real roster from index.html plus every bundled evidence layer exactly as the
   browser does (no network, no OpenAI, no Supabase), so reports and tests measure what
   players actually experience. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const LEGACY_POOL_IDS = ['nba', 'mcu', 'toons', 'muppets', 'games', 'pokemon', 'starwars'];
// Pools registered by data/new-pool-core.js (DC, Middle-earth, Harry Potter, ...).
const ADDED_POOL_IDS = ['dc', 'lotr', 'harrypotter', 'anime', 'invincible', 'theboys'];
const POOL_IDS = [...LEGACY_POOL_IDS, ...ADDED_POOL_IDS, 'actionmovies'];
// Research and completeness checks include the founding Action Movies roster.
// Campaign audits cover new Action Movies entries while the founding entries
// remain grandfathered in the existing character-completeness baseline.
const RESEARCH_EXTRA_POOL_IDS = ['actionmovies'];
const EXTRA_POOL_FILES = { actionmovies: 'data/pools-action-movies.js' };
const POWER_TAGS = ['flight', 'magic', 'psychic', 'aquatic', 'fire', 'ice', 'electric',
  'tech', 'stealth', 'teleport', 'healing', 'giants'];
// Same order as the <script> tags in index.html.
const DATA_FILES = ['data/mcu-profiles.js', 'data/mcu-celestials-profiles.js', 'data/mcu-xmen-profiles.js', 'data/mcu-knull-profiles.js', 'data/mcu-ghost-rider-profiles.js', 'data/mcu-top45-profiles.js', 'data/mcu-black-order-profiles.js', 'data/mcu-shang-chi-profiles.js', 'data/mcu-dormammu-annihilus-profiles.js', 'data/roster-december-profiles.js', 'data/toons-profiles.js', 'data/toons-top45-profiles.js', 'data/toons-ben10-profiles.js', 'data/games-profiles.js', 'data/mixed-top45-profiles.js', 'data/screenshot-beasts-profiles.js', 'data/chin-profiles.js', 'data/games-spawn-profiles.js', 'data/action-movies-profiles.js', 'data/games-catchup-1-profiles.js', 'data/games-catchup-2-profiles.js', 'data/muppets-profiles.js', 'data/pokemon-guides-part1.js', 'data/starwars-profiles.js',
  'data/new-pool-core.js', 'data/pools-dc.js', 'data/pools-middle-earth.js', 'data/pools-harry-potter.js', 'data/pools-anime.js', 'data/pools-invincible.js', 'data/pools-theboys.js',
  'data/new-pool-traits.js', 'data/new-pool-powers.js',
  'data/pool-lore-dc.js', 'data/pool-lore-middle-earth.js', 'data/pool-lore-harry-potter.js', 'data/pool-lore-anime.js', 'data/pool-lore-invincible.js', 'data/pool-lore-theboys.js', 'data/pool-lore-pokemon-part2.js',
  'data/character-abilities.js', 'data/campaign-eligibility.js', 'data/variant-form-research.js', 'data/campaign-disposition-notes.js', 'data/campaign.js'];

function read(p) { return fs.readFileSync(path.join(ROOT, p), 'utf8'); }

function loadGame(opts = {}) {
  const extraPools = opts.extraPools || [];
  const actionMoviesBacklog = extraPools.includes('actionmovies') ? new Set() : new Set(
    JSON.parse(read('docs/character-completeness-baseline.json')).grandfathered.filter(id => id.startsWith('actionmovies:'))
  );
  for (const p of extraPools) if (!EXTRA_POOL_FILES[p]) throw new Error('Unknown extra pool ' + p);
  const ctx = vm.createContext({
    window: { DA_CHARACTER_GUIDES: {} },
    S: { campaign: { history: [], roster: {}, step: 0, stageOrder: [] } },
    KnowledgeEngine: { has: () => false },
    muppetForceOf: () => null, MUPPET_FORCE_RULE: { campaignMinimum: 65 },
    lsGet: (_, v) => v, lsSet: () => {}, SPORTS: {}
  });
  for (const f of DATA_FILES) {
    vm.runInContext(read(f), ctx, { filename: f });
    // Same position as in index.html: added pool files load right after pools-harry-potter.js.
    if (f === 'data/pools-harry-potter.js') vm.runInContext(read(EXTRA_POOL_FILES.actionmovies), ctx, { filename: EXTRA_POOL_FILES.actionmovies });
  }
  const html = read('index.html');
  vm.runInContext('var POOLS=Object.assign({}, window.DA_ADDED_POOLS);', ctx);
  for (const id of LEGACY_POOL_IDS) {
    const start = html.indexOf('POOLS.' + id + ' =');
    const end = html.indexOf('};', start);
    if (start < 0 || end < start) throw new Error('Missing pool ' + id + ' in index.html');
    vm.runInContext(html.slice(start, end + 2), ctx, { filename: 'index.html/' + id });
  }
  const pools = vm.runInContext('POOLS', ctx);
  const lore = vm.runInContext('window.DA_POOL_LORE || {}', ctx);
  const roster = [];
  for (const pool of POOL_IDS) {
    if (!pools[pool]) throw new Error('Pool ' + pool + ' did not load');
    for (const e of pools[pool].entries) {
      if (pool === 'actionmovies' && actionMoviesBacklog.has(pool + ':' + e[0])) continue;
      // Mirrors buildCandidates in index.html: lore "short" replaces the roster blurb when present.
      const short = lore[pool]?.[e[0]]?.short;
      roster.push({ id: pool + ':' + e[0], pool, n: e[0], t: (typeof short === 'string' && short.trim()) || e[2], a: e[3],
        taxonomy: Array.isArray(e[4]) ? e[4] : [], archetype: typeof e[5] === 'string' ? e[5] : null });
    }
  }
  const call = (expr, vars) => { Object.assign(ctx, vars); return vm.runInContext(expr, ctx); };
  // Two engine generations are supported:
  //  'legacy-names'  : campaign.js still has CAMPAIGN_TAGS name lists + offline keyword evidence.
  //  'tag-criteria'  : PR #44 engine. Themes read characterAbilityTags() only, so the reviewed
  //                    index is authoritative and keyword/description layers no longer grant.
  const legacy = call("typeof CAMPAIGN_TAGS !== 'undefined'", {});
  const engine = legacy ? 'legacy-names' : 'tag-criteria';
  const tagIndex = call('CHARACTER_ABILITY_TAGS', {});
  return {
    ctx, roster, engine,
    /** Which evidence layer accepts this candidate for the power, or null. */
    layer(c, tag) {
      if (legacy && call('CAMPAIGN_TAGS[__t].has(__c.n)', { __c: c, __t: tag })) return 'campaign-tag';
      const ab = call('characterAbilityEvidence(__c,__t)', { __c: c, __t: tag });
      if (ab) return 'character-abilities';
      if (!legacy) return tagIndex[c.pool]?.[c.n]?.includes(tag) ? 'reviewed-index' : null;
      const off = call('campaignOfflineEvidence(__c,__t)', { __c: c, __t: tag });
      if (off) return off.kind;
      return null;
    },
    allowed(c, tag) { return call('campaignAllowed(__c,__t)', { __c: c, __t: tag }); },
    abilities: call('CHARACTER_ABILITIES', {}),
    tagIndex,
    disputes: call('CHARACTER_ABILITY_DISPUTES', {}),
    research: call('CHARACTER_ABILITY_RESEARCH_QUEUE', {}),
    carryover: call('CHARACTER_ABILITY_CARRYOVER', {}),
    families: call('CHARACTER_ABILITY_TAG_FAMILIES', {}),
    campaignTags: legacy ? call('CAMPAIGN_TAGS', {}) : null,
    /** Challenge rules that are themed by ability tags, under either engine. */
    themeRules: legacy ? call('Object.keys(CAMPAIGN_TAGS)', {})
      : call("CAMPAIGN_EXTRA.filter(s => s.criteria?.acceptedTags?.length).map(s => s.rule)", {})
  };
}

/** Every power the live engine accepts for every roster character, with the layer used. */
function engineMatrix(game) {
  const out = new Map();
  for (const c of game.roster) {
    const row = {};
    for (const tag of POWER_TAGS) { const l = game.layer(c, tag); if (l) row[tag] = l; }
    out.set(c.id, row);
  }
  return out;
}

module.exports = { ROOT, POOL_IDS, LEGACY_POOL_IDS, ADDED_POOL_IDS, RESEARCH_EXTRA_POOL_IDS, POWER_TAGS, loadGame, engineMatrix, read };
