/* Fight chemistry: teammates who belong together fight better together (docs/option-c/FIGHT_RULES.md, rule 14).
 *
 * The rating lift from chemistry (synergyOf in index.html) stops counting in Battle Royale once a team's rating
 * passes about 99, which nearly every full team does. This bonus acts on the blows instead: a bonded fighter hits
 * harder and takes less damage. It depends on how many of the five fighters share the bond.
 *
 *  - Tight bonds: every existing chemistry group with at most TIGHT_MAX members (Mortal Kombat, the Fellowship).
 *  - Broad bonds: larger chemistry groups, Sorcerers, and three that cross universes: Heroes, Villains and
 *    Anti-Heroes (data/story-roles.js) and True Fighters (the audited "martial-arts" Campaign record).
 *  - Color groups give nothing here. Support Staff and Observers have no bond of their own, but can share others
 *    (guides who also fight as heroes, such as Yoda, share the Heroes bond).
 * A fighter uses its single best bond; bonds never add up.
 *
 * TUNING: change the numbers in SETTINGS and nothing else.
 */
(function (root) {
  'use strict';
  const SETTINGS = {
    tight: 0.25,                        // full bonus when all five share a tight bond: +25% damage dealt, -25% taken
    broad: 0.15,                        // the same for a broad bond
    heroes: 0.15,                       // the Heroes bond on its own: more than half the roster are heroes
    share: [0, 0, 0.12, 0.32, 0.64, 1], // part of the full bonus with 0, 1, 2, 3, 4 and 5 fighters
    tightMax: 20,                       // a chemistry group with more members than this is broad
  };
  const get = (o, k) => (o && Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null);

  // Bonds of one candidate: [{ id, name, full }].
  function bondsOf(c, groups, sizes) {
    const out = [];
    for (const id of new Set(c.g || [])) {
      const g = get(groups, id);
      if (!g || (id.startsWith('tag:') && id !== 'tag:sorcerers') || id === 'arch:antiheroes' || id === 'arch:martial') continue;
      out.push({ id, name: g.name, full: (sizes[id] || 0) > SETTINGS.tightMax ? SETTINGS.broad : SETTINGS.tight });
    }
    const roles = root.DA_STORY_ROLES ? root.DA_STORY_ROLES.rolesOf(c) : [];
    if (roles.includes('hero')) out.push({ id: 'role:hero', name: 'Heroes', full: SETTINGS.heroes });
    if (roles.includes('villain')) out.push({ id: 'role:villain', name: 'All Villains', full: SETTINGS.broad });
    if (roles.includes('antihero')) out.push({ id: 'role:antihero', name: 'Anti-Heroes', full: SETTINGS.broad });
    const audit = get(root.DA_CAMPAIGN_TAG_AUDITS, 'martial-arts'), base = c.pool + ':' + (c.variantBase || c.n);
    const record = c.pool === 'nba' ? null : get(audit, c.variantBase ? base + '|' + c.n : base) || get(audit, base);
    if (record && record[0] === 'yes') out.push({ id: 'role:fighter', name: 'True Fighters', full: SETTINGS.broad });
    return out;
  }

  // rows: teamScore rows. Returns { edges: { candidateId: { edge, id, name, count } }, bonds: [{ id, name, count, edge, members }] }.
  function teamChemistry(rows, groups, sizes) {
    const fighters = rows.filter(r => r.cand && !r.pos.coach && !r.pos.bench);
    const bench = rows.filter(r => r.cand && r.pos.bench);
    const tally = new Map();
    for (const r of fighters) for (const b of bondsOf(r.cand, groups, sizes)) {
      if (!tally.has(b.id)) tally.set(b.id, { ...b, members: [] });
      tally.get(b.id).members.push(root.daShownName ? root.daShownName(r.cand) : r.cand.n);
    }
    const bonds = [...tally.values()].filter(b => b.members.length > 1).map(b => ({
      id: b.id, name: b.name, count: b.members.length, members: b.members,
      edge: b.full * SETTINGS.share[Math.min(5, b.members.length)],
    })).sort((a, b) => b.edge - a.edge || b.count - a.count || a.id.localeCompare(b.id));
    const edges = {};
    // The Reinforcement does not raise the count, but fights with the bond if it steps in (army battles).
    for (const r of [...fighters, ...bench]) {
      const own = new Set(bondsOf(r.cand, groups, sizes).map(b => b.id)), best = bonds.find(b => own.has(b.id));
      if (best) edges[r.cand.id] = { edge: best.edge, id: best.id, name: best.name, count: best.count };
    }
    return { edges, bonds };
  }
  // The bonds some fighter actually uses, strongest first.
  function activeBonds(chem) {
    const used = new Set(Object.values(chem ? chem.edges : {}).map(e => e.id));
    return (chem ? chem.bonds : []).filter(b => used.has(b.id) && b.edge > 0);
  }
  const text = b => b.name + ' ×' + b.count + ': hit ' + Math.round(b.edge * 100) + '% harder, take ' + Math.round(b.edge * 100) + '% less';
  // The engine's hook: scales one settled blow. Either side may be null.
  const strike = (damage, attacker, target) => damage <= 0 ? damage : Math.max(1, Math.round(damage * (1 + (attacker ? attacker.edge : 0)) * (1 - (target ? target.edge : 0))));

  const api = { SETTINGS, bondsOf, teamChemistry, activeBonds, text, strike };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.DA_FIGHT_CHEMISTRY = api;
})(typeof window !== 'undefined' ? window : globalThis);
