# Version 2 combat profiles (2026-11-29)

What a character brings to a Battle Royale fight in Version 2, where each part comes from, and how much of the roster has it. Everything here follows the research switch: with `?researchPowers=0` the fight engine is Version 1's, which `tests/option-c-shadow.test.cjs` proves byte for byte.

A profile is assembled at fight time from the character's own research record (`research/option-c/batches`, 1,544 of 1,547 roster identities) and the project lead's reviews. Nothing is assigned by hand without citing the record, and the generator (`tools/build-research-moves.cjs`) refuses an entry that does not.

| Part | Source | Reviewed in | Coverage |
| --- | --- | --- | --- |
| Signature move and power tier | Version 1 individual profile (142 identities), or the record's own technique with a reviewed tier | `research/option-c/power-tiers.json` (`tiers`, `noMove`) | 605 research moves, 345 with a reviewed tier, 152 records read and given no move; the rest are at the standard by review |
| Guards, weaknesses, power barrier | The record's defense and weakness wording | derivation rules in `data/option-c/research-profile.js` | 927 identities carry at least one combat extra; 237 barriers |
| Fighting proficiency | The record's techniques | `power-tiers.json` (`proficiency`, `noProficiency`) | 539 fighters: 141 masters, 198 experts, 200 trained; 340 set and 52 removed by review; all ten researched pools read |
| Worn armour | The record's defense wording | derivation rules | 146 identities |
| Durability (the body) | The record's defense wording | `research/option-c/bodies.json` | 105 extreme, 181 superhuman, 77 hardy; 86 set and 10 removed by review |
| Anticipation | The record's defense or technique wording | `bodies.json` (`evasion`) | 14 identities |
| Named counters | The target's own weaknesses and the holder's own record | `research/option-c/counters.json` | 8 counters (5 finish, 3 break), 24 holders |
| Leadership domain | Review of every character with Leadership 84 or more | `research/option-c/leadership.json` | 88 characters whose Leadership was earned outside battle |
| Support (rule 8) | The reviewed ability index (`data/character-abilities.js`), the record's barriers and support lines | owner-approved ability audit | six kinds: healing, shielding, extraction, control, telepathic link, analysis |
| Prophecy and protection (rule 9) | The holder's and the enemy's own records | `research/option-c/prophecies.json` | Glorfindel's prophecy, Lily Potter's protection |
| Documented duels (rule 10) | Notable results in both characters' records | `research/option-c/duels.json`, [HEAD_TO_HEAD_REVIEW.md](HEAD_TO_HEAD_REVIEW.md) | 29 pairs |
| Stored attributes | Hand-authored pools; template pools corrected one by one; hand-authored rows corrected where a documented result showed them wrong | `docs/*-attribute-review.md` | Action Movies 59, DC 79, Middle-earth 25, Harry Potter 27, hand-authored 3 |

The fight rules that read these parts are in [FIGHT_RULES.md](FIGHT_RULES.md); the tier rubric and ledger are in [POWER_TIERS.md](POWER_TIERS.md).

## What "every character" means here
- **Researched and read.** Every researched identity in the ten non-NBA pools has been read for a move, a tier, proficiency, durability and anticipation. A character with nothing documented is recorded as such (483 identities with a record and no combat extra), which the engine treats differently from "not researched".
- **NBA players** are exempt from character research by owner ruling. Their fight profile is the combat-transfer record (`data/brawl-combat-transfer.js`): what their ratings were earned doing, with individual sourced exceptions.
- **Cartoons and Muppets** with a ToonForce or MuppetForce profile keep those resilience models; durability grades do not apply to them.
- **Three roster identities have no usable record** and keep the Version 1 reading.

## Carry-forward from the Version 1 combat audit (2026-11-27)
| Audit requirement | Version 2 |
| --- | --- |
| Skill domain: sport skill is not combat skill | Carried (`brawl-combat-transfer.js`), and extended to Size as toughness (rule 6) |
| Combat proficiency separate from physical attributes | Reviewed proficiency, rule 4 |
| Durability separate from strength; ordinary bodies never get beyond-human tiers | Rule 6 |
| ToonForce gated by how well-evidenced the cartoon physics is | Carried (`toonForceCombatGate`) |
| Leadership and support are researched, never archetype templates | Leadership domains, template commanders corrected, rule 8 |
| Reports list every target; commander and reinforcement impact shown | Carried from Version 1, plus durability, anticipation, healing and form in the fighter summary |
| Powers without a profile never fight as an ordinary fist fighter | Research moves for 605 identities, generic attack as the floor |

## Still open
- Every documented one-on-one result in the records has been checked against the engine (557 results, `tools/head-to-head-audit.cjs`). The 96 the engine still contradicts are team wins, ambushes, tricks, one-off devices, name mismatches, mixed records or the owner's cosmic rulings, each with its reason in `research/option-c/head-to-head-review.json`.
- The hand-authored pools have been checked through those documented results, not row by row: three rows were wrong (Captain America, Black Widow, Cloud Strife) and are corrected in [../hand-authored-attribute-review.md](../hand-authored-attribute-review.md).
