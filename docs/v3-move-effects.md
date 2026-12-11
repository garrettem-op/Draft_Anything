# First V3 combat mappings

The key is the selected identity, form, and active move. A Surge that changes the move does not inherit an unrelated base effect. The existing research-powers switch controls the mappings. Damage domains and character attributes are unchanged.

| Scoped record | Battle behavior and initial tuning | Evidence |
|---|---|---|
| Barry Allen, Wally West and Zoom, their individual Speed Force / time signatures | Haste adds 12 to initiative without granting another action. | Existing Flash #150, Flash vol. 2 #150 and #197 research records; [DC](https://www.dc.com/characters/the-flash) |
| Darkseid, Omega Beams | Reach a rear hero past front-line interception. Commander guard still applies. | Existing backline tactics and [profile](https://www.dc.com/characters/darkseid) |
| Bowser, Fire breath; Xu Wenwu, Ten Rings energy shockwaves | Area targets the selected formation rank. Each occupant resolves a separate 75% raw strike including its own accuracy, guard and shield checks. Secondary impacts do not generate additional friendly company volleys. | Fire Breath profile and Shang-Chi and the Legend of the Ten Rings battle records |
| Seamus Finnigan, explosive charms; Crazy Harry, detonation charges | A landed primary impact generates 35% raw attacks on immediately adjacent occupied slots. A miss at the primary produces no splash. | [Seamus](https://www.harrypotter.com/fact-file/characters-and-pets/seamus-finnigan), [Crazy Harry](https://muppet.fandom.com/wiki/Crazy_Harry) |
| Juggernaut, Unstoppable charge | A knockout can carry damage through to one surviving rear hero. The follow-up is checked against that target and capped at the original overkill. | Active signature and Juggernaut character research record |
| Gorilla Grodd, telepathic domination; Cassandra Nova, mind control and persuasion | The controller attacks with a damaging psychic base strike every eligible turn. A separate cooldown attempt targets the highest-attack susceptible opponent with a living teammate. An opposed will roll has a 50% baseline bounded to 15–80%. Machines, independent troops and recorded psychic guards resist. The next eligible attack consumes the status and selects the lowest-health-ratio living teammate. | The Flash #106 and Deadpool & Wolverine research records |
| Zubat, Confuse Ray | Same one-attack status contract but a random living teammate. Friendly fire and its tuning are Draft Anything rules. | [Gen IV learnset](https://bulbapedia.bulbagarden.net/wiki/Zubat_(Pok%C3%A9mon)/Generation_IV_learnset), [move](https://serebii.net/attackdex-dp/confuseray.shtml) |
| Madam Poppy Pomfrey, Spellcasting | A wounded active hero at lowest health ratio recovers up to 12% maximum HP on signature cadence. No revival or replacement troops. The base attack still resolves whether healing triggers or not. | [Wizarding World](https://www.harrypotter.com/features/unsung-heroes-of-harry-potter-stories-poppy-pomfrey) |

Rates, target footprints and cooldown interactions are game design choices for balance review. Professor X's current exact move is telepathic mind insertion. It needs a continuity-matched compulsion feat before receiving the friendly-fire rule. The rest of the Pokémon pool is assigned to offline research.

## Full assignment of research-backed signatures

The combat resolver looks up the exact pool, base/form identity and active move in its effect table. The roster ledger records the assignment basis for every one of the 925 research-backed identities. The separate legacy Pomfrey mapping is retained. A domain-based assignment is an editorial combat translation; the source describes the move and does not establish the simulated magnitude. All mappings use the existing base attack and signature cadence.

Focused strikes receive five additional percentage points of accuracy up to 98%. Impact strikes gain 8% raw damage against tanks. Piercing strikes reduce the initial defense roll by 12% before other protection. Channelled attacks gain 4% raw damage if the target lacks a guard for the move's domain. A landed disruptive signature that deals damage respects the recorded domain guard and reduces accuracy on the next damaging action by 18 percentage points. Barriers add up to 24 shield points with a cap of 60 for this grant. Recovery restores up to 10% of the caster's maximum health. Utility casts preserve the base attack. These coefficients are provisional gameplay tuning.

## Individual kits

The ledger now records the exact continuity, the primary assignment and, where justified, a separate named cooldown technique. The background inputs are the Option C character records and the individual US TV Ranger forms in data/ranger-mantles.js. The Ranger source and equipment restrictions travel with each row. Older research is provisional. These assignments translate it into gameplay; they do not independently verify every cited feat.

A supplemental heal only targets a living wounded teammate, and recovery affects the user. Support techniques have independent four-round cooldowns. A damaging alternative uses every second signature opportunity and leaves the ordinary base attack available between uses. The primary and alternative retain separate names in the replay. Formation effects are arena interpretations, including areas of effect sized to an occupied rank. A control specialty, ordinary disruption and a damaging area attack are distinct outcomes. Deployment still requires playtesting and balance review.

## Army rules for individual moves (follow-up to #772)

- A backline beam (`targeting: 'backline'`) is a hero strike: it does not engage the target hero's own troops. A guarded Commander still has his guard soak it.
- An area impact on a company still meets that company's defences: a holding line wards part of it (unless flanked), a dispersed force slips part, and a Commander's item steadies the rest. Penetration versus resistance is not applied, because hero powers are not issued weapons.
- A controlled hero's friendly-fire knockout is credited to the hero's controller, so it counts for the controller's side.
- Tests: `tests/v3-army-mechanics.test.cjs`. Army win rates after the change: about 46% to 59% (15,180-battle sweep).
