/* Draft Anything: power tier filter (setup option, every drafting mode).
 *
 * Players choose which power tiers of characters may appear, on top of the talent pools they picked.
 * Example: switch off "God tier" and no cosmic entity, reality-bender or god-level form is ever offered,
 * dealt, drafted by the CPU or reachable through a power surge.
 *
 * A character's tier is read from the battle engine's own signature attack, so the filter and the fights
 * agree, except for the few label-only owner rulings in LABEL_TIERS:
 *   God tier   intrinsic cosmic rank (Galactus, Odin, the Spectre...), a flagship Apex form, or a reviewed
 *              signature of power tier 4 or 5 (planetary, cosmic or reality-affecting; the paramount power
 *              of a high-powered setting). Rubric: docs/option-c/POWER_TIERS.md.
 *   Super tier power tier 3: a major power, decisive against ordinary superhumans (Thor, Superman class).
 *   Powered    power tier 1 or 2: a real power, a powered weapon or a device with a real effect.
 *   No signature power at all ('normal' to the engine) is shown to players as two groups (owner ruling 2027-01-01):
 *     Heroes without powers  the hero of the story on skill, nerve and gear alone (Batman, Hawkeye, Aragorn).
 *     No powers              everyone else: athletes, bystanders, comic characters, unpowered villains.
 *   tierOf() still answers 'normal' for both, so fights, items and surge odds do not see the split; the
 *   filter and its panel use groupOf(). Who is a hero is the named list UNPOWERED_HEROES.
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
    Object.freeze({ id: 'hero', label: 'Heroes without powers', hint: 'Batman, Hawkeye, Aragorn and the like' }),
    Object.freeze({ id: 'plain', label: 'No powers', hint: 'Athletes, bystanders, ordinary villains' })
  ]);
  const ALL = Object.freeze(TIERS.map(t => t.id));
  const STORE_KEY = 'da.tierFilter.v1';
  // Pools whose characters carry engine data. Anything else (a generated topic pool) passes every filter.
  const CLASSIFIED = new Set(['nba', 'mcu', 'toons', 'muppets', 'games', 'pokemon', 'starwars', 'dc', 'lotr',
    'harrypotter', 'actionmovies', 'anime', 'invincible', 'theboys', 'rangers']);

  function normalize(tiers) {
    if (tiers === 'all' || !Array.isArray(tiers)) return ALL.slice();
    const picked = new Set(tiers);
    // 'normal' was one group before the split: saved settings, Campaigns and rooms that hold it mean both halves.
    if (picked.has('normal')) { picked.add('hero'); picked.add('plain'); }
    const out = ALL.filter(id => picked.has(id));
    return out.length ? out : ALL.slice();
  }
  const isAll = tiers => normalize(tiers).length === ALL.length;
  const signature = tiers => normalize(tiers).join(',');

  const combat = () => root && root.DA_BRAWL_COMBAT;
  const variantApi = () => (typeof VARIANT_ABILITIES_API !== 'undefined' ? VARIANT_ABILITIES_API : root && root.VARIANT_ABILITIES_API) || null;

  // Characters the engine has no signature attack for are not automatically powerless (owner report
  // 2026-12-15: Spider-Man, Groot, Deadpool and Heimdall sat under "No powers"). Without a signature, a
  // character is still Powered when any of these hold; the engine's own signature always wins when present.
  //  - a reviewed ability tag that is a real power or a powered device (not travel, stealth, plain gadgets,
  //    piloting, swimming or being big), listed in POWER_TAGS;
  //  - an archetype that is powered by definition (metahuman, cyborg, ghost, Vala, dragon);
  //  - a pool where every member fights with powers (Pokémon moves, Power Rangers' morphers);
  //  - a named entry in UNSIGNED_POWERS for documented powers no tag covers (super-soldier serum, speed...).
  const POWER_TAGS = new Set(['self-regeneration', 'teleport', 'self-teleport', 'portals', 'teleports-others', 'psychic',
    'telepathy', 'telekinesis', 'mind-control', 'size-change', 'magic', 'innate-magic', 'spellcaster', 'fire',
    'fire-weapon', 'electric', 'electric-control', 'digital-manifestation', 'powered-armor', 'powered-flight',
    'cyborg', 'invisibility']);
  const POWER_KINDS = new Set(['metahuman', 'cyborg', 'mystic', 'vala', 'dragon']);
  const POWER_POOLS = new Set(['pokemon', 'rangers']);
  // Tags that are on the record but are not a power for this character (Animal's growth gag, Sly's sneaking).
  // Ordinary humans whose only qualifying tag is carried gear (a stun weapon, a borrowed suit, a machine they built)
  // have no powers, like Batman; the Campaign check of 2026-12-23/24 added those tags.
  const NOT_POWERS = new Set(['muppets:animal', 'games:sly-cooper', 'games:lara-croft', 'games:marth', 'games:sam-fisher', 'games:tifa-lockhart',
    'mcu:black-widow', 'mcu:ayo', 'mcu:darcy-lewis', 'mcu:erik-selvig',
    'mcu:hawkeye', 'mcu:hank-pym', 'mcu:happy-hogan', 'mcu:mole-man', 'mcu:mysterio', 'mcu:okoye', 'mcu:rocket', 'mcu:the-punisher', 'mcu:yelena-belova', 'mcu:zemo',
    'dc:nightwing', 'dc:red-robin-tim-drake', 'dc:red-hood', 'dc:batwoman', 'dc:commissioner-james-gordon', 'lotr:isildur']);
  const UNSIGNED_POWERS = Object.freeze({
    'anime:shenron': 'super', // wish-granting eternal dragon
    'mcu:captain-america': 'powered', 'mcu:captain-carter': 'powered', 'mcu:red-guardian': 'powered',
    'mcu:john-walker': 'powered', // super-soldier serum
    'mcu:spider-man': 'powered', 'mcu:daredevil': 'powered', 'mcu:jessica-jones': 'powered',
    'mcu:taskmaster': 'powered', // photographic reflexes
    'mcu:mister-fantastic': 'powered', 'mcu:the-collector': 'powered', // Elder of the Universe
    'mcu:gamora': 'powered', 'mcu:drax': 'powered', 'mcu:valkyrie': 'powered', 'mcu:sif': 'powered',
    'mcu:korg': 'powered', 'mcu:hercules': 'powered', 'mcu:attuma': 'powered', // superhuman physiology
    'toons:tasmanian-devil': 'powered', 'toons:road-runner': 'powered', 'toons:speedy-gonzales': 'powered',
    'toons:mr-incredible': 'powered', 'toons:dash': 'powered', 'toons:popeye': 'powered', 'toons:hercules': 'powered',
    'toons:peter-pan': 'powered', 'toons:olaf': 'powered',
    'games:tails': 'powered', 'games:knuckles': 'powered', 'games:pac-man': 'powered', 'games:wreck-it-ralph': 'powered',
    'games:pyramid-head': 'powered', 'games:cortana': 'powered',
    'dc:killer-croc': 'powered', 'lotr:beorn': 'powered', 'lotr:elwing': 'powered',
    'actionmovies:t-800-terminator-2': 'powered', 'actionmovies:t-1000': 'powered', 'actionmovies:agent-smith': 'powered'
  });
  // Label-only owner rulings: the label a player filters by, where it should differ from the main attack's tier.
  // Fights never read this, so combat is unchanged. Keyed by name, forms as 'Base|Form'.
  // Wolverine (owner ruling 2026-12-22): his healing factor is a major power his claw attack does not show.
  // Hellverine and Phoenix Wolverine keep the tier of their own attacks.
  const LABEL_TIERS = Object.freeze({
    'mcu:Wolverine': 'super', 'mcu:Wolverine|Old Man Logan': 'super', 'mcu:Wolverine|Weapon X Wolverine': 'super'
  });
  function unsignedTier(c) {
    const id = c.id || '';
    if (UNSIGNED_POWERS[id]) return UNSIGNED_POWERS[id];
    if (NOT_POWERS.has(id)) return 'normal';
    if (POWER_POOLS.has(c.pool) || POWER_KINDS.has(c.archetype)) return 'powered';
    let tags = [];
    try { tags = (typeof root.characterAbilityTags === 'function' && root.characterAbilityTags(c)) || []; } catch (e) { tags = []; }
    return Array.isArray(tags) && tags.some(t => POWER_TAGS.has(t)) ? 'powered' : 'normal';
  }

  const tierCache = new Map();
  function tierOf(c) {
    if (!c || !c.pool) return 'normal';
    const key = c.pool + ':' + (c.variantBase ? c.variantBase + '|' : '') + c.n;
    if (LABEL_TIERS[key]) return LABEL_TIERS[key];
    if (tierCache.has(key)) return tierCache.get(key);
    const bc = combat();
    const ability = bc && typeof bc.signatureOf === 'function' ? bc.signatureOf(c) : null;
    let tier = 'normal';
    // A divine rank needs no signature (the Valar, owner ruling 2026-12-17), so it is read first.
    const intrinsic = bc && typeof bc.intrinsicPowerOf === 'function' && bc.intrinsicPowerOf(c, ability);
    if (intrinsic) tier = 'god';
    else if (ability) {
      const apex = typeof bc.apexRankOf === 'function' ? bc.apexRankOf(c, ability) : 0;
      const t = Number(ability.tier) || 0;
      tier = intrinsic || apex === 2 || t >= 4 ? 'god' : t >= 3 ? 'super' : t >= 1 ? 'powered' : 'normal';
    } else {
      tier = unsignedTier(c);
    }
    // never cache before the engine and the ability index have loaded
    if (bc && typeof root.characterAbilityTags === 'function') tierCache.set(key, tier);
    return tier;
  }
  // Heroes without powers (owner ruling 2027-01-01): "Batman is clearly the hero of the story, although he's not
  // endowed with any true superpowers." In: characters who act as heroes (they fight or risk themselves for
  // others, antiheroes included) and have no signature power. Out, and so left under "No powers": athletes,
  // helpers who stay off the field (Alfred, Aunt May), comic characters and villains. Only read for characters the
  // engine calls 'normal'. A form follows its base unless FALLEN_FORMS lists it; a form whose base has powers
  // is named in full as 'Base|Form'.
  const UNPOWERED_HEROES = Object.freeze({
    mcu: ['Black Widow', 'Hawkeye', 'Kate Bishop', 'Okoye', 'Ayo', 'Yelena Belova', 'Sharon Carter', 'Nick Fury',
      'Maria Hill', 'Phil Coulson', 'Peggy Carter', 'The Punisher'],
    dc: ['Batman', 'Green Arrow', 'Nightwing', 'Robin (Damian Wayne)', 'Red Robin (Tim Drake)', 'Red Hood',
      'Batgirl (Barbara Gordon)', 'Batwoman', 'Cassandra Cain', 'Catwoman', 'Harley Quinn', 'Huntress'],
    toons: ['Mulan', 'Simba', 'Mufasa', 'Tarzan', 'Moana', 'Aladdin', 'Beast', 'Quasimodo', 'Esmeralda', 'Phoebus',
      'Anna', 'Buzz Lightyear', 'Woody', 'Shrek', 'Puss in Boots', 'Tigress', 'Raphael', 'Donatello',
      'Master Splinter', 'Sokka', 'Timmy Turner'],
    games: ['Donkey Kong', 'Ash Ketchum', 'Fox McCloud', 'Falco Lombardi', 'Slippy Toad', 'Peppy Hare', 'Marth', 'Amy Rose', 'Marcus Fenix',
      'Nathan Drake', 'Joel Miller', 'Ellie', 'Sly Cooper', 'Crash Bandicoot', 'Lara Croft', 'Solid Snake',
      'Big Boss', 'Sam Fisher', 'Ezio Auditore', 'Altaïr', 'Garrus Vakarian', 'Alyx Vance', 'Leon S. Kennedy',
      'Jill Valentine', 'Cammy'],
    starwars: ['Padmé Amidala', 'Han Solo', 'Chewbacca', 'Lando Calrissian', 'Wedge Antilles', 'Nien Nunb',
      'Admiral Ackbar', 'Jyn Erso', 'Cassian Andor', 'K-2SO', 'Chirrut Îmwe', 'Baze Malbus', 'Saw Gerrera',
      'Hera Syndulla', 'Zeb Orrelios', 'Poe Dameron', 'Finn', 'Rose Tico', 'Admiral Holdo', 'BB-8', 'IG-11',
      'Cara Dune', 'Captain Rex', 'Commander Cody', 'Hunter', 'Wrecker', 'Tech', 'Crosshair', 'Omega', 'Wicket', 'Dash Rendar'],
    lotr: ['Samwise Gamgee', 'Peregrin Took', 'Aragorn', 'Boromir', 'Faramir', 'Legolas', 'Gimli', 'Isildur',
      'Anárion', 'Théoden', 'Éowyn', 'Éomer', 'Gwaihir', 'Landroval', 'Thorin Oakenshield', 'Balin', 'Dwalin',
      'Dáin II Ironfoot', 'Glóin', 'Bard the Bowman', 'Turgon', 'Idril Celebrindal', 'Beren Erchamion',
      'Beleg Cúthalion', 'Mablung', 'Helm Hammerhand', 'Héra', 'Fréaláf Hildeson', 'Olwyn', 'Haleth', 'Háma'],
    actionmovies: ['Achilles', 'Hector', 'Leonidas', 'Stelios', 'Conan', 'Valeria', 'Subotai', 'Peter Pevensie',
      'John Wick', 'John Rambo', 'Dutch Schaefer', 'Dwayne Hicks', 'Bishop', 'Robin of Locksley', 'Azeem',
      'Maximus Decimus Meridius', 'William Wallace', 'Robert the Bruce', 'Nathan Algren', 'Katsumoto', 'Ujio',
      'Max Rockatansky', 'Imperator Furiosa', 'Nux', 'Sarah Connor', 'John Connor (1991)', 'John McClane',
      'Trinity', 'Morpheus', 'Yu Shu Lien', 'Jen Yu', 'Lee', 'Roper', 'Williams', 'Bryan Mills', 'Jason Bourne',
      'The Professor', 'Ethan Hunt', 'Ilsa Faust', "Rick O'Connell", 'Ardeth Bay', 'Will Turner',
      'Elizabeth Swann', 'Rama', 'Snake Eyes'],
    invincible: ['Darkwing'],
    theboys: ['Billy Butcher', 'Hughie Campbell', "Mother's Milk"]
  });
  const UNPOWERED_HERO_FORMS = Object.freeze({
    mcu: ['Falcon|Captain America (Sam Wilson)', 'Winter Soldier|White Wolf (Bucky Barnes)',
      'Winter Soldier|Captain America (Bucky Barnes)', 'Moon Knight|Mr. Knight',
      'Moon Knight|Jake Lockley (Moon Knight)', 'Deadpool|Zenpool'],
    toons: ['Zuko|Blue Spirit Zuko'],
    games: ['Mario|Cat Mario', 'Mario|Metal Mario', 'Mario|Mega Mario', 'Mario|Tanooki Mario',
      'Luigi|Super Star Luigi', 'Winston|Primal Rage Winston'],
    starwars: ['Obi-Wan Kenobi|Force Spirit Obi-Wan'],
    dc: ['Wonder Woman|Flashpoint Wonder Woman'],
    harrypotter: ['Minerva McGonagall|McGonagall (Animagus Cat)', 'Sirius Black|Sirius (Animagus Dog)']
  });
  const FALLEN_FORMS = new Set(['dc:Batman|The Batman Who Laughs', 'games:Cammy|Killer Bee']);
  const heroKeys = new Set([UNPOWERED_HEROES, UNPOWERED_HERO_FORMS].flatMap(src => Object.entries(src).flatMap(([pool, names]) => names.map(n => pool + ':' + n))));
  function isUnpoweredHero(c) {
    if (!c.variantBase) return heroKeys.has(c.pool + ':' + c.n);
    const base = c.pool + ':' + c.variantBase, key = base + '|' + c.n;
    return !FALLEN_FORMS.has(key) && (heroKeys.has(key) || heroKeys.has(base));
  }
  // The group a player filters by: the tier, with 'normal' split in two.
  function groupOf(c) {
    const tier = tierOf(c);
    return tier !== 'normal' ? tier : c && isUnpoweredHero(c) ? 'hero' : 'plain';
  }
  // God tier alone (owner ruling 2027-01-02: "Yes they should offer those characters"): a character who only becomes
  // God tier through a Variant Surge (Hulk, Ben Tennyson) is offered too, in every mode. With God tier as the only tier
  // that surge never fails (surgeTierPressure in data/campaign-strategy.js). Other settings go by the base tier alone.
  const formsOf = c => (typeof CAMPAIGN_VARIANTS !== 'undefined' && !c.variantBase && CAMPAIGN_VARIANTS[c.pool + ':' + c.n]) || [];
  const surgesToGod = c => formsOf(c).some(f => tierOf(formCandidate(c, f)) === 'god');
  function allows(c, tiers) {
    if (!c || !CLASSIFIED.has(c.pool)) return true;
    return normalize(tiers).includes(groupOf(c)) || (godOnly(tiers) && surgesToGod(c));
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
    return forms.filter(f => f && allowed.includes(groupOf(formCandidate(base.variantBase ? { ...base, n: base.variantBase, variantBase: undefined, variantAbilities: undefined } : base, f))));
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
  // God-tier limit (owner request 2026-12-17): at most GOD_CAP God-tier characters in one lineup, whatever
  // their universe, for the player and every CPU or human opponent. On by default; a setup switch turns it off.
  // It does nothing when God tier itself is switched off. A character counts by what stands on the field: the
  // identity drafted, or the form it surged into. Characters from generated "Any topic" pools never count.
  const GOD_CAP = 2;
  const CAP_KEY = 'da.godCap.v1';
  let capActive = true;
  function setCap(on) { capActive = on !== false; return capActive; }
  // With God tier as the only tier in play the limit cannot be met by anybody, so it does not apply.
  const godOnly = (tiers = active) => normalize(tiers).join() === 'god';
  function capOn() { return capActive && !godOnly(); }
  function loadCap(storage) {
    try { const raw = storage && storage.getItem(CAP_KEY); return raw == null ? true : JSON.parse(raw) !== false; } catch (e) { return true; }
  }
  function saveCap(storage, on) {
    try { if (storage) storage.setItem(CAP_KEY, JSON.stringify(on !== false)); } catch (e) { /* storage full or blocked */ }
  }
  const isGod = c => !!c && CLASSIFIED.has(c.pool) && tierOf(c) === 'god';
  // God-tier members of a lineup (object of slot -> character, or an array), leaving out one slot and/or one
  // character id: the spot being filled or replaced, or the character being checked.
  function godCount(roster, except) {
    const ex = except && typeof except === 'object' ? except : { slot: except };
    const entries = Array.isArray(roster) ? roster.map((c, i) => [String(i), c]) : Object.entries(roster || {});
    let n = 0;
    for (const [slot, c] of entries) {
      if (!c || (ex.slot != null && slot === ex.slot) || (ex.id != null && c.id === ex.id)) continue;
      if (isGod(c)) n++;
    }
    return n;
  }
  // Would putting c into this lineup (at slot, replacing whoever is there) break the limit?
  function capBlocks(c, roster, slot, on = capActive) {
    if (!on || godOnly() || !isGod(c)) return false;
    return godCount(roster, { slot: slot == null ? undefined : slot, id: c.id }) >= GOD_CAP;
  }
  function capFilter(list, roster, slot, on = capActive) {
    if (!on || godOnly() || !Array.isArray(list)) return list;
    return list.filter(c => !capBlocks(c, roster, slot, on));
  }
  // Power-surge forms for a character already in a lineup: when the rest of the lineup holds the limit, the
  // God-tier forms drop out of the roll, the same way the tier filter drops them.
  function capForms(base, forms, lineup, on = capActive) {
    if (!on || godOnly() || !base || !lineup || !Array.isArray(forms) || !forms.length || !CLASSIFIED.has(base.pool)) return forms;
    if (godCount(lineup, { id: base.id }) < GOD_CAP) return forms;
    const root0 = base.variantBase ? { ...base, n: base.variantBase, variantBase: undefined, variantAbilities: undefined } : base;
    return forms.filter(f => f && tierOf(formCandidate(root0, f)) !== 'god');
  }
  // Bring a finished lineup (slot -> character) under the limit: the God-tier members worth least at their spot
  // are swapped for the best allowed non-God-tier character left in pool. value(c, slot) ranks characters.
  function capRepair(roster, pool, value, on = capActive) {
    if (!on || godOnly() || !roster || godCount(roster) <= GOD_CAP) return roster;
    const out = { ...roster };
    const used = new Set(Object.values(out).filter(Boolean).map(c => c.id));
    const gods = Object.entries(out).filter(([, c]) => isGod(c)).sort((a, b) => value(a[1], a[0]) - value(b[1], b[0]));
    for (const [slot] of gods.slice(0, gods.length - GOD_CAP)) {
      let best = null;
      for (const c of pool || []) {
        if (!c || used.has(c.id) || isGod(c)) continue;
        const v = value(c, slot);
        if (!best || v > best.v) best = { c, v };
      }
      if (!best) break;
      used.delete(out[slot].id); used.add(best.c.id); out[slot] = best.c;
    }
    return out;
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
  // The God-tier limit switch, shown under the tiers while God tier is on (opts.cap: true/false; undefined hides it).
  function capHTML(o, cur, esc, dis) {
    if (typeof o.cap !== 'boolean' || !cur.includes('god') || godOnly(cur)) return '';
    const scope = esc(String(o.scope || 'c'));
    const seg = [false, true].map(v => '<button type="button" data-act="godcap-toggle" data-scope="' + scope + '" data-v="' + (v ? 1 : 0) + '" aria-pressed="' + (o.cap === v) + '"' + dis + '>' + (v ? 'On' : 'Off') + '</button>').join('');
    return '<div class="camp-rule god-cap"><div class="camp-rule-head"><b>God-tier limit</b><div class="seg">' + seg + '</div></div>'
      + '<p class="note">On: ' + (o.capRule ? esc(o.capRule) : 'each lineup may hold at most ' + GOD_CAP + ' God-tier characters, from any universe. Applies to ' + esc(o.capWho || 'you and every opponent') + '.') + '</p></div>';
  }
  function panelHTML(opts) {
    const o = opts || {}, cur = normalize(o.tiers), scope = String(o.scope || 'c');
    const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
    const dis = o.disabled ? ' disabled' : '';
    const buttons = TIERS.map(t => {
      const on = cur.includes(t.id);
      return '<button class="mashup-option tier-option" type="button" data-act="tier-toggle" data-scope="' + esc(scope) + '" data-tier="' + t.id + '" aria-pressed="' + on + '"' + dis + '>'
        + '<span class="mashup-check">' + (on ? '✓' : '＋') + '</span><span><b>' + esc(t.label) + '</b><small>' + esc(t.hint) + '</small></span></button>';
    }).join('');
    const surgeNote = godOnly(cur) ? '<p class="note tier-surge-note">Includes characters with a God-tier form, like Hulk.' + (o.surges === false ? '' : ' Their Variant Surge always reaches it.') + '</p>' : '';
    const count = Number.isFinite(o.count) ? '<div class="note mashup-status">' + o.count + ' characters available' + (o.short ? ' · Too few for this sport, switch a tier back on' : '') + '</div>' : '';
    return '<div class="panel mashup-config tier-config" role="group" aria-label="Choose character power tiers">'
      + '<div class="sec"><div><h3 class="h">Power tiers</h3><span class="note">' + esc(o.note || 'Choose which kinds of characters can appear across your selected pools, for you and every opponent.') + '</span></div>'
      + '<span class="num">' + cur.length + '/' + ALL.length + ' on</span></div>'
      + (isAll(cur) ? '' : '<div class="mashup-tools"><button class="btn small" data-act="tier-all" data-scope="' + esc(scope) + '"' + dis + '>Allow all tiers</button></div>')
      + '<div class="mashup-options">' + buttons + '</div>' + surgeNote + count + capHTML(o, cur, esc, dis) + '</div>';
  }

  const api = Object.freeze({ TIERS, ALL, STORE_KEY, normalize, isAll, signature, tierOf, groupOf, UNPOWERED_HEROES, UNPOWERED_HERO_FORMS, allows, filter, filterForms,
    setActive, getActive, load, save, toggle, summary, panelHTML,
    GOD_CAP, CAP_KEY, godOnly, setCap, capOn, loadCap, saveCap, isGod, godCount, capBlocks, capFilter, capForms, capRepair });
  if (root) root.DA_TIER_FILTER = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
