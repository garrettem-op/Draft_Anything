# Hand-authored pools: attribute corrections (Version 2, 2026-11-30)

The Marvel, cartoon, video-game and Star Wars pools were written by hand rather than from archetype templates, so they did not get the template review the other four pools had. They were checked instead through the documented results in their research records ([option-c/HEAD_TO_HEAD_REVIEW.md](option-c/HEAD_TO_HEAD_REVIEW.md)) and the matchups the owner flagged. Three rows were wrong. Each row lists only the attributes changed. Version 1 is not changed.

| Character | Changed attributes | Why | Source |
| --- | --- | --- | --- |
| Captain America | `spd=90,agi=95,ref=98` | A super-soldier: he laps Sam Wilson round the Mall ("on your left") and catches his shield on the rebound. His Speed, Agility and Reflexes were below Black Widow's, a peak-human spy. | https://en.wikipedia.org/wiki/Steve_Rogers_(Marvel_Cinematic_Universe) |
| Black Widow | `agi=95,ref=92` | Red Room training made her a peak human, not an enhanced one: her Reflexes were rated above Captain America's. Her skill ratings are unchanged. | https://en.wikipedia.org/wiki/Natasha_Romanoff_(Marvel_Cinematic_Universe) |
| Cloud Strife | `spd=88,agi=92,str=91,end=90,tch=90,acc=84,ref=94,iq=80,clu=94,ldr=74` | Mako-enhanced, fights at SOLDIER level with the Buster Sword one-handed, and defeats Sephiroth in Final Fantasy VII and again in Advent Children (his and Sephiroth's records both say so). The row was close to an ordinary soldier's: Touch 76 and Accuracy 70 for the game's finest swordsman after Sephiroth. Reviewed proficiency raised from expert to master. | https://en.wikipedia.org/wiki/Cloud_Strife |

## Jafar re-rated and Genie Jafar added (Cartoons pool, 2026-12-23)

Owner's case (2026-12-23): the roster rates Jafar as the sorcerer of the second wish, but his ratings and record only covered the staff hypnosis and the cobra. Owner chose option B: raise the sorcerer at tier 3, level with Maleficent and Ursula, and add the genie of his third wish as a tier 4 form, level with Genie.

**Jafar (sorcerer)**: `tch 84 to 94, acc 76 to 90, ref 64 to 72, clu 58 to 72`; body ratings unchanged.
- Touch 94: as the most powerful sorcerer in the world he turns Jasmine into an hourglass prisoner and Abu into a toy, unravels Carpet, reverts Prince Ali to a street rat and walks through his own flames (Aladdin, 1992). Peers: Maleficent and Ursula 90, Elsa 97. Source: https://disney.fandom.com/wiki/Jafar.
- Accuracy 90: exiles Aladdin to a frozen wasteland and lands fire breath on him in the palace fight. Sources: https://en.wikipedia.org/wiki/Aladdin_(1992_Disney_film), https://tvtropes.org/pmwiki/pmwiki.php/Characters/AladdinAntagonists.
- Reflexes 72: catches Aladdin going for the lamp and answers at once with fire and the cobra; still not a physical fighter.
- Clutch 72 (was 58, "shaky composure"): he wins the palace fight and has the upper hand on Hercules with summoned monsters ("Hercules and the Arabian Night", 1999); he loses to tricks that play on his ego, not under pressure. Source: https://ultimatepopculture.fandom.com/wiki/Hercules_and_the_Arabian_Night.
- Measured: Battle Royale Damage fit 73.2 to 82.4 (Maleficent 85.8, Hades 81.6, Aladdin 84.6). Research move "Dark magic blasts" stays tier 3, now cited to the sorcerer feats instead of the genie wish.

**Genie Jafar** (form of Jafar; Aladdin, 1992, third wish, and The Return of Jafar, 1994): `spd +8, str +10, siz +15, lep +12, end +15, tch +5, acc +5`.
- Size and strength: he comes out of the lamp as a gigantic red genie (TV Tropes: The Return of Jafar).
- Leaping +12 and Speed +8: he hovers as a genie.
- Endurance +15: destroying his lamp is the only way to kill him (Wikipedia: The Return of Jafar).
- Touch and Accuracy +5: genie magic over a sorcerer's, shown when he splits the palace gardens into lava and knocks Genie unconscious.
- Attack profile: "Cosmic genie sorcery", tier 4, pierce .26, level with Genie's "Phenomenal cosmic power"; limit: cannot kill directly and is bound to his lamp. Source: https://en.wikipedia.org/wiki/The_Return_of_Jafar.
- Like every tier 4 surge form (Fifth Spirit Elsa, King Thor) he fights with Apex rank 1 (data/variant-abilities.js). Measured, 300 seeded duels: Genie Jafar beats the freed Genie 100% (documented: he knocks Genie unconscious in The Return of Jafar), splits with Fifth Spirit Elsa (39%) and loses to Odin (0.3%). As a lone God-tier form his surge lands only part of the time. Sorcerer Jafar: Aladdin 58%, Elsa 52%, Ursula 40%, Maleficent 9%, Genie 0%. Regression duels: tests/jafar-duels.test.cjs.

## New character: Knull (MCU pool, added 2026-12-12)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `95,88,99,70,92,99,94,90,90,92,80,88`. Compared with the existing Marvel gods: Hela `95,86,96,66,...`, Gorr (who took All-Black from him) `96,86,90,66,...`, Thanos `83,87,99,94,...`. Research record: `research/option-c/batches/claude-mcu-20261212-knull.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 95 | Flies through space under his own power; same band as Hela and Gorr. | https://marvel.fandom.com/wiki/Knull_(Earth-616) |
| Agility | 88 | Expert combatant who impaled Thor from behind mid-fight (King in Black #3); not an acrobat. | https://marvel.fandom.com/wiki/Knull_(Earth-616) |
| Strength | 99 | Power grid "Incalculable"; tore the Sentry in half (King in Black #1). | https://marvel.fandom.com/wiki/Knull_(Earth-616) |
| Size | 70 | Drawn at human scale beside Thor and the Sentry; armored and tall, not a giant. | https://en.wikipedia.org/wiki/Knull |
| Leap | 92 | Flight covers it; matched to the flying gods (Hela 96, Gorr 94) a little lower. | https://marvel.fandom.com/wiki/Knull_(Earth-616) |
| Endurance | 99 | "Virtually indestructible", regenerates, and returned after being destroyed in King in Black and Venom War. | https://marvel.fandom.com/wiki/Knull_(Earth-616) |
| Touch | 94 | Blade master with All-Black, the sword he made from a Celestial's head. | https://marvel.fandom.com/wiki/Knull_(Earth-616) |
| Accuracy | 90 | Ranged living-abyss constructs and dragons; his signature work is close-range. | https://en.wikipedia.org/wiki/Knull |
| Reflexes | 90 | Fought Thor and the Silver Surfer on even terms at first, then was caught by Thor's jaw-tearing blow and the Surfer's star. | https://marvel.fandom.com/wiki/Knull_(Earth-616) |
| Game IQ | 92 | Power grid "Super-Genius"; planned his feigned defeat of Hela in Queen in Black. Held below Thanos (98) for his recurring hubris. | https://screenrant.com/king-black-ultimate-form-knull/ |
| Clutch | 80 | Loses decisive moments to hubris: the Gorr ambush, the Enigma Force in King in Black #5, Venomworld in Queen in Black. | https://en.wikipedia.org/wiki/Queen_in_Black |
| Leadership | 88 | Commands the symbiote armies and dragons through a hive mind, but his own symbiotes rebelled and jailed him on Klyntar. | https://en.wikipedia.org/wiki/Knull |

**King in All** (form, Queen in Black 2026): `clu +10, acc +6, iq +5`. The feigned defeat that let him kill Hela is the most calculated win in his record (Clutch, Game IQ), and the God of Light's power adds a ranged light weapon (Spear of Light) to his kit (Accuracy). Source: https://en.wikipedia.org/wiki/Queen_in_Black, https://screenrant.com/king-black-ultimate-form-knull/.

## New character: Ghost Rider (Johnny Blaze) (MCU pool, added 2026-12-12)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `96,88,92,62,84,97,86,88,92,68,86,62`. Compared with Wolverine `80,86,92,54,86,99,...` (another regenerating brawler), Moon Knight `80,88,84,68,...` and Human Torch `99,82,60,52,...`. Research record: `research/option-c/batches/claude-mcu-20261212-ghost-rider.json`. The base is the original Ghost Rider, Johnny Blaze; Danny Ketch and Robbie Reyes are different hosts and would be their own roster entries.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 96 | The Hellcycle is his signature; on foot he moves far faster than a human (Heroes for Hire vol. 3 #2). | https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-616) |
| Agility | 88 | Dodged Thor's hammer (Avengers #214); a brawler, not an acrobat. | https://marvel.fandom.com/wiki/Avengers_Vol_1_214 |
| Strength | 92 | Superhuman strength from Zarathos; below Hulk-class, since the World War Hulk fight went to the Hulk. | https://www.marvel.com/characters/ghost-rider-johnny-blaze/in-comics |
| Size | 62 | 6 ft 2 in and 220 lbs as the Rider (official profile); growth to Galactus's size is a separate power, tagged under giants. | https://www.marvel.com/characters/ghost-rider-johnny-blaze/in-comics |
| Leap | 84 | Drives up any vertical surface and jumps the Hellcycle; no flight of his own. | https://en.wikipedia.org/wiki/Ghost_Rider_(Johnny_Blaze) |
| Endurance | 97 | Near-total invulnerability, no pain or fatigue, regrows limbs and skull (Ghost Rider vol. 6 #25). | https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-616) |
| Touch | 86 | Wields the hellfire chain and shotgun with skill; untrained but experienced hand-to-hand. | https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-616) |
| Accuracy | 88 | Hellfire blasts and a chain that reaches far and wraps foes; official profile lists marksmanship. | https://www.marvel.com/characters/ghost-rider-johnny-blaze/in-comics |
| Reflexes | 92 | Reacts to and dodges bullets (Ghost Rider vol. 5 #5); world-class stunt rider. | https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-616) |
| Game IQ | 68 | Occult knowledge but impulsive; says spells are not his specialty and his Thunderbolts spell backfired. | https://vengeanceunbound.blogspot.com/2015/12/thunderbolts-2013-20now.html |
| Clutch | 86 | Sacrificed himself to stop Zadkiel (Heaven's on Fire), fought his way to Hell's throne, took on Galactus. | https://en.wikipedia.org/wiki/Ghost_Rider_(Johnny_Blaze) |
| Leadership | 62 | A loner and reluctant teammate (Champions, Midnight Sons, Thunderbolts) who clashes with his brother Danny. | https://www.marvel.com/articles/comics/prepare-for-all-hells-to-break-loose-in-ghost-rider-1 |

**King of Hell** (form, Damnation 2018 to Ghost Rider: King in Black 2021): `ldr +12, iq +3`. He ruled Hell as its warden, commanded its demons and former Ghost Riders against Mephisto, and held the throne against Lilith (Leadership); running Hell's affairs and outplaying Mephisto earns a small Game IQ rise. Sources: https://www.marvel.com/articles/comics/how-johnny-blaze-became-the-king-of-hell, https://www.gamesradar.com/the-war-for-hell-ends-in-ghost-rider-king-in-black-1-spoilers.

**Zombie Ghost Rider** (form of Ghost Rider (Johnny Blaze), Marvel Zombies, Earth-2149): `iq -12, end +5`. A hunger-driven zombie who could not breach Castle Doom's defenses and charged Machine Man head-on (Game IQ down); survived decapitation (Marvel Zombies 3 #3) (Endurance up). Source: https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-2149).

### Ghost Rider forms of existing characters (2026-12-12)

- **The Punisher, Cosmic Ghost Rider** (Thanos vol. 2 #13, 2018): `spd +15, str +13, end +5, lep +12`. A Spirit of Vengeance host with the Power Cosmic: Rider strength, durability and an interstellar Hell Cycle. Source: https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666).
- **Phil Coulson, Ghost Rider (Phil Coulson)** (Agents of S.H.I.E.L.D. 4x22): `str +15, end +15, spd +10, agi +8`. Hosting the Spirit gives an ordinary agent the Rider's superhuman strength, invulnerable body and speed for one fight. Source: https://marvelcinematicuniverse.fandom.com/wiki/Spirit_of_Vengeance.
- **Damnation Ghost Rider** for Doctor Strange, Captain Marvel, Black Panther, Hawkeye and Falcon (Doctor Strange: Damnation, 2018): `str +10, end +10` each. The Spirit adds the Rider's strength and durability on top of each hero's own kit; a smaller boost than Coulson's because these heroes already start far higher. Source: https://marvel.fandom.com/wiki/Damnation.

## New character: Venom (MCU pool, added 2026-12-14)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `88,90,95,80,95,94,82,84,94,72,80,64`. Research record: `research/option-c/batches/claude-mcu-20261214-top45.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 88 | Spider-Man's speed through the symbiote, a step behind Peter in open chases. | https://en.wikipedia.org/wiki/Eddie_Brock |
| Agility | 90 | Spider-Man's agility in a bulkier body. | https://en.wikipedia.org/wiki/Eddie_Brock |
| Strength | 95 | Stronger than Spider-Man; overpowered him in their early fights (Amazing Spider-Man #300). | https://en.wikipedia.org/wiki/Eddie_Brock |
| Size | 80 | A hulking frame well above a normal man, short of giant size. | https://en.wikipedia.org/wiki/Eddie_Brock |
| Leap | 95 | Spider-Man's leaping and wall-crawling. | https://en.wikipedia.org/wiki/Eddie_Brock |
| Endurance | 94 | Regenerative healing that rebuilt him from charred bones. | https://en.wikipedia.org/wiki/Eddie_Brock |
| Touch | 82 | Tendrils, claws and webbing used with years of practice. | https://en.wikipedia.org/wiki/Eddie_Brock |
| Accuracy | 84 | Webbing and tendrils at short range. | https://en.wikipedia.org/wiki/Eddie_Brock |
| Reflexes | 94 | Spider-sense immunity lets him ambush Spider-Man; quick reactions from the symbiote. | https://en.wikipedia.org/wiki/Eddie_Brock |
| Game IQ | 72 | A reporter's mind, but rage and the symbiote's hunger cloud his plans. | https://en.wikipedia.org/wiki/Eddie_Brock |
| Clutch | 80 | Came back to kill Knull in King in Black #5. | https://en.wikipedia.org/wiki/Eddie_Brock |
| Leadership | 64 | A loner who briefly led the symbiote hive; rarely leads a team. | https://en.wikipedia.org/wiki/Eddie_Brock |

## New character: Carnage (MCU pool, added 2026-12-14)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `93,95,95,66,96,93,86,82,95,60,80,58`. Research record: `research/option-c/batches/claude-mcu-20261214-top45.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 93 | Faster than Venom in most clashes; the symbiote spawn is quicker. | https://en.wikipedia.org/wiki/Cletus_Kasady |
| Agility | 95 | Acrobatic, unpredictable killer. | https://en.wikipedia.org/wiki/Cletus_Kasady |
| Strength | 95 | Stronger than Spider-Man and Venom in many comics fights. | https://en.wikipedia.org/wiki/Cletus_Kasady |
| Size | 66 | Lean man's build. | https://en.wikipedia.org/wiki/Cletus_Kasady |
| Leap | 96 | Spider-Man-level leaps and swinging. | https://en.wikipedia.org/wiki/Cletus_Kasady |
| Endurance | 93 | Survived being torn in half by the Sentry. | https://en.wikipedia.org/wiki/Cletus_Kasady |
| Touch | 86 | Blades and axes shaped from his body. | https://en.wikipedia.org/wiki/Cletus_Kasady |
| Accuracy | 82 | Thrown blades and tendrils, wild rather than precise. | https://en.wikipedia.org/wiki/Cletus_Kasady |
| Reflexes | 95 | Spider-sense immunity; ambushes from hiding. | https://en.wikipedia.org/wiki/Cletus_Kasady |
| Game IQ | 60 | A serial killer with cunning but no long plans. | https://en.wikipedia.org/wiki/Cletus_Kasady |
| Clutch | 80 | Keeps coming back after death; Absolute Carnage plan nearly succeeded. | https://en.wikipedia.org/wiki/Cletus_Kasady |
| Leadership | 58 | Led a small "family" in Maximum Carnage, held together by fear. | https://en.wikipedia.org/wiki/Cletus_Kasady |

## New character: Red Hulk (MCU pool, added 2026-12-14)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `82,70,99,90,96,97,70,72,86,88,86,90`. Research record: `research/option-c/batches/claude-mcu-20261214-top45.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 82 | Fast for a Hulk; runs down jets in early stories. | https://en.wikipedia.org/wiki/Red_Hulk |
| Agility | 70 | Heavy brawler, more agile than the savage Hulk. | https://en.wikipedia.org/wiki/Red_Hulk |
| Strength | 99 | About 100 tons and Hulk-level blows (Marvel.com). | https://en.wikipedia.org/wiki/Red_Hulk |
| Size | 90 | Hulk-sized body, about seven feet. | https://en.wikipedia.org/wiki/Red_Hulk |
| Leap | 96 | Hulk-style leaps. | https://en.wikipedia.org/wiki/Red_Hulk |
| Endurance | 97 | Hulk-class durability plus a rapid healing factor. | https://en.wikipedia.org/wiki/Red_Hulk |
| Touch | 70 | Military combat training carried into the Hulk body. | https://en.wikipedia.org/wiki/Red_Hulk |
| Accuracy | 72 | Throws and blasts aimed with a soldier's eye. | https://en.wikipedia.org/wiki/Red_Hulk |
| Reflexes | 86 | Trained soldier's reactions. | https://en.wikipedia.org/wiki/Red_Hulk |
| Game IQ | 88 | Keeps Ross's strategic mind (Marvel.com). | https://en.wikipedia.org/wiki/Red_Hulk |
| Clutch | 86 | Killed the Abomination and stole the Power Cosmic. | https://en.wikipedia.org/wiki/Red_Hulk |
| Leadership | 90 | A career general who joined the Avengers and formed the Thunderbolts. | https://en.wikipedia.org/wiki/Red_Hulk |

## New character: Mephisto (MCU pool, added 2026-12-14)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `85,75,90,70,90,99,86,90,85,98,90,92`. Research record: `research/option-c/batches/claude-mcu-20261214-top45.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 85 | Moves at will within and outside Hell. | https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics) |
| Agility | 75 | A sorcerer more than an acrobat. | https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics) |
| Strength | 90 | Superhuman strength (Wikipedia: Mephisto, powers). | https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics) |
| Size | 70 | Shown at man size by default; size-shifting is tagged under giants. | https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics) |
| Leap | 90 | Levitates rather than leaps. | https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics) |
| Endurance | 99 | Immortal; regenerates in his domain. | https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics) |
| Touch | 86 | Precise magic and illusions. | https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics) |
| Accuracy | 90 | Hellfire and spells land on target. | https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics) |
| Reflexes | 85 | Precognition helps him react. | https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics) |
| Game IQ | 98 | Master schemer behind One More Day and the Council of Reds. | https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics) |
| Clutch | 90 | Usually wins bargains, but lost his throne to Johnny Blaze. | https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics) |
| Leadership | 92 | Rules Hell and gathered the multiversal Council of Reds. | https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics) |

## New character: Colossus (MCU pool, added 2026-12-14)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `70,66,98,80,74,98,84,64,78,74,88,70`. Research record: `research/option-c/batches/claude-mcu-20261214-top45.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 70 | Heavy steel body; strong runner but not fast. | https://en.wikipedia.org/wiki/Colossus_(character) |
| Agility | 66 | Trained X-Man, limited by his steel bulk. | https://en.wikipedia.org/wiki/Colossus_(character) |
| Strength | 98 | Superhuman strength; pushed back Cain Marko as Juggernaut. | https://en.wikipedia.org/wiki/Colossus_(character) |
| Size | 80 | 7 ft 7 in in steel form (Wikipedia: Colossus). | https://en.wikipedia.org/wiki/Colossus_(character) |
| Leap | 74 | Powerful but heavy jumps. | https://en.wikipedia.org/wiki/Colossus_(character) |
| Endurance | 98 | Organic steel resists bullets, impacts and falls. | https://en.wikipedia.org/wiki/Colossus_(character) |
| Touch | 84 | Danger Room hand-to-hand training. | https://en.wikipedia.org/wiki/Colossus_(character) |
| Accuracy | 64 | Not a ranged fighter. | https://en.wikipedia.org/wiki/Colossus_(character) |
| Reflexes | 78 | Trained team reactions. | https://en.wikipedia.org/wiki/Colossus_(character) |
| Game IQ | 74 | Thoughtful artist and X-Man, not a strategist. | https://en.wikipedia.org/wiki/Colossus_(character) |
| Clutch | 88 | Sacrificed himself to deliver the Legacy Virus cure. | https://en.wikipedia.org/wiki/Colossus_(character) |
| Leadership | 70 | Field leader at times among the X-Men. | https://en.wikipedia.org/wiki/Colossus_(character) |

## New character: Miles Morales (MCU pool, added 2026-12-14)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `94,97,85,58,96,86,88,86,96,82,84,70`. Research record: `research/option-c/batches/claude-mcu-20261214-top45.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 94 | Spider speed, close to Peter Parker. | https://en.wikipedia.org/wiki/Miles_Morales |
| Agility | 97 | Spider agility and acrobatics. | https://en.wikipedia.org/wiki/Miles_Morales |
| Strength | 85 | Spider strength, a bit below Peter's. | https://en.wikipedia.org/wiki/Miles_Morales |
| Size | 58 | A slim teenager. | https://en.wikipedia.org/wiki/Miles_Morales |
| Leap | 96 | Spider-Man leaps and swinging. | https://en.wikipedia.org/wiki/Miles_Morales |
| Endurance | 86 | Durable but recovers like a teen. | https://en.wikipedia.org/wiki/Miles_Morales |
| Touch | 88 | Venom strike and Venom-Saber in close fights. | https://en.wikipedia.org/wiki/Miles_Morales |
| Accuracy | 86 | Web-shooters and venom strikes at short range. | https://en.wikipedia.org/wiki/Miles_Morales |
| Reflexes | 96 | Spider-sense, weaker than Peter's. | https://en.wikipedia.org/wiki/Miles_Morales |
| Game IQ | 82 | Smart student who plans with the Champions. | https://en.wikipedia.org/wiki/Miles_Morales |
| Clutch | 84 | Fought on through Secret Wars and Blood Hunt. | https://en.wikipedia.org/wiki/Miles_Morales |
| Leadership | 70 | Co-founded the Champions. | https://en.wikipedia.org/wiki/Miles_Morales |

**King in Black** (Venom form, King in Black #5 2021 onward): `ldr +12, iq +5, end +3`. He rules the symbiote hive and pilots avatars through it (Leadership, Game IQ), and returns from death through his bond with the hive (Endurance). Sources: https://en.wikipedia.org/wiki/King_in_Black, https://marvel.fandom.com/wiki/Edward_Brock_(Earth-616).

## New character: Ebony Maw (MCU pool, added 2026-12-16)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `72,74,45,60,82,70,95,90,86,97,86,80`. Research record: `research/option-c/batches/claude-mcu-20261216-black-order.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 72 | Levitates rather than runs; quick to reposition but no sprinter. | https://en.wikipedia.org/wiki/Ebony_Maw |
| Agility | 74 | Not a fighter; slight and nimble but untrained. | https://en.wikipedia.org/wiki/Ebony_Maw |
| Strength | 45 | Physically weak; his force is telekinetic. | https://en.wikipedia.org/wiki/Ebony_Maw |
| Size | 60 | Slight, man-sized alien. | https://en.wikipedia.org/wiki/Ebony_Maw |
| Leap | 82 | Levitation and flight give vertical reach. | https://en.wikipedia.org/wiki/Ebony_Maw |
| Endurance | 70 | No healing factor; died outright when blown into space. | https://en.wikipedia.org/wiki/Ebony_Maw |
| Touch | 95 | Telekinesis reshapes metal and concrete with fine control. | https://en.wikipedia.org/wiki/Ebony_Maw |
| Accuracy | 90 | Pins targets precisely with debris and restraints. | https://en.wikipedia.org/wiki/Ebony_Maw |
| Reflexes | 86 | Reacts well at range, struggles up close. | https://en.wikipedia.org/wiki/Ebony_Maw |
| Game IQ | 97 | Super-genius strategist who speaks 97 languages (Marvel Database). | https://en.wikipedia.org/wiki/Ebony_Maw |
| Clutch | 86 | Captured Doctor Strange under fire in Infinity War. | https://en.wikipedia.org/wiki/Ebony_Maw |
| Leadership | 80 | The Black Order's voice and planner, not its field commander. | https://en.wikipedia.org/wiki/Ebony_Maw |

## New character: Proxima Midnight (MCU pool, added 2026-12-16)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `86,92,86,66,84,90,88,95,92,80,86,78`. Research record: `research/option-c/batches/claude-mcu-20261216-black-order.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 86 | Superhuman speed (Wikipedia). | https://en.wikipedia.org/wiki/Proxima_Midnight |
| Agility | 92 | Acrobatic spear fighter; master combatant (MCU Wiki). | https://en.wikipedia.org/wiki/Proxima_Midnight |
| Strength | 86 | Superhuman strength (Wikipedia). | https://en.wikipedia.org/wiki/Proxima_Midnight |
| Size | 66 | Tall woman's build. | https://en.wikipedia.org/wiki/Proxima_Midnight |
| Leap | 84 | Superhuman leaps in the Wakanda battle. | https://en.wikipedia.org/wiki/Proxima_Midnight |
| Endurance | 90 | Superhuman endurance and durability (Wikipedia). | https://en.wikipedia.org/wiki/Proxima_Midnight |
| Touch | 88 | Spear handling and parrying. | https://en.wikipedia.org/wiki/Proxima_Midnight |
| Accuracy | 95 | Star-forged spear homes in on its target (Wikipedia); recalled from Steve Rogers's grip. | https://en.wikipedia.org/wiki/Proxima_Midnight |
| Reflexes | 92 | Held off Black Widow and Okoye at once. | https://en.wikipedia.org/wiki/Proxima_Midnight |
| Game IQ | 80 | Trained soldier, follows Thanos's plans. | https://en.wikipedia.org/wiki/Proxima_Midnight |
| Clutch | 86 | Kept the upper hand in Wakanda until Wanda intervened. | https://en.wikipedia.org/wiki/Proxima_Midnight |
| Leadership | 78 | Leads Outriders in the Wakanda assault. | https://en.wikipedia.org/wiki/Proxima_Midnight |

## New character: Corvus Glaive (MCU pool, added 2026-12-16)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `88,90,88,70,84,94,86,88,92,84,84,86`. Research record: `research/option-c/batches/claude-mcu-20261216-black-order.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 88 | Superhuman speed; keeps up with fast flyers (Marvel.com). | https://en.wikipedia.org/wiki/Corvus_Glaive |
| Agility | 90 | Expert hand-to-hand combatant (Wikipedia). | https://en.wikipedia.org/wiki/Corvus_Glaive |
| Strength | 88 | Overpowered Captain America (Marvel.com). | https://en.wikipedia.org/wiki/Corvus_Glaive |
| Size | 70 | Lean, man-sized alien. | https://en.wikipedia.org/wiki/Corvus_Glaive |
| Leap | 84 | Superhuman agility and leaps. | https://en.wikipedia.org/wiki/Corvus_Glaive |
| Endurance | 94 | Immortality via his glaive; revived after Hyperion (Wikipedia). | https://en.wikipedia.org/wiki/Corvus_Glaive |
| Touch | 86 | Glaive mastery; blocks energy with it. | https://en.wikipedia.org/wiki/Corvus_Glaive |
| Accuracy | 88 | Pinpoint strikes, stabbed Vision twice. | https://en.wikipedia.org/wiki/Corvus_Glaive |
| Reflexes | 92 | Superhuman senses (Wikipedia). | https://en.wikipedia.org/wiki/Corvus_Glaive |
| Game IQ | 84 | Plans ambushes; leads the Order in the comics. | https://en.wikipedia.org/wiki/Corvus_Glaive |
| Clutch | 84 | Kept fighting after Black Widow wounded him. | https://en.wikipedia.org/wiki/Corvus_Glaive |
| Leadership | 86 | Leader of the Black Order in the comics. | https://en.wikipedia.org/wiki/Corvus_Glaive |

## New character: Cull Obsidian (MCU pool, added 2026-12-16)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `66,58,97,94,70,97,55,62,66,45,70,50`. Research record: `research/option-c/batches/claude-mcu-20261216-black-order.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 66 | Slower than agile foes; struggled against Iron Man and Spider-Man (Marvel.com). | https://www.marvel.com/characters/cull-obsidian/on-screen |
| Agility | 58 | Reckless, heavy brute. | https://www.marvel.com/characters/cull-obsidian/on-screen |
| Strength | 97 | Strength matching the Hulk's; tore off a Hulkbuster arm (MCU Wiki). | https://www.marvel.com/characters/cull-obsidian/on-screen |
| Size | 94 | Huge frame; 6 ft 6 in and 2,645 lb in the comics (Comic Vine). | https://www.marvel.com/characters/cull-obsidian/on-screen |
| Leap | 70 | Ground-bound heavy. | https://www.marvel.com/characters/cull-obsidian/on-screen |
| Endurance | 97 | Unbreakable skin and near-unlimited endurance (Marvel.com: Black Dwarf). | https://www.marvel.com/characters/cull-obsidian/on-screen |
| Touch | 55 | Crude hammer handling. | https://www.marvel.com/characters/cull-obsidian/on-screen |
| Accuracy | 62 | Throws the chain hammer but misses agile targets. | https://www.marvel.com/characters/cull-obsidian/on-screen |
| Reflexes | 66 | Slow reactions against fast foes. | https://www.marvel.com/characters/cull-obsidian/on-screen |
| Game IQ | 45 | The Order's blunt instrument. | https://www.marvel.com/characters/cull-obsidian/on-screen |
| Clutch | 70 | Fights on after losing a hand. | https://www.marvel.com/characters/cull-obsidian/on-screen |
| Leadership | 50 | A follower, never a leader. | https://www.marvel.com/characters/cull-obsidian/on-screen |

## New character: Dweller-in-Darkness (MCU pool, added 2027-01-01)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `76,64,97,99,78,97,72,80,72,82,86,90`. Research record: `research/option-c/batches/claude-mcu-20270101-shang-chi.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 76 | Crosses the lake of Ta Lo on the wing, but the Great Protector is faster (MCU Wiki). | https://marvelcinematicuniverse.fandom.com/wiki/Dweller-in-Darkness |
| Agility | 64 | A 250-metre body with nine trailing tentacles turns slowly. | https://marvelcinematicuniverse.fandom.com/wiki/Dweller-in-Darkness |
| Strength | 97 | Overpowers the Great Protector and holds her while he drains her (MCU Wiki). | https://marvelcinematicuniverse.fandom.com/wiki/Dweller-in-Darkness |
| Size | 99 | About 250 metres from head to tentacle tip (Computer Graphics World). | https://www.cgw.com/Press-Center/In-Focus/2021/Shang-Chi-Dragon-Beast-and-Demons.aspx |
| Leap | 78 | Massive wings carry him out of the mountain and over the lake. | https://marvelcinematicuniverse.fandom.com/wiki/Dweller-in-Darkness |
| Endurance | 97 | Shrugs off attacks and heals ordinary wounds easily (MCU Wiki). | https://marvelcinematicuniverse.fandom.com/wiki/Dweller-in-Darkness |
| Touch | 72 | Fights with claws, tentacles and hunger, not with technique. | https://marvelcinematicuniverse.fandom.com/wiki/Dweller-in-Darkness |
| Accuracy | 80 | Snatches single people and the Protector with his tentacles and claws. | https://marvelcinematicuniverse.fandom.com/wiki/Dweller-in-Darkness |
| Reflexes | 72 | Katy's arrow reached his throat before he could react. | https://marvelcinematicuniverse.fandom.com/wiki/Dweller-in-Darkness |
| Game IQ | 82 | Lured Xu Wenwu to the gate for years by speaking as his dead wife (MCU Wiki). | https://marvelcinematicuniverse.fandom.com/wiki/Dweller-in-Darkness |
| Clutch | 86 | Grows stronger with every soul, but loses his prey when struck in the throat. | https://marvelcinematicuniverse.fandom.com/wiki/Dweller-in-Darkness |
| Leadership | 90 | Leads the Soul Eaters, who bring him what they take (MCU Wiki). | https://marvelcinematicuniverse.fandom.com/wiki/Dweller-in-Darkness |

## New character: Great Protector (MCU pool, added 2027-01-01)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `86,88,93,99,90,93,80,86,86,86,90,84`. Research record: `research/option-c/batches/claude-mcu-20270101-shang-chi.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 86 | Faster in the air than the Dweller-in-Darkness (MCU Wiki). | https://marvelcinematicuniverse.fandom.com/wiki/Great_Protector |
| Agility | 88 | A long, wingless body that winds through air and water alike. | https://marvelcinematicuniverse.fandom.com/wiki/Great_Protector |
| Strength | 93 | Wrestles the Dweller with her coils and pins him with columns of water (MCU Wiki; befores & afters). | https://marvelcinematicuniverse.fandom.com/wiki/Great_Protector |
| Size | 99 | About 130 metres long with some 8,000 scales (Computer Graphics World). | https://www.cgw.com/Press-Center/In-Focus/2021/Shang-Chi-Dragon-Beast-and-Demons.aspx |
| Leap | 90 | Rises from the bottom of the lake straight into the sky. | https://marvelcinematicuniverse.fandom.com/wiki/Great_Protector |
| Endurance | 93 | Survives having most of her soul drained and fights on (MCU Wiki). | https://marvelcinematicuniverse.fandom.com/wiki/Great_Protector |
| Touch | 80 | Shapes water into solid constructs and fine bubbles of air. | https://marvelcinematicuniverse.fandom.com/wiki/Great_Protector |
| Accuracy | 86 | Guided an air bubble to the face of the drowning Shang-Chi (MCU Wiki). | https://marvelcinematicuniverse.fandom.com/wiki/Great_Protector |
| Reflexes | 86 | Quick enough to catch and carry Shang-Chi in the middle of the battle. | https://marvelcinematicuniverse.fandom.com/wiki/Great_Protector |
| Game IQ | 86 | An ancient guardian who chooses whom to trust with her power. | https://marvelcinematicuniverse.fandom.com/wiki/Great_Protector |
| Clutch | 90 | Returns to the fight after being nearly drained and helps to finish it. | https://marvelcinematicuniverse.fandom.com/wiki/Great_Protector |
| Leadership | 84 | Ta Lo has followed and honored her for thousands of years. | https://marvelcinematicuniverse.fandom.com/wiki/Great_Protector |

## New character: Dormammu (MCU pool, added 2027-01-01)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `90,78,96,99,94,99,92,90,86,92,78,92`. Research record: `research/option-c/batches/claude-mcu-20270101-dormammu-annihilus.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 90 | Flies at supersonic speed and jumps between dimensions (Marvel Database). | https://marvel.fandom.com/wiki/Dormammu_(Earth-616) |
| Agility | 78 | Strange outfought him hand to hand, so he is no acrobat (Den of Geek). | https://www.denofgeek.com/comics/doctor-strange-who-is-dormammu/ |
| Strength | 96 | Lifts well over 100 tons when he adds magic to his strength (Marvel Database). | https://marvel.fandom.com/wiki/Dormammu_(Earth-616) |
| Size | 99 | Fills the sky of the Dark Dimension in the film and grows at will in the comics. | https://marvel.fandom.com/wiki/Dormammu_(Earth-616) |
| Leap | 94 | Flies, and crosses dimensions without needing a doorway. | https://marvelcinematicuniverse.fandom.com/wiki/Dormammu |
| Endurance | 99 | Immortal and nearly invulnerable; his body re-forms after it is destroyed. | https://marvelcinematicuniverse.fandom.com/wiki/Dormammu |
| Touch | 92 | Commands the magic of a whole dimension and hands shares of it to others. | https://marvelcinematicuniverse.fandom.com/wiki/Dormammu |
| Accuracy | 90 | Killed Doctor Strange time after time in the loop, with a different attack each time. | https://marvelcinematicuniverse.fandom.com/wiki/Dormammu |
| Reflexes | 86 | Caught Strange in every loop, but was surprised by the loop itself. | https://marvelcinematicuniverse.fandom.com/wiki/Dormammu |
| Game IQ | 92 | Ruled and schemed for ages, and played Odin to a draw at cosmic chess (Den of Geek). | https://www.denofgeek.com/comics/doctor-strange-who-is-dormammu/ |
| Clutch | 78 | Gives in to the time loop, and his pride has cost him fights he was winning. | https://marvelcinematicuniverse.fandom.com/wiki/Dormammu |
| Leadership | 92 | Absolute ruler of the Dark Dimension, its Mindless Ones and his zealots. | https://marvelcinematicuniverse.fandom.com/wiki/Dormammu |

## New character: Annihilus (MCU pool, added 2027-01-01)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `84,84,92,66,92,93,84,88,86,88,84,94`. Research record: `research/option-c/batches/claude-mcu-20270101-dormammu-annihilus.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 84 | Flies at about 150 mph on his own wings (Marvel Directory). | https://marveldirectory.com/individuals/a/annihilus.htm |
| Agility | 84 | Superhuman agility and reflexes (Wikipedia). | https://en.wikipedia.org/wiki/Annihilus |
| Strength | 92 | Presses about 50 tons at his best (Marvel Directory), more with the Rod. | https://marveldirectory.com/individuals/a/annihilus.htm |
| Size | 66 | 5 ft 11 in and 200 lb (Marvel Directory; WRITEUPS). | https://marveldirectory.com/individuals/a/annihilus.htm |
| Leap | 92 | Wings that carry him through air and space. | https://en.wikipedia.org/wiki/Annihilus |
| Endurance | 93 | An armored exoskeleton that withstands vacuum and heavy blows, and a life that restarts after death. | https://en.wikipedia.org/wiki/Annihilus |
| Touch | 84 | Shapes energy and matter with the Cosmic Control Rod. | https://en.wikipedia.org/wiki/Annihilus |
| Accuracy | 88 | Long-range bolts from the Rod that disintegrate what they hit. | https://en.wikipedia.org/wiki/Annihilus |
| Reflexes | 86 | Superhuman reflexes, yet Nova reached him at the end of Annihilation. | https://en.wikipedia.org/wiki/Annihilus |
| Game IQ | 88 | Mastered the technology of the Tyannans and built an empire with it. | https://en.wikipedia.org/wiki/Annihilus |
| Clutch | 84 | Held Galactus and the Silver Surfer captive, but lost everything to Nova at the last moment. | https://en.wikipedia.org/wiki/Annihilus |
| Leadership | 94 | Leads the Annihilation Wave, a hive-minded fleet that overran whole star systems. | https://en.wikipedia.org/wiki/Annihilus |

## New character: Ben Tennyson (Toons pool, added 2027-01-02)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `84,80,80,58,80,80,78,80,82,72,90,86`. Research record: `research/option-c/batches/claude-toons-20270102-ben10.json`.

A form may move a rating by 15 at most, so Ben is rated as he fights: with the Omnitrix on his wrist and ten aliens to call on, not as an unarmed ten-year-old. Each alien then moves from there.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 84 | Rated with the Omnitrix on his wrist: XLR8 runs 500 mph, the boy himself is an ordinary runner. | https://ben10.fandom.com/wiki/Ben_Tennyson_(Classic) |
| Agility | 80 | A nimble ten-year-old who can become a wall-climber or a flyer when he needs one. | https://ben10.fandom.com/wiki/Ben_Tennyson_(Classic) |
| Strength | 80 | Borrowed from Four Arms and Diamondhead; without the watch he is as strong as any boy his age. | https://ben10.fandom.com/wiki/Ben_Tennyson_(Classic) |
| Size | 58 | About 1.42 m himself, with shapes from a few inches up to twelve feet. | https://comicvine.gamespot.com/profile/denezo/lists/ben-10-characters-heights/105622/ |
| Leap | 80 | Stinkfly, Ghostfreak and Heatblast fly, and Four Arms leaps over buildings. | https://ben10.fandom.com/wiki/Ben_Tennyson_(Classic) |
| Endurance | 80 | Takes hits well in alien form, but the watch times out and leaves him as himself. | https://ben10.fandom.com/wiki/Ben_Tennyson_(Classic) |
| Touch | 78 | Learns each new body fast and mixes them, though he often gets a different alien from the one he dialled. | https://ben10.fandom.com/wiki/Ben_Tennyson_(Classic) |
| Accuracy | 80 | Plays baseball and goalkeeper, and aims fire, crystal and slime as the aliens. | https://ben10.fandom.com/wiki/Ben_Tennyson_(Classic) |
| Reflexes | 82 | Years of fights that start without warning. | https://ben10.fandom.com/wiki/Ben_Tennyson_(Classic) |
| Game IQ | 72 | A B-plus student who wins by improvising; he is rated below the planners. | https://ben10.fandom.com/wiki/Ben_Tennyson_(Classic) |
| Clutch | 90 | Beat Vilgax several times with the watch about to run out. | https://ben10.fandom.com/wiki/Ben_Tennyson_(Classic) |
| Leadership | 86 | Led a whole alliance against the Highbreed in Alien Force. | https://ben10.fandom.com/wiki/Ben_Tennyson_(Classic) |

## New character: Timmy Turner (Toons pool, added 2027-01-02)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `56,66,30,34,50,64,56,52,68,64,86,76`. Research record: `research/option-c/batches/claude-toons-20270102-chin.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 56 | Runs from Vicky and Francis for a living, and is still ten years old. | https://thefairlyoddparents.fandom.com/wiki/Timmy_Turner |
| Agility | 66 | Skateboards, dodges and squirms out of trouble. | https://thefairlyoddparents.fandom.com/wiki/Timmy_Turner |
| Strength | 30 | Weak for his age; the bullies of Dimmsdale prove it weekly. | https://thefairlyoddparents.fandom.com/wiki/Timmy_Turner |
| Size | 34 | 4 ft 2 in and 60 pounds. | https://thefairlyoddparents.fandom.com/wiki/Timmy_Turner |
| Leap | 50 | An ordinary jump; anything higher is a wish. | https://thefairlyoddparents.fandom.com/wiki/Timmy_Turner |
| Endurance | 64 | Keeps going after every punishment the show can think of. | https://thefairlyoddparents.fandom.com/wiki/Timmy_Turner |
| Touch | 56 | Good with game pads and comic books, clumsy with the rest. | https://thefairlyoddparents.fandom.com/wiki/Timmy_Turner |
| Accuracy | 52 | Average aim. | https://thefairlyoddparents.fandom.com/wiki/Timmy_Turner |
| Reflexes | 68 | Years of ambushes by Vicky and Francis. | https://thefairlyoddparents.fandom.com/wiki/Timmy_Turner |
| Game IQ | 64 | Poor marks, but he talks his way out of the wishes he got wrong. | https://thefairlyoddparents.fandom.com/wiki/Timmy_Turner |
| Clutch | 86 | Plays the song that turns the Darkness, with the world at stake (Wishology). | https://thefairlyoddparents.fandom.com/wiki/Timmy_Turner |
| Leadership | 76 | Leads fairies, friends and a whole resistance when he has to. | https://thefairlyoddparents.fandom.com/wiki/Timmy_Turner |

## New character: Cosmo (Toons pool, added 2027-01-02)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `80,76,76,30,92,92,84,58,60,14,72,32`. Research record: `research/option-c/batches/claude-toons-20270102-chin.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 80 | Poofs anywhere in an instant, planets included. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Agility | 76 | Floats and turns into anything small. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Strength | 76 | Came back buff to beat up Mr. Crocker; without magic he is puny. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Size | 30 | About as tall as a human child. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Leap | 92 | Floats, with or without his wand. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Endurance | 92 | Blown up, flattened and stretched in most episodes, and heals himself. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Touch | 84 | Wishes of planet size from one flick of the wand. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Accuracy | 58 | Misses, mishears and hits the wrong thing. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Reflexes | 60 | Notices trouble once it has arrived. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Game IQ | 14 | The dimmest fairy in Fairy World. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Clutch | 72 | Luck carries him when it matters. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Leadership | 32 | Nobody should follow him, and Wanda says so. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |

## New character: Wanda (Toons pool, added 2027-01-02)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `80,76,74,30,92,88,90,86,80,90,86,80`. Research record: `research/option-c/batches/claude-toons-20270102-chin.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 80 | Poofs anywhere in an instant. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Agility | 76 | Floats and turns into anything small. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Strength | 74 | Magic lifts what her arms do not; she helped pull the metal casing off Earth. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Size | 30 | About as tall as a human child. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Leap | 92 | Floats, with or without her wand. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Endurance | 88 | Survives the same accidents as Cosmo and heals herself. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Touch | 90 | Exact with her magic. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Accuracy | 86 | Hits what she means to hit. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Reflexes | 80 | Sees the disaster coming and says so. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Game IQ | 90 | The brains of the family, who tricks even Jorgen. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Clutch | 86 | Keeps her head when a wish goes wrong. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |
| Leadership | 80 | Keeps both Timmy and Cosmo more or less in line. | https://fairlyoddparents.fandom.com/wiki/Fairy_Magic |

## New character: The Crimson Chin (Toons pool, added 2027-01-02)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `88,84,98,76,94,94,72,84,84,60,84,84`. Research record: `research/option-c/batches/claude-toons-20270102-chin.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 88 | Flies across Chincinnati faster than its trains. | https://featuredanimation.com/crimson-chin |
| Agility | 84 | Quick for a man built round a chin. | https://featuredanimation.com/crimson-chin |
| Strength | 98 | Lifts cars, boats, planes and trains. | https://featuredanimation.com/crimson-chin |
| Size | 76 | A head taller than the people he saves, chin not counted. | https://featuredanimation.com/crimson-chin |
| Leap | 94 | Flies. | https://featuredanimation.com/crimson-chin |
| Endurance | 94 | Bullets and buildings bounce off him. | https://featuredanimation.com/crimson-chin |
| Touch | 72 | Everything is solved with the chin. | https://featuredanimation.com/crimson-chin |
| Accuracy | 84 | Laser eyes that hit what he looks at. | https://featuredanimation.com/crimson-chin |
| Reflexes | 84 | Hears trouble across the city. | https://featuredanimation.com/crimson-chin |
| Game IQ | 60 | Brave, loud and not quick on the uptake. | https://featuredanimation.com/crimson-chin |
| Clutch | 84 | Comes back from every cliffhanger. | https://featuredanimation.com/crimson-chin |
| Leadership | 84 | The hero the whole city and his sidekick look up to. | https://featuredanimation.com/crimson-chin |

## New character: Mermaid Man (Toons pool, added 2027-01-02)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `42,44,72,66,40,76,68,60,46,26,76,70`. Research record: `research/option-c/batches/claude-toons-20270102-chin.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 42 | Shuffles along in slippers between naps. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Agility | 44 | Stiff from decades in a retirement home. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Strength | 72 | Still strong when he remembers that he is a hero. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Size | 66 | 5 ft 9 in and heavy round the middle. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Leap | 40 | Hard to get out of his chair. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Endurance | 76 | Old, and has outlasted every villain he ever fought. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Touch | 68 | The belt has a small dial and he has large fingers. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Accuracy | 60 | Hits things, not always the right ones. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Reflexes | 46 | Needs a moment to work out where he is. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Game IQ | 26 | Forgets what he was doing in the middle of doing it. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Clutch | 76 | The word "evil" wakes him up every time. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Leadership | 70 | Leader of a whole league, and SpongeBob's idol. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |

## New character: Barnacle Boy (Toons pool, added 2027-01-02)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `52,54,60,56,46,70,68,74,60,68,68,46`. Research record: `research/option-c/batches/claude-toons-20270102-chin.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 52 | Faster than Mermaid Man, which is not saying much. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Agility | 54 | Stiff, but still a trained hero. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Strength | 60 | Can carry his partner out of trouble. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Size | 56 | 5 ft 6 in and wiry. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Leap | 46 | Old knees. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Endurance | 70 | Has survived a career as the one who gets hit first. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Touch | 68 | Steady hands for driving and dials. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Accuracy | 74 | Aims with his eyes, literally. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Reflexes | 60 | Awake, unlike his partner. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Game IQ | 68 | The one of the two who knows what is going on. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Clutch | 68 | Loses heart, and his temper, when nobody takes him seriously. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |
| Leadership | 46 | A sidekick all his life, and bitter about it. | https://en.wikipedia.org/wiki/Mermaid_Man_and_Barnacle_Boy |

## New character: Ice Climbers (Games pool, added 2027-01-02)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `66,80,66,36,92,76,76,66,78,62,82,64`. Research record: `research/option-c/batches/claude-games-20270102-chin.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 66 | Quick on ice and loose snow. | https://en.wikipedia.org/wiki/Ice_Climber |
| Agility | 80 | Climb thirty-two mountains by jumping from ledge to ledge. | https://en.wikipedia.org/wiki/Ice_Climber |
| Strength | 66 | One small mallet each, swung in time. | https://en.wikipedia.org/wiki/Ice_Climber |
| Size | 36 | Two children-sized climbers. | https://en.wikipedia.org/wiki/Ice_Climber |
| Leap | 92 | Jumping is the whole of their game. | https://en.wikipedia.org/wiki/Ice_Climber |
| Endurance | 76 | Climb mountain after mountain without rest. | https://en.wikipedia.org/wiki/Ice_Climber |
| Touch | 76 | The mallets do fine work on ice blocks. | https://en.wikipedia.org/wiki/Ice_Climber |
| Accuracy | 66 | Ice shots slide where the ground takes them. | https://en.wikipedia.org/wiki/Ice_Climber |
| Reflexes | 78 | Swing together to the frame. | https://en.wikipedia.org/wiki/Ice_Climber |
| Game IQ | 62 | Simple plan, perfectly carried out. | https://en.wikipedia.org/wiki/Ice_Climber |
| Clutch | 82 | The last jump to the condor is their best. | https://en.wikipedia.org/wiki/Ice_Climber |
| Leadership | 64 | Popo leads and Nana is half a step behind. | https://en.wikipedia.org/wiki/Ice_Climber |

## New character: Roy (Games pool, added 2027-01-02)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `72,82,76,56,72,82,80,84,86,86,92,93`. Research record: `research/option-c/batches/claude-games-20270102-chin.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 72 | Runs faster than Marth in Smash. | https://fireemblemwiki.org/wiki/Roy |
| Agility | 82 | Light on his feet with a blade in hand. | https://fireemblemwiki.org/wiki/Roy |
| Strength | 76 | Hits hardest close to the hilt. | https://fireemblemwiki.org/wiki/Roy |
| Size | 56 | About 1.60 m and fifteen years old. | https://fireemblemwiki.org/wiki/Roy |
| Leap | 72 | Good jump, nothing special. | https://fireemblemwiki.org/wiki/Roy |
| Endurance | 82 | Fights through a continental war at fifteen. | https://fireemblemwiki.org/wiki/Roy |
| Touch | 80 | Fine sword control. | https://fireemblemwiki.org/wiki/Roy |
| Accuracy | 84 | Lands the sweet spot. | https://fireemblemwiki.org/wiki/Roy |
| Reflexes | 86 | Counters attacks before they land. | https://fireemblemwiki.org/wiki/Roy |
| Game IQ | 86 | Trained by the strategist Cecilia, and plans the campaign. | https://fireemblemwiki.org/wiki/Roy |
| Clutch | 92 | Holds the Flare Blade until the last moment. | https://fireemblemwiki.org/wiki/Roy |
| Leadership | 93 | General of the Lycian army at fifteen, and later of Etruria's. | https://fireemblemwiki.org/wiki/Roy |

## New character: Slippy Toad (Games pool, added 2027-01-02)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `58,66,50,48,78,70,92,62,62,93,64,56`. Research record: `research/option-c/batches/claude-games-20270102-chin.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 58 | Short legs, quick hands. | https://www.starfox-online.net/characters/star-fox/slippy.html |
| Agility | 66 | A frog's build, a mechanic's habits. | https://www.starfox-online.net/characters/star-fox/slippy.html |
| Strength | 50 | Lifts engines with a crane. | https://www.starfox-online.net/characters/star-fox/slippy.html |
| Size | 48 | 1.67 m and 65 kg. | https://www.starfox-online.net/characters/star-fox/slippy.html |
| Leap | 78 | A frog, after all. | https://www.starfox-online.net/characters/star-fox/slippy.html |
| Endurance | 70 | Shot down often and always back. | https://www.starfox-online.net/characters/star-fox/slippy.html |
| Touch | 92 | Builds tanks and submarines by himself. | https://www.starfox-online.net/characters/star-fox/slippy.html |
| Accuracy | 62 | Hits targets, then asks Fox for help. | https://www.starfox-online.net/characters/star-fox/slippy.html |
| Reflexes | 62 | Notices the enemy once he is being chased. | https://www.starfox-online.net/characters/star-fox/slippy.html |
| Game IQ | 93 | Designs the Landmaster, the Blue-Marine and the team's gear. | https://www.starfox-online.net/characters/star-fox/slippy.html |
| Clutch | 64 | Panics, then repairs the ship. | https://www.starfox-online.net/characters/star-fox/slippy.html |
| Leadership | 56 | Follows Fox and gives advice nobody asked for. | https://www.starfox-online.net/characters/star-fox/slippy.html |

## New character: Peppy Hare (Games pool, added 2027-01-02)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `64,70,54,52,78,76,82,86,82,90,90,87`. Research record: `research/option-c/batches/claude-games-20270102-chin.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 64 | Forty-one, and still quick. | https://www.starfox-online.net/characters/star-fox/peppy.html |
| Agility | 70 | A hare with decades of training. | https://www.starfox-online.net/characters/star-fox/peppy.html |
| Strength | 54 | Not a brawler. | https://www.starfox-online.net/characters/star-fox/peppy.html |
| Size | 52 | 1.70 m and 71 kg. | https://www.starfox-online.net/characters/star-fox/peppy.html |
| Leap | 78 | Long hare legs. | https://www.starfox-online.net/characters/star-fox/peppy.html |
| Endurance | 76 | Came home from Venom alone. | https://www.starfox-online.net/characters/star-fox/peppy.html |
| Touch | 82 | Steady hands on a stick. | https://www.starfox-online.net/characters/star-fox/peppy.html |
| Accuracy | 86 | Ace pilot of the first team. | https://www.starfox-online.net/characters/star-fox/peppy.html |
| Reflexes | 82 | Sees the shot before Fox does. | https://www.starfox-online.net/characters/star-fox/peppy.html |
| Game IQ | 90 | Knows every trick in the book because he wrote it. | https://www.starfox-online.net/characters/star-fox/peppy.html |
| Clutch | 90 | Put the Great Fox between the galaxy and its end. | https://www.starfox-online.net/characters/star-fox/peppy.html |
| Leadership | 87 | Mentor of the team and later General of Corneria. | https://www.starfox-online.net/characters/star-fox/peppy.html |

## New character: Dash Rendar (Star Wars pool, added 2027-01-02)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `76,82,67,66,78,84,86,92,90,84,91,64`. Research record: `research/option-c/batches/claude-starwars-20270102-chin.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 76 | Runs, rolls and strafes through ten missions. | https://en.wikipedia.org/wiki/Star_Wars:_Shadows_of_the_Empire_(video_game) |
| Agility | 82 | Jetpack or not, always moving. | https://en.wikipedia.org/wiki/Star_Wars:_Shadows_of_the_Empire_(video_game) |
| Strength | 67 | Strong enough for a fist fight. | https://en.wikipedia.org/wiki/Star_Wars:_Shadows_of_the_Empire_(video_game) |
| Size | 66 | Tall and lean. | https://en.wikipedia.org/wiki/Star_Wars:_Shadows_of_the_Empire_(video_game) |
| Leap | 78 | Jetpack and a good jump. | https://en.wikipedia.org/wiki/Star_Wars:_Shadows_of_the_Empire_(video_game) |
| Endurance | 84 | Fights through sewers, scrapyards and a palace without a break. | https://en.wikipedia.org/wiki/Star_Wars:_Shadows_of_the_Empire_(video_game) |
| Touch | 86 | Flies and repairs the Outrider himself. | https://en.wikipedia.org/wiki/Star_Wars:_Shadows_of_the_Empire_(video_game) |
| Accuracy | 92 | Beats walkers and bounty hunters with a hand blaster. | https://en.wikipedia.org/wiki/Star_Wars:_Shadows_of_the_Empire_(video_game) |
| Reflexes | 90 | Out-flies and out-draws the best. | https://en.wikipedia.org/wiki/Star_Wars:_Shadows_of_the_Empire_(video_game) |
| Game IQ | 84 | Carida academy, before he was thrown out. | https://en.wikipedia.org/wiki/Star_Wars:_Shadows_of_the_Empire_(video_game) |
| Clutch | 91 | Brings down the Skyhook's core and gets out. | https://en.wikipedia.org/wiki/Star_Wars:_Shadows_of_the_Empire_(video_game) |
| Leadership | 64 | Works alone with a droid who insults him. | https://en.wikipedia.org/wiki/Star_Wars:_Shadows_of_the_Empire_(video_game) |

## New character: Aldrich Killian (MCU pool, added 2027-01-02)

Order: spd agi str siz lep end tch acc ref iq clu ldr = `56,60,58,60,54,64,80,62,62,95,72,86`. Research record: `research/option-c/batches/claude-mcu-20270102-chin.json`.

| Attribute | Rating | Why | Source |
| --- | --- | --- | --- |
| Speed | 56 | An ordinary man in a suit. | https://marvelcinematicuniverse.fandom.com/wiki/Aldrich_Killian |
| Agility | 60 | Walked with a cane for years. | https://marvelcinematicuniverse.fandom.com/wiki/Aldrich_Killian |
| Strength | 58 | Average. | https://marvelcinematicuniverse.fandom.com/wiki/Aldrich_Killian |
| Size | 60 | A man of average build. | https://marvelcinematicuniverse.fandom.com/wiki/Aldrich_Killian |
| Leap | 54 | An ordinary jump. | https://marvelcinematicuniverse.fandom.com/wiki/Aldrich_Killian |
| Endurance | 64 | Came through years of illness and one night on a roof. | https://marvelcinematicuniverse.fandom.com/wiki/Aldrich_Killian |
| Touch | 80 | Careful scientist's hands. | https://marvelcinematicuniverse.fandom.com/wiki/Aldrich_Killian |
| Accuracy | 62 | Average shot. | https://marvelcinematicuniverse.fandom.com/wiki/Aldrich_Killian |
| Reflexes | 62 | Average. | https://marvelcinematicuniverse.fandom.com/wiki/Aldrich_Killian |
| Game IQ | 95 | Founder of a think tank and the brain of a worldwide deception. | https://marvelcinematicuniverse.fandom.com/wiki/Aldrich_Killian |
| Clutch | 72 | Waits thirteen years for his moment. | https://marvelcinematicuniverse.fandom.com/wiki/Aldrich_Killian |
| Leadership | 86 | Runs A.I.M., an army of soldiers and a false terrorist. | https://marvelcinematicuniverse.fandom.com/wiki/Aldrich_Killian |
