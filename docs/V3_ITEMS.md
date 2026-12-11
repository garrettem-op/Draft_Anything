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

23 items from 10 universes: the six Infinity Stones, Ten Rings, Pym Particles, the One Ring, mithril coat, Sting, Darksaber, beskar armour, Elder Wand, Sword of Gryffindor, Felix Felicis, Helmet of Fate, kryptonite, Super Star, Chaos Emerald, energy sword, Green Destiny, spinach.

Each entry records: stable `id`, `artifacts` (identity of the unique object), `universe`, `continuity`, `basis` (`unbound`, or `shared` with at least two documented users), `users`, `evidence` (reference, URL, what it supports), `effect`, `effectText`, `limits`, `intrinsic` (how it sits beside gear a hero already has) and `weight`.

Evidence status: 16 entries have a source checked by web search on 2026-12-11 (`verified:'search'`). Seven (Felix Felicis, kryptonite, Super Star, Chaos Emerald, energy sword, Green Destiny, spinach) cite a source that was not opened (`verified:'unchecked'`); the claims are common knowledge of those works but have not been read against the page.

Kept out (`EXCLUDED`, with reasons): Mjolnir (owner ruling), Lasso of Truth, Stormbreaker, Captain America's shield, Iron Man armour, Master Sword, Andúril/Narsil, Glamdring, Blade of Olympus, BFG 9000, Triton's trident, the assembled Infinity Gauntlet, Pokémon held items.

## Pool rules

- `INTRINSIC` lists drafted characters and forms that already carry a catalog artifact (Vision and the Mind Stone, the Gauntlet forms and all six Stones, Frodo, Bilbo, Gollum, Isildur and Sauron's ringed form, the Elder Wand's four holders, the Darksaber's holders, Doctor Fate, Wenwu and Shang-Chi, Red Skull, Eson). Those identities are reserved from **both** teams before either side rolls. In a two-fight finale the second rival's team is reserved too.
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
