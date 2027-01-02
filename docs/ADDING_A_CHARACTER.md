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
> **Owner rule (GMAN, 2026-12-12): Campaign eligibility is a required part of every character add.** No new
> character, and no new form, is accepted without a full Campaign eligibility audit: a sourced **yes** or a reasoned
> **no** for every one of the 16 challenge tags below, stealth included. Nothing may be left unreviewed, and the game
> must never show the new pick as "UNVERIFIED — evidence needed" on any tag challenge. Ghost Rider (Johnny Blaze) was
> the first add under this rule.
>
> - **In the data:** a disposition record in `data/campaign-dispositions/*.cjs` (rules below). Each **yes** also needs a
>   matching sourced record in `data/character-abilities.js` (base) or `data/variant-form-research.js` (form), so
>   the reject screen shows a ruling instead of "unverified".
> - **In the PR description:** a Campaign eligibility table for the base and for every form, one row per tag: tag,
>   yes/no, the one-line reason, and the source with its locator (issue, scene, section). Call out every judgement
>   call the owner may want to overturn.
> - **Enforced:** `tests/campaign-tag-completeness.test.cjs` fails if a new identity lacks a complete 16-tag record, and
>   `tests/campaign-tag-disposition-behavior.test.cjs` ("no required identity is ever shown as unverified") runs the
>   production Campaign evaluator for every new and retroactive identity, all 16 tags, base pick and Variant Surge
>   form, player and CPU, and fails on any verdict the game would label unverified.
> - When further audited challenges are added (for example sword, undead or royalty), their per-character records
>   become part of this step in the same way.

- 16 decisions (4 traits: women, red, kids, mortal; 12 power families), each yes/no/needs-review with a concrete reason (`WHOLE_ROSTER_AUDIT_PROTOCOL.md`). **[test]** (`phase1-research-audit`)
- **Campaign tag disposition (required, enforced).** Every new base character and every new variant form needs a record in `data/campaign-dispositions/*.cjs` with a documented decision for **all 16 tags**: women, red, kids, mortal, flight, magic, psychic, aquatic, fire, ice, electric, tech, stealth, teleport, healing, giants. **[test]** (`campaign-tag-completeness`, runs in CI on every PR)
- **Audited challenge records (required once a challenge is live).** The eleven audited challenges (sword, dragon, archer, gunslinger, martial-arts, shapeshifter, royalty, undead, earth, animal, shorties) read only `data/campaign-audits/<tag>.js`. A new base or form with no record takes every live audited challenge out of the rotation, so add a sourced yes or reasoned no to each file. Check with `node tools/campaign-audited-challenges.cjs`. Standards: `docs/campaign-audited-challenges.md`.
  - Each record names the exact roster identity (`pool:Name` or `pool:Base|Form`), the continuity, and sources with a precise locator (page section, issue, scene or timestamp). Each tag is `d('yes'|'no', why, sources)` with a specific rationale of at least 60 characters, unique within the record. No placeholder text, and a "no" may not rest on absence of evidence.
  - A form record also states `formDelta.changes` and `formDelta.carriesOver`. Do not copy the base matrix: check what the form changes (design, powers, size, age) and what carries over.
  - A genuinely unresolved case uses `open(why, disputed, needed, sources)`: it names the disputed fact and the evidence that would settle it. It stays visibly open in the game ("Open research question") and in `docs/campaign-tag-retro-open.json`, and it counts as NOT eligible. Missing evidence is never recorded as a researched "no". A new character cannot ship with an open tag unless an owner ruling resolves it.
  - The gate fails on 16 placeholder entries, on a form with only one reviewed tag, and on any record missing the fields above. Older identities not in the retro scope stay in the frozen backlog (`docs/campaign-tag-backlog-baseline.json`, which may only shrink); future PRs are not required to clear it.
  - After editing records, regenerate (never hand-edit): `node tools/ability-audit.cjs --write-index`, `node tools/phase1-research-audit.cjs --write`, `node tools/full-campaign-tag-audit.cjs --write`, `node tools/variant-eligibility-coverage.cjs --write`, `node tools/campaign-tag-completeness.cjs --write-open`, `node tools/campaign-disposition-runtime.cjs --write`. The disposition decides what the game does: a ledger yes needs a runtime grant (ability record, trait list or form research) and a no or open tag must have none. `phase1-research-audit` throws on a contradiction, and `campaign-tag-disposition-behavior` checks the production evaluator for both the base and the surged form.
- **Main color (required, owner request 2026-12-12).** Every base and every form needs a record in `data/character-colors.js`: `[color, basis]` or `[color, basis, https source]`. The color is one of red, orange, yellow, green, blue, purple, pink, brown, black, white, gray; the basis names the depiction and what carries the color (costume, skin, fur, armor, team jersey). Pokémon use their Pokédex color; NBA players and coaches use the primary color of their signature team; a form whose look keeps the base color says so. Check with `node tools/character-colors.cjs` (`--red` lists where main color and the Seeing Red trait disagree; they are separate rulings, except NBA picks, whose Seeing Red ruling follows their jersey main color (owner ruling 2026-12-23)). **[test]** (`character-colors`)
- **Height (required, owner request 2026-12-31).** Every new character needs its height in metres in `battle-viewer/open/sizes.js` (a form that changes size goes in `FORMS` there), and an `h=` in its `battle-viewer/looks.js` line that agrees with it. Use the published height, or a close estimate and say so in the PR.
- **Where they are from (required, owner request 2026-12-17).** Every base needs a record in `data/character-sources.js`: `[from, description]` or `[from, description, https source]`. `from` is the specific work with its year, as the character info card shows it (Achilles: "Troy (2004)", not "Action Movies"): the roster's own film, show or game depiction; Marvel's MCU debut, or the comic debut for comics-only and X-Men entries; DC's comic debut; the Tolkien or Harry Potter book of first appearance; for NBA players the career span and signature team. `description` is one or two sentences on who they are and where they come from (at least 30 characters, under 320). Forms show their base's record. Check with `node tools/character-sources.cjs`. **[test]** (`character-sources`)
- Ability tags in `data/character-abilities.js` with evidence; follow the Campaign power rulings (giants about 8 ft+, stealth needs a feat, Skyborne needs real flight: pilots, gliders and riders are tagged but do not qualify, unless the owner kept them, see `CAMPAIGN_FLYERS` in `data/campaign.js`; a form that gains real flight goes in `CAMPAIGN_FLYER_FORMS` there; and so on).
- Numeric challenges (Speed, Game IQ, Strength, averages) come from the ratings; no separate tag.

## 5. Combat and power research
- **Attack profile (required).** Every non-NBA character, and every variant form, needs one. Accounted for means one of: an individual sourced entry in `data/brawl-attack-profiles.js` (move, domain, tier, pierce, guards, source, limit); a research move in `data/option-c/research-moves-data.js` (regenerate with `node tools/build-research-moves.cjs`, reviewed tier in `research/option-c/power-tiers.json`); a combat extra (proficiency, durability, guards); or a recorded review saying the record was read and documents no attack. A power with no profile does nothing in a fight. **[test]** NBA players use the combat-transfer record instead.
- Power tier only with a feat or technique cited in the record (`docs/option-c/POWER_TIERS.md`); combat profile, signature, guards, weaknesses and counters where documented (`COMBAT_PROFILES.md`, `FIGHT_RULES.md`).
- A character (or form) with no powers who acts as a hero, like Batman, goes in `UNPOWERED_HEROES` (or `UNPOWERED_HERO_FORMS`) in `data/power-tier-filter.js`. Everyone else the engine finds no power for shows under "No powers" (owner ruling 2027-01-01).
- Do not equate power tags with combat proficiency. Add regression duels for anything extreme.

## 6. Tags and synergies
- Lore entry (short, biography, powers, feats, limitations, sources) where the pool uses lore files.
- Chemistry groups: film/team groups, archetype groups, broad tags (Sorcerers, Colors). NBA is excluded from archetype and tag groups. Per-pool caps apply except the Sorcerers tag.
- Story role: if the character is a villain, anti-hero, Support Staff (trainer, master, teacher, guide) or Observer (non-combatant), list them in `data/story-roles.js`. Anyone not listed counts as a hero; the NBA has no story role.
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

### Height

Owner rule 2026-12-31: every new character has a height, so they are animated at the right size and judged fairly in size-based
Campaign challenges. Add their metres to `battle-viewer/open/sizes.js` (and to `FORMS` there for a form that changes size), a
matching `h=` (metres / 1.78) in `battle-viewer/looks.js`, and check the `giants` ruling against it: about eight feet or more is a yes.

### Figure and finisher

Owner rule 2027-01-02: every new character, and every form, ships with an original figure design and a finisher made for it, in the
same PR. Neither may be left on the derived figure or a shared animation.

Owner rule 2027-01-02: never change how a character already in the game looks unless the owner has explicitly asked for that change. An
add PR touches only the looks of the characters and forms it adds.
- **Figure:** its own line in `battle-viewer/looks.js`. Design it from the character's role, powers and personality.
- **Finisher:** its own animation in `battle-viewer/finisher-acts.js`, used by nobody else, with its line in `battle-viewer/finishers.js` and a
  `say=` written for the game (`silent` instead only when the owner asks for no line). Build it on what the character can do.
- Look at both before the PR: the figure in 2D and 3D, and stills of the finisher from start to end. Attach or describe them in the PR.
- `node tools/figure-finisher-completeness.cjs` must exit 0 **[test]**. Older characters still waiting are in
  `docs/figure-finisher-baseline.json`. Never add a name there; run the tool with `--write` after finishing one.

## 8. Before opening the PR
- `node tools/character-completeness.cjs` lists nothing under NEW.
- `node tools/campaign-tag-completeness.cjs` reports `incomplete 0` and no OPEN (new) tags, and the PR description carries the 16-tag Campaign eligibility table for the base and every form (section 4).
- `node tools/character-colors.cjs` exits 0 (every base and form has a main color).
- Real height: every new base, and every form that changes size, is in `battle-viewer/open/sizes.js` in metres (owner ruling 2026-12-31). Use the figure its source gives, or a close estimate and say in the PR that it is one. Building-sized giants also need `h=1.45` in `battle-viewer/looks.js`, so that they tower over the others in the 2D viewer.
- `node tools/figure-finisher-completeness.cjs` exits 0 (an original figure and an own finisher for every new base and form).
- `node tools/character-sources.cjs` exits 0 (every draftable character names where they are from).
- `node --test tests/*.test.cjs`, `node tests/browser-smoke.cjs`, and regenerate the roster explorer data.
- Roster additions made later by ChatGPT or Gemini batches follow the same list. The PR states what was and was not tested.

## The standard: what the most complete records have (survey 2026-12-08)
Measured across the 1,170 non-NBA identities. The best-covered characters (Witch-king of Angmar, Lord Voldemort, Gandalf, Dumbledore, McGonagall) have 15-16 of the 26 layers checked, the median has 8, and no one has all 26, because many layers apply only to some characters. So the standard is two parts.

**Universal, every character gets these** (share of the roster that has them today):
| Layer | Today |
| --- | --- |
| Research record, all-depictions scope (source, sequels, comics) | 99% |
| Sourced feats naming their depiction | 96% |
| Two or more independent sources | 65% (raise it) |
| Campaign tag claims with a cited source | 75% |
| 16 Phase 1 decisions | 100% |
| Attack profile accounted for (profile, move, combat extra, or recorded review) | 100% |
| Character Guide / lore, in every non-NBA pool (owner ruling 2026-12-08) | 100% in MCU, Toons, DC, Middle-earth, Harry Potter; Games, Star Wars, Pokémon, Action Movies and Muppets have almost none, so those existing characters are grandfathered |
| Attributes with a reason and source | template pools only; hand-authored pools reviewed through documented results |

**Situational, decide each one explicitly: add it, or write "does not apply, because...". Blank is not an answer.**
| Layer | When it applies | Today |
| --- | --- | --- |
| Ability tags | any documented power | 57% |
| Research move and reviewed power tier | a documented attack | 42% / 23% |
| Fighting proficiency | documented weapon or martial skill | 25% |
| Durability, anticipation | documented body or evasion beyond the ordinary | 7% / under 1% |
| Individual V1 attack profile, power shield | iconic casters and exceptional powers | 4% / 1% |
| Named counters, documented duels, prophecies | the record names one | 1% / 4% / under 1% |
| Leadership domain | Leadership 84 or higher | 8% |
| Sidekick or specialist role | known sidekick or supporter | 10% |
| Archetype and tag chemistry groups | sourced membership | 20% |
| Variants (all-or-nothing, section 7) | named forms | 12% have forms; 3% have every form reviewed |
| Portrait | optional | under 1% |

`tools/character-completeness.cjs` enforces the universal rows that are mechanical: record in all-depictions scope with at least one feat, a guide in every non-NBA pool, attack profile, and the variant rules. The situational rows are enforced by the PR description answering each one.

## Existing gaps
`docs/character-completeness-baseline.json` lists characters that already had unfinished variants, records, guides or feats when this check landed (extended once on 2026-12-08 when the record and guide rules were added). They are grandfathered; the test fails if a character is complete but still listed, so the list only shrinks. Work through it pool by pool.
