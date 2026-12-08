# Adding a character to Draft Anything

One checklist for every new roster character. It collects rules that already exist across the audit, research
and variant docs. The owner's acceptance rule sits on top of them:

> **A character is not accepted until it is complete, and if it has variants, every variant is fully
> researched and added in the same change.** A character with no variants is fine. The only thing that
> blocks acceptance is a variant that exists but is not finished. Never merge a base character now and "the forms later".

`node tools/character-completeness.cjs` and `tests/character-completeness.test.cjs` enforce the items marked **[test]**.
The rest are process and must be answered in the PR description.

## 1. Identity and scope
- Identity is `pool:Name` (forms: `pool:Name|Form`). Use the exact in-game full name; no duplicate names in a pool. **[test]** (`knowledge-roster`, pool tests)
- Decide which version the roster means (film vs comics, school-age vs adult, which Barry/Wally). Record it as the research `continuity`.
- Research scope (owner ruling 2026-11-20): the roster's own source, everything that continues it (sequels, prequels, later seasons, same-continuity games), and any comic depiction, counted equally. NBA players are exempt. Details: `V2_RESEARCH_AUTOMATION.md`.

## 2. Roster row and attributes
- Pool seed row: name, blurb, **12 attributes (whole numbers 0 to 99)**, taxonomy, archetype. **[test]**
- Each rating needs a reason and source in the pool's `docs/*-attribute-review.md`. Ratings reward demonstrated ability, not athletic skill or impressive general stats (combat audit principle).
- Run `node tools/sync-knowledge-roster.cjs` so the server allowlist matches. **[test]**

## 3. Research record (Option C)
- A batch in `research/option-c/batches/` with an entry for the character. **[test]**
- Required: continuity, summary, offense (domains, techniques), defense (mechanisms), weaknesses, at least one real source with a `supports` claim; feats name their depiction. Missing evidence is `unknown`, never a researched "no".
- Status `reviewed` needs `reviewedBy` and `reviewNotes`. Validate with `node tools/v2-research-pipeline.cjs --validate`.

## 4. Abilities and Campaign tags
- 16 decisions (4 traits: women, red, kids, mortal; 12 power families), each yes/no/needs-review with a concrete reason (`WHOLE_ROSTER_AUDIT_PROTOCOL.md`). **[test]** (`phase1-research-audit`)
- Ability tags in `data/character-abilities.js` with evidence; follow the Campaign power rulings (giants about 8 ft+, stealth needs a feat, glide counts for Skyborne, and so on).
- Numeric challenges (Speed, Game IQ, Strength, averages) come from the ratings; no separate tag.

## 5. Combat and power research
- **Attack profile (required).** Every non-NBA character, and every variant form, needs one. Accounted for means one of: an individual sourced entry in `data/brawl-attack-profiles.js` (move, domain, tier, pierce, guards, source, limit); a research move in `data/option-c/research-moves-data.js` (regenerate with `node tools/build-research-moves.cjs`, reviewed tier in `research/option-c/power-tiers.json`); a combat extra (proficiency, durability, guards); or a recorded review saying the record was read and documents no attack. A power with no profile does nothing in a fight. **[test]** NBA players use the combat-transfer record instead.
- Power tier only with a feat or technique cited in the record (`docs/option-c/POWER_TIERS.md`); combat profile, signature, guards, weaknesses and counters where documented (`COMBAT_PROFILES.md`, `FIGHT_RULES.md`).
- Do not equate power tags with combat proficiency. Add regression duels for anything extreme.

## 6. Tags and synergies
- Lore entry (short, biography, powers, feats, limitations, sources) where the pool uses lore files.
- Chemistry groups: film/team groups, archetype groups, broad tags (Sorcerers, Colors). NBA is excluded from archetype and tag groups. Per-pool caps apply except the Sorcerers tag.
- Sidekick or lead status for bench chemistry; specialist and commander specialties where documented.

## 7. Variants (all-or-nothing)
1. **Decide first**, and write it in the PR: does the character have named forms (power-up, transformation, alternate identity)? Eras alone (for example prime vs. legacy NBA players) do not count as variants (owner ruling 2026-12-08); only named forms do. A form only matters where it changes ratings or fight profile (ruling 2026-11-10: form-dependent powers already count for the base).
2. If there are none, say "no qualifying variants" with the reason. Nothing more is required.
3. If there are, **every form ships in the same PR** with:
   - a catalog entry: name, origin, continuity, bounded attribute `changes` **[test]**;
   - its own research record, `pool:Name|Form`, with `formDifferences` **[test]**;
   - reviewed eligibility decisions in `data/variant-form-research.js` for the abilities and traits it gains or loses **[test]**;
   - an attack profile for the form (its own, never inherited from the base) **[test]**;
   - 16 Phase 1 decisions for the form **[test]**.
4. Regenerate `docs/variant-eligibility-coverage.md` (`node tools/variant-eligibility-coverage.cjs --write`).

## 8. Before opening the PR
- `node tools/character-completeness.cjs` lists nothing under NEW.
- `node --test tests/*.test.cjs`, `node tests/browser-smoke.cjs`, and regenerate the roster explorer data.
- Roster additions made later by ChatGPT or Gemini batches follow the same list. The PR states what was and was not tested.

## Existing gaps
`docs/character-completeness-baseline.json` lists characters that already had unfinished variants or records when this check landed. They are grandfathered; the test fails if a character is complete but still listed, so the list only shrinks. Work through it pool by pool.
