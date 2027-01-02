# Version 3 equippable items

Code: `data/items.js` (catalog, pool rules, combat layer). Tests: `tests/v3-items.test.cjs`, `tests/v3-items-browser.cjs`.

## Owner rules as implemented

- One random roll per side per fight. The player sees the item, its effect and limits, and gives it to any one drafted hero or declines. No rerolls.
- Every hero can use every item. There is no universe, class, species, morality, strength or worthiness check anywhere in the code.
- The CPU rolls the same way, gives the item to one of its own drafted heroes or declines (only when the item can do nothing in that fight).
- Item numbers are game rules. Each catalog entry keeps the canon record (`users`, `evidence`, `basis`) apart from the gameplay effect (`effect`, `effectText`, `limits`), and every screen that shows an item says so.

## Timing: working interpretation, and where it differs from earlier notes

- The roll happens once per fight, after both armies are chosen and before the battle. Issue #725 (pillar 5) had proposed wielder compatibility, rarity tiers and a roll "per draft or battle round" with no carryover. The owner's V3 decisions replace the compatibility and rarity parts. **Open for the owner:** #725's "per draft" timing differs from "per fight".
- Campaign two-fight finale: the player's one roll and decision carry through both fights (the lineup is locked for both). Each rival rolls its own. **Open for the owner:** one roll for the finale, or one per finale fight.
- Items are in Campaign and Head-to-Head Battle Royale. Championship seasons, Dealt Hand and Gauntlet fights get no item yet. **Open for the owner.**

## Catalog

38 items. The first 23: the six Infinity Stones, Ten Rings, Pym Particles, the One Ring, mithril coat, Sting, Darksaber, beskar armour, Elder Wand, Sword of Gryffindor, Felix Felicis, Helmet of Fate, kryptonite, Super Star, Chaos Emerald, energy sword, Green Destiny, spinach.

The owner's second list (2026-12-11), all 14 added: Green Lantern power ring, a Silmaril (now all three Silmarils, at the owner's request), Light of the Evenstar, super-soldier serum, Wakandan heart-shaped herb, Palantír, Super Mushroom, Poison Mushroom, Pandora's Box, Mjolnir, Infinity Gauntlet, lightsaber, the Noisy Cricket, Aku Aku mask.

- **Mjolnir and the Infinity Gauntlet** were excluded in the first pass (Mjolnir by the owner's own earlier ruling) and are in the pool by his later instruction. Anyone can lift Mjolnir here: there are no worthiness checks. The Gauntlet contains all six Stones, so it is never rolled when any Stone is on the field and no Stone is rolled beside it; it is rare (weight 0.2) and burns its wearer hard.
- **Poison Mushroom** is the one item used on the other team (`target:'enemy'`): the player picks one opposing hero, who enters with less health and lands lighter blows. In a two-fight finale it is used on whoever stands in the same roster spot for the second rival.
- New effect kinds for this batch: `vigor` (more health on entry), `regen` (mends a little each round), `sap` and `weaken` (the Poison Mushroom).
- **Infinity Ray** (owner request 2027-01-02, with Space Racer): signature gear that the owner asked for by name, so it is in the pool. Every third blow gets past items (`strike.pierce`). On a Tank it also answers each new attacker; on the Commander it removes the enemy support piece. Its drawing is our own design.

Each entry records: stable `id`, `artifacts` (identity of the unique object), `universe`, `continuity`, `basis` (`unbound`, or `shared` with at least two documented users), `users`, `evidence` (reference, URL, what it supports), `effect`, `effectText`, `limits`, `intrinsic` (how it sits beside gear a hero already has) and `weight`.

Evidence status: 30 entries cite a page returned by a web search on 2026-12-11 (`verified:'search'`); for the second batch the search confirmed the page exists but the page text was not read line by line. Seven first-batch entries (Felix Felicis, kryptonite, Super Star, Chaos Emerald, energy sword, Green Destiny, spinach) cite a source that was not opened (`verified:'unchecked'`).

Kept out (`EXCLUDED`, with reasons): Lasso of Truth, Stormbreaker, Captain America's shield, Iron Man armour, Master Sword, Andúril/Narsil, Glamdring, Blade of Olympus, BFG 9000, Triton's trident, Pokémon held items.

Drawings: every item has its own simple drawing in its well-known colours (`LOOK`, `SHAPE`, `FRAME` in `battle-viewer/item-art.js`, shared by the item cards and the battle viewer); they are our own shapes, with no logos or traced art.

### One item, one job (follow-up, 2026-12-11)

Owner: every item needs a distinct use, and the twist "can be something as simple as most effective against [blank]".

- No two items share the same rule shape (tested). Signature twists added on top of the first primitives: `strike.ramp` (Sword of Gryffindor grows with each blow), `strike.tempo` (Chaos Emerald builds each round), `strike.recoil` (Noisy Cricket kicks its holder), `strike.on:'signature'` (Elder Wand), `bane` (Sting against orcs and great spiders), `trophy` (Darksaber grows with each knockout), `lunge` (energy sword against each new opponent), `sunder` (Green Destiny blunts the target's blows), `stun` (Mjolnir weakens the target's next blow), `burst` (spinach below half health), `ward.recharge` (Green Lantern ring).
- Every item has a `best` field, shown on its card as "Most effective against: ...". It describes the rule the item really has; it is not a separate bonus.
- Every time an item comes into play the fight logs an `item` event (up to 60 per item), so the battle can animate each use. A strike event carries `twist` (`bane`, `lunge`, `burst`, `trophy`) when that is why the blow was bigger. `vigor` is now logged too.

### Durations, a job per position and best users (owner design, 2026-12-11)

Approved by the owner from the item tracker ("no notes"). The rules live in `ROLE_RULES` in `data/items.js`; the kinds of hero live in `data/item-users.js`.

- **Duration.** Every item is one of: lasts the whole battle; lasts the whole battle at a cost; single use (the six Infinity Stones, the Gauntlet's snap, Pandora's Box, Super Star, Felix Felicis, the spinach, the Poison Mushroom); whole battle with a job that changes by position; a few charges (Aku Aku).
- **A job per position.** The same item does a different thing on a Tank, on a Damage dealer and on the Commander. The Green Lantern ring on a Tank makes shield constructs that cover the holder and the other tank and rebuild each round; on a Damage dealer it strikes as before. The Reinforcement does the Damage dealer job.
- **The Commander's item changes the army, not the heroes.** `DA_ITEMS.armyEffects` is read by `army-beta/battle.js` when the battle starts: more troop damage, fewer troop losses, a harder first charge, an untouchable opening, fear on the enemy army, the enemy support piece or fighting style removed, a weaker enemy Commander, a storm, the snap. The Silmarils are the largest boost. The heart-shaped herb gives the Dora Milaje a much larger boost than any other army; Sting does the same against orc armies. Six items have no army effect and say so.
- **Best users are kinds of hero, never lists.** `fitOf` tests the hero against buckets built from reviewed ability tags, documented weapons and moves, and body attributes: blade wielders, martial artists, marksmen, spellcasters, psychics, teleporters, small heroes, heroes with no powers, and so on. A best user gets one and a half times the effect (or a second use, for the Space and Mind Stones). A hero who already has what the item gives gets two fifths of it: beskar on the Hulk, the serum on a superhuman. Everyone may still use everything.
- **Three new buckets** (blade wielders, martial artists, marksmen) are read from the documented technique and signature move in each research record. NBA players and Pokémon are not read this way. Five characters with no technique text are named in `SUPPLEMENT`.
- **Players see words, never numbers.** The card shows the duration, the three jobs with the chosen slot's job highlighted, "Best in the hands of", "Adds little for", and one plain line when the chosen hero is a best user or gains little.

Defaults chosen where the owner left a question open, each a one-line change: single-use items fire automatically at their moment (no button during the fight); the CPU gives its item to the position and hero that use it best, and to its Commander when an army is on the field and nobody fits better; the three new buckets are derived as above.

Where the build is simpler than the tracker's wording (same intent, plainer rule):

| Tracker | Built as |
| --- | --- |
| Space Stone on a Tank swaps places with a falling teammate | that teammate's knockout is undone once |
| Space Stone blow "ignores their tanks" | one blow at more than double force |
| Space, Time, Soul, Reality Stones, Evenstar, Helmet of Fate on the Commander (redeploy, troops returned, magic ward) | the army loses fewer troops, or hits a little harder |
| Pym Particles on a Tank also "draws the enemy's blows" | more health only |
| One Ring on the Commander: "the army cannot break" | the army hits clearly harder |
| Darksaber and Sword of Gryffindor army bonus grows during the fight | a flat bonus |
| Spinach on the Commander: one surge below half strength | a flat damage bonus |
| Chaos Emerald: the army strikes first | a harder first charge |
| Poison Mushroom on a Tank: "cannot guard their side" | much less health |
| Pandora's Box on the Commander also unsettles your own army | fear on the enemy army only |
| Kryptonite on the Commander weakens Kryptonians near the troops | weakens Kryptonians who reach the Commander |
| Super Star on a Damage dealer: blows cannot be blocked | blows hit harder for three rounds |

_(2026-12-30: `ARMY_SCALE` went from 2.5 to 3.5 and troops can now hurt heroes, so an army item on the Commander is worth about 6 points on average instead of about 2. The rest of this paragraph is the 2026-12-11 measurement.)_ Measured over 60 seeded mixed-universe battles with a Commander item on one side only (`node` script in the PR): the win rate moved from 57% to 65% with the Silmarils, to 60 to 62% with the defensive army items, and by about one point with the attack-only ones. Army damage changes troop losses much more than it changes who wins; that is how the army layer works today, not something these items can fix alone.

### In the battle viewer

- The item drops in when its hero enters and then floats behind the hero's shoulder for the rest of the fight (an item used on an enemy hangs over that enemy's head). It pulses on every use.
- Every use is drawn in the item's own colours. The kind of item sets the move for its added blow: blades and sabers slash, Mjolnir drops from above with lightning, the Noisy Cricket fires one huge shot, stones fire a beam, the Gauntlet fires all six colours, the Ten Rings fly as rings, the Green Lantern ring throws a construct fist, kryptonite erupts in spikes, Pandora's Box sends dark wisps, wands and the palantír cast a bolt, and potions, herbs and the like flare on their holder.
- The kind of effect sets the rest: shield bubble (`ward`), deflecting plate with sparks (`armor`), after-images (`evade`), a clock running backwards (`save`), burning motes (`drain`), plus signs (`regen`), motes drawn from the target (`lifesteal`), circling stars (`stun`), cracks (`sunder`), a power-up flare (`burst`), a rising trophy (`trophy`).
- Super Mushroom and the serum make the holder visibly bigger; the Poison Mushroom makes its target smaller. The size change lasts the fight.
- Pacing: the first time an effect shows it gets a short beat and a caption; repeats play over the blow they belong to, so items do not lengthen the battle.

## Pool rules

- `INTRINSIC` lists drafted characters and forms that already carry a catalog artifact (Vision and the Mind Stone, the Gauntlet forms and all six Stones, Frodo, Bilbo, Gollum, Isildur and Sauron's ringed form, the Elder Wand's four holders, the Darksaber's holders, Doctor Fate, Wenwu and Shang-Chi, Red Skull, Eson, Thor and Worthy Captain America with Mjolnir, seven Silmaril holders, Arwen and Aragorn with the Evenstar, Saruman and Denethor with a Palantír, Crash Bandicoot with Aku Aku). Those identities are reserved from **both** teams before either side rolls. In a two-fight finale the second rival's team is reserved too.
- The two sides roll in a seeded order; the second never receives an item sharing an identity with the first. `CONTAINS` makes a Gauntlet clash with every Stone.
- The resolver checks again at the start of the fight (`illegal`): an unknown, reserved or duplicate item, or a hero from the other team, is reported as void and does nothing.
- An empty legal pool gives that side no item: no substitute, no second roll.
- A hero's own kit is never edited. Item effects are applied in hooks on top of it, and armour only tops up to its own level over armour the hero already wears.

## Persistence

- Campaign: the roll is saved (`itemRolls` in `da.campaign.v1`) the moment it is revealed, keyed by challenge and attempt. Reloading, backing out or changing the roster shows the same item. Restarting the campaign before the first fight keeps it. An unresolved battle keeps it. A new attempt after a loss is a new fight and a new roll.
- Head-to-Head: both clients work the roll out from the contest id and the locked teams, and store it with the contest. The replay always uses the rolled item and takes only the chosen hero from the stored decision. The first decision per side stands; retries and second devices change nothing. Decisions are written under the room lease.
- The fight itself uses no dice for items, so a replay from the same seed and decisions is identical.

## Reports

`combat.items` holds one record per side: item, hero, declined/void/no item, how often it triggered, first and last round, damage added, damage prevented, health returned, cost to the holder, and a short timeline. The after-action report shows this in words (`itemReportHTML`), and the battle viewer captions the equip and the first trigger of each kind.

## Reproducible evidence

| What | How to reproduce |
|---|---|
| Item changes the winner | `tests/v3-items.test.cjs`, seed `v3-item-flip-481`: Cartoons teams, Rebel troopers against the Gungan Grand Army on Endor. Without an item side 2 wins; with the Power Stone on Mulan side 1 wins |
| Decline changes nothing | seed `v3-item-decline` |
| Duplicate, reserved, other team's hero refused | seed `v3-item-illegal` |
| Each effect family | seed `v3-item-families`; Time Stone rescue `v3-item-save-*`; late Commander `v3-item-late-*` |
| Campaign save, reload, roster change, restart | seeds `v3-item-campaign` and the restart test |
| Two devices deciding at once, retry, tampered item id | contest `v3-item-room` |
| Whole flow in a browser, desktop and phone | `tests/v3-items-browser.cjs`, campaign seed `v3-item-browser-c` (`V3_SHOTS=<dir>` saves screenshots) |

## Known limits

- A second browser tab left open on the roster screen can replay a Campaign attempt with a different decision. This is the existing stale-tab replay behaviour, not new.
- The Head-to-Head roll depends on the contest id and both teams, which are known during the draft, so a scripted player could work out the roll in advance.
- Item events are logged just before the blow they belong to, so the viewer's caption appears a moment before the hit.
- A contest's stored roll is trusted only when it was made by a different catalog version (so old replays keep their item). Head-to-Head has no server referee; this is the same trust level as the rest of the contest document.
- Effect sizes are first-pass tuning by Claude and have not been balance-tested across the roster.
