# V3 battle engine pilot

A small second engine that sits beside the live one (issue #725, pillars 1 and 3). **The game does not load it.** No live file reads it, and `tests/v3-engine.test.cjs` fails if a page starts to. Switching anything over is the owner's decision.

It tests two ideas:

1. **A simulated clock.** Every action has a wind-up, a flight time, a recovery and a cooldown, and can be stopped before it is released.
2. **Moves that depend on something.** A move names what it needs (a bow, a wand, nothing). What it needs can be taken, recovered, suppressed or destroyed, and the fighter carries on with what is left.

| File | What it holds |
| --- | --- |
| `clock.js` | The event queue and the seeded dice |
| `engine.js` | The fight. Every number is in `TUNING` at the top. No rule names a character |
| `kits.js` | The pilot cast: what each fighter carries, what each move needs, why an item resists, with sources |
| `roster.cjs` | Reads the cast's stats from the live roster and the live engine, so no rating is copied |
| `report.cjs` | `node v3-engine/report.cjs 4000`: two play-by-plays and the table below |

## What happens at one instant

Time is whole milliseconds. Events due at the same instant resolve in this order, and everything in one step counts together, so being listed first is no advantage:

1. a suppressed item starts working again;
2. a lost item is back in hand;
3. blows land. All are measured against the same moment, so two fighters can knock each other out;
4. wind-ups finish and attacks are released. A blow that lands at that instant stops the cast;
5. fighters choose their next action.

- A fighter who falls mid-cast loses the cast. An attack already released flies on and can still land, even after its owner falls.
- When a side is down, only what is already in the air still resolves. If that takes the last opponent too, it is a double knockout with no winner.
- One blow worth 22% of full health breaks a wind-up or a retrieval, unless the target's body is two tiers tougher.
- After three simulated minutes the side with more of its health left wins.
- Movement (Speed), reaction (Reflexes) and execution (weapon skill) are separate. Weapon skill does not quicken a spell.
- Dice are addressed by name ("Harry's 3rd action, hit"), so leaving a move out does not reshuffle the other rolls. That is how the report measures what one move is worth.

## Taking an item

Four separate questions, in the owner's order (#725, 2026-12-01):

1. Did the spell reach the target? An ordinary hit check.
2. Can it affect what is held? A fighter with empty hands has nothing to lose.
3. Is it strong enough? A ward two tiers above the spell cannot be moved. Otherwise it is the caster's will and tier against the holder's strength and reflexes, never below 15% or above 90%. Each loss tightens the holder's grip by 12 points.
4. What next? A lost item flies 10 to 20 metres. Its owner picks whichever is worth more: fetching it, or fighting on without it. An item that answers its owner's call comes back by itself.

A documented exception in the item's own entry (`brokenBy`) skips the ward: Hela crushed Mjolnir in *Thor: Ragnarok*, so she can here, and it never comes back.

The bow is out of play for about five seconds, the example the owner gave in #725.

## Haste and trample

| | Live game | Pilot |
| --- | --- | --- |
| **Haste** | 12 extra points in the roll for who goes first, every round. Never an extra action (the Flash's extra action comes from his speed class, rule 13) | First reaction and every wind-up take 60% of the usual time. Recovery is unchanged. Acting sooner also adds up to about a fifth more attacks. It can need something: without the Speed Force the Flash has no haste |
| **Trample** | A landed trample signature that knocks out its target sends the leftover damage into one living rear fighter, who can be missed. The leftover pays for a second defence, and is capped at what was left | The same, except that the unspent share of the whole blow carries on, so only the rear fighter's own defence reduces it. The charger ends up beside that fighter |

- `back: true` on a fighter puts it in the rear rank. The front rank is met first.
- A fighter keeps a trampling charge for the finishing blow when someone is behind, unless the charge would be ready again before the target falls. Damage beyond the target's last health counts in a fighter's plans only when it can carry on.
- `without: ['haste']` or `['trample']` switches a rule off, to measure it on the same seeds.

## Measured

4,000 seeded duels per row, stats from main at 2ddb5fa. The live engine's column is 400 duels.

| Fight | First wins, live | First wins, pilot | Pilot without the disarm | Draws | Median length | Tries that work |
| --- | --- | --- | --- | --- | --- | --- |
| Harry Potter vs Hawkeye | 60.3% | 28.6% | 16.1% | 5.5% | 13.3 s | 63.2% |
| Harry Potter vs Thor | 0.0% | 0.0% | 0.0% | 0.0% | 9.3 s | 0.0% |
| Harry Potter vs Draco Malfoy | 76.8% | 84.3% | 80.7% | 2.5% | 17.1 s | 75.9% |
| Harry Potter vs Hulk | 6.0% | 0.1% | 0.1% | 0.0% | 12.0 s | nothing to take |
| Hela vs Thor | 63.5% | 65.2% | 52.1% | 0.0% | 14.1 s | 61.2% |

| Rule | Fight (front fighter first) | First side wins with it | Without it | What it did |
| --- | --- | --- | --- | --- |
| Haste | The Flash vs Thor | 22.3% | 8.3% | attacks 21% more often |
| Haste | The Flash vs Hawkeye | 91.1% | 79.8% | attacks 21% more often |
| Trample | Juggernaut and Draco vs Harry and Hawkeye | 60.3% | 47.1% | 0.47 a fight, 53 damage each |
| Trample | Juggernaut and Harry vs Draco and Hawkeye | 77.5% | 73.8% | 0.26 a fight, 55 damage each |

- "Tries that work" counts spells that reached the target.
- Harry wins less often against Hawkeye than in the live game. The live game gives Harry's Expelliarmus a damage bonus and Hawkeye no signature; the pilot's Expelliarmus does no damage, and Hawkeye has an explosive arrow. This was left as measured, not tuned to match.
- One duel takes about 0.1 ms.

## Not in the pilot

- Form on the day, combat ranks, chemistry, items, rage, healing, finishers, counters, commanders, taunts, interceptions and support. The live rules for these are not contradicted, only absent, so the win rates are not comparable one for one.
- Healing and shield timing, a Reinforcement's entry, and environmental dependencies.
- Armies. An actor can stand for a company of troops (`troops`) and runs on the same clock, which a fixture test shows. In the live game, troops who break through now hurt heroes (#933); the pilot does not model that yet.
- Any roster-wide data. Eight characters have kits. All times, powers and cooldowns are first-pass tuning.
- Speed classes change movement and first reaction only. Rule 13's extra action and dodge are not carried over.
