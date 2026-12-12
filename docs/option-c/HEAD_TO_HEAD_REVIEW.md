# Head-to-head review (2026-11-30)

The research records list notable results: who a character fought and whether they won, lost or drew. That is the most direct evidence the project has about how a fight between two roster characters should go. This review checks every such result against the Version 2 engine.

`node tools/head-to-head-audit.cjs` finds each notable result whose opponent is another character in the same pool (557 results), plays 200 seeded one-on-one duels in the d1 slot, and flags the ones the engine contradicts: a documented win the character takes under 40% of the time, a loss it wins over 60%, a draw outside 20 to 80%.

| Stage | Contradictions |
| --- | ---: |
| Before this review (after rules 1 to 8) | 151 |
| After attribute corrections, counters, prophecy, protection and documented duels | 107 results, 96 distinct |
| Unclassified | 0 |

## What was changed
- **Attribute rows** where a result exposed a wrong stored value: Captain America, Black Widow and Cloud Strife ([hand-authored-attribute-review.md](../hand-authored-attribute-review.md)). Cloud now beats Sephiroth 58% (was 40%); Captain America beats Black Widow 92% (was 59%).
- **Ordinary weapons are not powers.** Black Widow's and Yelena Belova's Widow's Bite, Star-Lord's blasters, Tracer's pistols and Nebula's wrist blasters have no research move: their proficiency covers them ([POWER_TIERS.md](POWER_TIERS.md)).
- **Named counters** (rule 2): the Black Arrow, Gurthang, the Barrow-blade, Dragonrend, the Book of Amun-Ra and Dutch's mud camouflage.
- **Prophecy and protection** (rule 9): Glorfindel's prophecy, Lily Potter's protection.
- **Documented duels** (rule 10): 29 pairs, each citing the records, calibrated to a band.

## Why the rest are left as they are
A notable result is evidence about a fight only when the fight was a fair one-on-one. The 97 that remain (Knull added 2026-12-12) are listed below with their reason. Fixed entries still appear here when they fall under the audit's flat thresholds while sitting inside their own calibrated band (for example, Lúthien enchanting Morgoth is set to 20 to 40%).

## Fixed by a documented duel (rule 10) (6)
| Character | Result | Opponent | Reason |
| --- | --- | --- | --- |
| Doomsday | win | Darkseid | Rule 10, calibrated band 35 to 60%. |
| Doomsday | win | Superman | Rule 10 (a mutual kill), calibrated band 40 to 60%. |
| Lúthien Tinúviel | win | Morgoth (Melkor) | Rule 10 with a proven enchantment, calibrated band 20 to 40%. |
| Nebula | win | Gamora | Rule 10 favours Gamora (two of their three decisive fights); band 50 to 80%. |
| Princess Peach | win | Bowser | Rule 10, calibrated band 35 to 60%. |
| Superman | win | Darkseid | Rule 10: wins documented both ways, calibrated band 35 to 60%. |

## Fixed by prophecy (rule 9) (2)
| Character | Result | Opponent | Reason |
| --- | --- | --- | --- |
| Meriadoc Brandybuck | win | Witch-king of Angmar | The Barrow-blade counter breaks his protection (rule 2); Éowyn struck the killing blow. |
| Éowyn | win | Witch-king of Angmar | Glorfindel's prophecy (rule 9): 33% alone, from 0%; with Merry's Barrow-blade, more. |

## Fixed by protection (rule 9) (1)
| Character | Result | Opponent | Reason |
| --- | --- | --- | --- |
| Harry Potter | win | Lord Voldemort | Lily Potter's protection (rule 9): 39%, from 7%. Voldemort remains the stronger duellist. |

## Fixed by a named counter (rule 2) (3)
| Character | Result | Opponent | Reason |
| --- | --- | --- | --- |
| Dovahkiin | win | Alduin | Dragonrend counter (rule 2); the win also needed three ancient heroes. |
| Imhotep | loss | Rick O'Connell | Fixed by the Book of Amun-Ra counter (rule 2): Evelyn reads it, which strips the immortality; Rick alone does not hold it. |
| Rick O'Connell | win | Imhotep | As above: the win needed Evelyn and the Book of Amun-Ra. |

## Records go both ways (7)
| Character | Result | Opponent | Reason |
| --- | --- | --- | --- |
| Captain Marvel | win | Thanos | She held his gauntlet; he then knocked her aside with the Power Stone. |
| Dementor | win | Harry Potter | One early encounter; the Patronus counter (rule 2) covers the rest. |
| Glaurung | win | Túrin Turambar | Glaurung enspelled Túrin; Túrin later slew him (Gurthang counter, rule 2). |
| Green Goblin | win | Spider-Man | An ambush in the apartment; Peter beat him later. Records go both ways. |
| Okoye | win | Attuma | Neither won outright underwater. |
| Saruman | win | Gandalf | Saruman imprisoned the Grey; the White broke his staff. Records go both ways. |
| Spider-Man | loss | Green Goblin | The first clash; Peter beat him later. |

## Team or assisted result (18)
| Character | Result | Opponent | Reason |
| --- | --- | --- | --- |
| Andi | win | Mad Dog | Assisted Rama; the win was theirs together. |
| Ant-Man | win | Kang the Conqueror | With an army of ants in the Quantum Realm. |
| Ariel | win | Ursula | Eric rammed her with a ship. |
| Basilisk | loss | Harry Potter | Fawkes blinded it first; an assisted kill. |
| Captain America | win | Iron Man | With Bucky in Siberia. |
| Dwayne Hicks | win | Xenomorph Queen | Firefights during the colony defence, not a duel with the Queen. |
| Enfys Nest | win | Han Solo | Her crew intercepted his. |
| Ezra Bridger | win | Grand Inquisitor | Fought alongside Kanan Jarrus. |
| Fawkes | win | Basilisk | Blinded it so Harry could kill it. |
| Kang the Conqueror | loss | Ant-Man | With an army of ants in the Quantum Realm. |
| Korg | win | Thanos | One of the assembled armies in Endgame. |
| Link | win | Calamity Ganon | With Zelda and the Champions' spirits. |
| Melian | win | Ungoliant | Kept her out of Doriath with Thingol: a realm's defence. |
| Raven | win | Trigon | Sealed him with the Teen Titans; Trigon is under the owner's cosmic rulings. |
| Star-Lord | win | Ego | The Guardians together, with Groot's bomb. |
| Star-Lord | win | Ronan the Accuser | A dance-off distraction while the team used the Power Stone. |
| The Thing | win | Galactus | The Fantastic Four together. |
| Winter Soldier | win | Iron Man | With Captain America in Siberia. |

## Ambush or betrayal (13)
| Character | Result | Opponent | Reason |
| --- | --- | --- | --- |
| Batgirl (Barbara Gordon) | loss | Joker | Shot through the spine at her door, not a fight. |
| Black Manta | win | Aquaman | Surprise ambushes, not fair duels. |
| Doc Ock | win | Spider-Man | A highway ambush, not a fair duel. |
| Gríma Wormtongue | win | Saruman | A knife in the back while fleeing. |
| Jade Fox | win | Li Mu Bai | A poisoned dart from hiding. |
| Mufasa | loss | Scar | Betrayed into a stampede. |
| Reva | win | Grand Inquisitor | An ambush, not a fair duel. |
| Scar | win | Mufasa | Betrayed into a stampede. |
| Sprite | win | Sersi | An illusion ambush, not a fair duel. |
| Taserface | win | Yondu | A mutiny with numbers on his side. |
| Taskmaster | loss | Ghost | Shot early in the film. |
| Valeria | loss | Thulsa Doom | Shot with a snake-arrow from a distance. |
| Wampa | win | Luke Skywalker | An ambush, not a fair duel. |

## Trick, escape or surrender (10)
| Character | Result | Opponent | Reason |
| --- | --- | --- | --- |
| Abomination | loss | Wong | Portalled out of the cage. |
| Bilbo Baggins | win | Gollum (Sméagol) | The riddle game and an escape. |
| Falcon | loss | Ant-Man | Sabotaged from inside his wing controls. |
| Han Solo | win | Boba Fett | Knocked his jetpack on by accident. |
| Jango Fett | win | Obi-Wan Kenobi | An escape from Kamino. |
| King Triton | loss | Ursula | Gave up his trident to free Ariel. |
| Mister Mxyzptlk | loss | Superman | Tricked into saying his name backwards. |
| Spider-Man | win | Doctor Strange | Trapped him in the Mirror Dimension. |
| Ursula | win | King Triton | A contract trick, not a fight. |
| War Machine | loss | Whiplash | His suit was hacked remotely by Vanko. |

## One-off device, setting or condition (21)
| Character | Result | Opponent | Reason |
| --- | --- | --- | --- |
| Batman | win | Superman | Kryptonite and prepared hazards after time to plan. |
| Batwoman | win | Clayface | A purpose-built rifle that destabilised his matter. |
| Captain Cold | win | The Flash (Barry Allen) | An inertia field from one continuity. |
| Grand Admiral Thrawn | win | Hera Syndulla | A fleet bombardment, not a duel. |
| Invisible Woman | win | Doctor Doom | A force field expanded inside his armour. |
| Knull | loss | Silver Surfer | The Surfer spent the last of his Power Cosmic to conjure a star (Silver Surfer: Black #5); Knull recovered and resumed his conquest. |
| Lily Potter | win | Lord Voldemort | A mother's sacrifice, not a duel. |
| Namor | loss | Shuri | Trapped in a heated ship and dried out. |
| Poison Ivy | win | Superman | Purpose-made Kryptonian-plant spores. |
| Popeye | loss | Bluto | Beaten early in a fight, before the spinach; owner ruling: power-ups count for the base character. |
| Savage Opress | win | Darth Maul | They fought and became allies. |
| Shuri | win | Namor | After drying him out in the heated ship. |
| Solomon Grundy | loss | Batman | Grundy was mind-controlled by Gorilla Grodd. |
| The Atom (Ray Palmer) | win | Deathstroke | Injured him from inside his body. |
| The Flash (Barry Allen) | win | Anti-Monitor | A self-sacrifice that destroyed the anti-matter cannon. |
| Thena | loss | Gilgamesh | He subdued her during a Mahd Wy'ry episode, holding back. |
| Thor | win | Hela | Ragnarök destroyed Asgard and Hela; Thor lost the duel and an eye. |
| Watto | win | Qui-Gon Jinn | Resisted a mind trick; not a fight. |
| Wonder Woman | win | Darkseid | Called her half-siblings' spirits out of him: a one-off. |
| Xenomorph Queen | loss | Ellen Ripley | Fought in a power loader and blown out of an airlock: equipment and setting, not the two characters. |
| Zelda | draw | Calamity Ganon | A hundred-year sealing, not a fight. |

## Not representative (one episode or arcade ending) (4)
| Character | Result | Opponent | Reason |
| --- | --- | --- | --- |
| Bellsprout | win | Pikachu | One anime episode, not representative. |
| Guile | win | M. Bison | An arcade ending: every Street Fighter has one. |
| Solomon Grundy | loss | Green Arrow | Strangled with a bowstring in one story; he returned. |
| Tauros | loss | Pikachu | One anime episode, not representative. |

## Parser matched the wrong roster identity (9)
| Character | Result | Opponent | Reason |
| --- | --- | --- | --- |
| Ar-Pharazôn | win | Mouth of Sauron | The result is Sauron's surrender; the parser matched the Mouth of Sauron. |
| Beleg Cúthalion | win | Morgoth (Melkor) | Morgoth's patrols, not Morgoth. |
| Elendil | loss | Mouth of Sauron | Sauron, not his Mouth. |
| Elrond | win | Sauron | The Ringwraiths at the Ford, not Sauron. |
| Finrod Felagund | loss | Mouth of Sauron | Sauron, not his Mouth. |
| Finrod Felagund | win | Sauron | The werewolf in the dungeon, not Sauron. |
| Gil-galad | loss | Mouth of Sauron | Sauron, not his Mouth. |
| The Watcher | loss | Ultron | Infinity Ultron, a different roster form. |
| Valkyrie | win | Hela | Hela's undead warriors, not Hela. |

## Owner's cosmic rulings (3)
| Character | Result | Opponent | Reason |
| --- | --- | --- | --- |
| Morgoth (Melkor) | loss | Tulkas | The Valar and Morgoth are under the owner's cosmic rulings. |
| Thorondor | win | Morgoth (Melkor) | Marred his face; Morgoth is under the owner's cosmic rulings. |
| Trigon | loss | Bizarro | Trigon's intrinsic rank is the owner's cosmic ruling. |

## Keeping it current
Run `node tools/head-to-head-audit.cjs` after research merges or engine changes. Every result it flags must be in `research/option-c/head-to-head-review.json` with a reason; new genuine one-on-one results go to `research/option-c/duels.json`, a counter, or an attribute correction.
