# Version 2 fight rules (2026-11-27; form on the day 2026-11-28; the body and delivery 2026-11-29)

The character review (`POWER_TIERS.md`) left four results that data could not fix. These rules fix them in the fight engine (`data/brawl-combat.js`). All of them follow the research switch: with `?researchPowers=0` none acts and the engine is Version 1's, which the golden fixtures prove byte for byte. Version 1 itself is not changed.

Every rule reads reviewed data that is tied to a character's own research record. Nothing is assigned to a character by hand without a citation, and no rule names a character in code.

## 1. Powers that overcome instead of wounding
A telepath does not win by trading punches. A reviewed move can be marked **overcome** in `research/option-c/power-tiers.json` when it is tier 3 or higher, its power type is psychic, control or magic, and the record shows it takes the opponent out of the fight: mind control, enchanted sleep, petrification, a killing gaze.

Each time the move lands there is a chance the opponent's fight ends:
- 30% at tier 3, 50% at tier 4, moved by 0.6 points for each point of difference between the two wills (the average of IQ and Clutch), within 5% and 85%.
- Cut to about a third by a guard against that power type, halved by a high-order ward, halved by an equal or higher power of the same type, cut to 15% by an Apex or intrinsic rank.
- Raised by 30% where the target's record lists that power type as a weakness.
- Zero for mind powers against a machine (the reviewed `robot-or-ai` tag).

Marked so far: Professor X, Cassandra Nova, Druig, Gorilla Grodd (take control of the mind), Lúthien (enchanted sleep), the Basilisk (kills on eye contact), the White Witch (turns to stone).

## 2. Named counters
`research/option-c/counters.json` lists a specific thing that drives off specific creatures. The generator refuses a counter unless each target's own record names it among its weaknesses, and it finds the holders itself: every identity in the listed pools whose own record names the counter. On the holder's first attack of every third round, a hit on that creature has the listed chance to drive it off.
- **Patronus Charm** against the Dementor (65%): 16 holders found in the Harry Potter records, from Harry to Umbridge. Draco Malfoy's record has none, so he has no counter.
- **Phial of Galadriel** against Shelob (40%): Frodo and Sam.

## 3. Reviewed melee signatures: strength above the scale, and a brawler's aim
A reviewed melee signature (an individual profile, or a research move with a reviewed tier) is tied to a feat.
- **It carries the blow** between signature uses, with the same floor under Strength that a power has (65 / 75 / 85 / 95 by tier). Sonic's Spin Dash is not a Strength-50 punch.
- **Strength above 99.** For a beyond-human body it adds 8 points of striking Strength per tier above the standard, and the matching health. The Hulk and Thor no longer share one number.
- **A brawler's aim.** Landing a blow is fighting skill, not ball skill. The signature sets a floor under Accuracy in a fight (84 / 90 / 96 by tier), in the hit roll, in striking power and in the role fit. The Hulk's Accuracy 45 describes his jump shot.
- **It strikes above its owner's stored body** when judged against a tougher opponent's body.

## 4. Skill and armour
- **Documented proficiency** (trained, expert, master, from the record's techniques) now also sets a floor under Accuracy in a fight (84 / 88 / 92), makes the fighter harder to hit with bodily blows (5 / 6 / 7 points), and lets skill work around part of a tougher human-range body (15 / 20 / 30% of the gap). The steps between levels are deliberately small, because the level word comes from the record's wording and has not been reviewed fighter by fighter.
- **Reviewed proficiency.** A review may set the level, citing one of the record's own techniques: Gimli ("killed 42 Orcs at Helm's Deep, one more than Legolas"), Aragorn, Cassandra Cain and Deathstroke are masters.
- **Worn armour** named in the record's defence wording (mail, plate, kevlar, body armour, a carried shield; not hides or power barriers) turns a share of bodily blows: 4% light, 7% standard, 10% heavy. 149 identities have it.
- **Limits.** Parrying and armour count half against a beyond-human body one tier above the defender's and not at all two tiers above, and skill does not work around an extreme body. A power user's strikes are not bodily blows.

## 5. Form on the day
Fights are long, so luck evens out: a fighter 40% better per round won 95% of the time. Now each fighter's damage for the whole fight is scaled once by a draw centred on 1, so near-equals split more of their fights and upsets happen.
- **The swing follows how close the fight is.** Before the fight, two private probe fights with no form, on their own fixed random stream (never the game's dice), measure the margin: the difference in the share of health each side has left. An even fight gets the full swing; it fades to none once one side would finish with 60% more of its health left. Hedwig against Harry Potter, or Batman against Superman, get none or almost none.
- **Size:** about ±28% damage for a typical fighter in an even fight (a log spread of 0.6 on a three-dice draw).
- **Form scales the damage that gets through the defences**, not the raw blow, so a flat defence (a cartoon's resilience) keeps its weight.
- **A good day does not make a bodily blow hurt a tougher body more.** Against a body tier above the striker's, form can only cost damage, never add it. Captain America's best day does not make his punches hurt the Hulk more.
- The same seed always gives the same fight, and the teams passed in are not changed.

| Duel (1,000 seeded) | No form | With form |
| --- | --- | --- |
| Gimli vs Legolas | 13.5% | 19.6% |
| Sonic vs Shadow | 30.7% | 35.6% |
| Hulk vs Thor | 38.9% | 45.0% |
| Cloud vs Sephiroth | 28.2% | 33.9% |
| Legolas vs Aragorn | 70.2% | 59.1% |
| Batman vs John Wick | 72.6% | 63.8% |
| Jean Grey vs Achilles | 79.5% | 63.1% |
| Bane vs Batman | 80.1% | 74.4% |
| Bugs Bunny vs Batman | 91.6% | 73.5% |
| Captain America vs Hulk | 11.9% | 19.2% |
| Batman vs Superman | 1.9% | 1.9% |
| Hedwig vs Harry Potter | 0% | 0.1% |
| Tar-Míriel vs Aragorn | 0% | 0% |

**Limit found while calibrating.** A wider swing does not get Gimli much past 25%: it pulls every favourite toward a coin flip first (at double the size, Batman vs John Wick falls to 58% and Bugs Bunny vs Batman to 66%). Gimli's remaining gap is his stored attributes: Legolas is rated faster, more agile and more accurate on every score. Cassandra Cain vs Deathstroke stays near 15%, because Deathstroke's enhanced body is a tier above hers, so her good days do not help her blows.

## 6. The body: durability is not Size or Strength
Version 1 called a body beyond-human when its stored Strength was 90 and Endurance 85. That let template numbers stand in for toughness (every Elf-lord in the Middle-earth pool had Strength 92 and Endurance 98, and so the Hulk's body tier) and gave the Hulk nothing over a strong man except that tier.

Now the body tier of a researched character follows **documented durability**, read from the defense wording of its own record (`data/option-c/research-profile.js`) and corrected by review in `research/option-c/bodies.json`. Every reviewed entry cites the record's own words, and the generator refuses one that does not.

| Grade | Wording it is read from | In a fight |
| --- | --- | --- |
| extreme | invulnerable, indestructible, impervious, extreme or divine durability | body tier 3, and it guards one tier above the scale |
| superhuman | superhuman or enhanced durability, a healing factor, a body of metal or stone | body tier 2, or 3 with Strength 90 and Endurance 85 |
| hardy | a tough constitution, a thick hide, pain tolerance | body tier by Strength and Endurance, at most 2 |
| none documented | | at most 2 |

- **Not the body:** a suit, armour, a cowl, a shield, a ring or a vehicle is gear (rule 4), a conditional or one-off effect is not standing durability, and "no superhuman durability" is a negation. Cartoons and Muppets keep their own resilience models. NBA players and the three unresearched identities keep the Version 1 reading.
- **Above the scale.** An extreme body turns 22% of a blow from a body two tiers below it and 11% from one tier below (up to 45%), and such a striker has no good days against it (rule 5). A body that is extreme, or strong above the scale (rule 3), and has Strength 90 also strikes one tier above the scale, so the Hulk, Thor and Superman still hurt each other, and gear counts for nothing against them.
- **A tough body takes blows like a bigger one.** Documented durability sets a floor under Size where Size feeds health and armour (75 / 85 / 95), so a Dwarf's constitution is not penalised for his height.
- **Skill has good days against a tougher human-range body.** Rule 5's "no good days" now applies only against a beyond-human or extreme body.
- **Anticipation.** A record that names it (precognition, a danger sense, reading the opponent's body) makes the fighter 7 points harder to hit, by anything that has to be aimed. Powers that need no aim (mind, magic, reality, cosmic, control, time) ignore it. 14 identities, among them Cassandra Cain, Spider-Man, Daredevil, Yoda and Obi-Wan Kenobi.

Counts: 104 extreme, 182 superhuman and 77 hardy identities; 85 grades set and 10 removed by review.

## 7. Delivery: weapon and power skill, not footspeed
Speed fed striking power three times, so a faster fighter hit harder. How fast a blow arrives is skill with the weapon or the power: documented proficiency, a reviewed melee signature or a power now sets the same floor (84 / 88 / 92, or the power's own) under the Speed and Reflexes that go into striking power. Initiative, evasion and the footwork in the hit roll still read the stored numbers.

| Duel (600 seeded) | Before rules 6 and 7 | After |
| --- | --- | --- |
| Gimli vs Legolas | 19.2% | 37.0% |
| Cassandra Cain vs Deathstroke | 15.0% | 42.7% |
| Captain America vs Hulk | 22.5% | 2.5% |
| John Wick vs Hulk | 14.3% | 0.8% |
| Cassandra Cain vs Batman | 25.3% | 44.2% |
| Boromir vs Gimli | 62.7% | 54.8% |
| Hulk vs Thor | 46.5% | 46.8% |
| Thor vs Thanos | 47.8% | 47.8% |
| Cloud vs Sephiroth | 37.5% | 40.2% |
| Batman vs John Wick | 60.8% | 61.5% |
| Bane vs Batman | 76.0% | 75.5% |
| Batman vs Superman | 2.0% | 0.2% |

## Measured (1,000 seeded duels, before to after)
| Duel | Before | After |
| --- | --- | --- |
| Professor X vs John Wick | 3.1% | 73.0% |
| Professor X vs Hulk | 0.3% | 84.1% |
| Professor X vs Ultron | 0.1% | 0.1% |
| Lúthien vs Sauron | 7.7% | 14.6% |
| Harry Potter vs Dementor | 6.4% | 76.1% |
| Sam vs Shelob | 0.0% | 46.7% |
| Hulk vs Thor | 14.7% | 38.9% |
| Hulk vs Iron Man | 14.4% | 35.8% |
| Captain America vs Hulk | 22.3% | 11.9% |
| Sonic vs Shadow | 15.6% | 30.7% |
| Gimli vs Legolas | 4.9% | 13.5% |
| Cassandra Cain vs Deathstroke | 6.8% | 14.5% |

Earlier fixtures after the change: Batman vs John Wick 72.6% (60.7%; his armoured suit now counts), Bane vs Batman 80.1% (81.5%), Jean Grey vs Achilles 79.5% (unchanged), Thor vs Thanos 39.7% (49.9%; Thanos's strength above the scale), Legolas vs Aragorn 70.2% (67.6%).

## What is still not right
- **Resolved 2026-11-29 (rules 6 and 7):** Gimli vs Legolas, Cassandra Cain vs Deathstroke and Captain America vs Hulk.
- **Prophecy** (the Witch-king and Éowyn) is not modelled.
- **Only two named counters** exist. Kryptonite, sunlight and the like work through the ordinary weakness rule, which is mild.
- **Cloud vs Sephiroth (40%)** is the stored attributes: Sephiroth is rated higher on almost every score.
