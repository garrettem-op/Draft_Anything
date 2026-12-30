# Army scoring contract

## The contract (owner-approved, unchanged)

Owner-approved: separate proficiency, weapon power and protection. Eight universal ratings remain. Melee/ranged offense measure execution and accuracy conditional on eligible attacks; melee/ranged defense measure avoidance and blocking technique, not material resistance. Anti-air measures ability to engage aerial targets; anti-armor measures specialized engagement capability, not a second penetration multiplier. Mobility controls movement and morale resilience controls effectiveness under pressure. Weapon profiles independently specify delivery, damage potential, penetration and target compatibility; protection profiles specify coverage and resistance. Resolve eligibility, execution, protection and residual damage separately. Do not multiply the same evidence twice, including formation bonuses. No proficiency rating can confer penetration or invulnerability. Ratings are provisional until cross-force calibration and independent evidence review. Bands: 0–19 negligible, 20–39 limited, 40–59 competent, 60–79 advanced, 80–89 elite, 90–97 exceptional, 98–100 near maximum. Require claim-linked evidence and rationale for each rating, uncertainty, exact continuity, and reproducible benchmark cases. Required tests: high proficiency with incompatible weapon cannot damage target; high defensive proficiency with incompatible shield cannot confer immunity; lower proficiency with superior weapon can penetrate; conditional formation not counted twice.

## Where the code stands (checked 2026-12-11)

The earlier wording of this file said "numeric weapon/protection conversion remains unresolved; do not ship until implemented and tested" and "existing beta release gates in #733 remain mandatory". Both sentences were out of date: armies have been live in Battle Royale on `main` since the owner's 2026-12-11 decisions. This section replaces them with what the code and tests actually do.

**Implemented and tested**

- The weapon/protection conversion exists. `army-beta/battle.js` resolves eligibility, execution, protection and residual damage as separate steps: a weapon whose penetration is below the target's resistance kills no troops in a volley, whatever the proficiency ratings are.
- The contract's four required tests now exist by name in `tests/v3-army-scoring-contract.test.cjs`, plus a fifth that checks every ordered pair of the 23 forces: high proficiency with an incompatible weapon cannot damage the target; high defensive proficiency with an incompatible shield cannot confer immunity; lower proficiency with a superior weapon can penetrate; a conditional formation is not counted twice; no rating confers penetration.
- Seeded, deterministic fights; conservation of troops on transfer; Reinforcement succession; Commander guard; CPU parity; terrain: covered by `army-beta/core.test.mjs`, `tests/army-release.test.cjs`, `tests/v3-army-command.test.cjs` and the matrix in `docs/V3_ARMY_MATCHUP_AUDIT.md`.

**Troops against heroes, and what makes one army better than another (owner direction, 2026-12-30)**

- Soldiers who get past a hero's own company wear that hero down and can finish them (`breakthrough` in `army-beta/battle.js`, numbers in `TROOPS`). A full company holds the line; as it shrinks, or when flankers go round it, more get through. God tier heroes are immune, Super heroes take half, and one exchange can never take more than a fifth of a hero's health. A weapon weaker than the hero's body does less, not nothing: this is wear, and the penetration rule for killing troops is unchanged.
- The soldiers' damage is added after the hero's own blow is settled, so a hero's item, bond or rage never multiplies it. The fight log carries it as `troops`, and the battle report totals it.
- **Headcounts are set by balance, not by story.** Each army has the number that makes it win about half its fights with equal heroes, over every opponent and battlefield. `tools/army-balance.cjs` measures this and suggests the next number. The Crazy 88 and the 300 keep the number in their name; `WORTH` says what one of their soldiers counts for instead.
- With size out of the way, an army is as good as its Commander's fit, its Commander being one of its own leaders (`LEADERS` in `army-beta/command.js`), one of its own people (half as much), or a rival, comrades on the team (`COMRADES` in `army-beta/command.js`), the team's bond (fight chemistry), the Commander's item, and the ground. These multiply what the troops do and divide what they lose.
- **After changing a rating, a doctrine, a support piece, a battlefield or `TROOPS`, run `tools/army-balance.cjs` and reset the headcounts.**

**Known gaps against the contract**

- The Spartans' `shield_formation` ability changes nothing on its own: resistance 1 against penetration 1 is still compatible. Only the Phalanx doctrine ward has an effect. It is therefore not double-counted, but the ability is a label, not a mechanic.
- Proficiency ratings barely move who wins (0 to 4 points in the audit); mobility, morale, anti-air and anti-armor are close to zero. Headcount, penetration, terrain and doctrine decided army matchups when this was measured (2026-12-11, before headcounts were balanced). The ratings are still "provisional until cross-force calibration".
- Every rating has a rationale and a source id in `army-beta/catalog.js`, but most forces rest on a single source and a generic rationale, every profile is still marked `provisional-independent-review-required`, and no rating states its uncertainty.

**#733 release gates: which still apply**

| Gate in #733 | State |
|---|---|
| Standalone opt-in beta, standard game unchanged | Superseded by the owner: armies are part of Battle Royale unless a player switches them off at setup (owner, 2026-12-30) |
| Five initial forces | Superseded: 23 forces |
| Immediate transfer of surviving units to the next living hero | Kept; the Reinforcement now takes the first fallen hero's place (owner, 2026-12-11) |
| Commander style and chemistry hidden until after the battle | Superseded by the V3 request: the picker now says how each army stands with the Commander before the pick |
| No innate hero stat boost from the army | Kept; troops can now hurt enemy heroes (owner, 2026-12-30) |
| Seeded simulations, conservation, one-shot, last-stand, CPU parity, termination, no NaN or negative health | Kept and tested |
| Terrain matchup matrix | Now `tools/army-matchup-audit.cjs` and `docs/V3_ARMY_MATCHUP_AUDIT.md` |
| Feature-off equivalence | The Armies switch (`armySwitch` in `index.html`, `campaignSetArmies`, the Head-to-Head room rule `armies: false`) is on by default. Off: neither side gets an army id, fights resolve as they did before armies, and the Commander and Reinforcement stay on the bench. Tested in `tests/armies-toggle.test.cjs` |
| Mobile Safari/PWA Playwright | Runs in CI only (`tests/army-beta-browser.cjs` needs WebKit) |
| Independent review, no paid spend, no V1 or security changes | Kept |
