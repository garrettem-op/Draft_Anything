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
starwars:Obi-Wan Kenobi | The High Ground | highground color=#58b8ff | @ (GMAN) Revenge of the Sith (2005)
starwars:Luke Skywalker | Mercy | mercy color=#5dff7a | @ (GMAN) Return of the Jedi (1983)
mcu:Doctor Strange | Portal Shove | portal color=#ffb347 | @ (GMAN) https://comicbook.com/marvel/news/avengers-infinity-war-doctor-strange-spells-used
mcu:Doctor Strange > god | I've Come to Bargain | timeloop | @ (GMAN) Doctor Strange (2016)
mcu:Captain America | I Can Do This All Day | allday | @ (GMAN) Captain America: The First Avenger (2011)
mcu:Falcon|Captain America (Sam Wilson) | I Can Do This All Day | allday | @ (GMAN) same finisher, new shield
mcu:Thanos|Infinity Gauntlet Thanos | The Snap | dust say="I am inevitable." | @ (GMAN) Avengers: Endgame (2019)
dc:Batman | I Am the Night | smokebomb | @ (GMAN) Batman: The Animated Series; he does not kill
dc:Superman | Lost in Orbit | orbit | @ (GMAN) he does not kill either
games:Pikachu | Thunder | zap sky say="Pikaaa... CHUUU!" color=#ffe45c | @ (GMAN) https://www.ssbwiki.com/Thunder
pokemon:Pikachu | Thunder | zap sky say="Pikaaa... CHUUU!" color=#ffe45c | @ (GMAN) https://www.ssbwiki.com/Thunder
games:Link | Bomb Juggle | linkbomb | @ (GMAN) The Legend of Zelda
games:Master Chief | BXR | bxr | @ (GMAN) https://www.halopedia.org/BXR
games:Ryu | Hadouken | beam pose=palm color=#58b8ff size=1.25 say="Hadouken!" | @ (GMAN) Street Fighter
mcu:Iron Man | Rocket Rain | airstrike obj=missile fly | @ (GMAN) Iron Man (2008)
actionmovies:Neo | Bullet Time | leanback | @ (GMAN) The Matrix (1999)
anime:Goku | Kamehameha | beam pose=palm color=#58c8ff size=1.4 long say="Kaaa... meee... haaa... meee... HAAA!" | @ (GMAN) https://tvtropes.org/pmwiki/pmwiki.php/Main/Fatality
mcu:Spider-Man | Web Swing | webswing | @ (GMAN) Spider-Man
mcu:Wolverine | Berserker Barrage | claws color=#eef4ff word="SNIKT!" | @ (GMAN) Marvel vs. Capcom
mcu:Black Panther | Vibranium Somersaults | claws flips color=#eef4ff glow=#a678ff say="Wakanda forever!" | @ (GMAN) Black Panther (2018)
mcu:Thor | God of Thunder | mjolnir | @ (GMAN) Thor (2011)
lotr:Gandalf | You Shall Not Pass | pit staff say="You shall not pass!" | @ (GMAN) The Fellowship of the Ring (2001)
lotr:Gollum (Sméagol) | My Precious | leaper | @ (GMAN) The Return of the King (2003)
starwars:Darth Maul | Double-Bladed Spin | sabermill color=#ff4b4b | @ (GMAN) The Phantom Menace (1999)
mcu:Deadpool | Fourth Wall Break | fourthwall | @ (GMAN) Deadpool (2016)
games:Sonic the Hedgehog | Spin Dash | spindash | @ (GMAN) Sonic the Hedgehog 2
games:Sonic the Hedgehog | Spring Ricochet | spindash spring word="BOUNCE!" | @ (GMAN) https://www.ssbwiki.com/Spring_Jump

// Those who bend reality (GMAN: special animations for all of them, not only the ones he named)
mcu:Scarlet Witch|House of M Scarlet Witch | No More | nomore color=#ff3b5a | @ (GMAN) House of M (2005) #7
mcu:Scarlet Witch|Darkhold Scarlet Witch | Page of the Darkhold | glassworld color=#ff3b5a say="This is not your world. It is mine." | @ (GMAN) Doctor Strange in the Multiverse of Madness (2022)
mcu:Scarlet Witch|Scarlet Witch of Wundagore | Chaos Puppet | puppet color=#ff3b5a | @ (GMAN) Scarlet Witch
mcu:Loki|God of Stories Loki | The End | rewrite color=#46c47a | @ (GMAN) Loki: Agent of Asgard
mcu:Loki|God of Stories Loki (TVA) | Turn the Page | rewrite time color=#46c47a | @ (GMAN) Loki (2021), season 2
dc:Anti-Monitor | Antimatter Wave | antimatter color=#ff4a5a say="Worlds will die." | @ (GMAN) Crisis on Infinite Earths (1985)
dc:Perpetua | Unmade | blackhole color=#c98bff say="I made this. I can unmake it." | @ (GMAN) Justice League (2018)
dc:Dream of the Endless | A Handful of Sand | dreamfall | @ (GMAN) The Sandman
dc:Death of the Endless | The Sound of Her Wings | wings | @ (GMAN) The Sandman (1989) #8
dc:Mister Mxyzptlk | Fifth-Dimensional Prank | whim color=#ff8a2a say="Kltpzyxm!" | @ DC Comics
dc:Joker|Emperor Joker | Emperor's New Joke | eraser say="Now THAT needs a rewrite!" | @ Superman: Emperor Joker (2000)
dc:Doctor Manhattan | Taken Apart | atoms color=#58b8ff say="I can see every atom of you." | @ Watchmen
dc:The Flash (Wally West)|Doctor Manhattan-Powered Wally | Rewound | ages color=#58b8ff | @ Flash Forward (2019)
dc:The Flash (Wally West)|Mobius Chair Wally West | Seen It Already | chess color=#ffd23f say="I have seen this move." | @ Flash Forward (2019)
dc:Lucifer Morningstar | A Creation of His Own | snowglobe color=#ffe08a say="Welcome to my creation." | @ Lucifer
dc:Batman|The Darkest Knight | Dark Multiverse | otherselves color=#ff3b2a say="Every you, all at once." | @ Dark Nights: Death Metal (2020)
dc:Raven|The Unkindness | The Unkindness | upsidedown color=#8d6bff | @ DC Comics
dc:The Flash (Barry Allen)|Black Racer Barry Allen | The Black Racer | wings say="Your race is run." | @ Justice League (2011), Darkseid War
mcu:Thanos|Heart of the Universe Thanos | Heart of the Universe | snowglobe color=#ffd23f say="Everything is mine to hold." | @ Marvel Universe: The End (2003)
mcu:Black Panther|Black Panther with Infinity Gauntlet | Infinity Gambit | dust stones color=#a678ff | @ New Avengers (2013)
mcu:Jean Grey|White Phoenix of the Crown | White Hot Room | atoms color=#ffffff say="This universe needs pruning." | @ New X-Men (2001)
mcu:Doctor Doom|God Emperor Doom | A Pawn of Doom | chess color=#5dff7a say="Doom moves. You fall." | @ Secret Wars (2015)
mcu:Doctor Doom|Beyonder-Powered Doom | Beyond | switchoff say="Doom has seen enough." | @ Secret Wars (1984)
mcu:Franklin Richards | Let's Pretend | bubbles color=#58b8ff say="Bubbles!" | @ Fantastic Four
mcu:Thor|Rune King Thor | The Cycle Ends | ages color=#9fe8ff say="The cycle ends." | @ Thor (1998), Ragnarok
mcu:Arishem the Judge | Judgement | antimatter color=#ff5a4b | @ Eternals (2021)
mcu:Sersi | Transmutation | transmute | @ Eternals (2021)
games:Bowser|Dreamy Bowser | Bad Dream | dreamfall color=#ff8fe0 say="Sweet dreams! GWAHAHA!" | @ Mario & Luigi: Dream Team
invincible:Angstrom Levy | Every Other You | otherselves color=#5dff9a say="Meet yourself." | @ Invincible
invincible:Green Ghost | Phased Out | vanish color=#5dff7a | @ Invincible
invincible:Darkwing II | The Shadowverse | portal color=#6a4aa8 | @ Invincible

mcu:Doctor Strange|Strange Supreme | Mirror Dimension | kaleidoscope color=#c58bff | @ What If...? (2021)
mcu:Doctor Strange|God of Magic Strange | Mirror Dimension | kaleidoscope color=#ffe08a | @ Doctor Strange (2018)
mcu:Kaecilius | Mirror Dimension | kaleidoscope color=#c98bff | @ Doctor Strange (2016)
mcu:The Ancient One | Folded City | paper color=#ffb347 say="Open your eye." | @ Doctor Strange (2016)
dc:Circe | Beast Spell | whim color=#5dff9a say="Much more honest." | @ Wonder Woman
invincible:Atom Eve | Matter Reshaped | transmute into=candy color=#ff5ca8 word="POOF!" | @ Invincible
toons:Bugs Bunny > Daffy Duck, Elmer Fudd | Duck Amuck | eraser say="Ain't I a stinker?" | @ Duck Amuck (1953)
toons:Mickey Mouse|Sorcerer's Apprentice Mickey | Sorcerer's Apprentice | bubbles color=#8fd0ff | @ Fantasia (1940)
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
games:Sub-Zero | Deep Freeze | shatter kick | @ https://www.gamespot.com/gallery/30-years-of-mortal-kombats-best-and-worst-fatalities/2900-4371/
games:Raiden (MK) | Electrocution | zap color=#a8dcff | @ https://mortalkombat.fandom.com/wiki/Raiden
games:Liu Kang | Dragon Bite | chomp kind=dragon color=#d6452a size=1.15 self | @ https://mortalkombat.fandom.com/wiki/Liu_Kang
games:Liu Kang|Fire God Liu Kang | Double Dragon | chomp kind=dragon color=#ff8a2a size=1.35 | @ https://mortalkombat.fandom.com/wiki/Liu_Kang
games:Johnny Cage | And the Winner Is | rush fists sign color=#8dff6a say="And the winner is..." | @ https://mortalkombat.fandom.com/wiki/Johnny_Cage
games:Kitana | Kiss of Death | puff | @ https://mortalkombat.fandom.com/wiki/Kitana
games:Kitana | Fan Slice | iai neck color=#58b8ff | @ https://mortalkombat.fandom.com/wiki/Kitana
games:Kano | Heart Rip | heart | @ https://mortalkombat.fandom.com/wiki/Kano
games:Kano | Eye Laser | beam from=eyes color=#ff3b2a | @ https://mortalkombat.fandom.com/wiki/Kano
games:Sonya Blade | Kiss of Fire | kiss fire color=#ff5ca8 | @ https://mortalkombat.fandom.com/wiki/Sonya_Blade
games:Jax | Giant Stomp | squash obj=boot size=1.3 self word="STOMP!" | @ https://mortalkombat.fandom.com/wiki/Jax_Briggs
games:Shang Tsung | Soul Steal | souls color=#5dff7a say="Your soul is mine!" | @ https://mortalkombat.fandom.com/wiki/Shang_Tsung
games:Goro | Four-Arm Pull | pieces word="POP!" | @ https://mortalkombat.fandom.com/wiki/Goro
games:Shao Kahn | Hammered Home | plant color=#8d95a3 say="It's official: you suck!" | @ https://mortalkombat.fandom.com/wiki/Shao_Kahn
games:Shao Kahn|General Shao | Spin Cycle | whirl color=#d63a34 word="SPIN CYCLE!" | @ https://mortalkombat.fandom.com/wiki/Shao_Kahn
games:Motaro | Brain Blast | beam color=#5dff7a size=1.1 | @ https://www.shacknews.com/article/137049/fatalities-mortal-kombat-1
games:Kratos | Blades of Chaos | rush color=#ff8a2a through | @ God of War; guest in Mortal Kombat (2011)
games:Spawn | Hellspawn | toasty color=#46ff6a word="HELLFIRE!" | @ Spawn; guest in Mortal Kombat 11
// Guest fighters
actionmovies:T-800 (Terminator 2) | I'll Be Back | shoot say="I'll be back." walk | @ https://www.denofgeek.com/games/mortal-kombat-fatalities/
actionmovies:T-1000 | Liquid Blades | rush color=#c8d2dc through | @ Terminator 2: Judgment Day (1991); guest in Mortal Kombat 1
actionmovies:RoboCop | Thank You for Your Cooperation | shoot say="Thank you for your cooperation." | @ https://attackofthefanboy.com/guides/mortal-kombat-11-aftermath-how-to-do-robocops-fatalities/
actionmovies:John Rambo | Jungle Ambush | airstrike obj=arrow flat | @ First Blood Part II (1985); guest in Mortal Kombat 11
actionmovies:Jungle Hunter Predator | Plasma Caster | shoot one plasma shoulder dots color=#58c8ff | @ https://primagames.com/featured/most-wanted-predator-fatalities-mortal-kombat-x
actionmovies:Xenomorph Queen | Inner Jaw | chomp kind=alien dark self color=#23262e | @ https://alienanthology.fandom.com/wiki/Xenomorph_(Mortal_Kombat)
actionmovies:Conan | What Is Best in Life | greatsword color=#dfe7f2 say="Crush your enemies!" | @ Conan the Barbarian (1982); guest in Mortal Kombat 1
invincible:Omni-Man | The Train | rampage ride=train say="Think!" | @ https://gizmodo.com/omni-man-mortal-kombat-1-invincible-train-fatality-1850985306
dc:Joker | Bang! | bangflag | @ https://www.denofgeek.com/games/mortal-kombat-fatalities/
dc:Peacemaker | Peace at Any Cost | shoot one say="Peace out." | @ Peacemaker; guest in Mortal Kombat 1
dc:Wonder Woman | Lasso of Truth | flail say="Tell the truth: you lost." | @ https://www.gamesradar.com/mortal-kombat-vs-dc-universe-fatalities-and-heroic-brutalities
dc:The Flash (Barry Allen) | Whirlwind Slam | whirl color=#ffd23f | @ https://www.gamesradar.com/mortal-kombat-vs-dc-universe-fatalities-and-heroic-brutalities
dc:The Flash (Wally West) | Infinite Mass Punch | onepunch color=#ffd23f glow=#ff5a4b word="FASTER!" | @ JLA
dc:Green Lantern (Hal Jordan) | Hammer Smash | squash obj=hammer color=#4aff7a size=1.3 pose=fist | @ https://www.gamesradar.com/mortal-kombat-vs-dc-universe-fatalities-and-heroic-brutalities
dc:Green Lantern (John Stewart) | Giant Fist | squash obj=fist color=#4aff7a size=1.2 pose=fist | @ Justice League
dc:Shazam | Ground Slam | piledriver word="SHAZAM!" | @ https://www.gamesradar.com/mortal-kombat-vs-dc-universe-fatalities-and-heroic-brutalities
dc:Catwoman | Nine Lives | claws color=#ffffff glow=#c9b6ff word="MEOW!" | @ https://www.gamesradar.com/mortal-kombat-vs-dc-universe-fatalities-and-heroic-brutalities
dc:Deathstroke | Contract Closed | shoot one | @ https://www.gamesradar.com/mortal-kombat-vs-dc-universe-fatalities-and-heroic-brutalities
dc:Lex Luthor | Missile Lock | airstrike obj=missile pose=point | @ https://www.gamesradar.com/mortal-kombat-vs-dc-universe-fatalities-and-heroic-brutalities
dc:Darkseid | Omega Beams | beam from=eyes color=#ff3b2a size=1.1 coil | @ https://tvtropes.org/pmwiki/pmwiki.php/VIdeoGame/Injustice2

// Super Smash Bros.: Final Smashes
games:Mario | Mario Finale | beam pose=palm color=#ff7a2a size=1.6 coil | @ https://www.mariowiki.com/List_of_Final_Smashes
games:Mario|Cat Mario | Cat Claws | claws color=#ffe45c glow=#ff9a3c word="MEOW!" | @ Super Mario 3D World
games:Mario|Starman Mario | Invincible | rampage ride=spark self color=#ffe45c | @ Super Mario Bros.
games:Mario|Mega Mario | Mega Stomp | squash obj=boot color=#8a5a30 size=1.6 self word="STOMP!" | @ New Super Mario Bros.
games:Luigi | Poltergust G-00 | inhale gear color=#8dffc9 | @ https://www.mariowiki.com/List_of_Final_Smashes
games:Princess Peach | Peach Blossom | lullaby color=#ff8fc8 | @ https://www.mariowiki.com/List_of_Final_Smashes
games:Bowser | Giga Bowser Punch | onepunch size=1.7 color=#ffd23f word="GIGA!" | @ https://www.mariowiki.com/List_of_Final_Smashes
games:Yoshi | Stampede! | rampage ride=yoshis | @ https://www.mariowiki.com/List_of_Final_Smashes
games:Donkey Kong | Jungle Rush | rush fists color=#ffb347 | @ https://www.mariowiki.com/List_of_Final_Smashes
games:Diddy Kong | Hyper Rocketbarrel | rampage ride=barrel self | @ https://www.mariowiki.com/List_of_Final_Smashes
games:Zelda | Triforce of Wisdom | launch color=#ffe45c | @ https://www.ssbwiki.com/Triforce_of_Wisdom
games:Zelda|Sheik (Princess Zelda) | Sheikah Dance | rush black color=#ffffff through | @ https://www.ssbwiki.com/Sheikah_Dance
games:Ganondorf | Ganon, the Demon King | rampage ride=boar | @ https://www.ssbwiki.com/Ganon,_The_Demon_King
games:Samus Aran | Zero Laser | beam pose=palm color=#58c8ff size=1.7 long | @ https://www.ssbwiki.com/Zero_Laser
games:Kirby | Ultra Sword | greatsword color=#ffe45c whole | @ https://www.ssbwiki.com/Ultra_Sword
games:King Dedede | Dede-Rush | plant color=#d8a45a word="DEDEDE!" | @ https://www.ssbwiki.com/Dede-Rush
games:Meta Knight | Galaxia Darkness | iai color=#ffd23f say="Fight me!" | @ https://www.ssbwiki.com/Galaxia_Darkness
games:Charizard | Triple Finish | beam from=mouth color=#ff7a2a size=1.4 | @ https://www.ssbwiki.com/Triple_Finish
pokemon:Charizard | Triple Finish | beam from=mouth color=#ff7a2a size=1.4 | @ https://www.ssbwiki.com/Triple_Finish
pokemon:Squirtle | Triple Finish | beam from=mouth color=#58b8ff size=1.2 say="Squirtle!" | @ https://www.ssbwiki.com/Triple_Finish
pokemon:Ivysaur | Triple Finish | beam from=mouth color=#8dff6a size=1.2 | @ https://www.ssbwiki.com/Triple_Finish
games:Mewtwo | Psystrike | launch color=#c98bff | @ https://www.ssbwiki.com/Psystrike
pokemon:Mewtwo | Psystrike | launch color=#c98bff | @ https://www.ssbwiki.com/Psystrike
games:Jigglypuff | Puff Up | puff size=2 word="PUFF!" | @ https://www.ssbwiki.com/Puff_Up
pokemon:Jigglypuff | Puff Up | puff size=2 word="PUFF!" | @ https://www.ssbwiki.com/Puff_Up
games:Fox McCloud | Team Star Fox | airstrike obj=laser ships color=#5dff7a | @ https://www.ssbwiki.com/Team_Star_Fox
games:Falco Lombardi | Team Star Fox | airstrike obj=laser ships color=#58b8ff | @ https://www.ssbwiki.com/Team_Star_Fox
games:Captain Falcon | Blue Falcon | rampage ride=car color=#2a5ad0 say="Come on! Blue Falcon!" | @ https://www.ssbwiki.com/Blue_Falcon
games:Ness | PK Starstorm | airstrike obj=star say="PK Starstorm!" | @ https://www.ssbwiki.com/PK_Starstorm
games:Marth | Critical Hit | iai color=#bfe9ff cuts=1 | @ https://www.ssbwiki.com/Critical_Hit
games:Sonic the Hedgehog|Super Sonic | Super Sonic | rampage ride=spark self color=#ffe45c | @ https://www.ssbwiki.com/Super_Sonic
games:Solid Snake | Covering Fire | airstrike obj=missile pose=point | @ https://www.ssbwiki.com/Covering_Fire
games:Pac-Man | Super Pac-Man | chomp kind=pac size=1.4 self word="WAKA!" | @ https://www.ssbwiki.com/Super_Pac-Man
games:Mega Man | Mega Legends | beam pose=palm color=#58c8ff size=1.6 long | @ https://www.ssbwiki.com/Mega_Legends
games:Ken Masters | Shinryuken | toasty color=#ff8a2a word="SHINRYUKEN!" | @ https://www.ssbwiki.com/Shinryuken
games:Cloud Strife | Omnislash | rush color=#8dffb0 air | @ https://www.ssbwiki.com/Omnislash
games:Sephiroth | Supernova | squash obj=meteor size=1.7 color=#ff8a2a pose=lift | @ https://www.ssbwiki.com/Supernova
games:Bayonetta | Infernal Climax | chomp kind=venom size=1.4 color=#4a1f5a | @ https://www.ssbwiki.com/Infernal_Climax
games:Sora | Sealing the Keyhole | beam pose=point color=#bfe9ff coil say="Light!" | @ https://www.ssbwiki.com/Sealing_the_Keyhole
games:Steve | House of Boom | house kind=tnt | @ https://www.ssbwiki.com/House_of_Boom
games:Isabelle | Dream Town Hall | house color=#ffcf6a | @ https://www.ssbwiki.com/Dream_Town_Hall
games:Wario | Wario-Man | rush fists color=#ffe45c | @ https://www.ssbwiki.com/Wario-Man

// More games
games:Akuma | Raging Demon | rush black fists sign | @ https://giantbomb.com/shun-goku-satsu/3015-9040/
games:Ryu|Evil Ryu | Raging Demon | rush black fists sign | @ https://giantbomb.com/shun-goku-satsu/3015-9040/
games:Chun-Li | Lightning Legs | rush fists kick color=#58b8ff | @ Street Fighter II
games:M. Bison | Psycho Crusher | rampage ride=spark self color=#a65cff | @ Street Fighter II
games:Guile | Flash Kick | onepunch kick color=#ffe45c word="FLASH KICK!" | @ Street Fighter II
games:Cammy | Cannon Drill | rush fists kick through color=#8dffb0 | @ Super Street Fighter II
games:Zangief | Final Atomic Buster | piledriver | @ https://streetfighter.fandom.com/wiki/Final_Atomic_Buster
games:Dhalsim | Yoga Inferno | toasty color=#ff9a3c word="YOGA!" | @ Street Fighter
games:Sagat | Tiger Uppercut | onepunch color=#ffb347 word="TIGER!" | @ Street Fighter
games:Blanka | Electric Thunder | zap color=#8dff6a | @ Street Fighter II
games:Sakura Kasugano | Shinku Hadouken | beam pose=palm color=#8fd0ff say="Hadouken!" | @ Street Fighter Alpha 2
games:Heihachi Mishima | Off the Cliff | pit | @ Tekken 2
games:Jin Kazama | Electric Uppercut | onepunch color=#8fd0ff glow=#58b8ff word="ELECTRIC!" | @ Tekken 3
games:Tifa Lockhart | Final Heaven | onepunch glow=#58c8ff color=#8fd0ff word="FINAL HEAVEN!" | @ Final Fantasy VII
games:Aerith Gainsborough | Great Gospel | lullaby color=#8dffb0 | @ Final Fantasy VII
games:Doomguy | Glory Kill | pieces word="RIP & TEAR!" | @ Doom (2016)
games:Duke Nukem | Hail to the King | squash obj=boot size=1.2 say="Hail to the king, baby." | @ Duke Nukem 3D
games:Creeper | Sssss... | fuse color=#5dff7a say="Sssssss..." | @ Minecraft
games:Tracer | Pulse Bomb | bomb color=#58c8ff say="Bombs away!" | @ Overwatch
games:Reinhardt | Hammer Down | plant color=#c8d2dc say="Hammer down!" | @ Overwatch
games:Winston | Primal Rage | flail | @ Overwatch
games:Widowmaker | One Shot | shoot one dots color=#ff3b2a say="One shot, one kill." | @ Overwatch
games:Jinx | Super Mega Death Rocket | bomb fly color=#ff5ca8 size=1.4 | @ League of Legends
games:Ezreal | Trueshot Barrage | beam pose=palm color=#ffe45c size=1.6 | @ League of Legends
games:Arthas Menethil | Frostmourne Hungers | souls color=#8fd0ff close say="Frostmourne hungers." | @ Warcraft III
games:Illidan Stormrage | You Are Not Prepared | rush through color=#8dff6a say="You are not prepared!" | @ World of Warcraft: The Burning Crusade
games:Thrall | For the Horde | mjolnir | @ Warcraft
games:Ezio Auditore | Hidden Blade | stare color=#dfe7f2 say="Requiescat in pace." | @ Assassin's Creed II
games:Altaïr | Leap of Faith | highground color=#dfe7f2 say="Nothing is true..." | @ Assassin's Creed
games:GLaDOS | Neurotoxin | curse color=#8dff6a say="The cake is a lie." | @ Portal
games:Chell | Portal Drop | portal color=#ff9a2e | @ Portal
games:Gordon Freeman | Crowbar | plant color=#d63a34 word="CLANG!" | @ Half-Life
games:Tom Nook | Final Notice | house color=#8dbf5a say="About that loan..." | @ Animal Crossing
games:Crash Bandicoot | Death Tornado Spin | whirl color=#ff8a2a | @ Crash Bandicoot: Warped
games:Tails | Magic Hand | squash obj=fist size=1 | @ Sonic Battle
games:Knuckles | Knuckle Sandwich | onepunch color=#ff5a4b word="KNUCKLES!" | @ Sonic the Hedgehog 3
games:Shadow the Hedgehog | Chaos Control | iai color=#ff5a4b say="Chaos control!" | @ Sonic Adventure 2
games:Amy Rose | Piko Piko Hammer | plant color=#ff5a4b word="PIKO!" | @ Sonic CD
games:Dr. Eggman | Rocket Barrage | airstrike obj=missile pose=point | @ Sonic the Hedgehog
games:Wreck-It Ralph | I'm Gonna Wreck It | plant color=#ffd9b0 say="I'm gonna wreck it!" | @ Wreck-It Ralph (2012)
games:Dante | Jackpot | shoot one color=#ff5a4b say="Jackpot!" | @ Devil May Cry 3
games:Dovahkiin | Fus Ro Dah | launch color=#8fd0ff say="FUS RO DAH!" | @ The Elder Scrolls V: Skyrim
games:Alduin | World-Eater | chomp kind=dragon color=#3a3a46 size=1.4 self | @ The Elder Scrolls V: Skyrim
games:Spyro | Flame Breath | beam from=mouth color=#ff9a3c | @ Spyro the Dragon
games:Marcus Fenix | Chainsaw Bayonet | greatsword color=#ffb347 | @ Gears of War
games:Raiden | Blade Mode | iai cuts=1 color=#ff5a4b | @ Metal Gear Rising: Revengeance
games:Pyramid Head | Great Knife | greatsword color=#a0a0a8 | @ Silent Hill 2
games:Agent 47 | Silent Assassin | stare color=#d63a34 say="Names are for friends." | @ Hitman
games:Commander Shepard | I Should Go | shoot say="I should go." walk | @ Mass Effect
games:Sarah Kerrigan | Queen of Blades | claws color=#d8c08a glow=#a65cff | @ StarCraft
games:Winston|Primal Rage Winston | Primal Rage | flail | @ Overwatch

// Marvel
mcu:Hulk | Hulk Smash | flail say="Hulk smash!" | @ The Avengers (2012)
mcu:Smart Hulk | Thunderclap | onepunch color=#8dff6a word="SMASH!" | @ Avengers: Endgame (2019)
mcu:Red Hulk | Hulk Smash | flail | @ Captain America: Brave New World (2025)
mcu:Thanos | Titan's Grip | choke hand | @ Avengers: Infinity War (2018)
mcu:Black Widow | Widow's Bite | zap color=#58c8ff | @ Black Widow (2021)
mcu:Hawkeye | I See Better From a Distance | shoot one color=#a65cff | @ The Avengers (2012)
mcu:Captain Marvel | Photon Blast | beam pose=palm color=#ffd25a size=1.4 | @ Captain Marvel (2019)
mcu:Scarlet Witch | No More | dust palm color=#ff5a6a say="You took everything from me." | @ House of M; Avengers: Endgame (2019)
mcu:Vision | Solar Beam | beam from=eyes color=#ffe45c | @ Avengers: Age of Ultron (2015)
mcu:Ant-Man | Giant-Man Stomp | squash obj=boot size=1.7 color=#8a2a2a self | @ Captain America: Civil War (2016)
mcu:War Machine | Boom. You Looking for This? | airstrike obj=bullet flat | @ Avengers: Age of Ultron (2015)
mcu:Winter Soldier | Metal Arm | choke hand | @ Captain America: The Winter Soldier (2014)
mcu:Star-Lord | Dance-Off | lullaby color=#ffb347 say="Dance-off, bro!" | @ Guardians of the Galaxy (2014)
mcu:Drax | Heart Out | heart | @ Guardians of the Galaxy
mcu:Groot | We Are Groot | launch color=#8dbf5a say="I am Groot." | @ Guardians of the Galaxy (2014)
mcu:Rocket | Big Gun | bomb fly size=1.4 color=#ff9a3c say="Oh... yeah." | @ Guardians of the Galaxy (2014)
mcu:Yondu | Whistle | rush color=#ff5a4b through say="*whistles*" | @ Guardians of the Galaxy (2014)
mcu:Loki | Glorious Purpose | iai color=#5dff9a say="Kneel." | @ The Avengers (2012)
mcu:Odin | Banished | portal color=#ffd23f say="I cast you out!" | @ Thor (2011)
mcu:Zeus | Thunderbolt | zap sky color=#ffe45c say="Flick!" | @ Thor: Love and Thunder (2022)
mcu:Ultron | No Strings on Me | launch color=#ff5a4b say="There are no strings on me." | @ Avengers: Age of Ultron (2015)
mcu:Kang the Conqueror | Erased | dust palm color=#58c8ff | @ Ant-Man and the Wasp: Quantumania (2023)
mcu:Green Goblin | Pumpkin Bomb | bomb color=#ff8a2a say="Out, am I?" | @ Spider-Man (2002)
mcu:Doc Ock | Four Arms | pieces word="HELLO, PETER!" | @ Spider-Man: No Way Home (2021)
mcu:Electro | Overload | zap sky color=#ffe45c | @ Spider-Man
mcu:Mysterio | Illusion | curse color=#8dffb0 say="People will believe anything." | @ Spider-Man: Far From Home (2019)
mcu:Venom | We Are Venom | chomp kind=venom color=#1c1c26 self say="We are Venom." | @ Venom (2018)
mcu:Carnage | Maximum Carnage | chomp kind=venom color=#c0282a self | @ Venom: Let There Be Carnage (2021)
mcu:Miles Morales | Venom Blast | zap color=#ffe45c say="Hey." | @ Spider-Man: Into the Spider-Verse (2018)
mcu:Ghost Rider (Johnny Blaze) | Penance Stare | stare fire color=#ff8a2a say="Look into my eyes." | @ Ghost Rider (2007)
mcu:The Punisher|Cosmic Ghost Rider | Penance Stare | stare fire color=#58c8ff say="Look into my eyes." | @ Thanos (2016)
mcu:Phil Coulson|Ghost Rider (Phil Coulson) | Penance Stare | stare fire color=#ff8a2a say="Look into my eyes." | @ Ghost Rider
mcu:Hawkeye|Damnation Ghost Rider | Penance Stare | stare fire color=#ff8a2a | @ Doctor Strange: Damnation
mcu:Black Panther|Damnation Ghost Rider | Penance Stare | stare fire color=#ff8a2a | @ Doctor Strange: Damnation
mcu:Captain Marvel|Damnation Ghost Rider | Penance Stare | stare fire color=#ff8a2a | @ Doctor Strange: Damnation
mcu:Ultron|Infinity Ultron | The Snap | dust stones color=#ff5a4b | @ What If...? (2021)
mcu:The Punisher | Punished | shoot walk | @ The Punisher
mcu:Daredevil | Billy Club Combo | rush fists color=#ff5a4b | @ Daredevil (2015)
mcu:Iron Fist | The Iron Fist | onepunch glow=#ffd23f color=#ffd23f word="IRON FIST!" | @ Iron Fist (2017)
mcu:Shang-Chi | Ten Rings | beam pose=palm color=#ffb347 coil | @ Shang-Chi and the Legend of the Ten Rings (2021)
mcu:Moon Knight | Fist of Khonshu | iai color=#ffffff | @ Moon Knight (2022)
mcu:Killmonger | Is This Your King? | pit say="Is this your king?" | @ Black Panther (2018)
mcu:Okoye | Spear of the Dora Milaje | rush through color=#ffd23f | @ Black Panther (2018)
mcu:Professor X | Mind Off | curse color=#8fd0ff say="Sleep." | @ X-Men
mcu:Cassandra Nova | Head Games | curse color=#ff8fc8 | @ Deadpool & Wolverine (2024)
mcu:Jean Grey | Phoenix Rising | dust palm color=#ff8a2a | @ X-Men: The Last Stand (2006)
mcu:Cyclops | Optic Blast | beam from=eyes color=#ff3b2a size=1.5 | @ X-Men
mcu:Rogue | Power Drain | souls close color=#8dff9a say="Sorry, sugah." | @ X-Men
mcu:Nightcrawler | Bamf! | rush black color=#a65cff through | @ X2 (2003)
mcu:Gambit | 52 Pick-Up | airstrike obj=card flat color=#ff5ca8 | @ X-Men
mcu:Magneto | Metal Storm | airstrike obj=bullet flat say="You homo sapiens and your guns." | @ X-Men (2000)
mcu:Colossus | Fastball | piledriver | @ X-Men
mcu:Juggernaut | I'm the Juggernaut | rampage ride=spark self color=#d63a34 word="CRASH!" | @ X-Men: The Last Stand (2006)
mcu:Sabretooth | Feral Fury | claws color=#f4e8c8 | @ X-Men
mcu:Human Torch | Flame On | toasty color=#ff8a2a word="FLAME ON!" | @ Fantastic Four (2005)
mcu:The Thing | It's Clobberin' Time | onepunch color=#ffb347 say="It's clobberin' time!" | @ Fantastic Four (2005)
mcu:Mister Fantastic | Long Arm | squash obj=fist color=#3f7ae0 size=1.1 | @ Fantastic Four
mcu:Silver Surfer | Power Cosmic | beam pose=palm color=#dfe7f2 size=1.5 | @ Fantastic Four: Rise of the Silver Surfer (2007)
mcu:Galactus | Dinner Time | inhale color=#c98bff word="BURP!" | @ Fantastic Four
mcu:Doctor Doom | Doom Is Supreme | choke color=#5dff7a say="Kneel before Doom." | @ Fantastic Four
mcu:Knull | God of the Abyss | chomp kind=venom color=#15151c size=1.5 | @ King in Black
mcu:Gorr the God Butcher | God Butcher | greatsword color=#2a2a34 say="All gods must die." | @ Thor: Love and Thunder (2022)
mcu:Blade | Daywalker | iai color=#dfe7f2 | @ Blade (1998)
mcu:Agatha Harkness | Power Drain | souls close color=#a65cff | @ WandaVision (2021)
mcu:Sentry | The Bob Special | pieces word="RIP!" | @ Siege
mcu:Kingpin | Car Door | squash obj=piano size=1.1 say="Rabbit in a snowstorm." | @ Daredevil (2015)
mcu:Bullseye | Never Miss | shoot one color=#ffffff say="I never miss." | @ Daredevil
mcu:Mantis | Sleep | lullaby color=#8dffb0 say="Sleep." | @ Guardians of the Galaxy Vol. 2 (2017)
mcu:Ebony Maw | Rejoice | choke color=#c9d2dc say="Rejoice!" | @ Avengers: Infinity War (2018)
mcu:Cull Obsidian | Hammer Time | plant color=#6a6a74 | @ Avengers: Infinity War (2018)

// DC
dc:Batman|The Batman Who Laughs | Ha Ha Ha | bangflag say="Ha ha ha!" | @ Dark Nights: Metal
dc:Supergirl (Kara Zor-El) | Heat Vision | beam from=eyes color=#ff5a4b size=1.2 | @ https://tvtropes.org/pmwiki/pmwiki.php/VIdeoGame/Injustice2
dc:Aquaman | Call of the Deep | rampage ride=wave | @ https://tvtropes.org/pmwiki/pmwiki.php/VIdeoGame/Injustice2
dc:Black Adam | Lightning | zap sky color=#ffe45c say="Shazam." | @ Black Adam (2022)
dc:Harley Quinn | Batter Up | squash obj=hammer color=#ff5ca8 size=1.1 word="POW!" | @ Batman: The Animated Series
dc:Bane | I Will Break You | piledriver word="CRACK!" | @ Knightfall
dc:Mr. Freeze | Ice to See You | shatter kick say="Ice to see you!" | @ Batman & Robin (1997)
dc:Captain Cold | Cold Gun | shatter shot | @ The Flash
dc:Killer Frost | Frozen Kiss | shatter kick | @ Justice League
dc:Poison Ivy | Poison Kiss | kiss color=#5dbf5a | @ Batman: The Animated Series
dc:Scarecrow | Fear Toxin | curse color=#8dbf5a say="What are you afraid of?" | @ Batman Begins (2005)
dc:Black Canary | Canary Cry | beam from=mouth color=#ffffff | @ Justice League Unlimited
dc:Cyborg | Booyah | beam pose=palm color=#8fd0ff size=1.4 say="Booyah!" | @ Teen Titans (2003)
dc:Raven | Azarath Metrion Zinthos | souls color=#8d6bff say="Azarath Metrion Zinthos!" | @ Teen Titans (2003)
dc:Starfire | Starbolts | airstrike obj=star color=#8dff6a fly | @ Teen Titans (2003)
dc:Doomsday | Death of Superman | onepunch color=#c9d2dc word="DOOM!" | @ Superman (1992) #75
dc:General Zod | Kneel Before Zod | beam from=eyes color=#ff3b2a say="Kneel before Zod!" | @ Superman II (1980)
dc:Reverse-Flash (Eobard Thawne) | It Was Me, Barry | heart | @ The Flash (2014)
dc:Zatanna | Raeppasid | vanish color=#c98bff say="Raeppasid!" | @ DC Comics
dc:Lobo | The Main Man | rampage ride=car color=#3a3a46 self | @ DC Comics
dc:King Shark | Nom Nom | chomp kind=plain color=#7a94a8 self say="Nom nom!" | @ The Suicide Squad (2021)
dc:Killer Croc | Feeding Time | chomp kind=plain color=#5a7a4a self | @ Batman
dc:Nightwing | Flying Grayson | rush fists color=#58b8ff air | @ DC Comics
dc:Swamp Thing | The Green | launch color=#6dbf4a | @ Swamp Thing

// Star Wars
starwars:Emperor Palpatine | Unlimited Power | zap color=#c9b6ff say="Unlimited power!" | @ Revenge of the Sith (2005)
starwars:Mace Windu | This Party's Over | iai neck color=#a65cff say="This party's over." | @ Attack of the Clones (2002)
starwars:Anakin Skywalker | Crossed Blades | iai color=#58b8ff neck | @ Revenge of the Sith (2005)
starwars:Kylo Ren | Ceiling Saber | rush color=#ff4b4b | @ The Last Jedi (2017)
starwars:Rey | Scavenger's Strike | rush color=#58b8ff through | @ The Force Awakens (2015)
starwars:Yoda | Size Matters Not | launch color=#8dff6a say="Size matters not." | @ The Empire Strikes Back (1980)
starwars:Count Dooku | Sith Lightning | zap color=#9fb8ff | @ Attack of the Clones (2002)
starwars:General Grievous | Four Sabers | whirl color=#58c8ff word="COUGH!" | @ Revenge of the Sith (2005)
starwars:Ahsoka Tano | I Am No Jedi | iai cuts=1 color=#f4f6ff say="I am no Jedi." | @ Star Wars Rebels
starwars:Han Solo | Shot First | shoot one color=#ff5a4b say="Sorry about the mess." | @ Star Wars (1977)
starwars:Chewbacca | Let the Wookiee Win | pieces word="RRAAARGH!" | @ Star Wars (1977)
starwars:Boba Fett | As You Wish | airstrike obj=missile fly say="As you wish." | @ The Empire Strikes Back (1980)
starwars:Jango Fett | Rocket Launch | bomb fly color=#ff9a3c | @ Attack of the Clones (2002)
starwars:The Mandalorian | Whistling Birds | airstrike obj=missile flat say="This is the Way." | @ The Mandalorian (2019)
starwars:Moff Gideon | Darksaber | iai color=#f4f6ff | @ The Mandalorian (2020)
starwars:Jabba the Hutt | The Trap Door | pit say="Bo shuda!" | @ Return of the Jedi (1983)
starwars:Rancor | Snack Time | chomp kind=plain color=#7a6248 self size=1.2 | @ Return of the Jedi (1983)
starwars:Wicket | Log Trap | squash obj=hammer color=#8a5a30 size=1.2 say="Yub nub!" | @ Return of the Jedi (1983)
starwars:Grand Moff Tarkin | Fire When Ready | beam pose=point color=#5dff7a size=1.8 say="You may fire when ready." | @ Star Wars (1977)
starwars:Darth Nihilus | Force Drain | souls color=#c0282a | @ Knights of the Old Republic II
starwars:Starkiller | Force Repulse | launch color=#8fd0ff | @ The Force Unleashed
starwars:Grogu | Little Hand | choke color=#8dffb0 | @ The Mandalorian (2019)
starwars:Stormtrooper | Finally Hit Something | airstrike obj=laser flat color=#ff5a4b say="I hit something!" | @ Star Wars
starwars:C-3PO | We're Doomed | squash obj=anvil say="Oh, my!" | @ Star Wars
starwars:R2-D2 | Zap | zap color=#8fd0ff say="Beep boop!" | @ Star Wars

// The Lord of the Rings
lotr:Aragorn | For Frodo | iai neck color=#dfe7f2 say="For Frodo." | @ The Return of the King (2003)
lotr:Legolas | Down the Trunk | airstrike obj=arrow flat | @ The Return of the King (2003)
lotr:Gimli | That Still Counts as One | plant color=#c8d2dc say="Never toss a dwarf!" | @ The Return of the King (2003)
lotr:Éowyn | Shieldmaiden | iai color=#dfe7f2 | @ The Return of the King (2003)
lotr:Bard the Bowman | The Bowman | shoot one color=#2a2a34 | @ The Hobbit
lotr:Samwise Gamgee | Frying Pan | onepunch word="CLANG!" color=#c9d2dc | @ The Fellowship of the Ring (2001)
lotr:Bilbo Baggins | Vanishing Act | rush black color=#ffd23f | @ The Hobbit
lotr:Saruman | Staff Duel | launch color=#ffffff | @ The Fellowship of the Ring (2001)
lotr:Galadriel | Beautiful and Terrible | beam pose=palm color=#8dffe0 size=1.5 | @ The Fellowship of the Ring (2001)
lotr:Sauron | Sweep of the Mace | launch color=#ff8a2a | @ The Fellowship of the Ring (2001)
lotr:Witch-king of Angmar | Hour of the Witch-king | choke hand | @ The Return of the King (2003)
lotr:Durin's Bane | Whip of Fire | toasty color=#ff8a2a word="SHADOW & FLAME!" | @ The Fellowship of the Ring (2001)
lotr:Smaug | I Am Fire | beam from=mouth color=#ff8a2a size=1.8 say="I am fire! I am death!" | @ The Hobbit: The Desolation of Smaug (2013)
lotr:Shelob | Web Wrap | webbed | @ The Return of the King (2003)
lotr:Treebeard | Last March of the Ents | squash obj=boot color=#6a4a2a size=1.6 self | @ The Two Towers (2002)
lotr:Théoden | Ride of the Rohirrim | rampage ride=horse self say="Death!" | @ The Return of the King (2003)
lotr:Morgoth (Melkor) | Grond | squash obj=hammer color=#2a2a34 size=1.7 word="GROND!" | @ The Silmarillion
lotr:Ungoliant | Unlight | inhale color=#5a3a7a word="GULP!" | @ The Silmarillion

// Harry Potter
harrypotter:Lord Voldemort | Avada Kedavra | beam pose=point color=#46ff6a say="Avada Kedavra!" | @ Goblet of Fire (2005)
harrypotter:Hermione Granger | Petrificus Totalus | shatter shot say="Petrificus Totalus!" | @ Philosopher's Stone (2001)
harrypotter:Severus Snape | Sectumsempra | rush color=#ffffff say="Sectumsempra!" through | @ Half-Blood Prince (2009)
harrypotter:Albus Dumbledore | Firestorm | toasty color=#ff9a3c word="PARTIS TEMPORUS!" | @ Half-Blood Prince (2009)
harrypotter:Bellatrix Lestrange | Avada Kedavra | beam pose=point color=#46ff6a say="Avada Kedavra!" | @ Deathly Hallows - Part 1 (2010)
harrypotter:Molly Weasley > Bellatrix Lestrange | Not My Daughter | dust palm color=#ff8a2a say="Not my daughter!" | @ Deathly Hallows - Part 2 (2011)
harrypotter:Neville Longbottom > Nagini | Sword of Gryffindor | iai neck color=#dfe7f2 | @ Deathly Hallows - Part 2 (2011)
harrypotter:Neville Longbottom | Sword of Gryffindor | iai color=#dfe7f2 | @ Deathly Hallows - Part 2 (2011)
harrypotter:Draco Malfoy | My Father Will Hear | curse color=#8dff6a say="My father will hear about this!" | @ Harry Potter
harrypotter:Dementor | Dementor's Kiss | souls close color=#9fb4d0 | @ Prisoner of Azkaban (2004)
harrypotter:Basilisk | Deadly Gaze | stare color=#ffe45c | @ Chamber of Secrets (2002)
harrypotter:Dobby | Free Elf | launch color=#c9b6ff say="Dobby is a free elf!" | @ Deathly Hallows - Part 1 (2010)
harrypotter:Rubeus Hagrid | Yer a Goner | plant color=#ff8fc8 say="Yer a goner, 'Arry!" | @ Harry Potter
harrypotter:Hungarian Horntail | Horntail Fire | beam from=mouth color=#ff8a2a size=1.6 | @ Goblet of Fire (2005)
harrypotter:Peeves | Piano Drop | squash obj=piano | @ Harry Potter

// Action movies
actionmovies:The Bride (Beatrix Kiddo) | Five Point Palm | fivepoint | @ Kill Bill: Vol. 2 (2004)
actionmovies:Leonidas | This Is Sparta | pit say="This is Sparta!" | @ 300 (2006)
actionmovies:John Wick | Yeah, I'm Back | shoot walk say="Yeah. I'm thinking I'm back." | @ John Wick (2014)
actionmovies:Imhotep | Life Drain | souls close color=#d8a45a | @ The Mummy (1999)
actionmovies:Pennywise | You'll Float Too | chomp kind=plain color=#f4f1e8 self say="You'll float too!" | @ It (2017)
actionmovies:Maximus Decimus Meridius | Are You Not Entertained? | iai cuts=1 neck color=#dfe7f2 say="Are you not entertained?" | @ Gladiator (2000)
actionmovies:Achilles | Is There No One Else? | champion | @ (GMAN) Troy (2004), against Boagrius in the opening
actionmovies:Jason Bourne | Treadstone | flurry | @ (GMAN) The Bourne Identity (2002)
actionmovies:William Wallace | Freedom | greatsword color=#dfe7f2 say="FREEDOM!" | @ Braveheart (1995)
actionmovies:Connor MacLeod | There Can Be Only One | iai neck color=#8fd0ff say="There can be only one!" | @ Highlander (1986)
actionmovies:John McClane | Yippee-Ki-Yay | shoot say="Yippee-ki-yay!" | @ Die Hard (1988)
actionmovies:Dutch Schaefer | Get to the Chopper | bomb say="Get to the chopper!" | @ Predator (1987)
actionmovies:Ellen Ripley | Power Loader | squash obj=fist color=#e8b53a size=1.1 say="Get away from her!" | @ Aliens (1986)
actionmovies:Agent Smith | Mister Anderson | rush fists color=#5dff7a say="Goodbye, Mr. Anderson." | @ The Matrix (1999)
actionmovies:Trinity | Dodge This | shoot one say="Dodge this." | @ The Matrix (1999)
actionmovies:Morpheus | Free Your Mind | rush fists kick color=#8dffb0 say="Stop trying to hit me and hit me!" | @ The Matrix (1999)
actionmovies:Lee | One-Inch Punch | onepunch color=#ffe45c word="WATAAA!" | @ Enter the Dragon (1973)
actionmovies:Jack Sparrow | Captain Jack Sparrow | shoot one say="You will always remember this day..." | @ Pirates of the Caribbean (2003)
actionmovies:Hellboy | Right Hand of Doom | onepunch size=1.3 color=#ff5a4b word="DOOM!" | @ Hellboy (2004)
actionmovies:O-Ren Ishii | House of Blue Leaves | iai neck color=#dfe7f2 | @ Kill Bill: Vol. 1 (2003)
actionmovies:Bryan Mills | Particular Set of Skills | rush fists say="I will find you." | @ Taken (2008)
actionmovies:Max Rockatansky | Fury Road | rampage ride=truck color=#5a4a3a | @ Mad Max: Fury Road (2015)
actionmovies:Immortan Joe | Witness Me | rampage ride=truck color=#8d95a3 say="Witness!" | @ Mad Max: Fury Road (2015)
actionmovies:White Witch (Jadis) | Ice Statue | icestatue | @ (GMAN) ice statues; The Lion, the Witch and the Wardrobe (2005) has stone ones
toons:Elsa | Ice Cage | icecage | @ (GMAN) a stomp, a cage of ice spikes, and she walks away; Frozen (2013)
actionmovies:Frankenstein's Monster | It's Alive | piledriver | @ Frankenstein (1931)

// Anime
anime:Saitama | Serious Punch | onepunch size=1.2 color=#ffffff word="SERIOUS PUNCH!" say="OK." | @ https://www.ranker.com/list/instant-finish-anime-techniques/anna-lindwasser
anime:Beerus | Hakai | dust palm color=#c98bff say="Hakai." | @ https://www.ranker.com/list/instant-finish-anime-techniques/anna-lindwasser
anime:Satoru Gojo | Hollow Purple | beam pose=point color=#a65cff size=1.7 say="Hollow Purple." | @ Jujutsu Kaisen
anime:Frieza | Death Ball | squash obj=ball color=#ff5a2a size=1.8 pose=point | @ Dragon Ball Z
anime:Vegeta | Final Flash | beam pose=palm color=#ffe45c size=1.6 say="Final Flash!" | @ https://tvtropes.org/pmwiki/pmwiki.php/Main/Fatality
anime:Cell | Absorption | inhale color=#8dbf5a word="PERFECT!" | @ Dragon Ball Z
anime:Majin Buu | Turn to Candy | candy color=#ff8fc8 say="Turn into candy!" | @ Dragon Ball Z
anime:Piccolo | Special Beam Cannon | beam pose=point color=#ffe45c coil size=.7 long say="Special Beam Cannon!" | @ Dragon Ball Z
anime:Krillin | Destructo Disc | iai neck color=#ffe45c say="Destructo Disc!" | @ Dragon Ball Z
anime:Future Trunks | Sword Shower | rush color=#dfe7f2 through | @ https://tvtropes.org/pmwiki/pmwiki.php/Main/Fatality
anime:Gohan | Father-Son Kamehameha | beam pose=palm color=#58c8ff size=1.7 say="Kamehamehaaa!" | @ Dragon Ball Z
anime:Broly | Eraser Cannon | bomb fly color=#8dff6a size=1.4 say="Kakarot!" | @ Broly: The Legendary Super Saiyan (1993)
anime:Master Roshi | Original Kamehameha | beam pose=palm color=#8fd0ff size=1.3 say="Kamehameha!" | @ Dragon Ball
anime:Goku Black | Holy Light Grenade | rush color=#ff8fc8 through | @ Dragon Ball Super
anime:Jiren | Power Impact | onepunch color=#ff5a4b glow=#ff5a4b | @ Dragon Ball Super
anime:Hit | Time-Skip | rush black fists color=#a65cff | @ Dragon Ball Super
anime:Android 18 | Arm Breaker | rush fists kick color=#ffb8dc | @ Dragon Ball Z
anime:Ichigo Kurosaki | Getsuga Tenshō | beam pose=palm color=#58b8ff size=1.4 say="Getsuga Tenshō!" | @ Bleach
anime:Tobi (Obito Uchiha) | Kamui | portal color=#ff5a4b say="Kamui." | @ Naruto Shippuden

// Invincible
invincible:Invincible | Think, Mark | rush fists color=#ffe45c air | @ Invincible
invincible:Conquest | Conquest | pieces word="CRUNCH!" | @ Invincible
invincible:Battle Beast | Worthy Foe | plant color=#c9d2dc | @ Invincible
invincible:Rex Splode | Boom | bomb color=#ff8a2a say="Boom, baby!" | @ Invincible

// Cartoons
toons:Popeye | Spinach Punch | onepunch size=1.5 say="I'm strong to the finich!" word="TOOT TOOT!" | @ Popeye the Sailor
toons:Wile E. Coyote | ACME Special | squash obj=anvil size=1.4 | @ Looney Tunes
toons:Road Runner | Beep Beep | rampage ride=truck say="Beep beep!" | @ Looney Tunes
toons:Yosemite Sam | Varmint | house kind=tnt say="Say your prayers, varmint!" | @ Looney Tunes
toons:Marvin the Martian | Earth-Shattering Kaboom | dust palm color=#8dff6a say="Where's the kaboom?" | @ Looney Tunes
toons:Tasmanian Devil | Taz Tornado | whirl color=#8a5a30 | @ Looney Tunes
toons:Daffy Duck | Piano Drop | squash obj=piano say="You're despicable!" | @ Looney Tunes
toons:Tom | Frying Pan | onepunch word="CLONK!" color=#c9d2dc | @ Tom and Jerry
toons:Jerry | Dynamite | bomb color=#ff8a2a | @ Tom and Jerry
toons:Scar | Long Live the King | pit say="Long live the king." | @ The Lion King (1994)
toons:Maleficent | Dragon Form | beam from=mouth color=#8dff6a size=1.6 | @ Sleeping Beauty (1959)
toons:Ursula | Poor Unfortunate Soul | souls color=#ffe45c say="Poor unfortunate soul!" | @ The Little Mermaid (1989)
toons:Genie | Phenomenal Cosmic Power | squash obj=fist color=#58b8ff size=1.6 | @ Aladdin (1992)
toons:Hercules | Zero to Hero | orbit say="Say hi to the stars!" | @ Hercules (1997)
toons:Hades | Name Is Hades | toasty color=#58b8ff word="WHOOSH!" | @ Hercules (1997)
toons:Po | Wuxi Finger Hold | stare color=#ffd23f say="Skadoosh." | @ Kung Fu Panda (2008)
toons:Frozone | Where's My Super Suit | shatter kick | @ The Incredibles (2004)
toons:The Mask | Ssssmokin' | bangflag say="Smokin'!" | @ The Mask (1994)
toons:Shrek | Get Out of My Swamp | piledriver word="MY SWAMP!" | @ Shrek (2001)
toons:Buzz Lightyear | To Infinity | orbit say="To infinity and beyond!" | @ Toy Story (1995)
toons:Lightning McQueen | Ka-Chow | rampage ride=car self color=#d63a34 say="Ka-chow!" | @ Cars (2006)
toons:Optimus Prime | Roll Out | rampage ride=truck self color=#d63a34 say="Autobots, roll out!" | @ Transformers
toons:Megatron | Fusion Cannon | beam pose=palm color=#c98bff size=1.6 | @ Transformers
toons:The Iron Giant | Superman | orbit say="Su-per-man." | @ The Iron Giant (1999)
toons:Aang | Energybending | curse color=#8fd0ff say="No more fighting." | @ Avatar: The Last Airbender
toons:Aang|Avatar State Aang | Avatar State | whirl color=#8fd0ff | @ Avatar: The Last Airbender
toons:Toph Beifong | I Am the Greatest Earthbender | plant color=#a5783c | @ Avatar: The Last Airbender
toons:Zuko | Lightning Redirect | zap color=#8fd0ff | @ Avatar: The Last Airbender
toons:Katara | Tidal Wave | rampage ride=wave | @ Avatar: The Last Airbender
toons:Moana | The Ocean Chose Me | rampage ride=wave | @ Moana (2016)
toons:SpongeBob SquarePants | Karate Chop | rush fists color=#ffe45c say="I'm ready!" | @ SpongeBob SquarePants
toons:Homer Simpson | Why You Little | choke hand say="Why you little...!" | @ The Simpsons
toons:Garfield | Nap Time | squash obj=ball color=#ff9a3c say="I hate Mondays." | @ Garfield
toons:Scooby-Doo | Scooby Snack | chomp kind=plain color=#8a5a30 self say="Ruh-roh!" | @ Scooby-Doo
toons:Jafar | Snake Form | chomp kind=dragon color=#a8322a self | @ Aladdin (1992)
toons:Megamind | Dehydration Gun | puff size=1.5 | @ Megamind (2010)

// Muppets and Sesame Street
muppets:Miss Piggy | Hi-Yah | onepunch kick color=#ff8fc8 say="Hi-yah!" word="HI-YAH!" | @ The Muppet Show
muppets:Animal | Drum Solo | rush fists color=#ff5a4b say="Beat drums!" | @ The Muppet Show
muppets:Cookie Monster | Om Nom Nom | chomp kind=plain color=#3f7ae0 self say="Om nom nom!" | @ Sesame Street
muppets:Crazy Harry | Did Somebody Say Boom? | house kind=tnt | @ The Muppet Show
muppets:Swedish Chef | Bork Bork | rush color=#dfe7f2 say="Bork, bork, bork!" | @ The Muppet Show
muppets:The Count | Count the Hits | airstrike obj=bat say="One! Two! Three!" | @ Sesame Street
muppets:Gonzo | Cannonball | bomb fly say="Fire in the hole!" | @ The Muppet Show
muppets:Big Mean Carl | Swallowed Whole | chomp kind=plain color=#8a6a3a self | @ Muppets Tonight
muppets:Fozzie Bear | Wocka Wocka | squash obj=piano say="Wocka wocka!" | @ The Muppet Show

// More Pokémon
pokemon:Snorlax | Body Slam | squash obj=ball color=#3a6a7a size=1.6 self word="SNORE!" | @ Pokémon
pokemon:Gyarados | Hyper Beam | beam from=mouth color=#ffb347 size=1.7 | @ Pokémon
pokemon:Blastoise | Hydro Pump | beam from=mouth color=#58b8ff size=1.6 | @ Pokémon
pokemon:Venusaur | Solar Beam | beam from=mouth color=#d8ff6a size=1.5 | @ Pokémon
pokemon:Alakazam | Psychic | launch color=#ff8fc8 | @ Pokémon
pokemon:Gengar | Dream Eater | souls color=#a65cff | @ Pokémon
pokemon:Machamp | Dynamic Punch | rush fists color=#ffb347 | @ Pokémon
pokemon:Hitmonlee | High Jump Kick | onepunch kick color=#ffb347 word="HI-YA!" | @ Pokémon
pokemon:Electrode | Explosion | fuse color=#ffe45c | @ Pokémon
pokemon:Voltorb | Self-Destruct | fuse color=#ffe45c | @ Pokémon
pokemon:Zapdos | Thunder | zap sky color=#ffe45c | @ Pokémon
pokemon:Raichu | Thunder | zap sky color=#ffe45c | @ Pokémon
pokemon:Dragonite | Hyper Beam | beam from=mouth color=#ffb347 size=1.6 | @ Pokémon
pokemon:Scyther | X-Scissor | iai color=#8dff6a cuts=1 | @ Pokémon
pokemon:Meowth | Fury Swipes | claws color=#ffffff | @ Pokémon
pokemon:Clefairy | Metronome | airstrike obj=star | @ Pokémon

// Basketball
nba:Michael Jordan | Air Jordan | squash obj=ball size=1.2 self word="POSTERIZED!" | @ NBA
nba:LeBron James | Chalk Toss Slam | squash obj=ball size=1.2 self word="SLAM!" | @ NBA
nba:Shaquille O'Neal | Backboard Breaker | squash obj=ball size=1.5 self word="SHAQ ATTACK!" | @ NBA
// Marvel, second batch
mcu:Iron Man|Bleeding Edge Iron Man | Energy Hammer | plant color=#ffd23f word="CLANG!" | @ Invincible Iron Man
mcu:Iron Man|Model Prime Iron Man | Morphing Blades | iai color=#ffb347 | @ Invincible Iron Man
mcu:Iron Man|Superior Iron Man | Endo-Sym | drag color=#dfe7f2 eyes=#58c8ff | @ Superior Iron Man
mcu:Iron Man|Godbuster Iron Man | Godbuster | beam pose=palm color=#ffd23f size=1.6 | @ Tony Stark: Iron Man
mcu:Iron Man|Nanotech Mark L | Get Lost, Squidward | rampage ride=spark self color=#58c8ff word="NANOTECH!" | @ Avengers: Infinity War (2018)
mcu:Captain America|Worthy Captain America | I Knew It | mjolnir | @ Avengers: Endgame (2019)
mcu:Captain America|Hydra Supreme (Steve Rogers) | Hail Hydra | arrest word="SILENCED!" | @ Secret Empire (2017)
mcu:Thor|King Thor | All-Father Thunder | tempest color=#ffd23f | @ Thor: God of Thunder
mcu:Thor|Herald of Thunder Thor | Power Cosmic Storm | tempest color=#c9d8ff | @ Thor (2020)
mcu:Thor|Necrosword Thor | All-Black | airstrike obj=blade color=#5a4a7a | @ King Thor (2019)
mcu:Hulk|World Breaker Hulk | World Breaker | quake glow=#8dff6a word="WORLD BREAKER!" | @ https://gamerblurb.com/articles/marvel-rivals-all-ultimates-ults-list-and-what-they-do
mcu:Hulk|Immortal Hulk | The Green Door | drag color=#2a5a2a eyes=#8dff6a | @ Immortal Hulk (2018)
mcu:Hulk|Maestro Hulk | Bow to the Maestro | plant color=#6a7a52 say="Kneel." | @ Hulk: Future Imperfect (1992)
mcu:Hulk|Green Scar Hulk | Warbound | greatsword color=#b8c0c8 whole | @ Planet Hulk
mcu:Hulk|Titan Hulk | Gamma Tsunami | quake glow=#5dff7a word="TITAN SMASH!" | @ https://strategywiki.org/wiki/Marvel_vs._Capcom_3:_Fate_of_Two_Worlds/Marvel
mcu:Bruce Banner | That's My Secret | rampage ride=boar self color=#4a9a3c say="I'm always angry." word="HULK!" | @ The Avengers (2012)
mcu:Hawkeye|Goliath (Clint Barton) | Goliath | squash obj=fist self color=#8a5ac0 size=1.3 | @ Avengers (1963)
mcu:Kate Bishop | Watch This! | shrinkray color=#a65cff say="Watch this!" | @ https://marvel-contestofchampions.fandom.com/wiki/Kate_Bishop
mcu:Spider-Man|Symbiote Spider-Man | Black Suit | drag color=#1c1c26 eyes=#ffffff | @ Spider-Man 3 (2007)
mcu:Spider-Man|Cosmic Spider-Man (Captain Universe) | Enigma Force | onepunch color=#8fd0ff glow=#8fd0ff word="COSMIC!" | @ Spectacular Spider-Man (1989)
mcu:Spider-Man|Iron Spider | Instant Kill... Declined | webbed card="neighborhood Spider-Man" | @ Avengers: Infinity War (2018)
mcu:Doctor Strange|Black Priest Doctor Strange | One Word | curse color=#c9b6ff say="..." | @ New Avengers (2013)
mcu:Doctor Strange|Defender Strange | Conjured Blades | airstrike obj=blade flat color=#ff9a3c | @ Doctor Strange in the Multiverse of Madness (2022)
mcu:Doctor Strange|Damnation Ghost Rider | Penance Stare | stare fire color=#ff8a2a say="Look into my eyes." | @ Doctor Strange: Damnation
mcu:Black Panther|King of the Dead Black Panther | Army of the Dead | swarm kind=ghost color=#a678ff word="WAKANDA!" | @ New Avengers (2013)
mcu:Black Panther|Intergalactic Emperor T'Challa | Bast's Descent | chomp kind=plain color=#2a2440 | @ https://gamerblurb.com/articles/marvel-rivals-all-ultimates-ults-list-and-what-they-do
mcu:Captain Marvel|Binary (Carol Danvers) | White Hole | bomb fly color=#ff9a3c size=1.3 | @ Uncanny X-Men (1963)
mcu:The Wasp | In and Out | bugsize color=#ffd23f | @ Ant-Man and the Wasp (2018)
mcu:Janet van Dyne | Wasp's Sting | bugsize color=#ffe98a word="STUNG!" | @ Avengers (1963)
mcu:Hank Pym | Ant Army | swarm kind=ant color=#5a2a1a word="ANTS!" | @ Ant-Man (2015)
mcu:Falcon | On Your Left | rampage ride=spark self color=#c0392b say="On your left." word="WHOOSH!" | @ Captain America: The Winter Soldier (2014)
mcu:Falcon|Damnation Ghost Rider | Penance Stare | stare fire color=#ff8a2a | @ Doctor Strange: Damnation
mcu:Winter Soldier|White Wolf (Bucky Barnes) | Kraken Impact | onepunch color=#c9d2dc glow=#58c8ff word="KRAKEN!" | @ https://gamerblurb.com/articles/marvel-rivals-all-ultimates-ults-list-and-what-they-do
mcu:Winter Soldier|Captain America (Bucky Barnes) | Shield and Pistol | shoot walk | @ Captain America (2005)
mcu:War Machine|Iron Patriot (Rhodey) | Red, White and Boom | airstrike obj=missile flat color=#ff5a4b | @ Iron Man 3 (2013)
mcu:Pepper Potts | Rescue | beam pose=palm color=#8fd0ff | @ Iron Man 3 (2013)
mcu:Howard Stark | Stark Expo | rampage ride=car color=#c0392b word="VROOM!" | @ Captain America: The First Avenger (2011)
mcu:Happy Hogan | Badge Required | arrest say="Where's your badge?" word="ESCORTED OUT!" | @ Iron Man 3 (2013)
mcu:Gamora | Deadliest Woman in the Galaxy | iai color=#8dffb0 | @ Guardians of the Galaxy (2014)
mcu:Nebula | Shock Batons | zap color=#58c8ff | @ Guardians of the Galaxy (2014)
mcu:Cosmo the Spacedog | Good Dog | forcefield color=#ffb8dc | @ Guardians of the Galaxy Vol. 3 (2023)
mcu:Adam Warlock | Golden Comet | launch color=#ffd23f | @ Guardians of the Galaxy Vol. 3 (2023)
mcu:Adam Warlock|Magus (Corrupted Warlock) | The Magus Feeds | souls color=#c98bff | @ Strange Tales (1951)
mcu:Taserface | Metaphorical | zap color=#ffe45c say="I am Taserface!" | @ Guardians of the Galaxy Vol. 2 (2017)
mcu:Taserface|Overkill | Overkill | bomb color=#ff5a4b | @ Guardians of the Galaxy
mcu:Ayo | Spear of the Dora Milaje | launch color=#ffd23f say="The Dora Milaje have jurisdiction." | @ The Falcon and the Winter Soldier (2021)
mcu:Shuri | Panther Gauntlets | beam pose=palm color=#a678ff | @ Black Panther (2018)
mcu:M'Baku | Glory to Hanuman | flail say="Glory to Hanuman!" | @ Black Panther (2018)
mcu:Nakia | Ring Blades | whirl color=#8dffb0 word="RING BLADES!" | @ Black Panther (2018)
mcu:Namor | Horn of Proteus | chomp kind=dragon color=#3a7a8a | @ https://gamerblurb.com/articles/marvel-rivals-all-ultimates-ults-list-and-what-they-do
mcu:Namor|Phoenix Five Namor | Phoenix Tide | rampage ride=wave color=#ff8a3c word="TIDE!" | @ Avengers vs. X-Men (2012)
mcu:Attuma | Tide of Talokan | rampage ride=wave color=#2a6a9a word="SPLASH!" | @ Black Panther: Wakanda Forever (2022)
mcu:Ironheart | Heart Beam | beam pose=palm color=#ff8fc8 | @ Ironheart (2025)
mcu:Valkyrie | Dragonfang | rampage ride=horse color=#ffffff word="VALKYRIE!" | @ Thor: Love and Thunder (2022)
mcu:Odin|Young Odin (Prehistoric Avengers) | First Host | plant color=#ffd23f | @ Marvel Legacy (2017)
mcu:Odin|Odin in Destroyer Armor | The Destroyer | beam from=eyes color=#ff8a2a size=1.5 | @ Thor (2011)
mcu:Hela | Goddess of Death | airstrike obj=blade color=#3f8a62 | @ Thor: Ragnarok (2017)
mcu:Hela | Night Wings | swarm kind=crow color=#454558 word="CAW!" | @ https://gamerblurb.com/articles/marvel-rivals-all-ultimates-ults-list-and-what-they-do
mcu:Heimdall | Open the Bifrost | orbit | @ Thor (2011)
mcu:Sif | Shield-Maiden | iai color=#ff5a4b | @ Thor (2011)
mcu:Korg | Pamphlets | squash obj=meteor color=#8a7a62 say="Piss off, ghost!" | @ Thor: Ragnarok (2017)
mcu:Hercules | The Gift of Battle | whirl color=#ffd23f word="OLYMPUS!" | @ Incredible Hercules
mcu:Thanos|King Thanos | End of All Things | greatsword color=#8d6bff | @ Thanos (2016)
mcu:Ultron|Phalanx Ultron | Assimilation | candy color=#ffd23f | @ Annihilation: Conquest (2007)
mcu:Ultron|Ultron Pym | Father and Son | bugsize color=#ff5a4b word="FATHER!" | @ Avengers: Rage of Ultron (2015)
mcu:Red Skull | Tesseract Pistol | shoot plasma color=#58c8ff | @ Captain America: The First Avenger (2011)
mcu:Red Skull|Red Onslaught | Wave of Hatred | copycat color=#ff3b2a word="HATE!" | @ Avengers & X-Men: AXIS (2014)
mcu:Vulture | Dropped From a Great Height | piledriver word="SPLAT!" | @ Spider-Man: Homecoming (2017)
mcu:Sandman | Sandstorm | tempest sand | @ Spider-Man 3 (2007)
mcu:Ego | The Expansion | drag color=#58a8ff eyes=#ffffff | @ Guardians of the Galaxy Vol. 2 (2017)
mcu:Ronan the Accuser | You Are Accused | plant color=#6a5aa0 say="I accuse you." | @ Guardians of the Galaxy (2014)
mcu:Abomination | Give Me a Real Fight | flail | @ The Incredible Hulk (2008)
mcu:Whiplash | Grand Prix | lash color=#ffb347 | @ Iron Man 2 (2010)
mcu:Obadiah Stane | Iron Monger | squash obj=fist self color=#6a7078 size=1.3 | @ Iron Man (2008)
mcu:The Collector | One for the Collection | chained color=#c9b6ff card="EXHIBIT 7" word="SOLD!" | @ Guardians of the Galaxy (2014)
mcu:Grandmaster | The Melt Stick | toasty hands color=#ffd23f word="MELTED!" | @ Thor: Ragnarok (2017)
mcu:Wong | Sling Ring | portal color=#ffb347 | @ Doctor Strange (2016)
mcu:Mordo | The Bill Comes Due | souls close color=#5dff9a say="The bill comes due." | @ Doctor Strange (2016)
mcu:Xu Wenwu | Ten Rings | airstrike obj=laser flat color=#58a8ff | @ Shang-Chi and the Legend of the Ten Rings (2021)
mcu:Katy | Into the Neck | shoot one color=#ffb347 | @ Shang-Chi and the Legend of the Ten Rings (2021)
mcu:Ms. Marvel | Embiggen | squash obj=fist color=#c98bff size=1.2 say="Embiggen!" | @ Ms. Marvel (2014)
mcu:She-Hulk | Road Rage | rampage ride=car color=#3f9a4a word="ROAD RAGE!" | @ https://tvtropes.org/pmwiki/pmwiki.php/Characters/MarvelVsCapcom3MarvelCharacters
mcu:Moon Knight|Mr. Knight | Dapper Batons | clonk kind=cane color=#ffffff | @ Moon Knight (2022)
mcu:Moon Knight|Jake Lockley (Moon Knight) | Blackout | blackout color=#ffffff | @ Moon Knight (2022)
mcu:Yelena Belova | Such a Poser | flurry fin=kick say="Such a poser." color=#ffe98a | @ Black Widow (2021)
mcu:Red Guardian | KGB Beatdown | flurry color=#ff5a4b word="DA!" | @ https://marvel-contestofchampions.fandom.com/wiki/Red_Guardian
mcu:Taskmaster | Seen It, Learned It | copycat color=#ff9a3c word="MEMORIZED!" | @ Black Widow (2021)
mcu:John Walker | Shield, Hard Way | plant color=#3f5aa0 | @ The Falcon and the Winter Soldier (2021)
mcu:Zemo | Divide and Conquer | bangflag | @ Captain America: Civil War (2016)
mcu:Sharon Carter | Agent 13 | shoot one | @ Captain America: The Winter Soldier (2014)
mcu:Nick Fury | Helicarrier Strike | airstrike obj=missile ships | @ The Avengers (2012)
mcu:Maria Hill | S.H.I.E.L.D. Response | arrest | @ The Avengers (2012)
mcu:Phil Coulson | So That's What It Does | beam pose=palm color=#ff9a3c say="So that's what it does." | @ The Avengers (2012)
mcu:Peggy Carter | Right Hook | onepunch color=#c0392b word="WALLOP!" | @ Captain America: The First Avenger (2011)
mcu:Jimmy Woo | FBI Close-Up Magic | arrest say="Jimmy Woo, FBI." | @ WandaVision (2021)
mcu:Darcy Lewis | Tased | zap color=#8fd0ff | @ Thor (2011)
mcu:Ghost | Phased | phase color=#dfe7f2 | @ Ant-Man and the Wasp (2018)
mcu:Ned Leeds | Guy in the Chair | clonk kind=laptop say="Guy in the chair!" | @ Spider-Man: Homecoming (2017)
mcu:Ned Leeds|Hobgoblin (Ned Leeds) | Jack-o'-Lanterns | airstrike obj=fireball color=#ff8a2a | @ Amazing Spider-Man (1963)
mcu:MJ | Mace | clonk kind=hammer color=#8d95a3 | @ Spider-Man: Far From Home (2019)
mcu:Aunt May | Handbag | clonk kind=bag color=#8a4a6a | @ Spider-Man
mcu:Ikaris | Eye Beams | beam from=eyes color=#ffd23f | @ Eternals (2021)
mcu:Thena | Golden Arms | greatsword color=#ffe9a8 | @ Eternals (2021)
mcu:Makkari | Sonic Boom | rush through color=#ffb347 | @ Eternals (2021)
mcu:Gilgamesh | The Strongest Eternal | quake glow=#ffd23f | @ Eternals (2021)
mcu:Ajak | Prime Eternal | lullaby color=#ffd23f | @ Eternals (2021)
mcu:Kingo | Finger Guns | shoot dots color=#ffd23f plasma | @ Eternals (2021)
mcu:Druig | Everybody Stop | puppet color=#ffd23f say="Enough." | @ Eternals (2021)
mcu:Phastos | Uni-Mind Bands | forcefield color=#ffd23f | @ Eternals (2021)
mcu:Sprite | Only an Illusion | otherselves color=#ffd23f | @ Eternals (2021)
mcu:Monica Rambeau | All the Light | beam pose=palm color=#fff3c8 | @ The Marvels (2023)
mcu:America Chavez | Star Portal | portal color=#58a8ff | @ Doctor Strange in the Multiverse of Madness (2022)
mcu:Echo | Read Your Moves | copycat color=#d8a05a word="ECHO!" | @ Daredevil (1998)
mcu:Echo|Phoenix (Maya Lopez) | Phoenix Echo | toasty color=#ff9a3c word="PHOENIX!" | @ Avengers (2018)
mcu:Jessica Jones | Not in the Mood | flail | @ Jessica Jones (2015)
mcu:Luke Cage | Sweet Christmas | onepunch color=#ffd23f say="Sweet Christmas." | @ Luke Cage (2016)
mcu:The Punisher|Fist of the Beast | Flames of the Beast | toasty color=#c0392b word="THE BEAST!" | @ The Punisher (2022)
mcu:The Punisher|War Machine Armor (Frank Castle) | Final Judgement | airstrike obj=missile flat | @ https://gamerblurb.com/articles/marvel-rivals-all-ultimates-ults-list-and-what-they-do
mcu:Deadpool|Zenpool | Inner Peace | lullaby color=#8fd0ff word="NAMASTE" | @ Uncanny Avengers (2015)
mcu:Wolverine|Old Man Logan | One Last Time | iai color=#eef4ff | @ Logan (2017)
mcu:Wolverine|Hellverine (Logan) | Hellfire Claws | claws flips color=#ff8a2a glow=#ff5a2a word="SNIKT!" | @ Hellverine (2024)
mcu:Wolverine|Phoenix Wolverine | Phoenix Claws | claws flips color=#ffd23f glow=#ff8a2a word="SNIKT!" | @ Wolverine
mcu:Wolverine|Weapon X Wolverine | Weapon X | blackout color=#ff3b2a word="SNIKT,SNIKT,ARGH,SNIKT,CRASH" | @ Marvel Comics Presents: Weapon X (1991)
mcu:Elektra | You Never See Her | blackout color=#ff3b2a word="SHNK,HUH?,SHNK,WHO?,SHNK" | @ Daredevil (2016)
mcu:Miek | Knives for Hands | claws color=#c9d2dc word="SLICE!" | @ Thor: Ragnarok (2017)
mcu:Sentry|The Void (Sentry) | The Void | drag color=#2a2440 eyes=#ffffff | @ Thunderbolts* (2025)
mcu:Sentry|Death Seed Sentry | Death Seed | souls color=#8d95a3 | @ Uncanny Avengers (2012)
mcu:Valentina Allegra de Fontaine | Plausible Deniability | arrest say="I was never here." word="DISAPPEARED!" | @ Thunderbolts* (2025)
mcu:Bill Foster | Project Goliath | squash obj=boot self color=#6a5a3a size=1.8 | @ Ant-Man and the Wasp (2018)
mcu:Jean Grey|Dark Phoenix | Star Eater | blackhole color=#ff5a2a | @ X-Men (1963), the Dark Phoenix Saga
mcu:Jean Grey|Phoenix Force Jean Grey | Phoenix Rage | toasty color=#ffb347 word="RISE!" | @ https://strategywiki.org/wiki/Marvel_vs._Capcom_3:_Fate_of_Two_Worlds/Marvel
mcu:Doctor Doom|Sorcerer Supreme Doctor Doom | Supreme Sorcery | portal color=#5dff7a say="Doom dismisses you." | @ One World Under Doom (2025)
mcu:Doctor Doom|Infamous Iron Man (Victor von Doom) | Photon Array | airstrike obj=laser flat fly color=#5dff7a | @ https://strategywiki.org/wiki/Marvel_vs._Capcom_3:_Fate_of_Two_Worlds/Marvel
mcu:Doctor Doom|Doom 2099 | Doom 2099 | shoot plasma color=#5dff7a | @ Doom 2099 (1993)
mcu:Invisible Woman | Force Bubble | forcefield color=#8fd0ff | @ Fantastic Four (2005)
mcu:The Thing|Angrir, Breaker of Souls | Breaker of Souls | plant color=#5a4a6a word="ANGRIR!" | @ Fear Itself (2011)
mcu:H.E.R.B.I.E. | Baby-Proofing | clonk kind=wrench color=#c9d2dc | @ The Fantastic Four: First Steps (2025)
mcu:Silver Surfer|Silver Surfer Black | Black Alchemy | transmute into=dark color=#8d95a3 word="CRUMBLE!" | @ Silver Surfer: Black (2019)
mcu:Mole Man | Moloids | swarm kind=ghost color=#d8c8a0 word="FROM BELOW!" | @ Fantastic Four (1961)
mcu:Stick | Blind Master | clonk kind=cane color=#8a5a30 | @ Daredevil (2015)
mcu:The Watcher | I Do Not Interfere | flick color=#d8c8a8 trim=#58a8ff say="I cannot interfere... much." | @ What If...? (2021)
mcu:Tiamut the Dreaming Celestial | The Emergence | quake glow=#ffb347 word="EMERGENCE!" | @ Eternals (2021)
mcu:Eson the Searcher | Judged and Burned | antimatter color=#a65cff | @ Guardians of the Galaxy (2014)
mcu:Exitar the Exterminator | Exterminated | squash obj=boot self color=#b8903a size=2 | @ Thor (1966)
mcu:Nezarr the Calculator | Zero | flick color=#3f6a9a | @ Eternals (1976)
mcu:Ziran the Tester | Test Failed | curse color=#ff5a4b | @ Eternals (1976)
mcu:Jemiah the Analyzer | Analyzed | beam from=eyes color=#8dff9a size=1.4 | @ Thor (1966)
mcu:Gammenon the Gatherer | Gathered | blackhole color=#ffd23f | @ Eternals (1976)
mcu:Hargen the Measurer | Measured, Found Wanting | flick color=#8a4a3a | @ Eternals (1976)
mcu:Oneg the Prober | Probed | beam pose=palm color=#58c8ff size=1.5 | @ Eternals (1976)
mcu:Tefral the Surveyor | Surveyed and Cleared | squash obj=fist self color=#c9843a size=1.7 | @ Eternals (1976)
mcu:Cyclops|Phoenix Five Cyclops | Phoenix Blast | beam from=eyes color=#ff8a2a size=1.9 | @ Avengers vs. X-Men (2012)
mcu:Storm | Omega Hurricane | tempest color=#9fd8ff | @ https://gamerblurb.com/articles/marvel-rivals-all-ultimates-ults-list-and-what-they-do
mcu:Storm | Hail Storm | tempest ice color=#d8f4ff | @ https://strategywiki.org/wiki/Marvel_vs._Capcom_3:_Fate_of_Two_Worlds/Marvel
mcu:Beast | Oh My Stars and Garters | launch color=#3f7ae0 say="Oh my stars and garters!" | @ X-Men
mcu:Beast|Cat-Beast | Feline Fury | claws color=#8fb8ff | @ New X-Men (2001)
mcu:Gambit|Horseman Death | Death Charge | fuse color=#c98bff word="CHARGED!" | @ X-Men (1991)
mcu:Kitty Pryde | Phased | phase color=#ffb8dc | @ Astonishing X-Men (2004)
mcu:Kitty Pryde|Black Vortex Kitty | Cosmic Phase | phase color=#c98bff | @ The Black Vortex (2015)
mcu:Mystique | Another You | copycat color=#3f7ae0 word="MYSTIQUE!" | @ X-Men (2000)
mcu:Mystique|Radiation Mystique | Talons | claws color=#8dff6a | @ X-Men
mcu:Sabretooth|Weapon X Sabretooth | Adamantium Fury | claws flips color=#eef4ff | @ Wolverine
mcu:Apocalypse | Survival of the Fittest | squash obj=hammer self color=#4a5a8a size=1.3 say="Only the strong survive." | @ X-Men
mcu:Juggernaut|Kuurth, Breaker of Stone | Breaker of Stone | rampage ride=spark self color=#58c8ff word="KUURTH!" | @ Fear Itself (2011)
mcu:Juggernaut|Captain Universe | Uni-Power | rampage ride=spark self color=#ffffff word="UNSTOPPABLE!" | @ Captain Universe
mcu:Juggernaut|Trion Juggernaut | Crimson Gem | rampage ride=spark self color=#ff3b2a word="TRION!" | @ X-Men (1963)
mcu:Mister Sinister | Army of Sinisters | swarm kind=kin color=#c0392b word="SINISTERS!" | @ Uncanny X-Men (2011)
mcu:Mister Sinister|Dreaming Celestial Sinister | Celestial Copies | swarm kind=kin color=#ffd23f word="COPIES!" | @ Uncanny X-Men (2011)
mcu:Captain Carter | Hydra Stomper Style | allday | @ What If...? (2021)
mcu:Erik Selvig | Doctorate in Clonking | clonk kind=book color=#2a5a8a | @ Thor (2011)
mcu:Blade|Switchblade | Darkhold Harvest | souls close color=#ff3b2a | @ Blade
mcu:Blade|Varnae-Possessed Blade | First Bite | swarm kind=crow color=#3a0c14 word="FEED!" | @ Blood Hunt (2024)
mcu:Blade|Blade Knight | Crescent Blade | greatsword color=#eef4ff | @ Marvel Comics
mcu:Vulcan | Emperor Vulcan | souls color=#ffb347 | @ War of Kings (2009)
mcu:Vulcan|Kid Vulcan | Trainee Blast | beam pose=palm color=#ffb347 size=.8 | @ X-Men
mcu:Surtur | Ragnarok | greatsword color=#ff8a2a say="Tremble before me!" | @ Thor: Ragnarok (2017)
mcu:Surtur|Eternal Flame Surtur | Asgard's Doom | squash obj=meteor color=#ff5a2a size=1.6 | @ Thor: Ragnarok (2017)
mcu:Gladiator (Marvel) | Strontian Stare | beam from=eyes color=#ff5a4b | @ X-Men (1963)
mcu:Gladiator (Marvel)|Captain Universe Gladiator | Uni-Power Flight | launch color=#ffffff | @ Captain Universe
mcu:Wonder Man | Movie Star Punch | onepunch color=#ff5a4b say="Ready for my close-up." | @ West Coast Avengers
mcu:Wonder Man|Pure Ionic Wonder Man | Ionic Burst | bomb color=#c98bff | @ Avengers
mcu:Wonder Man|Zombie Wonder Man | Undead Rush | chomp kind=plain color=#7a9a6a self | @ Marvel Zombies
mcu:Knull|King in All | Light and Darkness | antimatter color=#ffffff | @ King in Black
mcu:Ghost Rider (Johnny Blaze)|King of Hell | Damnation Stare | drag color=#c0392b eyes=#ffd23f | @ Damnation
mcu:Ghost Rider (Johnny Blaze)|Zombie Ghost Rider | Hungry Hellfire | chomp kind=plain color=#ff8a2a | @ Marvel Zombies
mcu:Venom|King in Black | Hive King | drag color=#15151c eyes=#ff3b2a | @ King in Black
mcu:Mephisto | Deal's a Deal | pit fire say="A deal is a deal." | @ Ghost Rider (2007)
mcu:Proxima Midnight | Star-Forged Spear | airstrike obj=laser color=#58a8ff | @ Avengers: Infinity War (2018)
mcu:Corvus Glaive | From Behind | iai color=#ffb347 | @ Avengers: Infinity War (2018)
// DC, second batch
dc:Superman|Superman Prime One Million | A Million Years of Sun | bomb fly color=#ffd23f size=1.5 | @ DC One Million (1998)
dc:Superman|Kingdom Come Superman | Lost in Orbit | orbit | @ Kingdom Come (1996); same finisher, he does not kill either
dc:Superman|Superman Blue | Electric Blue | zap color=#58a8ff | @ Superman (1987), the Electric Superman story
dc:Superman|Superman Red | Electric Red | zap color=#ff5a4b | @ Superman Red/Superman Blue (1998)
dc:Superman|Superman Doomed | Doomed | flail | @ Superman: Doomed (2014)
dc:Batman|Red Death Batman | Red Death | rush black color=#ff3b2a through | @ Batman: The Red Death (2017)
dc:Batman|Dawnbreaker Batman | Blackout | blackout color=#8dff6a | @ Batman: The Dawnbreaker (2017)
dc:Batman|Murder Machine Batman | Protocol: Alfred | swarm kind=drone color=#ff3b2a word="PROTOCOL!" | @ Batman: The Murder Machine (2017)
dc:Batman|Devastator Batman | Devastator | onepunch color=#8d95a3 word="DEVASTATED!" | @ Batman: The Devastator (2017)
dc:Batman|Hellbat Armor Batman | Hellbat | airstrike obj=missile flat color=#ff5a4b | @ Batman and Robin (2011)
dc:Batman|Kingdom Come Batman | Bat-Knights | swarm kind=drone color=#58c8ff word="BAT-KNIGHTS!" | @ Kingdom Come (1996)
dc:Wonder Woman|Witching Hour Wonder Woman | Witching Hour | curse color=#c98bff | @ Wonder Woman and Justice League Dark: The Witching Hour (2018)
dc:Wonder Woman|Flashpoint Wonder Woman | Queen of War | greatsword color=#ffd23f | @ Flashpoint (2011)
dc:Wonder Woman|Golden Eagle Armor Wonder Woman | Golden Eagle | launch color=#ffd23f | @ Wonder Woman 1984 (2020)
dc:The Flash (Barry Allen) | Speed Zone | orbit say="Once round the world." | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:The Flash (Barry Allen)|Future Flash (Barry Allen) | Out of Time | ages color=#58a8ff | @ The Flash (2011)
dc:Green Lantern (Hal Jordan)|Parallax Hal Jordan | Parallax | drag color=#c9b81e eyes=#ffd23f | @ Emerald Twilight (1994)
dc:Green Lantern (Hal Jordan)|The Spectre (Hal Jordan) | Judgement | pit fire say="Be judged." | @ The Spectre (2001)
dc:Green Lantern (Hal Jordan)|White Lantern Hal Jordan | White Light | beam pose=palm color=#ffffff | @ Blackest Night (2009)
dc:Green Lantern (John Stewart)|Ascended John Stewart | Godstorm | tempest color=#8dffb0 | @ Green Lantern (2021)
dc:Aquaman|Water-Hand Aquaman | Water Hand | choke color=#58b8ff | @ Aquaman (2003)
dc:Mera | Hard Water | forcefield color=#58b8ff word="SPLASH!" | @ Aquaman (2018)
dc:Martian Manhunter | Phased | phase color=#5dbf5a | @ Justice League Unlimited
dc:Martian Manhunter|Fernus the Burning | The Burning | toasty color=#ff8a2a word="FERNUS!" | @ JLA: Trial by Fire (2003)
dc:Shazam|King Shazam | Dark Lightning | zap sky color=#c98bff | @ Dark Nights: Metal
dc:Green Arrow | Arsenal Assault | airstrike obj=arrow flat color=#5dbf5a | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:Green Arrow | Boxing Glove Arrow | onepunch color=#5dbf5a word="BOXING GLOVE!" | @ Justice League Unlimited
dc:Hawkgirl | The Power of Nth | plant color=#ffd23f | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:Hawkman | Nth Metal | piledriver word="NTH METAL!" | @ Black Adam (2022)
dc:Doctor Fate | Order Over Chaos | glassworld color=#ffd23f | @ Black Adam (2022)
dc:John Constantine | Go to Hell | pit fire say="Go to hell. Tell them I sent you." | @ Constantine (2005)
dc:Swamp Thing|Parliament of Trees Swamp Thing | Parliament of Trees | drag color=#3f7a34 eyes=#ff5a3c | @ Swamp Thing
dc:The Atom (Ray Palmer) | Dwarf Star Uppercut | bugsize color=#58a8ff word="ATOMIC!" | @ Justice League Unlimited
dc:Firestorm | Transmuted | transmute into=candy color=#ff8a2a word="POOF!" | @ Firestorm
dc:Plastic Man | Falling Anvil. No, Me. | squash obj=anvil color=#d63a34 say="Heads up!" self | @ Batman: The Brave and the Bold
dc:Mister Miracle | Great Escape, for Beginners | chained | @ Mister Miracle (1971)
dc:Big Barda | Mega-Rod | plant color=#ffd23f word="BARDA!" | @ Mister Miracle (1971)
dc:Booster Gold | Sponsored Knockout | forcefield color=#ffd23f say="Did somebody film that?" | @ Booster Gold (1986)
dc:Blue Beetle (Jaime Reyes) | Scarab Blade | greatsword color=#58a8ff | @ Blue Beetle (2023)
dc:Blue Beetle (Jaime Reyes)|Khaji Da Full-Control Beetle | Full Control | airstrike obj=laser flat color=#58a8ff | @ Blue Beetle (2023)
dc:Red Tornado | Red Tornado | tempest color=#ff5a4b | @ Justice League Unlimited
dc:Captain Atom | Quantum Leak | fuse color=#ffb347 | @ Justice League Unlimited
dc:Vixen | Tantu Totem | menagerie color=#e0a03c dark=#a86a1e word="TANTU!" | @ Justice League Unlimited
dc:Supergirl (Kara Zor-El)|Red Lantern Supergirl | Rage Plasma | beam from=mouth color=#ff2a3a | @ Red Daughter of Krypton (2014)
dc:Power Girl | Power Punch | onepunch color=#ff5a4b word="POWER!" | @ Power Girl (2009)
dc:Raven|White Raven | White Light | bubbles color=#ffffff | @ The New Teen Titans
dc:Beast Boy | Zoo's Open | menagerie | @ Teen Titans (2003)
dc:Beast Boy|Starro Beast Boy | Starro's Will | curse color=#c98bff | @ Dark Crisis
dc:Robin (Damian Wayne) | Grandson of the Demon | iai color=#ff5a4b | @ Batman and Robin (2009)
dc:Red Robin (Tim Drake) | Bo Staff | whirl color=#ff5a4b word="RED ROBIN!" | @ Red Robin (2009)
dc:Red Hood | Two Guns | shoot walk color=#ff5a4b | @ Batman: Under the Red Hood (2010)
dc:Batgirl (Barbara Gordon) | Batarang Storm | airstrike obj=bat flat color=#8a6ad0 | @ Batman: The Animated Series
dc:Batwoman | Red Knight | launch color=#ff3b2a | @ Batwoman (2011)
dc:Cassandra Cain | Read Every Move | flurry quiet | @ Batgirl (2000)
dc:Huntress | Crossbow | shoot one color=#a65cff | @ Birds of Prey (2020)
dc:Alfred Pennyworth | Will There Be Anything Else? | clonk kind=pan say="Will that be all?" | @ Batman
dc:Alfred Pennyworth|The Outsider | The Outsider | choke color=#d8d0e8 | @ Detective Comics (1937) #334
dc:Lucius Fox | It Comes in Black | rampage ride=truck color=#2a2a34 say="Oh, the Tumbler?" word="VROOM!" | @ Batman Begins (2005)
dc:Commissioner James Gordon | Gotham P.D. | arrest | @ Batman: The Animated Series
dc:Commissioner James Gordon|Batman (Superheavy) | Rookie Rockets | airstrike obj=missile flat | @ Batman: Superheavy (2015)
dc:Lex Luthor | Coordinates Received | zap sky color=#5dff7a | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:Lex Luthor|Apex Lex | Apex Predator | claws color=#5dff7a glow=#5dff7a word="APEX!" | @ Justice League (2018)
dc:Lex Luthor|Superman-Lex in Apokolips Armor | Apokolips Fire | toasty hands color=#ff5a2a word="APOKOLIPS!" | @ Action Comics (2016)
dc:Darkseid|Infinite Frontier Darkseid | Omega Sanction | blackhole color=#ff3b2a | @ Infinite Frontier (2021)
dc:Brainiac | Bottled City | snowglobe color=#8dff6a | @ Superman
dc:Bizarro | Me Am Helping | flail say="Me am not hurting you!" | @ Superman
dc:Deathstroke|Godkiller Deathstroke | Godkiller | greatsword color=#8fd0ff | @ Deathstroke (2014)
dc:Zoom (Hunter Zolomon) | Sonic Snap | onepunch color=#58a8ff word="SNAP!" | @ The Flash: Blitz (2003)
dc:Sinestro | Meteors of Fear | squash obj=meteor color=#ffd23f size=1.4 | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:Sinestro|White Lantern Sinestro | White Light | beam pose=palm color=#ffffff | @ Brightest Day (2010)
dc:Sinestro|Parallax Sinestro | Fear Itself | drag color=#d8b81e eyes=#ff5a2a | @ Sinestro (2014)
dc:Atrocitus | Rage Plasma | beam from=mouth color=#ff2a3a size=1.2 | @ Green Lantern (2005)
dc:Larfleeze | Mine! All Mine! | swarm kind=ghost color=#ff9a2a word="MINE!" say="Mine!" | @ Green Lantern (2005)
dc:Saint Walker | All Will Be Well | lullaby color=#58a8ff say="All will be well." | @ Green Lantern (2005)
dc:Black Manta | Helmet Lasers | beam from=eyes color=#ff3b2a size=1.4 | @ Aquaman (2018)
dc:Ocean Master | King of the Seas | tempest color=#58c8ff | @ Aquaman (2018)
dc:Cheetah | Feral | claws color=#ffb347 word="REOWR!" | @ Wonder Woman
dc:Ares (DC) | God of War | squash obj=boot self color=#4a3a3a size=1.8 | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:Giganta | Attack of the Fifty-Foot Woman | squash obj=fist self color=#ffcfa0 size=1.5 | @ Justice League (2001)
dc:Solomon Grundy | Grave Digger | squash obj=tomb size=1.6 say="Born on a Monday..." | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:Riddler | Riddle Me This | quiz | @ Batman: The Animated Series
dc:Penguin | Umbrella | clonk kind=umbrella color=#2a2a34 say="Waugh, waugh!" | @ Batman (1966)
dc:Ra's al Ghul | The Demon's Head | iai color=#5dff7a | @ Batman: The Animated Series
dc:Talia al Ghul | League of Assassins | blackout color=#5dff7a | @ Batman: The Animated Series
dc:Clayface | Feat of Clay | engulf color=#8a6a4a | @ Batman: The Animated Series
dc:Two-Face | Heads or Tails | coinflip | @ The Dark Knight (2008)
dc:Deadshot | Never Misses | shoot one color=#ff5a4b | @ Suicide Squad (2016)
dc:Amanda Waller | Task Force X | arrest word="BELLE REVE!" | @ Suicide Squad (2016)
dc:Superboy (Conner Kent) | Tactile Telekinesis | quake glow=#ff5a4b word="T.T.K.!" | @ Superboy (1994)
dc:Jon Kent | Solar Flare | bomb color=#ffe98a | @ Super Sons (2017)
dc:Krypto | Fetch! | fetch color=#ff5a4b | @ DC League of Super-Pets (2022)
dc:Etrigan | Gone, Gone, O Form of Man | toasty color=#ff8a2a word="BURN!" | @ The Demon (1972)
dc:Trigon | Demon's Glare | beam from=eyes color=#ff3b2a size=1.7 | @ https://www.gamerfuzion.com/injustice-gods-among-us-character-super-moves-guide/
dc:The Spectre | Wrath of God | flick color=#d8e8d8 trim=#3f7a4a | @ The Spectre (1992)
dc:Static | Put a Shock to the System | zap color=#c98bff | @ Static Shock (2000)
dc:Black Lightning | Black Lightning | tempest color=#58b8ff | @ Black Lightning (2018)
dc:Gorilla Grodd | Grodd Commands It | puppet color=#8d6a4a | @ The Flash (2014)
dc:Kilowog | Poozer! | squash obj=anvil color=#4aff7a say="Poozer!" pose=fist | @ Green Lantern: The Animated Series
dc:Kilowog|Dark Lantern | Dark Lantern | drag color=#2a3a2a eyes=#4aff7a | @ Green Lantern

// Star Wars, second batch
starwars:Qui-Gon Jinn | Patience | disarm kind=saber color=#5dff7a | @ The Phantom Menace (1999)
starwars:Plo Koon | Electric Judgment | zap color=#ffb347 | @ Star Wars: Jedi Power Battles and later Legends stories
starwars:Kit Fisto | That Smile | launch color=#8dffb0 | @ Attack of the Clones (2002)
starwars:Aayla Secura | Two Sabers | whirl color=#58b8ff word="AAYLA!" | @ Star Wars: The Clone Wars
starwars:Kanan Jarrus | Seeing Without Eyes | disarm kind=saber color=#58b8ff | @ Star Wars Rebels
starwars:Ezra Bridger | Friends in the Wild | menagerie color=#8a7ac0 dark=#5a4a8a word="LOTH-CATS!" | @ Star Wars Rebels
starwars:Cal Kestis | Force Slam | hurl kind=crate color=#ffb347 word="SLAM!" | @ Star Wars Jedi: Survivor (2023)
starwars:Leia Organa | Thermal Detonator | bomb color=#ff8a4b | @ Return of the Jedi (1983)
starwars:Padmé Amidala | Aggressive Negotiations | shoot walk color=#c8d2dc | @ Attack of the Clones (2002)
starwars:Asajj Ventress | Twin Blades | rush color=#ff4b4b through | @ Star Wars: The Clone Wars
starwars:Savage Opress | Nightbrother | flail | @ Star Wars: The Clone Wars
starwars:Grand Inquisitor | Spinning Saber | sabermill color=#ff4b4b | @ Star Wars Rebels
starwars:Reva | Third Sister | iai color=#ff4b4b | @ Obi-Wan Kenobi (2022)
starwars:Supreme Leader Snoke | On Your Knees | flail | @ The Last Jedi (2017)
starwars:Lando Calrissian | You'll Look Good on My Wall | carbonite say="Hello, what have we here?" | @ The Empire Strikes Back (1980)
starwars:Wedge Antilles | Red Two, Standing By | airstrike obj=laser ships color=#ff5a4b | @ Star Wars (1977)
starwars:Nien Nunb | Lightspeed | rampage ride=spark color=#8fd0ff word="ZOOM!" | @ Return of the Jedi (1983)
starwars:Admiral Ackbar | It's a Trap! | pit say="It's a trap!" | @ Return of the Jedi (1983)
starwars:Mon Mothma | The Whole Fleet | airstrike obj=laser ships color=#ffb347 | @ Return of the Jedi (1983)
starwars:Bail Organa | A Matter for the Senate | arrest word="ORDER!" | @ Revenge of the Sith (2005)
starwars:Jyn Erso | Truncheons | flurry color=#c8d2dc | @ Rogue One (2016)
starwars:Cassian Andor | No Loose Ends | shoot one color=#ff5a4b | @ Rogue One (2016)
starwars:K-2SO | Quiet, You | onepunch color=#8d95a3 word="SLAP!" | @ Rogue One (2016)
starwars:Chirrut Îmwe | One with the Force | whirl color=#8fd0ff say="I am one with the Force." | @ Rogue One (2016)
starwars:Baze Malbus | Repeating Cannon | airstrike obj=laser flat color=#ff5a4b | @ Rogue One (2016)
starwars:Saw Gerrera | Bor Gullet | drag color=#7a5a6a eyes=#ffe45c | @ Rogue One (2016)
starwars:Hera Syndulla | The Ghost | airstrike obj=laser ships color=#5dff7a | @ Star Wars Rebels
starwars:Sabine Wren | Work of Art | fireworks card="SABINE" word="COLORFUL!" | @ Star Wars Rebels
starwars:Zeb Orrelios | Lasat Honor Guard | piledriver word="KARABAST!" | @ Star Wars Rebels
starwars:Chopper | Chopper's Mood | zap color=#ffb347 say="Wah wah wah!" | @ Star Wars Rebels
starwars:Poe Dameron | Best Pilot in the Resistance | airstrike obj=missile ships | @ The Force Awakens (2015)
starwars:Finn | Big Deal | iai color=#58b8ff say="Big deal!" | @ https://segmentnext.com/star-wars-battlefront-2-heroes-guide
starwars:Rose Tico | Stun Prod | zap color=#8fd0ff | @ The Last Jedi (2017)
starwars:Admiral Holdo | The Holdo Maneuver | rampage ride=spark self color=#ffffff word="..." | @ The Last Jedi (2017)
starwars:Maz Kanata | A Good Question | clonk kind=book color=#c9a05a | @ The Force Awakens (2015)
starwars:BB-8 | Cable Spin | whirl color=#ffb347 word="BEEP BEEP!" | @ https://segmentnext.com/star-wars-battlefront-2-heroes-guide
starwars:IG-11 | Self-Destruct | fuse color=#ff5a4b say="I must self-destruct." | @ The Mandalorian (2019)
starwars:Gonk Droid | Gonk. | fuse color=#ffb347 say="Gonk." word="GONK!" | @ Star Wars (1977)
starwars:Battle Droid | Roger, Roger | copycat color=#d8b88a say="Roger, roger." | @ The Phantom Menace (1999)
starwars:Droideka | Shield and Roll | forcefield color=#58b8ff | @ The Phantom Menace (1999)
starwars:Grand Admiral Thrawn | Eleven Moves Ahead | chess color=#58b8ff | @ Star Wars Rebels
starwars:Director Krennic | Single Reactor Ignition | beam pose=point color=#5dff7a size=1.8 | @ Rogue One (2016)
starwars:Death Trooper | Black Ops | blackout color=#5dff7a word=TSEW,TSEW,THUD,TSEW,THUD | @ Rogue One (2016)
starwars:Captain Phasma | Staff Strike | plant color=#d8dee8 | @ https://segmentnext.com/star-wars-battlefront-2-heroes-guide
starwars:General Hux | Starkiller Base | bomb color=#ff3b2a size=1.6 | @ The Force Awakens (2015)
starwars:Bo-Katan Kryze | For Mandalore | airstrike obj=missile fly say="For Mandalore!" | @ Star Wars: The Clone Wars
starwars:Cad Bane | Bounty Collected | carbonite color=#8d95a3 | @ Star Wars: The Clone Wars
starwars:Fennec Shand | From Two Ridges Away | shoot one color=#ffb347 | @ The Mandalorian (2020)
starwars:Aurra Sing | Long Rifle | shoot one color=#ff5a4b say="Got you." | @ Star Wars: The Clone Wars
starwars:Bossk | Sticky Bombs | house kind=tnt | @ https://segmentnext.com/star-wars-battlefront-2-heroes-guide
starwars:IG-88 | Target Terminated | shoot walk color=#ff5a4b | @ The Empire Strikes Back (1980)
starwars:Greedo | Shot Second | bangflag say="Oota goota?" | @ Star Wars (1977)
starwars:Cara Dune | Drop Trooper | piledriver word="DROPPED!" | @ The Mandalorian (2019)
starwars:Cobb Vanth | Marshal of Mos Pelgo | airstrike obj=missile pose=duck | @ The Mandalorian (2020)
starwars:Greef Karga | Guild Business | arrest word="BUSTED!" | @ The Mandalorian (2019)
starwars:Kuiil | I Have Spoken | onepunch color=#c9a05a say="I have spoken." word="SPOKEN!" | @ The Mandalorian (2019)
starwars:Migs Mayfeld | Third Arm | shoot walk color=#ffb347 | @ The Mandalorian (2019)
starwars:Captain Rex | Twin Pistols | shoot walk color=#58b8ff say="For the Republic!" | @ Star Wars: The Clone Wars
starwars:Commander Cody | Blast Him! | airstrike obj=laser pose=point color=#58b8ff say="Blast him!" | @ Revenge of the Sith (2005)
starwars:Hunter | Vibroknife | iai color=#ff8a4b | @ Star Wars: The Bad Batch
starwars:Wrecker | Boom! | bomb color=#ff8a2a say="Boom!" | @ Star Wars: The Bad Batch
starwars:Tech | A Simple Calculation | quiz color=#ffb347 ask="TECHNICALLY..." sub="What are your odds of standing up?" | @ Star Wars: The Bad Batch
starwars:Crosshair | Ricochet | shoot one color=#5dff7a | @ Star Wars: The Bad Batch
starwars:Omega | Energy Bow | shoot one color=#ff8fc8 | @ Star Wars: The Bad Batch
starwars:Qi'ra | Teräs Käsi | flurry color=#ff5a4b | @ Solo (2018)
starwars:Tobias Beckett | Trust No One | bangflag say="Trust no one." | @ Solo (2018)
starwars:Dryden Vos | Twin Petars | claws color=#ff5a4b glow=#ffb347 word="VWOOSH!" | @ Solo (2018)
starwars:Enfys Nest | Electroripper | whirl color=#58c8ff word="ENFYS!" | @ Solo (2018)
starwars:Wampa | Leftovers | flail | @ The Empire Strikes Back (1980)
starwars:Jar Jar Binks | Exsqueeze Me | curse color=#58c8ff say="Mesa sorry!" | @ The Phantom Menace (1999)
starwars:Watto | Only Money | clonk kind=wrench say="Mind tricks don't work on me!" | @ The Phantom Menace (1999)
starwars:Abeloth | Beloved Queen of the Stars | drag color=#5a3a6a eyes=#ffffff | @ Star Wars: Fate of the Jedi
starwars:The Father | Balance | chess color=#ffffff | @ Star Wars: The Clone Wars, the Mortis episodes
starwars:The Son | Dark Side of Mortis | souls color=#ff3b2a | @ Star Wars: The Clone Wars, the Mortis episodes
starwars:The Daughter | Light Side of Mortis | wings | @ Star Wars: The Clone Wars, the Mortis episodes
starwars:Darth Revan | Force Storm | tempest color=#c98bff | @ Star Wars: Knights of the Old Republic
starwars:Darth Bane | The Rule of Two | rush color=#ff4b4b black | @ Darth Bane: Path of Destruction (2006)
starwars:Darth Plagueis | The Tragedy of Darth Plagueis | lullaby color=#ff5a4b say="Did you ever hear the tragedy...?" | @ Revenge of the Sith (2005)
starwars:Exar Kun | The Spirits of Yavin | swarm kind=ghost color=#ff5a4b word="YAVIN!" | @ Tales of the Jedi (1993)

// Video games, second batch
games:Toad | Turnip Toss | squash obj=turnip say="Wahoo!" word="PLOP!" | @ Super Mario Bros. 2
games:Ash Ketchum | Pikachu, I Choose You | zap sky color=#ffe45c say="Pikachu, Thunderbolt!" | @ Pokémon
games:Professor Oak | Not the Time to Use That | quiz color=#ff5a4b ask="PROFESSOR OAK" sub="Are you a boy, or a girl?" | @ Pokémon Red and Blue
games:Cortana | Down She Goes | switchoff | @ Halo
games:Arbiter | Were It So Easy | plant color=#58b8ff say="Were it so easy." | @ Halo 3
games:Atreus | Light Arrows | airstrike obj=arrow flat color=#58c8ff | @ God of War (2018)
games:Nathan Drake | Grenade! | bomb color=#ff9a3c say="Oh, crap." | @ Uncharted
games:Sully | Parting Shot | shoot one color=#ffb347 say="Goddamn, kid." | @ Uncharted
games:Joel Miller | Brick | clonk kind=bag color=#a8583a word="BRICK!" | @ The Last of Us
games:Ellie | Stealth Takedown | blackout color=#8dffb0 word=TWIG,SHUFFLE,GASP,THUD,SHH | @ The Last of Us
games:Aloy | Critical Hit | launch color=#ff8a4b | @ Horizon Zero Dawn
games:Ratchet | Groovitron | lullaby color=#ff8fc8 say="Dance!" word="BOOGIE!" | @ Ratchet & Clank Future
games:Clank | Mr. Time Fixer | ages color=#8dffb0 | @ Ratchet & Clank Future: A Crack in Time
games:Sly Cooper | Gone With the Wallet | vanish color=#58b8ff say="Calling card." | @ Sly Cooper
games:Dr. Neo Cortex | Cortex Vortex | critter kind=toad color=#c98bff say="Into the Vortex!" | @ Crash Bandicoot
games:Lara Croft | Twin Pistols | shoot walk color=#8dffb0 | @ Tomb Raider
games:Big Boss | CQC | piledriver word="CQC!" | @ Metal Gear Solid 3
games:Sam Fisher | Lights Out | blackout color=#5dff7a | @ Splinter Cell
games:Geralt of Rivia | Igni, Then Silver | rush color=#ff9a3c through | @ The Witcher 3
games:Yennefer | Lilac and Gooseberries | portal color=#c98bff | @ The Witcher 3
games:Ciri | Blink | rush color=#8dffb0 air | @ The Witcher 3
games:Garrus Vakarian | Scoped and Dropped | shoot one color=#58b8ff say="Scoped and dropped." | @ Mass Effect 2
games:Mordin Solus | Had to Be Me | toasty hands color=#ffb347 say="Had to be me." word="INCINERATE!" | @ Mass Effect 3
games:Alyx Vance | Gravity Gloves | hurl kind=barrel color=#ffb347 | @ Half-Life: Alyx (2020)
games:Blinky | Game Over | chomp kind=ghost color=#ff3b2a self word="WAKA?" | @ Pac-Man
games:Ms. Pac-Man | Power Pellet | chomp kind=pac size=1.3 self word="WAKA WAKA!" | @ Ms. Pac-Man
games:Q*bert | Off the Pyramid | squash obj=ball color=#c98bff say="@!#?@!" word="@!#?@!" | @ Q*bert
games:Dr. Wily | Robot Masters | swarm kind=drone color=#ff5a4b word="ROBOTS!" | @ Mega Man
games:Dr. Light | Off Switch | arrest word="RECALLED!" | @ Mega Man
games:Chrono | Luminaire | bomb color=#8fd0ff size=1.5 | @ Chrono Trigger
games:Leon S. Kennedy | Suplex | piledriver word="SUPLEX!" | @ Resident Evil 4
games:Jill Valentine | Master of Unlocking | house | @ Resident Evil: "You were almost a Jill sandwich"
games:Albert Wesker | Phantom Dance | rush fists black color=#ff5a4b | @ Marvel vs. Capcom 3
games:Calamity Ganon | The Calamity | drag color=#7a1f4a eyes=#ff8a2a | @ Breath of the Wild
games:Rayman | Telescopic Fist | onepunch color=#ffb347 size=1.4 word="RAYMAN!" | @ Rayman
games:Jim Raynor | Hyperion Strike | airstrike obj=laser ships color=#58c8ff | @ Heroes of the Storm

// Middle-earth, second batch
lotr:Frodo Baggins | Light of Eärendil | stare color=#e8f4ff say="Aiya Eärendil!" | @ The Two Towers, the book: the phial of Galadriel
lotr:Meriadoc Brandybuck | Dragon Firework | fireworks card="GANDALF" word="DRAGON!" | @ The Fellowship of the Ring (2001)
lotr:Peregrin Took | The Big One | fireworks card="GANDALF" word="THE BIG ONE!" | @ The Fellowship of the Ring (2001)
lotr:Radagast | Friends with Wings | talons | @ The Hobbit; The Fellowship of the Ring
lotr:Boromir | Horn of Gondor | horn word="GONDOR!" | @ The Fellowship of the Ring (2001)
lotr:Faramir | Rangers of Ithilien | airstrike obj=arrow pose=point color=#4a7a4a | @ The Two Towers (2002)
lotr:Denethor II | The Pyre | toasty color=#ff8a2a word="PYRE!" | @ The Return of the King (2003)
lotr:Arwen Undómiel | The Ford of Bruinen | rampage ride=wave color=#8fc8f0 say="If you want him, come and claim him!" | @ The Fellowship of the Ring (2001)
lotr:Elrond | Flood of the Bruinen | tempest color=#8fd0ff | @ The Fellowship of the Ring
lotr:Celeborn | Bows of Lórien | airstrike obj=arrow pose=point color=#c8d2dc | @ The Fellowship of the Ring
lotr:Thranduil | Two Swords, No Expression | whirl color=#dfe7f2 word="SWISH!" | @ The Hobbit: The Battle of the Five Armies (2014)
lotr:Glorfindel | Rider of Light | rampage ride=horse self color=#ffffff | @ The Fellowship of the Ring
lotr:Círdan the Shipwright | The Last Ship | rampage ride=wave self color=#5aa8c8 | @ The Lord of the Rings
lotr:Gil-galad | Aeglos | launch color=#8fd0ff | @ The Silmarillion
lotr:Celebrimbor | Forged Anew | squash obj=anvil color=#c8d2dc pose=overhead word="CLANG!" | @ The Silmarillion
lotr:Isildur | The Broken Blade | iai color=#dfe7f2 cuts=1 | @ The Fellowship of the Ring (2001)
lotr:Elendil | Narsil | greatsword color=#ffe9a8 | @ The Silmarillion
lotr:Anárion | Siege of Barad-dûr | squash obj=meteor color=#ff8a2a pose=point | @ The Silmarillion
lotr:Éomer | Riders of Rohan | rampage ride=horse color=#c9a05a word="ROHAN!" | @ The Two Towers (2002)
lotr:Gríma Wormtongue | Poisoned Words | lullaby color=#8dff6a say="You look tired..." | @ The Two Towers (2002)
lotr:Quickbeam | Hasty for an Ent | tree wood=#8a6a42 color=#5a9a3a say="Hoom!" | @ The Two Towers
lotr:Khamûl the Easterling | Morgul Blade | souls color=#8dffc9 | @ Unfinished Tales
lotr:Mouth of Sauron | Bad News | horn mouth color=#ff8a4b word="BLAH BLAH!" | @ The Return of the King (2003)
lotr:Gwaihir | The Eagles Are Coming | talons self | @ The Hobbit; The Return of the King
lotr:Thorondor | King of Eagles | talons self color=#6a5a48 dark=#3f3428 head=#d8c8a8 | @ The Silmarillion
lotr:Landroval | Brother of Gwaihir | talons self color=#a87a44 dark=#6a4a26 | @ The Return of the King
lotr:Thorin Oakenshield | Orcrist | iai color=#8fd0ff say="Du bekâr!" | @ The Hobbit: The Battle of the Five Armies (2014)
lotr:Balin | An Old Trick | clonk kind=cane color=#c8d2dc | @ The Hobbit
lotr:Dwalin | Hammer Time | plant color=#8d95a3 word="THUNK!" | @ The Hobbit
lotr:Dáin II Ironfoot | Head-Butt | onepunch color=#ffb347 say="Sod off!" word="HEAD-BUTT!" | @ The Hobbit: The Battle of the Five Armies (2014)
lotr:Glóin | Tossed Axe | disarm color=#c8d2dc | @ The Hobbit
lotr:Beorn | Bear Hug | pieces word="CRUNCH!" | @ The Hobbit
lotr:Beorn|Beorn (Bear Form) | Bear With Me | flail | @ The Hobbit
lotr:Azog | Pale Orc | whirl color=#d8dee8 word="AZOG!" | @ The Hobbit: The Battle of the Five Armies (2014)
lotr:Bolg | Mace | plant color=#5a616e word="WHAM!" | @ The Hobbit: The Battle of the Five Armies (2014)
lotr:Uglúk | Back on the Menu | chomp kind=plain color=#4a4a3a say="Meat's back on the menu, boys!" | @ The Two Towers (2002)
lotr:Shagrat | Tower Guard | flurry color=#ff8a4b | @ The Return of the King
lotr:Gorbag | Bag Snatched | vanish color=#8dff6a say="Mine now." | @ The Return of the King
lotr:Troll Chieftain | Troll Foot | squash obj=boot color=#6a6a5a size=1.5 self | @ The Return of the King (2003)
lotr:Fëanor | Fire of the Silmarils | bomb color=#fff2c0 size=1.3 | @ The Silmarillion
lotr:Fingolfin | Seven Wounds | rush color=#bfe9ff | @ The Silmarillion: the duel with Morgoth
lotr:Finwë | First King of the Noldor | disarm color=#ffd23f | @ The Silmarillion
lotr:Finarfin | Host of the Valar | airstrike obj=arrow color=#ffd23f pose=call | @ The Silmarillion
lotr:Maedhros | Left-Handed | iai neck color=#ff8a4b | @ The Silmarillion
lotr:Maglor | The Noldolantë | lullaby color=#8fd0ff | @ The Silmarillion
lotr:Celegorm | The Fair Hunter | patronus kind=dog color=#f0e8d0 word="HOUND!" | @ The Silmarillion
lotr:Caranthir | Quickest to Anger | flail | @ The Silmarillion
lotr:Curufin | Angrist | disarm color=#c9b6ff say="I'll take that." | @ The Silmarillion
lotr:Amrod | Twin Hunters | copycat color=#ff8a4b | @ The Silmarillion
lotr:Amras | Twin Hunters | copycat color=#ffb347 | @ The Silmarillion
lotr:Finrod Felagund | Song Against Song | horn mouth color=#ffe9a8 word="LA LAAA!" | @ The Silmarillion: the song duel with Sauron
lotr:Turgon | Glamdring | iai color=#bfe9ff | @ The Silmarillion
lotr:Aredhel | White Lady | rampage ride=horse self color=#ffffff word="GALLOP!" | @ The Silmarillion
lotr:Idril Celebrindal | The Secret Way | pit | @ The Silmarillion
lotr:Tuor | Ulmo's Wave | rampage ride=wave self | @ The Silmarillion
lotr:Eärendil | Vingilot | bomb fly color=#e8f4ff size=1.4 star | @ The Silmarillion
lotr:Elwing | On White Wings | talons color=#f4f8ff dark=#c8d8e8 head=#ffffff say="Fly!" | @ The Silmarillion
lotr:Dior Eluchíl | The Nauglamír | stare color=#ffe9a8 | @ The Silmarillion
lotr:Lúthien Tinúviel | The Song That Put Morgoth to Sleep | lullaby color=#c9b6ff | @ The Silmarillion
lotr:Beren Erchamion | A Leap from the Ground | piledriver word="BEREN!" | @ The Silmarillion
lotr:Húrin Thalion | Day Shall Come Again | rush color=#ffd23f say="Day shall come again!" | @ The Silmarillion
lotr:Túrin Turambar | Gurthang | greatsword color=#3a3a4a | @ The Silmarillion
lotr:Nienor Níniel | Forgetting | dreamfall color=#8fd0ff | @ The Silmarillion
lotr:Thingol | Aranrúth | iai color=#c9b6ff | @ The Silmarillion
lotr:Melian | The Girdle | forcefield color=#8dffb0 | @ The Silmarillion
lotr:Beleg Cúthalion | Strongbow | shoot one color=#2a2a34 | @ The Silmarillion
lotr:Mablung | Heavy Hand | onepunch color=#c9a05a word="HEAVY HAND!" | @ The Silmarillion
lotr:Huan the Hound | Greatest of Hounds | fetch word="GOOD BOY!" | @ The Silmarillion
lotr:Carcharoth | The Red Maw | chomp color=#5a2a2a dark=#2a1010 self size=1.2 | @ The Silmarillion
lotr:Glaurung | Dragon-Spell | stare fire color=#ffd23f | @ The Silmarillion
lotr:Ancalagon the Black | Fall of Ancalagon | squash obj=fist color=#2a2a34 size=1.8 self word="CRUSH!" | @ The Silmarillion
lotr:Gothmog (Lord of Balrogs) | Whips of Flame | lash color=#ff8a2a | @ The Silmarillion
lotr:Ecthelion of the Fountain | Into the Fountain | piledriver word="SPLASH!" | @ The Fall of Gondolin
lotr:Ar-Pharazôn | The Great Armament | airstrike obj=arrow pose=point color=#ffd23f | @ The Silmarillion
lotr:Tar-Míriel | The Great Wave | rampage ride=wave color=#3a6a8a | @ The Silmarillion
lotr:Amandil | Lord of Andúnië | disarm color=#8fd0ff | @ The Silmarillion
lotr:Tar-Palantir | The Far-Sighted | quiz color=#ffb347 ask="THE PALANTÍR SEES" sub="What will happen to you next?" | @ The Silmarillion
lotr:Tar-Aldarion | The Mariner King | hurl kind=barrel color=#8fd0ff | @ Unfinished Tales
lotr:Manwë | Winds of Manwë | tempest color=#d8ecff | @ The Silmarillion
lotr:Varda (Elbereth) | Kindler of the Stars | airstrike obj=star color=#ffffff pose=armsUp | @ The Silmarillion
lotr:Ulmo | Lord of Waters | engulf color=#2f7ab8 word="GLUG!" | @ The Silmarillion
lotr:Aulë | The Hammer of the Smith | squash obj=hammer size=1.6 pose=overhead word="AULË!" | @ The Silmarillion
lotr:Yavanna | Giver of Fruits | tree color=#e0b84a leaf=#c8d8e8 | @ The Silmarillion: the Two Trees
lotr:Námo (Mandos) | The Doom of Mandos | souls color=#c9b6ff say="Your doom is spoken." | @ The Silmarillion
lotr:Vairë | Woven Into the Tapestry | paper color=#c98bff | @ The Silmarillion
lotr:Irmo (Lórien) | Gardens of Lórien | dreamfall color=#8dffb0 | @ The Silmarillion
lotr:Estë | Rest | lullaby color=#d8d0e8 say="Rest." | @ The Silmarillion
lotr:Nienna | A Thousand Tears | bubbles color=#8fd0ff | @ The Silmarillion
lotr:Oromë | The Valaróma | horn trim=#ffe9a8 word="VALARÓMA!" | @ The Silmarillion
lotr:Vána | Ever-Young | kiss color=#ff8fc8 | @ The Silmarillion
lotr:Tulkas | Laughs While Wrestling | piledriver word="HA HA HA!" | @ The Silmarillion
lotr:Nessa | Swifter Than Deer | patronus kind=doe color=#d8ffb0 word="CATCH ME!" | @ The Silmarillion
lotr:Ossë | Storm at Sea | tempest color=#58a8c8 | @ The Silmarillion
lotr:Uinen | Lady of the Calms | lullaby color=#58c8c0 | @ The Silmarillion
lotr:Arien | The Sun | bomb fly color=#ffb347 size=1.6 | @ The Silmarillion
lotr:Tilion | The Moon | squash obj=moon size=1.5 pose=lift word="MOON!" | @ The Silmarillion

// Harry Potter, second batch
harrypotter:Harry Potter | Expecto Patronum | patronus kind=stag say="Expecto Patronum!" | @ https://harrypotter.fandom.com/wiki/Patronus_Charm
harrypotter:Ron Weasley | Wizard Chess | squash obj=rook size=1.3 say="Checkmate." word="CHECKMATE!" | @ Philosopher's Stone (2001)
harrypotter:Ron Weasley > Troll Chieftain | Wingardium Leviosa | squash obj=hammer color=#8a5a30 say="Wingardium Leviosa!" | @ Philosopher's Stone (2001)
harrypotter:Minerva McGonagall | Piertotum Locomotor | copycat color=#b8b0a0 say="Piertotum Locomotor!" | @ Deathly Hallows - Part 2 (2011)
harrypotter:Minerva McGonagall|McGonagall (Animagus Cat) | Claws Out | claws color=#ffffff word="HISS!" | @ Philosopher's Stone (2001)
harrypotter:Sirius Black | Nice One, James | launch color=#ff5a4b | @ Order of the Phoenix (2007)
harrypotter:Sirius Black|Sirius (Animagus Dog) | Padfoot | fetch color=#8d95a3 word="PADFOOT!" | @ Prisoner of Azkaban (2004)
harrypotter:Remus Lupin | Riddikulus | critter kind=toad say="Riddikulus!" word="RIDDIKULUS!" | @ Prisoner of Azkaban (2004)
harrypotter:Remus Lupin|Werewolf Remus Lupin | Full Moon | claws color=#d8dee8 word="AWOOO!" | @ Prisoner of Azkaban (2004)
harrypotter:James Potter | Levicorpus | flail say="Levicorpus!" | @ Order of the Phoenix (2007)
harrypotter:Lily Potter | A Mother's Protection | forcefield color=#ffb8c8 | @ Philosopher's Stone (2001)
harrypotter:Luna Lovegood | Hare Patronus | patronus kind=hare say="Expecto Patronum!" | @ https://harrypotter.fandom.com/wiki/Patronus_Charm
harrypotter:Ginny Weasley | Reducto | shatter shot say="Reducto!" | @ Order of the Phoenix (2007)
harrypotter:Fred Weasley | Wildfire Whiz-Bangs | fireworks | @ Order of the Phoenix (2007)
harrypotter:George Weasley | Puking Pastille | puff size=1.4 word="BLEURGH!" | @ Weasleys' Wizard Wheezes
harrypotter:Molly Weasley | Howler | horn kind=letter color=#ff8a4b word="HOW DARE YOU!" | @ Chamber of Secrets (2002)
harrypotter:Arthur Weasley | Flying Ford Anglia | rampage ride=car color=#8fd8e8 word="HONK!" | @ Chamber of Secrets (2002)
harrypotter:Percy Weasley | Ministry Paperwork | arrest word="FORM 27-B!" | @ Harry Potter
harrypotter:Bill Weasley | Curse-Breaker | bomb color=#c98bff | @ Harry Potter
harrypotter:Charlie Weasley | A Friend from Romania | chomp kind=dragon color=#7a5a3a | @ Goblet of Fire (2005)
harrypotter:Lucius Malfoy | The Cane | clonk kind=cane color=#2a2a34 | @ Chamber of Secrets (2002)
harrypotter:Narcissa Malfoy | A Quiet Word | stare color=#d8dee8 | @ Deathly Hallows - Part 2 (2011)
harrypotter:Rodolphus Lestrange | Bombarda | bomb color=#8dff6a | @ Harry Potter
harrypotter:Barty Crouch Jr. | The Goblet Is a Portkey | portal color=#58b8ff | @ Goblet of Fire (2005)
harrypotter:Peter Pettigrew | Silver Hand | choke hand | @ Goblet of Fire (2005)
harrypotter:Peter Pettigrew|Scabbers (Animagus Rat) | One Nasty Bite | leaper | @ Prisoner of Azkaban (2004)
harrypotter:Regulus Black | The Lake of Inferi | drag color=#3a4a4a eyes=#d8ffd8 | @ Half-Blood Prince (2009)
harrypotter:Dolores Umbridge | I Must Not Tell Lies | quiz color=#ff8fc8 ask="WRITE IT OUT" sub="I must not tell lies." | @ Order of the Phoenix (2007)
harrypotter:Kingsley Shacklebolt | Lynx Patronus | patronus kind=cat | @ https://harrypotter.fandom.com/wiki/Patronus_Charm
harrypotter:Alastor Moody | The Amazing Bouncing Ferret | critter say="Constant vigilance!" | @ Goblet of Fire (2005)
harrypotter:Nymphadora Tonks | Wolf Patronus | patronus kind=dog | @ https://harrypotter.fandom.com/wiki/Patronus_Charm
harrypotter:Aberforth Dumbledore | Goat Patronus | patronus kind=goat word="BAAAA!" | @ https://harrypotter.fandom.com/wiki/Patronus_Charm
harrypotter:Gellert Grindelwald | Protego Diabolica | toasty color=#58b8ff word="DIABOLICA!" say="Protego Diabolica!" | @ The Crimes of Grindelwald (2018)
harrypotter:Gellert Grindelwald|Grindelwald with Elder Wand | For the Greater Good | lash color=#58b8ff | @ The Crimes of Grindelwald (2018)
harrypotter:Newt Scamander | Out of the Case | menagerie color=#c9a05a dark=#8a6a3a word="OOPS!" | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Tina Goldstein | You're Under Arrest | arrest | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Queenie Goldstein | I Heard That | kiss color=#ff8fc8 | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Jacob Kowalski | Right Hook | onepunch color=#c9a05a word="POW!" | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Credence Barebone | Let It Out | launch color=#4a4a5a | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Credence Barebone|Obscurial Credence | Obscurial | inhale color=#2a2a34 word="FWOOOM!" | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Leta Lestrange | No More Words | curse color=#c98bff | @ The Crimes of Grindelwald (2018): she silences a classmate
harrypotter:Theseus Scamander | War Hero | disarm kind=wand color=#58b8ff say="Expelliarmus!" | @ The Crimes of Grindelwald (2018)
harrypotter:Yusuf Kama | Unbreakable | lash color=#ffb347 | @ The Crimes of Grindelwald (2018)
harrypotter:Seraphina Picquery | Madam President | zap color=#ffe9a8 | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Nagini | Sudden Strike | chomp color=#4a5a3a dark=#2a3a22 self | @ Deathly Hallows - Part 1 (2010)
harrypotter:Nagini|Nagini (Human Maledictus) | The Blood Curse | drag color=#4a5a3a eyes=#ffe45c | @ The Crimes of Grindelwald (2018)
harrypotter:Kreacher | The Locket | clonk kind=pan say="Kreacher lives to serve." | @ Deathly Hallows, the book: he fights with a ladle
harrypotter:Winky | Snap | launch color=#ffb8c8 | @ Goblet of Fire
harrypotter:Griphook | Gringotts Vault | chained card="VAULT 713" word="LOCKED IN!" | @ Deathly Hallows - Part 2 (2011)
harrypotter:Filius Flitwick | Swish and Flick | hurl kind=book color=#8fd0ff say="Swish and flick!" | @ Philosopher's Stone (2001)
harrypotter:Pomona Sprout | Mandrake | horn kind=pot color=#d8b88a word="WAAAAAH!" | @ Chamber of Secrets (2002)
harrypotter:Horace Slughorn | Draught of Living Death | lullaby color=#c98bff | @ Half-Blood Prince (2009)
harrypotter:Sybill Trelawney | Crystal Ball | squash obj=ball color=#c8d8f8 say="I see... trouble." word="FORESEEN!" | @ Deathly Hallows, the book: she throws crystal balls
harrypotter:Gilderoy Lockhart | Obliviate | nomore color=#ffb8e8 say="Obliviate!" | @ Chamber of Secrets (2002)
harrypotter:Quirinus Quirrell | Troll in the Dungeon | squash obj=boot color=#7a8a72 say="Troll! In the dungeon!" | @ Philosopher's Stone (2001)
harrypotter:Argus Filch | Detention | chained card="DETENTION" word="DETENTION!" | @ Harry Potter
harrypotter:Madam Poppy Pomfrey | Straight to the Hospital Wing | lullaby color=#ffffff say="Bed. Now." | @ Harry Potter
harrypotter:Madam Hooch | Flying Lesson | quidditch color=#c8d2dc word="UP!" say="Up!" | @ Philosopher's Stone (2001)
harrypotter:Ollivander | Apparently Not | hurl kind=crate color=#ffb347 say="No, not that one." word="WRONG WAND!" | @ Philosopher's Stone (2001)
harrypotter:Rita Skeeter | Front Page | paper color=#8dff6a | @ Goblet of Fire (2005)
harrypotter:Rita Skeeter|Rita Skeeter (Beetle Animagus) | Bugged | bugsize color=#8dff6a word="SCOOP!" | @ Goblet of Fire
harrypotter:Cornelius Fudge | He's Not Back | bangflag say="All perfectly normal!" | @ Order of the Phoenix (2007)
harrypotter:Rufus Scrimgeour | Head of the Aurors | disarm kind=wand color=#ffb347 | @ Deathly Hallows - Part 1 (2010)
harrypotter:Pius Thicknesse | Imperius | copycat color=#8dff6a say="Imperio!" | @ Deathly Hallows - Part 1 (2010)
harrypotter:Amelia Bones | Cleared of All Charges. Not You. | arrest word="GUILTY!" | @ Order of the Phoenix (2007)
harrypotter:Cho Chang | Swan Patronus | patronus kind=swan | @ https://harrypotter.fandom.com/wiki/Patronus_Charm
harrypotter:Cedric Diggory | A Dog for a Dragon | patronus kind=dog color=#e8d8a8 word="LABRADOR!" | @ Goblet of Fire, the book: he turns a rock into a Labrador
harrypotter:Fleur Delacour | Veela Charm | kiss color=#8fd0ff | @ Goblet of Fire (2005)
harrypotter:Viktor Krum | Wronski Feint | quidditch color=#d63a34 word="KRUM!" | @ Goblet of Fire, the book
harrypotter:Karkaroff | I Have Names! | souls color=#8dff6a | @ Goblet of Fire (2005)
harrypotter:Madame Maxime | Beauxbatons Carriage | rampage ride=horse color=#d8b88a word="NEIGH!" | @ Goblet of Fire (2005)
harrypotter:Oliver Wood | Bludger Practice | quidditch color=#d63a34 | @ Philosopher's Stone (2001)
harrypotter:Seamus Finnigan | Proclivity for Pyrotechnics | fuse color=#ff9a3c word="BOOM!" | @ Harry Potter: his spells blow up in his face
harrypotter:Dean Thomas | Red Card | flurry color=#d63a34 | @ Philosopher's Stone, the book: he is a football fan
harrypotter:Lavender Brown | Won-Won | kiss color=#c98bff | @ Half-Blood Prince (2009)
harrypotter:Parvati Patil | Jack-in-the-Box | whim say="Riddikulus!" color=#ff8fc8 | @ Prisoner of Azkaban (2004)
harrypotter:Padma Patil | Ravenclaw Wit | quiz color=#58b8ff ask="RAVENCLAW DOOR" sub="Where do vanished objects go?" | @ Deathly Hallows, the book
harrypotter:Lee Jordan | And It's Another Ten Points! | horn mouth color=#ffd23f word="JORDAN!" | @ Philosopher's Stone (2001)
harrypotter:Pansy Parkinson | Densaugeo | curse color=#8dff6a | @ Harry Potter
harrypotter:Vincent Crabbe | Fiendfyre | chomp kind=dragon color=#ff7a2a size=1.3 | @ Deathly Hallows, the book: he conjures it
harrypotter:Gregory Goyle | Big Fists | onepunch color=#8dff6a word="GOYLE!" | @ Harry Potter
harrypotter:Salazar Slytherin | The Chamber Opens | drag color=#2a4a2a eyes=#ffe45c | @ Chamber of Secrets
harrypotter:Godric Gryffindor | The Sword of Gryffindor | greatsword color=#ff5a4b | @ Harry Potter
harrypotter:Rowena Ravenclaw | Moving Staircases | kaleidoscope color=#58b8ff | @ Harry Potter: she designed the ever-changing castle
harrypotter:Helga Hufflepuff | Badger | patronus kind=dog color=#ffe45c word="BADGER!" | @ Harry Potter: the badger of her house
harrypotter:The Grey Lady (Helena Ravenclaw) | Straight Through You | phase color=#c8d8e8 | @ Deathly Hallows - Part 2 (2011)
harrypotter:Nearly Headless Nick | Nearly Headless? | bangflag say="Like this!" | @ Philosopher's Stone (2001)
harrypotter:Bloody Baron | Chains in the Dark | chained card="THE BARON" word="CLANK!" | @ Harry Potter
harrypotter:Moaning Myrtle | Down the Toilet | rampage ride=wave self color=#8fc8d8 word="FLUSH!" | @ Goblet of Fire (2005)
harrypotter:Aragog | Children, Dinner | swarm kind=ant color=#2a2420 word="SPIDERS!" | @ Chamber of Secrets (2002)
harrypotter:Buckbeak | Bow First | talons self color=#a8b0b8 dark=#6a727c | @ Prisoner of Azkaban (2004)
harrypotter:Fawkes | Go for the Eyes | talons self color=#e0522c dark=#a82f1c head=#ffb347 | @ Chamber of Secrets (2002)
harrypotter:Norbert (Norberta) | Hiccup | toasty color=#ff9a3c word="HIC!" | @ Philosopher's Stone (2001)
harrypotter:Thestral | Now You See It | blackout color=#c9b6ff word=FLAP,SNORT,CLOP,CHOMP,FLAP | @ Order of the Phoenix (2007)
harrypotter:Hedwig | Special Delivery | talons self color=#f8f8f4 dark=#d0d0c8 head=#ffffff cry="HOOT!" word="DELIVERED!" | @ Philosopher's Stone (2001)
harrypotter:Crookshanks | Cleverer Than He Looks | claws color=#ffb347 word="MRROW!" | @ Prisoner of Azkaban (2004)
harrypotter:Niffler | Shiny! | vanish color=#ffd23f | @ Fantastic Beasts and Where to Find Them (2016): takes everything you have on you
harrypotter:Bowtruckle (Pickett) | Bigger Branches | tree color=#8dd05a wood=#7a9a4a | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Thunderbird (Frank) | Storm Bringer | tempest color=#ffe9a8 | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Zouwu | A Thousand Miles a Day | menagerie color=#d86a4a dark=#8a3a2a word="ZOUWU!" | @ The Crimes of Grindelwald (2018)
harrypotter:Obscurus | Black Storm | inhale color=#1a1a24 word="FWOOSH!" | @ Fantastic Beasts and Where to Find Them (2016)
harrypotter:Fluffy | Three Heads, One Snack | chomp color=#5a4030 dark=#3a2a20 self size=1.3 word="CHOMP! x3" | @ Philosopher's Stone (2001)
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
