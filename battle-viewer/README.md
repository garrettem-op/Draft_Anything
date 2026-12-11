# Battle Viewer (prototype)

A 2D top-down spectator view for Battle Royale: open `battle-viewer/` next to the game, draft two
sides in the lobby (five fighters, a reinforcement, a commander and optionally an army each), and watch the fight.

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
| `avatars.js` | Stand-in figures. Builds a small toy-style caricature for any character from plain roster data (pool, groups, colour tags, ability tags, attributes, emoji) and draws it. |
| `looks.js` | Hand-written figures for about 900 characters, one short line each (`hg=hood helm=dkgreen face=metalmask ...`): costume colours, the kind of helmet, mask, hat or hair, cape, what they carry. General cues only. No copied logos, lettering or traced artwork (a chest mark is at most a plain shape of our own, like a simple spider), and human figures all share the same neutral toy face, so these stay original caricatures and not likenesses. |
| `ingame.js` | The viewer inside the game. The game page loads it after its main script. It keeps what a replay needs for every Battle Royale the game resolves (`record.js` `install`, which listens to `playGame` and takes the trace back off the result) and gives the result screens a Watch the battle button. The battle opens by itself, full screen, the first time a Battle Royale result is shown (championship, season, Campaign and Head-to-Head all go through `daComparison` in `data/after-action.js`). |
| `index.html` | Draft lobby (team slots down each side, a large preview, a searchable hex grid of the roster, Lock in), playback controls, box score, and a shareable link (sides + armies + field + seed). |

What is shown: heroes as standing toy figures on a ring in their team's colour (giants larger, flyers hovering, teleporters blinking), each
hero's company as ranked soldiers that fall as the engine reports casualties and fall back to the
reinforcement or commander when their hero goes down, signature moves animated by what they are (see `effects.js`), knockouts, reinforcement and commander entries, and leaderless
troops fighting on.

Known limits of the prototype:

- Base forms only; variants and surges are not selectable.
- Characters without a line in `looks.js` (and all NBA players, who are trophy-style figures in kit colours) get a figure derived from roster data, so some are generic. Add a line to `looks.js` to fix one.
- The lobby is the viewer's own picker. The main game's draft screens are unchanged.
- Sound, a free camera and terrain that affects movement are not built.
- The hidden game frame starts the whole app, including its online connection.
- A trace longer than 1,500 events is cut by the engine; the page says so when it happens.

Checks: `node --test tests/battle-viewer.test.cjs` and `node tests/battle-viewer-browser.cjs`.

No character numbers are shown anywhere in the viewer: no attributes, ability tags, ratings or slot fit. Players are expected to know the characters. The in-game check is `node tests/battle-viewer-ingame-browser.cjs`.

## Reserves and the phone layout

- The Reinforcement and the Commander are on the field from the start, behind the five, in every battle. One that never has to fight is listed in the replay with `waiting: true`.
- In an army battle the Reinforcement takes the first fallen hero's place and company in the same round, and nobody can attack it before it has had its first turn (engine events `reinforce`, `fall-back` and `last-stand`; the rule lives in `army-beta/core.js`, `army-beta/battle.js` and `data/brawl-combat.js`). Troops who lose their hero after that fall back to guard the Commander, who fights only when nobody is left in front of him. Battles without an army are not changed: there the Reinforcement supports from the rear and does not fight.
- In the game a phone held upright is first asked to turn sideways. The battle then plays full screen in landscape (real full screen and an orientation lock where the browser allows them, otherwise the battle is laid out along the long side of the screen). When it ends it fades out to the after-action report, which is the same report as before the viewer.

## The hero-select lobby in the game

`lobby.js` (`DA_HERO_LOBBY`) gives the game's own draft screens the lobby from this page. Every character portrait in the game (`avatar()`, the field, Dealt Hand cards) is the stand-in figure. The pickers in Championship, Campaign and Head-to-Head are a grid of figures: the first tap shows the character large with its name, and Lock in (or a second tap) drafts it through the game's own pick action. The picker shows no numbers and no attribute names. The Campaign draft has an exit button at the top. Check: `node tests/hero-lobby-browser.cjs`.
