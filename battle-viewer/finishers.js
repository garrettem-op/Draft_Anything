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
harrypotter:Harry Potter | Expecto Patronum | rampage ride=horse color=#cfe8ff say="Expecto Patronum!" | @ Prisoner of Azkaban (2004)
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
