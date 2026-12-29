# Version 2 fight rules (2026-11-27; form on the day 2026-11-28; the body, delivery and support 2026-11-29; prophecy and documented duels 2026-11-30)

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
- **Black Arrow** against Smaug (50%, slays): Bard. **Gurthang** against Glaurung (40%, slays): Túrin. **Mud camouflage** against the Jungle Hunter Predator (30%, a trap): Dutch.

**Counters that break a protection (2026-11-30).** A counter of kind `break` does not end the fight: it strips, for the rest of the fight, whatever puts its target's body beyond reach (its durability tier drops to 2 and its ward is gone). **Barrow-blade** against the Witch-king (Merry, 60%), **Dragonrend** against Alduin (the Dragonborn, 60%), **Book of Amun-Ra** against Imhotep (Evelyn, 50%). Each target's own record names the counter as the way it was beaten.

## 3. Reviewed melee signatures: strength above the scale, and a brawler's aim
A reviewed melee signature (an individual profile, or a research move with a reviewed tier) is tied to a feat.
- **It carries the blow** between signature uses, with the same floor under Strength that a power has (65 / 75 / 85 / 95 by tier). Sonic's Spin Dash is not a Strength-50 punch.
- **Strength above 99.** For a beyond-human body it adds 8 points of striking Strength per tier above the standard, and the matching health. The Hulk and Thor no longer share one number.
- **A brawler's aim.** Landing a blow is fighting skill, not ball skill. The signature sets a floor under Accuracy in a fight (84 / 90 / 96 by tier), in the hit roll, in striking power and in the role fit. The Hulk's Accuracy 45 describes his jump shot.
- **It strikes above its owner's stored body** when judged against a tougher opponent's body.

## 4. Skill and armour
- **Skill and strength combine (2026-11-30).** A documented weapon or technique carries the blow (the floor of 70 / 80 / 90 under Strength), and a strong fighter also puts 40% of the Strength above an average build (70) behind it. Before this, a master spy struck as hard as a master super-soldier.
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

- **A form keeps its base's body (2026-12-19).** A form (a power surge held as its own identity) whose own record documents no durability takes its base character's grade and wording, marked `inherited` in `data/option-c/research-moves-data.js`. A form's own reading still wins (Immortal Hulk stays extreme, Titan Hulk superhuman), and a `noDurability` entry for the form stops it where the form really changes the body (Human Shrek is a man for the day, not an ogre). Before this, 70 forms fought with a near-human body their base did not have: Green Scar Hulk, World Breaker Hulk, King Shazam, Emperor Mark, Infinity Gauntlet Thanos and Superman Red/Blue among them.
- **Not the body:** a suit, armour, a cowl, a shield, a ring or a vehicle is gear (rule 4), a conditional or one-off effect is not standing durability, and "no superhuman durability" is a negation. Cartoons and Muppets keep their own resilience models. NBA players and the three unresearched identities keep the Version 1 reading.
- **Above the scale.** An extreme body turns 22% of a blow from a body two tiers below it and 11% from one tier below (up to 45%), and such a striker has no good days against it (rule 5). A body that is extreme, or strong above the scale (rule 3), and has Strength 90 also strikes one tier above the scale, so the Hulk, Thor and Superman still hurt each other, and gear counts for nothing against them.
- **A tough body takes blows like a bigger one.** Documented durability sets a floor under Size where Size feeds health and armour (75 / 85 / 95), so a Dwarf's constitution is not penalised for his height.
- **Skill has good days against a tougher human-range body.** Rule 5's "no good days" now applies only against a beyond-human or extreme body.
- **Skill works around a stronger human body, not superhuman durability.** The share of the tier gap that an expert or master works around (rule 4) applies only where the tougher body has no documented superhuman durability.
- **Size is mass, not toughness.** Where a character's ratings were earned outside combat (`data/brawl-combat-transfer.js`: the NBA pool, with individual records for players with fight training), Size above an average build (70) counts 50% toward health and armour (70% with documented fight training), and a Tank slot's fit is adjusted the same way. This is the owner's deferred ruling on NBA players as Tanks (2026-11-27): Version 2 separates durability from size.
- **A minor gadget does not replace how its owner fights.** A tier-1 research move (a stun gauntlet, a sidearm, a trainee's trick) is used on its cadence, but between uses its owner strikes with the body. Black Widow's and Yelena Belova's Widow's Bite, Star-Lord's blasters, Tracer's pistols and Nebula's wrist blasters are tier 1.
- **Anticipation.** A record that names it (precognition, a danger sense, reading the opponent's body) makes the fighter 7 points harder to hit, by anything that has to be aimed. Powers that need no aim (mind, magic, reality, cosmic, control, time) ignore it. 14 identities, among them Cassandra Cain, Spider-Man, Daredevil, Yoda and Obi-Wan Kenobi.

- **Every strong body is reviewed (2026-12-19).** A researched base character rated Strength 90 and Endurance 85 either documents its durability or carries a reviewed reason why its body is human-range (`noDurability`), so a template stat line never decides it alone. The review graded 51 (Goku, Vegeta, Gohan, Future Trunks, Goku Black, Frieza, Beerus, Jiren, Hit, Saitama, Juggernaut and the ten Celestials extreme; Ichigo, Jinbe, Rogue, Cull Obsidian, White Diamond, Abeloth and both Mewtwos superhuman; the Elf-lords, Elendil, Húrin, Dáin, Landroval, Zangief, Goro, Shrek's Dragon and the Predator hardy) and confirmed 20 as human-range: gear is not the body (Lex Luthor, Darth Vader, Reinhardt, Jax, Toph, M'Baku, the Arbiter), and Achilles (Troy, 2004), Dutch, Éomer, Akuma, Sagat, Shao Kahn, Motaro, Thrall, Gaston, Mufasa, M. Bison, Agent Smith and the Son have no beyond-human toughness on record. Missing wording was added to the records with a source. `tests/fight-rules-body.test.cjs` keeps the list complete.


Counts (2026-12-19): 192 extreme, 287 superhuman and 118 hardy identities, of which 96 forms inherit their base's grade; 177 grades set and 31 removed by review.

## 7. Delivery: weapon and power skill, not footspeed
Speed fed striking power three times, so a faster fighter hit harder, and lowering Speed for a limp or an old man's body cost a duellist tens of points. How fast a blow arrives is skill with the weapon or the power: documented proficiency, a reviewed melee signature or a power now sets the same floor (82 / 88 / 94, or the power's own) under the Speed and Reflexes that go into striking power, under the Speed that decides who acts first, and under the Speed that decides whether the blow outpaces its target. Being hit still reads the stored Agility and Reflexes.

**Cartoon physics is a power too.** A profiled cartoon's gags land, arrive and carry the blow by that power (90% of the floor for striking power: an anvil does not need a strong arm): the same floor, scaled by how much of the ToonForce profile is combat-relevant (93 for Bugs Bunny, 65 for Marge Simpson), and a master's parry counts for less against cartoon body manipulation, as the tier gap already does. Without this, rules 3, 4 and 7 left cartoon physics behind skill (Bugs Bunny vs Batman is 72%, as before the rules).

That lets stored attributes be honest. Gandalf (Speed 94 to 70, Agility 94 to 72, Strength 93 to 74), Saruman (94 / 94 / 93 to 64 / 66 / 70) and Alastor Moody (Speed 83 to 58, Agility 84 to 60, for the wooden leg) lose the template bodies they never had (`docs/middle-earth-attribute-review.md`, `docs/harry-potter-attribute-review.md`).

## 8. Support from the Reinforcement
The Reinforcement does one thing for the side, read from reviewed evidence only (the reviewed ability index in `data/character-abilities.js`, the research record's barriers and its own `support` lines). One kind per Reinforcement, in this order, and no kind uses dice:

| Kind | Who | What it does |
| --- | --- | --- |
| Healing (28) | `heals-others`, or field medicine in the record | From round 4, every fourth round: the most wounded ally recovers 8% of full health. Katara, Elrond, Grogu, Madam Pomfrey, Alfred |
| Shielding (133) | A cast barrier in the record: telekinetic, magical, the Force or a Lantern construct (a suit's or armour's energy shield stays personal) | From round 2, every fourth round: a 30-point barrier on the most wounded ally, up to 60. Invisible Woman, Doctor Strange, Green Lantern, Zatanna, the Jedi, the Hogwarts duellists |
| Extraction (16) | `teleports-others` or `portals` | Once a fight: an ally who falls is pulled out and back with 15% of full health. America Chavez, Heimdall, Wong, Dobby |
| Control (15) | `mind-control` | From round 3, every fourth round: the most dangerous enemy loses its next action, unless it is a machine, guards its mind or holds a combat rank. Mantis, Scarlet Witch, Gorilla Grodd, Druig |
| Telepathic link (13) | `telepathy` | Every ally is 3 points more likely to land a blow. Professor X, Martian Manhunter, Galadriel, Zelda |
| Analysis (24) | `inventor` with Game IQ 90, or coordination in the record | Every ally's blows do 5% more after defences. Batman, Barbara Gordon as Oracle, Shuri, Iron Man, Hank Pym |

Measured: a fixed three-fighter team wins 55% of 300 seeded fights with no Reinforcement, and 58% to 64% with each kind. Tactics and morale beyond these remain with the Commander's rating. The result reports the kind and what it did (`support` on each side).

## 9. Prophecy and protection
`research/option-c/prophecies.json`. Each entry is tied to the holder's own record, and the generator refuses one that is not.

- **Glorfindel's prophecy** ("not by the hand of man will he fall"). The Witch-king's record names the woman and the hobbit who brought him down. A woman (the Campaign trait) or a hobbit strikes past the protection that puts his body beyond reach, and he falters before them ("as if in sudden doubt": his blows on them do 75%). Every man still faces his wraith body. Éowyn alone wins 33% (was 0%); with Merry's Barrow-blade (rule 2), more; Aragorn under 1%.
- **Lily Potter's protection.** Harry's record names his mother's sacrifice and Voldemort's names Lily's protection. 15% of Voldemort's curses on Harry rebound on Voldemort (the 1981 and 1998 curses). Harry wins 39% (was 7%); Voldemort is still the stronger duellist.

## 10. Documented duels
`research/option-c/duels.json`, reviewed in [HEAD_TO_HEAD_REVIEW.md](HEAD_TO_HEAD_REVIEW.md). A one-on-one result that the characters' own records document, which the engine otherwise got wrong. The generator refuses an entry whose basis is not a notable result in the cited record. In a fight between those two exact identities, the favoured side's damage is multiplied by the entry's edge and the other side's is divided by it; nothing else changes. Edges are editorial calibration to a stated band (300 seeded duels) so the documented result shows without becoming certain. `kind: even` marks a mutual kill, a draw, or wins documented both ways.

Where the record shows a mind or magic power working on that exact opponent (Lúthien enchanting Morgoth), `proven` stops his rank and ward from cutting that power.

| Favoured | Over | Kind | Edge | Band |
| --- | --- | --- | ---: | --- |
| Mario | Bowser | win | 1.5 | 55 to 85% |
| Kirby | Meta Knight | win | 1.3 | 55 to 85% |
| Luke Skywalker | Darth Vader | win | 1.1 | 50 to 75% |
| Rey | Kylo Ren | win | 1.1 | 50 to 75% |
| Chell | GLaDOS | win | 1.1 | 50 to 85% |
| Molly Weasley | Bellatrix Lestrange | win | 1.1 | 50 to 75% |
| Road Runner | Wile E. Coyote | win | 2.1 | 60 to 95% |
| Tweety | Sylvester | win | 1.6 | 55 to 90% |
| Speedy Gonzales | Sylvester | win | 1.1 | 55 to 90% |
| Sandy Cheeks | SpongeBob SquarePants | win | 1.6 | 55 to 85% |
| Hercules | Hades | win | 1.1 | 45 to 75% |
| Arthas Menethil | Illidan Stormrage | win | 1.15 | 45 to 75% |
| Supreme Leader Snoke | Rey | win | 1.15 | 50 to 80% |
| Dobby | Lucius Malfoy | win | 1.1 | 45 to 70% |
| Eärendil | Ancalagon the Black | win | 1.15 | 45 to 75% |
| Princess Peach | Bowser | win | 1.3 | 35 to 60% |
| Doomsday | Darkseid | win | 1.4 | 35 to 60% |
| Lúthien Tinúviel | Morgoth (Melkor) | win, proven | 1.05 | 20 to 40% |
| Gamora | Nebula | win | 1.1 | 50 to 80% |
| Black Widow | Taskmaster | win | 1.15 | 50 to 75% |
| Neville Longbottom | Nagini | win | 1.05 | 45 to 70% |
| Ecthelion of the Fountain | Gothmog (Lord of Balrogs) | even | 1.3 | 40 to 60% |
| Doomsday | Superman | even | 1.05 | 40 to 60% |
| Jessica Jones | Luke Cage | even | 1.4 | 35 to 60% |
| Patrick Star | SpongeBob SquarePants | even | 1.3 | 40 to 60% |
| Knuckles | Sonic the Hedgehog | even | 1.1 | 35 to 55% |
| Sub-Zero | Scorpion | even | 1.1 | 40 to 60% |
| Batman | Bane | even | 1.15 | 40 to 60% |
| Superman | Darkseid | even | 1.2 | 35 to 60% |
| Cyclops | Sabretooth | win | 1.5 | 50 to 75% |
| Ebony Maw | Doctor Strange | win | 1.6 | 45 to 70% |
| Gambit | Wolverine | win | 1.5 | 40 to 65% |
| Miles Morales | Venom | win | 1.2 | 50 to 75% |
| Count Dooku | Obi-Wan Kenobi | win | 1.3 | 50 to 75% |
| Rey with Dyad Empowerment | Emperor Palpatine | win | 1.5 | 55 to 80% |
| Evil Ryu | Sagat | win | 1.15 | 55 to 80% |
| Crowned Shang Tsung | Shao Kahn | win | 1.5 | 55 to 80% |
| Death Knight Arthas | Illidan Stormrage | win | 1.3 | 55 to 80% |
| Sonya Blade | Scorpion | win | 1.3 | 45 to 70% |
| Jax | Liu Kang | win | 1.4 | 40 to 65% |
| Zangief | Ken Masters | win | 1.4 | 45 to 70% |
| Link | Demon King Ganondorf | win | 3 | 30 to 55% |
| Mario | Dry Bowser | win | 1.4 | 50 to 75% |
| Murder Machine Batman | Cyborg | win | 1.2 | 55 to 80% |
| The Darkest Knight | Perpetua | win | 2.2 | 50 to 75% |
| Angrir, Breaker of Souls | Red Hulk | win | 1.3 | 55 to 80% |
| Android 18 | Vegeta | win | 2.2 | 50 to 75% |

The last rows (2026-12-29) also cover forms, which are identities of their own. Two documented results stay as they are, because the winner had a power the regular character lacks: Wonder Woman beat the Darkest Knight with Anti-Crisis Energy, and Mario beat Fury Bowser as Giga Cat Mario, a giant.

## 11. Gods and the god-killer (owner ruling, 2026-12-17)

The Valar are gods: their bodies can be wounded (Fingolfin wounded Morgoth seven times) but their spirits cannot die, so a Vala who falls in a fight has been driven from the field, not killed. Each Vala holds divine rank 1, the rank Morgoth already held (`DIVINE_RANK` in `data/brawl-combat.js`): 570 extra health and the rank's shell against unranked blows, with no high-order signature needed. What the Vala does with it follows the texts:

- Manwë and Tulkas strike as hard as Morgoth (x2.3); Ulmo, Varda, Aulë and Oromë, the other Valar who fought the wars against him, strike at x2.0. All six take the rank's second action each round.
- Námo, Nienna, Vairë, Estë, Irmo, Yavanna, Vána and Nessa are not combatants in the texts. They keep the god's body and health but strike at x0.75 of their own (now non-template) build and take no second action.

Gorr the God Butcher's Necrosword was made to kill gods. Against a god (the deity and Vala archetypes, and the gods of the hand-authored pools: Thor, Loki, Odin, Hela, Heimdall, Sif, Hercules, Zeus, Surtur, Kratos, and the cartoon Hercules and Hades), his blows land at x1.5 and pass the divine body and the rank's shell. Celestials and Knull are not gods for this rule.

Both are Version 2 fight rules: with `?researchPowers=0` neither runs. Measured (300 seeded duels, Damage slot): Omni-Man beats Námo 38% (48% before), Tulkas 0% (3%), Nienna 53%; Gorr beats Námo 71% and Thor 71%, and Omni-Man 42% (unchanged); Morgoth beats Tulkas 65% and Manwë 55%; Odin beats Manwë 39%.

## 12. An extreme body overpowers an ordinary one (owner ruling, 2026-12-17)

Durability already turns aside a weaker body's blows (rule 6); nothing worked the other way, so Omni-Man hit an Elf no harder than anyone else did. Now a bodily blow from a striker two or more body tiers above an ordinary body's guard (a Viltrumite or Kryptonian, strike tier 4, on an Elf or a human, guard tier 2) lands 25% harder per tier (x1.5), and each landed blow has a 10% chance per tier beyond the first to end the fight outright (`finisher: 'overpowered'`): Omni-Man tears through those who fight him.

An ordinary body is a human one ('No Powers Allowed'), documented durability no better than hardy, or, where durability is not recorded, a fighter with no power behind the body. So superhuman durability (Black Panther, Spider-Man, Captain America), an unrecorded body that fights with a power (Goku's ki), cartoons and Muppets are not overpowered, and a one-tier gap (Deathstroke on Cassandra Cain) stays a fight of skill. Version 2 only.

Measured (200 seeded duels, Damage slot, before to after): Omni-Man vs Fëanor 91% to 100%, Invincible vs Legolas 96% to 100%, Doomsday vs Batman 94% to 100%, Superman vs Lex Luthor 91% to 100%; unchanged: Omni-Man vs Black Panther 71%, Superman vs Spider-Man 82%, Superman vs Goku 65%, Hulk vs Captain America 90%, Gorr vs Omni-Man 43%.

## 13. Speed classes (owner ruling, 2026-12-17)

On the 1-99 scale the Flash (Speed 99) and an Elf-lord (88) are both "very fast", and Speed only fed initiative and hit chance, so the Flash beat Fëanor 53% of the time. Speed-debate communities (VS Battles, Death Battle) rate speed on its own scale: a large speed gap decides a fight unless the slower fighter can shrug off every blow. `data/speed-classes.js` lists documented speed classes with a feat and a source: 1 superhuman, 2 supersonic (Sonic, Thor, Wonder Woman, Makkari, Iron Man's armours), 3 light speed (the Speed Force runners, Kryptonians, Viltrumites, the Silver Surfer, Dragon Ball's top fighters). Everyone else is class 0; cartoons keep cartoon physics. A form keeps its base class.

A fighter two or more classes faster than its opponent outpaces it:

- it takes a speed action each round (at the second action's 0.82 damage), used only on an opponent it outpaces;
- that opponent's aimed blows land 30 points less often (floor 30%); an area or splash blast and an unaimed power (reality, cosmic, magic, psychic, control, time) still land.

Speed is equalized by matching speed (one class apart is no edge), a combat rank (Galactus, Odin), and a beyond-human body (guard tier 3 or more): speed cannot knock out what it cannot hurt (the Flash against the Hulk or a Balrog), and such powerhouses fight at speeds their peers can follow (Doomsday with Superman, Battle Beast with Invincible). Time travel and erasing opponents from history are not modelled: they would make the Speed Force runners win every fight. Version 2 only.

Measured (200 seeded duels, Damage slot, before to after): Wally West vs Fëanor 53% to 98%, vs Black Panther 58% to 100%, vs Captain America 71% to 100%, vs Batman 78% to 100%; Sonic vs Captain America 37% to 81%; Makkari vs Black Widow 59% to 100%. Unchanged: Wally vs Omni-Man 45%, vs Superman 40%, vs Thor 46%, vs the Hulk 43%, vs Durin's Bane 37%, vs Galactus 0%; Barry Allen vs Reverse-Flash 52%; Thor vs Iron Man 56%; Superman vs Wonder Woman 35%.

## 14. Fight chemistry (owner request, 2026-12-27)

Chemistry used to raise only the team rating (at most +2.8), and the engine stops counting the rating at about 99. 258 of 264 generated Campaign CPU teams were above that, and the full +2.8 changed none of 774 fights, so the five strongest eligible fighters nearly always won. `data/fight-chemistry.js` now acts on the blows: a bonded fighter deals more damage and takes less.

| Fighters sharing the bond | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- |
| Tight bond (a chemistry group of 20 or fewer, such as Mortal Kombat) | 3% | 8% | 16% | 25% |
| Broad bond (a larger group, Sorcerers, Heroes, All Villains, Anti-Heroes, True Fighters) | 2% | 5% | 10% | 15% |

- Heroes, All Villains and Anti-Heroes come from `data/story-roles.js` and cross universes. True Fighters are those with a "yes" in the martial-arts Campaign record.
- Color groups give nothing. Support Staff and Observers have no bond of their own, but can still share another group. Guides who also fight as heroes, such as Yoda and Gandalf, count as Heroes too (owner ruling, 2026-12-27). NBA players have no story role and are never True Fighters; their existing named groups count.
- Each fighter uses its single best bond. Bonds never add up.
- Only the five fighters count towards the size. A Reinforcement who steps into an army battle fights with a bond it shares. The Commander and the troops never do.
- Finishers and troop damage are untouched. Version 2 only.

All sizes are in `SETTINGS` at the top of the file. Computer opponents do not draft for fight chemistry yet; they get it only when their picks happen to share a bond.

Measured on 42 Campaign challenges: the strongest team for each of up to nine bonds per challenge (up to four tight, up to four broad, and Mortal Kombat where eligible), against the five strongest eligible fighters by one-on-one win rate. 40 fights per pair, both teams scored, same Commander and Reinforcement, no armies or items.

| | Before | After |
| --- | --- | --- |
| Tight-bond teams, average wins | 2% | 11% |
| Broad-bond teams, average wins | 10% | 21% |
| Challenges where a bond team wins 40% or more | 11 | 24 |
| Mortal Kombat in Pixels & Poké Balls | 13% | 60% |
| All Villains in Caped Crossover | 45% | 78% |

Lowering Heroes to 8% left the average across all bond teams at 16%, so it has the same size as the other broad bonds. In some challenges a villain five now wins nearly always (Skyborne, Galactic Alliance, Arcane Assembly); it already won 60% to 90% there before.

## Rage (2026-12-27, owner request)
"The longer he goes, the angrier he gets, the stronger he becomes ... obviously, we have to have him be able to be beaten." The Hulk grows more dangerous as his health falls. `data/rage.js` holds the numbers.

| Health falls below | Hits harder | Takes less |
| --- | --- | --- |
| 75% | 5% | 0% |
| 50% | 15% | 5% |
| 25% (the cap) | 30% | 15% |

- Rage never cools during a fight, even if he is healed. The current stage applies; stages do not add up.
- A knockout by a finisher (an overcome power, a counter) ignores rage.
- The Hulk and his own forms only. She-Hulk and Smart Hulk keep their heads, and heat weakens Red Hulk as his anger rises.
- Version 2 only. The battle viewer shows it: his health bar turns a deeper green and pulses, and he stands a little bigger at each stage.

## 15. Steady healing and regeneration (owner request, 2026-12-27)

From round 2, at the start of every round and without dice:

- **Healers** give every wounded teammate 3% of that teammate's full health. A healer is a fighter with the reviewed `heals-others` tag or a healing move, or a healing Reinforcement (rule 8). A healer does not heal itself this way.
- **Regenerating characters** recover 2% of their own full health. `data/regeneration.js` lists the 50 of them, forms included: those whose own evidence shows wounds closing or the body regrowing fast enough to matter between blows (Wolverine, Deadpool, Majin Buu, the T-1000). The `self-regeneration` tag is broader (187 characters), covering healing over hours or days, Pokémon recovery moves and returns from death, so it is not used here. The Hulk is left out because he has rage: with 2% as well he beat Thor 65% of the time, past the 60% limit in `tests/fight-rules.test.cjs`.
- Several sources add up to at most 8% a round for one fighter. Nobody goes above full health, the fallen stay down, and army troops are not healed.

The larger heals stay as they were: the 12% healing moves, the 10% recovery moves and the Reinforcement's 8% every fourth round. Sizes are in `STEADY` in `data/brawl-combat.js`. Version 2 only.

Measured on random line-ups (1,000 seeded fights per row, no armies or items; plain fighters neither heal nor regenerate):

| Line-up | Wins before | Wins after | Average rounds |
| --- | --- | --- | --- |
| One healer among the five, against plain fighters | 58.3% | 60.5% | 8.2 to 8.3 |
| Healer as Reinforcement, against plain fighters | 51.9% | 57.6% | 8.2 to 8.4 |
| Three regenerating characters, against plain fighters | 80.5% | 82.7% | 6.8 to 6.8 |
| Two healers and three regenerating characters on both sides | even | even | 7.3 to 8.1 |
| Five healers on both sides | even | even | 7.5 to 8.7 |

The longest fight took 36 rounds, against the limit of 90. One-on-one duels move much more than team fights do: with the whole `self-regeneration` tag at 3%, Cassandra Cain fell to 5% against Deathstroke and Batman to 24% against Bane, which is why the list is short and the share is 2%.

## 16. God tier forms no longer sweep teams (owner request, 2026-12-29)

A God tier form (Apex rank 1 or 2) used to get +570 or +730 health, x2.3 or x2.7 damage and a second action every round. One of them alone knocked out four or more opponents in a fifth of five-a-side battles. Version 2 now gives 60% of the health (+342 or +438), 75% of the damage bonus (x1.975 or x2.275) and one action a round (`APEX_V2` in `data/brawl-combat.js`). The rule covers every God tier form together.

- A form of someone who already ranks among the gods (Odin, Knull, Morgoth) keeps at least the regular character's rank bonus and second action, so transforming never costs them.
- The extra damage a cosmic or magic opponent deals to a non-cosmic form answered that bonus, so it shrinks by the same 60%.
- Regular gods (sections above, `INTRINSIC_POWER` and `DIVINE_RANK`) are unchanged.

Measured over all 122 God tier forms, 30 battles each with strong random teams, and duels against a fixed panel of 48:

| | Before | After |
|---|---|---|
| Knocks out 4 or more alone | 19.6% of battles | 7.8% |
| Knockouts per battle | 2.12 | 1.51 |
| Its team wins | 84% | 78% |
| Duels won | 90% | 87% |
| Median health | 1,072 | 827 |

For comparison, the 34 regular characters with a god's rank sweep 14.7% of battles, and Super tier characters 0.3%. With `?researchPowers=0` the Version 1 numbers still apply.

## 17. A form is the same trained fighter (owner request, 2026-12-29)

Sixteen forms lost to the regular character they come from. The main cause: a form whose own record names no fighting skill fought as an untrained person, so Evil Ryu had no aim or parry beside a Ryu who is a master. A form now takes its base's documented proficiency, as it already takes its base's body, unless it has a reading of its own or is listed under `noProficiency` (Great Ape, Vasto Lorde Ichigo, Wolf Link, Demon Dragon Ganondorf and McGonagall as a cat: no hands or no mind for the skill). The other causes were a missing or lower-rated signature attack and a missing shield, corrected one by one from each form's own record.

| Form against its regular character (200 duels) | Before | After |
|---|---|---|
| Maestro Hulk | 0% | 50% |
| Sonic the Werehog | 2% | 44% |
| Swordfighter Peach | 0% | 45% |
| Elephant Peach | 2% | 47% |
| Defender Strange | 3% | 46% |
| Demon Masquerade Bayonetta | 15% | 44% |
| Evil Ryu | 20% | 54% |
| Phazon Suit Samus | 32% | 44% |
| Gigantamax Snorlax | 18% | 90% |
| Saruman of Many Colours | 23% | 41% |
| Revenant Jax | 3% | 60% |
| General Shao | 42% | 49% |
| Werewolf Remus Lupin | 42% | 44% |
| Great Ape Goku | 42% | 100% |

Invincibubble SpongeBob and Big Chungus lose because forms drop their base cartoon's ToonForce; PR #907 fixes that.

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
- **Resolved 2026-11-30:** Captain America vs Black Widow (59% to 92%: her stun gauntlet is an ordinary weapon, not a power that skips his body; his Speed, Agility and Reflexes corrected), Cloud vs Sephiroth (40% to 58%: Cloud's template attributes corrected, master proficiency), prophecy (rule 9), named counters beyond two (rule 2), bench support beyond healing (rule 8), and every documented one-on-one result in the records (rule 10 and [HEAD_TO_HEAD_REVIEW.md](HEAD_TO_HEAD_REVIEW.md)).
- Kryptonite, sunlight and the like still work through the ordinary weakness rule. No record names a holder for them the way the counters above do.
