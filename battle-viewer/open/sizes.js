// How tall everybody really is, in metres, so that they stand in true proportion to one another.
// Pokémon are their Pokédex heights; the rest are the figures given by their own films, shows, comics and games, or a close
// estimate where none is given. Whoever is not listed is an ordinary adult (see `usual`). Animals and dragons count as they rear up.
const T=`
mcu
 1.8 aldrich-killian
.95 rocket miek .7 sprite 1.35 franklin-richards 1.4 mole-man .8 cosmo-the-spacedog .9 h-e-r-b-i-e
 1.6 wolverine kitty-pryde mj katy ned-leeds yelena-belova darcy-lewis monica-rambeau ironheart ms-marvel shuri america-chavez cassandra-nova aunt-may wong
 1.65 the-wasp janet-van-dyne kate-bishop scarlet-witch nakia jimmy-woo echo makkari sersi agatha-harkness invisible-woman jean-grey miles-morales peggy-carter sharon-carter pepper-potts maria-hill valentina-allegra-de-fontaine mantis ghost 1.7 the-ancient-one jessica-jones ajak
 1.73 bruce-banner elektra okoye rogue professor-x 1.75 hawkeye ant-man human-torch storm mystique gamora daredevil iron-fist xu-wenwu nightcrawler 1.8 annihilus captain-marvel star-lord vision electro valkyrie thena hank-pym
 1.83 ayo beast sandman whiplash the-punisher erik-selvig mordo carnage captain-carter sif 1.88 captain-america black-panther falcon winter-soldier doctor-strange deadpool john-walker taskmaster red-skull magneto wonder-man namor adam-warlock sentry blade moon-knight
 1.93 iron-man war-machine loki silver-surfer mister-sinister gilgamesh drax yondu corvus-glaive 1.98 thor luke-cage doctor-doom sabretooth hercules red-guardian m-baku attuma kang-the-conqueror zeus vulcan 2 odin hela heimdall ultron she-hulk gladiator-marvel obadiah-stane taserface venom kingpin mephisto knull proxima-midnight
 2.1 the-thing smart-hulk korg gorr-the-god-butcher ghost-rider-johnny-blaze apocalypse 2.26 colossus ronan-the-accuser 2.35 abomination red-hulk 2.45 thanos juggernaut 2.7 cull-obsidian
 6.5 bill-foster 1.85 ego 12 the-watcher 35 surtur
 30 dormammu 40 great-protector 80 dweller-in-darkness
 200
 1.7 black-widow 1.78 spider-man 2.39 groot 2.44 hulk 610 eson-the-searcher nezarr-the-calculator ziran-the-tester jemiah-the-analyzer gammenon-the-gatherer hargen-the-measurer oneg-the-prober tefral-the-surveyor 1609 galactus 6096 exitar-the-exterminator 482803 tiamut-the-dreaming-celestial 25750000 arishem-the-judge
toons
 1.27 timmy-turner 1.07 cosmo 1.07 wanda 1.98 the-crimson-chin 1.75 mermaid-man 1.68 barnacle-boy
 .12 tweety .2 speedy-gonzales michigan-j-frog .25 sebastian .3 mushu .3 lumiere .5 mike-wazowski .4 snoopy
 .6 timon master-shifu .55 garfield tom road-runner .7 pluto daffy-duck pepe-le-pew sylvester marvin-the-martian courage-the-cowardly-dog .9 donald-duck lilo tasmanian-devil bluey blossom bubbles buttercup dexter scooby-doo pumbaa
 1 bugs-bunny lola-bunny porky-pig yosemite-sam edna-mode charlie-brown lucy-van-pelt peppermint-patty 1.1 wile-e-coyote mojo-jojo foghorn-leghorn bandit twilight-sparkle rainbow-dash pinkie-pie 1.15 dash 1.2 phil donkey elmer-fudd scar mufasa simba 1.25 goofy
 1.2 toph-beifong lightning-mcqueen shere-khan 1.37 aang peter-pan 1.42 ben-tennyson 1.4 master-splinter barney-rubble amethyst quasimodo ice-king 1.45 violet katara sokka morty 1.5 leonardo raphael michelangelo donatello tigress 1.55 zuko snow-white ariel velma light-fury
 1.6 mulan moana jasmine belle esmeralda anna uncle-iroh flame-princess princess-bubblegum aladdin 1.65 cinderella lapis-lazuli popeye 1.7 elsa hank-hill bob-belcher 1.75 fred-flintstone homer-simpson 1.8 po yogi-bear hercules fred-jones shaggy 1.85 marge-simpson johnny-bravo frozone jafar maleficent captain-planet elastigirl
 1.9 king-triton shan-yu baloo hades 1.95 bluto gaston beast 2 mr-incredible 2.1 maui 2.13 shrek 2.3 sulley pink-diamond 2.4 ursula 2.6 genie 3.5 manny-ice-age 6 dragon-shrek 7 white-diamond 10.5 megatron 15
 .0127 plankton .097 mr-krabs .102 spongebob-squarepants .117 sandy-cheeks .13 jerry .145 squidward .152 patrick-star .16 remy .29 buzz-lightyear .38 woody .69 mickey-mouse minnie-mouse .75 wall-e .9 stitch .914 puss-in-boots 1.02 olaf 1.2 bart-simpson lisa-simpson 8.53 optimus-prime 15.24 the-iron-giant
muppets
 .1 slimey-the-worm .15 cotterpin-doozer .25 little-bird honkers sprocket- .3 rizzo-the-rat robin-the-frog .4 camilla-the-chicken pepe-the-king-prawn bernice .45 gobo-fraggle wembley-fraggle boober-fraggle mokey-fraggle red-fraggle uncle-traveling-matt cantus murray-monster- .5 beaker- bean-bunny emmet-otter ma-otter sal-minella philo-and-gunge
 .65 kermit-the-frog constantine .7 elmo abby-cadabby baby-bear curly-bear hoots-the-owl .75 gonzo scooter dr-bunsen-honeydew zoe rosita prairie-dawn sprocket ernie statler waldorf .85 miss-piggy annie-sue fozzie-bear grover oscar-the-grouch rowlf-the-dog walter beaker the-count roosevelt-franklin ji-young forgetful-jones lefty-the-salesman frazzle murray-monster .95 telly-monster cookie-monster bert swedish-chef sam-eagle animal lew-zealand crazy-harry mahna-mahna marvin-suggs uncle-deadly dr-julius-strangepork the-newsman pops hilda lips zoot janice floyd-pepper dr-teeth clifford link-hogthrob johnny-fiama spa-am guy-smiley mr-johnson sherlock-hemlock the-amazing-mumford grundgetta bruno-the-trashman- two-headed-monster
 1.1 barkley beauregard 1.6 gladys-the-cow doc 1.7 marjory-the-trash-heap 1.8 seymour bruno-the-trashman herry-monster 2 bobo-the-bear 2.3 thog doglion big-mean-carl 2.49 big-bird mr-snuffleupagus 2.6 sweetums 6.7 junior-gorg ma-gorg 7 pa-gorg
games
 1.2 ice-climbers 1.6 roy 1.67 slippy-toad 1.7 peppy-hare
 .4 meta-knight pikachu clank .5 jigglypuff pac-man ms-pac-man blinky q-bert .55 tom-nook diddy-kong .8 tails toad spyro 1 shadow-the-hedgehog knuckles amy-rose crash-bandicoot isabelle .9 rayman 1.1 sly-cooper dr-neo-cortex 1.3 ness mega-man atreus king-dedede sun-wukong 1.4 ash-ketchum
 1.5 ratchet fox-mccloud falco-lombardi wario 1.5 mario 1.55 yoshi sakura-kasugano ellie dr-wily 1.6 cammy jinx tracer aerith-gainsborough sora 1.65 luigi tifa-lockhart ciri jill-valentine marth chrono alyx-vance zelda chun-li 1.7 link creeper charizard mordin-solus ezreal cortana 1.75 chell cloud-strife lara-croft
 1.8 steve professor-oak 1.85 dr-eggman princess-peach 1.9 samus-aran captain-falcon marcus-fenix duke-nukem kratos- sagat- garrus-vakarian blanka raiden-mk 1.95 sephiroth doomguy m-bison dovahkiin arthas-menethil 2 mewtwo pyramid-head shang-tsung goro- 2.05 donkey-kong 2.1 kratos zangief winston thrall jax spawn 2.23 reinhardt ganondorf sagat
 2.3 illidan-stormrage bayonetta wreck-it-ralph 2.4 arbiter glados 2.45 goro shao-kahn 2.6 bowser motaro 11 alduin 14 calamity-ganon
 .203 kirby .99 sonic-the-hedgehog 2.18 master-chief
starwars
 1.85 dash-rendar
 .34 grogu .66 yoda .67 bb-8 .8 wicket .85 chopper 1 watto gonk-droid 1.09 r2-d2 1.24 maz-kanata 1.35 omega kuiil 1.5 leia-organa 1.57 rose-tico sabine-wren 1.63 cassian- jyn-erso qi-ra 1.65 padme-amidala ezra-bridger 1.7 rey nien-nunb- mon-mothma fennec-shand bo-katan-kryze 1.6 nien-nunb lando-
 1.72 luke-skywalker wedge-antilles poe-dameron emperor-palpatine aayla-secura hera-syndulla cara-dune- 1.75 darth-maul c-3po greedo chirrut-imwe cassian-andor 1.78 finn asajj-ventress lando-calrissian admiral-holdo 1.8 admiral-ackbar han-solo cal-kestis 1.83 boba-fett jango-fett captain-rex commander-cody stormtrooper droideka 1.88 mace-windu qui-gon-jinn ahsoka-tano anakin-skywalker plo-koon kylo-ren kanan-jarrus aurra-sing
 1.9 bossk count-dooku bail-organa cad-bane 1.93 battle-droid ig-11 ig-88 savage-opress grand-inquisitor jar-jar-binks kit-fisto baze-malbus wrecker darth-nihilus darth-bane darth-plagueis 2 captain-phasma death-trooper abeloth the-father the-son the-daughter 2.03 darth-vader 2.1 zeb-orrelios 2.16 general-grievous k-2so supreme-leader-snoke 2.28 chewbacca 1.75 jabba-the-hutt 3 wampa 5 rancor
dc
 .64 krypto .9 mister-mxyzptlk .2 the-atom-ray-palmer 1.37 robin-damian-wayne jon-kent 1.57 penguin 1.6 blue-beetle-jaime-reyes amanda-waller 1.65 raven cassandra-cain batgirl-barbara-gordon supergirl-kara-zor-el red-robin-tim-drake static killer-frost cheetah harley-quinn poison-ivy black-canary zatanna talia-al-ghul circe death-of-the-endless
 1.7 catwoman vixen huntress hawkgirl superboy-conner-kent 1.75 mera alfred-pennyworth commissioner-james-gordon captain-cold beast-boy 1.8 nightwing power-girl batwoman the-flash-barry-allen the-flash-wally-west reverse-flash-eobard-thawne zoom-hunter-zolomon john-constantine red-hood 1.83 wonder-woman deadshot scarecrow two-face lucifer-morningstar
 1.85 aquaman hawkman plastic-man black-lightning green-lantern-john-stewart red-tornado lex-luthor joker 1.88 batman green-arrow doctor-fate firestorm black-manta ocean-master ra-s-al-ghul mr-freeze 1.91 superman bizarro general-zod black-adam shazam starfire captain-atom doctor-manhattan 1.93 deathstroke etrigan larfleeze peacemaker saint-walker 1.98 cyborg brainiac big-barda 2.01 martian-manhunter sinestro bane dream-of-the-endless
 2.1 swamp-thing 2.29 lobo atrocitus kilowog 2.4 ares-dc killer-croc clayface king-shark 2.1 gorilla-grodd 2.65 doomsday solomon-grundy 6 trigon 18 giganta 30 anti-monitor perpetua the-spectre
 2.67 darkseid
lotr
 1.07 frodo-baggins samwise-gamgee bilbo-baggins 1.12 gollum-smeagol 1.2 meriadoc-brandybuck peregrin-took 1.35 balin gloin gimli thorin-oakenshield dain-ii-ironfoot 1.4 dwalin 1.5 shagrat gorbag 1.68 eowyn grima-wormtongue radagast 1.75 arwen-undomiel denethor-ii 1.8 gandalf theoden 1.85 legolas faramir eomer elrond celebrimbor bard-the-bowman nienor-niniel luthien-tinuviel idril-celebrindal aredhel elwing 1.88 saruman boromir galadriel
 1.93 celeborn thranduil glorfindel cirdan-the-shipwright finrod-felagund earendil feanor fingolfin finwe finarfin maglor celegorm caranthir curufin amrod amras ecthelion-of-the-fountain beleg-cuthalion mablung dior-eluchil ugluk lurtz azog melian 1.98 aragorn isildur anarion tuor turin-turambar gil-galad maedhros turgon ar-pharazon tar-aldarion amandil bolg 2.1 thingol witch-king-of-angmar khamul-the-easterling mouth-of-sauron 2.41 elendil beorn
 2.7 sauron 3 shelob huan-the-hound carcharoth troll-chieftain 4 gwaihir thorondor landroval 4.2 quickbeam 3.6 manwe varda-elbereth ulmo aule yavanna namo-mandos vaire irmo-lorien este nienna orome vana tulkas nessa 2.6 osse uinen arien tilion 7 ungoliant morgoth-melkor 12 glaurung 1500 ancalagon-the-black
 1.6 shank 1.73 olwyn 1.75 hera 1.8 lord-thorne 1.83 hama 1.85 general-targg 1.88 frealaf-hildeson 1.9 wulf freca 1.95 wrot 1.98 haleth 2.05 helm-hammerhand
 4.28 treebeard 6 durin-s-bane gothmog-lord-of-balrogs 18.3 smaug
harrypotter
 .2 bowtruckle-pickett .3 niffler .4 crookshanks .5 hedwig .7 fawkes 1.05 griphook filius-flitwick 1.55 dolores-umbridge moaning-myrtle luna-lovegood 1.6 ginny-weasley pansy-parkinson cho-chang padma-patil parvati-patil lavender-brown peter-pettigrew molly-weasley pomona-sprout queenie-goldstein peeves 1.65 harry-potter jacob-kowalski lily-potter tina-goldstein leta-lestrange neville-longbottom credence-barebone bellatrix-lestrange- helga-hufflepuff
 1.68 bellatrix-lestrange narcissa-malfoy nymphadora-tonks 1.75 minerva-mcgonagall draco-malfoy fleur-delacour 1.85 ron-weasley sirius-black severus-snape remus-lupin bill-weasley arthur-weasley albus-dumbledore lucius-malfoy viktor-krum vincent-crabbe gregory-goyle kingsley-shacklebolt bloody-baron salazar-slytherin godric-gryffindor 1.88 lord-voldemort
 2.7 rubeus-hagrid 2.6 madame-maxime dementor 2.4 thestral buckbeak 3 zouwu 3.6 fluffy aragog 4 thunderbird-frank 6 obscurus 5 norbert-norberta basilisk 11 hungarian-horntail
 1.06 dobby kreacher winky 1.65 hermione-granger
actionmovies
 1.35 lucy-pevensie kim-mills- john-connor-1991 1.6 gogo-yubari trinity- sarah-connor kim-mills yu-shu-lien jen-yu jade-fox o-ren-ishii mad-dog 1.68 lee rama elizabeth-swann evelyn-carnahan 1.7 john-rambo katsumoto max-rockatansky ethan-hunt 1.75 jack-sparrow achilles 1.8 the-bride-beatrix-kiddo ellen-ripley imperator-furiosa white-witch-jadis- 1.85 conan dutch-schaefer neo morpheus agent-smith immortan-joe bryan-mills subotai- 1.88 thulsa-doom han commodus- king-edward-i- karl-vreski
 1.9 t-800-terminator-2 white-witch-jadis august-walker pennywise robocop 2.1 hellboy aslan 2.18 jungle-hunter-predator 2.3 frankenstein-s-monster 2.4 xerxes 2.9 neytiri 4.5 xenomorph-queen 108.2 godzilla 300 maturin
 1.86 john-wick
anime
 1.29 doraemon 1.53 krillin 1.64 vegeta 1.65 master-roshi android-18 1.7 future-trunks 1.75 goku goku-black saitama beerus tobi-obito-uchiha 1.76 gohan 1.81 ichigo-kurosaki 1.9 satoru-gojo 1.95 majin-buu 2.13 cell jiren 2.1 hit 2.26 piccolo 3 koro-sensei jinbe 60 shenron 100 kurama
 1.58 frieza 2.3 broly
invincible
 .4 shrinking-ray 1.35 kid-omni-man robot 1.65 atom-eve dupli-kate red-rush 1.75 invincible rex-splode anissa cecil-stedman 1.88 omni-man the-immortal thaedus bulletproof war-woman 1.98 thragg conquest kregg black-samson aquarus space-racer 2.1 allen-the-alien 2.4 battle-beast mauler-twins monster-girl 2 martian-man 4 dinosaurus
theboys
 1.5 ryan-butcher 1.55 kimiko stormfront emma-meyer 1.6 victoria-neuman sister-sage 1.63 firecracker 1.65 starlight crimson-countess marie-moreau jordan-li 1.69 bombsight 1.7 cate-dunlap grace-mallory 1.71 stan-edgar 1.73 frenchie queen-maeve 1.74 andre-anderson 1.78 mindstorm 1.79 homelander the-deep 1.8 mother-s-milk lamplighter translucent gunpowder tek-knight sam-riordan 1.83 soldier-boy oh-father 1.84 billy-butcher a-train golden-boy 1.88 hughie-campbell black-noir black-noir-ii 1.9 cipher
rangers
 1.2 alpha-5 1.52 rita-repulsa 1.6 scorpina 1.62 yellow-ranger pink-ranger 1.74 divatox 1.8 ivan-ooze 1.93 lord-zedd 2 goldar king-mondo 2.45 zordon
pokemon
 .2 diglett .3 caterpie weedle pidgey rattata spearow paras magnemite shellder ditto eevee .4 meowth geodude krabby exeggcute cubone horsea omanyte mew .5 squirtle oddish mankey voltorb kabuto .6 charmander kakuna sandshrew clefairy vulpix poliwag koffing goldeen .7 bulbasaur metapod raticate dugtrio growlithe bellsprout .8 raichu nidorina zubat gloom psyduck machop farfetch-d staryu jolteon porygon .9 nidorino abra tentacool grimer magikarp flareon
 1 ivysaur wartortle beedrill sandslash wigglytuff parasect venonat persian primeape poliwhirl weepinbell graveler ponyta magneton drowzee marowak rhyhorn tangela vaporeon omastar 1.1 charmeleon butterfree pidgeotto ninetales seel chansey starmie electabuzz 1.2 fearow vileplume slowpoke muk electrode lickitung weezing seadra 1.3 nidoqueen clefable poliwrath kadabra gastly kingler seaking mr-mime magmar kabutops 1.4 nidoking golem doduo hitmonchan jynx tauros
 1.5 pidgeot venomoth alakazam machoke cloyster gengar hitmonlee scyther pinsir 1.6 blastoise golbat machamp tentacruel slowbro haunter hypno zapdos 1.7 golduck victreebel rapidash dewgong articuno 1.8 dodrio aerodactyl dratini 1.9 arcanine rhydon 2 venusaur ekans exeggutor moltres 2.1 snorlax 2.2 kangaskhan dragonite 2.5 lapras 3.5 arbok 4 dragonair 6.5 gyarados 8.8 onix`;
export const REAL={'pokemon:nidoran':.45};
{let p='',m=0;for(const w of T.split(/\s+/)){if(!w)continue;if(/^[\d.]+$/.test(w))m=+w;else if(/^(mcu|toons|muppets|games|starwars|dc|lotr|harrypotter|actionmovies|anime|invincible|theboys|rangers|pokemon)$/.test(w))p=w;else if(!w.endsWith('-'))REAL[p+':'+w]=m}}
// NBA players: the plain description already follows their listed heights (Bogues .87 to Wembanyama 1.16).
const nba=s=>1.6+((s&&s.height||1.05)-.87)*2.1;
const HUMAN=1.78,usual=s=>s&&(s.species!=='human'||s.height<.85)?HUMAN*Math.min(1.1,s.height||1):HUMAN;
// Forms that change a body's size. Every other form is as tall as its base character.
const FORMS={'Goliath (Clint Barton)':18,'Green Scar Hulk':2.7,'World Breaker Hulk':2.8,'Titan Hulk':9,'The Void (Sentry)':3,'Rocket':1,'Kuurth, Breaker of Stone':3,'Angrir, Breaker of Souls':3,'Eternal Flame Surtur':305,'Phalanx Ultron':2.4,'Infinity Ultron':2.4,'Zombie Ghost Rider':2.1,
'Big Chungus (Bugs Bunny)':1.2,'Adult King Simba':1.2,'Genie Jafar':8,'Human Shrek':1.95,'Mega Mario':12,'Elephant Peach':2,'Giga Bowser':6,'Fury Bowser':30,'Wolf Link':1,'Light Dragon Zelda':40,'Demon Dragon Ganondorf':40,'Demon King Ganondorf':2.7,'Safer Sephiroth':4,'Bizarro Sephiroth':6,'Sonic the Werehog':1.6,'Primal Rage Winston':2.4,'Metamorphosis Illidan':3.5,'Minotaur Motaro':2.4,'Sin Devil Trigger Dante':2.4,'Oni Akuma':1.95,
'Mega Charizard X':1.7,'Mega Mewtwo X':2.3,'Mega Mewtwo Y':1.5,'Mega Venusaur':2.4,'Mega Beedrill':1.4,'Mega Pidgeot':2.2,'Mega Alakazam':1.2,'Mega Slowbro':2,'Mega Gengar':1.4,'Mega Pinsir':1.7,'Mega Aerodactyl':2.1,'Alolan Raichu':.7,'Alolan Sandshrew':.7,'Alolan Sandslash':1.2,'Alolan Muk':1,'Alolan Exeggutor':10.9,'Alolan Ninetales':1.1,
'The Spectre (Hal Jordan)':30,'Parliament of Trees Swamp Thing':6,'Starro Beast Boy':20,'The Unkindness':1.65,'Emperor Joker':1.96,'Hellbat Armor Batman':2.1,'Superman-Lex in Apokolips Armor':2.1,'Batman (Superheavy)':2.3,'Beorn (Bear Form)':3.2,'Wraith of the Hornburg':2.13,'Melkor Unbound':30,'Sméagol (Before the Ring)':1.07,'McGonagall (Animagus Cat)':.3,'Sirius (Animagus Dog)':.9,'Werewolf Remus Lupin':2.2,'Scabbers (Animagus Rat)':.15,'Obscurial Credence':6,'Nagini (Human Maledictus)':1.65,'Rita Skeeter (Beetle Animagus)':.05,
'Giant Emma':6,'Cleft the Boy Chin Wonder':1.27,'Barnacle Man':1.68,'Extremis Killian':1.8,'Heatblast':1.95,'Wildmutt':1.64,'Diamondhead':2.02,'XLR8':1.7,'Grey Matter':.127,'Four Arms':3.66,'Stinkfly':1.64,'Ripjaws':2.06,'Upgrade':2.04,'Ghostfreak':1.76,'Alien X':1.83,'Great Ape':15,'Law of Heaven and Earth':300,'Thermonuclear Godzilla':119.8,'Evolved Godzilla':119.8,'Super Buu':1.85,'Kid Buu':1.5,'Orange Piccolo':2.9,'Full Power Jiren':2.6,'MAX Power':2.1,'Legendary Super Saiyan (Full Power)':3,'Beast Gohan':1.76,'Goldar Maximus':2.15,'Scorpion Form':30,'Ivan-Ecto Morphicon':40};
// id: the character. form: "pool:Base|Form name", or nothing for the character as it is.
export function metres(id,s,form=''){const f=form.split('|')[1];if(f){if(/^Gigantamax/.test(f))return 21;if(FORMS[f])return FORMS[f]}return REAL[id]||(id&&id.startsWith('nba:')?nba(s):usual(s))}
// The height on the field, as a multiple of an ordinary adult. True to life from about 0.9 m to 3.9 m. Past that a battle could
// not be seen, so the smallest are kept big enough to find and the giants are eased in, still in order: the largest beings there
// are, Galactus and the Celestials, stand about five times a man.
// `id` is only for VAST: those who stand over the other giants in a fight. Ancalagon's fall broke the mountain towers of Thangorodrim
// (The Silmarillion, ch. 24), and no text gives his size, so his 1,500 m is an estimate (owner, 2026-12-31: vastly larger than every other dragon).
// On the field he is only a little taller than the next dragon, so that the fight stays readable (owner, 2027-01-01: about half of the 8 he had).
const VAST={'lotr:ancalagon-the-black':4.5};
export function stature(m,id){if(VAST[id])return VAST[id];const r=m/HUMAN;return r<.5?Math.max(.27,.5*(r/.5)**.45):r<=2.2?r:Math.min(5,2.2*(r/2.2)**.25)}

// the troops, in metres (goblins, Gungans, Na’vi and marines in powered suits are not man-sized)
const RANKS={'moria-orcs':1.45,'morgul-host':1.7,'angband-host':1.8,'last-alliance':1.93,'host-of-valinor':1.98,'trade-federation-b1':1.93,'ultron-sentries':1.88,'gungan-grand-army':1.96,'pandoran-riders':2.9,'protoss-zealots':2.3,'raynors-raiders':2.1,'zergling-brood':1.1,'chitauri':1.93};
export const troopStature=a=>stature(RANKS[a]||HUMAN);
