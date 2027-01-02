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
| `item-art.js` | Version 3 item drawings (shape and colours per item), shared by the game's item cards and the viewer. `viewer.js` floats each item beside its holder and animates every use (see `docs/V3_ITEMS.md`). |
| `effects.js` | Attack animations. Picks a look from the move's name, damage type and attacker (about 45 families: lightning, flame, eye beams, sabers, spells, telekinetic grip, swarms, sky pillars and so on) and draws it. |
| `attack-looks.js` | Reviewed attacks, one line per character or form: how their ordinary attack is thrown (a sorcerer casts, an archer shoots, the Hulk pounds), the animation, colour and pose of each special, and a better name where the engine only has a generic label (with its source; display only). A line here beats the guess in `effects.js`. Characters without a line are still guessed. Check: `node --test tests/attack-looks.test.cjs`. |
| `support-art.js` | Army support pieces (walkers, tanks, flyers, beasts, Banelings, the shield generator): the drawing, walk, shots and impacts of each. |
| `finishers.js` | Signature finishers: one line per character or form, with the title, the animation, its options and the source. A line can be for certain opponents only (`> Dormammu, god`). |
| `finisher-acts.js` | The finisher animations ("acts"): each one a drawing that depends only on the time, with the moment the knockout lands and the sounds. |
| `avatars.js` | Stand-in figures. Builds a small toy-style caricature for any character from plain roster data (pool, groups, colour tags, ability tags, attributes, emoji) and draws it. |
| `looks.js` | Hand-written figures for about 900 characters, one short line each (`hg=hood helm=dkgreen face=metalmask ...`): costume colours, the kind of helmet, mask, hat or hair, cape, what they carry. `twin=<colour>` draws two people side by side, the second in that colour (Ice Climbers); `hoodRim=<colour>` closes a hood all round the face with a padded rim; `jaw` gives a person a wide, square jaw. `body=boulders/cobra/spider/horse/hound/bear/car/droid/heap/grub/cocoon/bird/critter/jelly/fish/tadpole/crab/seal/snail/moth` replaces the person with a whole animal, vehicle, robot or trash heap (`critter` is a small four-legged beast shaped by `ears= tuft= dorsal= hornCol= stripe= patch= face=teeth/fangs/bill`; `bird` with `heads=2` is a two-headed runner; `horse` takes `wing=` and `seams=` ribs; its own shape in 2D and 3D; in 2D its legs and wheels do not move). `ride=hoverbike` (`rideCol= rideTrim= rideGlow=`) seats the figure on a bike, with `hg=racer` (open helmet and goggles) and `prop=raycannon`; `prop=harp` is a small harp `prop=broom` a flying broom, and `prop=guitar/trumpet/sax/fish` what the Muppets play or throw. `face=shades` wears real sunglasses, `shades=classic/slim/wrap/round`. A giant (Campaign tag) with `h=1.45` or more is building-sized and stands over the other giants; `vast` (Ancalagon) is a little taller still, stands behind the rest of the team and puts the field in shadow. Creature parts have keys too: `tails=9`, `dorsal=<colour>` (back spines), `shell=2` (a great dome), `face=lizard` (a great reptile: side-on head, thick tail, belly bands), `face=dragon` (a long-necked dragon; add `back=wings wing=<colour>`, `serpent` for a coiled body with no legs, `noArms`, `soft` for a friendly one, `horns=swept/small/antlers/feelers/fins/none`, `horns=prow` for an eyeless head with one great brow horn and a gaping jaw, `mane=`, `whisk=`, `orb=`, `tailFire=`, `tentacles=9` for long tentacles in place of legs and tail), for the Ben 10 aliens `face=oneeye` (with `circuit=` a machine, with `seams=` a phantom), `foureyes`, `eyeless`, `angler` with `lure=`, `galvan` and `fly` with `ears=stalks`, plus `back=insect`, `tailBands=`, `stinger=`, `facets=`, `starry=`, a round `badge=` on the chest and a `watch=` on the wrist, `face=flame` for a head of living fire (Dormammu), `face=mandibles` for an insect's eyes and jaws with `back=batwings` and `rod=` across the throat (Annihilus), `face=seahorse`, `face=turtle`, `face=monkey`, `ears=side`, `ears=tallcat`, `horn` (one horn on a helmet), `hg=twopoint` (a wide cap with two points), `gown` and `bell` (a full-length robe and wide sleeves), `ruff` (a pointed collar) and `moon` (a crescent staff). General cues only. No copied logos, lettering or traced artwork (a chest mark is at most a plain shape of our own, like a simple spider), and human figures all share the same neutral toy face, so these stay original caricatures and not likenesses. |
| `moves.js` | Hand-to-hand fighting: poses for jointed arms and legs, the punches, kicks, cuts, blocks, dodges and flips, and the scripts for a close-up exchange. |
| `sounds.js` | Hit sounds, made in the browser from noise and tones (no audio files). `viewer.js` lists what to play and when (`cues`): the release and the landing of each attack, knockouts and the body coming down. Both viewers have a Sound button whose choice is remembered. |
| `ingame.js` | The viewer inside the game. The game page loads it after its main script. It keeps what a replay needs for every Battle Royale the game resolves (`record.js` `install`, which listens to `playGame` and takes the trace back off the result) and gives the result screens a Watch the battle button. The battle opens by itself, full screen, the first time a Battle Royale result is shown (championship, season, Campaign and Head-to-Head all go through `daComparison` in `data/after-action.js`). |
| `open-battle.js` | Open battle (beta): the button beside Watch the battle. Turns a replay into who fell to whom, in what order and with which move (no ratings), and shows `open/` full screen. |
| `open/` | The 3D field, loaded only when that button is tapped. `sim.js` moves everybody (targets, duels, retreats and rescues are decided live and differ each time) but knockouts, killers, their order and the winner come from the replay. `figure.js` builds each figure from the same `avatars.js` description as the 2D one; `wardrobe.js` holds small extras and the army outfits. Check: `node --test tests/open-battle.test.cjs` and `node tests/open-battle-browser.cjs`. `three.module.min.js` is three.js r160 (MIT). `data/` holds poses and body pieces from KayKit Character Pack: Adventurers by Kay Lousberg (CC0). |
| `open/figure.js`, `open/units.js` | The 3D people. Each one has the 2D figure's own proportions, and the 2D drawing from `avatars.js` is wrapped onto the front, so a changed look in `looks.js` shows up in 3D by itself. |
| `open/support.js`, `open/support-figures.js` | Army support pieces in 3D. `support.js`: where they go, whom they strike (one line per piece in `PIECES`); they fight soldiers only, within the losses the engine set, so they never change a knockout or the winner. `support-figures.js`: the same toys as `support-art.js`, with planted feet and jointed knees; one thins out when it hides a hero. A new piece in `SUPPORT` needs a line in both (a test checks the first). |
| `open/sizes.js` | How tall everybody really is, in metres (forms and troops too), and how that becomes a height on the field: true proportions, with giants and the tiniest eased in. Galactus and the Celestials share the top size. Give every new character a line: without one they stand as an ordinary adult. |
| `index.html` | Draft lobby (team slots down each side, a large preview, a searchable hex grid of the roster, Lock in), playback controls, box score, and a shareable link (sides + armies + field + seed). |

How blows are staged (`effects.js` and `viewer.js`), after the usual game-feel rules:

- **Wind-up:** the attacker leans back and gathers power for the first fifth of the attack, then releases. Fired attacks kick the attacker back; melee attackers bounce off.
- **Hit:** the target turns white for a few frames, squashes, is pushed back, and sparks fly on in the direction of the blow. The picture holds still for 35 to 170 ms on heavy blows (`holds`; only playback waits, the timeline is unchanged).
- **Barrages:** the word `rain` in a line of `attack-looks.js` turns any thrown or cast style into ten shots in a row, up and over from the hand or, with `sky`, straight down in a downpour. The last one is the blow that counts. Move names that say barrage, volley, blizzard and the like do it on their own.
- **Signature finishers:** when a knockout is dealt by a character who has a line in `finishers.js`, the close-up becomes their finisher: a short freeze, its title, the act, and the knockout exactly when the engine's blow lands. Knockouts of allies, volleys and rebounds never use one. The more precise line wins: this form against this opponent, then this character against this opponent, then opponents in the God tier, then anybody. Several lines of the same kind take turns, the same way in every replay. They are cartoons on purpose: no blood, and heroes who do not kill leave people tied up, asleep or floating.
- **Backfire:** Bugs Bunny holds up a sign and the target's own shotgun bends round and goes off in the target's face.
- **Ground:** ice and earth moves burst out of the ground in spikes that grow toward the target (in the sky, ice is thrown instead).
- **Aftermath:** fire, frost, electricity and fumes cling to the target for about two seconds, and scorch marks, cracks, ice and shell casings stay on the ground (`marks`).
- **Knockout:** a longer hold, then the figure is thrown the way the blow was going and stays where it lands.

- **Close-ups** (`moves.js`, `tl.duels`): every knockout is shown alone with the camera close in, and when a battle has fewer than seven, its biggest hand-to-hand signature moves fill up the rest. A knockout by something fired or cast is a shot: they square up with room between them, the attacker gathers and lets go, the other braces and is thrown. Somebody who fights from range stays at range: they cast, shoot or throw instead of kicking, also when they defend. An attack turned against an ally shows both of them face to face and says who is in control; a rebound is thrown back by the one who sent it back. Army volleys are staged as usual with the camera on the one who falls. Hand-to-hand ones are an exchange. The two run in, trade blows, and the exchange ends on the hit the engine reported, thrown as a spinning kick, uppercut, flying kick, axe kick, slam or cut (the move's own name decides where it can). Every blow before that one is blocked, dodged or jumped, so no damage is shown that the engine did not report, and nobody's health changes until the last blow. All other close-range attacks use the same arms and legs at normal size.

What is shown: heroes as standing toy figures on a ring in their team's colour (giants larger, flyers hovering, teleporters blinking), each
hero's company as ranked soldiers that fall as the engine reports casualties and fall back to the
reinforcement or commander when their hero goes down, signature moves animated by what they are (see `effects.js`), knockouts, reinforcement and commander entries, and leaderless
troops fighting on.

Known limits of the prototype:

- Base forms only; variants and surges are not selectable.
- Characters without a line in `looks.js` (and all NBA players, who are trophy-style figures in kit colours) get a figure derived from roster data, so some are generic. Add a line to `looks.js` to fix one.
- The lobby is the viewer's own picker. The main game's draft screens are unchanged.
- A free camera and terrain that affects movement are not built.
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

## Army styles

Each army fights in its own style, and the style changes how its exchanges resolve (`army-beta/battle.js`, `DOCTRINES` and `ARMY_DOCTRINE`):

| Style | Armies | What it does |
| --- | --- | --- |
| Phalanx | 300 Spartans, Achaeans, Last Alliance, Host of Valinor | A holding line wards off part of every blow from enemy troops, screens its hero more, and cuts down attackers who strike it in melee. |
| Bodyguards | Dora Milaje, Crazy 88 | Like a phalanx but around single heroes: a smaller ward and riposte, the strongest hero screen. |
| Flankers | Rebel troopers, Moria orcs | Unpredictable: some attacks come from the flank and hit much harder (and get around shield lines), the rest hit softer; they lose fewer troops by staying dispersed. |
| Support pieces | 14 armies (see `SUPPORT` in `army-beta/battle.js`) | Each has one piece from its own lore that fits the ground: AT-AT/AT-ST, AT-M6, AAT tank, Chitauri chariots, Gungan shield generator (turns part of ranged damage), Banelings, Dragoons, siege tanks, snowspeeders, Great Eagles, wolf packs, Mordor trolls, cave trolls, war rhinos. Beasts and flyers are offensive: they run at the enemy line again and again and wheel back; machines stay behind and fire. Heaviest first; none if the ground does not suit it. Armies with none (Crazy 88, Spartans, Achaeans, Last Alliance, Putty Patrol, Ultron sentries, Persian Immortals, Rohirrim, Pandoran riders) have no lore piece to add. Each piece has its own drawing and movement in `support-art.js`. |
| Swarm | Zerglings, Putties, Angband, Morgul, Ultron sentries | Brings more of its numbers to bear than the frontage normally allows. |
| Shock charge | Rohirrim, Pandoran riders, Protoss zealots, Xerxes' infantry | Each company hits hardest on first contact. |
| Firing line | Raynor's Raiders, Chitauri, Gungans | Stronger ranged volleys, weaker in melee. |

Measured over 15,180 battles (every ordered pair, every field, three rosters) the styles by themselves keep army win rates between 47% and 56%, the same spread as before them.

The army module reports what happened in each exchange (`tactic()`); the recorder copies it onto the hit event (`event.tactic`) and names each side's style (`sides[].army.style`, `.walker`, `.support`). The viewer draws soldiers in their army's colours and kit (`ARMY_LOOK`), forms them up by style (tight wall, rings around heroes, loose skirmishers, crescent swarm, wedges, long firing lines), places support pieces behind their army (`support-art.js`), and stages each reported tactic with a call-out. It stages only what the engine reported.

### The Commander's guard

Troops whose hero falls go back to guard the Commander. While any of that guard stands, every blow aimed at the Commander falls on the guard and he takes no damage; a small army's guards each soak more than a large army's. The viewer aims those strikes at the soldiers and says how many were cut down. Because the Commander now outlasts his guard, a full roster never leaves a leaderless remnant, and the viewer never draws a stand-in figure for troops: leaderless soldiers (only possible without a Commander) are shown as the soldiers themselves.

With this rule army win rates over the same 15,180 battles range from 43% (Na’vi ikran riders) to 60% (Last Alliance): large armies gain, the smallest lose a little.

### Soldiers and style in motion

Support pieces are drawn by `support-art.js`, one line per piece in `PIECES`: walkers plant their feet by the distance they cover, tanks recoil and dig in, flyers bank through and wheel back, beasts charge and swing, Banelings roll in and burst. Every shot or blow that lands is an exchange the engine reported as a support strike (`tl.strikes`), aimed at soldiers the engine counted out in that exchange. Runs between strikes hit nobody. A new piece in `SUPPORT` needs its own line in `PIECES` (a test checks); until then it borrows a drawing of its kind. Bump the file's `?v=` in the game's `index.html` when it changes.

Troops are small humanoids (head, torso, swinging legs, kit in hand) that walk, run, swing and fall. Style drives what they do: offensive armies (Shock charge, Swarm, Walker support) send waves across the centre line to fight enemy heroes and the enemy line, not tied to a hero of their own; Flankers swing out along the field edge, round the ENEMY front line, and strike enemy heroes from behind; defensive armies (Phalanx, Bodyguards, Firing line) hold ground with shields up or weapons levelled. Purely visual: outcomes still come only from the engine.
