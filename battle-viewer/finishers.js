/* Battle Viewer: who finishes a fight how.
 *
 * Presentation only: the engine has already decided who is knocked out and when. When the one who lands the
 * knockout has a line here, the viewer acts out that finisher (finisher-acts.js) instead of the usual close-up.
 *
 *   identity [> opponent, opponent] | Title | act option option="with spaces" ... | @ source or note
 *
 * identity   pool:Name, or pool:Base|Form. A form without a line of its own finishes like its base.
 * opponent   only against these: names as the roster has them, or `god`, which is the game's own God tier plus
 *            Dormammu and every Celestial. A line for the opponent at hand beats the ordinary one.
 * options    word (= 1), key=value, key=12, key=#aabbcc. Each act says which it knows.
 *            silent: says nothing at the end, because the owner asked for that. Everybody else needs a say=.
 * Several lines for the same identity and opponent take turns.
 *
 * Tone: a cartoon. No blood, and nobody stays in pieces. (GMAN) marks a finisher designed by the game's owner:
 * keep those the way they were described.
 */
(function (root) {
  'use strict';
  const LINES = `
// The owner's own designs
starwars:Darth Vader | Force Choke | choke color=#ff4b4b say="I find your lack of faith disturbing." | @ (GMAN) Star Wars (1977)
starwars:Obi-Wan Kenobi | The High Ground | highground color=#58b8ff say="I have the high ground!" | @ (GMAN) Revenge of the Sith (2005)
starwars:Luke Skywalker | Mercy | mercy color=#5dff7a drift=sparks say="I am a Jedi, like my father before me." | @ (GMAN) Return of the Jedi (1983)
mcu:Doctor Strange | Portal Shove | portal color=#ffb347 drift=runes say="Mind the gap, $foe." | @ (GMAN) https://comicbook.com/marvel/news/avengers-infinity-war-doctor-strange-spells-used
mcu:Doctor Strange > god | I've Come to Bargain | timeloop | @ (GMAN) Doctor Strange (2016)
mcu:Captain America | I Can Do This All Day | allday say="I can do this all day." | @ (GMAN) Captain America: The First Avenger (2011)
mcu:Falcon|Captain America (Sam Wilson) | I Can Do This All Day | allday say="The only power I have is that I believe we can do better." | @ (GMAN) same finisher, new shield
mcu:Thanos|Infinity Gauntlet Thanos | The Snap | dust say="I am inevitable." | @ (GMAN) Avengers: Endgame (2019)
dc:Batman | I Am the Night | smokebomb say="I am the night." | @ (GMAN) Batman: The Animated Series; he does not kill
dc:Superman | Lost in Orbit | orbit say="Stay out of trouble." drift=stars | @ (GMAN) he does not kill either
games:Pikachu | Thunder | zap sky say="Pika, pika... CHUUU!" color=#ffe45c | @ (GMAN) https://www.ssbwiki.com/Thunder
pokemon:Pikachu | Thunder | zap sky say="Pikaaa... CHUUU!" color=#ffe45c | @ (GMAN) https://www.ssbwiki.com/Thunder
games:Link | Bomb Juggle | linkbomb drift=leaves say="Hyaaah!" | @ (GMAN) The Legend of Zelda
games:Master Chief | BXR | bxr say="I need a weapon. Never mind." | @ (GMAN) https://www.halopedia.org/BXR
games:Ryu | Hadouken | beam pose=palm color=#58b8ff size=1.25 say="Hadouken!" | @ (GMAN) Street Fighter
mcu:Iron Man | Rocket Rain | airstrike obj=missile fly say="And I... am... Iron Man." | @ (GMAN) Iron Man (2008)
actionmovies:Neo | Bullet Time | leanback say="My turn." | @ (GMAN) The Matrix (1999)
anime:Goku | Kamehameha | beam pose=palm color=#58c8ff size=1.4 long say="Kaaa... meee... haaa... meee... HAAA!" | @ (GMAN) https://tvtropes.org/pmwiki/pmwiki.php/Main/Fatality
mcu:Spider-Man | Web Swing | webswing say="Just your friendly neighborhood Spider-Man." | @ (GMAN) Spider-Man
mcu:Wolverine | Berserker Barrage | claws color=#eef4ff word=SNIKT! say="I'm the best there is at what I do." | @ (GMAN) Marvel vs. Capcom
mcu:Black Panther | Vibranium Somersaults | claws flips color=#eef4ff glow=#a678ff say="Wakanda forever!" | @ (GMAN) Black Panther (2018)
mcu:Thor | God of Thunder | mjolnir say="I am the God of Thunder!" | @ (GMAN) Thor (2011)
lotr:Gandalf | You Shall Not Pass | pit staff say="You shall not pass!" | @ (GMAN) The Fellowship of the Ring (2001)
lotr:Gollum (Sméagol) | My Precious | leaper say="My precious!" | @ (GMAN) The Return of the King (2003)
starwars:Darth Maul | Double-Bladed Spin | sabermill color=#ff4b4b drift=embers say="At last we will have revenge." | @ (GMAN) The Phantom Menace (1999)
mcu:Deadpool | Fourth Wall Break | fourthwall say="You are still watching, right?" | @ (GMAN) Deadpool (2016)
games:Sonic the Hedgehog | Spin Dash | spindash drift=rings say="You're too slow!" | @ (GMAN) Sonic the Hedgehog 2
games:Sonic the Hedgehog | Spring Ricochet | spindash spring word="BOUNCE!" drift=rings say="Gotta go fast!" | @ (GMAN) https://www.ssbwiki.com/Spring_Jump

// Those who bend reality (GMAN: special animations for all of them, not only the ones he named)
mcu:Scarlet Witch|House of M Scarlet Witch | No More | nomore color=#ff3b5a drift=petals say="No more $foe." | @ (GMAN) House of M (2005) #7
mcu:Scarlet Witch|Darkhold Scarlet Witch | Page of the Darkhold | glassworld color=#ff3b5a say="This is not your world. It is mine." | @ (GMAN) Doctor Strange in the Multiverse of Madness (2022)
mcu:Scarlet Witch|Scarlet Witch of Wundagore | Chaos Puppet | puppet color=#ff3b5a drift=runes say="You took everything from me." | @ (GMAN) Scarlet Witch
mcu:Loki|God of Stories Loki | The End | rewrite color=#46c47a drift=pages say="Every tale has an end. This is yours." | @ (GMAN) Loki: Agent of Asgard
mcu:Loki|God of Stories Loki (TVA) | Turn the Page | rewrite time color=#46c47a drift=runes say="For you. For all of us." | @ (GMAN) Loki (2021), season 2
dc:Anti-Monitor | Antimatter Wave | antimatter color=#ff4a5a say="Worlds will die." | @ (GMAN) Crisis on Infinite Earths (1985)
dc:Perpetua | Unmade | blackhole color=#c98bff say="I made this. I can unmake it." | @ (GMAN) Justice League (2018)
dc:Dream of the Endless | A Handful of Sand | dreamfall say="You are already dreaming." | @ (GMAN) The Sandman
dc:Death of the Endless | The Sound of Her Wings | wings say="It's time to go." drift=feathers | @ (GMAN) The Sandman (1989) #8
dc:Mister Mxyzptlk | Fifth-Dimensional Prank | whim color=#ff8a2a say="Kltpzyxm!" | @ DC Comics
dc:Joker|Emperor Joker | Emperor's New Joke | eraser say="Now THAT needs a rewrite!" | @ Superman: Emperor Joker (2000)
dc:Doctor Manhattan | Taken Apart | atoms color=#58b8ff say="I can see every atom of you." | @ Watchmen
dc:The Flash (Wally West)|Doctor Manhattan-Powered Wally | Rewound | ages color=#58b8ff drift=atoms say="I can see every second you have left." | @ Flash Forward (2019)
dc:The Flash (Wally West)|Mobius Chair Wally West | Seen It Already | chess color=#ffd23f say="I have seen this move." | @ Flash Forward (2019)
dc:Lucifer Morningstar | A Creation of His Own | snowglobe color=#ffe08a say="Welcome to my creation." | @ Lucifer
dc:Batman|The Darkest Knight | Dark Multiverse | otherselves color=#ff3b2a say="Every you, all at once." | @ Dark Nights: Death Metal (2020)
dc:Raven|The Unkindness | The Unkindness | upsidedown color=#8d6bff drift=feathers say="Azarath... Metrion... Zinthos!" | @ DC Comics
dc:The Flash (Barry Allen)|Black Racer Barry Allen | The Black Racer | wings say="Your race is run." drift=skulls | @ Justice League (2011), Darkseid War
mcu:Thanos|Heart of the Universe Thanos | Heart of the Universe | snowglobe color=#ffd23f say="Everything is mine to hold." | @ Marvel Universe: The End (2003)
mcu:Black Panther|Black Panther with Infinity Gauntlet | Infinity Gambit | dust stones color=#a678ff drift=gems say="Six stones. One king." | @ New Avengers (2013)
mcu:Jean Grey|White Phoenix of the Crown | White Hot Room | atoms color=#ffffff say="This universe needs pruning." | @ New X-Men (2001)
mcu:Doctor Doom|God Emperor Doom | A Pawn of Doom | chess color=#5dff7a say="Doom moves. You fall." | @ Secret Wars (2015)
mcu:Doctor Doom|Beyonder-Powered Doom | Beyond | switchoff say="Doom has seen enough." drift=planets | @ Secret Wars (1984)
mcu:Franklin Richards | Let's Pretend | bubbles color=#58b8ff say="Bubbles!" | @ Fantastic Four
mcu:Thor|Rune King Thor | The Cycle Ends | ages color=#9fe8ff say="The cycle ends." | @ Thor (1998), Ragnarok
mcu:Arishem the Judge | Judgement | antimatter color=#ff5a4b drift=stones say="You have been judged." | @ Eternals (2021)
mcu:Sersi | Transmutation | transmute drift=petals say="There. Much softer now." | @ Eternals (2021)
games:Bowser|Dreamy Bowser | Bad Dream | dreamfall color=#ff8fe0 say="Sweet dreams! GWAHAHA!" | @ Mario & Luigi: Dream Team
invincible:Angstrom Levy | Every Other You | otherselves color=#5dff9a say="Meet yourself." | @ Invincible
invincible:Green Ghost | Phased Out | vanish color=#5dff7a say="Now you see me. Now you don't see you." | @ Invincible
invincible:Darkwing II | The Shadowverse | portal color=#6a4aa8 say="I know a shortcut through the dark." | @ Invincible

mcu:Doctor Strange|Strange Supreme | Mirror Dimension | kaleidoscope color=#c58bff drift=eyes say="I can fix this. I can fix all of it." | @ What If...? (2021)
mcu:Doctor Strange|God of Magic Strange | Mirror Dimension | kaleidoscope color=#ffe08a drift=leaves say="The World Tree answers to me." | @ Doctor Strange (2018)
mcu:Kaecilius | Mirror Dimension | kaleidoscope color=#c98bff say="Time is the real enemy." | @ Doctor Strange (2016)
mcu:The Ancient One | Folded City | paper color=#ffb347 drift=runes sky=#2a1a3a say="Open your eye." | @ Doctor Strange (2016)
dc:Circe | Beast Spell | whim color=#5dff9a say="Much more honest." | @ Wonder Woman
invincible:Atom Eve | Matter Reshaped | transmute into=candy color=#ff5ca8 word=POOF! drift=atoms say="Pink atoms, please rearrange." | @ Invincible
toons:Bugs Bunny > Daffy Duck, Elmer Fudd | Duck Amuck | eraser say="Ain't I a stinker?" | @ Duck Amuck (1953)
toons:Mickey Mouse|Sorcerer's Apprentice Mickey | Sorcerer's Apprentice | engulf color=#3a7ae0 word=SLOSH! drift=stars sky=#0a0a2e aura=#8fd0ff say="Brooms! Buckets! Everybody, march!" | @ Fantasia (1940)
toons:White Diamond | Under Her Control | puppet color=#ffffff say="Much better, Starlight." | @ Steven Universe: Change Your Mind (2019)
toons:Jafar|Genie Jafar | Absolute Power | snowglobe color=#ff4a3a say="Itty bitty living space!" | @ Aladdin (1992)

// Only against one another
starwars:Darth Vader > Obi-Wan Kenobi | Empty Robes | vanish color=#ff4b4b | @ Star Wars (1977)
mcu:Iron Man > Thanos | And I Am Iron Man | dust say="And I... am... Iron Man." color=#ffd23f stones | @ Avengers: Endgame (2019)
mcu:Hulk > god, Loki | Puny God | flail say="Puny god." | @ The Avengers (2012)
lotr:Gandalf > Durin's Bane | You Shall Not Pass | pit staff fire say="You shall not pass!" | @ The Fellowship of the Ring (2001)
lotr:Éowyn > Witch-king of Angmar | I Am No Man | iai color=#dfe7f2 say="I am no man!" | @ The Return of the King (2003)
lotr:Bard the Bowman > Smaug | The Black Arrow | shoot one color=#2a2a34 say="Black arrow! Go now and speed well!" | @ The Hobbit
harrypotter:Harry Potter > Lord Voldemort | Priori Incantatem | clash color=#ff5a4b foe=#5dff7a say="Expelliarmus!" | @ Deathly Hallows - Part 2 (2011)
starwars:Rey > Emperor Palpatine | All the Jedi | clash color=#58b8ff foe=#c9b6ff say="And I... am all the Jedi." | @ The Rise of Skywalker (2019)
actionmovies:T-800 (Terminator 2) > T-1000 | Hasta la Vista, Baby | shatter shot say="Hasta la vista, baby." | @ Terminator 2: Judgment Day (1991)
starwars:Mace Windu > Emperor Palpatine | Under Arrest | clash color=#a65cff foe=#c9b6ff say="You are under arrest." | @ Revenge of the Sith (2005)
actionmovies:Ellen Ripley > Xenomorph Queen | Out the Airlock | pit say="Get away from her!" | @ Aliens (1986)
toons:Simba > Scar | Off Pride Rock | pit fire | @ The Lion King (1994)

// Mortal Kombat
games:Scorpion | Get Over Here | spear say="GET OVER HERE!" | @ https://kotaku.com/the-12-best-mortal-kombat-fatalities-ever-list-ranked-mk1-mk2-2000694392
games:Scorpion | Toasty | toasty skull color=#ff9a3c word="TOASTY!" | @ https://www.denofgeek.com/games/mortal-kombat-fatalities/
games:Sub-Zero | Deep Freeze | shatter kick say="This is where you freeze." | @ https://www.gamespot.com/gallery/30-years-of-mortal-kombats-best-and-worst-fatalities/2900-4371/
games:Raiden (MK) | Electrocution | zap color=#a8dcff drift=sparks sky=#0a142e say="You have been warned. Thunder takes you." | @ https://mortalkombat.fandom.com/wiki/Raiden
games:Liu Kang | Dragon Bite | chomp kind=dragon color=#d6452a size=1.15 self drift=embers say="Waaaaa-CHAAA!" | @ https://mortalkombat.fandom.com/wiki/Liu_Kang
games:Liu Kang|Fire God Liu Kang | Double Dragon | chomp kind=dragon color=#ff8a2a size=1.35 drift=runes aura=#ff8a2a say="I am the keeper of time. Yours is up." | @ https://mortalkombat.fandom.com/wiki/Liu_Kang
games:Johnny Cage | And the Winner Is | rush fists sign color=#8dff6a say="And the winner is..." | @ https://mortalkombat.fandom.com/wiki/Johnny_Cage
games:Kitana | Kiss of Death | puff say="You will learn respect, in Edenia." | @ https://mortalkombat.fandom.com/wiki/Kitana
games:Kitana | Fan Slice | iai neck color=#58b8ff | @ https://mortalkombat.fandom.com/wiki/Kitana
games:Kano | Heart Rip | heart say="That's a beauty! Mine now." | @ https://mortalkombat.fandom.com/wiki/Kano
games:Kano | Eye Laser | beam from=eyes color=#ff3b2a | @ https://mortalkombat.fandom.com/wiki/Kano
games:Sonya Blade | Kiss of Fire | kiss fire color=#ff5ca8 say="Mwah. Special Forces sends love." | @ https://mortalkombat.fandom.com/wiki/Sonya_Blade
games:Jax | Giant Stomp | squash obj=boot size=1.3 self word=STOMP! say="Gotcha! That's gonna leave a print." | @ https://mortalkombat.fandom.com/wiki/Jax_Briggs
games:Shang Tsung | Soul Steal | souls color=#5dff7a say="Your soul is mine!" | @ https://mortalkombat.fandom.com/wiki/Shang_Tsung
games:Goro | Four-Arm Pull | pieces word=POP! say="Nobody beats a Shokan prince!" | @ https://mortalkombat.fandom.com/wiki/Goro
games:Shao Kahn | Hammered Home | plant color=#8d95a3 say="It's official: you suck!" drift=skulls end=laugh | @ https://mortalkombat.fandom.com/wiki/Shao_Kahn
games:Shao Kahn|General Shao | Spin Cycle | whirl color=#d63a34 word="SPIN CYCLE!" drift=stones say="Feel the wrath of Outworld!" | @ https://mortalkombat.fandom.com/wiki/Shao_Kahn
games:Motaro | Brain Blast | beam color=#5dff7a size=1.1 say="Hah! Two legs are not enough." | @ https://www.shacknews.com/article/137049/fatalities-mortal-kombat-1
games:Kratos | Blades of Chaos | rush color=#ff8a2a through drift=embers sky=#1e0a06 end=crossed say="Do not be sorry. Be better." | @ God of War; guest in Mortal Kombat (2011)
games:Spawn | Hellspawn | toasty color=#46ff6a word=HELLFIRE! drift=skulls say="You sent me to Hell. I came back with interest." | @ Spawn; guest in Mortal Kombat 11
games:Sun Wukong | As You Will, Gold-Banded Staff | monkeyking drift=petals say="I am the Great Sage, Equal to Heaven!" | @ Black Myth: Wukong (2024): hair clones, Immobilize and the pillar slam; Journey to the West
games:Sun Wukong|Law of Heaven and Earth | Pillar of Heaven | monkeyking giant drift=planets say="Now I am as tall as Heaven!" | @ Journey to the West, ch. 3 and 6
// Guest fighters
actionmovies:T-800 (Terminator 2) | I'll Be Back | shoot say="I'll be back." walk | @ https://www.denofgeek.com/games/mortal-kombat-fatalities/
actionmovies:T-1000 | Liquid Blades | rush color=#c8d2dc through drift=drops say="Have you seen this boy?" | @ Terminator 2: Judgment Day (1991); guest in Mortal Kombat 1
actionmovies:RoboCop | Thank You for Your Cooperation | shoot say="Thank you for your cooperation." | @ https://attackofthefanboy.com/guides/mortal-kombat-11-aftermath-how-to-do-robocops-fatalities/
actionmovies:John Rambo | Jungle Ambush | airstrike obj=arrow flat drift=leaves say="They drew first blood, not me." | @ First Blood Part II (1985); guest in Mortal Kombat 11
actionmovies:Jungle Hunter Predator | Plasma Caster | shoot one plasma shoulder dots color=#58c8ff drift=leaves say="(borrowed laughter)" | @ https://primagames.com/featured/most-wanted-predator-fatalities-mortal-kombat-x
actionmovies:Xenomorph Queen | Inner Jaw | chomp kind=alien dark self color=#23262e say="(hisssss)" | @ https://alienanthology.fandom.com/wiki/Xenomorph_(Mortal_Kombat)
actionmovies:Conan | What Is Best in Life | greatsword color=#dfe7f2 say="Crush your enemies!" | @ Conan the Barbarian (1982); guest in Mortal Kombat 1
invincible:Omni-Man | The Train | rampage ride=train say="Think, $foe! THINK!" drift=stones | @ https://gizmodo.com/omni-man-mortal-kombat-1-invincible-train-fatality-1850985306
dc:Joker | Bang! | bangflag say="Why so serious? Ha ha ha!" | @ https://www.denofgeek.com/games/mortal-kombat-fatalities/
dc:Peacemaker | Peace at Any Cost | shoot one say="Peace out." | @ Peacemaker; guest in Mortal Kombat 1
dc:Wonder Woman | Lasso of Truth | flail say="Tell the truth: you lost." drift=stars aura=#ffd23f | @ https://www.gamesradar.com/mortal-kombat-vs-dc-universe-fatalities-and-heroic-brutalities
dc:The Flash (Barry Allen) | Whirlwind Slam | whirl color=#ffd23f drift=sparks pace=1.25 say="I'm the fastest man alive." | @ https://www.gamesradar.com/mortal-kombat-vs-dc-universe-fatalities-and-heroic-brutalities
dc:The Flash (Wally West) | Infinite Mass Punch | onepunch color=#ffd23f glow=#ff5a4b word=FASTER! drift=sparks say="My name is Wally West, and I'm the fastest man alive." | @ JLA
dc:Green Lantern (Hal Jordan) | Hammer Smash | squash obj=hammer color=#4aff7a size=1.3 pose=fist drift=rings say="Beware my power: Green Lantern's light!" | @ https://www.gamesradar.com/mortal-kombat-vs-dc-universe-fatalities-and-heroic-brutalities
dc:Green Lantern (John Stewart) | Giant Fist | squash obj=fist color=#4aff7a size=1.2 pose=fist drift=rings pace=.9 say="An architect always finishes the job." | @ Justice League
dc:Shazam | Ground Slam | piledriver word=SHAZAM! drift=sparks end=flex say="Shazam! Oh man, that was awesome!" | @ https://www.gamesradar.com/mortal-kombat-vs-dc-universe-fatalities-and-heroic-brutalities
dc:Catwoman | Nine Lives | claws color=#ffffff glow=#c9b6ff word=MEOW! say="Meow." | @ https://www.gamesradar.com/mortal-kombat-vs-dc-universe-fatalities-and-heroic-brutalities
dc:Deathstroke | Contract Closed | shoot one say="Nothing personal. Invoice to follow." | @ https://www.gamesradar.com/mortal-kombat-vs-dc-universe-fatalities-and-heroic-brutalities
dc:Lex Luthor | Missile Lock | airstrike obj=missile pose=point say="Brain beats brawn, every time." | @ https://www.gamesradar.com/mortal-kombat-vs-dc-universe-fatalities-and-heroic-brutalities
dc:Darkseid | Omega Beams | beam from=eyes color=#ff3b2a size=1.1 coil drift=embers sky=#2a0808 say="Darkseid is." | @ https://tvtropes.org/pmwiki/pmwiki.php/VIdeoGame/Injustice2

// Super Smash Bros.: Final Smashes
games:Mario | Mario Finale | beam pose=palm color=#ff7a2a size=1.6 coil say="Let's-a go!" | @ https://www.mariowiki.com/List_of_Final_Smashes
games:Mario|Cat Mario | Cat Claws | claws color=#ffe45c glow=#ff9a3c word=MEOW! say="Mario! Me-wow!" | @ Super Mario 3D World
games:Mario|Starman Mario | Invincible | rampage ride=spark self color=#ffe45c say="Wahoo! Can't touch-a me!" | @ Super Mario Bros.
games:Mario|Mega Mario | Mega Stomp | squash obj=boot color=#8a5a30 size=1.6 self word=STOMP! say="Mega Mario time!" | @ New Super Mario Bros.
games:Luigi | Poltergust G-00 | inhale gear color=#8dffc9 say="Luigi number one!" | @ https://www.mariowiki.com/List_of_Final_Smashes
games:Princess Peach | Peach Blossom | lullaby color=#ff8fc8 say="Sweet! Nighty-night!" | @ https://www.mariowiki.com/List_of_Final_Smashes
games:Bowser | Giga Bowser Punch | onepunch size=1.7 color=#ffd23f word=GIGA! drift=embers end=laugh say="GWAHAHAHA!" | @ https://www.mariowiki.com/List_of_Final_Smashes
games:Yoshi | Stampede! | rampage ride=yoshis say="Yoshi!" | @ https://www.mariowiki.com/List_of_Final_Smashes
games:Donkey Kong | Jungle Rush | rush fists color=#ffb347 say="Oh, banana!" | @ https://www.mariowiki.com/List_of_Final_Smashes
games:Diddy Kong | Hyper Rocketbarrel | rampage ride=barrel self say="Hoo hoo, ha ha!" | @ https://www.mariowiki.com/List_of_Final_Smashes
games:Zelda | Triforce of Wisdom | launch color=#ffe45c drift=gems aura=#ffe45c say="Sleep now, in the light." | @ https://www.ssbwiki.com/Triforce_of_Wisdom
games:Zelda|Sheik (Princess Zelda) | Sheikah Dance | rush black color=#ffffff through say="The flow of time is always cruel." | @ https://www.ssbwiki.com/Sheikah_Dance
games:Ganondorf | Gerudo Grip | choke hand color=#a65cff drift=gems aura=#7a1f4a say="Do not think this ends here." | @ https://www.ssbwiki.com/Ganon,_The_Demon_King
games:Samus Aran | Zero Laser | beam pose=palm color=#58c8ff size=1.7 long drift=sparks say="Time to go. Five seconds to self-destruct." | @ https://www.ssbwiki.com/Zero_Laser
games:Kirby | Ultra Sword | greatsword color=#ffe45c whole drift=stars say="Poyo!" | @ https://www.ssbwiki.com/Ultra_Sword
games:King Dedede | Dede-Rush | plant color=#d8a45a word=DEDEDE! say="I'm the king here!" | @ https://www.ssbwiki.com/Dede-Rush
games:Meta Knight | Galaxia Darkness | iai color=#ffd23f say="Fight me!" | @ https://www.ssbwiki.com/Galaxia_Darkness
games:Charizard | Triple Finish | beam from=mouth color=#ff7a2a size=1.4 say="Charrr!" | @ https://www.ssbwiki.com/Triple_Finish
pokemon:Charizard | Triple Finish | beam from=mouth color=#ff7a2a size=1.4 drift=embers say="Chaaar! Zard!" | @ https://www.ssbwiki.com/Triple_Finish
pokemon:Squirtle | Triple Finish | beam from=mouth color=#58b8ff size=1.2 say="Squirtle!" | @ https://www.ssbwiki.com/Triple_Finish
pokemon:Ivysaur | Triple Finish | beam from=mouth color=#8dff6a size=1.2 drift=petals say="Ivy! Ivysaur!" | @ https://www.ssbwiki.com/Triple_Finish
games:Mewtwo | Psystrike | launch color=#c98bff drift=bubbles aura=#c98bff pace=.9 say="I see now that the circumstances of one's birth are irrelevant." | @ https://www.ssbwiki.com/Psystrike
pokemon:Mewtwo | Psystrike | launch color=#a65cff drift=atoms pace=1.2 sky=#1a0630 say="I was not born to be controlled." | @ https://www.ssbwiki.com/Psystrike
games:Jigglypuff | Puff Up | puff size=2 word=PUFF! say="Jiggly... PUFF!" | @ https://www.ssbwiki.com/Puff_Up
pokemon:Jigglypuff | Puff Up | puff size=2 word=PUFF! drift=notes say="Jigglyyy... PUFF!" | @ https://www.ssbwiki.com/Puff_Up
games:Fox McCloud | Team Star Fox | airstrike obj=laser ships color=#5dff7a say="Do a barrel roll! Peppy taught me." | @ https://www.ssbwiki.com/Team_Star_Fox
games:Ice Climbers | Roped Together | icepillar say="Mind the step!" | @ original finisher, drawn and written for this game
games:Roy | Closing the Ring | emberring say="No one else burns today. Only this." | @ original finisher, drawn and written for this game
games:Slippy Toad | Mostly Tested | contraption say="It only blew up twice in testing!" | @ original finisher, drawn and written for this game
games:Peppy Hare | Old Squadron | wingmates say="Boys, one more for old times." | @ original finisher, drawn and written for this game
games:Falco Lombardi | Team Star Fox | airstrike obj=laser ships color=#58b8ff say="Personally, I prefer the air." | @ https://www.ssbwiki.com/Team_Star_Fox
games:Captain Falcon | Blue Falcon | rampage ride=car color=#2a5ad0 say="Come on! Blue Falcon!" | @ https://www.ssbwiki.com/Blue_Falcon
games:Ness | PK Starstorm | airstrike obj=star say="PK Starstorm!" drift=planets | @ https://www.ssbwiki.com/PK_Starstorm
games:Marth | Critical Hit | iai color=#bfe9ff cuts=1 say="Everyone, look at me!" | @ https://www.ssbwiki.com/Critical_Hit
games:Sonic the Hedgehog|Super Sonic | Super Sonic | rampage ride=spark self color=#ffe45c drift=rings aura=#ffe45c pace=1.3 say="Now I'll show you!" | @ https://www.ssbwiki.com/Super_Sonic
games:Solid Snake | Covering Fire | airstrike obj=missile pose=point say="Kept you waiting, huh?" | @ https://www.ssbwiki.com/Covering_Fire
games:Pac-Man | Super Pac-Man | chomp kind=pac size=1.4 self word=WAKA! say="Waka waka waka!" | @ https://www.ssbwiki.com/Super_Pac-Man
games:Mega Man | Mega Legends | beam pose=palm color=#58c8ff size=1.6 long say="Mega Buster... full charge!" | @ https://www.ssbwiki.com/Mega_Legends
games:Ken Masters | Shinryuken | toasty color=#ff8a2a word=SHINRYUKEN! say="Shinryuken! Now that's hot!" | @ https://www.ssbwiki.com/Shinryuken
games:Cloud Strife | Omnislash | rush color=#8dffb0 air drift=crystals say="There's not a thing I don't cherish." | @ https://www.ssbwiki.com/Omnislash
games:Sephiroth | Supernova | squash obj=meteor size=1.7 color=#ff8a2a pose=lift drift=feathers say="I will never be a memory." | @ https://www.ssbwiki.com/Supernova
games:Bayonetta | Infernal Climax | chomp kind=venom size=1.4 color=#4a1f5a drift=petals say="Flock off, feather-face!" | @ https://www.ssbwiki.com/Infernal_Climax
games:Sora | Sealing the Keyhole | beam pose=point color=#bfe9ff coil say="Light!" | @ https://www.ssbwiki.com/Sealing_the_Keyhole
games:Steve | House of Boom | house kind=tnt say="Hrrmph." | @ https://www.ssbwiki.com/House_of_Boom
games:Isabelle | Dream Town Hall | house color=#ffcf6a say="Oh my! I'll put it on the bulletin board!" | @ https://www.ssbwiki.com/Dream_Town_Hall
games:Wario | Wario-Man | rush fists color=#ffe45c say="I'm-a gonna win! Wah ha ha!" | @ https://www.ssbwiki.com/Wario-Man

// More games
games:Akuma | Raging Demon | rush black fists sign drift=skulls sky=#1a0606 pace=1.15 say="Messatsu!" | @ https://giantbomb.com/shun-goku-satsu/3015-9040/
games:Ryu|Evil Ryu | Raging Demon | rush black fists sign drift=skulls sky=#24061a say="The answer... lies in the fist!" | @ https://giantbomb.com/shun-goku-satsu/3015-9040/
games:Chun-Li | Lightning Legs | rush fists kick color=#58b8ff say="I'm the strongest woman in the world!" | @ Street Fighter II
games:M. Bison | Psycho Crusher | rampage ride=spark self color=#a65cff drift=skulls aura=#a65cff say="For me, it was Tuesday." | @ Street Fighter II
games:Guile | Flash Kick | onepunch kick color=#ffe45c word="FLASH KICK!" say="Go home and be a family man!" | @ Street Fighter II
games:Cammy | Cannon Drill | rush fists kick through color=#8dffb0 say="Target neutralised. Any breakfast?" | @ Super Street Fighter II
games:Zangief | Final Atomic Buster | piledriver say="My muscles are the glory of Russia!" | @ https://streetfighter.fandom.com/wiki/Final_Atomic_Buster
games:Dhalsim | Yoga Inferno | toasty color=#ff9a3c word=YOGA! say="I will meditate, and then destroy you." | @ Street Fighter
games:Sagat | Tiger Uppercut | onepunch color=#ffb347 word=TIGER! say="You are not a warrior. You're a beginner." | @ Street Fighter
games:Blanka | Electric Thunder | zap color=#8dff6a say="Now you will see my jungle power!" | @ Street Fighter II
games:Sakura Kasugano | Shinku Hadouken | beam pose=palm color=#8fd0ff say="Did I do it like Ryu? Did I?" | @ Street Fighter Alpha 2
games:Heihachi Mishima | Off the Cliff | pit say="I told you to climb back up. Later." | @ Tekken 2
games:Jin Kazama | Electric Uppercut | onepunch color=#8fd0ff glow=#58b8ff word=ELECTRIC! say="I'll end this cursed blood." | @ Tekken 3
games:Tifa Lockhart | Final Heaven | onepunch glow=#58c8ff color=#8fd0ff word="FINAL HEAVEN!" say="I've got my dolphin right here!" | @ Final Fantasy VII
games:Aerith Gainsborough | Great Gospel | lullaby color=#8dffb0 drift=petals aura=#8dffb0 say="Don't be sad. I'll be back when it's all over." | @ Final Fantasy VII
games:Doomguy | Glory Kill | pieces word="RIP & TEAR!" drift=skulls sky=#2a0606 pace=1.2 say="(reloads)" | @ Doom (2016)
games:Duke Nukem | Hail to the King | squash obj=boot size=1.2 say="Hail to the king, baby." | @ Duke Nukem 3D
games:Creeper | Sssss... | fuse color=#5dff7a say="Sssssss..." | @ Minecraft
games:Tracer | Pulse Bomb | bomb color=#58c8ff say="Bombs away!" | @ Overwatch
games:Reinhardt | Hammer Down | plant color=#c8d2dc say="Hammer down!" | @ Overwatch
games:Winston | Primal Rage | flail say="Did somebody say... peanut butter?" | @ Overwatch
games:Widowmaker | One Shot | shoot one dots color=#ff3b2a say="One shot, one kill." | @ Overwatch
games:Jinx | Super Mega Death Rocket | bomb fly color=#ff5ca8 size=1.4 say="Say hello to my friends of varying sizes!" | @ League of Legends
games:Ezreal | Trueshot Barrage | beam pose=palm color=#ffe45c size=1.6 say="Who needs a map?" | @ League of Legends
games:Arthas Menethil | Frostmourne Hungers | souls color=#8fd0ff close say="Frostmourne hungers." | @ Warcraft III
games:Illidan Stormrage | You Are Not Prepared | rush through color=#8dff6a say="You are not prepared!" | @ World of Warcraft: The Burning Crusade
games:Thrall | Elements, Hear Me | tempest color=#58c8ff drift=stones aura=#58a8ff end=roar say="For the Horde!" | @ Warcraft
games:Ezio Auditore | Hidden Blade | stare color=#dfe7f2 say="Requiescat in pace." | @ Assassin's Creed II
games:Altaïr | Leap of Faith | highground color=#dfe7f2 say="Nothing is true..." | @ Assassin's Creed
games:GLaDOS | Neurotoxin | curse color=#8dff6a say="The cake is a lie." | @ Portal
games:Chell | Portal Drop | portal color=#ff9a2e say="(drops the cube, walks on)" | @ Portal
games:Gordon Freeman | Crowbar | plant color=#d63a34 word=CLANG! say="(pushes up glasses)" | @ Half-Life
games:Tom Nook | Final Notice | house color=#8dbf5a say="About that loan..." | @ Animal Crossing
games:Crash Bandicoot | Death Tornado Spin | whirl color=#ff8a2a say="Woah!" | @ Crash Bandicoot: Warped
games:Tails | Magic Hand | squash obj=fist size=1 say="I did it, Sonic!" | @ Sonic Battle
games:Knuckles | Knuckle Sandwich | onepunch color=#ff5a4b word=KNUCKLES! say="I don't chuckle. I'd rather flex my muscles!" | @ Sonic the Hedgehog 3
games:Shadow the Hedgehog | Chaos Control | iai color=#ff5a4b say="Chaos control!" drift=gems sky=#1e0608 | @ Sonic Adventure 2
games:Amy Rose | Piko Piko Hammer | plant color=#ff5a4b word=PIKO! say="Sonic! Did you see me?" | @ Sonic CD
games:Dr. Eggman | Rocket Barrage | airstrike obj=missile pose=point say="Ho ho ho! Get a load of this!" | @ Sonic the Hedgehog
games:Wreck-It Ralph | I'm Gonna Wreck It | plant color=#ffd9b0 say="I'm gonna wreck it!" | @ Wreck-It Ralph (2012)
games:Dante | Jackpot | shoot one color=#ff5a4b say="Jackpot!" drift=feathers pace=1.2 | @ Devil May Cry 3
games:Dovahkiin | Fus Ro Dah | launch color=#8fd0ff say="FUS RO DAH!" drift=snow | @ The Elder Scrolls V: Skyrim
games:Alduin | World-Eater | chomp kind=dragon color=#3a3a46 size=1.4 self drift=skulls say="Zu'u Alduin! I am the World-Eater!" | @ The Elder Scrolls V: Skyrim
games:Spyro | Flame Breath | beam from=mouth color=#ff9a3c say="Anything else need torching?" | @ Spyro the Dragon
games:Marcus Fenix | Chainsaw Bayonet | greatsword color=#ffb347 say="Nice! Eat it, grub!" | @ Gears of War
games:Raiden | Blade Mode | iai cuts=1 color=#ff5a4b drift=sparks say="Jack is back!" | @ Metal Gear Rising: Revengeance
games:Pyramid Head | Great Knife | greatsword color=#a0a0a8 say="(scrape... scrape...)" | @ Silent Hill 2
games:Agent 47 | Silent Assassin | stare color=#d63a34 say="Names are for friends." | @ Hitman
games:Commander Shepard | I Should Go | shoot say="I should go." walk | @ Mass Effect
games:Sarah Kerrigan | Queen of Blades | claws color=#d8c08a glow=#a65cff drift=flies say="I am the swarm." | @ StarCraft
games:Winston|Primal Rage Winston | Primal Rage | flail say="RAAAAARGH!" | @ Overwatch

// Marvel
mcu:Hulk | Hulk Smash | flail say="Hulk smash!" drift=stones aura=#5dbf5a | @ The Avengers (2012)
mcu:Smart Hulk | Thunderclap | onepunch color=#8dff6a word=SMASH! say="That's my secret. I see this as an absolute win." | @ Avengers: Endgame (2019)
mcu:Red Hulk | Red Smash | squash obj=fist self color=#c0392b size=1.8 word="RED SMASH!" drift=embers say="You have no idea how long I've waited." | @ Captain America: Brave New World (2025)
mcu:Thanos | Titan's Grip | choke hand drift=stones sky=#1a0a2a pace=.85 say="Dread it. Run from it. Destiny arrives all the same." | @ Avengers: Infinity War (2018)
mcu:Black Widow | Widow's Bite | zap color=#58c8ff say="I've got red in my ledger. You're not worth adding." | @ Black Widow (2021)
mcu:Hawkeye | I See Better From a Distance | shoot one color=#a65cff say="I see better from a distance." | @ The Avengers (2012)
mcu:Captain Marvel | Photon Blast | beam pose=palm color=#ffd25a size=1.4 drift=stars aura=#ffd25a say="I have nothing to prove to you." | @ Captain Marvel (2019)
mcu:Scarlet Witch | No More | dust palm color=#ff5a6a say="You took everything from me." | @ House of M; Avengers: Endgame (2019)
mcu:Vision | Solar Beam | beam from=eyes color=#ffe45c drift=atoms say="A thing isn't beautiful because it lasts." | @ Avengers: Age of Ultron (2015)
mcu:Ant-Man | Giant-Man Stomp | squash obj=boot size=1.7 color=#8a2a2a self say="Anybody have any orange slices?" | @ Captain America: Civil War (2016)
mcu:War Machine | Boom. You Looking for This? | airstrike obj=bullet flat say="Boom! You looking for this?" | @ Avengers: Age of Ultron (2015)
mcu:Winter Soldier | Metal Arm | choke hand say="I knew him." | @ Captain America: The Winter Soldier (2014)
mcu:Star-Lord | Dance-Off | lullaby color=#ffb347 say="Dance-off, bro!" | @ Guardians of the Galaxy (2014)
mcu:Drax | Heart Out | heart say="Nothing goes over my head. My reflexes are too fast." | @ Guardians of the Galaxy
mcu:Groot | We Are Groot | launch color=#8dbf5a say="I am Groot." | @ Guardians of the Galaxy (2014)
mcu:Rocket | Big Gun | bomb fly size=1.4 color=#ff9a3c say="Oh... yeah." | @ Guardians of the Galaxy (2014)
mcu:Yondu | Whistle | rush color=#ff5a4b through say="*whistles*" | @ Guardians of the Galaxy (2014)
mcu:Loki | Glorious Purpose | iai color=#5dff9a say="I am burdened with glorious purpose." | @ The Avengers (2012)
mcu:Odin | Banished | portal color=#ffd23f say="I cast you out!" drift=feathers aura=#ffd23f end=sword | @ Thor (2011)
mcu:Zeus | Thunderbolt | zap sky color=#ffe45c say="And now... flick!" drift=petals end=bow | @ Thor: Love and Thunder (2022)
mcu:Ultron | No Strings on Me | launch color=#ff5a4b say="There are no strings on me." | @ Avengers: Age of Ultron (2015)
mcu:Kang the Conqueror | Erased | dust palm color=#58c8ff drift=runes sky=#1a0a34 say="I am the man who lost a lot of time. You have none." | @ Ant-Man and the Wasp: Quantumania (2023)
mcu:Green Goblin | Pumpkin Bomb | bomb color=#ff8a2a say="Out, am I?" | @ Spider-Man (2002)
mcu:Doc Ock | Four Arms | pieces word="HELLO, PETER!" say="Hello, Peter." | @ Spider-Man: No Way Home (2021)
mcu:Electro | Overload | zap sky color=#ffe45c say="I'm the electricity in everything!" | @ Spider-Man
mcu:Mysterio | Illusion | curse color=#8dffb0 say="People will believe anything." | @ Spider-Man: Far From Home (2019)
mcu:Venom | We Are Venom | chomp kind=venom color=#1c1c26 self say="We are Venom." | @ Venom (2018)
mcu:Carnage | Maximum Carnage | chomp kind=venom color=#c0282a self drift=drops sky=#2a0408 end=laugh say="Carnage rules!" | @ Venom: Let There Be Carnage (2021)
mcu:Miles Morales | Venom Blast | zap color=#ff5ad0 say="Nah. I'mma do my own thing." drift=sparks | @ Spider-Man: Into the Spider-Verse (2018)
mcu:Ghost Rider (Johnny Blaze) | Penance Stare | stare fire color=#ff8a2a say="Look into my eyes." drift=embers sky=#2a0a06 | @ Ghost Rider (2007)
mcu:The Punisher|Cosmic Ghost Rider | Penance Stare | stare fire color=#58c8ff say="I rode with Thanos. You don't scare me." drift=planets | @ Thanos (2016)
mcu:Phil Coulson|Ghost Rider (Phil Coulson) | Lola on Fire | rampage ride=car color=#c0392b word=LOLA! drift=embers aura=#ff8a2a say="Don't touch Lola." | @ Ghost Rider
mcu:Hawkeye|Damnation Ghost Rider | Hellfire Arrow | shoot one color=#ff8a2a drift=embers sky=#2a0a06 aura=#ff8a2a say="Never miss. Not even in Hell." | @ Doctor Strange: Damnation
mcu:Black Panther|Damnation Ghost Rider | Panther of Hellfire | claws flips color=#ff8a2a glow=#ff5a2a word=HELLCAT! drift=embers aura=#ff8a2a say="Wakanda burns forever." | @ Doctor Strange: Damnation
mcu:Captain Marvel|Damnation Ghost Rider | Hellfire Comet | launch color=#ff8a2a drift=embers aura=#ff5a2a say="Higher, further, hotter." | @ Doctor Strange: Damnation
mcu:Ultron|Infinity Ultron | The Snap | dust stones color=#ff5a4b drift=gems sky=#2a0a0a say="There are no strings on me." | @ What If...? (2021)
mcu:The Punisher | Punished | shoot walk say="I do the one thing that you can't. They stay down." | @ The Punisher
mcu:Daredevil | Billy Club Combo | rush fists color=#ff5a4b say="I'm just getting started." | @ Daredevil (2015)
mcu:Iron Fist | The Iron Fist | onepunch glow=#ffd23f color=#ffd23f word="IRON FIST!" say="I am the Immortal Iron Fist." | @ Iron Fist (2017)
mcu:Shang-Chi | Ten Rings | beam pose=palm color=#ffb347 coil drift=rings aura=#ffb347 say="I know who I am now." | @ Shang-Chi and the Legend of the Ten Rings (2021)
mcu:Moon Knight | Fist of Khonshu | iai color=#ffffff say="Khonshu sends his regards." | @ Moon Knight (2022)
mcu:Killmonger | Is This Your King? | pit say="Is this your king?" | @ Black Panther (2018)
mcu:Okoye | Spear of the Dora Milaje | rush through color=#ffd23f say="Guns. So primitive." | @ Black Panther (2018)
mcu:Professor X | Mind Off | curse color=#8fd0ff say="Just because someone stumbles... rest now." drift=bubbles aura=#8fd0ff end=temple | @ X-Men
mcu:Cassandra Nova | Head Games | borrowed think="Mine now." word=NOVA! color=#ff8fc8 say="Aren't you a pretty little mind?" drift=eyes sky=#2a0a1e | @ Deadpool & Wolverine (2024)
mcu:Jean Grey | Phoenix Rising | dust palm color=#ff8a2a drift=feathers say="I am fire and life incarnate!" | @ X-Men: The Last Stand (2006)
mcu:Cyclops | Optic Blast | beam from=eyes color=#ff3b2a size=1.5 drift=gems say="To me, my X-Men!" | @ X-Men
mcu:Rogue | Power Drain | souls close color=#8dff9a say="Sorry, sugah." | @ X-Men
mcu:Nightcrawler | Bamf! | rush black color=#a65cff through say="In the name of the Father... BAMF!" | @ X2 (2003)
mcu:Gambit | 52 Pick-Up | airstrike obj=card flat color=#ff5ca8 drift=cards say="Name's Gambit, mon ami. Remember it." | @ X-Men
mcu:Magneto | Metal Storm | airstrike obj=bullet flat say="You homo sapiens and your guns." drift=gears aura=#c98bff | @ X-Men (2000)
mcu:Colossus | Fastball | piledriver drift=gears pace=.9 say="Is metal. Very hard." | @ X-Men
mcu:Juggernaut | I'm the Juggernaut | rampage ride=spark self color=#d63a34 word=CRASH! drift=stones pace=1.1 say="Don't you know who I am?" | @ X-Men: The Last Stand (2006)
mcu:Sabretooth | Feral Fury | claws color=#f4e8c8 drift=feathers say="Runts first." | @ X-Men
mcu:Human Torch | Flame On | toasty color=#ff8a2a word="FLAME ON!" drift=embers aura=#ff8a2a pace=1.2 end=flex say="Flame on!" | @ Fantastic Four (2005)
mcu:The Thing | It's Clobberin' Time | onepunch color=#ffb347 say="It's clobberin' time!" drift=stones end=flex | @ Fantastic Four (2005)
mcu:Mister Fantastic | Long Arm | squash obj=fist color=#3f7ae0 size=1.1 say="I did the maths. This was always going to happen." | @ Fantastic Four
mcu:Silver Surfer | Power Cosmic | beam pose=palm color=#dfe7f2 size=1.5 drift=stars end=crossed say="To me, my board." | @ Fantastic Four: Rise of the Silver Surfer (2007)
mcu:Galactus | Dinner Time | inhale color=#c98bff word=BURP! drift=planets sky=#1e0a34 say="I hunger." | @ Fantastic Four
mcu:Doctor Doom | Doom Is Supreme | choke color=#5dff7a say="Kneel before Doom." | @ Fantastic Four
mcu:Knull | God of the Abyss | chomp kind=venom color=#15151c size=1.5 drift=eyes sky=#050508 say="Before the light, there was only me." | @ King in Black
mcu:Gorr the God Butcher | God Butcher | greatsword color=#2a2a34 say="All gods must die." | @ Thor: Love and Thunder (2022)
mcu:Blade | Daywalker | iai color=#dfe7f2 say="Some always try to ice skate uphill." | @ Blade (1998)
mcu:Agatha Harkness | Power Drain | souls close color=#a65cff drift=runes sky=#1e0a34 end=laugh say="It was Agatha all along!" | @ WandaVision (2021)
mcu:Sentry | The Bob Special | pieces word=RIP! drift=sparks aura=#ffd23f say="I have the power of a million exploding suns." | @ Siege
mcu:Kingpin | Car Door | squash obj=piano size=1.1 say="Rabbit in a snowstorm." | @ Daredevil (2015)
mcu:Bullseye | Never Miss | shoot one color=#ffffff say="I never miss." | @ Daredevil
mcu:Mantis | Sleep | lullaby color=#8dffb0 say="Sleep." | @ Guardians of the Galaxy Vol. 2 (2017)
mcu:Ebony Maw | Rejoice | choke color=#c9d2dc say="Rejoice!" | @ Avengers: Infinity War (2018)
mcu:Cull Obsidian | Hammer Time | plant color=#6a6a74 say="Rrrgh. Sorry, lunch first." | @ Avengers: Infinity War (2018)
mcu:Dweller-in-Darkness | Come Closer | darkgate say="One more voice for the dark." | @ Shang-Chi and the Legend of the Ten Rings (2021)
mcu:Great Protector | Heart of the Lake | guardian say="Ta Lo is under my watch." | @ Shang-Chi and the Legend of the Ten Rings (2021)
mcu:Dormammu | The Dark Dimension | darkdimension say="Your world is now my world." | @ Doctor Strange (2016)
mcu:Dormammu > Doctor Strange | No Bargain | darkdimension bargain say="You've come to die." | @ Doctor Strange (2016)
mcu:Annihilus | Annihilation Wave | annihilationwave say="I am Annihilus! The living death that walks!" | @ Annihilation (2006); his old title in the Fantastic Four
mcu:Aldrich Killian | Meeting Adjourned | declined say="I read your proposal." | @ original finisher, drawn and written for this game
mcu:Aldrich Killian|Extremis Killian | Past the Red Line | meltline say="Is it warm in here, or is it me?" | @ original finisher, drawn and written for this game

// DC
dc:Batman|The Batman Who Laughs | Ha Ha Ha | bangflag say="Ha ha ha!" | @ Dark Nights: Metal
dc:Supergirl (Kara Zor-El) | Heat Vision | beam from=eyes color=#ff5a4b size=1.2 drift=crystals say="I'm not my cousin. I'm older." | @ https://tvtropes.org/pmwiki/pmwiki.php/VIdeoGame/Injustice2
dc:Aquaman | Call of the Deep | rampage ride=wave say="Permission to come aboard?" | @ https://tvtropes.org/pmwiki/pmwiki.php/VIdeoGame/Injustice2
dc:Black Adam | Lightning | zap sky=#1a1406 color=#ffe45c say="Shazam. I kneel before no one." drift=stones end=crossed | @ Black Adam (2022)
dc:Harley Quinn | Batter Up | squash obj=hammer color=#ff5ca8 size=1.1 word=POW! say="Mistah $foe is out cold, puddin'!" | @ Batman: The Animated Series
dc:Bane | I Will Break You | piledriver word=CRACK! say="I was wondering what would break first." | @ Knightfall
dc:Mr. Freeze | Ice to See You | shatter kick say="Ice to see you!" | @ Batman & Robin (1997)
dc:Captain Cold | Cold Gun | shatter shot say="There are two kinds of plans. This was the cold one." | @ The Flash
dc:Killer Frost | Frozen Kiss | shatter kick say="Cold shoulder? Cold everything." | @ Justice League
dc:Poison Ivy | Poison Kiss | kiss color=#5dbf5a say="Every rose has its thorn." | @ Batman: The Animated Series
dc:Scarecrow | Fear Toxin | curse color=#8dbf5a say="What are you afraid of?" | @ Batman Begins (2005)
dc:Black Canary | Canary Cry | beam from=mouth color=#ffffff say="Cover your ears, Ollie." | @ Justice League Unlimited
dc:Cyborg | Booyah | beam pose=palm color=#8fd0ff size=1.4 say="Booyah!" | @ Teen Titans (2003)
dc:Raven | Azarath Metrion Zinthos | souls color=#8d6bff say="Azarath Metrion Zinthos!" | @ Teen Titans (2003)
dc:Starfire | Starbolts | airstrike obj=star color=#8dff6a fly drift=hearts say="This was most enjoyable, yes?" | @ Teen Titans (2003)
dc:Doomsday | Death of Superman | onepunch color=#c9d2dc word=DOOM! drift=bones pace=1.1 say="Grrraaaah!" | @ Superman (1992) #75
dc:General Zod | Kneel Before Zod | beam from=eyes color=#ff3b2a say="Kneel before Zod!" | @ Superman II (1980)
dc:Reverse-Flash (Eobard Thawne) | It Was Me, Barry | heart drift=sparks aura=#ffe45c pace=1.3 end=laugh say="It was me, $foe!" | @ The Flash (2014)
dc:Zatanna | Raeppasid | vanish color=#c98bff say="Raeppasid!" drift=cards end=bow | @ DC Comics
dc:Lobo | The Main Man | rampage ride=car color=#3a3a46 self say="Bite me, fanboy!" | @ DC Comics
dc:King Shark | Nom Nom | chomp kind=plain color=#7a94a8 self say="Nom nom!" | @ The Suicide Squad (2021)
dc:Killer Croc | Feeding Time | chomp kind=plain color=#5a7a4a self say="Tastes like chicken." | @ Batman
dc:Nightwing | Flying Grayson | rush fists color=#58b8ff air say="Somersaults? Style points." | @ DC Comics
dc:Swamp Thing | The Green | tree drift=leaves aura=#6dbf4a pace=.85 say="I am... a plant... that thought... it was a man." | @ Swamp Thing

// Star Wars
starwars:Emperor Palpatine | Unlimited Power | zap color=#c9b6ff say="Unlimited power!" | @ Revenge of the Sith (2005)
starwars:Mace Windu | This Party's Over | iai neck color=#a65cff say="This party's over." | @ Attack of the Clones (2002)
starwars:Anakin Skywalker | Crossed Blades | iai color=#58b8ff neck drift=sparks say="This is where the fun begins." | @ Revenge of the Sith (2005)
starwars:Kylo Ren | Ceiling Saber | rush color=#ff4b4b drift=embers sky=#1e0608 say="I will finish what you started." | @ The Last Jedi (2017)
starwars:Rey | All the Jedi | clash color=#ffe45c foe=#58b8ff drift=stars say="I am all the Jedi." | @ The Rise of Skywalker (2019)
starwars:Yoda | Size Matters Not | launch color=#8dff6a say="Size matters not." drift=leaves | @ The Empire Strikes Back (1980)
starwars:Count Dooku | Sith Lightning | zap color=#9fb8ff drift=sparks end=bow say="Twice the pride, double the fall." | @ Attack of the Clones (2002)
starwars:General Grievous | Four Sabers | whirl color=#58c8ff word=COUGH! say="Your lightsabers will make a fine addition to my collection!" | @ Revenge of the Sith (2005)
starwars:Ahsoka Tano | I Am No Jedi | iai cuts=1 color=#f4f6ff say="I am no Jedi." | @ Star Wars Rebels
starwars:Han Solo | Shot First | shoot one color=#ff5a4b say="Sorry about the mess." | @ Star Wars (1977)
starwars:Dash Rendar | Cash on Delivery | cargodrop say="Drop it all. They can sign for it." | @ original finisher, drawn and written for this game
starwars:Chewbacca | Let the Wookiee Win | pieces word=RRAAARGH! say="Rrrwaaaargh!" | @ Star Wars (1977)
starwars:Boba Fett | As You Wish | airstrike obj=missile fly say="As you wish." | @ The Empire Strikes Back (1980)
starwars:Jango Fett | Rocket Launch | bomb fly color=#ff9a3c say="I'm just a simple man, making my way." | @ Attack of the Clones (2002)
starwars:The Mandalorian | Whistling Birds | airstrike obj=missile flat say="This is the Way." | @ The Mandalorian (2019)
starwars:Moff Gideon | Darksaber | iai color=#f4f6ff say="You may think you have some idea what you are in possession of." | @ The Mandalorian (2020)
starwars:Jabba the Hutt | The Trap Door | pit say="Bo shuda!" | @ Return of the Jedi (1983)
starwars:Rancor | Snack Time | chomp kind=plain color=#7a6248 self size=1.2 say="Grrrawwr. *munch*" | @ Return of the Jedi (1983)
starwars:Wicket | Log Trap | squash obj=hammer color=#8a5a30 size=1.2 say="Yub nub!" | @ Return of the Jedi (1983)
starwars:Grand Moff Tarkin | Fire When Ready | beam pose=point color=#5dff7a size=1.8 say="You may fire when ready." | @ Star Wars (1977)
starwars:Darth Nihilus | Force Drain | souls color=#c0282a drift=skulls sky=#140406 say="(a whisper no one understands)" | @ Knights of the Old Republic II
starwars:Starkiller | Force Repulse | launch color=#8fd0ff drift=stones aura=#8fd0ff say="I pulled a Star Destroyer from the sky." | @ The Force Unleashed
starwars:Grogu | Little Hand | choke color=#8dffb0 say="Patu?" | @ The Mandalorian (2019)
starwars:Stormtrooper | Finally Hit Something | airstrike obj=laser flat color=#ff5a4b say="I hit something!" | @ Star Wars
starwars:C-3PO | We're Doomed | squash obj=anvil say="Oh, my!" | @ Star Wars
starwars:R2-D2 | Zap | zap color=#8fd0ff say="Beep boop!" | @ Star Wars

// The Lord of the Rings
lotr:Aragorn | For Frodo | iai neck color=#dfe7f2 say="For Frodo." | @ The Return of the King (2003)
lotr:Legolas | Down the Trunk | airstrike obj=arrow flat pace=1.2 say="That still only counts as one! No. Two." | @ The Return of the King (2003)
lotr:Gimli | That Still Counts as One | plant color=#c8d2dc say="Never toss a dwarf!" | @ The Return of the King (2003)
lotr:Éowyn | Shieldmaiden | iai color=#dfe7f2 drift=leaves end=sword say="I am no man!" | @ The Return of the King (2003)
lotr:Bard the Bowman | The Bowman | shoot one color=#2a2a34 drift=embers say="Black arrow! Go now and speed well!" | @ The Hobbit
lotr:Samwise Gamgee | Frying Pan | onepunch word=CLANG! color=#c9d2dc drift=leaves end=hips say="I think I'm getting the hang of this!" | @ The Fellowship of the Ring (2001)
lotr:Bilbo Baggins | Vanishing Act | rush black color=#ffd23f drift=rings after="Goodbye." say="I regret to announce this is the end." | @ The Hobbit
lotr:Saruman | Staff Duel | launch color=#ffffff pace=.9 drift=crystals say="Against the power of Mordor there can be no victory." | @ The Fellowship of the Ring (2001)
lotr:Galadriel | Beautiful and Terrible | beam pose=palm color=#8dffe0 size=1.5 sky=#062a2a drift=drops aura=#8dffe0 say="All shall love me and despair!" | @ The Fellowship of the Ring (2001)
lotr:Sauron | Sweep of the Mace | launch color=#ff8a2a drift=embers sky=#2a0a00 pace=.85 aura=#ff8a2a say="There is no life in the void. Only death." | @ The Fellowship of the Ring (2001)
lotr:Witch-king of Angmar | Hour of the Witch-king | curse color=#8dffc9 drift=bats sky=#06201a say="Do you not know death when you see it?" | @ The Return of the King (2003)
lotr:Durin's Bane | Whip of Fire | lash color=#ff5a1a word="SHADOW & FLAME!" drift=embers sky=#2a0c00 pace=.9 say="(a growl from the deep)" | @ The Fellowship of the Ring (2001)
lotr:Smaug | I Am Fire | beam from=mouth color=#ff8a2a size=1.8 say="I am fire! I am death!" | @ The Hobbit: The Desolation of Smaug (2013)
lotr:Shelob | Web Wrap | webbed drift=webs say="(hungry clicking)" | @ The Return of the King (2003)
lotr:Treebeard | Last March of the Ents | stomp color=#4a3018 word=HOOOM! pace=.8 drift=leaves say="You must not be hasty." leg=#6a4a2a | @ The Two Towers (2002)
lotr:Théoden | Ride of the Rohirrim | rampage ride=horse self say="Death!" | @ The Return of the King (2003)
lotr:Morgoth (Melkor) | Grond | squash obj=hammer color=#2a2a34 size=1.9 word=GROND! drift=embers sky=#1a0000 pace=.8 say="I am the Elder King!" | @ The Silmarillion
lotr:Ungoliant | Unlight | inhale color=#5a3a7a word=GULP! drift=webs sky=#0a0014 aura=#5a3a7a say="More! I hunger still!" | @ The Silmarillion

// Harry Potter
harrypotter:Lord Voldemort | Avada Kedavra | beam pose=point color=#46ff6a say="Avada Kedavra!" sky=#0a3a1a drift=snow end=laugh | @ Goblet of Fire (2005)
harrypotter:Hermione Granger | Petrificus Totalus | shatter shot say="Petrificus Totalus!" | @ Philosopher's Stone (2001)
harrypotter:Severus Snape | Sectumsempra | rush color=#ffffff say="Sectumsempra!" through | @ Half-Blood Prince (2009)
harrypotter:Albus Dumbledore | Firestorm | toasty color=#ff9a3c word="PARTIS TEMPORUS!" drift=embers aura=#ffb347 pace=.9 end=stand say="You are in need of help, $foe." | @ Half-Blood Prince (2009)
harrypotter:Bellatrix Lestrange | I Killed You! | curse color=#46ff6a after="I killed $foe! I killed $foe!" sky=#1a0a24 drift=feathers end=dance say="Avada Kedavra!" | @ (GMAN) Order of the Phoenix (2007): her song after Sirius falls
harrypotter:Molly Weasley > Bellatrix Lestrange | Not My Daughter | dust palm color=#ff8a2a say="Not my daughter!" | @ Deathly Hallows - Part 2 (2011)
harrypotter:Neville Longbottom > Nagini | Sword of Gryffindor | iai neck color=#dfe7f2 | @ Deathly Hallows - Part 2 (2011)
harrypotter:Neville Longbottom | Sword of Gryffindor | iai color=#dfe7f2 say="It's not over!" | @ Deathly Hallows - Part 2 (2011)
harrypotter:Draco Malfoy | My Father Will Hear | curse color=#8dff6a say="My father will hear about this!" | @ Harry Potter
harrypotter:Dementor | Dementor's Kiss | souls close color=#9fb4d0 say="Hhhhhhhh..." | @ Prisoner of Azkaban (2004)
harrypotter:Basilisk | Deadly Gaze | stare color=#ffe45c drift=eyes sky=#0a2414 say="Let me rip you..." | @ Chamber of Secrets (2002)
harrypotter:Dobby | Free Elf | launch color=#c9b6ff say="Dobby is a free elf!" | @ Deathly Hallows - Part 1 (2010)
harrypotter:Rubeus Hagrid | Yer a Goner | plant color=#ff8fc8 say="Yer a goner, 'Arry!" | @ Harry Potter
harrypotter:Hungarian Horntail | Horntail Fire | beam from=mouth color=#ff8a2a size=1.6 say="RRRAAAGH!" | @ Goblet of Fire (2005)
harrypotter:Peeves | Piano Drop | squash obj=piano say="Ickle firsties! What fun!" | @ Harry Potter

// Action movies
actionmovies:The Bride (Beatrix Kiddo) | Five Point Palm | fivepoint say="You and I have unfinished business." | @ Kill Bill: Vol. 2 (2004)
actionmovies:Leonidas | This Is Sparta | pit say="This is Sparta!" | @ 300 (2006)
actionmovies:John Wick | Yeah, I'm Back | shoot walk say="Yeah. I'm thinking I'm back." | @ John Wick (2014)
actionmovies:Imhotep | Life Drain | souls close color=#d8a45a drift=flies sky=#2a1c06 say="Death is only the beginning." | @ The Mummy (1999)
actionmovies:Pennywise | You'll Float Too | chomp kind=plain color=#f4f1e8 self say="You'll float too!" | @ It (2017)
actionmovies:Godzilla | Kiss of Death | atomic kiss color=#7fd0ff sky=#061a2e drift=drops say="SKREEEOOONK!" | @ Godzilla (2014), the end of the female MUTO
actionmovies:Godzilla|Thermonuclear Godzilla | Thermonuclear Pulse | atomic pulse color=#ff8a2a drift=embers sky=#3a1000 say="(the air itself is melting)" | @ Godzilla: King of the Monsters (2019), Boston
actionmovies:Godzilla|Evolved Godzilla | Evolved Atomic Breath | atomic charge color=#ff5ad0 drift=crystals sky=#2a0620 aura=#ff5ad0 say="SKREEEOOONK! (in pink)" | @ Godzilla x Kong: The New Empire (2024)
actionmovies:Maturin | Cage of the Falling Star | fallingstar color=#c9a8ff say="I take no stand..." | @ It: Welcome to Derry, A Story of Derry (2026); his line is from It (1986)
actionmovies:Maximus Decimus Meridius | Are You Not Entertained? | iai cuts=1 neck color=#dfe7f2 say="Are you not entertained?" | @ Gladiator (2000)
actionmovies:Achilles | Is There No One Else? | champion say="Is there no one else?" | @ (GMAN) Troy (2004), against Boagrius in the opening
actionmovies:Jason Bourne | Treadstone | flurry say="Pa! Pa! Pa!" | @ (GMAN) The Bourne Identity (2002)
actionmovies:William Wallace | Freedom | greatsword color=#dfe7f2 say="FREEDOM!" | @ Braveheart (1995)
actionmovies:Connor MacLeod | There Can Be Only One | iai neck color=#8fd0ff say="There can be only one!" | @ Highlander (1986)
actionmovies:John McClane | Yippee-Ki-Yay | shoot say="Yippee-ki-yay!" | @ Die Hard (1988)
actionmovies:Dutch Schaefer | Get to the Chopper | bomb say="Get to the chopper!" | @ Predator (1987)
actionmovies:Ellen Ripley | Power Loader | squash obj=fist color=#e8b53a size=1.1 say="Get away from her!" | @ Aliens (1986)
actionmovies:Agent Smith | Mister Anderson | rush fists color=#5dff7a say="Goodbye, Mr. Anderson." | @ The Matrix (1999)
actionmovies:Trinity | Dodge This | shoot one say="Dodge this." | @ The Matrix (1999)
actionmovies:Morpheus | Free Your Mind | rush fists kick color=#8dffb0 say="Stop trying to hit me and hit me!" | @ The Matrix (1999)
actionmovies:Lee | One-Inch Punch | onepunch color=#ffe45c word=WATAAA! say="Boards don't hit back." | @ Enter the Dragon (1973)
actionmovies:Jack Sparrow | Captain Jack Sparrow | shoot one say="You will always remember this day..." | @ Pirates of the Caribbean (2003)
actionmovies:Hellboy | Right Hand of Doom | onepunch size=1.3 color=#ff5a4b word=DOOM! drift=embers say="Aw, crap. I liked you." | @ Hellboy (2004)
actionmovies:O-Ren Ishii | House of Blue Leaves | iai neck color=#dfe7f2 drift=snow say="Silly rabbit." | @ Kill Bill: Vol. 1 (2003)
actionmovies:Bryan Mills | Particular Set of Skills | rush fists say="I will find you." | @ Taken (2008)
actionmovies:Max Rockatansky | Fury Road | rampage ride=truck color=#5a4a3a say="My name is Max. That was your name?" | @ Mad Max: Fury Road (2015)
actionmovies:Immortan Joe | Witness Me | rampage ride=truck color=#8d95a3 say="Witness!" | @ Mad Max: Fury Road (2015)
actionmovies:White Witch (Jadis) | Ice Statue | icestatue drift=snow sky=#14283a say="Did you honestly think I would be merciful?" | @ (GMAN) ice statues; The Lion, the Witch and the Wardrobe (2005) has stone ones
toons:Elsa | Ice Cage | icecage say="The cold never bothered me anyway." | @ (GMAN) a stomp, a cage of ice spikes, and she walks away; Frozen (2013)
actionmovies:Frankenstein's Monster | It's Alive | piledriver drift=sparks say="Fire bad. Friend good. You bad." | @ Frankenstein (1931)

// Anime
anime:Saitama | Serious Punch | onepunch size=1.2 color=#ffffff word="SERIOUS PUNCH!" say="OK." | @ https://www.ranker.com/list/instant-finish-anime-techniques/anna-lindwasser
anime:Beerus | Hakai | dust palm color=#c98bff say="Hakai." | @ https://www.ranker.com/list/instant-finish-anime-techniques/anna-lindwasser
anime:Kurama | Tailed Beast Ball | beastbomb color=#9a4ae0 drift=embers sky=#1e0a1e say="I am no one's pet fox!" | @ Naruto; https://naruto.fandom.com/wiki/Kurama
anime:Satoru Gojo | Hollow Purple | beam pose=point color=#a65cff size=1.7 say="Hollow Purple." | @ Jujutsu Kaisen
anime:Frieza | Death Ball | squash obj=ball color=#ff5a2a size=1.8 pose=point drift=planets sky=#1e0618 say="Prepare to become space dust!" | @ Dragon Ball Z
anime:Vegeta | Final Flash | beam pose=palm color=#ffe45c size=1.6 say="Final... FLAAASH!" pace=.9 drift=sparks aura=#ffe45c | @ https://tvtropes.org/pmwiki/pmwiki.php/Main/Fatality
anime:Cell | Absorption | drag color=#6a9a3a eyes=#ff8ad0 drift=drops sky=#0a1a06 say="I will absorb you and be perfect!" | @ Dragon Ball Z
anime:Majin Buu | Turn to Candy | candy color=#ff8fc8 say="You make Buu mad! Buu turn you into candy!" drift=candy aura=#ff8fc8 sky=#2a0a1e | @ Dragon Ball Z
anime:Piccolo | Special Beam Cannon | beam pose=point color=#ffe45c coil size=.7 long say="Special Beam Cannon!" | @ Dragon Ball Z
anime:Krillin | Destructo Disc | iai neck color=#ffe45c say="Destructo Disc!" | @ Dragon Ball Z
anime:Future Trunks | Sword Shower | rush color=#dfe7f2 through drift=sparks end=sword say="I am the one who came from the future to stop you." | @ https://tvtropes.org/pmwiki/pmwiki.php/Main/Fatality
anime:Gohan | Father-Son Kamehameha | beam pose=palm color=#58c8ff size=1.7 say="Kamehamehaaa!" | @ Dragon Ball Z
anime:Broly | Eraser Cannon | bomb fly color=#8dff6a size=1.4 say="Kakarot!" | @ Broly: The Legendary Super Saiyan (1993)
anime:Master Roshi | Original Kamehameha | beam pose=palm color=#8fd0ff size=1.3 say="Kamehameha!" | @ Dragon Ball
anime:Goku Black | Holy Light Grenade | rush color=#ff8fc8 through drift=petals sky=#1a0610 say="This beauty! Behold, mortal!" | @ Dragon Ball Super
anime:Jiren | Power Impact | bomb color=#ff5a4b drift=sparks sky=#1e0808 say="Strength is absolute." | @ https://en.wikipedia.org/wiki/Jiren_(Dragon_Ball) an energy ball that explodes at range
anime:Jiren|Full Power Jiren | Power Impact | bomb fly color=#ff2f2a size=1.4 drift=embers aura=#ff3b2a sky=#2e0404 say="With strength, all is forgiven!" | @ Dragon Ball Super ep. 129-131, bigger
anime:Hit | Time-Skip | rush black fists color=#a65cff drift=gears sky=#120a20 say="I have already finished." | @ Dragon Ball Super
anime:Android 18 | Arm Breaker | rush fists kick color=#ffb8dc drift=coins say="You hit like my husband. And I like my husband." | @ Dragon Ball Z
anime:Ichigo Kurosaki | Getsuga Tenshō | beam pose=palm color=#58b8ff size=1.4 say="Getsuga Tenshō!" | @ Bleach
anime:Tobi (Obito Uchiha) | Kamui | portal color=#ff5a4b say="Kamui." | @ Naruto Shippuden

// Invincible
invincible:Invincible | Think, Mark | rush fists color=#ffe45c air drift=stars aura=#ffe45c say="I'm never going to be like you!" | @ Invincible
invincible:Conquest | Conquest | onepunch size=1.3 color=#c8ccd4 glow=#ff5a4b word=CRUNCH! drift=gears end=laugh say="I'm going to enjoy every second of this!" | @ Invincible
invincible:Battle Beast | Worthy Foe | plant color=#c9d2dc drift=bones say="At last! No... still not a worthy opponent." | @ Invincible
invincible:Space Racer | The Long Way Round | longwayround say="Give it a second. It always comes back around." | @ original finisher, drawn and written for this game
invincible:Rex Splode | Boom | bomb color=#ff8a2a say="Boom, baby!" | @ Invincible

// Cartoons
toons:Popeye | Spinach Punch | onepunch size=1.5 say="I'm strong to the finich!" word="TOOT TOOT!" | @ Popeye the Sailor
toons:Wile E. Coyote | ACME Special | squash obj=anvil size=1.4 say="(holds up a sign: OUCH FOR YOU)" | @ Looney Tunes
toons:Road Runner | Painted Tunnel | tunnel say="Beep beep!" | @ Looney Tunes
toons:Yosemite Sam | Varmint | house kind=tnt say="Say your prayers, varmint!" | @ Looney Tunes
toons:Marvin the Martian | Earth-Shattering Kaboom | dust palm color=#8dff6a say="Where's the kaboom?" | @ Looney Tunes
toons:Tasmanian Devil | Taz Tornado | whirl color=#8a5a30 drift=stones say="Blah blah raspberry grrr!" | @ Looney Tunes
toons:Daffy Duck | Piano Drop | squash obj=piano say="You're despicable!" | @ Looney Tunes
toons:Tom | Frying Pan | onepunch word=CLONK! color=#c9d2dc say="Don't you believe it!" | @ Tom and Jerry
toons:Jerry | Dynamite | bomb color=#ff8a2a say="(squeaks, waves, covers ears)" | @ Tom and Jerry
toons:Scar | Long Live the King | pit say="Long live the king." | @ The Lion King (1994)
toons:Maleficent | Dragon Form | beam from=mouth color=#8dff6a size=1.6 drift=crystals sky=#0a200a say="Now you shall deal with ME!" | @ Sleeping Beauty (1959)
toons:Ursula | Poor Unfortunate Soul | souls color=#ffe45c say="Poor unfortunate soul!" | @ The Little Mermaid (1989)
toons:Genie | Phenomenal Cosmic Power | squash obj=fist color=#58b8ff size=1.6 drift=coins sky=#0a1440 say="Phenomenal cosmic power! Itty bitty living space!" | @ Aladdin (1992)
toons:Hercules | Zero to Hero | orbit say="Say hi to the stars!" | @ Hercules (1997)
toons:Hades | Name Is Hades | toasty color=#58b8ff word=WHOOSH! drift=skulls sky=#06102a say="Hey, name is Hades, Lord of the Dead, how ya doin'?" | @ Hercules (1997)
toons:Po | Wuxi Finger Hold | stare color=#ffd23f say="Skadoosh." | @ Kung Fu Panda (2008)
toons:Frozone | Where's My Super Suit | shatter kick drift=snow say="Honey! Where is my super suit?" | @ The Incredibles (2004)
toons:The Mask | Ssssmokin' | bangflag say="Ssssmokin'! Somebody stop me!" drift=sparks aura=#8dff6a | @ The Mask (1994)
toons:Shrek | Get Out of My Swamp | piledriver word="MY SWAMP!" drift=flies say="What are you doing in my swamp?" | @ Shrek (2001)
toons:Buzz Lightyear | To Infinity | orbit say="To infinity and beyond!" | @ Toy Story (1995)
toons:Lightning McQueen | Ka-Chow | rampage ride=car self color=#d63a34 say="Ka-chow!" | @ Cars (2006)
toons:Optimus Prime | Roll Out | rampage ride=truck self color=#d63a34 say="Autobots, roll out!" | @ Transformers
toons:Megatron | Fusion Cannon | beam pose=palm color=#c98bff size=1.6 drift=gears sky=#1a0a2a say="Decepticons, take note!" | @ Transformers
toons:The Iron Giant | Superman | orbit say="You stay. I go. No following." drift=gears | @ The Iron Giant (1999)
toons:Timmy Turner | Careful What You Wish For | wishcoin say="One wish, please. A big one." | @ original finisher, drawn and written for this game
toons:Timmy Turner|Cleft the Boy Chin Wonder | Sidekick Surprise | boxglove say="Sidekicks do the best traps." | @ original finisher, drawn and written for this game
toons:Cosmo | Fourth Time Lucky | wrongspell say="Hold on. Let me try the other end." | @ original finisher, drawn and written for this game
toons:Wanda | Everything in Its Place | packedaway say="There. Now the place looks decent." | @ original finisher, drawn and written for this game
toons:The Crimson Chin | Last Page | panelbreak say="Continued never!" | @ original finisher, drawn and written for this game
toons:Mermaid Man | Forty Winks Whirlpool | napwhirl say="Huh? Did I miss the fight?" | @ original finisher, drawn and written for this game
toons:Barnacle Boy | Crusted Over | barnacled say="They grow on you." | @ original finisher, drawn and written for this game
toons:Barnacle Boy|Barnacle Man | Dead Weight | anchordrop say="I carried that for sixty years. Your turn." | @ original finisher, drawn and written for this game
toons:Ben Tennyson | It's Hero Time | herotime color=#5fd94a say="It's hero time!" | @ Ben 10 (2005), his call before every change
toons:Ben Tennyson|Heatblast | Too Hot to Handle | firetornado color=#ff8a24 say="I'm hot! And I don't mean sweaty!" | @ Ben 10 (2005), Heatblast
toons:Ben Tennyson|Wildmutt | Good Boy, Bad Dog | fetchdog color=#e8792a say="Grrr... RRRAAAGH! (He said fetch.)" | @ Ben 10 (2005), Wildmutt cannot speak
toons:Ben Tennyson|Diamondhead | Hard as Diamond | crystalcage color=#9fe0c4 say="That's what I call rock solid." | @ Ben 10 (2005), Diamondhead
toons:Ben Tennyson|XLR8 | Blink and You Miss It | lapping color=#4fb4f0 say="Sorry, were you still talking?" | @ Ben 10 (2005), XLR8
toons:Ben Tennyson|Grey Matter | Inside Job | nervepinch color=#7fd84a say="The pons, the cerebellum, and... this one." | @ Ben 10 (2005), Grey Matter steering a bigger creature by its nerves
toons:Ben Tennyson|Four Arms | Four of a Kind | fourfists color=#ff5a3c say="Talk to the hands. All four of them." | @ Ben 10 (2005), Four Arms
toons:Ben Tennyson|Stinkfly | Stink Bomb | slimedrop color=#b8d83a say="Ew. And that was me holding back." | @ Ben 10 (2005), Stinkfly
toons:Ben Tennyson|Ripjaws | Something in the Water | angler color=#3f8ab8 say="Ooh, look at the pretty light..." | @ Ben 10 (2005), Ripjaws and his lure
toons:Ben Tennyson|Upgrade | Going Tech | upgradecar color=#5fe04a say="I made it better. You, not so much." | @ Ben 10 (2005), Upgrade merging with a vehicle
toons:Ben Tennyson|Ghostfreak | Ghost of a Chance | ghostride color=#a65cff say="Boo." | @ Ben 10 (2005), Ghostfreak possessing an opponent
toons:Ben Tennyson|Alien X | Motion Carried | motioncarried color=#5fe04a say="Seconded! Motion carried!" | @ Ben 10: Alien Force, "X = Ben + 2": Bellicus and Serena have to agree first
toons:Aang | Energybending | curse color=#8fd0ff say="No more fighting." | @ Avatar: The Last Airbender
toons:Aang|Avatar State Aang | Avatar State | godcomplex color=#8fe0ff drift=leaves aura=#8fe0ff sky=#0a2440 say="(a thousand lives speak at once)" | @ Avatar: The Last Airbender
toons:Toph Beifong | I Am the Greatest Earthbender | plant color=#a5783c drift=stones end=hips say="I am the greatest earthbender in the world!" | @ Avatar: The Last Airbender
toons:Zuko | Lightning Redirect | rush through color=#ff8a2a drift=embers aura=#58b8ff say="I must restore my honor!" | @ Avatar: The Last Airbender
toons:Katara | Tidal Wave | icestatue color=#8fe0ff word=FROZEN! drift=drops say="I will never, ever turn my back on people who need me!" | @ Avatar: The Last Airbender
toons:Moana | The Ocean Chose Me | rampage ride=wave drift=drops say="I am Moana of Motunui!" | @ Moana (2016)
toons:SpongeBob SquarePants | Karate Chop | rush fists color=#ffe45c say="I'm ready!" | @ SpongeBob SquarePants
toons:Homer Simpson | Why You Little | choke hand say="Why you little...!" | @ The Simpsons
toons:Garfield | Nap Time | squash obj=ball color=#ff9a3c say="I hate Mondays." | @ Garfield
toons:Scooby-Doo | Scooby Snack | chomp kind=plain color=#8a5a30 self say="Ruh-roh!" | @ Scooby-Doo
toons:Jafar | Snake Form | chomp kind=dragon color=#a8322a self drift=gems sky=#240606 say="A snake, am I?" | @ Aladdin (1992)
toons:Megamind | Dehydration Gun | puff size=1.5 say="Ollo! And goodbye!" | @ Megamind (2010)

// Muppets and Sesame Street
muppets:Miss Piggy | Hi-Yah | onepunch kick color=#ff8fc8 say="Hi-yah!" word="HI-YAH!" | @ The Muppet Show
muppets:Animal | Drum Solo | rush fists color=#ff5a4b say="Beat drums!" | @ The Muppet Show
muppets:Cookie Monster | Om Nom Nom | chomp kind=plain color=#3f7ae0 self say="Om nom nom!" | @ Sesame Street
muppets:Crazy Harry | Did Somebody Say Boom? | house kind=tnt drift=sparks say="Ah ha ha ha! Did somebody say BOOM?" | @ The Muppet Show
muppets:Swedish Chef | Bork Bork | rush color=#dfe7f2 say="Bork, bork, bork!" | @ The Muppet Show
muppets:The Count | Count the Hits | airstrike obj=bat say="One! Two! Three!" | @ Sesame Street
muppets:Gonzo | Cannonball | bomb fly say="Fire in the hole!" | @ The Muppet Show
muppets:Big Mean Carl | Swallowed Whole | chomp kind=plain color=#8a6a3a self say="I'm here for the buffet!" | @ Muppets Tonight
muppets:Fozzie Bear | Wocka Wocka | squash obj=piano say="Wocka wocka!" | @ The Muppet Show

// More Pokémon
pokemon:Snorlax | Body Slam | squash obj=ball color=#3a6a7a size=1.6 self word=SNORE! say="Snor... lax. Zzz." | @ Pokémon
pokemon:Gyarados | Hyper Beam | beam from=mouth color=#ffb347 size=1.7 drift=drops sky=#0a1a2e say="GYAAARRR!" | @ Pokémon
pokemon:Blastoise | Hydro Pump | beam from=mouth color=#58b8ff size=1.6 drift=drops say="Blaaas-TOISE!" | @ Pokémon
pokemon:Venusaur | Solar Beam | beam from=mouth color=#d8ff6a size=1.5 drift=petals say="Veeenuuu... SAUR!" | @ Pokémon
pokemon:Alakazam | Psychic | launch color=#ff8fc8 drift=sparks say="Ala... ka... ZAM!" | @ Pokémon
pokemon:Gengar | Dream Eater | souls color=#a65cff drift=eyes end=laugh say="Geeen-gar-gar-gar!" | @ Pokémon
pokemon:Machamp | Dynamic Punch | rush fists color=#ffb347 pace=1.2 say="Champ! Champ! Champ! CHAMP!" | @ Pokémon
pokemon:Hitmonlee | High Jump Kick | onepunch kick color=#ffb347 word=HI-YA! end=bow say="Hitmon! LEE!" | @ Pokémon
pokemon:Electrode | Explosion | fuse color=#ffe45c drift=sparks say="Electrode! Hee hee!" | @ Pokémon
pokemon:Voltorb | Self-Destruct | fuse color=#ffe45c pace=1.2 say="Voltorb... (ticking)" | @ Pokémon
pokemon:Zapdos | Thunder | divebomb color=#ffe45c word=ZAPDOS! drift=sparks sky=#1e1a06 say="Gyaooo! ZAP!" | @ Pokémon
pokemon:Raichu | Thunder | zap sky color=#ffe45c drift=sparks say="Raaai-CHUUU!" | @ Pokémon
pokemon:Dragonite | Hyper Beam | beam from=mouth color=#ffb347 size=1.6 drift=feathers say="Dragooo-NITE!" | @ Pokémon
pokemon:Scyther | X-Scissor | iai color=#8dff6a cuts=1 drift=leaves say="Scy! THER!" | @ Pokémon
pokemon:Meowth | Fury Swipes | claws color=#ffffff drift=coins say="Meowth! That's right!" | @ Pokémon
pokemon:Clefairy | Metronome | airstrike obj=star drift=stars say="Clefairy! Clef, clef!" | @ Pokémon

// Basketball
nba:Michael Jordan | Air Jordan | dunk word="AIR JORDAN!" color=#ff3b2a aura=#ff3b2a say="And I took that personally." | @ NBA
nba:LeBron James | Chalk Toss Slam | dunk word="KING JAMES!" color=#ffd23f drift=fluff say="Not one. Not two. Not three." | @ NBA
nba:Shaquille O'Neal | Backboard Breaker | squash obj=ball size=1.5 self word="SHAQ ATTACK!" drift=sparks say="Barbecue chicken!" | @ NBA
// Marvel, second batch
mcu:Iron Man|Bleeding Edge Iron Man | Energy Hammer | plant color=#ffd23f word=CLANG! say="It lives in my bones now." | @ Invincible Iron Man
mcu:Iron Man|Model Prime Iron Man | Morphing Blades | iai color=#ffb347 say="Any suit I need. Right now." | @ Invincible Iron Man
mcu:Iron Man|Superior Iron Man | Endo-Sym | drag color=#dfe7f2 eyes=#58c8ff say="Perfection costs 99.99 a day." | @ Superior Iron Man
mcu:Iron Man|Godbuster Iron Man | Godbuster | beam pose=palm color=#ffd23f size=1.6 drift=gears sky=#2a2408 say="This one's built for gods." | @ Tony Stark: Iron Man
mcu:Iron Man|Nanotech Mark L | Get Lost, Squidward | rampage ride=spark self color=#58c8ff word=NANOTECH! say="Get lost, Squidward." | @ Avengers: Infinity War (2018)
mcu:Captain America|Worthy Captain America | I Knew It | tempest color=#8fd0ff drift=stars aura=#8fd0ff end=sword say="Avengers... assemble." | @ Avengers: Endgame (2019)
mcu:Captain America|Hydra Supreme (Steve Rogers) | Hail Hydra | arrest word=SILENCED! say="Order has been restored." | @ Secret Empire (2017)
mcu:Thor|King Thor | All-Father Thunder | tempest color=#ffd23f drift=feathers say="Ten thousand years, and still worthy." | @ Thor: God of Thunder
mcu:Thor|Herald of Thunder Thor | Power Cosmic Storm | tempest color=#c9d8ff drift=snow say="The Black Winter comes for us all." | @ Thor (2020)
mcu:Thor|Necrosword Thor | All-Black | airstrike obj=blade color=#5a4a7a drift=skulls say="I swore no god would fall to this." | @ King Thor (2019)
mcu:Hulk|World Breaker Hulk | World Breaker | quake glow=#8dff6a word="WORLD BREAKER!" drift=stones aura=#8dff6a say="Get away. I'm going to break the world." | @ https://gamerblurb.com/articles/marvel-rivals-all-ultimates-ults-list-and-what-they-do
mcu:Hulk|Immortal Hulk | The Green Door | drag color=#2a5a2a eyes=#8dff6a drift=eyes say="Night is my time." | @ Immortal Hulk (2018)
mcu:Hulk|Maestro Hulk | Bow to the Maestro | plant color=#6a7a52 say="I was the strongest. I still am." drift=skulls | @ Hulk: Future Imperfect (1992)
mcu:Hulk|Green Scar Hulk | Warbound | greatsword color=#b8c0c8 whole drift=embers say="I came here to smash." | @ Planet Hulk
mcu:Hulk|Titan Hulk | Gamma Tsunami | quake glow=#5dff7a word="TITAN SMASH!" drift=crystals sky=#06240c say="No more Banner. No more brakes." | @ https://strategywiki.org/wiki/Marvel_vs._Capcom_3:_Fate_of_Two_Worlds/Marvel
mcu:Bruce Banner | That's My Secret | rampage ride=boar self color=#4a9a3c say="I'm always angry." word="HULK!" | @ The Avengers (2012)
mcu:Hawkeye|Goliath (Clint Barton) | Goliath | squash obj=fist self color=#8a5ac0 size=1.3 say="Who needs a bow?" | @ Avengers (1963)
mcu:Kate Bishop | Watch This! | shrinkray color=#a65cff say="Watch this!" | @ https://marvel-contestofchampions.fandom.com/wiki/Kate_Bishop
mcu:Spider-Man|Symbiote Spider-Man | Black Suit | drag color=#1c1c26 eyes=#ffffff drift=webs sky=#0a0a12 say="This feels good." | @ Spider-Man 3 (2007)
mcu:Spider-Man|Cosmic Spider-Man (Captain Universe) | Enigma Force | onepunch color=#8fd0ff glow=#8fd0ff word=COSMIC! drift=stars say="With WAY greater power..." | @ Spectacular Spider-Man (1989)
mcu:Spider-Man|Iron Spider | Instant Kill... Declined | webbed card="neighborhood Spider-Man" say="Karen, no instant kill!" | @ Avengers: Infinity War (2018)
mcu:Doctor Strange|Black Priest Doctor Strange | One Word | curse color=#c9b6ff say="...DIE." drift=runes sky=#0a0a12 | @ New Avengers (2013)
mcu:Doctor Strange|Defender Strange | Conjured Blades | airstrike obj=blade flat color=#ff9a3c drift=runes say="In the grand calculus of the multiverse..." | @ Doctor Strange in the Multiverse of Madness (2022)
mcu:Doctor Strange|Damnation Ghost Rider | Doorway to Damnation | portal color=#ff5a2a drift=cards sky=#2a0a06 say="Las Vegas. I had such hopes." | @ Doctor Strange: Damnation
mcu:Black Panther|King of the Dead Black Panther | Army of the Dead | swarm kind=ghost color=#a678ff word=WAKANDA! drift=flies say="The ancestors march with me." | @ New Avengers (2013)
mcu:Black Panther|Intergalactic Emperor T'Challa | Bast's Descent | chomp kind=plain color=#2a2440 say="Five galaxies bow." | @ https://gamerblurb.com/articles/marvel-rivals-all-ultimates-ults-list-and-what-they-do
mcu:Captain Marvel|Binary (Carol Danvers) | White Hole | bomb fly color=#ff9a3c size=1.3 drift=planets say="Meet my other half: a star." | @ Uncanny X-Men (1963)
mcu:The Wasp | In and Out | bugsize color=#ffd23f say="I do know how to throw a punch." | @ Ant-Man and the Wasp (2018)
mcu:Janet van Dyne | Wasp's Sting | bugsize color=#ffe98a word=STUNG! say="Thirty years down there. I learned things." | @ Avengers (1963)
mcu:Hank Pym | Ant Army | swarm kind=ant color=#5a2a1a word=ANTS! say="Ants have got this handled." | @ Ant-Man (2015)
mcu:Falcon | On Your Left | rampage ride=spark self color=#c0392b say="On your left." word="WHOOSH!" | @ Captain America: The Winter Soldier (2014)
mcu:Falcon|Damnation Ghost Rider | Wings of Hellfire | talons self color=#ff8a2a dark=#c0392b head=#f0ead8 cry=HSSSS! word=DAMNED! drift=embers say="On your left. Then down below." | @ Doctor Strange: Damnation
mcu:Winter Soldier|White Wolf (Bucky Barnes) | Kraken Impact | onepunch color=#c9d2dc glow=#58c8ff word=KRAKEN! say="How much for the arm? Not for sale." | @ https://gamerblurb.com/articles/marvel-rivals-all-ultimates-ults-list-and-what-they-do
mcu:Winter Soldier|Captain America (Bucky Barnes) | Shield and Pistol | shoot walk say="Steve didn't carry a gun. I do." | @ Captain America (2005)
mcu:War Machine|Iron Patriot (Rhodey) | Red, White and Boom | airstrike obj=missile flat color=#ff5a4b say="It tested well with focus groups." | @ Iron Man 3 (2013)
mcu:Pepper Potts | Rescue | beam pose=palm color=#8fd0ff say="Oh my God. That was really violent." | @ Iron Man 3 (2013)
mcu:Howard Stark | Stark Expo | rampage ride=car color=#c0392b word=VROOM! say="I finally got the car to fly!" | @ Captain America: The First Avenger (2011)
mcu:Happy Hogan | Badge Required | arrest say="Where's your badge?" word="ESCORTED OUT!" | @ Iron Man 3 (2013)
mcu:Gamora | Deadliest Woman in the Galaxy | iai color=#8dffb0 say="I was the favorite daughter." | @ Guardians of the Galaxy (2014)
mcu:Nebula | Shock Batons | zap color=#58c8ff say="I will never stop until this is done." | @ Guardians of the Galaxy (2014)
mcu:Cosmo the Spacedog | Good Dog | forcefield color=#ffb8dc say="Is good dog!" | @ Guardians of the Galaxy Vol. 3 (2023)
mcu:Adam Warlock | Golden Comet | launch color=#ffd23f drift=gems aura=#ffd23f say="Him? Oh. I'm him." | @ Guardians of the Galaxy Vol. 3 (2023)
mcu:Adam Warlock|Magus (Corrupted Warlock) | The Magus Feeds | souls color=#c98bff drift=gems say="Worship me. You have no choice." | @ Strange Tales (1951)
mcu:Taserface | Metaphorical | zap color=#ffe45c say="I am Taserface!" | @ Guardians of the Galaxy Vol. 2 (2017)
mcu:Taserface|Overkill | Overkill | bomb color=#ff5a4b drift=gears pace=1.15 say="It's metaphorical!" | @ Guardians of the Galaxy
mcu:Ayo | Spear of the Dora Milaje | launch color=#ffd23f say="The Dora Milaje have jurisdiction." | @ The Falcon and the Winter Soldier (2021)
mcu:Shuri | Panther Gauntlets | beam pose=palm color=#a678ff say="Did you freeze? Like an antelope in headlights!" | @ Black Panther (2018)
mcu:M'Baku | Glory to Hanuman | flail say="Glory to Hanuman!" | @ Black Panther (2018)
mcu:Nakia | Ring Blades | whirl color=#8dffb0 word="RING BLADES!" say="I would make a great queen, because I am stubborn." | @ Black Panther (2018)
mcu:Namor | Horn of Proteus | chomp kind=dragon color=#3a7a8a drift=drops sky=#062a3a say="Imperius Rex!" | @ https://gamerblurb.com/articles/marvel-rivals-all-ultimates-ults-list-and-what-they-do
mcu:Namor|Phoenix Five Namor | Phoenix Tide | rampage ride=wave color=#ff8a3c word=TIDE! drift=embers say="I flood nations, and the sea burns." | @ Avengers vs. X-Men (2012)
mcu:Attuma | Tide of Talokan | rampage ride=wave color=#2a6a9a word=SPLASH! say="I am the strongest in Talokan." | @ Black Panther: Wakanda Forever (2022)
mcu:Ironheart | Heart Beam | beam pose=palm color=#ff8fc8 say="I built this in a garage. Your turn." | @ Ironheart (2025)
mcu:Valkyrie | Dragonfang | rampage ride=horse color=#ffffff word=VALKYRIE! say="This is the last drink you'll get." | @ Thor: Love and Thunder (2022)
mcu:Odin|Young Odin (Prehistoric Avengers) | First Host | plant color=#ffd23f drift=embers sky=#2a1606 say="I drank with the Phoenix. You are nothing." | @ Marvel Legacy (2017)
mcu:Odin|Odin in Destroyer Armor | The Destroyer | beam from=eyes color=#ff8a2a size=1.5 drift=gears say="Now you face the Destroyer." | @ Thor (2011)
mcu:Hela | Goddess of Death | airstrike obj=blade color=#3f8a62 drift=crystals say="What, were you expecting someone else? Kneel." | @ Thor: Ragnarok (2017)
mcu:Hela | Night Wings | swarm kind=crow color=#454558 word="CAW!" | @ https://gamerblurb.com/articles/marvel-rivals-all-ultimates-ults-list-and-what-they-do
mcu:Heimdall | Open the Bifrost | orbit say="I see you. I see you leave." | @ Thor (2011)
mcu:Sif | Shield-Maiden | iai color=#ff5a4b say="Have at thee!" | @ Thor (2011)
mcu:Korg | Pamphlets | squash obj=meteor color=#8a7a62 say="Piss off, ghost!" | @ Thor: Ragnarok (2017)
mcu:Hercules | The Gift of Battle | whirl color=#ffd23f word=OLYMPUS! say="I offered thee the Gift!" | @ Incredible Hercules
mcu:Thanos|King Thanos | End of All Things | greatsword color=#8d6bff drift=bones say="I have won. What else is there?" | @ Thanos (2016)
mcu:Ultron|Phalanx Ultron | Assimilation | candy color=#ffd23f drift=code say="We are all Phalanx now." | @ Annihilation: Conquest (2007)
mcu:Ultron|Ultron Pym | Father and Son | bugsize color=#ff5a4b word=FATHER! say="Hello, Father." | @ Avengers: Rage of Ultron (2015)
mcu:Red Skull | Tesseract Pistol | shoot plasma color=#58c8ff say="There are no limits to my power!" | @ Captain America: The First Avenger (2011)
mcu:Red Skull|Red Onslaught | Wave of Hatred | copycat color=#ff3b2a word=HATE! drift=skulls say="I AM Onslaught!" | @ Avengers & X-Men: AXIS (2014)
mcu:Vulture | Dropped From a Great Height | piledriver word=SPLAT! say="The world's changing. Time we change, too." | @ Spider-Man: Homecoming (2017)
mcu:Sandman | Sandstorm | tempest sand say="I just want to see my daughter." | @ Spider-Man 3 (2007)
mcu:Ego | The Expansion | drag color=#58a8ff eyes=#ffffff drift=planets say="I had to become more. More me." | @ Guardians of the Galaxy Vol. 2 (2017)
mcu:Ronan the Accuser | You Are Accused | plant color=#6a5aa0 say="I accuse you." | @ Guardians of the Galaxy (2014)
mcu:Abomination | Give Me a Real Fight | plant color=#6a7a3a word=HARLEM! drift=stones say="Is that it? Is that all you've got?" pace=.9 | @ The Incredible Hulk (2008)
mcu:Whiplash | Grand Prix | lash color=#ffb347 say="If you could make God bleed..." | @ Iron Man 2 (2010)
mcu:Obadiah Stane | Iron Monger | squash obj=fist self color=#6a7078 size=1.3 say="In a cave! With a box of scraps!" | @ Iron Man (2008)
mcu:The Collector | One for the Collection | chained color=#c9b6ff card="EXHIBIT 7" word=SOLD! say="I present to you... you." | @ Guardians of the Galaxy (2014)
mcu:Grandmaster | The Melt Stick | toasty hands color=#ffd23f word=MELTED! say="I pardon you... from life." | @ Thor: Ragnarok (2017)
mcu:Wong | Sling Ring | portal color=#ff8a4b pace=1.15 drift=pages say="Wong. Just Wong." | @ Doctor Strange (2016)
mcu:Mordo | The Bill Comes Due | souls close color=#5dff9a say="The bill comes due." | @ Doctor Strange (2016)
mcu:Xu Wenwu | Ten Rings | airstrike obj=laser flat color=#58a8ff drift=rings aura=#58a8ff say="A blood debt has to be paid by blood." | @ Shang-Chi and the Legend of the Ten Rings (2021)
mcu:Katy | Into the Neck | shoot one color=#ffb347 say="Aim at nothing, hit nothing. I aimed." | @ Shang-Chi and the Legend of the Ten Rings (2021)
mcu:Ms. Marvel | Embiggen | squash obj=fist color=#c98bff size=1.2 say="Embiggen!" | @ Ms. Marvel (2014)
mcu:She-Hulk | Road Rage | rampage ride=car color=#3f9a4a word="ROAD RAGE!" say="Objection! Overruled!" | @ https://tvtropes.org/pmwiki/pmwiki.php/Characters/MarvelVsCapcom3MarvelCharacters
mcu:Moon Knight|Mr. Knight | Dapper Batons | clonk kind=cane color=#ffffff say="Terribly sorry about your teeth." | @ Moon Knight (2022)
mcu:Moon Knight|Jake Lockley (Moon Knight) | Blackout | blackout color=#ffffff say="Hoy te toca perder." | @ Moon Knight (2022)
mcu:Yelena Belova | Such a Poser | flurry fin=kick say="Such a poser." color=#ffe98a | @ Black Widow (2021)
mcu:Red Guardian | KGB Beatdown | flurry color=#ff5a4b word=DA! say="I am Red Guardian! Captain of Russia!" | @ https://marvel-contestofchampions.fandom.com/wiki/Red_Guardian
mcu:Taskmaster | Seen It, Learned It | copycat color=#ff9a3c word=MEMORIZED! say="I only had to see that once." | @ Black Widow (2021)
mcu:John Walker | Shield, Hard Way | plant color=#3f5aa0 say="I AM Captain America!" | @ The Falcon and the Winter Soldier (2021)
mcu:Zemo | Divide and Conquer | bangflag say="An empire toppled by its enemies can rise again." | @ Captain America: Civil War (2016)
mcu:Sharon Carter | Agent 13 | shoot one say="The world tells you to move. You say no." | @ Captain America: The Winter Soldier (2014)
mcu:Nick Fury | Helicarrier Strike | airstrike obj=missile ships say="I've got my eye on you." | @ The Avengers (2012)
mcu:Maria Hill | S.H.I.E.L.D. Response | arrest say="You've been debriefed." | @ The Avengers (2012)
mcu:Phil Coulson | So That's What It Does | beam pose=palm color=#ff9a3c say="So that's what it does." | @ The Avengers (2012)
mcu:Peggy Carter | Right Hook | onepunch color=#c0392b word=WALLOP! say="You haven't a bloody clue, have you?" | @ Captain America: The First Avenger (2011)
mcu:Jimmy Woo | FBI Close-Up Magic | arrest say="Jimmy Woo, FBI." | @ WandaVision (2021)
mcu:Darcy Lewis | Tased | zap color=#8fd0ff say="He was freaking me out!" | @ Thor (2011)
mcu:Ghost | Phased | phase color=#dfe7f2 say="It hurts. It always hurts." | @ Ant-Man and the Wasp (2018)
mcu:Ned Leeds | Guy in the Chair | clonk kind=laptop say="Guy in the chair!" | @ Spider-Man: Homecoming (2017)
mcu:Ned Leeds|Hobgoblin (Ned Leeds) | Jack-o'-Lanterns | airstrike obj=fireball color=#ff8a2a say="Guy in the chair. Goblin on the glider." | @ Amazing Spider-Man (1963)
mcu:MJ | Mace | clonk kind=hammer color=#8d95a3 say="If you expect disappointment, you can't be disappointed." | @ Spider-Man: Far From Home (2019)
mcu:Aunt May | Handbag | clonk kind=bag color=#8a4a6a say="With great power must also come a good handbag." | @ Spider-Man
mcu:Ikaris | Eye Beams | beam from=eyes color=#ffd23f drift=stars end=armsUp say="I was made for this." | @ Eternals (2021)
mcu:Thena | Golden Arms | greatsword color=#ffe9a8 say="We have loved these people since we got here. You, less." | @ Eternals (2021)
mcu:Makkari | Sonic Boom | rush through color=#ffb347 say="(signs) Too slow." | @ Eternals (2021)
mcu:Gilgamesh | The Strongest Eternal | quake glow=#ffd23f say="And I baked a pie, too." | @ Eternals (2021)
mcu:Ajak | Prime Eternal | lullaby color=#ffd23f say="Now, have faith." | @ Eternals (2021)
mcu:Kingo | Finger Guns | shoot dots color=#ffd23f plasma say="And... cut! Print it!" | @ Eternals (2021)
mcu:Druig | Everybody Stop | puppet color=#ffd23f say="Enough." | @ Eternals (2021)
mcu:Phastos | Uni-Mind Bands | forcefield color=#ffd23f say="I did tell you I'd figure it out." | @ Eternals (2021)
mcu:Sprite | Only an Illusion | otherselves color=#ffd23f say="I've been a child for 7,000 years. I cheat." | @ Eternals (2021)
mcu:Monica Rambeau | All the Light | beam pose=palm color=#fff3c8 drift=sparks aura=#fff3c8 say="I can be any light there is." | @ The Marvels (2023)
mcu:America Chavez | Star Portal | portal color=#58a8ff say="Holy moly. Watch your step!" | @ Doctor Strange in the Multiverse of Madness (2022)
mcu:Echo | Read Your Moves | copycat color=#d8a05a word=ECHO! say="(signs) I saw that punch coming." | @ Daredevil (1998)
mcu:Echo|Phoenix (Maya Lopez) | Phoenix Echo | toasty color=#ff9a3c word=PHOENIX! drift=notes aura=#ff9a3c say="I can feel the whole universe drum." | @ Avengers (2018)
mcu:Jessica Jones | Not in the Mood | flail say="I don't do hugs. Get up. Or don't." | @ Jessica Jones (2015)
mcu:Luke Cage | Sweet Christmas | onepunch color=#ffd23f say="Sweet Christmas." | @ Luke Cage (2016)
mcu:The Punisher|Fist of the Beast | Flames of the Beast | toasty color=#c0392b word="THE BEAST!" drift=skulls sky=#2a0606 say="Not enough. Never enough." | @ The Punisher (2022)
mcu:The Punisher|War Machine Armor (Frank Castle) | Final Judgement | airstrike obj=missile flat say="Borrowed the suit. Kept the job." | @ https://gamerblurb.com/articles/marvel-rivals-all-ultimates-ults-list-and-what-they-do
mcu:Deadpool|Zenpool | Inner Peace | lullaby color=#8fd0ff word=NAMASTE say="Breathe out the violence, friend." | @ Uncanny Avengers (2015)
mcu:Wolverine|Old Man Logan | One Last Time | iai color=#eef4ff drift=leaves pace=.85 say="So this is what it feels like." | @ Logan (2017)
mcu:Wolverine|Hellverine (Logan) | Hellfire Claws | claws flips color=#ff8a2a glow=#ff5a2a word=SNIKT! drift=embers say="Hell wanted me back, bub." | @ Hellverine (2024)
mcu:Wolverine|Phoenix Wolverine | Phoenix Claws | claws flips color=#ffd23f glow=#ff8a2a word=SNIKT! drift=feathers say="End of the world, bub. Brought claws." | @ Wolverine
mcu:Wolverine|Weapon X Wolverine | Weapon X | blackout color=#ff3b2a word=SNIKT,SNIKT,ARGH,SNIKT,CRASH drift=bones say="RRRAAARGH!" | @ Marvel Comics Presents: Weapon X (1991)
mcu:Elektra | You Never See Her | blackout color=#ff3b2a word=SHNK,HUH?,SHNK,WHO?,SHNK say="I like to play with my food." | @ Daredevil (2016)
mcu:Miek | Knives for Hands | claws color=#c9d2dc word=SLICE! say="Skrrrk! Pew pew!" | @ Thor: Ragnarok (2017)
mcu:Sentry|The Void (Sentry) | The Void | drag color=#2a2440 eyes=#ffffff drift=eyes say="Everyone ends up in the dark." | @ Thunderbolts* (2025)
mcu:Sentry|Death Seed Sentry | Death Seed | souls color=#8d95a3 drift=bones say="I already died, $foe. It's easy." | @ Uncanny Avengers (2012)
mcu:Valentina Allegra de Fontaine | Plausible Deniability | arrest say="I was never here." word="DISAPPEARED!" | @ Thunderbolts* (2025)
mcu:Bill Foster | Project Goliath | squash obj=boot self color=#6a5a3a size=1.8 say="Twenty-one feet. That was my record." | @ Ant-Man and the Wasp (2018)
mcu:Jean Grey|Dark Phoenix | Star Eater | blackhole color=#ff5a2a drift=embers say="I hunger! For joy! For a star!" | @ X-Men (1963), the Dark Phoenix Saga
mcu:Jean Grey|Phoenix Force Jean Grey | Phoenix Rage | toasty color=#ffb347 word=RISE! drift=stars say="Now and forever, I am Phoenix!" | @ https://strategywiki.org/wiki/Marvel_vs._Capcom_3:_Fate_of_Two_Worlds/Marvel
mcu:Doctor Doom|Sorcerer Supreme Doctor Doom | Supreme Sorcery | portal color=#5dff7a say="Doom dismisses you." | @ One World Under Doom (2025)
mcu:Doctor Doom|Infamous Iron Man (Victor von Doom) | Photon Array | airstrike obj=laser flat fly color=#5dff7a drift=gears say="Doom can be a hero, too." | @ https://strategywiki.org/wiki/Marvel_vs._Capcom_3:_Fate_of_Two_Worlds/Marvel
mcu:Doctor Doom|Doom 2099 | Doom 2099 | shoot plasma color=#5dff7a say="One century or another, Doom rules." | @ Doom 2099 (1993)
mcu:Invisible Woman | Force Bubble | forcefield color=#8fd0ff drift=bubbles sky=#0a1e3a pace=.9 say="You never saw this coming." | @ Fantastic Four (2005)
mcu:The Thing|Angrir, Breaker of Souls | Breaker of Souls | plant color=#5a4a6a word=ANGRIR! drift=runes sky=#1a0a24 say="Ben Grimm is not at home." | @ Fear Itself (2011)
mcu:H.E.R.B.I.E. | Baby-Proofing | clonk kind=wrench color=#c9d2dc say="Bee-boop. Baby is safe." | @ The Fantastic Four: First Steps (2025)
mcu:Silver Surfer|Silver Surfer Black | Black Alchemy | transmute into=dark color=#8d95a3 word=CRUMBLE! drift=gems say="Even in the dark, I glow." | @ Silver Surfer: Black (2019)
mcu:Mole Man | Moloids | swarm kind=ghost color=#d8c8a0 word="FROM BELOW!" say="The surface world will rue this day!" | @ Fantastic Four (1961)
mcu:Stick | Blind Master | clonk kind=cane color=#8a5a30 say="Surround yourself with soft stuff, you go soft." | @ Daredevil (2015)
mcu:The Watcher | I Do Not Interfere | flick color=#d8c8a8 trim=#58a8ff say="I cannot interfere... much." | @ What If...? (2021)
mcu:Tiamut the Dreaming Celestial | The Emergence | quake glow=#ffb347 word=EMERGENCE! drift=moons say="At last... I wake." | @ Eternals (2021)
mcu:Eson the Searcher | Judged and Burned | antimatter color=#a65cff drift=gems say="This world failed the search." | @ Guardians of the Galaxy (2014)
mcu:Exitar the Exterminator | Exterminated | squash obj=boot self color=#b8903a size=2 drift=bones say="The verdict is thumbs down." | @ Thor (1966)
mcu:Nezarr the Calculator | Zero | flick color=#3f6a9a drift=code say="You amount to zero." | @ Eternals (1976)
mcu:Ziran the Tester | Test Failed | pieces word=FAILED! drift=atoms sky=#2a1206 say="You have failed the test." aura=#ff5a4b | @ in character: he tests what the Host has made
mcu:Jemiah the Analyzer | Analyzed | beam from=eyes color=#8dff9a size=1.4 drift=atoms say="Analysis complete. Nothing worth keeping." | @ Thor (1966)
mcu:Gammenon the Gatherer | Gathered | blackhole color=#ffd23f drift=flies say="One more for the collection." | @ Eternals (1976)
mcu:Hargen the Measurer | Measured, Found Wanting | flick color=#8a4a3a drift=stones say="Too short." | @ Eternals (1976)
mcu:Oneg the Prober | Probed | beam pose=palm color=#58c8ff size=1.5 drift=eyes say="This will only hurt once." | @ Eternals (1976)
mcu:Tefral the Surveyor | Surveyed and Cleared | squash obj=fist self color=#c9843a size=1.7 drift=pages say="This plot is cleared for building." | @ Eternals (1976)
mcu:Cyclops|Phoenix Five Cyclops | Phoenix Blast | beam from=eyes color=#ff8a2a size=1.9 drift=feathers say="No more half measures." | @ Avengers vs. X-Men (2012)
mcu:Storm | Omega Hurricane | tempest color=#9fd8ff drift=drops aura=#9fd8ff say="I summon the full power of the storm!" | @ https://gamerblurb.com/articles/marvel-rivals-all-ultimates-ults-list-and-what-they-do
mcu:Storm | Hail Storm | tempest ice color=#d8f4ff | @ https://strategywiki.org/wiki/Marvel_vs._Capcom_3:_Fate_of_Two_Worlds/Marvel
mcu:Beast | Oh My Stars and Garters | launch color=#3f7ae0 say="Oh my stars and garters!" | @ X-Men
mcu:Beast|Cat-Beast | Feline Fury | claws color=#8fb8ff say="Oh my stars and garters. And whiskers." | @ New X-Men (2001)
mcu:Gambit|Horseman Death | Death Charge | fuse color=#c98bff word=CHARGED! drift=bones sky=#14081e say="Death deals the last card." | @ X-Men (1991)
mcu:Kitty Pryde | Phased | phase color=#ffb8dc say="Professor Xavier is a jerk. So are you." | @ Astonishing X-Men (2004)
mcu:Kitty Pryde|Black Vortex Kitty | Cosmic Phase | phase color=#c98bff drift=stars say="I can walk through stars now." | @ The Black Vortex (2015)
mcu:Mystique | Another You | copycat color=#3f7ae0 word=MYSTIQUE! say="Even your own face betrays you." | @ X-Men (2000)
mcu:Mystique|Radiation Mystique | Talons | claws color=#8dff6a say="Mutant and glowing proud." | @ X-Men
mcu:Sabretooth|Weapon X Sabretooth | Adamantium Fury | claws flips color=#eef4ff drift=gears say="Now I got the metal, too." | @ Wolverine
mcu:Apocalypse | Survival of the Fittest | squash obj=hammer self color=#4a5a8a size=1.3 say="Only the strong survive." | @ X-Men
mcu:Juggernaut|Kuurth, Breaker of Stone | Breaker of Stone | rampage ride=spark self color=#58c8ff word=KUURTH! drift=runes sky=#06182e say="Kuurth breaks. Kuurth does not stop." | @ Fear Itself (2011)
mcu:Juggernaut|Captain Universe | Uni-Power | rampage ride=spark self color=#ffffff word=UNSTOPPABLE! drift=stars aura=#ffffff say="Nothing stops the Uni-Power!" | @ Captain Universe
mcu:Juggernaut|Trion Juggernaut | Crimson Gem | rampage ride=spark self color=#ff3b2a word=TRION! drift=gems say="Cyttorak gave me ALL of it." | @ X-Men (1963)
mcu:Mister Sinister | Army of Sinisters | swarm kind=kin color=#c0392b word=SINISTERS! drift=gems say="Divine. I do so love my work." | @ Uncanny X-Men (2011)
mcu:Mister Sinister|Dreaming Celestial Sinister | Celestial Copies | swarm kind=kin color=#ffd23f word=COPIES! drift=stars say="A whole species, and all of them me." | @ Uncanny X-Men (2011)
mcu:Captain Carter | Hydra Stomper Style | allday say="Brilliant. Who's next?" | @ What If...? (2021)
mcu:Erik Selvig | Doctorate in Clonking | clonk kind=book color=#2a5a8a say="I've had a god in my brain. I don't recommend it." | @ Thor (2011)
mcu:Blade|Switchblade | Darkhold Harvest | souls close color=#ff3b2a drift=bats say="Every vampire there is. All in me." | @ Blade
mcu:Blade|Varnae-Possessed Blade | First Bite | swarm kind=crow color=#3a0c14 word=FEED! drift=bats say="The first vampire drinks first." | @ Blood Hunt (2024)
mcu:Blade|Blade Knight | Crescent Blade | greatsword color=#eef4ff say="By moonlight, I cut the night." | @ Marvel Comics
mcu:Vulcan | Emperor Vulcan | souls color=#ffb347 drift=sparks say="I am Emperor. Kneel or burn." | @ War of Kings (2009)
mcu:Vulcan|Kid Vulcan | Trainee Blast | beam pose=palm color=#ffb347 size=.8 say="Was that good, Professor?" | @ X-Men
mcu:Surtur | Ragnarok | greatsword color=#ff8a2a say="Tremble before me!" | @ Thor: Ragnarok (2017)
mcu:Surtur|Eternal Flame Surtur | Asgard's Doom | squash obj=meteor color=#ff5a2a size=1.6 drift=embers say="My crown! Asgard's doom is here!" | @ Thor: Ragnarok (2017)
mcu:Gladiator (Marvel) | Strontian Stare | beam from=eyes color=#ff5a4b drift=feathers say="I do not doubt. So I do not lose." | @ X-Men (1963)
mcu:Gladiator (Marvel)|Captain Universe Gladiator | Uni-Power Flight | launch color=#ffffff drift=planets aura=#ffffff say="Confidence? I am certainty." | @ Captain Universe
mcu:Wonder Man | Movie Star Punch | onepunch color=#ff5a4b say="Ready for my close-up." drift=stars end=bow | @ West Coast Avengers
mcu:Wonder Man|Pure Ionic Wonder Man | Ionic Burst | bomb color=#c98bff drift=atoms aura=#c98bff say="No body. No limits." | @ Avengers
mcu:Wonder Man|Zombie Wonder Man | Undead Rush | chomp kind=plain color=#7a9a6a self drift=flies say="Sorry. So... hungry." | @ Marvel Zombies
mcu:Knull|King in All | Light and Darkness | antimatter color=#ffffff drift=moons say="Light and dark. Both mine." | @ King in Black
mcu:Ghost Rider (Johnny Blaze)|King of Hell | Damnation Stare | drag color=#c0392b eyes=#ffd23f drift=skulls say="Hell has one throne. I'm on it." | @ Damnation
mcu:Ghost Rider (Johnny Blaze)|Zombie Ghost Rider | Hungry Hellfire | chomp kind=plain color=#ff8a2a drift=skulls say="Your soul... smells delicious." | @ Marvel Zombies
mcu:Venom|King in Black | Hive King | drag color=#15151c eyes=#ff3b2a drift=drops say="We are Venom. All of us." | @ King in Black
mcu:Mephisto | Deal's a Deal | pit fire say="A deal is a deal." drift=pages sky=#2a0606 end=bow | @ Ghost Rider (2007)
mcu:Proxima Midnight | Star-Forged Spear | airstrike obj=laser color=#58a8ff say="He's not alone. Neither am I." | @ Avengers: Infinity War (2018)
mcu:Corvus Glaive | From Behind | iai color=#ffb347 say="You'll have died for nothing." | @ Avengers: Infinity War (2018)
// DC, second batch
dc:Superman|Superman Prime One Million | A Million Years of Sun | bomb fly color=#ffd23f size=1.5 drift=planets aura=#ffd23f say="I spent a million years in the sun." | @ DC One Million (1998)
dc:Superman|Kingdom Come Superman | Lost in Orbit | orbit drift=leaves aura=#ff5a4b pace=.9 say="I've made my decision." | @ Kingdom Come (1996); same finisher, he does not kill either
dc:Superman|Superman Blue | Electric Blue | zap color=#58a8ff drift=sparks say="Been a bit of a static day." | @ Superman (1987), the Electric Superman story
dc:Superman|Superman Red | Electric Red | zap color=#ff5a4b drift=sparks pace=1.25 say="Act first, think later!" | @ Superman Red/Superman Blue (1998)
dc:Superman|Superman Doomed | Doomed | flail drift=bones sky=#1a1f0a pace=1.15 say="I can't... hold him back!" | @ Superman: Doomed (2014)
dc:Batman|Red Death Batman | Red Death | rush black color=#ff3b2a through drift=bats say="I'm the Batman. And the Flash. Run." | @ Batman: The Red Death (2017)
dc:Batman|Dawnbreaker Batman | Blackout | blackout color=#8dff6a drift=bats sky=#041a08 say="With darkness black, I choke the light!" | @ Batman: The Dawnbreaker (2017)
dc:Batman|Murder Machine Batman | Protocol: Alfred | swarm kind=drone color=#ff3b2a word=PROTOCOL! say="Alfred Protocol: complete." | @ Batman: The Murder Machine (2017)
dc:Batman|Devastator Batman | Devastator | onepunch color=#8d95a3 word=DEVASTATED! drift=bones aura=#8d95a3 say="I know how to beat gods. I became the answer." | @ Batman: The Devastator (2017)
dc:Batman|Hellbat Armor Batman | Hellbat | airstrike obj=missile flat color=#ff5a4b drift=embers sky=#2a0a06 say="Forged by the whole League." | @ Batman and Robin (2011)
dc:Batman|Kingdom Come Batman | Bat-Knights | swarm kind=drone color=#58c8ff word=BAT-KNIGHTS! say="Gotham is under control. Mine." | @ Kingdom Come (1996)
dc:Wonder Woman|Witching Hour Wonder Woman | Witching Hour | souls color=#c98bff drift=moons sky=#1a0a2e say="Hecate's mark burns bright." | @ Wonder Woman and Justice League Dark: The Witching Hour (2018)
dc:Wonder Woman|Flashpoint Wonder Woman | Queen of War | greatsword color=#ffd23f say="Themyscira takes no prisoners." | @ Flashpoint (2011)
dc:Wonder Woman|Golden Eagle Armor Wonder Woman | Golden Eagle | launch color=#ffd23f drift=feathers aura=#ffd23f say="Nothing good is born from lies." | @ Wonder Woman 1984 (2020)
dc:The Flash (Barry Allen) | Speed Zone | orbit say="Once round the world." | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:The Flash (Barry Allen)|Future Flash (Barry Allen) | Out of Time | ages color=#58a8ff say="I came back to fix this. You first." | @ The Flash (2011)
dc:Green Lantern (Hal Jordan)|Parallax Hal Jordan | Parallax | drag color=#c9b81e eyes=#ffd23f drift=eyes say="I can put everything right. Without you." | @ Emerald Twilight (1994)
dc:Green Lantern (Hal Jordan)|The Spectre (Hal Jordan) | Judgement | pit fire say="Be judged." drift=skulls sky=#062a14 | @ The Spectre (2001)
dc:Green Lantern (Hal Jordan)|White Lantern Hal Jordan | White Light | beam pose=palm color=#ffffff drift=petals aura=#ffffff say="Live. But sit down." | @ Blackest Night (2009)
dc:Green Lantern (John Stewart)|Ascended John Stewart | Godstorm | tempest color=#8dffb0 drift=planets say="I rebuilt the stars. I can lift you." | @ Green Lantern (2021)
dc:Aquaman|Water-Hand Aquaman | Water Hand | choke color=#58b8ff say="The Lady of the Lake lent me a hand." | @ Aquaman (2003)
dc:Mera | Hard Water | forcefield color=#2ad0c0 word=SPLASH! drift=drops sky=#06283a say="Redheads. You gotta love 'em." | @ Aquaman (2018)
dc:Martian Manhunter | Phased | phase color=#5dbf5a drift=planets say="I am J'onn J'onzz. Last of the Green Martians." | @ Justice League Unlimited
dc:Martian Manhunter|Fernus the Burning | The Burning | toasty color=#ff8a2a word=FERNUS! drift=embers sky=#2a0a06 say="Mars burned. Now you." aura=#ff8a2a pace=.85 | @ JLA: Trial by Fire (2003)
dc:Shazam|King Shazam | Dark Lightning | zap sky color=#c98bff say="The Rock of Eternity has one king." | @ Dark Nights: Metal
dc:Green Arrow | Arsenal Assault | airstrike obj=arrow flat color=#5dbf5a say="You have failed this city." | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:Green Arrow | Boxing Glove Arrow | onepunch color=#5dbf5a word="BOXING GLOVE!" | @ Justice League Unlimited
dc:Hawkgirl | The Power of Nth | plant color=#ffd23f say="Less talking, more hitting." | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:Hawkman | Nth Metal | piledriver word="NTH METAL!" say="I've lived a hundred lives. You get one." | @ Black Adam (2022)
dc:Doctor Fate | Order Over Chaos | glassworld color=#ffd23f drift=runes say="Chaos has no place here." | @ Black Adam (2022)
dc:John Constantine | Go to Hell | pit fire say="Go to hell. Tell them I sent you." | @ Constantine (2005)
dc:Swamp Thing|Parliament of Trees Swamp Thing | Parliament of Trees | drag color=#3f7a34 eyes=#ff5a3c drift=leaves say="The Green... has voted." | @ Swamp Thing
dc:The Atom (Ray Palmer) | Dwarf Star Uppercut | bugsize color=#58a8ff word=ATOMIC! say="Small mistake, $foe." | @ Justice League Unlimited
dc:Firestorm | Transmuted | transmute into=candy color=#ff8a2a word=POOF! drift=atoms say="Ronnie, think of something! ...Candy?" | @ Firestorm
dc:Plastic Man | Falling Anvil. No, Me. | squash obj=anvil color=#d63a34 say="Heads up!" self | @ Batman: The Brave and the Bold
dc:Mister Miracle | Great Escape, for Beginners | chained say="I can always escape. Can you?" | @ Mister Miracle (1971)
dc:Big Barda | Mega-Rod | plant color=#ffd23f word=BARDA! say="Nobody hurts my Scott." | @ Mister Miracle (1971)
dc:Booster Gold | Sponsored Knockout | forcefield color=#ffd23f say="Did somebody film that?" | @ Booster Gold (1986)
dc:Blue Beetle (Jaime Reyes) | Scarab Blade | greatsword color=#58a8ff say="Khaji, no killing! Okay, good sword." | @ Blue Beetle (2023)
dc:Blue Beetle (Jaime Reyes)|Khaji Da Full-Control Beetle | Full Control | airstrike obj=laser flat color=#58a8ff say="Host objection noted. Ignored." | @ Blue Beetle (2023)
dc:Red Tornado | Red Tornado | tempest color=#ff5a4b say="I am not human. I have simply won." | @ Justice League Unlimited
dc:Captain Atom | Quantum Leak | fuse color=#ffb347 drift=atoms aura=#c9d2dc say="Everybody stand back. I'm leaking." | @ Justice League Unlimited
dc:Vixen | Tantu Totem | menagerie color=#e0a03c dark=#a86a1e word=TANTU! say="The whole kingdom answers." | @ Justice League Unlimited
dc:Supergirl (Kara Zor-El)|Red Lantern Supergirl | Rage Plasma | beam from=mouth color=#ff2a3a drift=drops sky=#2a0408 say="RAAAGE! Oh, that felt good." | @ Red Daughter of Krypton (2014)
dc:Power Girl | Power Punch | onepunch color=#ff5a4b word=POWER! drift=stars say="My face is up here. So's my fist." | @ Power Girl (2009)
dc:Raven|White Raven | White Light | bubbles color=#ffffff say="For once, I feel... light." | @ The New Teen Titans
dc:Beast Boy | Zoo's Open | menagerie say="Dude! Did you SEE that?" | @ Teen Titans (2003)
dc:Beast Boy|Starro Beast Boy | Starro's Will | engulf color=#c98bff drift=stars sky=#1e0a34 say="I am we. We are one. Dude." | @ Dark Crisis
dc:Robin (Damian Wayne) | Grandson of the Demon | iai color=#ff5a4b say="-Tt-. Pathetic." | @ Batman and Robin (2009)
dc:Red Robin (Tim Drake) | Bo Staff | whirl color=#ff5a4b word="RED ROBIN!" say="I worked you out before you got here." | @ Red Robin (2009)
dc:Red Hood | Two Guns | shoot walk color=#ff5a4b say="Batman would let you walk. I'm not him." | @ Batman: Under the Red Hood (2010)
dc:Batgirl (Barbara Gordon) | Batarang Storm | airstrike obj=bat flat color=#8a6ad0 say="Library's closed." | @ Batman: The Animated Series
dc:Batwoman | Red Knight | launch color=#ff3b2a say="I served. I'm still serving." | @ Batwoman (2011)
dc:Cassandra Cain | Read Every Move | flurry quiet say="(nods)" | @ Batgirl (2000)
dc:Huntress | Crossbow | shoot one color=#a65cff say="I don't have rage issues!" | @ Birds of Prey (2020)
dc:Alfred Pennyworth | Will There Be Anything Else? | clonk kind=pan say="Will that be all?" | @ Batman
dc:Alfred Pennyworth|The Outsider | The Outsider | choke color=#d8d0e8 drift=bats say="Will that be all, sir? It will." | @ Detective Comics (1937) #334
dc:Lucius Fox | It Comes in Black | rampage ride=truck color=#2a2a34 say="Oh, the Tumbler?" word="VROOM!" | @ Batman Begins (2005)
dc:Commissioner James Gordon | Gotham P.D. | arrest say="By the book!" | @ Batman: The Animated Series
dc:Commissioner James Gordon|Batman (Superheavy) | Rookie Rockets | airstrike obj=missile flat say="I'm too old for this robot." | @ Batman: Superheavy (2015)
dc:Lex Luthor | Coordinates Received | zap sky color=#5dff7a | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:Lex Luthor|Apex Lex | Apex Predator | claws color=#5dff7a glow=#5dff7a word=APEX! drift=crystals say="Be your worst self. I am." | @ Justice League (2018)
dc:Lex Luthor|Superman-Lex in Apokolips Armor | Apokolips Fire | toasty hands color=#ff5a2a word=APOKOLIPS! say="Metropolis has its Superman. Me." | @ Action Comics (2016)
dc:Darkseid|Infinite Frontier Darkseid | Omega Sanction | blackhole color=#ff3b2a drift=planets say="Every Earth already kneels." | @ Infinite Frontier (2021)
dc:Brainiac | Bottled City | snowglobe color=#8dff6a drift=code say="I have all of your knowledge. I no longer need you." | @ Superman
dc:Bizarro | Me Am Helping | flail say="Me am not hurting you!" drift=crystals pace=.85 | @ Superman
dc:Deathstroke|Godkiller Deathstroke | Godkiller | greatsword color=#8fd0ff drift=runes say="Name says it all." | @ Deathstroke (2014)
dc:Zoom (Hunter Zolomon) | Sonic Snap | onepunch color=#58a8ff word=SNAP! drift=sparks sky=#06142e pace=.8 say="I will make you a better hero." | @ The Flash: Blitz (2003)
dc:Sinestro | Meteors of Fear | squash obj=meteor color=#ffd23f size=1.4 drift=rings say="In blackest day, in brightest night: fear." | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:Sinestro|White Lantern Sinestro | Life Itself | bomb fly color=#ffffff size=1.4 drift=rings aura=#ffffff say="I AM the greatest Lantern." | @ Brightest Day (2010)
dc:Sinestro|Parallax Sinestro | Fear Itself | drag color=#d8b81e eyes=#ff5a2a drift=eyes sky=#2a2406 say="I keep fear on a leash." | @ Sinestro (2014)
dc:Atrocitus | Rage Plasma | beam from=mouth color=#ff2a3a size=1.2 drift=drops say="With blood and rage of crimson red!" | @ Green Lantern (2005)
dc:Larfleeze | Mine! All Mine! | swarm kind=ghost color=#ff9a2a word="MINE!" say="Mine!" | @ Green Lantern (2005)
dc:Saint Walker | All Will Be Well | lullaby color=#58a8ff say="All will be well." | @ Green Lantern (2005)
dc:Black Manta | Helmet Lasers | beam from=eyes color=#ff3b2a size=1.4 say="I'll never stop hunting. You, I caught." | @ Aquaman (2018)
dc:Ocean Master | King of the Seas | tempest color=#58c8ff say="Call me... Ocean Master!" | @ Aquaman (2018)
dc:Cheetah | Feral | claws color=#ffb347 word=REOWR! drift=leaves pace=1.2 say="I've never lost a hunt." | @ Wonder Woman
dc:Ares (DC) | God of War | squash obj=boot self color=#4a3a3a size=1.8 drift=embers sky=#1e0a0a say="Mankind stole this world from us." | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:Giganta | Attack of the Fifty-Foot Woman | squash obj=fist self color=#ffcfa0 size=1.5 drift=stones say="Down here, tiny." | @ Justice League (2001)
dc:Solomon Grundy | Grave Digger | squash obj=tomb size=1.6 say="Born on a Monday..." | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:Riddler | Riddle Me This | quiz say="Too easy! Was the answer 'gravity'?" | @ Batman: The Animated Series
dc:Penguin | Umbrella | clonk kind=umbrella color=#2a2a34 say="Waugh, waugh!" | @ Batman (1966)
dc:Ra's al Ghul | The Demon's Head | iai color=#5dff7a say="The Lazarus Pit is not for you." | @ Batman: The Animated Series
dc:Talia al Ghul | League of Assassins | blackout color=#5dff7a say="My father would have been slower." | @ Batman: The Animated Series
dc:Clayface | Feat of Clay | engulf color=#8a6a4a say="I could be anyone. I'm you, covered in me." | @ Batman: The Animated Series
dc:Two-Face | Heads or Tails | coinflip say="The coin decides. I just throw it." | @ The Dark Knight (2008)
dc:Deadshot | Never Misses | shoot one color=#ff5a4b say="I never miss. Ask around." | @ Suicide Squad (2016)
dc:Amanda Waller | Task Force X | arrest word="BELLE REVE!" say="You work for me now." | @ Suicide Squad (2016)
dc:Superboy (Conner Kent) | Tactile Telekinesis | quake glow=#ff5a4b word=T.T.K.! say="Don't ever call me Superboy." | @ Superboy (1994)
dc:Jon Kent | Solar Flare | bomb color=#ffe98a drift=stars say="Sorry! Dad says to aim up." | @ Super Sons (2017)
dc:Krypto | Fetch! | fetch color=#ff5a4b drift=bones say="Arf!" | @ DC League of Super-Pets (2022)
dc:Etrigan | Gone, Gone, O Form of Man | toasty color=#ff8a2a word=BURN! drift=skulls sky=#2a0a06 say="I rhyme, you lose, the flames are hot! Down you go, like it or not!" | @ The Demon (1972)
dc:Trigon | Demon's Glare | beam from=eyes color=#ff3b2a size=1.7 drift=skulls say="I have conquered worlds. You are lunch." | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:The Spectre | Wrath of God | flick color=#d8e8d8 trim=#3f7a4a drift=runes say="I am the wrath of God." | @ The Spectre (1992)
dc:Static | Put a Shock to the System | zap color=#c98bff say="I put a shock to your system!" | @ Static Shock (2000)
dc:Black Lightning | Black Lightning | tempest color=#58b8ff say="School's out." | @ Black Lightning (2018)
dc:Gorilla Grodd | Grodd Commands It | puppet color=#8d6a4a drift=bubbles sky=#1a0a24 say="Grodd hates banana jokes." | @ The Flash (2014)
dc:Kilowog | Poozer! | squash obj=anvil color=#4aff7a say="Poozer!" pose=fist | @ Green Lantern: The Animated Series
dc:Kilowog|Dark Lantern | Dark Lantern | drag color=#2a3a2a eyes=#4aff7a drift=rings say="Poozer. The dark is stronger." | @ Green Lantern

// Star Wars, second batch
starwars:Qui-Gon Jinn | Patience | disarm kind=saber color=#5dff7a say="There's always a bigger fish." | @ The Phantom Menace (1999)
starwars:Plo Koon | Electric Judgment | zap color=#ffb347 say="Koh-to-ya, $foe. Little 'Soka says hello." | @ Star Wars: Jedi Power Battles and later Legends stories
starwars:Kit Fisto | That Smile | launch color=#8dffb0 say="(grins)" | @ Attack of the Clones (2002)
starwars:Aayla Secura | Two Sabers | whirl color=#58b8ff word=AAYLA! say="Twice the blades, half the time." | @ Star Wars: The Clone Wars
starwars:Kanan Jarrus | Seeing Without Eyes | disarm kind=saber color=#58b8ff say="I don't need eyes to see you." | @ Star Wars Rebels
starwars:Ezra Bridger | Friends in the Wild | menagerie color=#8a7ac0 dark=#5a4a8a word=LOTH-CATS! say="My friends have big teeth." | @ Star Wars Rebels
starwars:Cal Kestis | Force Slam | hurl kind=crate color=#ffb347 word=SLAM! say="BD, did you get that?" | @ Star Wars Jedi: Survivor (2023)
starwars:Leia Organa | Thermal Detonator | bomb color=#ff8a4b say="Somebody has to save our skins." | @ Return of the Jedi (1983)
starwars:Padmé Amidala | Aggressive Negotiations | shoot walk color=#c8d2dc say="I call it aggressive negotiations." | @ Attack of the Clones (2002)
starwars:Asajj Ventress | Twin Blades | rush color=#ff4b4b through say="Master will be so pleased." | @ Star Wars: The Clone Wars
starwars:Savage Opress | Nightbrother | flail say="RRRAH! Brother!" | @ Star Wars: The Clone Wars
starwars:Grand Inquisitor | Spinning Saber | sabermill color=#ff4b4b say="There are some things far more frightening than death." | @ Star Wars Rebels
starwars:Reva | Third Sister | iai color=#ff4b4b say="I did what had to be done." | @ Obi-Wan Kenobi (2022)
starwars:Supreme Leader Snoke | On Your Knees | flail drift=gems sky=#2a0606 pace=.85 say="Foolish child." | @ The Last Jedi (2017)
starwars:Lando Calrissian | You'll Look Good on My Wall | carbonite say="Hello, what have we here?" | @ The Empire Strikes Back (1980)
starwars:Wedge Antilles | Red Two, Standing By | airstrike obj=laser ships color=#ff5a4b say="Good shot, Red Two. Thanks, me." | @ Star Wars (1977)
starwars:Nien Nunb | Lightspeed | rampage ride=spark color=#8fd0ff word=ZOOM! say="Heh heh heh!" | @ Return of the Jedi (1983)
starwars:Admiral Ackbar | It's a Trap! | pit say="It's a trap!" | @ Return of the Jedi (1983)
starwars:Mon Mothma | The Whole Fleet | airstrike obj=laser ships color=#ffb347 say="Many died to bring us this. Worth it." | @ Return of the Jedi (1983)
starwars:Bail Organa | A Matter for the Senate | arrest word=ORDER! say="The Senate finds against you." | @ Revenge of the Sith (2005)
starwars:Jyn Erso | Truncheons | flurry color=#c8d2dc say="Rebellions are built on hope. And a good stick." | @ Rogue One (2016)
starwars:Cassian Andor | No Loose Ends | shoot one color=#ff5a4b say="I'd rather win than be right." | @ Rogue One (2016)
starwars:K-2SO | Quiet, You | onepunch color=#8d95a3 word=SLAP! say="Congratulations. You are being knocked out. Do not resist." | @ Rogue One (2016)
starwars:Chirrut Îmwe | One with the Force | whirl color=#8fd0ff say="I am one with the Force." | @ Rogue One (2016)
starwars:Baze Malbus | Repeating Cannon | airstrike obj=laser flat color=#ff5a4b say="Little sister, get behind me." | @ Rogue One (2016)
starwars:Saw Gerrera | Bor Gullet | drag color=#7a5a6a eyes=#ffe45c say="Lies! Deception!" | @ Rogue One (2016)
starwars:Hera Syndulla | The Ghost | airstrike obj=laser ships color=#5dff7a say="Spectres, good work." | @ Star Wars Rebels
starwars:Sabine Wren | Work of Art | fireworks card=SABINE word=COLORFUL! say="Needs more purple." | @ Star Wars Rebels
starwars:Zeb Orrelios | Lasat Honor Guard | piledriver word=KARABAST! say="Karabast, that felt good." | @ Star Wars Rebels
starwars:Chopper | Chopper's Mood | zap color=#ffb347 say="Wah wah wah!" | @ Star Wars Rebels
starwars:Poe Dameron | Best Pilot in the Resistance | airstrike obj=missile ships say="One heck of a pilot, right here!" | @ The Force Awakens (2015)
starwars:Finn | Big Deal | iai color=#58b8ff say="Big deal!" | @ https://segmentnext.com/star-wars-battlefront-2-heroes-guide
starwars:Rose Tico | Stun Prod | zap color=#8fd0ff say="That's how we win." | @ The Last Jedi (2017)
starwars:Admiral Holdo | The Holdo Maneuver | rampage ride=spark self color=#ffffff word=... say="Godspeed." | @ The Last Jedi (2017)
starwars:Maz Kanata | A Good Question | clonk kind=book color=#c9a05a say="I've lived long enough to see those same eyes. Shut." | @ The Force Awakens (2015)
starwars:BB-8 | Cable Spin | whirl color=#ffb347 word="BEEP BEEP!" say="Bweep-boop!" | @ https://segmentnext.com/star-wars-battlefront-2-heroes-guide
starwars:IG-11 | Self-Destruct | fuse color=#ff5a4b say="I must self-destruct." | @ The Mandalorian (2019)
starwars:Gonk Droid | Gonk. | fuse color=#ffb347 say="Gonk." word="GONK!" | @ Star Wars (1977)
starwars:Battle Droid | Roger, Roger | copycat color=#d8b88a say="Roger, roger." | @ The Phantom Menace (1999)
starwars:Droideka | Shield and Roll | forcefield color=#58b8ff say="Roger. Rolling." | @ The Phantom Menace (1999)
starwars:Grand Admiral Thrawn | Eleven Moves Ahead | chess color=#58b8ff say="So artistically done." | @ Star Wars Rebels
starwars:Director Krennic | Single Reactor Ignition | beam pose=point color=#5dff7a size=1.8 say="Oh, it's beautiful." | @ Rogue One (2016)
starwars:Death Trooper | Black Ops | blackout color=#5dff7a word=TSEW,TSEW,THUD,TSEW,THUD say="Kzzt-krrk. Clear." | @ Rogue One (2016)
starwars:Captain Phasma | Staff Strike | plant color=#d8dee8 say="You were always scum." | @ https://segmentnext.com/star-wars-battlefront-2-heroes-guide
starwars:General Hux | Starkiller Base | bomb color=#ff3b2a size=1.6 say="The last day of the Republic! And of you!" | @ The Force Awakens (2015)
starwars:Bo-Katan Kryze | For Mandalore | airstrike obj=missile fly say="For Mandalore!" | @ Star Wars: The Clone Wars
starwars:Cad Bane | Bounty Collected | carbonite color=#8d95a3 say="I'd say you're worth more alive. Slightly." | @ Star Wars: The Clone Wars
starwars:Fennec Shand | From Two Ridges Away | shoot one color=#ffb347 say="I don't miss twice. Or once." | @ The Mandalorian (2020)
starwars:Aurra Sing | Long Rifle | shoot one color=#ff5a4b say="Got you." | @ Star Wars: The Clone Wars
starwars:Bossk | Sticky Bombs | house kind=tnt say="Hssss. No disintegrations, he said." | @ https://segmentnext.com/star-wars-battlefront-2-heroes-guide
starwars:IG-88 | Target Terminated | shoot walk color=#ff5a4b say="Mission parameters fulfilled." | @ The Empire Strikes Back (1980)
starwars:Greedo | Shot Second | bangflag say="Oota goota?" | @ Star Wars (1977)
starwars:Cara Dune | Drop Trooper | piledriver word=DROPPED! say="Drop like a shock trooper." | @ The Mandalorian (2019)
starwars:Cobb Vanth | Marshal of Mos Pelgo | airstrike obj=missile pose=duck say="Might wanna take this outside. Oh. Done." | @ The Mandalorian (2020)
starwars:Greef Karga | Guild Business | arrest word=BUSTED! say="The Guild code is clear." | @ The Mandalorian (2019)
starwars:Kuiil | I Have Spoken | onepunch color=#c9a05a say="I have spoken." word="SPOKEN!" | @ The Mandalorian (2019)
starwars:Migs Mayfeld | Third Arm | shoot walk color=#ffb347 say="We all sleep better not knowing who I am." | @ The Mandalorian (2019)
starwars:Captain Rex | Twin Pistols | shoot walk color=#58b8ff say="For the Republic!" | @ Star Wars: The Clone Wars
starwars:Commander Cody | Blast Him! | airstrike obj=laser pose=point color=#58b8ff say="Blast him!" | @ Revenge of the Sith (2005)
starwars:Hunter | Vibroknife | iai color=#ff8a4b say="I could track you blindfolded." | @ Star Wars: The Bad Batch
starwars:Wrecker | Boom! | bomb color=#ff8a2a say="Boom!" | @ Star Wars: The Bad Batch
starwars:Tech | A Simple Calculation | quiz color=#ffb347 ask=TECHNICALLY... sub="What are your odds of standing up?" say="Statistically, this was inevitable." | @ Star Wars: The Bad Batch
starwars:Crosshair | Ricochet | shoot one color=#5dff7a say="Good soldiers follow orders." | @ Star Wars: The Bad Batch
starwars:Omega | Energy Bow | shoot one color=#ff8fc8 say="Hunter! I got one!" | @ Star Wars: The Bad Batch
starwars:Qi'ra | Teräs Käsi | flurry color=#ff5a4b say="I know who you really are. Beaten." | @ Solo (2018)
starwars:Tobias Beckett | Trust No One | bangflag say="Trust no one." | @ Solo (2018)
starwars:Dryden Vos | Twin Petars | claws color=#ff5a4b glow=#ffb347 word=VWOOSH! say="I do hate disappointing guests." | @ Solo (2018)
starwars:Enfys Nest | Electroripper | whirl color=#58c8ff word=ENFYS! say="We're not marauders. We're allies. Not yours." | @ Solo (2018)
starwars:Wampa | Leftovers | flail say="RAAAWGH!" | @ The Empire Strikes Back (1980)
starwars:Jar Jar Binks | Exsqueeze Me | curse color=#58c8ff say="Mesa sorry!" | @ The Phantom Menace (1999)
starwars:Watto | Only Money | clonk kind=wrench say="Mind tricks don't work on me!" | @ The Phantom Menace (1999)
starwars:Abeloth | Beloved Queen of the Stars | drag color=#5a3a6a eyes=#ffffff drift=eyes sky=#1a0a24 say="Come to me, and be loved." | @ Star Wars: Fate of the Jedi
starwars:The Father | Balance | chess color=#ffffff drift=moons say="There must be balance." | @ Star Wars: The Clone Wars, the Mortis episodes
starwars:The Son | Dark Side of Mortis | souls color=#ff3b2a drift=bats say="I will show you the future. It's short." | @ Star Wars: The Clone Wars, the Mortis episodes
starwars:The Daughter | Light Side of Mortis | wings drift=petals aura=#ffffff pace=.9 say="I cannot be harmed by your hate." | @ Star Wars: The Clone Wars, the Mortis episodes
starwars:Darth Revan | Force Storm | tempest color=#c98bff drift=embers say="I have been Jedi and Sith. You are neither." | @ Star Wars: Knights of the Old Republic
starwars:Darth Bane | The Rule of Two | rush color=#ff4b4b black drift=crystals say="Two there should be. You make three." | @ Darth Bane: Path of Destruction (2006)
starwars:Darth Plagueis | The Tragedy of Darth Plagueis | lullaby color=#ff5a4b say="Did you ever hear the tragedy...?" | @ Revenge of the Sith (2005)
starwars:Exar Kun | The Spirits of Yavin | swarm kind=ghost color=#ff5a4b word=YAVIN! drift=runes say="The temple is full. Join them." | @ Tales of the Jedi (1993)

// Video games, second batch
games:Toad | Turnip Toss | squash obj=turnip say="Wahoo!" word="PLOP!" | @ Super Mario Bros. 2
games:Ash Ketchum | Pikachu, I Choose You | zap sky color=#ffe45c say="Pikachu, Thunderbolt!" | @ Pokémon
games:Professor Oak | Not the Time to Use That | quiz color=#ff5a4b ask="PROFESSOR OAK" sub="Are you a boy, or a girl?" say="There's a time and place for everything!" | @ Pokémon Red and Blue
games:Cortana | Down She Goes | switchoff say="Don't make a girl a promise you can't keep." | @ Halo
games:Arbiter | Were It So Easy | plant color=#58b8ff say="Were it so easy." | @ Halo 3
games:Atreus | Light Arrows | airstrike obj=arrow flat color=#58c8ff say="Father, did you see?" | @ God of War (2018)
games:Nathan Drake | Grenade! | bomb color=#ff9a3c say="Oh, crap." | @ Uncharted
games:Sully | Parting Shot | shoot one color=#ffb347 say="Goddamn, kid." | @ Uncharted
games:Joel Miller | Brick | clonk kind=bag color=#a8583a word=BRICK! say="You keep finding something to fight for." | @ The Last of Us
games:Ellie | Stealth Takedown | blackout color=#8dffb0 word=TWIG,SHUFFLE,GASP,THUD,SHH say="Endure and survive." | @ The Last of Us
games:Aloy | Critical Hit | launch color=#ff8a4b say="Weak spot. Right where it glows." | @ Horizon Zero Dawn
games:Ratchet | Groovitron | lullaby color=#ff8fc8 say="Dance!" word="BOOGIE!" | @ Ratchet & Clank Future
games:Clank | Mr. Time Fixer | ages color=#8dffb0 say="Heh heh heh. A timely intervention." | @ Ratchet & Clank Future: A Crack in Time
games:Sly Cooper | Gone With the Wallet | vanish color=#58b8ff say="Calling card." | @ Sly Cooper
games:Dr. Neo Cortex | Cortex Vortex | critter kind=toad color=#c98bff say="Into the Vortex!" | @ Crash Bandicoot
games:Lara Croft | Twin Pistols | shoot walk color=#8dffb0 say="I make my own luck." | @ Tomb Raider
games:Big Boss | CQC | piledriver word=CQC! say="This is the boss. You're good." | @ Metal Gear Solid 3
games:Sam Fisher | Lights Out | blackout color=#5dff7a say="You never heard me. Nobody does." | @ Splinter Cell
games:Geralt of Rivia | Igni, Then Silver | rush color=#ff9a3c through say="Hm. Wind's howling." | @ The Witcher 3
games:Yennefer | Lilac and Gooseberries | portal color=#c98bff drift=petals sky=#1e0a2e say="You smell dreadful. Off you go." | @ The Witcher 3
games:Ciri | Blink | rush color=#8dffb0 air drift=runes pace=1.25 say="I do what I want." | @ The Witcher 3
games:Garrus Vakarian | Scoped and Dropped | shoot one color=#58b8ff say="Scoped and dropped." | @ Mass Effect 2
games:Mordin Solus | Had to Be Me | toasty hands color=#ffb347 say="Had to be me." word="INCINERATE!" | @ Mass Effect 3
games:Alyx Vance | Gravity Gloves | hurl kind=barrel color=#ffb347 say="Nice catch, me." | @ Half-Life: Alyx (2020)
games:Blinky | Game Over | chomp kind=ghost color=#ff3b2a self word=WAKA? say="Boo! Got you this time." | @ Pac-Man
games:Ms. Pac-Man | Power Pellet | chomp kind=pac size=1.3 self word="WAKA WAKA!" say="Don't you know? I'm more than Pac-Man with a bow." | @ Ms. Pac-Man
games:Q*bert | Off the Pyramid | squash obj=ball color=#c98bff say="@!#?@! Grawlix!" word=@!#?@! | @ Q*bert
games:Dr. Wily | Robot Masters | swarm kind=drone color=#ff5a4b word=ROBOTS! say="And nobody can stop me now! Begging doesn't count!" | @ Mega Man
games:Dr. Light | Off Switch | arrest word=RECALLED! say="I built you to help people." | @ Mega Man
games:Chrono | Luminaire | bomb color=#8fd0ff size=1.5 drift=runes say="(hands on sword, nods)" | @ Chrono Trigger
games:Leon S. Kennedy | Suplex | piledriver word=SUPLEX! say="Where's everyone going? Bingo?" | @ Resident Evil 4
games:Jill Valentine | Master of Unlocking | house say="And you were almost a Jill sandwich." | @ Resident Evil: "You were almost a Jill sandwich"
games:Albert Wesker | Phantom Dance | rush fists black color=#ff5a4b say="Seven minutes. That's all I can spare to play with you." | @ Marvel vs. Capcom 3
games:Calamity Ganon | The Calamity | drag color=#7a1f4a eyes=#ff8a2a drift=eyes sky=#24061a say="HRAAAAGH!" | @ Breath of the Wild
games:Rayman | Telescopic Fist | onepunch color=#ffb347 size=1.4 word=RAYMAN! drift=notes say="Yeah! Look, no arms!" | @ Rayman
games:Jim Raynor | Hyperion Strike | airstrike obj=laser ships color=#58c8ff say="Hell, it's about time." | @ Heroes of the Storm

// Middle-earth, second batch
lotr:Frodo Baggins | Light of Eärendil | stare color=#e8f4ff say="Aiya Eärendil!" | @ The Two Towers, the book: the phial of Galadriel
lotr:Meriadoc Brandybuck | Dragon Firework | fireworks card=GANDALF word=DRAGON! drift=sparks say="It was your idea!" | @ The Fellowship of the Ring (2001)
lotr:Peregrin Took | The Big One | fireworks card=GANDALF word="THE BIG ONE!" drift=stars end=laugh say="Fool of a Took? Watch this!" | @ The Fellowship of the Ring (2001)
lotr:Radagast | Friends with Wings | talons drift=feathers say="The birds tell me you are leaving." | @ The Hobbit; The Fellowship of the Ring
lotr:Boromir | Horn of Gondor | horn word=GONDOR! drift=leaves say="One does not simply walk past me!" | @ The Fellowship of the Ring (2001)
lotr:Faramir | Rangers of Ithilien | airstrike obj=arrow pose=point color=#4a7a4a drift=leaves say="A chance to show my quality." | @ The Two Towers (2002)
lotr:Denethor II | The Pyre | toasty color=#ff8a2a word=PYRE! drift=embers say="Go now, and die in what way seems best to you." | @ The Return of the King (2003)
lotr:Arwen Undómiel | The Ford of Bruinen | rampage ride=wave color=#8fc8f0 say="If you want him, come and claim him!" | @ The Fellowship of the Ring (2001)
lotr:Elrond | Flood of the Bruinen | tempest color=#8fd0ff drift=drops aura=#8fd0ff say="Nine Riders could not cross it. Nor will you." | @ The Fellowship of the Ring
lotr:Celeborn | Bows of Lórien | airstrike obj=arrow pose=point color=#c8d2dc drift=petals say="Tell me, where is $foe?" | @ The Fellowship of the Ring
lotr:Thranduil | Two Swords, No Expression | whirl color=#dfe7f2 word=SWISH! drift=leaves say="A hundred years is a mere blink in the life of an Elf." | @ The Hobbit: The Battle of the Five Armies (2014)
lotr:Glorfindel | Rider of Light | rampage ride=horse self color=#ffe9a8 drift=petals aura=#ffffff pace=1.15 word=ASFALOTH! say="The Lord of the House of the Golden Flower rides!" | @ The Fellowship of the Ring
lotr:Círdan the Shipwright | The Last Ship | rampage ride=wave self color=#5aa8c8 drift=drops say="The ships are ready. Yours has no return." | @ The Lord of the Rings
lotr:Gil-galad | Aeglos | launch color=#8fd0ff drift=snow aura=#8fd0ff say="None can withstand Aeglos." | @ The Silmarillion
lotr:Celebrimbor | Forged Anew | squash obj=anvil color=#c8d2dc pose=overhead word=CLANG! drift=rings say="I made this one without Annatar's help." | @ The Silmarillion
lotr:Isildur | The Broken Blade | iai color=#dfe7f2 cuts=1 drift=rings say="This I will have as weregild." | @ The Fellowship of the Ring (2001)
lotr:Elendil | Narsil | greatsword color=#ffe9a8 whole drift=drops sky=#0a1e30 end=sword say="Out of the Great Sea to Middle-earth I am come." | @ The Silmarillion
lotr:Anárion | Siege of Barad-dûr | squash obj=meteor color=#ff8a2a pose=point drift=stones say="Seven years at these walls. What is one more rock?" | @ The Silmarillion
lotr:Éomer | Riders of Rohan | rampage ride=horse color=#c9a05a word=ROHAN! pace=1.1 say="Look for your friends. But do not trust to hope." | @ The Two Towers (2002)
lotr:Helm Hammerhand | White Avalanche | avalanche color=#dff1ff drift=snow say="I need no weapon. I have hands." | @ original move made for the game
lotr:Helm Hammerhand|Wraith of the Hornburg | The Wraith! | wraith color=#dff1ff say="The wraith!" | @ Appendix A and The War of the Rohirrim (2024): the night hunts
lotr:Héra | Full Gallop | rampage ride=horse self color=#7fb06a word=GALLOP! end=sword say="I am bride to no man!" | @ original move made for the game
lotr:Wulf | Crossed Steel | crosscut color=#c8d2dc say="You should have said yes!" | @ original move made for the game
lotr:Fréaláf Hildeson | Arrow Rain | airstrike obj=arrow color=#ffe9a8 pose=call drift=snow say="The long winter is over!" | @ original move made for the game
lotr:Olwyn | Shield Drill | bulwark color=#b98a4a say="Shieldmaidens still stand!" | @ original move made for the game
lotr:Haleth | Doorwarden | plant color=#b98a4a word=HOLD! say="While I hold this door, nobody passes!" | @ original move made for the game
lotr:Háma | Covering Fire | airstrike obj=arrow color=#cfe6b0 pose=point say="Ride on, I will cover you!" | @ original move made for the game
lotr:Freca | Heavyweight | squash obj=boot color=#6a4a2a size=1.4 self pace=.85 say="Who are you calling fat?" | @ original move made for the game
lotr:General Targg | Siege Engine | squash obj=meteor color=#8d8d92 pose=point say="I told them the siege engine was a bad idea." | @ original move made for the game
lotr:Lord Thorne | Turncoat | vanish color=#8aa06a say="Nothing personal." | @ original move made for the game
lotr:Shank | Finders Keepers | vanish color=#c9a05a say="I'll keep that." | @ original move made for the game
lotr:Wrot | Belly Flop | flail say="Mûmakil first. Questions later." | @ original move made for the game
lotr:Gríma Wormtongue | Poisoned Words | lullaby color=#8dff6a say="You look tired..." | @ The Two Towers (2002)
lotr:Quickbeam | Hasty for an Ent | tree wood=#8a6a42 color=#5a9a3a say="Hoom!" | @ The Two Towers
lotr:Khamûl the Easterling | Morgul Blade | souls color=#8dffc9 drift=bats say="(sniffs) ... Baggins? No. You will do." | @ Unfinished Tales
lotr:Mouth of Sauron | Bad News | horn mouth color=#ff8a4b word="BLAH BLAH!" drift=skulls say="My master bids thee welcome." | @ The Return of the King (2003)
lotr:Gwaihir | The Eagles Are Coming | talons self drift=feathers say="The Windlord never misses a pickup." | @ The Hobbit; The Return of the King
lotr:Thorondor | King of Eagles | talons self color=#6a5a48 dark=#3f3428 head=#d8c8a8 drift=feathers sky=#1a2430 pace=.85 say="I scarred Morgoth's face. Yours is easier." | @ The Silmarillion
lotr:Landroval | Brother of Gwaihir | talons self color=#a87a44 dark=#6a4a26 drift=feathers pace=1.2 say="My brother gets the songs. I get you." | @ The Return of the King
lotr:Thorin Oakenshield | Orcrist | iai color=#8fd0ff say="Du bekâr!" | @ The Hobbit: The Battle of the Five Armies (2014)
lotr:Balin | An Old Trick | clonk kind=cane color=#c8d2dc say="There never was much hope. For you." | @ The Hobbit
lotr:Dwalin | Hammer Time | plant color=#8d95a3 word=THUNK! say="I don't do fences. I do hammers." | @ The Hobbit
lotr:Dáin II Ironfoot | Head-Butt | onepunch color=#ffb347 say="Sod off!" word="HEAD-BUTT!" | @ The Hobbit: The Battle of the Five Armies (2014)
lotr:Glóin | Tossed Axe | disarm color=#c8d2dc say="That was my wife's favourite axe!" | @ The Hobbit
lotr:Beorn | Bear Hug | pieces word=CRUNCH! drift=flies say="You are trespassing on my honey-cakes." | @ The Hobbit
lotr:Beorn|Beorn (Bear Form) | Bear With Me | flail drift=leaves say="GRRRRAAAUUGH!" | @ The Hobbit
lotr:Azog | Pale Orc | whirl color=#d8dee8 word=AZOG! drift=snow say="I will wipe out the line of $foe!" | @ The Hobbit: The Battle of the Five Armies (2014)
lotr:Bolg | Mace | plant color=#5a616e word=WHAM! drift=bones say="Father sends his regards." | @ The Hobbit: The Battle of the Five Armies (2014)
lotr:Uglúk | Back on the Menu | chomp kind=plain color=#4a4a3a say="Meat's back on the menu, boys!" | @ The Two Towers (2002)
lotr:Lurtz | Pinned to the Tree | treepin silent | @ original finisher, after his arrows and thrown shield at Amon Hen in The Fellowship of the Ring (2001)
lotr:Shagrat | Tower Guard | flurry color=#ff8a4b say="Nobody gets past the tower guard. Nobody!" | @ The Return of the King
lotr:Gorbag | Bag Snatched | vanish color=#8dff6a say="Mine now." | @ The Return of the King
lotr:Troll Chieftain | Troll Foot | squash obj=boot color=#6a6a5a size=1.5 self drift=bones say="Mutton yesterday. $foe today." | @ The Return of the King (2003)
lotr:Fëanor | Fire of the Silmarils | bomb color=#fff2c0 size=1.3 drift=gems aura=#fff2c0 say="Such deeds shall be the matter of song!" | @ The Silmarillion
lotr:Fingolfin | Seven Wounds | rush color=#bfe9ff drift=snow aura=#bfe9ff say="Come forth, thou coward king!" | @ The Silmarillion: the duel with Morgoth
lotr:Finwë | First King of the Noldor | disarm color=#ffd23f say="I followed Oromë west. You may go east." | @ The Silmarillion
lotr:Finarfin | Host of the Valar | airstrike obj=arrow color=#ffd23f pose=call say="I turned back once. Not today." | @ The Silmarillion
lotr:Maedhros | Left-Handed | iai neck color=#ff8a4b drift=gems say="I still have the better hand." | @ The Silmarillion
lotr:Maglor | The Noldolantë | lullaby color=#8fd0ff drift=notes say="(sings of everything he ever lost)" | @ The Silmarillion
lotr:Celegorm | The Fair Hunter | patronus kind=dog color=#f0e8d0 word=HOUND! say="My hound has your scent." | @ The Silmarillion
lotr:Caranthir | Quickest to Anger | flail pace=1.3 say="Do NOT make me angrier!" | @ The Silmarillion
lotr:Curufin | Angrist | disarm color=#c9b6ff say="I'll take that." | @ The Silmarillion
lotr:Amrod | Twin Hunters | copycat color=#ff8a4b say="I'm Amrod. He's Amras." | @ The Silmarillion
lotr:Amras | Twin Hunters | copycat color=#ffb347 pace=1.15 say="I'm Amras. He's Amrod." | @ The Silmarillion
lotr:Finrod Felagund | Song Against Song | horn mouth color=#ffe9a8 word="LA LAAA!" drift=notes sky=#2a2410 say="I chanted against Sauron. This is rehearsal." | @ The Silmarillion: the song duel with Sauron
lotr:Turgon | Glamdring | iai color=#bfe9ff drift=snow say="The Hidden City stays hidden." | @ The Silmarillion
lotr:Aredhel | White Lady | rampage ride=horse self color=#ffffff word=GALLOP! drift=petals say="I go where I please. Through you, if need be." | @ The Silmarillion
lotr:Idril Celebrindal | The Secret Way | pit say="Every good city needs a back door." | @ The Silmarillion
lotr:Tuor | Ulmo's Wave | rampage ride=wave self drift=drops say="Ulmo told me this would happen." | @ The Silmarillion
lotr:Eärendil | Vingilot | bomb fly color=#e8f4ff size=1.4 star drift=gems sky=#06102e aura=#e8f4ff say="The morning star has risen!" | @ The Silmarillion
lotr:Elwing | On White Wings | talons color=#f4f8ff dark=#c8d8e8 head=#ffffff say="Fly!" | @ The Silmarillion
lotr:Dior Eluchíl | The Nauglamír | stare color=#ffe9a8 drift=gems say="My grandmother sang Morgoth to sleep. I just glare." | @ The Silmarillion
lotr:Lúthien Tinúviel | The Song That Put Morgoth to Sleep | lullaby color=#6a7aff word=LÚTHIEN! drift=stars sky=#0c0a2a pace=.85 end=dance say="Sleep now, as the Dark Lord slept." | @ The Silmarillion
lotr:Beren Erchamion | A Leap from the Ground | piledriver word=BEREN! say="Even now a Silmaril is in my hand!" | @ The Silmarillion
lotr:Húrin Thalion | Day Shall Come Again | greatsword color=#ffd23f drift=sparks say="Day shall come again!" end=flex | @ The Silmarillion
lotr:Túrin Turambar | Gurthang | greatsword color=#3a3a4a drift=crystals sky=#0c0a14 say="Master of doom, by doom not yet mastered!" | @ The Silmarillion
lotr:Nienor Níniel | Forgetting | dreamfall color=#8fd0ff drift=drops say="Who am I? And who were you?" | @ The Silmarillion
lotr:Thingol | Aranrúth | iai color=#c9b6ff say="I sit at home. The trouble comes to me." | @ The Silmarillion
lotr:Melian | The Girdle | forcefield color=#8dffb0 drift=leaves say="None pass the Girdle unless I will it." | @ The Silmarillion
lotr:Beleg Cúthalion | Strongbow | shoot one color=#2a2a34 drift=leaves say="The black arrow always comes back to me." | @ The Silmarillion
lotr:Mablung | Heavy Hand | onepunch color=#c9a05a word="HEAVY HAND!" say="They call me Heavy Hand for a reason." | @ The Silmarillion
lotr:Huan the Hound | Greatest of Hounds | fetch word="GOOD BOY!" drift=leaves say="(speaks three times in his life, and this is not one)" | @ The Silmarillion
lotr:Carcharoth | The Red Maw | chomp color=#5a2a2a dark=#2a1010 self size=1.2 drift=gems sky=#2a0808 say="(swallowed a Silmaril, still hungry)" | @ The Silmarillion
lotr:Glaurung | Dragon-Spell | stare fire color=#ffd23f drift=coins sky=#2a2006 say="Hail, $foe. Well met. Look at me." | @ The Silmarillion
lotr:Ancalagon the Black | Fall of Ancalagon | squash obj=fist color=#2a2a34 size=1.8 self word=CRUSH! drift=stones sky=#0a0606 pace=.8 say="The sun itself goes dark." | @ The Silmarillion
lotr:Gothmog (Lord of Balrogs) | Whips of Flame | lash color=#ff8a2a pace=1.1 drift=embers say="Fëanor fell to me. You will not take long." | @ The Silmarillion
lotr:Ecthelion of the Fountain | Into the Fountain | engulf color=#8fd0ff word=SPLASH! drift=drops say="We both go in. Only I come out." | @ The Fall of Gondolin
lotr:Ar-Pharazôn | The Great Armament | airstrike obj=arrow pose=point color=#ffd23f say="I sailed against the gods. Who are you?" | @ The Silmarillion
lotr:Tar-Míriel | The Great Wave | rampage ride=wave color=#3a6a8a drift=drops say="The wave comes for us all." | @ The Silmarillion
lotr:Amandil | Lord of Andúnië | disarm color=#8fd0ff say="One last voyage, and you are not invited." | @ The Silmarillion
lotr:Tar-Palantir | The Far-Sighted | quiz color=#ffb347 ask="THE PALANTÍR SEES" sub="What will happen to you next?" say="I saw this coming an age ago." | @ The Silmarillion
lotr:Tar-Aldarion | The Mariner King | hurl kind=barrel color=#8fd0ff drift=drops say="All hands! Cargo overboard!" | @ Unfinished Tales
lotr:Manwë | Winds of Manwë | talons color=#ffffff dark=#c8dcf0 head=#ffffff cry=WHOOOSH! drift=feathers sky=#2a4a6a aura=#d8ecff say="The winds of the world carry my word." | @ The Silmarillion
lotr:Varda (Elbereth) | Kindler of the Stars | airstrike obj=star color=#ffffff pose=armsUp drift=stars sky=#04041e aura=#ffffff say="I kindled every star you have ever seen." | @ The Silmarillion
lotr:Ulmo | Lord of Waters | engulf color=#2f7ab8 word=GLUG! drift=bubbles sky=#04203a say="I am in every river, and now in your boots." | @ The Silmarillion
lotr:Aulë | The Hammer of the Smith | squash obj=hammer size=1.6 pose=overhead word=AULË! drift=stones sky=#2a1a0a say="I made the Dwarves. I can unmake you." | @ The Silmarillion
lotr:Yavanna | Giver of Fruits | tree color=#e0b84a leaf=#c8d8e8 drift=petals sky=#1e2a06 say="The forest remembers every axe." | @ The Silmarillion: the Two Trees
lotr:Námo (Mandos) | The Doom of Mandos | souls color=#c9b6ff say="Your doom is spoken." | @ The Silmarillion
lotr:Vairë | Woven Into the Tapestry | paper color=#c98bff drift=fluff sky=#1a0a2a say="Your thread ends here." | @ The Silmarillion
lotr:Irmo (Lórien) | Gardens of Lórien | dreamfall color=#8dffb0 drift=petals aura=#8dffb0 pace=.85 say="Rest in my gardens." | @ The Silmarillion
lotr:Estë | Rest | lullaby color=#d8d0e8 say="Rest." | @ The Silmarillion
lotr:Nienna | A Thousand Tears | engulf color=#7a9ac8 word=... drift=drops sky=#101a2e pace=.8 say="I weep for you already." | @ The Silmarillion
lotr:Oromë | The Valaróma | horn trim=#ffe9a8 word=VALARÓMA! drift=leaves sky=#16260a say="The Hunt is up!" | @ The Silmarillion
lotr:Vána | Ever-Young | lullaby color=#ff8fc8 word=BLOOM! drift=petals sky=#2e1a26 say="Flowers open when I pass. You close." | @ The Silmarillion
lotr:Tulkas | Laughs While Wrestling | pieces word="HA HA HA!" drift=fluff aura=#ffd23f end=laugh say="Ha! Is that all? Ha ha ha!" | @ The Silmarillion
lotr:Nessa | Swifter Than Deer | patronus kind=doe color=#d8ffb0 word="CATCH ME!" drift=leaves end=dance say="Catch me if you can dance!" | @ The Silmarillion
lotr:Ossë | Storm at Sea | tempest color=#58a8c8 drift=drops sky=#06182a pace=1.3 say="I love a good storm!" | @ The Silmarillion
lotr:Uinen | Lady of the Calms | lullaby color=#58c8c0 drift=bubbles say="Hush, husband. Hush, sea. Hush, you." | @ The Silmarillion
lotr:Arien | The Sun | bomb fly color=#ffb347 size=1.6 drift=embers say="Do not look straight at me." | @ The Silmarillion
lotr:Tilion | The Moon | squash obj=moon size=1.5 pose=lift word=MOON! drift=moons sky=#060a20 say="Late again, but worth the wait!" | @ The Silmarillion

// Harry Potter, second batch
harrypotter:Harry Potter | Expecto Patronum | patronus kind=stag say="Expecto Patronum!" drift=sparks color=#dfeeff end=stand | @ https://harrypotter.fandom.com/wiki/Patronus_Charm
harrypotter:Ron Weasley | Wizard Chess | squash obj=rook size=1.3 say="Checkmate." word="CHECKMATE!" | @ Philosopher's Stone (2001)
harrypotter:Ron Weasley > Troll Chieftain | Wingardium Leviosa | squash obj=hammer color=#8a5a30 say="Wingardium Leviosa!" | @ Philosopher's Stone (2001)
harrypotter:Minerva McGonagall | Piertotum Locomotor | copycat color=#b8b0a0 say="Piertotum Locomotor!" | @ Deathly Hallows - Part 2 (2011)
harrypotter:Minerva McGonagall|McGonagall (Animagus Cat) | Claws Out | claws color=#ffffff word=HISS! say="I've always wanted to use that spell!" | @ Philosopher's Stone (2001)
harrypotter:Sirius Black | Nice One, James | launch color=#ff5a4b say="Nice one, James!" | @ Order of the Phoenix (2007)
harrypotter:Sirius Black|Sirius (Animagus Dog) | Padfoot | fetch color=#8d95a3 word=PADFOOT! say="Woof. Mischief managed." | @ Prisoner of Azkaban (2004)
harrypotter:Remus Lupin | Riddikulus | critter kind=toad say="Eat this chocolate. It'll help." word=RIDDIKULUS! | @ Prisoner of Azkaban (2004)
harrypotter:Remus Lupin|Werewolf Remus Lupin | Full Moon | claws color=#d8dee8 word=AWOOO! drift=moons say="Awooooo!" | @ Prisoner of Azkaban (2004)
harrypotter:James Potter | Levicorpus | flail say="Levicorpus!" | @ Order of the Phoenix (2007)
harrypotter:Lily Potter | A Mother's Protection | forcefield color=#ffb8c8 say="Not Harry! Please, not Harry!" | @ Philosopher's Stone (2001)
harrypotter:Luna Lovegood | Hare Patronus | patronus kind=hare say="You're just as sane as I am." | @ https://harrypotter.fandom.com/wiki/Patronus_Charm
harrypotter:Ginny Weasley | Reducto | shatter shot say="Reducto!" | @ Order of the Phoenix (2007)
harrypotter:Fred Weasley | Wildfire Whiz-Bangs | fireworks say="He's not George. I am!" | @ Order of the Phoenix (2007)
harrypotter:George Weasley | Puking Pastille | puff size=1.4 word=BLEURGH! say="I'm holy. Holey, geddit?" | @ Weasleys' Wizard Wheezes
harrypotter:Molly Weasley | Howler | horn kind=letter color=#ff8a4b word="HOW DARE YOU!" say="Not my daughter, you... witch!" | @ Chamber of Secrets (2002)
harrypotter:Arthur Weasley | Flying Ford Anglia | rampage ride=car color=#8fd8e8 word=HONK! say="What exactly is the function of a rubber duck?" | @ Chamber of Secrets (2002)
harrypotter:Percy Weasley | Ministry Paperwork | arrest word="FORM 27-B!" say="I'm a prefect!" | @ Harry Potter
harrypotter:Bill Weasley | Curse-Breaker | bomb color=#c98bff say="I've broken worse curses than you." | @ Harry Potter
harrypotter:Charlie Weasley | A Friend from Romania | chomp kind=dragon color=#7a5a3a say="Just a baby, that one." | @ Goblet of Fire (2005)
harrypotter:Lucius Malfoy | The Cane | clonk kind=cane color=#2a2a34 say="Let us hope Mr. Potter will always be around to save the day." | @ Chamber of Secrets (2002)
harrypotter:Narcissa Malfoy | A Quiet Word | stare color=#d8dee8 say="Is Draco alive?" | @ Deathly Hallows - Part 2 (2011)
harrypotter:Rodolphus Lestrange | The Killing Curse | curse color=#46ff6a shared say="Avada Kedavra!" | @ Death Eaters may share this one (GMAN)
harrypotter:Barty Crouch Jr. | The Goblet Is a Portkey | portal color=#58b8ff say="I'll show you mine if you show me yours." | @ Goblet of Fire (2005)
harrypotter:Peter Pettigrew | Silver Hand | choke hand say="My Lord gave me this hand!" | @ Goblet of Fire (2005)
harrypotter:Peter Pettigrew|Scabbers (Animagus Rat) | One Nasty Bite | leaper say="Squeak!" | @ Prisoner of Azkaban (2004)
harrypotter:Regulus Black | The Lake of Inferi | drag color=#3a4a4a eyes=#d8ffd8 say="I face death in the hope that you will meet your match." | @ Half-Blood Prince (2009)
harrypotter:Dolores Umbridge | I Must Not Tell Lies | quiz color=#ff8fc8 ask="WRITE IT OUT" sub="I must not tell lies." say="I will have order!" | @ Order of the Phoenix (2007)
harrypotter:Kingsley Shacklebolt | Lynx Patronus | patronus kind=cat say="You may not like him, but Dumbledore's got style." | @ https://harrypotter.fandom.com/wiki/Patronus_Charm
harrypotter:Alastor Moody | The Amazing Bouncing Ferret | critter say="Constant vigilance!" | @ Goblet of Fire (2005)
harrypotter:Nymphadora Tonks | Wolf Patronus | patronus kind=dog say="Don't call me Nymphadora!" | @ https://harrypotter.fandom.com/wiki/Patronus_Charm
harrypotter:Aberforth Dumbledore | Goat Patronus | patronus kind=goat word=BAAAA! say="That's what you get for waking the goats." | @ https://harrypotter.fandom.com/wiki/Patronus_Charm
harrypotter:Gellert Grindelwald | Protego Diabolica | toasty color=#58b8ff word=DIABOLICA! say="Protego Diabolica!" drift=embers sky=#06142e pace=.9 | @ The Crimes of Grindelwald (2018)
harrypotter:Gellert Grindelwald|Grindelwald with Elder Wand | For the Greater Good | lash color=#58b8ff drift=skulls say="For the greater good." | @ The Crimes of Grindelwald (2018)
harrypotter:Newt Scamander | Out of the Case | menagerie color=#c9a05a dark=#8a6a3a word=OOPS! say="There are no strange creatures, only blinkered people." | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Tina Goldstein | You're Under Arrest | arrest say="I was an Auror. I am again." | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Queenie Goldstein | I Heard That | kiss color=#ff8fc8 say="Oh honey, I heard you think that." | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Jacob Kowalski | Right Hook | onepunch color=#c9a05a word=POW! say="I want to be a wizard!" | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Credence Barebone | Let It Out | launch color=#4a4a5a drift=feathers say="You want to know what I am?" | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Credence Barebone|Obscurial Credence | Obscurial | inhale color=#2a2a34 word=FWOOOM! drift=stones sky=#0a0a14 say="I won't hold it in any more!" | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Leta Lestrange | No More Words | curse color=#c98bff say="You never met a monster you couldn't love." | @ The Crimes of Grindelwald (2018): she silences a classmate
harrypotter:Theseus Scamander | War Hero | disarm kind=wand color=#58b8ff say="Expelliarmus!" | @ The Crimes of Grindelwald (2018)
harrypotter:Yusuf Kama | Unbreakable | lash color=#ffb347 say="I made an Unbreakable Vow." | @ The Crimes of Grindelwald (2018)
harrypotter:Seraphina Picquery | Madam President | zap color=#ffe9a8 say="Not in my city." | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Nagini | Sudden Strike | chomp color=#4a5a3a dark=#2a3a22 self say="Hssss... dinner, Nagini." | @ Deathly Hallows - Part 1 (2010)
harrypotter:Nagini|Nagini (Human Maledictus) | The Blood Curse | drag color=#4a5a3a eyes=#ffe45c say="They are only afraid of you." | @ The Crimes of Grindelwald (2018)
harrypotter:Kreacher | The Locket | clonk kind=pan say="Kreacher lives to serve." | @ Deathly Hallows, the book: he fights with a ladle
harrypotter:Winky | Snap | launch color=#ffb8c8 say="Winky is a good elf!" | @ Goblet of Fire
harrypotter:Griphook | Gringotts Vault | chained card="VAULT 713" word="LOCKED IN!" say="I said I'd get you in. Nothing about out." | @ Deathly Hallows - Part 2 (2011)
harrypotter:Filius Flitwick | Swish and Flick | hurl kind=book color=#8fd0ff say="Swish and flick!" | @ Philosopher's Stone (2001)
harrypotter:Pomona Sprout | Mandrake | horn kind=pot color=#d8b88a word=WAAAAAH! say="Earmuffs on, everybody!" | @ Chamber of Secrets (2002)
harrypotter:Horace Slughorn | Draught of Living Death | lullaby color=#c98bff say="Merlin's beard!" | @ Half-Blood Prince (2009)
harrypotter:Sybill Trelawney | Crystal Ball | squash obj=ball color=#c8d8f8 say="I see... trouble." word="FORESEEN!" | @ Deathly Hallows, the book: she throws crystal balls
harrypotter:Gilderoy Lockhart | Obliviate | nomore color=#ffb8e8 say="Obliviate!" | @ Chamber of Secrets (2002)
harrypotter:Quirinus Quirrell | Troll in the Dungeon | squash obj=boot color=#7a8a72 say="Troll! In the dungeon!" | @ Philosopher's Stone (2001)
harrypotter:Argus Filch | Detention | chained card=DETENTION word=DETENTION! say="Students out of bed!" | @ Harry Potter
harrypotter:Madam Poppy Pomfrey | Straight to the Hospital Wing | lullaby color=#ffffff say="Bed. Now." | @ Harry Potter
harrypotter:Madam Hooch | Flying Lesson | quidditch color=#c8d2dc word="UP!" say="Up!" | @ Philosopher's Stone (2001)
harrypotter:Ollivander | Apparently Not | hurl kind=crate color=#ffb347 say="No, not that one." word="WRONG WAND!" | @ Philosopher's Stone (2001)
harrypotter:Rita Skeeter | Front Page | paper color=#8dff6a say="So this is the headline: $foe falls!" | @ Goblet of Fire (2005)
harrypotter:Rita Skeeter|Rita Skeeter (Beetle Animagus) | Bugged | bugsize color=#8dff6a word=SCOOP! say="Bzzz. And I have it in writing." | @ Goblet of Fire
harrypotter:Cornelius Fudge | He's Not Back | bangflag say="All perfectly normal!" | @ Order of the Phoenix (2007)
harrypotter:Rufus Scrimgeour | Head of the Aurors | disarm kind=wand color=#ffb347 say="These are dark times, there is no denying." | @ Deathly Hallows - Part 1 (2010)
harrypotter:Pius Thicknesse | Imperius | copycat color=#8dff6a say="Imperio!" | @ Deathly Hallows - Part 1 (2010)
harrypotter:Amelia Bones | Cleared of All Charges. Not You. | arrest word=GUILTY! say="Those in favour of conviction?" | @ Order of the Phoenix (2007)
harrypotter:Cho Chang | Swan Patronus | patronus kind=swan say="I was Seeker for Ravenclaw, you know." | @ https://harrypotter.fandom.com/wiki/Patronus_Charm
harrypotter:Cedric Diggory | A Dog for a Dragon | patronus kind=dog color=#e8d8a8 word=LABRADOR! say="Go on, take it. You won fairly. Almost." | @ Goblet of Fire, the book: he turns a rock into a Labrador
harrypotter:Fleur Delacour | Veela Charm | kiss color=#8fd0ff say="I am good-looking enough for both of us!" | @ Goblet of Fire (2005)
harrypotter:Viktor Krum | Wronski Feint | quidditch color=#d63a34 word=KRUM! say="Vot is the point of being a star?" | @ Goblet of Fire, the book
harrypotter:Karkaroff | I Have Names! | souls color=#8dff6a say="Wait! I have more names!" | @ Goblet of Fire (2005)
harrypotter:Madame Maxime | Beauxbatons Carriage | rampage ride=horse color=#d8b88a word=NEIGH! say="My 'orses drink only single-malt whisky." | @ Goblet of Fire (2005)
harrypotter:Oliver Wood | Bludger Practice | quidditch color=#d63a34 say="Win or die trying! Off you go!" | @ Philosopher's Stone (2001)
harrypotter:Seamus Finnigan | Proclivity for Pyrotechnics | fuse color=#ff9a3c word=BOOM! say="It always does that with me." | @ Harry Potter: his spells blow up in his face
harrypotter:Dean Thomas | Red Card | flurry color=#d63a34 say="Send him off, ref!" | @ Philosopher's Stone, the book: he is a football fan
harrypotter:Lavender Brown | Won-Won | kiss color=#c98bff say="My Won-Won will hear of this!" | @ Half-Blood Prince (2009)
harrypotter:Parvati Patil | Jack-in-the-Box | whim say="Riddikulus!" color=#ff8fc8 | @ Prisoner of Azkaban (2004)
harrypotter:Padma Patil | Ravenclaw Wit | quiz color=#58b8ff ask="RAVENCLAW DOOR" sub="Where do vanished objects go?" say="Into non-being. Which is to say, everything." | @ Deathly Hallows, the book
harrypotter:Lee Jordan | And It's Another Ten Points! | horn mouth color=#ffd23f word=JORDAN! say="And that is what I call a knockout, Professor!" | @ Philosopher's Stone (2001)
harrypotter:Pansy Parkinson | Densaugeo | curse color=#8dff6a say="Somebody grab him!" | @ Harry Potter
harrypotter:Vincent Crabbe | Fiendfyre | chomp kind=dragon color=#ff7a2a size=1.3 say="Like it hot, scum?" | @ Deathly Hallows, the book: he conjures it
harrypotter:Gregory Goyle | Big Fists | onepunch color=#8dff6a word=GOYLE! say="I don't read. I hit." | @ Harry Potter
harrypotter:Salazar Slytherin | The Chamber Opens | drag color=#2a4a2a eyes=#ffe45c say="Only my true heir may pass." | @ Chamber of Secrets
harrypotter:Godric Gryffindor | The Sword of Gryffindor | greatsword color=#ff5a4b say="Daring, nerve and chivalry!" | @ Harry Potter
harrypotter:Rowena Ravenclaw | Moving Staircases | kaleidoscope color=#58b8ff say="Wit beyond measure is man's greatest treasure." | @ Harry Potter: she designed the ever-changing castle
harrypotter:Helga Hufflepuff | Badger | patronus kind=dog color=#ffe45c word=BADGER! say="I'll teach the lot, and treat them just the same." | @ Harry Potter: the badger of her house
harrypotter:The Grey Lady (Helena Ravenclaw) | Straight Through You | phase color=#c8d8e8 say="If you have to ask, you will never know." | @ Deathly Hallows - Part 2 (2011)
harrypotter:Nearly Headless Nick | Nearly Headless? | bangflag say="Like this!" | @ Philosopher's Stone (2001)
harrypotter:Bloody Baron | Chains in the Dark | chained card="THE BARON" word=CLANK! say="Clank... clank... clank." | @ Harry Potter
harrypotter:Moaning Myrtle | Down the Toilet | rampage ride=wave self color=#8fc8d8 word=FLUSH! say="You can share my toilet!" | @ Goblet of Fire (2005)
harrypotter:Aragog | Children, Dinner | swarm kind=ant color=#2a2420 word=SPIDERS! say="I cannot deny them fresh meat." | @ Chamber of Secrets (2002)
harrypotter:Buckbeak | Bow First | talons self color=#a8b0b8 dark=#6a727c say="Skreee! Rude." | @ Prisoner of Azkaban (2004)
harrypotter:Fawkes | Go for the Eyes | talons self color=#e0522c dark=#a82f1c head=#ffb347 drift=embers say="Trill!" | @ Chamber of Secrets (2002)
harrypotter:Norbert (Norberta) | Hiccup | toasty color=#ff9a3c word=HIC! say="Hic! Mummy?" | @ Philosopher's Stone (2001)
harrypotter:Thestral | Now You See It | blackout color=#c9b6ff word=FLAP,SNORT,CLOP,CHOMP,FLAP say="Snort." | @ Order of the Phoenix (2007)
harrypotter:Hedwig | Special Delivery | talons self color=#f8f8f4 dark=#d0d0c8 head=#ffffff cry=HOOT! word=DELIVERED! say="Hoot!" | @ Philosopher's Stone (2001)
harrypotter:Crookshanks | Cleverer Than He Looks | claws color=#ffb347 word=MRROW! say="Mrrrow." | @ Prisoner of Azkaban (2004)
harrypotter:Niffler | Shiny! | vanish color=#ffd23f say="Chk-chk. Shiny!" | @ Fantastic Beasts and Where to Find Them (2016): takes everything you have on you
harrypotter:Bowtruckle (Pickett) | Bigger Branches | tree color=#8dd05a wood=#7a9a4a say="Pbbbt!" | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Thunderbird (Frank) | Storm Bringer | tempest color=#ffe9a8 drift=drops say="Skraaa-KOOM!" | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Zouwu | A Thousand Miles a Day | menagerie color=#d86a4a dark=#8a3a2a word=ZOUWU! say="Mrrrp! Jingle?" | @ The Crimes of Grindelwald (2018)
harrypotter:Obscurus | Black Storm | inhale color=#1a1a24 word=FWOOSH! drift=embers sky=#14060a say="Kkkkhhhhrrr..." | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Fluffy | Three Heads, One Snack | chomp color=#5a4030 dark=#3a2a20 self size=1.3 word="CHOMP! x3" say="Grrr! Grrr! Grrr!" | @ Philosopher's Stone (2001)

// Pokémon, second batch: the last stage of a move they are known for
pokemon:Bulbasaur | Vine Whip | lash color=#5dbf5a drift=leaves say="Bulba... SAUR!" | @ Pokémon
pokemon:Charmander | What? Charmander Is Evolving! | evolve color=#ff9a3c word=CHARMELEON! drift=embers say="Char! Char!" | @ Pokémon
pokemon:Charmeleon | Flamethrower | toasty color=#ff8a2a word=FLAMETHROWER! drift=embers say="Charrr... MELEON!" | @ Pokémon
pokemon:Wartortle | Rapid Spin | spindash color=#4a7ac8 glow=#bfe9ff drift=drops say="War-TOR-tle!" | @ Pokémon
pokemon:Caterpie | String Shot | webbed card="FROM CATERPIE" drift=webs say="Caterpie? Pie!" | @ Pokémon
pokemon:Metapod | Harden. Harden. Harden. | evolve color=#8dff6a word=BUTTERFREE! drift=leaves say="(stares, unmoving)" | @ Pokémon
pokemon:Butterfree | Sleep Powder | lullaby color=#c9b6ff drift=fluff say="Freee! Freee!" | @ Pokémon
pokemon:Butterfree|Gigantamax Butterfree | G-Max Befuddle | whirl color=#c9b6ff word=BEFUDDLED! drift=sparks sky=#1a0a2e say="FREEEEEE!" | @ Pokémon Sword and Shield
pokemon:Weedle | What? Weedle Is Evolving! | evolve color=#ffd23f word=KAKUNA! drift=leaves say="Weedle! Weeee!" | @ Pokémon
pokemon:Kakuna | One Angry Beedrill | evolve color=#ffb347 word=BEEDRILL! say="Kakuna. Ka. Ku. Na." | @ Pokémon
pokemon:Beedrill | Twineedle | swarm kind=bee color=#ffd23f word=TWINEEDLE! drift=flies say="Bzzz! Beedrill!" | @ Pokémon
pokemon:Beedrill|Mega Beedrill | Fell Stinger | rush color=#ffd23f through aura=#ffd23f pace=1.3 say="BZZZZZ-DRILL!" | @ Pokémon Omega Ruby and Alpha Sapphire
pokemon:Pidgey | Sand Attack | tempest sand color=#d8b88a drift=feathers say="Pidge! Pidgey!" | @ Pokémon
pokemon:Pidgeotto | Gust | tempest color=#d8ecff drift=feathers say="Pidge-OTTO!" | @ Pokémon
pokemon:Pidgeot | Sky Attack | talons self color=#c9945a dark=#8a5a30 head=#f4e0b8 drift=feathers say="Pidgeooo!" | @ Pokémon
pokemon:Pidgeot|Mega Pidgeot | Hurricane | whirl color=#d8ecff word=HURRICANE! drift=feathers sky=#1a2e44 pace=1.25 aura=#ffe9a8 say="PIDGEOOOOT!" | @ Pokémon Omega Ruby and Alpha Sapphire
pokemon:Rattata | Top Percentage | leaper pace=1.3 say="Rat-ta-ta!" | @ Pokémon: Youngster Joey's Rattata
pokemon:Raticate | Super Fang | chomp kind=plain color=#b8804a self word="SUPER FANG!" say="Raticate! Cate!" | @ Pokémon
pokemon:Spearow | The Whole Flock | swarm kind=crow color=#a85a3a word=SPEAROW! say="Spear! Spear! Spearow!" | @ Pokémon, the first episode
pokemon:Fearow | Drill Run | rampage ride=spark self color=#d8b88a word=DRILL! drift=feathers say="Feeear-OW!" | @ Pokémon
pokemon:Ekans | Wrap | choke hand say="Ekansss. (read it backwards)" | @ Pokémon
pokemon:Arbok | Glare | stare color=#c98bff drift=eyes say="Charrr-bok!" | @ Pokémon
pokemon:Sandshrew | Dig | phase color=#d8b88a word=DIG! drift=stones say="Shrew! Sandshrew!" | @ Pokémon
pokemon:Sandshrew|Alolan Sandshrew | Ice Ball | spindash color=#bfe4ff glow=#ffffff drift=snow say="Sandshrew! Brrr!" | @ Pokémon Sun and Moon
pokemon:Sandslash | Sandstorm | tempest sand color=#c9a05a say="Sand! SLASH!" | @ Pokémon
pokemon:Sandslash|Alolan Sandslash | Icicle Spear | airstrike obj=blade flat color=#bfe9ff drift=snow say="Slash! (tinkle, tinkle)" | @ Pokémon Sun and Moon
pokemon:Nidoran♀ | Double Kick | flurry color=#8fb8e8 say="Nido! Nido!" | @ Pokémon
pokemon:Nidorina | Bite | chomp kind=plain color=#6aa0c8 self say="Nidoriii-na!" | @ Pokémon
pokemon:Nidoqueen | Superpower | piledriver word=SUPERPOWER! end=hips say="Nido-QUEEN!" | @ Pokémon
pokemon:Nidoran♂ | Horn Attack | launch color=#c98bff say="Nido-ran-ran!" | @ Pokémon
pokemon:Nidorino | What? Nidorino Is Evolving! | evolve color=#c98bff word=NIDOKING! say="Rino! Nidorino!" | @ Pokémon
pokemon:Nidoking | Earthquake | quake glow=#c98bff word=EARTHQUAKE! drift=stones say="NIDO-KING!" | @ Pokémon
pokemon:Clefable | Moonblast | squash obj=moon drift=moons say="Clefaaable!" | @ Pokémon
pokemon:Vulpix | Fire Spin | whirl color=#ff8a2a word="FIRE SPIN!" drift=embers say="Vul! Vulpix!" | @ Pokémon
pokemon:Vulpix|Alolan Vulpix | Powder Snow | shatter drift=snow say="Vul... pix! (a cold little sneeze)" | @ Pokémon Sun and Moon
pokemon:Ninetales | Thousand-Year Curse | swarm kind=ghost color=#ff9a3c word=CURSED! drift=embers say="Niiine... tales." | @ the Pokédex: touching a tail brings a 1,000-year curse
pokemon:Ninetales|Alolan Ninetales | Aurora Beam | beam from=mouth color=#bfe9ff size=1.3 coil drift=snow say="Ninetaaales." | @ Pokémon Sun and Moon
pokemon:Wigglytuff | Hyper Voice | horn mouth color=#ff8fc8 word=WIGGLYYY! drift=notes say="Wiggly! Tuff!" | @ Pokémon
pokemon:Zubat | A Wild Zubat Appeared. Again. | swarm kind=crow color=#6a5aa8 word="ZUBAT! ZUBAT!" drift=bats say="Zubat! Zubat! Zubat! Zubat!" | @ Pokémon: every cave
pokemon:Golbat | Leech Life | souls close color=#8dff6a drift=bats say="Gol-BAT!" | @ Pokémon
pokemon:Oddish | Absorb | souls color=#8dff6a drift=leaves say="Oddish, oddish!" | @ Pokémon
pokemon:Gloom | That Smell | curse color=#c9b84a say="Gloooom." | @ the Pokédex: the smell of its nectar makes people faint
pokemon:Vileplume | Petal Dance | lullaby color=#ff6a5a word=PETALS! drift=petals say="Vile! Vileplume!" | @ Pokémon
pokemon:Paras | Spore | lullaby color=#ffb347 say="Paras, paras..." | @ Pokémon
pokemon:Parasect | The Mushroom Is in Charge | drag color=#ff8a5a eyes=#ffffff drift=fluff say="(the mushroom says nothing)" | @ the Pokédex: the mushroom controls the host
pokemon:Venonat | Psybeam | beam from=eyes color=#ff8fc8 drift=eyes say="Veno! Venonat!" | @ Pokémon
pokemon:Venomoth | Silver Wind | whirl color=#d8d0f0 word=FLUTTER! drift=fluff say="Venomoth! Moth!" | @ Pokémon
pokemon:Diglett | Whatever Is Under There | plant color=#a8683a word=DIGLETT! drift=stones say="Diglett dig! Diglett dig!" | @ Pokémon: nobody has seen its lower half
pokemon:Dugtrio | Fissure | pit say="Trio! Trio! Trio!" | @ Pokémon
pokemon:Persian | Pay Day | airstrike obj=star color=#ffd23f drift=coins say="Purrr-sian." | @ Pokémon
pokemon:Psyduck | Headache | launch color=#ffd23f say="Psy... duck?" | @ Pokémon
pokemon:Golduck | Hydro Pump | rampage ride=wave color=#58b8ff drift=drops say="Gol! DUCK!" | @ Pokémon
pokemon:Mankey | Thrash | flail pace=1.3 say="Mankey! Man! Key!" | @ Pokémon
pokemon:Primeape | Rage | rush fists color=#ff8a4b pace=1.25 say="PRIME! APE! PRIME! APE!" | @ Pokémon
pokemon:Growlithe | Good Boy, Bad Mood | fetch color=#ff8a2a drift=embers say="Growl! Growlithe!" | @ Pokémon
pokemon:Arcanine | Extreme Speed | iai color=#ffb347 drift=embers say="Arrrca-NINE!" | @ Pokémon
pokemon:Poliwag | Hypnosis | stare color=#8fd0ff say="Poli, poli, wag!" | @ Pokémon: the swirl on its belly
pokemon:Poliwhirl | Bubble Beam | engulf color=#58b8ff word=BLOOP! drift=bubbles say="Poli! WHIRL!" | @ Pokémon
pokemon:Poliwrath | Submission | piledriver word=SUBMISSION! drift=drops end=flex say="Poli-WRATH!" | @ Pokémon
pokemon:Abra | Teleport | portal color=#ffd23f drift=sparks say="Zzz... abra..." | @ Pokémon
pokemon:Kadabra | Spoon Bending | hurl color=#c98bff word=PSYCHIC! say="Kadabra! (bends spoon)" | @ Pokémon
pokemon:Machop | Seismic Toss | piledriver word="SEISMIC TOSS!" say="Chop! Machop!" | @ Pokémon
pokemon:Machoke | Vital Throw | flail end=flex say="Maaa-CHOKE!" | @ Pokémon
pokemon:Bellsprout | Razor Leaf | airstrike obj=blade flat color=#5dbf5a drift=leaves say="Bell! Bellsprout!" | @ Pokémon
pokemon:Weepinbell | Acid | engulf color=#a8d84a word=ACID! say="Weepin... BELL!" | @ Pokémon
pokemon:Victreebel | Swallowed Whole | inhale color=#8dbf5a word=GULP! drift=leaves say="VICTREEEEEE!" | @ Pokémon: it kept swallowing James
pokemon:Tentacool | Poison Sting | shoot one color=#c98bff drift=bubbles say="Tenta, tenta. Cool." | @ Pokémon
pokemon:Tentacruel | Eighty Tentacles | drag color=#4a8ac8 eyes=#ff5a4b drift=bubbles say="Tenta-CRUEL!" | @ the Pokédex
pokemon:Geodude | Rollout | spindash color=#8a8078 glow=#d8cbb4 say="Geo! Dude!" | @ Pokémon
pokemon:Graveler | Rock Slide | hurl word="ROCK SLIDE!" drift=stones say="Grav! Graveler!" | @ Pokémon
pokemon:Golem | Explosion | fuse color=#ff9a3c drift=stones say="GOOO-LEM!" | @ Pokémon
pokemon:Ponyta | Flame Charge | rampage ride=horse self color=#ffd8a0 drift=embers say="Neigh! Ponyta!" | @ Pokémon
pokemon:Rapidash | Blaze Rush | rampage ride=horse self color=#ffb347 word=GALLOP! drift=embers pace=1.3 say="Rapi-DAAASH!" | @ Pokémon
pokemon:Slowpoke | Yawn | lullaby color=#ff8fc8 say="...slow?" | @ Pokémon
pokemon:Slowbro | Shell Slam | squash obj=hammer color=#c8b8a0 word=...BONK! pace=.7 say="Slow... ... ...bro." | @ Pokémon
pokemon:Slowbro|Mega Slowbro | Withdrawn | spindash color=#c8b8a0 glow=#ff8fc8 pace=.8 drift=bubbles say="(content noises from inside the shell)" | @ Pokémon Omega Ruby and Alpha Sapphire
pokemon:Slowbro|Galarian Slowbro | Shell Side Arm | shoot one color=#c98bff pace=.85 say="Slow... ... ...bang." | @ Pokémon Sword and Shield
pokemon:Magnemite | Thunder Shock | zap color=#ffe45c drift=sparks say="Bzzt. Magnemite. Bzzt." | @ Pokémon
pokemon:Magneton | Magnet Rise | hurl kind=barrel color=#ffe45c drift=sparks say="Magne! Magne! Magneton!" | @ Pokémon
pokemon:Farfetch'd | Leek Slap | clonk kind=cane color=#8dd05a word=LEEK! drift=feathers say="Farfetch'd! Fetch'd!" | @ Pokémon
pokemon:Farfetch'd|Galarian Farfetch'd | Meteor Assault | rush color=#8dd05a pace=.85 say="FAR! FETCH! 'D!" | @ Pokémon Sword and Shield
pokemon:Doduo | Double Hit | flurry color=#c9945a say="Do! Duo!" | @ Pokémon
pokemon:Dodrio | Tri Attack | rush color=#ffb347 air drift=feathers say="Do! Dri! O! (all three at once)" | @ Pokémon
pokemon:Seel | Icy Wind | tempest ice color=#d8f4ff drift=snow say="Seel! Seel! Arf!" | @ Pokémon
pokemon:Dewgong | Sheer Cold | shatter drift=snow say="Dewww-gong!" | @ Pokémon
pokemon:Grimer | Sludge | engulf color=#8a5aa8 word=BLORP! drift=flies say="Griiimer..." | @ Pokémon
pokemon:Muk | Sludge Hug | engulf color=#7a3f9a word=HUG! drift=flies say="Muuuuuk." | @ Pokémon: the friendly Muk that flattens Professor Oak
pokemon:Muk|Alolan Muk | Toxic Rainbow | bomb color=#c98bff drift=gems say="MUK! (in seven colours)" | @ Pokémon Sun and Moon
pokemon:Shellder | Clamp | chomp kind=plain color=#8a5aa8 self word=CLAMP! drift=bubbles say="Shell! Der! (sticks tongue out)" | @ Pokémon
pokemon:Cloyster | Spike Cannon | airstrike obj=blade flat color=#b8a8d8 drift=gems say="Cloy-STER!" | @ Pokémon
pokemon:Gastly | Lick | curse color=#a65cff say="Gaaaast-ly..." | @ Pokémon
pokemon:Haunter | From the Wall | phase color=#a65cff word=BOO! drift=eyes say="Haunt! Haunt! Haunter!" | @ Pokémon
pokemon:Onix | Bind | flail drift=stones say="Ooo-NIX!" | @ Pokémon
pokemon:Drowzee | Nose for Dreams | souls color=#ffd23f pace=.85 say="Drow... zee... drow... zee..." | @ the Pokédex: it eats dreams through its nose
pokemon:Hypno | Watch the Pendulum | lullaby color=#ffd23f say="Watch closely..." | @ Pokémon
pokemon:Krabby | Vice Grip | pieces word=SNIP! say="Kooki! Kooki!" | @ Pokémon
pokemon:Kingler | Guillotine | iai neck color=#ff8a4b drift=bubbles say="King! LER!" | @ Pokémon
pokemon:Kingler|Gigantamax Kingler | G-Max Foam Burst | engulf color=#d8ecff word=FOAM! drift=bubbles sky=#0a2a3a say="KING! KING! KINGLER!" | @ Pokémon Sword and Shield
pokemon:Exeggcute | Egg Bomb | bomb color=#ffb8c8 say="Egg! Egg! Egg! Egg! Egg! Egg!" | @ Pokémon
pokemon:Exeggutor | Wood Hammer | tree wood=#a8783a word="WOOD HAMMER!" drift=leaves say="Eggs! Egg! Gutor! (the heads disagree)" | @ Pokémon
pokemon:Exeggutor|Alolan Exeggutor | Very Long Neck | flick color=#8dbf5a word=BONK! drift=leaves say="Exeggutooooooooor!" | @ Pokémon Sun and Moon
pokemon:Cubone | Bonemerang | clonk kind=cane color=#f4f1e4 word=BONE! drift=bones say="Cubone... bone... (sniff)" | @ Pokémon
pokemon:Marowak | Bone Rush | flurry color=#f4f1e4 word="BONE RUSH!" drift=bones say="Maro! WAK!" | @ Pokémon
pokemon:Marowak|Alolan Marowak | Shadow Bone | whirl color=#8dff9a word="SHADOW BONE!" drift=embers say="Marowak. (the bone burns green)" | @ Pokémon Sun and Moon
pokemon:Hitmonchan | Three Elemental Punches | flurry fin=uppercut color=#ff8a4b word="K.O. PUNCH!" end=flex say="Chan! Chan! Hitmon-CHAN!" | @ Pokémon: Fire, Ice and Thunder Punch
pokemon:Lickitung | Lick | lash color=#ff8fc8 word=SLURP! drift=drops say="Lickiii... TUNG!" | @ Pokémon
pokemon:Koffing | Self-Destruct | fuse color=#a65cff say="Koff! Koffing!" | @ Pokémon
pokemon:Weezing | Smokescreen | blackout color=#c98bff word=COUGH,WHEEZE,COUGH,THUD,WHEEZE say="Weeez! Zing!" | @ Pokémon
pokemon:Rhyhorn | Take Down | rampage ride=boar color=#8a8f98 say="Rhy! Horn!" | @ the Pokédex: once it starts to run it cannot turn
pokemon:Rhydon | Horn Drill | plant color=#8a8f98 word=DRILL! drift=stones say="Rhy-DON!" | @ Pokémon
pokemon:Chansey | Egg to the Face | pie color=#ffe0ec word=EGG! drift=hearts say="Chansey, chansey!" | @ Pokémon: Soft-Boiled, thrown
pokemon:Tangela | All Vines | drag color=#3f6ac8 eyes=#ffffff drift=leaves say="Tang! Tangela!" | @ Pokémon
pokemon:Kangaskhan | Dizzy Punch | rush fists color=#c9945a say="Kangas! KHAN!" | @ Pokémon
pokemon:Kangaskhan|Mega Kangaskhan | Parental Bond | copycat color=#c9945a word="BOTH OF US!" aura=#c98bff say="KHAN! (and a tiny Khan!)" | @ Pokémon X and Y
pokemon:Horsea | Ink | blackout color=#8fd0ff word=PFFT,SPLAT,EEK,THUD,BLUB drift=bubbles say="Horsea! Sea!" | @ Pokémon
pokemon:Seadra | Whirlpool | whirl color=#58b8ff word=WHIRLPOOL! drift=drops say="Seaaa-dra!" | @ Pokémon
pokemon:Goldeen | Horn Drill | launch color=#ff8a5a drift=drops say="Goldeen, goldeen!" | @ Pokémon
pokemon:Seaking | Waterfall | rampage ride=wave self color=#58b8ff drift=drops say="Sea! KING!" | @ Pokémon
pokemon:Staryu | Swift | airstrike obj=star flat color=#ffd23f drift=stars say="Hyah!" | @ Pokémon
pokemon:Starmie | Power Gem | zap color=#ff5a8a drift=gems say="Hoooo-ah!" | @ Pokémon
pokemon:Mr. Mime | Light Screen | forcefield color=#ffb8dc say="(mimes a wall, then a goodbye)" | @ Pokémon
pokemon:Jynx | Lovely Kiss | kiss color=#c98bff drift=hearts say="Jyyynx. Mwah!" | @ Pokémon
pokemon:Electabuzz | Thunder Punch | onepunch color=#ffe45c glow=#ffe45c word="THUNDER PUNCH!" drift=sparks say="Electa-BUZZ!" | @ Pokémon
pokemon:Magmar | Lava Plume | toasty color=#ff6a2a word="LAVA PLUME!" drift=embers say="Mag! MAR!" | @ Pokémon
pokemon:Pinsir | Guillotine | pieces word=SNAP! say="Pin! Pin! SIR!" | @ Pokémon
pokemon:Pinsir|Mega Pinsir | Aerial Guillotine | iai cuts=1 color=#c9b88a drift=flies say="PINNN-SIR! (now with wings)" | @ Pokémon X and Y
pokemon:Tauros | Stampede | rampage ride=boar color=#a86a3a word=STAMPEDE! pace=1.25 say="Tau! ROS!" | @ Pokémon
pokemon:Magikarp | Splash | splash drift=drops say="Karp! Karp! Karp!" | @ Pokémon: and then it was a Gyarados
pokemon:Lapras | Perish Song | horn mouth color=#8fd0ff word=LAAAAA! drift=notes say="Laaaa-prasss." | @ Pokémon
pokemon:Lapras|Gigantamax Lapras | G-Max Resonance | tempest ice color=#8dd8ff drift=notes aura=#8fd0ff sky=#06203a pace=.85 say="LAAA-PRAAAS! (five thousand notes at once)" | @ Pokémon Sword and Shield
pokemon:Ditto | Transform | copycat color=#c98bff word=DITTO! say="Ditto. Ditto. Ditto." | @ Pokémon
pokemon:Eevee | But Which One? | evolve color=#ffd8a0 word=SURPRISE! say="Vee? Eevee!" | @ Pokémon: eight evolutions
pokemon:Eevee|Gigantamax Eevee | G-Max Cuddle | squash obj=fist self color=#e8c090 word=CUDDLE! drift=hearts say="EEEEE-VEEEEE!" | @ Pokémon Sword and Shield
pokemon:Vaporeon | Acid Armor | engulf color=#4aa0d8 word=SPLOOSH! drift=bubbles say="Vaporeon! Vapor!" | @ Pokémon: it melts into water
pokemon:Jolteon | Pin Missile | airstrike obj=blade flat color=#ffe45c drift=sparks say="Jolt! Jolteon!" | @ Pokémon
pokemon:Flareon | Flare Blitz | rampage ride=spark self color=#ff8a2a word="FLARE BLITZ!" drift=embers say="Flare! Flareon!" | @ Pokémon
pokemon:Porygon | File Not Found | switchoff drift=code say="PORY-GON. DISK ERROR." | @ Pokémon
pokemon:Omanyte | Helix Fossil | hurl color=#58b8ff word="PRAISE HELIX!" drift=stones say="Omaaa-nyte!" | @ Twitch Plays Pokémon (2014)
pokemon:Omastar | Shell Smash | shatter shot drift=drops say="Oma! STAR!" | @ Pokémon
pokemon:Kabuto | Aqua Jet | rush color=#58b8ff through say="Kabuto! Buto!" | @ Pokémon
pokemon:Kabutops | Slash | iai cuts=1 color=#c9945a drift=drops say="Kabu! TOPS!" | @ Pokémon
pokemon:Aerodactyl | From Above | talons self color=#a8a0c0 dark=#6a6488 head=#a8a0c0 drift=stones say="SKREEE! Aero!" | @ Pokémon
pokemon:Aerodactyl|Mega Aerodactyl | Stone Edge | quake color=#8a8078 word="STONE EDGE!" say="AEROOO-DACTYL!" | @ Pokémon X and Y
pokemon:Articuno | Blizzard | tempest ice color=#8fd0ff drift=snow aura=#bfe9ff say="Kyaaa-uno!" | @ Pokémon
pokemon:Moltres | Sky Attack | talons self color=#ffb02a dark=#ff5a1a head=#ffd23f cry=TRES! drift=embers sky=#2e0e00 say="Gyaaa-oh! TRES!" pace=.9 | @ Pokémon
pokemon:Dratini | What? Dratini Is Evolving! | evolve color=#8fb8ff word=DRAGONAIR! say="Dratiii!" | @ Pokémon
pokemon:Dragonair | Aqua Tail | lash color=#58a8ff drift=drops say="Dragonaaair." | @ Pokémon
pokemon:Mew | Bubble Trouble | forcefield color=#ff8fc8 drift=bubbles pace=1.1 aura=#ffb8e0 say="Mew? Mew!" | @ Pokémon: the first film, where Mew fights from a bubble

// Anime, the last four
anime:Jinbe | Five Thousand Brick Fist | onepunch color=#58b8ff word="FISH-MAN KARATE!" drift=drops sky=#06203a say="I am not afraid of Big Mom. Why would I fear you?" | @ One Piece
anime:Shenron | Your Wish Is Granted | wings say="Your wish has been granted." | @ Dragon Ball
anime:Koro-sensei | Mach 20 Lesson | rush color=#ffe45c air drift=stars end=laugh pace=1.3 aura=#ffe45c say="Nurufufufu! Class dismissed, $foe!" | @ Assassination Classroom
anime:Doraemon | Fourth-Dimensional Pocket | hurl kind=barrel color=#58b8ff say="Not this one... not this one..." word="FOUND IT!" | @ Doraemon

// Invincible, second batch
invincible:Thragg | Bare Hands | rush fists color=#e8e8f0 drift=stones sky=#1a0a0a pace=.85 aura=#ffffff say="I am Viltrum." | @ Invincible
invincible:Anissa | Straight Through | rampage ride=spark self color=#d8dee8 drift=feathers say="I was hoping you would resist." | @ Invincible
invincible:Thaedus | The Great Betrayer | onepunch color=#ffffff word="BEARD POWER!" drift=planets say="I turned on an empire. You are easy." | @ Invincible
invincible:Kregg | One-Eyed Glare | piledriver word=KREGG! drift=stones sky=#14101a say="Viltrum does not ask twice." | @ Invincible
invincible:Kid Omni-Man | Little Brother | rush fists air color=#ff8a4b drift=sparks say="My brother would have let you go." | @ Invincible
invincible:Allen the Alien | Champion Evaluation | launch color=#ffb347 say="Wait, is this the right planet?" | @ Invincible
invincible:The Immortal | Got Better | rush fists color=#ffd23f say="I've been dead before." | @ Invincible
invincible:Robot | Drones | swarm kind=drone color=#ff8a2a word=DEPLOYED! say="The outcome was computed in advance." | @ Invincible
invincible:Dupli-Kate | All of Me | copycat color=#c98bff word=US! say="Count us!" | @ Invincible
invincible:Monster Girl | Bigger on the Outside | evolve color=#8dff6a name="She gets younger every time..." word=SMASH! say="Who are you calling a kid?" | @ Invincible
invincible:Shrinking Ray | Down to Size | shrinkray say="Pick on someone your own size. Oh, wait." | @ Invincible
invincible:Black Samson | Suit Up | onepunch color=#ffd23f word=SAMSON! say="Guess I still have it!" | @ Invincible
invincible:Bulletproof | Return to Sender | forcefield color=#ffd23f say="The name kind of gives it away." | @ Invincible
invincible:Darkwing | Midnight City | blackout color=#6a4aa8 drift=bats say="The night belongs to Midnight City." | @ Invincible
invincible:War Woman | War Mace | plant color=#ffd23f word=WAR! say="The Guardians stand as one!" | @ Invincible
invincible:Cecil Stedman | Teleport Clearance | portal color=#8dff6a say="Get them out of here." | @ Invincible
invincible:Dinosaurus | Extinction Event | squash obj=meteor size=1.5 color=#ff8a2a drift=bones say="Mankind is the disaster. I am the cure." | @ Invincible
invincible:Powerplex | All of It Back | zap color=#58b8ff drift=sparks say="This is for Chicago!" | @ Invincible
invincible:Red Rush | Before You Blinked | rush fists color=#ff3b2a pace=1.4 say="To me, this took a whole afternoon." | @ Invincible
invincible:Aquarus | Water Column | engulf color=#3f9ae0 word=SPLASH! drift=bubbles say="The seven seas send you their regards!" | @ Invincible
invincible:Martian Man | Any Shape at All | menagerie color=#8dbf5a dark=#4a7a2f word=SHAPES! say="I wore the human shape out of politeness." | @ Invincible
invincible:Mauler Twins | No, You're the Clone | copycat color=#58a8ff say="I'm the original!" word="WHICH ONE?" | @ Invincible

// The Boys: finishers made for them (2026-12-31)
theboys:Homelander | I Can Do Whatever I Want | godcomplex say="I can do whatever I want." | @ https://en.wikipedia.org/wiki/Homelander
theboys:Homelander|V-One Homelander | Crowned God | godcomplex halo color=#ff5a2a say="Kneel." | @ https://en.wikipedia.org/wiki/The_Boys_season_5
theboys:Ryan Butcher | His Father's Eyes | godcomplex ground color=#ff5a3a say="Leave them alone!" | @ https://en.wikipedia.org/wiki/The_Boys_season_2
theboys:Billy Butcher | Diabolical | crowbar say="Diabolical." | @ https://www.slashfilm.com/2177564/the-boys-series-finale-deaths-explained/
theboys:Billy Butcher|Temp V Butcher | Even Playing Field | godcomplex ground color=#ffc83a say="Oi. Over here." | @ https://en.wikipedia.org/wiki/The_Boys_season_3
theboys:Billy Butcher|Compound V Butcher | What's Under the Coat | tendrils word=SLAM! drift=flies sky=#14060a say="Oi! Diabolical, innit?" | @ https://www.looper.com/2143005/the-boys-season-5-how-powerful-billy-butcher
theboys:Hughie Campbell | Beginner's Luck | trapcage color=#ffb347 say="Please work, please work..." word="KABOOM!" | @ https://en.wikipedia.org/wiki/Hughie_Campbell
theboys:Hughie Campbell|Temp V Hughie | Arrived Without Luggage | clothesoff say="Don't look!" | @ https://en.wikipedia.org/wiki/The_Boys_season_3
theboys:Starlight | Lights Out | lightsout drift=sparks say="I don't need the cape to do this." | @ https://en.wikipedia.org/wiki/Starlight_(The_Boys)
theboys:Mother's Milk | Quiet, Please | gagged say="That's better." | @ https://www.slashfilm.com/2177564/the-boys-series-finale-deaths-explained/
theboys:Frenchie | Made to Measure | trapcage say="Mind your step, mon ami." | @ https://the-boys.fandom.com/wiki/Frenchie
theboys:Kimiko | Bare Hands | flurry fin=kick color=#e8e8f0 word=CRUNCH! quiet drift=petals say="(signs something very rude)" | @ https://the-boys.fandom.com/wiki/Kimiko_Miyashiro
theboys:Kimiko|Irradiated Kimiko | No More Powers | chestblast rise color=#ff9a4a word=POWERLESS! drift=atoms sky=#2a1206 say="(signs: this will only hurt you)" | @ https://en.wikipedia.org/wiki/The_Boys_season_5
theboys:A-Train | Can't Stop | runthrough say="Can't stop!" | @ https://the-boys.fandom.com/wiki/A-Train
theboys:The Deep | A Friend from the Sea | whalefall say="He came all this way." | @ https://en.wikipedia.org/wiki/The_Deep_(The_Boys)
theboys:Queen Maeve | Out the Window | towerdive say="I used to believe in this." | @ https://en.wikipedia.org/wiki/The_Boys_season_3
theboys:Black Noir | Not a Word | blackout color=#e8e8f0 word=...,......,... say="(silence, then a nod)" | @ https://the-boys.fandom.com/wiki/Black_Noir
theboys:Black Noir II | Dramatic Pause | napdrop say="What's my motivation?" | @ https://the-boys.fandom.com/wiki/Black_Noir_II
theboys:Soldier Boy | The Original | chestblast color=#ffb03a word=POWERLESS! drift=embers sky=#2a1a04 say="I'm the upgrade, sweetheart? No. I'm the original." | @ https://en.wikipedia.org/wiki/Soldier_Boy
theboys:Stormfront | Purple Storm | zap sky=#1a0a2e color=#a35cff drift=sparks say="I have been doing this for a very long time." | @ https://en.wikipedia.org/wiki/Stormfront_(The_Boys)
theboys:Victoria Neuman | Under Pressure | pressure say="No further questions." | @ https://the-boys.fandom.com/wiki/Victoria_Neuman
theboys:Firecracker | Snap, Crackle | firestring say="Stay tuned, folks!" | @ https://the-boys.fandom.com/wiki/Firecracker
theboys:Sister Sage | Four Moves Ahead | foreseen say="Right on schedule." | @ https://the-boys.fandom.com/wiki/Sister_Sage
theboys:Lamplighter | Carry the Flame | lampfire say="I was supposed to be watching." | @ https://the-boys.fandom.com/wiki/Lamplighter
theboys:Translucent | Now You See Me | unseen say="Up here." | @ https://the-boys.fandom.com/wiki/Translucent
theboys:Crimson Countess | Encore | bomb fly color=#ff3b2a size=1.2 say="One more song!" | @ https://the-boys.fandom.com/wiki/Crimson_Countess
theboys:Gunpowder | The Long Way Round | ricochet say="Never miss." | @ https://the-boys.fandom.com/wiki/Gunpowder
theboys:Mindstorm | The Same Room Again | nightmare drift=eyes sky=#14101e say="You will be in there for a very long time." | @ https://the-boys.fandom.com/wiki/Mindstorm
theboys:Tek Knight | Privately Owned Prison | arrest say="I could smell the lie." word="CASE CLOSED!" | @ https://www.denofgeek.com/tv/gen-v-what-are-tek-knights-powers
theboys:Oh Father | Can I Get an Amen | sermon say="Can I get an amen?" | @ https://nerdist.com/article/daveed-diggs-character-oh-father-in-the-boys-comic-history-tv/
theboys:Bombsight | Bombs Away | divebomb color=#58a8ff drift=feathers say="Target in sight!" | @ https://nerdist.com/article/the-boys-vought-rising-supe-character-bombsight-explained/
theboys:Marie Moreau | In the Blood | tendrils from=hands color=#a81a2a lite=#ff6a6a word=WHIP-CRACK! drift=drops sky=#20060a say="I'm done being scared of it." | @ https://the-boys.fandom.com/wiki/Marie_Moreau
theboys:Jordan Li | Best of Both | twobodies say="Which one of me do you want to lose to?" | @ https://the-boys.fandom.com/wiki/Jordan_Li
theboys:Emma Meyer | An Earful | earful shout="HEY! IN HERE!" say="Little Cricket, big finish!" | @ https://the-boys.fandom.com/wiki/Emma_Meyer
theboys:Emma Meyer|Giant Emma | Not So Little Cricket | stomp say="Oops." | @ https://the-boys.fandom.com/wiki/Emma_Meyer
theboys:Cate Dunlap | Gloves Off | ordered say="Now go to sleep." | @ https://the-boys.fandom.com/wiki/Cate_Dunlap
theboys:Sam Riordan | Puppet Show | feltworld say="You look a lot nicer in felt." | @ https://www.slashfilm.com/1418306/sam-gen-v-puppet-massacre-something-no-viewer-will-ever-forget/
theboys:Golden Boy | Falling Star | divebomb fire color=#ffb02a word=GOLDEN! drift=embers sky=#2a1600 say="Number one in the rankings!" | @ https://the-boys.fandom.com/wiki/Golden_Boy
theboys:Andre Anderson | Scrap Metal | scrapheap say="My dad makes this look easy." | @ https://the-boys.fandom.com/wiki/Andre_Anderson
theboys:Cipher | Borrowed Body | borrowed say="Class dismissed." | @ https://en.wikipedia.org/wiki/Gen_V
theboys:Stan Edgar | Your Services Are Not Required | terminated say="Nothing personal. Only business." | @ https://nerdist.com/article/the-boys-series-finale-character-endings-explained-who-is-dead-alive/
theboys:Grace Mallory | Called It In | airstrike obj=missile pose=point say="Now." | @ https://the-boys.fandom.com/wiki/Grace_Mallory

// Power Rangers: every ranger and form finishes in the zord
rangers:Red Ranger | Megazord Power Sword | megazord color=#e0302a say="It's Morphin Time!" shared | @ Mighty Morphin Power Rangers (1993)
rangers:Blue Ranger | Megazord Power Sword | megazord color=#2a5ad0 say="It's Morphin Time!" shared | @ Mighty Morphin Power Rangers (1993)
rangers:Black Ranger | Megazord Power Sword | megazord color=#3a3a46 say="It's Morphin Time!" shared | @ Mighty Morphin Power Rangers (1993)
rangers:Yellow Ranger | Megazord Power Sword | megazord color=#f2c81e trim=#f4f8ff say="It's Morphin Time!" shared | @ Mighty Morphin Power Rangers (1993)
rangers:Pink Ranger | Megazord Power Sword | megazord color=#ff7ab8 say="It's Morphin Time!" shared | @ Mighty Morphin Power Rangers (1993)
rangers:White Ranger | White Tigerzord | megazord color=#f4f4f8 say="It's Morphin Time!" shared | @ Mighty Morphin Power Rangers (1994)
// Titles and animations below are our own inventions, not scenes from the shows.
rangers:Rita Repulsa | Out of Time | hourglass color=#c9a2ff drift=moons sky=#1a0a2e say="Ah! After ten thousand years, I'm free!" | @ original design
rangers:Lord Zedd | Storm Warning | tempest color=#ff5a5a drift=sparks sky=#2a0606 say="You dare come to MY palace?" | @ original design
rangers:Goldar | Golden Dive | talons color=#ffd23f end=sword say="The glory is mine, my Empress!" | @ original design
rangers:Scorpina | Sting in the Tail | lash color=#ffcf5a say="I never lose my sting." | @ original design
rangers:Ivan Ooze | Swallowed Whole | engulf color=#a35cff drift=drops sky=#1a0630 say="From this moment forth, the world is at your end!" | @ original design
rangers:King Mondo | Ground Down | cogs color=#ffc24a say="The Machine Empire does not rust!" | @ original design
rangers:Divatox | Buried Treasure | seachest color=#ff7ad0 say="Ugh! Do I have to do everything myself?" | @ original design
rangers:Zordon | First Light | dawn color=#7fb8ff drift=stars sky=#0a1a3a say="May the power protect you." | @ original design
rangers:Alpha 5 | Spare Parts | toolbox color=#ff5a4a say="Ay-yi-yi-yi-yi!" | @ original design

// Action movies, second batch
actionmovies:Hector | Honorable Duel | disarm color=#c9a05a say="I've seen this moment in my dreams." | @ Troy (2004)
actionmovies:Paris | The Heel | shoot one color=#c9a05a say="I shot for the heel this time too." | @ Troy (2004)
actionmovies:Agamemnon | A Thousand Ships | airstrike obj=arrow pose=point say="The gods protect only the strong!" | @ Troy (2004)
actionmovies:Gorgo | Not Quickly | iai color=#dfe7f2 say="This will not be over quickly." | @ 300 (2006)
actionmovies:Xerxes | Our Arrows Will Blot Out the Sun | airstrike obj=arrow pose=armsUp color=#c9a05a drift=coins say="I am a generous god." | @ 300 (2006)
actionmovies:Stelios | We Will Fight in the Shade | leaper finger say="Then we will fight in the shade." | @ 300 (2006)
actionmovies:Thulsa Doom | Snake Form | chomp color=#4a5a3a dark=#2a3a20 self say="What is steel compared to the hand that wields it?" | @ Conan the Barbarian (1982)
actionmovies:Valeria | Do You Want to Live Forever? | whirl color=#dfe7f2 say="Do you want to live forever?" | @ Conan the Barbarian (1982)
actionmovies:Subotai | Hyrkanian Bow | airstrike obj=arrow flat say="He is Conan, Cimmerian. He won't cry. So I shoot for him." | @ Conan the Barbarian (1982)
actionmovies:Aslan | Deep Magic | talons color=#ffd23f dark=#c98a2a head=#ffe9a8 cry=ROOOAR! drift=petals aura=#ffe9a8 sky=#2a2006 say="I was there when the Deep Magic was written." | @ The Lion, the Witch and the Wardrobe (2005)
actionmovies:Peter Pevensie | Rhindon | iai color=#ffd23f say="For Narnia!" | @ The Lion, the Witch and the Wardrobe (2005)
actionmovies:Lucy Pevensie | Little Dagger, Big Lion | patronus kind=cat color=#ffd98a word=ASLAN! say="He's not a tame lion, you know." | @ The Lion, the Witch and the Wardrobe (2005)
actionmovies:Viggo Tarasov | John Wick Is Coming | bangflag say="It wasn't what you did..." | @ John Wick (2014)
actionmovies:Iosef Tarasov | Nice Car | rampage ride=car color=#4a4e58 word="NICE CAR!" say="How much for the car?" | @ John Wick (2014)
actionmovies:Ms. Perkins | House Rules | blackout color=#ff8fc8 say="Rules were made for guests like you." | @ John Wick (2014)
actionmovies:Sheriff Will Teasle | Drive Out of Town | arrest say="We don't want guys like you in this town." | @ First Blood (1982)
actionmovies:Colonel Sam Trautman | A Good Supply of Body Bags | bangflag say="A good supply of body bags." | @ First Blood (1982)
actionmovies:Deputy Art Galt | Night Shift | clonk kind=cane color=#2a2a34 say="Nobody gives me any lip on my shift!" | @ First Blood (1982)
actionmovies:Dillon | You Son of a... | onepunch color=#c9a05a word=HANDSHAKE! say="The CIA got you pushing too many pencils?" | @ Predator (1987)
actionmovies:Billy Sole | On the Log | iai color=#dfe7f2 say="There's something out there. And it's you." | @ Predator (1987)
actionmovies:Dwayne Hicks | Close Encounters | shoot walk color=#ffb347 say="For close encounters." | @ Aliens (1986)
actionmovies:Bishop | Knife Trick | flurry color=#dfe7f2 say="Trust me." word="DO NOT BLINK!" | @ Aliens (1986)
actionmovies:Robin of Locksley | Two Arrows at Once | airstrike obj=arrow flat color=#4a7a3a say="I'll cut your heart out with two arrows!" | @ Robin Hood: Prince of Thieves (1991)
actionmovies:Sheriff of Nottingham | With a Spoon | clonk kind=pan say="With a spoon!" word="SPOON!" | @ Robin Hood: Prince of Thieves (1991)
actionmovies:Azeem | Black Powder | house kind=tnt say="God is great, and so is this powder." | @ Robin Hood: Prince of Thieves (1991)
actionmovies:Guy of Gisborne | Crossed Swords | rush color=#dfe7f2 say="Why a spoon? I brought a sword." | @ Robin Hood: Prince of Thieves (1991)
actionmovies:Commodus | Thumbs Down | plant color=#ffd23f say="Am I not merciful?" | @ Gladiator (2000)
actionmovies:Proximo | Win the Crowd | hook say="Win the crowd." | @ Gladiator (2000)
actionmovies:Lucilla | One Word to the Senate | arrest word=GUARDS! say="Rome is worth one good life. Not yours." | @ Gladiator (2000)
actionmovies:Robert the Bruce | Bannockburn | greatsword color=#dfe7f2 say="You have bled with Wallace. Now bleed for me!" | @ Braveheart (1995)
actionmovies:King Edward I | Archers | airstrike obj=arrow pose=point color=#8a1f2a say="Archers." | @ Braveheart (1995)
actionmovies:Murron MacClannough | A Thistle | kiss color=#c98bff drift=petals say="Your heart is free. Your feet are not." | @ Braveheart (1995)
actionmovies:Nathan Algren | No Mind | iai cuts=1 color=#dfe7f2 say="No mind." | @ The Last Samurai (2003)
actionmovies:Katsumoto | Perfect | iai color=#ff8fc8 say="They are all perfect." | @ The Last Samurai (2003)
actionmovies:Ujio | Three Moves to Win | disarm color=#dfe7f2 word=AGAIN! say="Too many mind." | @ The Last Samurai (2003)
actionmovies:Colonel Bagley | Gatling Guns | airstrike obj=bullet flat say="Bring up the new guns!" | @ The Last Samurai (2003)
actionmovies:Imperator Furiosa | Remember Me? | rampage ride=truck self color=#5a616e say="Remember me?" | @ Mad Max: Fury Road (2015)
actionmovies:Nux | Witness Me! | bomb fly color=#ff8a2a say="Witness me!" | @ Mad Max: Fury Road (2015)
actionmovies:Sarah Connor | You're Terminated | squash obj=hammer size=1.4 say="You're terminated." word="CRUNCH!" | @ The Terminator (1984)
actionmovies:John Connor (1991) | Easy Money | switchoff say="No problemo!" | @ Terminator 2 (1991)
actionmovies:Hans Gruber | The Roof | coolwalk word=NAKATOMI! say="I am an exceptional thief, and this is my exit." | @ Die Hard (1988)
actionmovies:Karl Vreski | Shoot the Glass | shatter shot say="No one kills you but me!" | @ Die Hard (1988)
actionmovies:Al Powell | Twinkie | shoot one color=#ffb347 say="They're for my wife. She's pregnant." | @ Die Hard (1988)
actionmovies:Gogo Yubari | Meteor Hammer | whirl color=#d8dee8 word=GOGO! say="(giggles)" | @ Kill Bill: Volume 1 (2003)
actionmovies:Vernita Green | Cereal Box | shoot one color=#ff8a4b say="Hungry?" | @ Kill Bill: Volume 1 (2003)
actionmovies:Yu Shu Lien | Every Weapon in the Room | hurl kind=barrel color=#d8dee8 say="A sword by itself rules nothing." | @ Crouching Tiger, Hidden Dragon (2000)
actionmovies:Li Mu Bai | Green Destiny | iai color=#8dffb0 drift=leaves say="No growth without resistance." | @ Crouching Tiger, Hidden Dragon (2000)
actionmovies:Jen Yu | Over the Bamboo | rush air color=#8dffb0 drift=leaves say="I am the Invincible Sword Goddess!" | @ Crouching Tiger, Hidden Dragon (2000)
actionmovies:Jade Fox | Poison Darts | airstrike obj=blade flat color=#4a7a4a say="My secrets died with the master. So will you." | @ Crouching Tiger, Hidden Dragon (2000)
actionmovies:Han | Hall of Mirrors | claws color=#d8dee8 say="You have offended my tournament." | @ Enter the Dragon (1973)
actionmovies:Roper | A Fair Bet | coinflip word="YOU LOSE" say="I had money on me." | @ Enter the Dragon (1973)
actionmovies:Williams | Too Busy Looking Good | flurry color=#ffb347 say="Too busy lookin' good!" | @ Enter the Dragon (1973)
actionmovies:Kim Mills | Grenade on the Roof | coolwalk color=#ffb347 say="Dad? How many grenades is too many?" | @ Taken 2 (2012)
actionmovies:Marko Hoxha | Good Luck | phase color=#8d95a3 say="Good luck." | @ Taken (2008)
actionmovies:Lenore Mills | My Ex-Husband Is on His Way | arrest word="HE FOUND YOU!" say="He has a very particular set of skills. I am one of them." | @ Taken (2008)
actionmovies:Marie Kreutz | Mini, Paris, Stairs | rampage ride=car self color=#d63a34 say="I take ten thousand. And I drive." | @ The Bourne Identity (2002)
actionmovies:Alexander Conklin | Get Me Everybody | airstrike obj=bullet pose=point say="You're U.S. government property. You're malfunctioning." | @ The Bourne Identity (2002)
actionmovies:The Professor | From the Tall Grass | shoot one color=#c9a05a say="Look at this. Look at what they make you give." | @ The Bourne Identity (2002)
actionmovies:Ethan Hunt | This Message Will Self-Destruct | fuse color=#ff8a2a word="SELF-DESTRUCT!" say="Five seconds." | @ Mission: Impossible
actionmovies:August Walker | Reloading the Arms | flurry fin=uppercut color=#8d95a3 word=RELOADED! say="The greater the suffering, the greater the peace." | @ Mission: Impossible - Fallout (2018)
actionmovies:Ilsa Faust | Scissor Takedown | piledriver word=OPERA! say="You know where to find me." | @ Mission: Impossible - Rogue Nation (2015)
actionmovies:Solomon Lane | The Glass Box | forcefield color=#8fd0ff say="Human nature is my weapon of choice." | @ Mission: Impossible - Rogue Nation (2015)
actionmovies:Rick O'Connell | Guns Out | shoot walk color=#ffb347 say="Looks to me like I've got all the bullets!" | @ The Mummy (1999)
actionmovies:Evelyn Carnahan | Book of the Dead | clonk kind=book color=#c9a05a say="I am a librarian!" word="SHHH!" | @ The Mummy (1999)
actionmovies:Ardeth Bay | Medjai Scimitars | whirl color=#dfe7f2 word=MEDJAI! say="Know this: this creature is the bringer of death." | @ The Mummy (1999)
actionmovies:Hector Barbossa | Best Start Believing | swarm kind=ghost color=#8dffc9 word="YE'RE IN ONE!" drift=coins say="You best start believing in ghost stories!" | @ Pirates of the Caribbean: The Curse of the Black Pearl (2003)
actionmovies:Will Turner | Three Hours a Day | disarm color=#d8dee8 say="I practise three hours a day!" | @ Pirates of the Caribbean: The Curse of the Black Pearl (2003)
actionmovies:Elizabeth Swann | Hoist the Colours | airstrike obj=fireball pose=point say="Hoist the colours!" | @ Pirates of the Caribbean: At World's End (2007)
actionmovies:Rama | Fifteenth Floor | flurry fin=knee color=#ff8a4b say="I have a door to get to." | @ The Raid (2011)
actionmovies:Mad Dog | Put the Gun Away | flail say="Pulling a trigger is like ordering takeout." | @ The Raid (2011)
actionmovies:Andi | Not So Easy | flurry color=#8d95a3 say="I had backup. Backup was late." | @ The Raid (2011)
actionmovies:Tama Riyadi | Pest Control | arrest word=EVICTED! say="Good morning, everyone. We have company." | @ The Raid (2011)
actionmovies:Neytiri | Arrow from the Ikran | talons color=#3f9ab8 dark=#246a80 head=#58c8d8 drift=feathers say="You have a strong heart. But stupid. Like a child." | @ Avatar (2009)
actionmovies:Snake Eyes | Silent Interlude | blackout color=#8d95a3 word=...,...,THUD,...,... say="(has taken a vow of silence)" | @ G.I. Joe: A Real American Hero #21
actionmovies:Storm Shadow | Ear That Sees | airstrike obj=blade flat color=#d8dee8 say="When you seek revenge, dig two graves. Yours is ready." | @ G.I. Joe

// Cartoons, second batch
toons:Bugs Bunny | Duck Season! Fire! | backfire sign="DUCK SEASON!" foesay="Rabbit season!" say="Duck season! Fire!" | @ (GMAN) Rabbit Fire (1951)
toons:Bugs Bunny|Big Chungus (Bugs Bunny) | Big Chungus | squash obj=ball color=#9aa0ab size=1.7 self word=CHUNGUS! drift=fluff say="Ehh, what's up, chunk?" | @ Wabbit Twouble (1941)
toons:Lola Bunny | Don't Ever Call Me Doll | crossover say="Nice playing with ya!" | @ Space Jam (1996)
toons:Porky Pig | Th-Th-That's All, Folks! | hook say="Th-th-that's all, folks!" | @ Looney Tunes
toons:Speedy Gonzales | ¡Ándale! ¡Ándale! | rush color=#ffd23f say="¡Ándale! ¡Arriba!" | @ Looney Tunes
toons:Sylvester | Sufferin' Succotash | chomp kind=plain color=#2a2a34 self say="Sufferin' succotash!" | @ Looney Tunes
toons:Tweety | Hyde and Go Tweet | evolve color=#ffe45c name="I tawt I taw..." word="PUTTY TAT!" say="I did! I did taw a puddy tat!" | @ Hyde and Go Tweet (1960)
toons:Foghorn Leghorn | That's a Joke, Son | clonk kind=bag color=#8a5a30 say="That's a joke, son!" word="PADDLED!" | @ Looney Tunes
toons:Pepé Le Pew | Perfume | kiss color=#8dff6a drift=hearts say="Ah, le sweet dreams, mon ami!" | @ Looney Tunes
toons:Elmer Fudd | Kill the Wabbit | tempest color=#58b8ff say="Kill the wabbit!" | @ What's Opera, Doc? (1957)
toons:Michigan J. Frog | Hello! Ma Baby | hook boo=RIBBIT.,BOO!,FRAUD! drift=notes say="Hello, my ragtime gal!" | @ One Froggy Evening (1955)
toons:Mickey Mouse | Steamboat Willie | rampage ride=wave self color=#8d95a3 word="TOOT TOOT!" drift=notes say="Oh boy! Ha-ha!" | @ Steamboat Willie (1928)
toons:Minnie Mouse | Yoo-Hoo! | kiss color=#ff5a8a drift=hearts say="Yoo-hoo! Toodle-oo!" | @ Disney
toons:Donald Duck | Tantrum | rush fists color=#58b8ff say="Aw, phooey!" | @ Disney
toons:Goofy | Olympic Champ | squash self obj=ball color=#ff8a4b say="Yaaa-hoo-hoo-hooey!" word="GAWRSH!" | @ The Art of Skiing (1941)
toons:Pluto | Fetch! | fetch color=#ffb347 say="Woof! (wags everything)" | @ Disney
toons:Phil | Two Words | clonk kind=cane say="I am retired!" | @ Hercules (1997)
toons:Mulan | The Avalanche | rampage ride=wave color=#e8f4ff word=AVALANCHE! drift=snow say="Let's get down to business!" | @ Mulan (1998)
toons:Simba | Practicing My Roar | horn mouth color=#ffb347 word=ROOAAR! drift=leaves say="I laugh in the face of danger!" | @ The Lion King (1994)
toons:Simba|Adult King Simba | Pride Rock | claws color=#ffb347 word=ROAR! drift=leaves say="It is time." | @ The Lion King (1994)
toons:Baloo | Bear Necessities | piledriver word="SCRATCH THAT!" drift=leaves say="Just the bare necessities, little britches!" | @ The Jungle Book (1967)
toons:Tarzan | On the Vine | webswing say="Aah-ah-aah!" | @ Tarzan (1999)
toons:Maui | You're Welcome | talons self color=#8a5a30 dark=#5a3818 head=#8a5a30 say="You're welcome!" cry="CHEE-HOO!" | @ Moana (2016)
toons:Stitch | Record Player | leaper say="Meega nala kweesta!" | @ Lilo & Stitch (2002)
toons:Stitch|Experiment 626 Unrestrained | Four Arms, Four Blasters | airstrike obj=laser flat color=#8dff6a say="Meega, nala kweesta!" | @ Lilo & Stitch (2002)
toons:Aladdin | One Jump Ahead | disarm say="One jump ahead!" | @ Aladdin (1992)
toons:Jasmine | Rajah | patronus kind=cat color=#ffb347 word=RAJAH! say="I am not a prize to be won!" | @ Aladdin (1992)
toons:Ariel | Part of Your World | rampage ride=wave self color=#58c8c0 word=SPLASH! drift=bubbles say="I've got gadgets and gizmos a-plenty!" | @ The Little Mermaid (1989)
toons:King Triton | The Trident | rampage ride=spark self color=#ffd23f word=TRIDENT! drift=bubbles sky=#04243a pace=.9 say="As long as you live under my ocean!" | @ The Little Mermaid (1989)
toons:Sebastian | Under the Sea | drag color=#d6452a eyes=#ffffff drift=bubbles say="Teenagers! Opponents! They're all the same!" | @ The Little Mermaid (1989)
toons:Belle | Provincial Book Club | clonk kind=book color=#58a8ff drift=pages say="There must be more than this provincial fight!" | @ Beauty and the Beast (1991)
toons:Beast | Get Out! | horn mouth color=#8a5a30 word="GET OUT!" drift=petals say="GET OOOUT!" | @ Beauty and the Beast (1991)
toons:Gaston | No One Fights Like Gaston | piledriver word=GASTON! end=flex say="I use antlers in all of my decorating!" | @ Beauty and the Beast (1991)
toons:Lumière | Be Our Guest | toasty hands color=#ffd23f say="Be our guest!" word="FLAMBÉ!" | @ Beauty and the Beast (1991)
toons:Quasimodo | The Bells | squash obj=bell size=1.3 word="BONG!" say="Sanctuary!" | @ The Hunchback of Notre Dame (1996)
toons:Esmeralda | Puff of Smoke | vanish color=#c98bff drift=cards say="I just burn and vanish, boys." | @ The Hunchback of Notre Dame (1996)
toons:Frollo | Hellfire | toasty color=#ff5a2a word=HELLFIRE! drift=embers say="And He shall smite the wicked!" | @ The Hunchback of Notre Dame (1996)
toons:Phoebus | Achilles, Heel | rampage ride=horse self color=#f4f4f4 say="Achilles, heel!" | @ The Hunchback of Notre Dame (1996)
toons:Mufasa | Everything the Light Touches | bomb color=#ffd98a size=1.4 say="Remember who you are." | @ The Lion King (1994)
toons:Timon | Hula | hook boo=LUAU!,YUP!,BUGS! drift=leaves say="Hakuna matata! Nothing personal!" | @ The Lion King (1994)
toons:Pumbaa | They Call Me MR. Pig! | rampage ride=boar color=#8a4a3a say="They call me MISTER pig!" | @ The Lion King (1994)
toons:Mushu | Last Rocket | fireworks card=CHINA word=DISHONOR! say="Dishonor on you! Dishonor on your cow!" | @ Mulan (1998)
toons:Shan Yu | How Many Men Does It Take? | iai color=#8d95a3 drift=snow say="How many does it take to deliver a message? One." | @ Mulan (1998)
toons:Anna | Right in the Nose | onepunch color=#ff8a4b word="HANS OFF!" drift=snow say="Wait, what? I actually hit you?" | @ Frozen (2013)
toons:Olaf | Warm Hugs | pieces word="WARM HUG!" drift=snow say="Hi, I'm Olaf, and I like warm hugs!" | @ Frozen (2013)
toons:Lilo | Voodoo Spoons | curse color=#ff5a4b drift=flies say="My friends need to be punished." | @ Lilo & Stitch (2002): "My friends need to be punished"
toons:Peter Pan | To Neverland | orbit say="Second star to the right!" | @ Peter Pan (1953)
toons:Captain Hook | Walk the Plank | chomp kind=dragon color=#4a9a5a word="TICK TOCK!" drift=coins say="Do you hear a clock?" | @ Peter Pan (1953): the crocodile comes for everybody
toons:Snow White | Friends of the Forest | swarm kind=squirrel color=#a86a3a word=WHISTLE! drift=petals say="Whistle while you work, everyone!" | @ Snow White and the Seven Dwarfs (1937)
toons:Cinderella | Midnight | vanish color=#8fd0ff say="It's midnight!" | @ Cinderella (1950)
toons:Woody | Reach for the Sky | lash color=#c9a05a say="Reach for the sky!" | @ Toy Story (1995)
toons:Mr. Incredible | Car Toss | rampage ride=car color=#3f8a5a word="CAR TOSS!" say="I'm not strong enough to lose again." | @ The Incredibles (2004)
toons:Elastigirl | Stretched | onepunch color=#ff5a4b size=1.4 word=STREEETCH! say="Leave the saving of the world to the men? I don't think so!" | @ The Incredibles (2004)
toons:Dash | Hundred Little Punches | flurry color=#ff5a4b pace=1.35 say="Nobody even saw that, did they?" | @ The Incredibles (2004)
toons:Violet | Force Bubble | forcefield color=#c98bff say="Normal? What do I know about normal?" | @ The Incredibles (2004)
toons:Edna Mode | No Capes! | inhale gear color=#5a616e word="NO CAPES!" say="I never look back, darling." | @ The Incredibles (2004)
toons:Sulley | Top Scarer | horn mouth color=#58c8e8 word=RAAAARGH! say="And that is how you get the top score." | @ Monsters, Inc. (2001)
toons:Mike Wazowski | Put That Thing Back | portal color=#8dff6a say="Put that thing back!" | @ Monsters, Inc. (2001)
toons:Remy | Anyone Can Cook | clonk kind=pan color=#c98a4a word="BON APPÉTIT!" say="Anyone can cook. You are well done." | @ Ratatouille (2007)
toons:WALL-E | Compacted | squash obj=hammer color=#c9a05a word="CUBE!" say="Waaall-E!" | @ WALL-E (2008)
toons:Donkey | Never Stops Talking | horn mouth color=#8d95a3 word="AND ANOTHER THING!" say="And in the morning, I'm making waffles!" | @ Shrek (2001)
toons:Puss in Boots | Those Eyes | stare color=#8dff6a say="Fear me, if you dare!" | @ Shrek 2 (2004)
toons:Master Shifu | Finger Hold | fivepoint drift=petals say="There is now a level zero." | @ Kung Fu Panda (2008)
toons:Tigress | Tiger Style | claws color=#ff9a3c word="TIGER STYLE!" drift=leaves say="I do not go around. I go through." | @ Kung Fu Panda (2008)
toons:Patrick Star | No, This Is Patrick | squash self obj=fist color=#ff8fa8 word="IS THIS THE KRUSTY KRAB?" drift=bubbles say="No, this is Patrick!" | @ SpongeBob SquarePants
toons:Sandy Cheeks | Texas Karate | flurry fin=uppercut color=#c9945a say="Don't you dare take the name of Texas in vain!" word=TEXAS! drift=bubbles | @ SpongeBob SquarePants
toons:Squidward | Clarinet Solo | horn color=#8fd0c8 trim=#2a2a34 word=SQUEEEAK! drift=notes say="Another sophisticated performance." | @ SpongeBob SquarePants
toons:Mr. Krabs | That'll Be Extra | pieces word="ME MONEY!" drift=coins say="That'll be a dollar fifty for the beating!" | @ SpongeBob SquarePants
toons:Plankton | Went to College | shrinkray color=#8dff6a say="I went to college!" | @ SpongeBob SquarePants
toons:Bart Simpson | Slingshot | shoot one color=#ffb347 say="Eat my shorts!" | @ The Simpsons
toons:Lisa Simpson | Saxophone Solo | horn color=#ffd23f trim=#ffd23f word=SAXOMOPHONE! drift=notes say="If anyone wants me, I'll be in my room." | @ The Simpsons
toons:Marge Simpson | Mmmmmm | stare color=#58a8ff say="Mmmmmm." | @ The Simpsons
toons:Fred Flintstone | Yabba Dabba Doo | squash obj=ball color=#8a8078 say="Yabba dabba doo!" word="STRIKE!" | @ The Flintstones
toons:Barney Rubble | Bowling with Boulders | hurl say="Hee hee, hey Fred!" word="SPARE!" | @ The Flintstones
toons:Shaggy | Zero Point Five Percent | launch color=#8dff6a say="Like, zoinks!" | @ the Ultra Instinct Shaggy joke; Scooby-Doo
toons:Velma | Jinkies! | clonk kind=book color=#ff8a2a say="Jinkies!" word="CASE CLOSED!" | @ Scooby-Doo
toons:Fred Jones | It Was Old Man Jenkins! | chained card="A TRAP" word="UNMASKED!" say="Let's split up, gang!" | @ Scooby-Doo
toons:Yogi Bear | Pic-a-Nic Basket | clonk kind=bag color=#c9945a say="Hey hey hey!" word="BASKET!" | @ The Yogi Bear Show
toons:Bluto | Two Fists | rush fists color=#5a616e say="Two fists beat one can of spinach!" | @ Popeye
toons:Leonardo | Twin Katana | whirl color=#58a8ff word=LEO! say="Turtles fight with honor." | @ Teenage Mutant Ninja Turtles
toons:Raphael | Turtle Temper | claws color=#ff5a4b word=RAPH! pace=1.15 say="I'm just getting warmed up!" | @ Teenage Mutant Ninja Turtles
toons:Michelangelo | Cowabunga | whirl color=#ffb347 say="Cowabunga!" word="NUNCHUCKS!" | @ Teenage Mutant Ninja Turtles
toons:Donatello | Does Machines | plant color=#a65cff word="BO STAFF!" say="I calculated that angle, by the way." | @ Teenage Mutant Ninja Turtles
toons:Master Splinter | I Have Made a Funny | clonk kind=cane say="I made a funny!" | @ Teenage Mutant Ninja Turtles (1990)
toons:Uncle Iroh | Dragon of the West | beam from=mouth color=#ff8a2a size=1.4 drift=embers say="And now, a calming cup of jasmine tea." | @ Avatar: The Last Airbender
toons:Sokka | Boomerang | disarm color=#8fd0ff say="Boomerang!" word="IT CAME BACK!" | @ Avatar: The Last Airbender
toons:Blossom | Ice Breath | shatter kick drift=petals aura=#ff8fb8 say="Commander and the leader, that's me!" | @ The Powerpuff Girls
toons:Bubbles | Sonic Scream | horn mouth color=#8fe0ff drift=bubbles pace=1.15 word=EEEEEEE! say="I'm hardcore!" | @ The Powerpuff Girls
toons:Buttercup | Toughest Fighter | rush fists air color=#8dff6a drift=stones say="Blah blah blah, let's get 'em!" | @ The Powerpuff Girls
toons:Professor Utonium | Chemical X | evolve color=#ff8fc8 name="Sugar, spice, and..." word="CHEMICAL X!" say="Oops. That was the Chemical X." | @ The Powerpuff Girls
toons:Mojo Jojo | Giant Robot | megazord color=#6a4aa8 trim=#8dff6a say="For I am Mojo Jojo!" word="CURSES!" | @ The Powerpuff Girls
toons:Johnny Bravo | Hoo! Hah! Hoo! | hook say="Hoo! Hah! Hoo!" boo="MAMA!,HOO!,HAH!" | @ Johnny Bravo
toons:Dexter | What Does This Button Do? | bomb color=#8dff6a say="Do not touch that!" | @ Dexter's Laboratory
toons:Courage the Cowardly Dog | The Things I Do for Love | fuse color=#ff8fc8 say="The things I do for love!" word="AAAAAH!" | @ Courage the Cowardly Dog
toons:Snoopy | The Flying Ace | airstrike obj=bullet ships say="(curse you, Red Baron!)" | @ Peanuts
toons:Charlie Brown | Good Grief | hurl say="Good grief." word="I GOT A ROCK!" | @ It's the Great Pumpkin, Charlie Brown (1966)
toons:Lucy van Pelt | Pulls the Football | onepunch color=#58a8ff word="AAUGH!" say="I'll hold it for you." | @ Peanuts
toons:Peppermint Patty | Line Drive | swat say="Right in the ol' strike zone, Chuck!" | @ Peanuts
toons:Bandit | Dad Games | copycat color=#58a8ff say="For real life?" | @ Bluey
toons:Bluey | Keepy Uppy | forcefield color=#ffb8d8 word="KEEPY UPPY!" say="Keep it up! Don't let it touch the ground!" | @ Bluey
toons:Hank Hill | Boot | squash obj=boot color=#8a5a30 self say="I tell you what." word="KICKED!" | @ King of the Hill
toons:Bob Belcher | Burger of the Day | pie color=#c9843a say="Oh my god." word="NEW BACON-INGS!" | @ Bob's Burgers
toons:Rick Sanchez | Portal Gun | portal color=#8dff3a say="Wubba lubba dub dub!" | @ Rick and Morty
toons:Morty | Aw Geez | bangflag say="Aw, geez!" | @ Rick and Morty
toons:Twilight Sparkle | Friendship Is Magic | beam pose=point color=#c98bff size=1.4 coil drift=stars aura=#c98bff say="The magic of friendship, in beam form!" | @ My Little Pony: Friendship Is Magic
toons:Rainbow Dash | Sonic Rainboom | rampage ride=spark self color=#58b8ff word=RAINBOOM! drift=gems say="It needs to be about twenty percent cooler!" | @ My Little Pony: Friendship Is Magic
toons:Pinkie Pie | Party Cannon | fireworks card=PARTY! word=PARTY! drift=candy say="You just lost! That calls for a PARTY!" | @ My Little Pony: Friendship Is Magic
toons:Flame Princess | Burning Hot | bomb color=#ff8a2a size=1.4 drift=embers sky=#2e0e00 say="You do not want to mess with my temperature." | @ Adventure Time
toons:Ice King | Ice Lightning | shatter drift=snow say="Where are my manners? Gunter, freeze them!" | @ Adventure Time
toons:Light Fury | Plasma Blast | airstrike obj=fireball fly color=#c98bff drift=stars aura=#ffffff say="(a shimmer, a whistle, gone)" | @ How to Train Your Dragon: The Hidden World (2019)
toons:Dragon (Shrek) | Donkey's Better Half | chomp kind=dragon color=#c0392b self drift=hearts sky=#2a0a06 say="(bats her eyelashes, then doesn't)" | @ Shrek (2001)
toons:Shere Khan | Count to Ten | claws color=#ff8a2a word="TEN!" say="I'll count to ten." | @ The Jungle Book (1967)
toons:Princess Bubblegum | For Science | candy color=#ff8fc8 drift=atoms say="I have a hypothesis about your face." | @ Adventure Time
toons:Manny (Ice Age) | Not Fat, Fluffy | rampage ride=boar color=#7a4a30 say="It's all this fur!" word="TRUMPET!" | @ Ice Age (2002)
toons:Pink Diamond | Shattered | stomp color=#d85a98 word=TANTRUM! drift=gems aura=#ff8fc8 say="Why won't you just let me do what I want!" leg=#ff8fc8 | @ Steven Universe
toons:Lapis Lazuli | Took the Ocean | engulf color=#3f7ae0 word=OCEAN! drift=bubbles sky=#041a3a aura=#3f7ae0 say="You want the ocean? Take all of it!" | @ Steven Universe
toons:Amethyst | Whip Crack | lash color=#a65cff drift=gems say="Amethyst! Ha! That rules!" | @ Steven Universe
toons:Captain Planet | The Power Is Yours | hurl color=#58c8ff say="The power is yours!" word="RECYCLED!" | @ Captain Planet and the Planeteers

// The Muppets, second batch
muppets:Kermit the Frog | It's Time to Get Things Ended | hook say="Yaaaay!" | @ The Muppet Show
muppets:Rowlf the Dog | Piano Solo | squash obj=piano word=PLINK! drift=notes say="Goodnight, folks. I play requests." | @ The Muppet Show
muppets:Beaker | Meep! | fuse color=#ff8a4b say="Meep meep meep!" word="MEEP!" | @ The Muppet Show
muppets:Dr. Bunsen Honeydew | Muppet Labs | curse color=#8dff6a say="The future is being made today!" | @ The Muppet Show
muppets:Statler | From the Balcony | pie tomato say="Do-ho-ho-ho!" | @ The Muppet Show
muppets:Waldorf | From the Balcony | pie tomato word="BOO!" say="That was terrible!" | @ The Muppet Show
muppets:Sam Eagle | A Salute to All Nations | talons self color=#3f6ab8 dark=#24427a head=#58a8e8 say="But mostly America." | @ Muppet*Vision 3D (1991)
muppets:Pepe the King Prawn | Okay | flurry color=#ff8a4b say="I am a KING prawn, okay!" | @ Muppets Tonight
muppets:Scooter | Fifteen Seconds to Curtain | hook say="Curtain!" boo="15 SECONDS!,10!,5!" | @ The Muppet Show
muppets:Rizzo the Rat | Rat Pack | swarm kind=squirrel color=#8d8f98 word=RATS! say="Hey, fellas! Free cheese!" | @ The Muppets
muppets:Robin the Frog | Halfway Down the Stairs | squash self obj=fist color=#8dd05a size=.7 word=RIBBIT! say="I'm little, but I'm heavy!" | @ The Muppet Show
muppets:Camilla the Chicken | Hen Party | swarm kind=crow color=#f4f4f4 word=BAWK! drift=feathers say="Bawk, bawk, BAWK!" | @ The Muppet Show
muppets:Dr. Teeth | Electric Mayhem | zap color=#ffd23f drift=notes say="Golden teeth and golden tones, welcome to my presence!" | @ The Muppet Movie (1979)
muppets:Floyd Pepper | Bass Solo | clonk kind=cane color=#ff8fc8 word=TWANG! drift=notes say="Fer sure, man. Lights out." | @ The Muppet Show
muppets:Janice | Fer Sure | lullaby color=#ffe45c say="Like, fer sure." | @ The Muppet Show
muppets:Zoot | One Note | horn color=#58a8ff trim=#ffd23f word=HOOONK! drift=notes pace=.85 say="(one note, perfectly late)" | @ The Muppet Show
muppets:Lips | High C | horn color=#ff8a2a trim=#ffd23f word=WAAAAH! drift=notes say="Mmm-hm! Yeah! Wah-wah!" | @ The Muppet Show
muppets:Lew Zealand | Boomerang Fish | clonk kind=fish color=#8fb8c8 say="I throw the fish away!" | @ The Muppet Show
muppets:Sweetums | You Forgot Me! | rampage ride=truck self color=#8a5a30 say="Hey! Wait for me!" | @ The Muppet Movie (1979)
muppets:Uncle Deadly | Phantom of the Muppet Show | blackout color=#58a8ff say="Welcome to MY theatre." | @ The Muppet Show
muppets:Link Hogthrob | Pigs in Space | orbit say="Pigs... in... spaaace!" | @ The Muppet Show
muppets:Dr. Julius Strangepork | Dissolvatron | atoms color=#8dff6a drift=gears say="Und now, ze Dissolvatron!" | @ The Muppet Show: Pigs in Space
muppets:Marvin Suggs | Muppaphone | plant color=#ff8a4b word="OW! OW! OOF!" drift=notes say="And a-one, and a-two, and OW!" | @ The Muppet Show
muppets:Mahna Mahna | Mahna Mahna | copycat color=#8dff6a say="Mahna mahna!" word="DOO DOO DOO DOO!" | @ The Muppet Show
muppets:Bobo the Bear | Hibernation | piledriver word="BEAR HUG!" say="I just came in to ask for honey." | @ Muppets Tonight
muppets:Clifford | Host with the Most | hook say="Good night, everybody!" | @ Muppets Tonight
muppets:Walter | The Whistle | horn mouth color=#ffd23f word=TWEEEEEE! drift=notes say="(the whistle of a lifetime)" | @ The Muppets (2011)
muppets:Constantine | World's Number One Criminal | fuse color=#8dff6a say="It's time to light the lights!" word="NUMBER ONE!" | @ Muppets Most Wanted (2014)
muppets:Johnny Fiama | Encore | hook say="Thank you, thank you!" boo="BRAVO!,ENCORE!,NOT YOU!" | @ Muppets Tonight
muppets:Sal Minella | You Want I Should? | flail say="You want I should bop him?" | @ Muppets Tonight
muppets:Spa'am | Boar Boar Boar | rampage ride=boar say="Boar boar boar!" | @ Muppet Treasure Island (1996)
muppets:Bean Bunny | Just Adorable | stare color=#ffb8d8 drift=hearts say="But I'm just so CUTE!" | @ The Tale of the Bunny Picnic (1986)
muppets:Beauregard | The Mop | clonk kind=cane color=#c9a05a word=MOPPED! drift=bubbles say="I like to leave things clean." | @ The Muppet Show
muppets:Thog | Gentle Giant | squash obj=fist self color=#58a8e0 size=1.5 word=THOG! say="Thog sorry! Thog like you!" | @ The Great Santa Claus Switch (1970)
muppets:Doglion | Bark and Bite | chomp kind=plain color=#8a5a30 self say="Rrrowf! (which end is which?)" | @ The Muppet Show
muppets:Seymour | Going Down | pit say="Going down!" | @ Muppets Tonight: he runs the elevator
muppets:The Newsman | Here Is a Muppet News Flash | squash obj=tnt say="This just in..." word="NEWS FLASH!" | @ The Muppet Show: the news always falls on somebody
muppets:Pops | Stage Door | hook say="Who are you?" boo="WHO?,OUT!,WHO?" | @ The Muppet Show
muppets:Hilda | A Stitch in Time | webbed card="HAND WASH ONLY" say="This will have to be taken in a little." | @ The Muppet Show
muppets:Annie Sue | Stage Kiss | kiss color=#ffb8d8 drift=hearts say="I've always looked up to you, sir!" | @ The Muppet Show
muppets:Big Bird | Friendly Hug | talons self color=#ffe45c dark=#d8b82a head=#ffe45c cry=ABC-DEF-GHI! word=WHOOPS! drift=feathers say="Gee, I only wanted to say hello!" | @ Sesame Street
muppets:Mr. Snuffleupagus | Oh Dear | rampage ride=boar color=#8a5a3a say="Oh, dear..." word="STOMP!" | @ Sesame Street
muppets:Elmo | Tickle | kiss color=#ff5a4b say="Elmo loves you!" | @ Sesame Street
muppets:Oscar the Grouch | Into the Can | inhale color=#6a9a4a word=SCRAM! drift=flies say="Scram! And have a rotten day!" | @ Sesame Street
muppets:Grover | Near! Far! | rush through color=#58a8ff say="Near! Far!" | @ Sesame Street
muppets:Bert | Pigeon Club | swarm kind=crow color=#a8b0c0 word=PIGEONS! say="Meet my pigeons." | @ Sesame Street
muppets:Ernie | Rubber Duckie | squash obj=duck say="Rubber Duckie!" word="SQUEAK!" | @ Sesame Street
muppets:Abby Cadabby | Pumpkin | critter kind=pumpkin color=#ff8fc8 say="That's so magic!" | @ Sesame Street
muppets:Zoe | Rocco Says So | hurl color=#ff9a3c word=ROCCO! say="Rocco says it's YOUR turn!" | @ Sesame Street: Rocco is a rock
muppets:Rosita | Un Abrazo | piledriver word=¡ABRAZO! drift=hearts say="¡Un abrazo muy fuerte!" | @ Sesame Street
muppets:Telly Monster | Triangle Trouble | airstrike obj=blade color=#c98bff say="Oh no, oh no, oh no! Was that me?" | @ Sesame Street
muppets:Herry Monster | Doesn't Know His Own Strength | pieces word=OOPS! say="Aw, gee. Don't know my own strength." | @ Sesame Street
muppets:Prairie Dawn | Pageant | hook say="Places, everybody!" boo="LINE!,CUE!,EXIT!" | @ Sesame Street
muppets:Baby Bear | Too Hot | engulf color=#e8d8a8 say="Pohwidge!" word="PORRIDGE!" | @ Sesame Street
muppets:Curly Bear | Little Sister | flail say="Mine! Mine! Mine!" | @ Sesame Street
muppets:Two-Headed Monster | Which Way? | pieces word=RIP! say="Pull! No, you pull!" | @ Sesame Street
muppets:Guy Smiley | Beat the Time | quiz color=#ff5a4b ask="GUY SMILEY ASKS" sub="Can you get up before the bell?" drift=coins say="America's favourite game show host wins again!" | @ Sesame Street
muppets:Mr. Johnson | Waiter! | pie color=#e8c84a say="Waiter!" word="SOUP!" | @ Sesame Street
muppets:Slimey the Worm | Worm on the Moon | squash obj=moon size=1.3 word=WASA! say="(the tiniest cheer)" | @ Sesame Street: Slimey to the Moon
muppets:Honkers | Honk | horn mouth color=#ff8a4b word="HONK HONK!" say="Honk! Honk-a-honk!" | @ Sesame Street
muppets:Murray Monster | Word on the Street | horn mouth color=#ff9a3c word=WORD! say="What's the word on the street? It's KNOCKOUT!" | @ Sesame Street
muppets:Frazzle | Snarl | chomp kind=plain color=#ff8a2a self word=RRRRGH! say="Frrrazzle!" | @ Sesame Street
muppets:Gladys the Cow | A Star Is Milked | rampage ride=boar color=#c98a5a word=MOO! say="I was born for the theatre! Moo!" | @ Sesame Street
muppets:Sherlock Hemlock | Egad! | quiz color=#8dbf5a ask=EGAD! sub="Who took the last sandwich?" say="Egad! The world's greatest detective has it!" | @ Sesame Street
muppets:Roosevelt Franklin | Class Is in Session | clonk kind=book color=#c98bff word=LEARNED! say="Roosevelt Franklin, class, say my name!" | @ Sesame Street
muppets:Barkley | Fetch! | fetch color=#ffb347 say="Ruff! Ruff! (on Sesame Street)" | @ Sesame Street
muppets:Hoots the Owl | Put Down the Duckie | horn color=#c98bff trim=#ffd23f word="PUT DOWN THE DUCKIE!" drift=notes say="You gotta put down the duckie, $foe!" | @ Sesame Street
muppets:Little Bird | Tiny Tornado | bugsize color=#ffe45c word=TWEET! drift=feathers say="Small is big enough! Tweet!" | @ Sesame Street
muppets:Bernice | Pigeon Post | talons self color=#a8b0c0 dark=#6a7288 head=#c8d0dc cry=COO! drift=feathers say="Coo. Coo. (unimpressed)" | @ Sesame Street
muppets:Forgetful Jones | Now Where Was I? | bangflag say="I forgot!" | @ Sesame Street
muppets:Ji-Young | Rock Chord | horn mouth color=#ff8fc8 word="POWER CHORD!" drift=notes say="This next one is LOUD!" | @ Sesame Street
muppets:Lefty the Salesman | Would You Like to Buy an O? | vanish color=#c9a05a say="Psst! Buy an O?" | @ Sesame Street
muppets:The Amazing Mumford | À la Peanut Butter Sandwiches! | critter kind=toad color=#ff8a4b say="À la peanut butter sandwiches!" | @ Sesame Street
muppets:Grundgetta | Trash Day | pie color=#8a9a4a word=GARBAGE! drift=flies say="It smells terrible. You'll love it." | @ Sesame Street
muppets:Bruno the Trashman | Collected | rampage ride=truck color=#5a8a4a word="TRASH DAY!" drift=flies say="(empties the can, says nothing)" | @ Sesame Street
muppets:Gobo Fraggle | Postcard from Uncle Matt | paper color=#ffb347 drift=pages say="Dear nephew Gobo, duck!" | @ Fraggle Rock
muppets:Wembley Fraggle | Indecision | coinflip word="UM... HEADS?" say="Um. Yes. No. Maybe. Whoops!" | @ Fraggle Rock
muppets:Boober Fraggle | Laundry Day | engulf color=#d8f0ff word=SUDS! drift=bubbles say="There is nothing like clean socks. And doom." | @ Fraggle Rock
muppets:Mokey Fraggle | A Poem | lullaby color=#c98bff drift=petals say="I call this one Ode to Your Nap." | @ Fraggle Rock
muppets:Red Fraggle | Cannonball! | bomb fly color=#ff5a4b say="Cannonball!" | @ Fraggle Rock
muppets:Uncle Traveling Matt | Silly Creatures | bangflag say="Silly creatures!" | @ Fraggle Rock
muppets:Sprocket | Dig In | fetch color=#c9945a say="Woof! (points at the Fraggle hole)" | @ Fraggle Rock
muppets:Doc | It Almost Works | hurl kind=crate color=#8fd0ff word="IT WORKS!" drift=gears say="See, Sprocket? It almost works!" | @ Fraggle Rock
muppets:Junior Gorg | Gotcha, Fraggle! | flail say="Gotcha!" | @ Fraggle Rock
muppets:Pa Gorg | King of the Universe | squash obj=boot color=#6a4a2a size=1.6 self say="I am the King of the Universe!" | @ Fraggle Rock
muppets:Ma Gorg | Radish Soup | squash obj=turnip size=1.3 word=RADISH! say="Supper time, and you're the garnish!" | @ Fraggle Rock
muppets:Cotterpin Doozer | Under Construction | house color=#8dff6a drift=gears say="Done! Now build the next one!" | @ Fraggle Rock
muppets:Marjory the Trash Heap | The Trash Heap Has Spoken | engulf color=#7a8a4a word=SPOKEN! drift=flies say="The Trash Heap has spoken! Nyeeah!" | @ Fraggle Rock
muppets:Philo and Gunge | Nyaaah! | copycat color=#c9a05a say="Nyaaah!" | @ Fraggle Rock
muppets:Cantus | There Is No Right Way | horn color=#8dffb0 trim=#c9a05a word=HMMMMM! drift=notes say="There are no rules, and those are the rules." | @ Fraggle Rock
muppets:Emmet Otter | Jug Band | clonk kind=bag color=#a8683a word=JUG! drift=notes say="This one's for Ma!" | @ Emmet Otter's Jug-Band Christmas (1977)
muppets:Ma Otter | Our World | lullaby color=#8fd0ff drift=stars say="Our world is a cradle, dear. Nighty night." | @ Emmet Otter's Jug-Band Christmas (1977)

// Basketball: what each of them was known for
nba:Kareem Abdul-Jabbar | Skyhook | buzzer hook word=SKYHOOK! say="You can't block the sky." | @ NBA
nba:Magic Johnson | Showtime | dunk oop word=SHOWTIME! color=#ffd23f drift=stars say="It's winnin' time!" | @ NBA
nba:Bill Russell | Eleven Rings | swat word="ELEVEN RINGS!" color=#5dbf5a drift=rings say="I ran out of fingers for the rings." | @ NBA
nba:Wilt Chamberlain | One Hundred Points | airstrike obj=basketball say="Ninety-eight... one hundred." | @ NBA: March 2, 1962
nba:Larry Bird | Who's Coming in Second? | buzzer word="GAME!" color=#5dbf5a say="Who's coming in second?" | @ NBA: the 1988 Three-Point Contest
nba:Tim Duncan | Off the Glass | buzzer bank word=FUNDAMENTALS! color=#c8d2dc say="Good morning, good afternoon, good night." | @ NBA
nba:Kobe Bryant | Mamba Mentality | buzzer word=KOBE! color=#c98bff say="Mamba out." | @ NBA
nba:Stephen Curry | Splash, Ten in a Row | airstrike obj=basketball drift=drops say="Night, night." | @ (GMAN) about ten balls in a row; NBA
nba:Kevin Durant | Pull-Up from Anywhere | buzzer word="TOO TALL!" color=#58b8ff say="You know who I am. I'm Kevin Durant." | @ NBA
nba:Hakeem Olajuwon | Dream Shake | crossover word="DREAM SHAKE!" color=#ff5a4b drift=moons say="Shake, and shake again. Sweet dreams." | @ NBA
nba:Giannis Antetokounmpo | Two Dribbles from Half Court | dunk word="GREEK FREAK!" color=#5dbf5a say="There is no failure in sports. Only dunks." | @ NBA
nba:Nikola Jokić | Sombor Shuffle | buzzer hook word="SOMBOR SHUFFLE!" color=#ffd23f say="The job is done. We can go home now." | @ NBA
nba:Oscar Robertson | Triple-Double | flurry word=TRIPLE-DOUBLE! color=#5dbf5a say="Ten, ten, ten, and you." | @ NBA
nba:Jerry West | Mr. Clutch | buzzer word=CLUTCH! color=#ffd23f say="They made me the logo for a reason." | @ NBA: sixty feet in the 1970 Finals
nba:Moses Malone | Fo', Fo', Fo' | plant word="FO' FO' FO'!" color=#ff5a4b say="Fo', fo', fo'." | @ NBA
nba:Dirk Nowitzki | One-Legged Fadeaway | buzzer word=FADEAWAY! color=#58a8ff say="One leg is plenty." | @ NBA
nba:Kevin Garnett | Anything Is Possible | horn mouth word="ANYTHING IS POSSIBLE!" color=#5dbf5a say="ANYTHING IS POSSIBLE!" | @ NBA: the 2008 Finals
nba:Charles Barkley | Round Mound of Rebound | onepunch word=TURRIBLE! color=#ff8a2a say="That defence was turrible. Just turrible." | @ NBA
nba:Karl Malone | The Mailman Delivers | rampage ride=truck color=#c98bff word=DELIVERED! say="Special delivery! Sign here." | @ NBA
nba:Julius Erving | From the Free Throw Line | dunk word="DR. J!" color=#ff5a4b say="The doctor will see you now." | @ NBA
nba:Elgin Baylor | Hang Time | dunk rev word="HANG TIME!" color=#58a8ff pace=.85 say="I'll come down when I feel like it." | @ NBA
nba:Allen Iverson | The Step-Over | crossover say="We talking about practice?" color=#58a8ff | @ NBA: the 2001 Finals
nba:Dwyane Wade | Flash | dunk word="FLASH!" color=#ff5a4b say="This is my house!" | @ NBA
nba:Steve Nash | Seven Seconds or Less | dunk oop word="7 SECONDS!" color=#ff8a2a pace=1.3 say="Six seconds left. Plenty." | @ NBA
nba:Chris Paul | Point God | dunk oop word="LOB CITY!" color=#ff5a4b say="I already knew that play." | @ NBA
nba:Isiah Thomas | On One Ankle | crossover word=ZEKE! color=#58a8ff say="One good ankle is all I need." | @ NBA: the 1988 Finals
nba:John Stockton | To the Finals | buzzer word=STOCKTON! color=#c98bff say="Short shorts. Long shot." | @ NBA: Game 6, 1997
nba:Scottie Pippen | Over Ewing | dunk word="OVER YOU!" color=#ff5a4b say="Sit down. And say hi to the front row." | @ NBA: the 1994 playoffs
nba:David Robinson | The Admiral | swat word="ANCHORS AWEIGH!" color=#c8d2dc say="Permission to land? Denied." | @ NBA
nba:Patrick Ewing | Protect the Rim | swat word="NOT TODAY!" color=#ff8a2a say="Not at the Garden." | @ NBA
nba:Kawhi Leonard | Four Bounces | buzzer bank word="...BOARD MAN!" color=#ff5a4b say="What it do, baby!" | @ NBA: Game 7, 2019
nba:James Harden | Step-Back | crossover word="STEP BACK!" color=#ff5a4b say="One step back. Two steps back. Bye." | @ NBA
nba:Russell Westbrook | Why Not? | dunk word="WHY NOT?" color=#58b8ff pace=1.25 say="Why not?" | @ NBA
nba:Kevin McHale | The Torture Chamber | crossover word="UP AND UNDER!" color=#5dbf5a say="Welcome to the torture chamber." | @ NBA
nba:George Mikan | The First Big Man | buzzer hook word="MR. BASKETBALL!" color=#58a8ff say="They widened the lane because of me." | @ NBA
nba:Bob Pettit | Fifty Points for the Title | buzzer word=FIFTY! color=#ff5a4b say="Fifty points. Nineteen in the fourth." | @ NBA: Game 6, the 1958 Finals
nba:John Havlicek | Havlicek Stole the Ball! | swat word="STOLEN!" color=#5dbf5a say="It's all over!" | @ NBA: the 1965 playoffs
nba:Rick Barry | Granny Style | squash obj=ball word=UNDERHAND! say="Underhanded? Yes. And it goes in." | @ NBA: he shot free throws underhand
nba:Dominique Wilkins | The Human Highlight Film | dunk rev word=HIGHLIGHT! color=#ff5a4b say="Roll the highlight film!" | @ NBA
nba:Clyde Drexler | Glide | dunk word=GLIDE! color=#ff5a4b pace=.85 say="I don't jump. I glide." | @ NBA
nba:Gary Payton | The Glove | swat word="THE GLOVE!" color=#5dbf5a say="They call me The Glove. Feel free to cry." | @ NBA
nba:Jason Kidd | Coast to Coast | dunk oop word=ASSIST! color=#58a8ff say="Coast to coast, no stops." | @ NBA
nba:Ray Allen | The Corner Three | buzzer word="GAME SIX!" color=#ff5a4b say="Corner three. Game six. Put the ropes away." | @ NBA: the 2013 Finals
nba:Reggie Miller | Eight Points, Nine Seconds | airstrike obj=basketball flat pace=1.3 say="Eight points, nine seconds. Time me." | @ NBA: May 7, 1995
nba:Paul Pierce | I Called Game | buzzer word="TRUTH!" color=#5dbf5a say="I called game." | @ NBA
nba:Dwight Howard | Superman Dunk | dunk word=SUPERMAN! color=#58a8ff say="Somebody hold my cape!" | @ NBA: the 2008 Dunk Contest
nba:Yao Ming | The Great Wall | swat word="GREAT WALL!" color=#ff5a4b say="You cannot climb this wall." | @ NBA
nba:Dennis Rodman | The Worm | leaper say="Every loose ball is mine. Even you." | @ NBA
nba:Ben Wallace | Fear the Fro | swat word="FEAR THE FRO!" color=#58a8ff say="Fear the 'fro!" | @ NBA
nba:Dikembe Mutombo | Finger Wag | swat finger word="NOT IN MY HOUSE!" say="No, no, no! Not in my house!" | @ NBA
nba:Manute Bol | Seven Foot Seven | swat word="7 FOOT 7!" color=#ffd23f say="I did not even have to jump." | @ NBA
nba:Spud Webb | Five Foot Seven, Slam Champion | dunk rev word=SPUD! color=#ff5a4b say="Who's short now?" | @ NBA: the 1986 Dunk Contest
nba:Muggsy Bogues | Down Low | bugsize color=#58c8c0 word=MUGGSY! say="You forgot to look down." | @ NBA
nba:Tony Parker | Teardrop | buzzer hook word=TEARDROP! color=#c8d2dc say="Un, deux, teardrop." | @ NBA
nba:Manu Ginóbili | Euro Step | crossover word="EURO STEP!" color=#c8d2dc say="I went left. You went to the floor." | @ NBA
nba:Vince Carter | It's Over | dunk rev word="IT'S OVER!" color=#c98bff say="It's over. It's over!" | @ NBA: the 2000 Dunk Contest
nba:Tracy McGrady | 13 Points, 33 Seconds | airstrike obj=basketball flat pace=1.2 say="Thirty-three seconds? That's loads." | @ NBA: December 9, 2004
nba:Carmelo Anthony | Jab Step | buzzer word="THREE TO THE DOME!" color=#ff8a2a say="Three to the dome!" | @ NBA
nba:Chris Bosh | Photobomb | copycat color=#ff5a4b word=PHOTOBOMB! say="Did they get me in the picture?" | @ NBA
nba:Pau Gasol | Soft Touch | buzzer hook word="SOFT TOUCH!" color=#c98bff say="Suave. Muy suave." | @ NBA
nba:Anthony Davis | The Brow | dunk oop word="THE BROW!" color=#c98bff say="Did that raise an eyebrow?" | @ NBA
nba:Joel Embiid | Trust the Process | crossover word="THE PROCESS!" color=#58a8ff say="Trust the process." | @ NBA
nba:Luka Dončić | Luka Magic | buzzer word="LUKA MAGIC!" color=#58a8ff say="Everybody acting tough when they up." | @ NBA
nba:Damian Lillard | Dame Time | buzzer word="DAME TIME!" color=#ff5a4b say="Do you know what time it is?" | @ NBA: the 2019 series winner, and the wave
nba:Kyrie Irving | The Handle | crossover word="UNCLE DREW!" color=#ffd23f say="Don't reach, young blood." | @ NBA
nba:Jayson Tatum | Fifty-One | dunk word=TATUM! color=#5dbf5a say="We did it!" | @ NBA: Game 7, 2023
nba:Klay Thompson | Sixty on Eleven Dribbles | airstrike obj=basketball flat say="Eleven dribbles. Sixty points. Nice day." | @ NBA: December 5, 2016
nba:Draymond Green | Flagrant Two | onepunch kick word="FLAGRANT 2!" color=#ffd23f say="That was a natural motion!" | @ NBA
nba:Jimmy Butler | Big Face Coffee | crossover word="PLAYOFF JIMMY!" color=#ff5a4b say="That coffee will be twenty dollars." | @ NBA
nba:Paul George | Playoff P | dunk word="PLAYOFF P!" color=#58a8ff say="Call me Playoff P." | @ NBA
nba:Bill Walton | Throw It Down, Big Man | dunk word="THROW IT DOWN!" color=#ff5a4b say="Throw it down, big man! Throw it DOWN!" | @ NBA, and his broadcasts
nba:Wes Unseld | Outlet Pass | squash obj=ball word="OUTLET PASS!" pose=toss say="That's what I call an outlet." | @ NBA
nba:Willis Reed | Here Comes Willis | buzzer color=#ff8a2a say="Here comes Willis!" word="WILLIS!" | @ NBA: Game 7, 1970
nba:Dave Cowens | Big Red | rampage ride=boar color=#ff5a2a word="BIG RED!" say="I dive for everything!" | @ NBA
nba:Bob Cousy | Houdini of the Hardwood | crossover word=HOUDINI! color=#5dbf5a say="Now you see the ball." | @ NBA
nba:Pete Maravich | Pistol Pete | buzzer word="PISTOL PETE!" color=#ff8a2a say="If I have a choice, I go with the show!" | @ NBA: Pistol Pete
nba:Walt Frazier | Swishing and Dishing | crossover word=CLYDE! color=#ff8a2a say="Swishing and dishing, wishing and finishing!" | @ NBA
nba:Earl Monroe | Spin Move | whirl color=#ff8a2a word="THE PEARL!" say="I don't know where I'm going next. Neither do you." | @ NBA
nba:George Gervin | Finger Roll | buzzer hook word="FINGER ROLL!" color=#8fd0ff say="One thing I can do is finger roll." | @ NBA: the Iceman
nba:Bernard King | Sixty on Christmas | airstrike obj=basketball flat drift=snow say="Merry Christmas. Here's sixty." | @ NBA: December 25, 1984
nba:Adrian Dantley | Pump Fake | crossover word="PUMP FAKE!" color=#c98bff say="Fake. Fake. Fake. There you go." | @ NBA
nba:Alex English | Smooth | buzzer word=SMOOTH! color=#ffd23f say="Smooth as the Rocky Mountain air." | @ NBA
nba:James Worthy | Big Game James | dunk word="BIG GAME JAMES!" color=#ffd23f say="Big game? I'm your man." | @ NBA
nba:Robert Parish | The Chief | buzzer word="THE CHIEF!" color=#5dbf5a say="The Chief has spoken." | @ NBA
nba:Alonzo Mourning | Zo | swat word=ZO! color=#ff5a4b say="Good Mourning. Good night." | @ NBA
nba:Shawn Kemp | Reign Man | dunk word="REIGN MAN!" color=#5dbf5a drift=drops say="Here comes the Reign!" | @ NBA: the 1992 playoffs
nba:Blake Griffin | Over the Hood | rampage ride=car color=#c8ccd4 word="OVER THE HOOD!" say="Nobody scratch the car!" | @ NBA: the 2011 Dunk Contest
nba:Amar'e Stoudemire | Stand Tall and Talented | dunk word=STAT! color=#ff8a2a say="Standing tall and talented!" | @ NBA
nba:Chris Webber | Behind the Back | dunk word=C-WEBB! color=#ffd23f say="Time out? I don't need one." | @ NBA: over Barkley, 1993
nba:Kevin Love | Full-Court Outlet | squash obj=ball word="FULL COURT!" pose=toss say="Go long!" | @ NBA
nba:Ja Morant | Twelve | dunk rev word=JA! color=#58c8ff say="Too small!" | @ NBA
nba:Zion Williamson | Freight Train | rampage ride=train word=ZION! say="All aboard!" | @ NBA
nba:Shai Gilgeous-Alexander | Midrange Assassin | crossover word=SHAI! color=#58b8ff say="Easy two." | @ NBA
nba:Victor Wembanyama | The Alien | flick color=#c8d2dc word=ALIEN! say="I come in peace. Mostly." | @ NBA
nba:Rudy Gobert | Stifle Tower | swat word="STIFLE TOWER!" color=#58c8ff say="Non." | @ NBA
nba:Kyle Lowry | Takes the Charge | swat say="That's a charge!" word="CHARGE!" color=#ff5a4b | @ NBA
nba:Rasheed Wallace | Ball Don't Lie | squash obj=ball say="Ball don't lie!" word="BALL DON'T LIE!" | @ NBA
nba:Derrick Rose | Too Big, Too Strong, Too Fast | dunk word=D-ROSE! color=#ff5a4b say="Too big, too fast, too strong, too good!" | @ NBA
nba:Robert Horry | Big Shot Rob | buzzer word="BIG SHOT ROB!" color=#ffd23f say="Leave me open. Go on." | @ NBA: Game 4, 2002
nba:Dennis Johnson | Bird Stole It | swat word=STEAL! color=#5dbf5a say="Right place, right time, every time." | @ NBA: he took Bird's pass in 1987
nba:Sam Jones | Too Late | buzzer bank word="TOO LATE!" color=#5dbf5a say="Too late!" | @ NBA: the bank shot was his signature
nba:Hal Greer | Jump Shot at the Line | buzzer word=GREER! color=#ff5a4b say="Free throws are jump shots. Jump shots are free." | @ NBA: he shot free throws as jump shots
nba:Nate Archibald | Tiny | bugsize color=#58a8ff word=TINY! say="Tiny is just a nickname." | @ NBA
nba:Dave Bing | Detroit Muscle | dunk word=BING! color=#58a8ff say="Built in Detroit." | @ NBA
nba:Lenny Wilkens | Left Hand Only | playbook word=LEFTY! color=#5dbf5a say="You knew I'd go left. So?" | @ NBA
nba:Tim Hardaway | Killer Crossover | crossover word="UTEP TWO-STEP!" color=#ffd23f say="I got skills!" | @ NBA
nba:Penny Hardaway | Lil' Penny | copycat color=#58a8ff word="LIL' PENNY!" say="Lil' Penny says hi." | @ NBA
nba:Grant Hill | First Step | crossover word="FIRST STEP!" color=#58c8c0 say="First step's the one that gets you." | @ NBA
nba:Rajon Rondo | The Fake | vanish color=#5dbf5a say="Fooled you." | @ NBA: the behind-the-back fake
nba:Andre Iguodala | Finals MVP | swat word="FINALS MVP!" color=#ffd23f say="I'll take the trophy, thanks." | @ NBA: the 2015 Finals
nba:Bill Laimbeer | Bad Boys | piledriver word="BAD BOYS!" say="What foul?" | @ NBA
nba:Devin Booker | Seventy | airstrike obj=basketball say="Seventy. And I was just warm." | @ NBA: March 24, 2017
nba:Anthony Edwards | Ant-Man | dunk word=ANT! color=#58a8ff say="Top dog. Right here." | @ NBA
nba:Elvin Hayes | The Big E | buzzer word=TURNAROUND! color=#ff5a4b say="Turnaround. Every time." | @ NBA
nba:Bob McAdoo | Rainbow Jumper | buzzer word=McADOO! color=#58a8ff say="Too far out? Watch." | @ NBA
nba:Nate Thurmond | Quadruple-Double | swat word=QUADRUPLE! color=#ffd23f say="Blocks count too, you know." | @ NBA: the first on record, 1974
nba:Phil Jackson | The Triangle | playbook card="THE TRIANGLE" word=ZEN! color=#ffd23f say="Breathe in. Breathe out. Lie down." | @ NBA
nba:Red Auerbach | Victory Cigar | playbook card="GAME OVER" word="VICTORY CIGAR!" color=#5dbf5a say="Somebody light my cigar." | @ NBA
nba:Gregg Popovich | Pounding the Rock | playbook card="POUND THE ROCK" word="NEXT QUESTION!" color=#c8d2dc say="I want some nasty!" | @ NBA
nba:Pat Riley | Showtime | playbook card=SHOWTIME word=THREE-PEAT! color=#ffd23f say="No rebounds, no rings." | @ NBA
nba:Steve Kerr | Strength in Numbers | playbook card="STRENGTH IN #S" word=SPLASH! color=#58a8ff say="Strength in numbers!" | @ NBA
nba:Erik Spoelstra | Heat Culture | playbook card="HEAT CULTURE" word=CULTURE! color=#ff5a4b say="We have enough." | @ NBA
nba:Chuck Daly | The Jordan Rules | playbook card="THE RULES" word="BAD BOYS!" color=#58a8ff say="There are rules for guys like you." | @ NBA
nba:Red Holzman | Hit the Open Man | playbook card="OPEN MAN" word="SEE THE BALL!" color=#ff8a2a say="See the ball. Hit the open man." | @ NBA
nba:Larry Brown | Play the Right Way | playbook card="THE RIGHT WAY" word="THE RIGHT WAY!" color=#58a8ff say="Play the right way!" | @ NBA
nba:Doc Rivers | Ubuntu | playbook card=UBUNTU word=UBUNTU! color=#5dbf5a say="I am because we are." | @ NBA
nba:Jerry Sloan | Pick and Roll | playbook card="PICK AND ROLL" word=AGAIN! color=#c98bff say="Run it again." | @ NBA
nba:Don Nelson | Nellie Ball | playbook card="NELLIE BALL" word=HACK-A-WHO? color=#ffd23f say="Everybody's a point guard now!" | @ NBA
nba:Tom Thibodeau | Ice! Ice! Ice! | playbook card="48 MINUTES" word="ICE!" say="Ice! Ice! Ice!" color=#ff5a4b | @ NBA
nba:Rick Carlisle | Flow | playbook card=FLOW word=FLOW! color=#58a8ff say="The flow found you." | @ NBA
nba:Mike D'Antoni | Seven Seconds or Less | playbook card="SHOOT IT" word="7 SECONDS!" color=#ff8a2a say="Don't think. Shoot!" | @ NBA
harrypotter:Albus Dumbledore|Dumbledore with Elder Wand | Duel at the Ministry | whirl color=#ffe9a8 word="THE ELDER WAND!" drift=feathers aura=#ffe9a8 end=bow say="It is over, $foe." | @ Order of the Phoenix (2007): the whirling water
harrypotter:Lord Voldemort|Voldemort with Elder Wand | Master of Death | beam pose=point color=#9dff8a size=1.6 drift=skulls sky=#06230f end=brood say="I am extraordinary. But the wand... resists me." | @ Deathly Hallows - Part 2 (2011)
games:Bowser|Fury Bowser | Fury Unleashed | quake glow=#ff5a2a word=FURY! drift=embers sky=#1a0a06 say="RRROOOOAAARRR!" | @ Bowser's Fury (2021)
games:Bowser|Giga Bowser | Giga Chomp | chomp kind=dragon color=#5a7a2a size=1.5 self drift=bones sky=#1a1406 say="Now THAT'S a Koopa King!" | @ Super Smash Bros. Melee
games:Link|Fierce Deity Link | Fierce Deity's Sword | greatsword color=#8fe0ff whole drift=moons aura=#ffffff end=sword say="Hah! Hyah! HAAAAH!" | @ Majora's Mask (2000)
games:Link|Ancient Hero's Aspect Link | The Hero of Old | claws flips color=#8dffb0 glow=#ffb347 word=ZONAI! drift=runes aura=#8dffb0 say="Haaaah!" | @ Tears of the Kingdom (2023)
games:Zelda|Light Dragon Zelda | Ten Thousand Years of Light | beam from=mouth color=#ffe9a8 size=1.4 drift=petals sky=#1a2a3a say="(a far-off, mournful cry)" | @ Tears of the Kingdom (2023)
games:Ganondorf|Demon King Ganondorf | Demon King's Dance | rush black color=#ff3b5a through drift=eyes sky=#24060e say="Rise, and face your king." | @ Tears of the Kingdom (2023)
games:Ganondorf|Demon Dragon Ganondorf | Draconification | chomp kind=dragon color=#5a1020 size=1.7 self drift=embers sky=#2a0610 say="GRRROOOAAAR!" | @ Tears of the Kingdom (2023)
games:Samus Aran|Metroid Suit Samus | The Last Metroid | inhale color=#5dff9a word=SKREEE! drift=flies sky=#06240e say="(drains the lot)" | @ Metroid Dread (2021)
games:Samus Aran|Phazon Suit Samus | Hypermode | bomb fly color=#3a7aff size=1.5 drift=crystals sky=#06102e say="Phazon levels: off the scale." | @ Metroid Prime
games:Kirby|Hypernova Kirby | Hypernova | inhale color=#ff8fc8 word=NOM! drift=candy sky=#2a1a3e say="POYOOOO!" | @ Kirby: Triple Deluxe (2014)
games:Kirby|Ultra Sword Kirby | Ultra Sword | greatsword color=#8fd0ff whole drift=sparks sky=#0a1a3e pace=.85 say="Haii-YAH!" | @ Kirby's Return to Dream Land (2011)
games:Kirby|Star Rod Kirby | Star Rod | airstrike obj=star color=#ffe45c drift=hearts say="Poyo poyo!" | @ Kirby's Adventure (1993)
games:Charizard|Mega Charizard X | Blue Flame Claws | toasty color=#58a8ff word="DRAGON CLAW!" drift=embers sky=#06102a say="CHARRRAAA!" | @ Pokémon X
games:Charizard|Mega Charizard Y | Drought Fire Blast | beam from=mouth color=#ffb347 size=2 drift=sparks sky=#3a2a0a say="ZAAARD!" | @ Pokémon Y
games:Charizard|Gigantamax Charizard | G-Max Wildfire | chomp kind=dragon color=#ff7a2a size=1.6 drift=embers word=G-MAX! say="CHAAAR-IIII-ZAAARD!" | @ Pokémon Sword and Shield
games:Mewtwo|Mega Mewtwo X | Body and Mind | onepunch color=#c98bff glow=#8d6bff word="LOW SWEEP!" drift=atoms say="Power of body. Power of mind." | @ Pokémon X
games:Mewtwo|Mega Mewtwo Y | Mind Without Limit | borrowed color=#ff8fe0 think="This mind is mine." word=PSYSTRIKE! drift=bubbles sky=#2a0a2e say="Smaller. And far stronger." | @ Pokémon Y
games:Mewtwo|Armored Mewtwo | Armour Off | bomb fly color=#c98bff size=1.3 drift=gears say="This armour does not hold me any more." | @ Pokémon: The First Movie (1998)
games:Sonic the Hedgehog|Hyper Sonic | Hyper Flash | rush through color=#ffffff drift=gems aura=#ffffff pace=1.4 say="Seven Super Emeralds. Blink and it's over." | @ Sonic 3 & Knuckles (1994)
games:Sonic the Hedgehog|Darkspine Sonic | Time Break | launch color=#8d6bff drift=pages sky=#140a2e say="This story is mine now." | @ Sonic and the Secret Rings (2007)
games:Sonic the Hedgehog|Excalibur Sonic | Excalibur | iai color=#ffe45c cuts drift=rings end=sword say="A knight? Me? Well, if you insist." | @ Sonic and the Black Knight (2009)
games:Sonic the Hedgehog|Sonic the Werehog | Night of the Werehog | claws flips color=#58a8ff glow=#3a5aff word=AWOO! drift=moons sky=#0a0a2a say="Growl! Long arms, big party!" | @ Sonic Unleashed (2008)
games:Tails|Super Tails | Super Flickies | swarm kind=crow color=#ffe45c word=FLICKIES! drift=gems aura=#ffe45c say="Go get 'em, Flickies!" | @ Sonic 3 & Knuckles (1994)
games:Knuckles|Hyper Knuckles | Wall Quake | quake glow=#ff8fc8 word="HYPER QUAKE!" drift=gems say="The Master Emerald is safe. You're not." | @ Sonic 3 & Knuckles (1994)
games:Shadow the Hedgehog|Super Shadow | Chaos Blast | beam pose=palm color=#ffe45c size=1.7 drift=gems aura=#ffe45c say="This is who I am!" | @ Shadow the Hedgehog (2005)
games:Shadow the Hedgehog|Doom Wings Shadow | Doom Wing | talons self color=#c0282a dark=#5a1020 head=#15151c cry=SHHH! word=DOOM! drift=feathers say="I am the ultimate lifeform." | @ Shadow Generations (2024)
games:Ryu|Power of Nothingness Ryu | Power of Nothingness | beam pose=palm color=#eaf6ff size=1.9 drift=leaves aura=#ffffff say="Nothing in my hand. Nothing in my way." | @ Street Fighter V
games:Jin Kazama|Devil Jin | Devil Beam | beam from=eyes color=#c03aff size=1.5 drift=feathers sky=#1a0624 say="I am power itself." | @ Tekken 5
games:Sephiroth|Safer Sephiroth | Super Nova | squash obj=meteor size=2 color=#ffe08a pose=lift drift=planets sky=#0a0a2e say="Kneel before your god." | @ Final Fantasy VII (1997)
games:Sephiroth|Bizarro Sephiroth | Shadow Flare | launch color=#a65cff drift=eyes sky=#1e0a2a pace=.85 say="Mother... watch me." | @ Final Fantasy VII (1997)
games:Dante|Devil Trigger Dante | Devil Trigger | rush color=#ff3b2a air drift=embers aura=#ff3b2a say="This party's getting crazy!" | @ Devil May Cry 3
games:Dante|Sin Devil Trigger Dante | The Luce | bomb fly color=#ff2a3a size=1.6 drift=feathers sky=#2a0408 say="Let's rock, baby!" | @ Devil May Cry 5 (2019)
games:Illidan Stormrage|Metamorphosis Illidan | Metamorphosis | claws flips color=#5dff7a glow=#8d6bff word=DEMON! drift=embers sky=#0a240e say="You are not prepared!" | @ World of Warcraft: The Burning Crusade
games:Arthas Menethil|Death Knight Arthas | Frostmourne | souls color=#8fd0ff drift=snow sky=#06142a say="Frostmourne hungers." | @ Warcraft III
games:Arthas Menethil|The Lich King | Fury of Frostmourne | icestatue drift=snow sky=#0a1e3a aura=#8fe0ff say="There must always be a Lich King." | @ Wrath of the Lich King
games:Bayonetta|Demon Masquerade Bayonetta | Demon Masquerade | whirl color=#c98bff word=MADAMA! drift=moons sky=#1e0a2a end=dance say="Shall we dance, $foe?" | @ Bayonetta 3 (2022)
games:Akuma|Shin Akuma | Tenma Gozanku | airstrike obj=fireball color=#a65cff fly drift=skulls sky=#1e0624 say="Die one thousand deaths!" | @ Street Fighter Alpha
games:Akuma|Oni Akuma | Misogi | quake glow=#ff5a2a word=ONI! drift=embers sky=#2a0606 say="I have cast off being human." | @ Super Street Fighter IV
games:Shang Tsung|Crowned Shang Tsung | Your Soul Is Mine | souls close color=#5dff7a drift=skulls sky=#06240e aura=#ffd23f say="Your soul is mine!" | @ Mortal Kombat 11
games:Spawn|Angel Form (Armageddon) | Armageddon | bomb fly color=#ffffff size=1.6 drift=feathers aura=#ffffff say="Heaven and Hell both lost." | @ Spawn: Armageddon
starwars:Luke Skywalker|Grand Master Luke Skywalker | See You Around, Kid | otherselves color=#8dffb0 drift=stars aura=#8dffb0 end=stand say="No one's ever really gone. Except you." | @ The Last Jedi (2017): he was never there
starwars:Luke Skywalker|Dark Empire Luke | Dark Empire | choke color=#5dff7a drift=embers sky=#1a0606 say="I must learn the dark side to defeat it." | @ Dark Empire (1991)
starwars:Rey|Rey with Dyad Empowerment | Dyad | iai color=#58b8ff cuts drift=crystals aura=#8fd0ff say="We're one in the Force." | @ The Rise of Skywalker (2019)
starwars:Emperor Palpatine|Sith Eternal Palpatine | All the Sith | tempest color=#8fb8ff drift=skulls sky=#0a0a24 say="I am all the Sith!" | @ The Rise of Skywalker (2019)
starwars:Emperor Palpatine|Clone Emperor Palpatine | Dark Empire Reborn | souls color=#9fb8ff drift=eyes sky=#140a24 say="Did you think one death would do it?" | @ Dark Empire (1991)
lotr:Gandalf|Gandalf the White | Turn of the Tide | bomb fly color=#ffffff size=1.3 drift=feathers aura=#ffffff sky=#2a3040 say="I come back to you now, at the turn of the tide." | @ The Two Towers (2002)
lotr:Gandalf|Olórin (Uncloaked Maia) | The Secret Fire Unveiled | beam pose=palm color=#ffd27a size=1.9 drift=embers sky=#3a2206 aura=#ffd27a say="I am a servant of the Secret Fire." | @ The Silmarillion
lotr:Saruman|Saruman of Many Colours | The White Light Broken | whirl color=#c98bff word="MANY COLOURS!" drift=gems sky=#1e1236 say="White! It serves as a beginning." | @ The Fellowship of the Ring
lotr:Sauron|Sauron with the One Ring | In the Darkness Bind Them | drag color=#ff6a1a eyes=#ffd23f drift=rings sky=#3a0e00 aura=#ff6a1a say="One Ring to rule them all." | @ The Lord of the Rings
lotr:Morgoth (Melkor)|Melkor Unbound | Discord of Melkor | tendrils color=#2a0a14 lite=#ff3b2a word=DISCORD! drift=stars sky=#140006 say="Before the world was, I was your master." | @ The Silmarillion
pokemon:Venusaur|Mega Venusaur | Frenzy Plant | quake color=#5dbf5a glow=#8dff6a word="FRENZY PLANT!" drift=petals sky=#0a2410 say="VENUUU-SAAAUR!" | @ Pokémon X and Y
pokemon:Venusaur|Gigantamax Venusaur | G-Max Vine Lash | lash color=#3f9a4a word="VINE LASH!" drift=leaves pace=.75 sky=#1a0620 say="VEEEE-NUUUU-SAAAUR!" | @ Pokémon Sword and Shield
pokemon:Charizard|Mega Charizard X | Dragon Claw | claws flips color=#58a8ff glow=#58a8ff word="DRAGON CLAW!" drift=embers sky=#060a24 say="ZARRRD! (in blue)" | @ Pokémon X
pokemon:Charizard|Mega Charizard Y | Blast Burn | beam from=mouth color=#ffb02a size=1.9 drift=sparks sky=#3a1e06 pace=.9 say="CHAAA-ZAAAARD!" | @ Pokémon Y
pokemon:Charizard|Gigantamax Charizard | G-Max Wildfire | divebomb fire color=#ff8a3a word=WILDFIRE! drift=embers sky=#3a0c00 say="RRROAAR-ZARD!" | @ Pokémon Sword and Shield
pokemon:Blastoise|Mega Blastoise | Mega Launcher | beam from=mouth color=#3a9aff size=2 drift=drops sky=#06203a say="BLAAASTOISE!" | @ Pokémon X and Y
pokemon:Blastoise|Gigantamax Blastoise | G-Max Cannonade | airstrike obj=missile color=#4a8ae0 pose=armsUp drift=drops sky=#04142e say="TOOOOISE!" | @ Pokémon Sword and Shield
pokemon:Pikachu|Gigantamax Pikachu | G-Max Volt Crash | squash self obj=fist color=#ffe45c size=1.7 word="VOLT CRASH!" drift=sparks sky=#2e2606 say="PIII-KAAA-CHUUUU! (but huge)" | @ Pokémon Sword and Shield
pokemon:Alakazam|Mega Alakazam | Five Spoons | borrowed color=#ffd23f think="Checkmate in zero moves." word=ZAAAM! drift=eyes sky=#240a2e say="KAAA-ZAAAM!" | @ Pokémon X and Y
pokemon:Machamp|Gigantamax Machamp | G-Max Chi Strike | onepunch size=1.9 color=#ff8a4b glow=#ff5a2a word="CHI STRIKE!" drift=stones sky=#2e1006 pace=.85 say="MAAACHAAAMP!" | @ Pokémon Sword and Shield
pokemon:Gengar|Mega Gengar | The Third Eye Opens | phase color=#ff5ad0 word="SHADOW BALL!" drift=eyes sky=#1a0024 say="GENNN-GAAAR..." | @ Pokémon X and Y
pokemon:Gengar|Gigantamax Gengar | G-Max Terror | inhale color=#a65cff word=TERROR! drift=skulls sky=#12001e say="GAR! GAR! GAR!" | @ Pokémon Sword and Shield
pokemon:Gyarados|Mega Gyarados | Mega Crunch | chomp kind=dragon color=#3a6ac0 dark=#1a2a5a size=1.5 self word=CRUNCH! drift=drops sky=#1e0610 say="GYAAA-RA-DOOOS!" | @ Pokémon X and Y
pokemon:Snorlax|Gigantamax Snorlax | G-Max Replenish | tree color=#8dd05a leaf=#5dbf5a word=REPLENISH! drift=leaves sky=#10240e say="SNOOOR-LAAAX. (there is a tree on him now)" | @ Pokémon Sword and Shield
pokemon:Mewtwo|Mega Mewtwo X | Low Sweep, High Kick | rush fists color=#c98bff kick drift=sparks aura=#c98bff sky=#140a2e say="My fists think faster than you do." | @ Pokémon X
pokemon:Mewtwo|Mega Mewtwo Y | Pure Mind | atoms color=#e08fff drift=eyes sky=#2a0630 say="I have no need of a body at all." | @ Pokémon Y
anime:Goku|Great Ape | Full Moon | squash self obj=fist color=#6a4a2a size=1.9 word=SMASH! drift=moons sky=#1a0e06 say="GRRRAAAAOOOH!" | @ Dragon Ball
anime:Goku|Super Saiyan | Angry Kamehameha | beam pose=palm color=#8fe0ff size=1.7 drift=stones aura=#ffe45c sky=#2e2606 say="I am the hope of the universe. I am Goku!" | @ Dragon Ball Z
anime:Goku|Super Saiyan 4 | 10x Kamehameha | beam pose=palm color=#ff4a3a size=2 drift=embers aura=#ff8a8a sky=#2e0606 say="Ten times Kamehameha!" | @ Dragon Ball GT
anime:Goku|Super Saiyan Blue | Blue Kaio-ken | rush fists air color=#58b8ff drift=sparks aura=#58c8ff sky=#1e0610 pace=1.25 say="Kaio-ken... times ten!" | @ Dragon Ball Super
anime:Goku|Ultra Instinct | Autonomous Ultra Instinct | rush through color=#e8f0ff drift=sparks aura=#dfe8ff sky=#1a1e3a pace=1.45 say="(the body moves on its own)" | @ Dragon Ball Super
anime:Frieza|Golden Frieza | Golden Death Beam | shoot one color=#ffd23f drift=coins aura=#ffd23f sky=#2a1e00 say="I trained. For once in my life." | @ Dragon Ball Z: Resurrection F (2015)
anime:Frieza|Black Frieza | One Hit Is Enough | onepunch size=1.4 color=#5a4a7a glow=#c98bff word="ONE HIT!" drift=crystals sky=#08040e say="Ten years in a room. One punch for you." | @ Dragon Ball Super (manga)
anime:Ichigo Kurosaki|Bankai (Tensa Zangetsu) | Tensa Zangetsu | iai color=#ff2a3a cuts drift=sparks sky=#1a0408 aura=#2a2a34 end=sword say="Ban... kai!" | @ Bleach
anime:Ichigo Kurosaki|Vasto Lorde Ichigo | Cero | beam from=eyes color=#ff3b2a size=1.9 drift=skulls sky=#0e0606 say="I... protect..." | @ Bleach
anime:Ichigo Kurosaki|Mugetsu (Final Getsuga Tenshō) | Moonless Sky | greatsword color=#16161e whole drift=moons sky=#000000 pace=.8 say="Mugetsu." | @ Bleach
anime:Piccolo|Orange Piccolo | Potential Unleashed | flick color=#ff9a3c word=ORANGE! drift=balls aura=#ff9a3c sky=#2a1404 say="Shenron was feeling generous." | @ Dragon Ball Super: Super Hero (2022)
anime:Tobi (Obito Uchiha)|Ten-Tails Jinchūriki Obito | Truth-Seeking Orbs | forcefield color=#16161e word=TRUTH-SEEKER! drift=eyes sky=#1a1420 say="I am the one who will end all wars." | @ Naruto Shippuden
anime:Vegeta|Super Saiyan | Big Bang Attack | beam pose=palm color=#5a8aff size=1.45 drift=stones aura=#ffe45c say="I am the prince of all Saiyans!" | @ Dragon Ball Z
anime:Vegeta|Super Saiyan Blue (Evolved) | Gamma Burst Flash | bomb fly color=#3a7aff size=1.7 drift=sparks aura=#3a8aff sky=#040a2a say="Trunks, Bulma... this is for you!" | @ Dragon Ball Super
anime:Vegeta|Ultra Ego | Hakai Pride | allday drift=skulls aura=#a63aff sky=#1e0630 say="Hit me harder! I only get stronger!" | @ Dragon Ball Super (manga)
anime:Vegeta|Super Saiyan 3 | Prince With Long Hair | launch color=#ffe45c drift=sparks aura=#ffe45c sky=#2a2000 pace=1.2 say="So much hair. So much power." | @ Dragon Ball Heroes
anime:Gohan|Super Saiyan 2 | Father-Son Kamehameha | beam pose=palm color=#8fd0ff size=1.9 coil drift=sparks sky=#0a1430 aura=#ffe45c say="I won't let you hurt anyone any more!" | @ Dragon Ball Z
anime:Gohan|Ultimate Gohan | Potential Unlocked | rush fists color=#ffffff kick drift=pages aura=#ffffff say="I didn't come here to fight you. I came to finish you." | @ Dragon Ball Z
anime:Gohan|Beast Gohan | Beast Cannon | beam pose=point color=#ff5a8a size=1.3 coil drift=sparks aura=#e8e0ff sky=#22061a say="Thank you for teaching me this one, Piccolo." | @ Dragon Ball Super: Super Hero (2022)
anime:Cell|Super Perfect Cell | Solar Kamehameha | beam pose=palm color=#58e0ff size=2.1 drift=planets sky=#06202e aura=#ffe45c say="Solar... Kamehameha!" | @ Dragon Ball Z
anime:Majin Buu|Super Buu | Absorbed | engulf color=#ff8fc8 word=ABSORBED! drift=candy sky=#2a0620 say="I want to fight someone strong. You are a snack." | @ Dragon Ball Z
anime:Majin Buu|Kid Buu | Planet Burst | squash obj=ball color=#ff5ab0 size=2 pose=armsUp drift=planets sky=#1a0010 pace=1.2 say="Ba! Buuu! Hee hee hee!" | @ Dragon Ball Z
anime:Broly|Legendary Super Saiyan (Full Power) | Gigantic Roar | bomb color=#8dff6a size=1.9 drift=stones aura=#8dff6a sky=#0a2406 say="GRAAAAAAH!" | @ Dragon Ball Super: Broly (2018)
anime:Future Trunks|Super Saiyan Rage | Sword of Hope | greatsword color=#58c8ff drift=sparks aura=#ffe45c sky=#0a1e30 end=sword say="This is the hope of everyone left!" | @ Dragon Ball Super
anime:Goku Black|Super Saiyan Rosé | Blades of Judgment | airstrike obj=blade color=#ff5aa8 pose=point drift=petals aura=#ff8fc8 sky=#2a0418 say="Rosé. Do you find the colour beautiful?" | @ Dragon Ball Super
anime:Master Roshi|MAX Power | The Original Kamehameha | beam pose=palm color=#58a8ff size=1.6 long drift=balls aura=#8fd0ff say="I still have a trick or two, youngster!" | @ Dragon Ball
invincible:Invincible|Emperor Mark | Long Live the Emperor | runthrough color=#8d1a2a word=MINE! drift=planets sky=#1e0406 aura=#d63a34 say="This whole world already belongs to me." | @ Invincible (alternate worlds)
rangers:Red Ranger|Rocky DeSantos · Mighty Morphin · Red Ninja Ranger | Ninja Ape Strike | blackout color=#ff3b2a word=APE!,HI-YA!,THUD drift=leaves say="The Ape! Ninja power rules!" | @ Mighty Morphin Power Rangers
rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Mystic Legend Warrior | Phoenix Unleashed | patronus kind=phoenix color=#ff5a2a word=PHOENIX! drift=embers aura=#ff8a2a say="Mighty as the phoenix! Legend power!" | @ Power Rangers Mystic Force
rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Dragon Fire Ranger | Fire Heart | chomp kind=dragon color=#d63a24 size=1.6 drift=embers word="FIRE HEART!" sky=#2e0a00 say="Fire Heart, we ride!" | @ Power Rangers Mystic Force
rangers:Red Ranger|Casey Rhodes · Jungle Fury · Jungle Master Red Ranger | Jungle Master Tiger | claws flips color=#ff5a2a word=TIGER! drift=leaves aura=#ff5a2a say="Spirit of the Tiger! Master mode!" | @ Power Rangers Jungle Fury
rangers:Red Ranger|Andros · In Space Battlizer · Red Ranger | Red Battlized Ranger | airstrike obj=missile fly color=#ff4a3a drift=stars aura=#ff4a3a say="Battlizer, three zero zero!" | @ Power Rangers in Space
rangers:Blue Ranger|Billy Cranston · Mighty Morphin · Blue Ninja Ranger | Ninja Wolf Strike | blackout color=#58a8ff word=WOLF!,AWOO!,THUD drift=leaves say="The Wolf! Affirmative, we won!" | @ Mighty Morphin Power Rangers
rangers:Blue Ranger|Madison Rocca · Mystic Force · Blue Mystic Legend Warrior | Mermaid's Tide | rampage ride=wave self color=#3a8aff drift=bubbles aura=#58b8ff word=LEGEND! say="Fluid as the sea! Legend power!" | @ Power Rangers Mystic Force
rangers:Blue Ranger|Theo Martin · Jungle Fury · Jungle Master Blue Ranger | Jungle Master Jaguar | rush kick color=#3a7aff drift=leaves aura=#58a8ff pace=1.25 say="Spirit of the Jaguar! Master mode!" | @ Power Rangers Jungle Fury
rangers:Black Ranger|Adam Park · Mighty Morphin · Black Ninja Ranger | Ninja Frog Leap | leaper drift=leaves pace=1.2 aura=#3a3a4a say="The Frog! Yes, the frog!" | @ Mighty Morphin Power Rangers
rangers:Black Ranger|Tommy Oliver · Dino Thunder · Black Dino Ranger | Invisible Professor | vanish color=#3a3a4a drift=gems aura=#5a5a6a say="Brachio power! Still got it!" | @ Power Rangers Dino Thunder
rangers:Yellow Ranger|Aisha Campbell · Mighty Morphin · Yellow Ninja Ranger | Ninja Bear Hug | piledriver word=BEAR! drift=leaves aura=#ffd23f say="The Bear! Ninja power!" | @ Mighty Morphin Power Rangers
rangers:Yellow Ranger|Lily Chilman · Jungle Fury · Jungle Master Yellow Ranger | Jungle Master Cheetah | rush fists color=#ffd23f drift=leaves aura=#ffd23f pace=1.45 say="Spirit of the Cheetah! Master mode!" | @ Power Rangers Jungle Fury
rangers:Pink Ranger|Katherine Hillard · Mighty Morphin · Pink Ninja Ranger | Crane Dive | talons self color=#ff8fc8 dark=#d85a98 head=#ffe0ee cry=CRANE! drift=feathers say="The Crane! Kat power!" | @ Mighty Morphin Power Rangers
rangers:Pink Ranger|Kimberly Hart · Mighty Morphin · Pink Ninja Ranger | Ninja Crane Spin | whirl color=#ff8fc8 word=CRANE! drift=petals aura=#ffb8dc say="The Crane! Like, totally over!" | @ Mighty Morphin Power Rangers
rangers:Pink Ranger|Vida Rocca · Mystic Force · Pink Mystic Legend Warrior | Sprite Storm | tempest color=#ff8fc8 drift=notes aura=#ff8fc8 say="Ever-changing as the wind! Legend power!" | @ Power Rangers Mystic Force
rangers:White Ranger|Tommy Oliver · Mighty Morphin · White Ninja Ranger | Falcon Strike | talons self color=#ffffff dark=#c8ccd4 head=#ffd23f cry=FALCON! drift=feathers aura=#ffffff pace=1.2 say="The Falcon! Ninja power now!" | @ Mighty Morphin Power Rangers
rangers:Rita Repulsa|Mistress Vile | Vile Spell | curse color=#8dff6a drift=skulls sky=#0a240a say="I have such a headache. Have one too!" | @ Mighty Morphin Power Rangers
rangers:Rita Repulsa|Mystic Mother | Mystic Mother's Light | forcefield color=#ffe9a8 word=MYSTIC! drift=stars aura=#ffffff sky=#2a2440 say="The good magic was in me all along." | @ Power Rangers Mystic Force
rangers:Goldar|Goldar Maximus | Goldar Maximus | greatsword color=#ffd23f drift=feathers aura=#ffd23f sky=#2a1a00 end=sword say="Wings back, sword back, and no more orders!" | @ Power Rangers Beast Morphers (2020)
rangers:Scorpina|Scorpion Form | Monster Sting | plant color=#ffb02a word=STUNG! drift=stones sky=#2a1a06 say="(click, click, stab)" | @ Mighty Morphin Power Rangers
rangers:Ivan Ooze|Ivan-Ecto Morphicon | Ecto-Morphicon Crush | squash self obj=fist color=#8a4ad0 size=1.8 word=ECTO! drift=gears sky=#14042a say="Ooze into something more comfortable? I did!" | @ Mighty Morphin Power Rangers: The Movie (1995)
toons:Elsa|Fifth Spirit Elsa | The Fifth Spirit | tempest ice color=#c8a8ff drift=crystals sky=#0c0a34 aura=#dff1ff say="Show yourself!" | @ Frozen II (2019)
toons:SpongeBob SquarePants|Invincibubble SpongeBob | Bubble Blast | forcefield color=#8fe0ff word="BUBBLE BLAST!" drift=bubbles aura=#ffe45c say="I'm Invincibubble, and I'm ready!" | @ The SpongeBob Movie: Sponge Out of Water (2015)
toons:Popeye|Spinach-Powered Popeye | Strong to the Finich | onepunch size=1.8 color=#5dbf5a glow=#8dff6a word="TOOT TOOT!" drift=leaves aura=#8dff6a end=flex say="I'm strong to the finich, 'cause I eats me spinach!" | @ Popeye the Sailor
toons:Optimus Prime|Jetfire-Powered Optimus Prime | Jetfire Power | divebomb fire color=#58a8ff word="ROLL OUT!" drift=gears sky=#1a1e2e say="I rise. You fall." | @ Transformers: Revenge of the Fallen (2009)
toons:Megatron|Galvatron (Megatron Reborn) | Will Anyone Else Object? | dust color=#ff8a2a palm glow=#c98bff drift=gears sky=#240a2e say="I, Galvatron, shall crush you!" | @ The Transformers: The Movie (1986)
`;
  // ------------------------------------------------------------ reading the table
  const CELESTIALS = ['Arishem the Judge', 'Tiamut the Dreaming Celestial', 'Eson the Searcher', 'Exitar the Exterminator', 'Nezarr the Calculator', 'Ziran the Tester', 'Jemiah the Analyzer', 'Gammenon the Gatherer', 'Hargen the Measurer', 'Oneg the Prober', 'Tefral the Surveyor'];
  const ALWAYS_GOD = new Set(['Dormammu', ...CELESTIALS]);
  function parseAct(text) {
    const words = text.match(/[a-z]+="[^"]*"|\S+/gi) || [], opts = {};
    for (const w of words.slice(1)) {
      const i = w.indexOf('='); if (i < 0) { opts[w] = 1; continue; }
      const v = w.slice(i + 1).replace(/^"|"$/g, ''); opts[w.slice(0, i)] = /^\d*\.?\d+$/.test(v) ? Number(v) : v;
    }
    return { act: words[0], opts };
  }
  const ROWS = [], BY = new Map();
  for (const line of LINES.split('\n')) {
    if (!line.trim() || line.startsWith('//')) continue;
    const [who, title, act, note] = line.split(' | '), [id, foes] = who.split(' > ');
    const row = { who: id.trim(), foes: foes ? foes.split(',').map(s => s.trim()) : null, title: title.trim(), ...parseAct(act), source: (note || '').replace(/^@ /, '') };
    ROWS.push(row); if (!BY.has(row.who)) BY.set(row.who, []); BY.get(row.who).push(row);
  }
  // 'pool:Base|Form' -> ['Form', 'Base']
  const namesOf = who => who.slice(who.indexOf(':') + 1).split('|');
  const isGod = foe => !!foe.god || namesOf(foe.who || foe.n || '').some(n => ALWAYS_GOD.has(n));
  /* The finisher of `who` against `foe` ({ who, n, god }), or null. turn picks among several that fit. */
  function pick(who, foe, turn = 0) {
    if (!who) return null;
    const own = BY.get(who) || [], base = who.includes('|') ? BY.get(who.split('|')[0]) || [] : [], names = namesOf(foe.who || foe.n || '');
    const named = r => r.foes && r.foes.some(f => names.includes(f)), god = r => r.foes && r.foes.includes('god') && isGod(foe), any = r => !r.foes;
    for (const rows of [own.filter(named), base.filter(named), own.filter(god), base.filter(god), own.filter(any), base.filter(any)]) if (rows.length) return rows[Math.abs(turn) % rows.length];
    return null;
  }

  const api = { ROWS, pick, isGod, CELESTIALS };
  if (root) root.DA_BATTLE_FINISHERS = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
