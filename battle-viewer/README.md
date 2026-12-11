# Battle Viewer (prototype)

A 2D top-down spectator view for Battle Royale: open `battle-viewer/` next to the game, set up two
sides (five fighters, a reinforcement, a commander and optionally an army each), and watch the fight.

**The engine decides everything.** The page loads the real game in a hidden frame and plays one
battle through `playGame`, with the combat engine's own debug trace switched on and the army
module's troop counts read after every strike. The same seed gives the same result as an ordinary
game (`tests/battle-viewer.test.cjs` holds it to that). Positions, movement, attack effects and
pacing are staging only.

| File | What it does |
|---|---|
| `record.js` | Runs one battle through the game and returns a plain-data replay. Wraps two engine entry points for the length of the call, then restores them. No engine file is edited. |
| `viewer.js` | Turns a replay into a timeline (`build`) and draws it on a canvas (`create`). Every frame is a pure function of time, so scrubbing works. |
| `effects.js` | Attack animations. Picks a look from the move's name, damage type and attacker (about 30 families: lightning, flame, eye beams, sabers, spells, telekinetic grip, swarms, sky pillars and so on) and draws it. |
| `index.html` | Setup form, playback controls, box score, and a shareable link (sides + armies + field + seed). |

What is shown: heroes as large tokens (giants larger, flyers hovering, teleporters blinking), each
hero's company as ranked soldiers that fall as the engine reports casualties and fall back to the
reinforcement or commander when their hero goes down, signature moves animated by what they are (see `effects.js`), knockouts, reinforcement and commander entries, and leaderless
troops fighting on.

Known limits of the prototype:

- Base forms only; variants and surges are not selectable.
- Only five characters have portraits, so most tokens show initials.
- Sound, a free camera and terrain that affects movement are not built.
- The hidden game frame starts the whole app, including its online connection.
- A trace longer than 1,500 events is cut by the engine; the page says so when it happens.

Checks: `node --test tests/battle-viewer.test.cjs` and `node tests/battle-viewer-browser.cjs`.
