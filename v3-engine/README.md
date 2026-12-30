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

## Measured

4,000 seeded duels per row, stats from main at 7e84751. The live engine's column is 400 duels.

| Fight | First wins, live | First wins, pilot | Pilot without the disarm | Draws | Median length | Tries that work |
| --- | --- | --- | --- | --- | --- | --- |
| Harry Potter vs Hawkeye | 60.3% | 28.2% | 15.7% | 5.8% | 13.3 s | 63.2% |
| Harry Potter vs Thor | 0.0% | 2.1% | 2.1% | 0.1% | 9.4 s | does not try |
| Harry Potter vs Thor, told to open with it | 0.0% | 0.6% | 2.1% | 0.0% | 9.4 s | 0.0% |
| Harry Potter vs Draco Malfoy | 76.8% | 84.7% | 80.3% | 3.1% | 16.4 s | 78.6% |
| Harry Potter vs Hulk | 6.0% | 15.4% | 15.4% | 0.8% | 12.0 s | nothing to take |
| Hela vs Thor | 63.5% | 64.9% | 52.1% | 0.3% | 14.1 s | 61.2% |

- "Tries that work" counts spells that reached the target.
- Harry wins less often against Hawkeye than in the live game. The live game gives Harry's Expelliarmus a damage bonus and Hawkeye no signature; the pilot's Expelliarmus does no damage, and Hawkeye has an explosive arrow. This was left as measured, not tuned to match.
- One duel takes about 0.1 ms.

## Not in the pilot

- Form on the day, combat ranks, chemistry, items, rage, healing, finishers, counters, commanders, formations and support. The live rules for these are not contradicted, only absent, so the win rates are not comparable one for one.
- Healing and shield timing, a Reinforcement's entry, and environmental dependencies.
- Armies. An actor can stand for a company of troops (`troops`) and runs on the same clock, which a fixture test shows. Whether troops should threaten heroes is still open with the owner.
- Any roster-wide data. Six characters have kits. All times, powers and cooldowns are first-pass tuning.
- Speed classes change movement and first reaction only. Rule 13's extra action and dodge are not carried over.
