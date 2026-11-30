# Version 2 fight rules (2026-11-27; form on the day 2026-11-28; the body, delivery and support 2026-11-29)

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
- **Documented proficiency** (trained, expert, master, from the record's techniques) sets a floor under Accuracy in a fight (82 / 88 / 94), makes the fighter harder to hit with bodily blows (4 / 7 / 10 points), lets skill work around part of a stronger human body (15 / 25 / 35% of the gap), and lets the weapon carry the blow (a floor of 70 / 80 / 90 under Strength). Until 2026-11-29 the steps were smaller (84 / 88 / 92, 5 / 6 / 7 points, 15 / 20 / 30%), because the level word came from the record's wording alone.
- **Reviewed proficiency (complete 2026-11-29).** Every pool has been read fighter by fighter: 340 levels are set by review, each citing one of the record's own techniques (141 masters, 198 experts, 1 trained), and 52 false readings are removed (a Squirtle's Water Gun is not marksmanship). A form of the same person keeps the person's level, citing the form's own record. The other 199 fighters stay "trained" as their wording reads. `research/option-c/power-tiers.json` holds the list (`proficiency`, `noProficiency`).
- **Worn armour** named in the record's defence wording (mail, plate, kevlar, body armour, a carried shield; not hides or power barriers) turns a share of bodily blows: 4% light, 7% standard, 10% heavy. 149 identities have it.
- **Limits.** Parrying and armour count half against a beyond-human body one tier above the defender's and not at all two tiers above, and skill does not work around an extreme body. A power user's strikes are not bodily blows.

## 5. Form on the day
Fights are long, so luck evens out: a fighter 40% better per round won 95% of the time. Now each fighter's damage for the whole fight is scaled once by a draw centred on 1, so near-equals split more of their fights and upsets happen.
- **The swing follows how close the fight is.** Before the fight, two private probe fights with no form, on their own fixed random stream (never the game's dice), measure the margin: the difference in the share of health each side has left. An even fight gets the full swing; it fades to none once one side would finish with 60% more of its health left. Hedwig against Harry Potter, or Batman against Superman, get none or almost none.
- **Size:** about ±28% damage for a typical fighter in an even fight (a log spread of 0.6 on a three-dice draw).
- **Form scales the damage that gets through the defences**, not the raw blow, so a flat defence (a cartoon's resilience) keeps its weight.
- **A good day does not make a bodily blow hurt a tougher body more.** Against a beyond-human or extreme body above the striker's (rule 6), form can only cost damage, never add it. Captain America's best day does not make his punches hurt the Hulk more.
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
- **Skill works around a stronger human body, not superhuman durability.** The share of the tier gap that an expert or master works around (rule 4) applies only where the tougher body has no documented superhuman durability.
- **Size is mass, not toughness.** Where a character's ratings were earned outside combat (`data/brawl-combat-transfer.js`: the NBA pool, with individual records for players with fight training), Size above an average build (70) counts 50% toward health and armour (70% with documented fight training), and a Tank slot's fit is adjusted the same way. This is the owner's deferred ruling on NBA players as Tanks (2026-11-27): Version 2 separates durability from size.
- **A minor gadget does not replace how its owner fights.** A tier-1 research move (a stun gauntlet, a sidearm, a trainee's trick) is used on its cadence, but between uses its owner strikes with the body. Black Widow's and Yelena Belova's Widow's Bite, Star-Lord's blasters, Tracer's pistols and Nebula's wrist blasters are tier 1.
- **Anticipation.** A record that names it (precognition, a danger sense, reading the opponent's body) makes the fighter 7 points harder to hit, by anything that has to be aimed. Powers that need no aim (mind, magic, reality, cosmic, control, time) ignore it. 14 identities, among them Cassandra Cain, Spider-Man, Daredevil, Yoda and Obi-Wan Kenobi.

Counts: 105 extreme, 181 superhuman and 77 hardy identities; 86 grades set and 10 removed by review.

## 7. Delivery: weapon and power skill, not footspeed
Speed fed striking power three times, so a faster fighter hit harder, and lowering Speed for a limp or an old man's body cost a duellist tens of points. How fast a blow arrives is skill with the weapon or the power: documented proficiency, a reviewed melee signature or a power now sets the same floor (82 / 88 / 94, or the power's own) under the Speed and Reflexes that go into striking power, under the Speed that decides who acts first, and under the Speed that decides whether the blow outpaces its target. Being hit still reads the stored Agility and Reflexes.

**Cartoon physics is a power too.** A profiled cartoon's gags land and arrive by that power: the same floor, scaled by how much of the ToonForce profile is combat-relevant (93 for Bugs Bunny, 65 for Marge Simpson), and a master's parry counts for less against cartoon body manipulation, as the tier gap already does. Without this, rules 3, 4 and 7 left cartoon physics behind skill (Bugs Bunny vs Batman is 72%, as before the rules).

That lets stored attributes be honest. Gandalf (Speed 94 to 70, Agility 94 to 72, Strength 93 to 74), Saruman (94 / 94 / 93 to 64 / 66 / 70) and Alastor Moody (Speed 83 to 58, Agility 84 to 60, for the wooden leg) lose the template bodies they never had (`docs/middle-earth-attribute-review.md`, `docs/harry-potter-attribute-review.md`).

## 8. Support from the Reinforcement
A Reinforcement with the reviewed `heals-others` ability tag (27 characters, among them Katara, Elrond, Aragorn, Madam Pomfrey and Grogu) tends the side's most wounded fighter: at the start of round 4 and every fourth round after, that fighter recovers 8% of full health. Nobody is revived, no dice are used, and the report names the healer and the health restored. Tactics, intelligence and morale remain with the Commander's rating.

## Commanders: what the Leadership was earned leading
Stored Leadership rates how well a character leads in their own field. A Battle Royale Commander commands fighters, so `research/option-c/leadership.json` records, by review, the 88 high-Leadership characters whose Leadership was earned elsewhere: political (60% of the rating above an untrained 50 carries over), an armed organisation such as police, intelligence or a crime family (80%), civic (50%) and sporting (50%). Battlefield commanders and anyone not listed keep the full rating; NBA players are already covered by the combat-transfer record. Only the Commander slot reads it, and it follows the research switch (Head-to-Head scores both teams with the host's setting).

Template commanders corrected at the same time: Amandil, Théoden, Denethor II and Seraphina Picquery (the attribute reviews).

| Duel (600 seeded) | Before rules 6 to 8 | After |
| --- | --- | --- |
| Gimli vs Legolas | 19.2% | 45.7% |
| Cassandra Cain vs Deathstroke | 15.0% | 38.7% |
| Captain America vs Hulk | 22.5% | 5.3% |
| John Wick vs Hulk | 14.3% | 1.5% |
| Captain America vs Thor | 3.7% | 1.7% |
| Cassandra Cain vs Batman | 25.3% | 47.7% |
| Boromir vs Gimli | 62.7% | 56.5% |
| Hulk vs Thor | 46.5% | 49.5% |
| Thor vs Thanos | 47.8% | 41.2% |
| Cloud vs Sephiroth | 37.5% | 40.3% |
| Batman vs John Wick | 60.8% | 61.2% |
| Bane vs Batman | 76.0% | 75.2% |
| Leonidas vs Achilles | 41.7% | 49.7% |
| Maximus vs LeBron James | 62.7% | 88.2% |
| Conan vs Shaquille O'Neal | 93.2% | 99.2% |
| Captain America vs Black Widow | 51.0% | 57.7% |
| Alastor Moody vs Bellatrix Lestrange | 49.0% | 46.8% |
| Gandalf vs Saruman | 56.2% | 56.8% |
| Batman vs Superman | 2.0% | 0.0% |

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
- **Captain America vs Black Widow (58%)** is the stored attributes of the hand-authored Marvel pool: her Agility, Reflexes and Accuracy match his.
- **Support other than healing** (tactics, intelligence, morale from the bench) is not modelled as its own effect.
