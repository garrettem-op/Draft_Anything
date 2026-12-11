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

37 items. The first 23: the six Infinity Stones, Ten Rings, Pym Particles, the One Ring, mithril coat, Sting, Darksaber, beskar armour, Elder Wand, Sword of Gryffindor, Felix Felicis, Helmet of Fate, kryptonite, Super Star, Chaos Emerald, energy sword, Green Destiny, spinach.

The owner's second list (2026-12-11), all 14 added: Green Lantern power ring, a Silmaril (now all three Silmarils, at the owner's request), Light of the Evenstar, super-soldier serum, Wakandan heart-shaped herb, Palantír, Super Mushroom, Poison Mushroom, Pandora's Box, Mjolnir, Infinity Gauntlet, lightsaber, the Noisy Cricket, Aku Aku mask.

- **Mjolnir and the Infinity Gauntlet** were excluded in the first pass (Mjolnir by the owner's own earlier ruling) and are in the pool by his later instruction. Anyone can lift Mjolnir here: there are no worthiness checks. The Gauntlet contains all six Stones, so it is never rolled when any Stone is on the field and no Stone is rolled beside it; it is rare (weight 0.2) and burns its wearer hard.
- **Poison Mushroom** is the one item used on the other team (`target:'enemy'`): the player picks one opposing hero, who enters with less health and lands lighter blows. In a two-fight finale it is used on whoever stands in the same roster spot for the second rival.
- New effect kinds for this batch: `vigor` (more health on entry), `regen` (mends a little each round), `sap` and `weaken` (the Poison Mushroom).

Each entry records: stable `id`, `artifacts` (identity of the unique object), `universe`, `continuity`, `basis` (`unbound`, or `shared` with at least two documented users), `users`, `evidence` (reference, URL, what it supports), `effect`, `effectText`, `limits`, `intrinsic` (how it sits beside gear a hero already has) and `weight`.

Evidence status: 30 entries cite a page returned by a web search on 2026-12-11 (`verified:'search'`); for the second batch the search confirmed the page exists but the page text was not read line by line. Seven first-batch entries (Felix Felicis, kryptonite, Super Star, Chaos Emerald, energy sword, Green Destiny, spinach) cite a source that was not opened (`verified:'unchecked'`).

Kept out (`EXCLUDED`, with reasons): Lasso of Truth, Stormbreaker, Captain America's shield, Iron Man armour, Master Sword, Andúril/Narsil, Glamdring, Blade of Olympus, BFG 9000, Triton's trident, Pokémon held items.

Drawings: every item has its own simple drawing in its well-known colours (`LOOK`, `SHAPE`, `FRAME` in `battle-viewer/item-art.js`, shared by the item cards and the battle viewer); they are our own shapes, with no logos or traced art.

### One item, one job (follow-up, 2026-12-11)

Owner: every item needs a distinct use, and the twist "can be something as simple as most effective against [blank]".

- No two items share the same rule shape (tested). Signature twists added on top of the first primitives: `strike.ramp` (Sword of Gryffindor grows with each blow), `strike.tempo` (Chaos Emerald builds each round), `strike.recoil` (Noisy Cricket kicks its holder), `strike.on:'signature'` (Elder Wand), `bane` (Sting against orcs and great spiders), `trophy` (Darksaber grows with each knockout), `lunge` (energy sword against each new opponent), `sunder` (Green Destiny blunts the target's blows), `stun` (Mjolnir weakens the target's next blow), `burst` (spinach below half health), `ward.recharge` (Green Lantern ring).
- Every item has a `best` field, shown on its card as "Most effective against: ...". It describes the rule the item really has; it is not a separate bonus.
- Every time an item comes into play the fight logs an `item` event (up to 60 per item), so the battle can animate each use. A strike event carries `twist` (`bane`, `lunge`, `burst`, `trophy`) when that is why the blow was bigger. `vigor` is now logged too.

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
| Item changes the winner | `tests/v3-items.test.cjs`, seed `v3-item-flip-24`: Cartoons teams, Rebel troopers against the Gungan Grand Army on Endor. Without an item side 2 wins; with the Power Stone on SpongeBob side 1 wins |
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
