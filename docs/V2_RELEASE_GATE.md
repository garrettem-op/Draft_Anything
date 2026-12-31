# Version 2 release gate (2026-11-29, updated 2026-11-30)

The carry-forward contract ([V2_V1_COMBAT_PARITY_2026-11-26.md](V2_V1_COMBAT_PARITY_2026-11-26.md), item 7) asks for every Version 1 change to be mapped to its Version 2 implementation, its tests and a result before release. This is that map, for `develop/v2-option-c` against Version 1 `main` at `b38c02a`.

## How Version 2 contains Version 1
Version 2 is Version 1's code with documented additions, not a rewrite. `tests/v2-release-gate.test.cjs` checks this mechanically on every run:

1. **Every Version 1 game file is byte-identical to `main`, except nine with a documented reason** (`tests/fixtures/v1-main-files.json` holds the SHA-256 of all 39 files in `data/` and `index.html`). A file that drifts without a reason fails the test.
2. **All 68 Version 1 test files are present**, so they run in the Version 2 suite. Three differ: `bench-chemistry.test.cjs` (the owner-approved bench rework), `browser-smoke.cjs` (shadow-evaluator parity and form on the day) and `phase1-research-audit.test.cjs` (a count).
3. **With the research switch off, Version 2 plays Version 1's results.** 17 fixed seeded results across seven sports are compared byte for byte (`tests/option-c-shadow.test.cjs`, `tests/fixtures/option-c-v1-golden.json`). Each time a Version 2 data change moved a digest, the revision log records the proof that undoing that one change reproduces the previous digests.
4. **Changed scripts carry a cache token** (`?v=20261130-v2`), so a browser that cached Version 1 loads the Version 2 files.

| File that differs from Version 1 | Why |
| --- | --- |
| `data/brawl-combat.js` | Fight rules 1 to 10, all behind the research switch |
| `data/brawl-combat-transfer.js` | Toughness share; reads reviewed leadership domains |
| `data/brawl-attack-profiles.js` | Yoda and Palpatine at tier 4 |
| `data/new-pool-traits.js` | Young Guns: owner-approved Link and explicit Power Girl exclusion |
| `data/variant-form-research.js` | Ancient Hero’s Aspect Link eligibility with exact form identity and source notes |
| `data/after-action.js` | Report states proficiency and documented weaknesses |
| `data/bench-chemistry.js` | Owner-approved bench rework (2026-11-15) |
| `data/pool-lore-dc.js` | Kilowog’s character lore and draft-card description |
| `data/pools-action-movies.js` | Connor MacLeod joins Action Movies with his sourced Highlander portrayal |
| `data/pool-lore-middle-earth.js` | Lore for the War of the Rohirrim characters (2026-12-31) |
| `data/pools-dc.js`, `data/pools-middle-earth.js`, `data/pools-harry-potter.js` | Attribute reviews |
| `index.html` | Loads Option C and archetype groups; research switch; Head-to-Head host setting; three hand-authored attribute rows |

New in Version 2 only: `data/archetype-groups.js` and `data/option-c/*`.

## Ledger: Version 1 change to Version 2 status
"Identical" means every file the change touched is byte-identical to `main` today, or differs only by the documented additions above, and the change's own Version 1 tests pass in the Version 2 suite.

| Version 1 PR | Requirement | Version 2 | Tests (all pass) |
| --- | --- | --- | --- |
| #650, #651 | Identical challenge eligibility for player and CPU | Identical | `campaign-strategy.test.cjs` |
| #652 | Unlimited character surges, weighted rarity | Identical | `campaign-strategy`, `campaign-variant-expansion`, `browser-smoke` |
| #653 | Marginal commander, coach and bench contributions | Identical, plus the Version 2 report lines | `after-action.test.cjs` |
| #654 | ToonForce offense separate from defense; Underdogs limits | Identical; rule 7 adds a delivery floor for cartoon physics | `brawl-offense-calibration`, `brawl-power-calibration` |
| #655, #656, #657 | Alliance diversity counts every slot; surges before validation; mystery surge | Identical | `campaign-strategy`, `campaign-variant-expansion`, `integration`, `shared-character-powers` |
| #658 | Cache tokens on campaign scripts | Identical, and extended to every changed script | `integration.test.cjs`, `v2-release-gate.test.cjs` |
| #659, #660 | Identity-ordered dice, lanes, scoped tactics | Identical | `brawl-combat.test.cjs` |
| #661 | Shared snake draft, history recovery, single-use toggle | Identical | `campaign-strategy`, `campaign-variant-expansion` |
| #662 | Commander compatibility weights and cap | Identical | `commander-compatibility.test.cjs` |
| #663 | Odin's forms distinct | Identical | `brawl-odin-forms.test.cjs` |
| #666, #676, #681, #682 | Cosmic power is not transformation status; intrinsic rank and near-peers | Identical | `brawl-cosmic-peer-interactions`, `brawl-intrinsic-power`, `brawl-combat` |
| #648 | Reinforcement rating; Pikachu and Ash | Identical apart from the bench rework | `bench-chemistry.test.cjs` |
| #674 | Mewtwo kits and Armored Mewtwo | Identical | `variant-abilities`, `brawl-power-calibration` |
| #678, #679 | Campaign judged in the rolled form | Identical | `campaign-active-form`, `campaign-active-form-production` |
| #685 | Skill domain, ordinary-body limit, ToonForce gate | Identical; extended by rule 6 (durability from the record, Size as toughness) | `combat-audit-engine`, `fight-rules-body` |
| #686 | Action Movies attributes for 59 characters | Identical | `combat-audit-action-movies.test.cjs` |
| #687 | Report lists every target and reconciles damage | Identical | `combat-audit-report.test.cjs` |
| #690 | Sporting leadership counts in part for the Commander | Identical; extended to political, civic and armed-organisation leadership | `combat-audit-command`, `fight-rules-body` |
| #691 | A reviewed power is never an ordinary fist fighter | Identical; 605 research moves sit above the generic floor | `brawl-derived-attack`, `research-moves` |
| #692 | Sourced caster profiles and power shields | Identical | `brawl-casters-shields.test.cjs` |
| #707 | Skyborne for Jean Grey, Sam Eagle, Hoots the Owl | Carried 2026-11-29 | `ability-source-audit`, `character-ability-index` |
| #709 | Cinematic Battle Story and combat statistics | Carried 2026-11-29; report only (17/17 with the field removed) | `battle-story-report`, `after-action` |

## The contract's acceptance tests
| # | Acceptance test | Status | Where |
| --- | --- | --- | --- |
| 1 | Ability coverage; unknown technique never modelled as a fist fighter | Met | `docs/option-c/COMBAT_PROFILES.md`; `research-moves`, `power-tiers`, `fight-rules-body` |
| 2 | First-round knockouts and action economy for cosmic rosters | Met by the Version 1 tests, unchanged | `brawl-cosmic-peer-interactions`, `brawl-intrinsic-power` |
| 3 | Formation: row order does not matter, slots do | Met | `brawl-combat.test.cjs` |
| 4 | Damage accounting: credited damage, health removed, overkill | Met | `combat-audit-report`, `after-action` |
| 5 | Support and leadership: marginal attribution, unknown is neutral | Met; unlisted leadership keeps the full rating | `after-action`, `commander-compatibility`, `fight-rules-body` |
| 6 | Campaign and variant parity | Met (files identical) | `campaign-*` tests |
| 7 | Release gate: this document | Met | `v2-release-gate.test.cjs` |

## The combat audit's regression fixtures in Version 2
The audit asked Version 2 to carry its before-and-after tables. The exact percentages were Version 1's; Version 2 keeps their direction and tests them (`v2-release-gate.test.cjs`, 200 seeded fights each).

| Fixture | Version 1 before the audit | Version 1 after | Version 2 |
| --- | ---: | ---: | ---: |
| The reported battle (The Children of Chungus win) | 16.4% | 65.8% | 78% |
| Swap Curry and Maximus | 24.0% | 34.7% | 25% |
| Swap Leonidas and Bagley | 22.5% | 45.1% | 57% |
| Swap Marge and Rambo | 17.5% | 31.6% | 38% |
| John Wick vs Stephen Curry | 76% | 95% | 99% |
| Hawkeye vs Ray Allen | 31% | 66% | 86% |
| Maximus vs LeBron James | 13% | 55% | 85% |
| Leonidas vs Giannis Antetokounmpo | 14% | 55% | 83% |
| Bryan Mills vs Kobe Bryant | 52% | 73% | 81% |
| Conan vs Shaquille O'Neal | 86% | 88% | 98% |
| Scarlet Witch vs John Wick | 99% | 99% | 99% |
| Jean Grey vs Achilles | 0% | 1% (63% after her profile) | 69% |
| Elsa vs John Wick | 1% | 1% | 41% |
| Tom vs Marge Simpson (Tank) | 99% | 100% | 100% |
| Marge Simpson vs John Rambo (Tank) | 0% | 0% | 0% |

The audit's remaining anomaly, "elite athletes are still close to elite warriors one-on-one", is closed in Version 2 by reviewed proficiency (rule 4) and delivery (rule 7).

## Deliberate differences from Version 1 that change approved gameplay
Each was an owner decision or falls under the owner's direction that Version 2 should cover the ground Version 1 left (2026-11-27).

- Research moves and fight rules 1 to 10 are on by default; `?researchPowers=0` plays Version 1 fights. Rules 9 and 10 (prophecy, protection, documented duels) and the support kinds of rule 8 were added on 2026-11-30.
- Attribute corrections in the hand-authored pools: Captain America, Black Widow and Cloud Strife (`docs/hand-authored-attribute-review.md`).
- Bench rework (2026-11-15) and archetype and tag chemistry groups (2026-11-18 to 11-20).
- Attribute reviews of the four template-built pools.
- Form on the day (owner chose upsets over decisive fights, 2026-11-28).
- NBA players as Tanks: Size counts in part toward taking blows (the owner deferred this to Version 2's separation of durability from size).

## Checks run for this gate
| Check | Result |
| --- | --- |
| `node --test tests/*.test.cjs` | 614 of 614 pass |
| `node tests/browser-smoke.cjs` | pass (mobile campaign draft, shadow-evaluator parity over 30 games) |
| `tests/battle-royale-tank-regression.mjs`, `tests/dealt-hand-regression.mjs`, `tests/volleyball-score-audit.test.js` | pass |
| `tests/action-movies-browser.cjs`, `tests/gauntlet-browser.cjs`, `tests/gauntlet-feed-browser.cjs` | pass |
| `node tools/v2-research-pipeline.cjs --validate` | 172 batches valid |
| `node tools/build-research-moves.cjs --check` | generated data in step with the research |
| `node tools/option-c-calibrate.cjs` | held-out log loss 0.425; 92% of held-out matchups inside the reported range |
| `node tools/head-to-head-audit.cjs` | 557 documented results; the 96 the engine still contradicts are each classified with a reason (`docs/option-c/HEAD_TO_HEAD_REVIEW.md`) |

## Not covered by this gate
- The shadow evaluator stays a developer tool (default off). It does not decide results in Version 2.
- Gauntlet shared results (Supabase) are a separate feature with its own open decision.
- Production deployment itself: merging `develop/v2-option-c` to `main` and the GitHub Pages publish.
