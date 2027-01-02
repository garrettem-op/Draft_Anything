/* Reviewed, continuity-labelled alternate forms for Draft Anything Campaign.
 * These are temporary gameplay transformations of roster characters, NOT new independently draftable characters.
 * Origin specifies where the form appears; ratings are GAME DESIGN deltas, not canonical measurements.
 * Film/comics and alternate timelines are explicitly labeled; distinguish people who share aliases.
 */
(function(root){
  const DATA = {
  "mcu:Blade": [
    {
      "name": "Switchblade",
      "changes": {
        "str": 6,
        "end": 3,
        "clu": -9,
        "acc": -5
      },
      "origin": "Nightstalkers #10 and Midnight Sons: Midnight Massacre",
      "continuity": "Marvel Comics Earth-616, Darkhold-transformed Eric Brooks",
      "source": "https://www.keycollectorcomics.com/issue/nightstalkers-1-10,330511/"
    },
    {
      "name": "Varnae-Possessed Blade",
      "changes": {
        "str": 8,
        "iq": 5,
        "ldr": 12,
        "end": 3
      },
      "origin": "Blood Hunt (2024) #4–5",
      "continuity": "Marvel Comics Earth-616 Eric Brooks while occupied by Varnae",
      "source": "https://marvel.fandom.com/wiki/Blood_Hunt"
    },
    {
      "name": "Blade Knight",
      "changes": {
        "end": 3,
        "clu": 4,
        "tch": 3
      },
      "origin": "Marvel Zombies (2025), episodes 2–4",
      "continuity": "Marvel Studios Marvel Zombies (2025), Eric Brooks as Khonshu’s avatar",
      "source": "https://www.gamesradar.com/entertainment/marvel-tv-shows/marvel-zombies-ending-explained-scarlet-witch-blade-knight-cure/"
    }
  ],
  "actionmovies:Connor MacLeod": [
    {
      "name": "Dark Quickening",
      "changes": {
        "str": 4,
        "end": 3,
        "ref": 3,
        "clu": -12,
        "ldr": -15
      },
      "origin": "Highlander (Dynamite) #6–9: Dark Quickening",
      "continuity": "Dynamite Highlander comics, Connor under the Kurgan’s Dark Quickening",
      "source": "https://highlander.fandom.com/wiki/Highlander_(comics)"
    },
    {
      "name": "Winner of the Prize",
      "changes": {
        "iq": 11,
        "end": -15,
        "ref": 4,
        "ldr": 8
      },
      "origin": "Highlander (1986), the Prize and closing Highlands scene",
      "continuity": "Highlander (1986), closing scene after Connor defeats the Kurgan",
      "source": "https://www.imdb.com/title/tt0091203/plotsummary/"
    },
    {
      "name": "Sorcerer’s Quickening",
      "changes": {
        "tch": 3,
        "iq": 7,
        "acc": 4,
        "clu": 5
      },
      "origin": "Highlander: The Final Dimension, refinery duel and final Quickening",
      "continuity": "Highlander: The Final Dimension (1994), Connor after defeating Kane",
      "source": "https://www.imdb.com/title/tt0110027/faq/"
    }
  ],
  "mcu:Vulcan": [
    {
      "name": "Kid Vulcan",
      "changes": {
        "spd": -8,
        "agi": -3,
        "str": -7,
        "end": -10,
        "acc": -8,
        "iq": -10,
        "ldr": -15
      },
      "origin": "X-Men: Deadly Genesis #1–6, Xavier’s first rescue team",
      "continuity": "Marvel Comics Earth-616, Gabriel during Xavier’s first Krakoa rescue",
      "source": "https://www.mightyavengers.net/character-related-topics/death-chart-events"
    }
  ],
  "mcu:Surtur": [
    {
      "name": "Eternal Flame Surtur",
      "changes": {
        "spd": -5,
        "agi": -12,
        "tch": -5,
        "acc": -8,
        "lep": -8,
        "clu": 5
      },
      "origin": "Thor: Ragnarok (2017), Loki reunites crown and Eternal Flame",
      "continuity": "Marvel Cinematic Universe, Surtur restored by the Eternal Flame",
      "source": "https://avengers.toys/encyclopedia/characters/surtur/"
    }
  ],
  "dc:Kilowog": [
    {
      "name": "Dark Lantern",
      "changes": {
        "spd": -8,
        "end": 2,
        "iq": -6,
        "clu": -10,
        "ldr": -15
      },
      "origin": "Green Lantern: Legacy: The Last Will & Testament of Hal Jordan (2002)",
      "continuity": "DC Comics New Earth, Kilowog’s spirit serving the Brotherhood of the Cold Flame",
      "source": "https://www.dcuguide.com/Brotherhood_of_the_Cold_Flame"
    }
  ],
  "mcu:Gladiator (Marvel)": [
    {
      "name": "Captain Universe Gladiator",
      "changes": {
        "agi": 5,
        "end": 1,
        "acc": 4,
        "ref": 2,
        "clu": 7
      },
      "origin": "Captain Universe: Invisible Woman #1 and Captain Universe: Silver Surfer #1",
      "continuity": "Marvel Comics Earth-616 Kallark while temporarily bonded to the Uni-Power",
      "source": "https://uncannyxmen.net/characters/gladiator/biography/page/0/1"
    }
  ],
  "mcu:Wonder Man": [
    {
      "name": "Pure Ionic Wonder Man",
      "changes": {
        "agi": 7,
        "acc": 8,
        "ref": 5,
        "iq": 2,
        "end": 1
      },
      "origin": "Avengers vol. 3, the reconstituted ionic Simon Williams",
      "continuity": "Marvel Comics Earth-616 Simon Williams manifesting as ionic energy",
      "source": "https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-simon-williams-superpowers-explained/"
    },
    {
      "name": "Zombie Wonder Man",
      "changes": {
        "agi": -5,
        "end": 1,
        "tch": -10,
        "iq": -11,
        "ldr": -14
      },
      "origin": "Marvel Zombies vs. The Army of Darkness #3–4, Castle Doomstadt siege",
      "continuity": "Marvel Zombies comics Earth-2149, infected Simon Williams",
      "source": "https://marvel.fandom.com/wiki/Simon_Williams_(Earth-2149)"
    }
  ],
  "mcu:Iron Man": [
    {
      "name": "Model Prime Iron Man",
      "changes": {
        "tch": 10,
        "agi": 9,
        "ref": 8
      },
      "origin": "Invincible Iron Man (2015) · Model Prime armor",
      "continuity": "Earth-616"
    },
    {
      "name": "Superior Iron Man",
      "changes": {
        "iq": 8,
        "clu": -8,
        "acc": 11
      },
      "origin": "Superior Iron Man (2014) · Endo-Sym armor / AXIS",
      "continuity": "Earth-616"
    },
    {
      "name": "Godbuster Iron Man",
      "changes": {
        "str": 15,
        "end": 13,
        "tch": 11
      },
      "origin": "Tony Stark: Iron Man (2018) #10 · Godbuster armor",
      "continuity": "Earth-616"
    },
    {
      "name": "Nanotech Mark L",
      "changes": {
        "tch": 9,
        "agi": 8,
        "ref": 9
      },
      "origin": "Avengers: Infinity War (2018) · Mark L armor",
      "continuity": "Marvel Cinematic Universe"
    }
  ],
  "mcu:Captain America": [
    {
      "name": "Hydra Supreme (Steve Rogers)",
      "changes": {
        "iq": 12,
        "ldr": 12,
        "clu": -12,
        "tch": 5
      },
      "origin": "Secret Empire (2017) · Kobik-altered Hydra Steve Rogers",
      "continuity": "Earth-616 cosmic-cube alteration",
      "source": "https://www.marvel.com/comics/discover/964/secret-empire"
    }
  ],
  "mcu:Thor": [
    {
      "name": "Herald of Thunder Thor",
      "changes": {
        "str": 13,
        "end": 11,
        "iq": 6
      },
      "origin": "Thor (2020) #1–6 · Galactus's herald",
      "continuity": "Earth-616"
    },
    {
      "name": "Necrosword Thor",
      "changes": {
        "str": 14,
        "clu": -8,
        "tch": 11
      },
      "origin": "King Thor (2019) · All-Black / Necrosword",
      "continuity": "Alternate future"
    }
  ],
  "mcu:Hulk": [
    {
      "name": "Maestro Hulk",
      "changes": {
        "str": 12,
        "iq": 12,
        "clu": -12,
        "ldr": 8
      },
      "origin": "Hulk: Future Imperfect (1992) · dystopian future Banner",
      "continuity": "Alternate future"
    },
    {
      "name": "Green Scar Hulk",
      "changes": {
        "str": 12,
        "end": 11,
        "ldr": 8
      },
      "origin": "Planet Hulk / World War Hulk (2006–07)",
      "continuity": "Earth-616"
    },
    {
      "name": "Titan Hulk",
      "changes": {
        "str": 15,
        "siz": 14,
        "end": 10,
        "clu": -15
      },
      "origin": "Hulk (2021–23) · Titan form",
      "continuity": "Earth-616"
    }
  ],
  "mcu:Spider-Man": [
    {
      "name": "Symbiote Spider-Man",
      "changes": {
        "str": 9,
        "agi": 8,
        "clu": -5
      },
      "origin": "Secret Wars (1984) / Amazing Spider-Man · black symbiote",
      "continuity": "Marvel Comics",
      "source": "https://www.marvel.com/articles/comics/secret-wars-official-marvel-guide"
    },
    {
      "name": "Cosmic Spider-Man (Captain Universe)",
      "changes": {
        "str": 15,
        "tch": 15,
        "end": 14
      },
      "origin": "Amazing Spider-Man (1989) #326–329 · Enigma Force",
      "continuity": "Earth-616"
    },
    {
      "name": "Iron Spider",
      "changes": {
        "tch": 11,
        "agi": 8,
        "end": 6
      },
      "origin": "Civil War (2006) / Avengers: Infinity War (2018) · Stark armor",
      "continuity": "Comics and MCU equipment"
    }
  ],
  "mcu:Doctor Strange": [
    {
      "name": "Strange Supreme",
      "changes": {
        "iq": 13,
        "tch": 14,
        "clu": -7
      },
      "origin": "What If...? (2021), episode 4 · absorbed magical beings",
      "continuity": "Marvel Studios What If...?",
      "ratingBonus": 2.5
    },
    {
      "name": "God of Magic Strange",
      "changes": {
        "tch": 13,
        "iq": 12,
        "ref": 8
      },
      "origin": "Doctor Strange (2018) · mystical godhood / sorcery power-up",
      "continuity": "Marvel Comics; power-up continuity"
    },
    {
      "name": "Defender Strange",
      "changes": {
        "tch": 9,
        "ref": 8,
        "end": 5
      },
      "origin": "Doctor Strange in the Multiverse of Madness (2022) · alternate Strange",
      "continuity": "Marvel Cinematic Multiverse"
    },
    {
      "name": "Damnation Ghost Rider",
      "changes": {
        "str": 10,
        "end": 10
      },
      "origin": "Doctor Strange: Damnation (2018) · Stephen Strange turned into a Ghost Rider by Mephisto's Hotel Inferno",
      "continuity": "Marvel Comics",
      "source": "https://marvel.fandom.com/wiki/Damnation"
    }
  ],
  "mcu:Black Panther": [
    {
      "name": "King of the Dead Black Panther",
      "changes": {
        "iq": 11,
        "ref": 9,
        "end": 8
      },
      "origin": "Fantastic Four (2012) #608 / New Avengers (2013) · Bast's title",
      "continuity": "Earth-616"
    },
    {
      "name": "Black Panther with Infinity Gauntlet",
      "changes": {
        "tch": 15,
        "iq": 14,
        "end": 11
      },
      "origin": "Secret Wars (2015) #9 · T'Challa wields the Gauntlet",
      "continuity": "Battleworld",
      "source": "https://www.marvel.com/articles/comics/secret-wars-official-marvel-guide",
      "ratingBonus": 3.5
    },
    {
      "name": "Intergalactic Emperor T'Challa",
      "changes": {
        "ldr": 13,
        "iq": 12,
        "str": 6
      },
      "origin": "Black Panther (2018) · Intergalactic Empire of Wakanda",
      "continuity": "Marvel Comics"
    },
    {
      "name": "Damnation Ghost Rider",
      "changes": {
        "str": 10,
        "end": 10
      },
      "origin": "Doctor Strange: Damnation (2018) · T'Challa turned into a Ghost Rider by Mephisto's Hotel Inferno",
      "continuity": "Marvel Comics",
      "source": "https://marvel.fandom.com/wiki/Damnation"
    }
  ],
  "mcu:Scarlet Witch": [
    {
      "name": "Scarlet Witch of Wundagore",
      "changes": {
        "tch": 11,
        "iq": 9,
        "clu": 8
      },
      "origin": "The Trial of Magneto (2021) · post-resurrection Wanda",
      "continuity": "Earth-616"
    }
  ],
  "mcu:War Machine": [
    {
      "name": "Iron Patriot (Rhodey)",
      "changes": {
        "tch": 10,
        "ldr": 8,
        "acc": 7
      },
      "origin": "Iron Man 3 (2013) · Iron Patriot armor",
      "continuity": "Marvel Cinematic Universe"
    }
  ],
  "mcu:Falcon": [
    {
      "name": "Captain America (Sam Wilson)",
      "changes": {
        "ldr": 11,
        "tch": 8,
        "end": 6
      },
      "origin": "Captain America: Brave New World (2025) · shield-bearing Sam Wilson",
      "continuity": "Marvel Cinematic Universe"
    },
    {
      "name": "Damnation Ghost Rider",
      "changes": {
        "str": 10,
        "end": 10
      },
      "origin": "Doctor Strange: Damnation (2018) · Sam Wilson turned into a Ghost Rider by Mephisto's Hotel Inferno",
      "continuity": "Marvel Comics",
      "source": "https://marvel.fandom.com/wiki/Damnation"
    }
  ],
  "mcu:Winter Soldier": [
    {
      "name": "White Wolf (Bucky Barnes)",
      "changes": {
        "ref": 9,
        "ldr": 8,
        "clu": 8
      },
      "origin": "Avengers: Infinity War (2018) · Wakandan name and recovery",
      "continuity": "Marvel Cinematic Universe; alias / equipment, not the comics' Hunter"
    },
    {
      "name": "Captain America (Bucky Barnes)",
      "changes": {
        "ldr": 12,
        "tch": 8,
        "end": 7
      },
      "origin": "Captain America (2008) #34 · Bucky bears the shield",
      "continuity": "Earth-616"
    }
  ],
  "mcu:Loki": [
    {
      "name": "God of Stories Loki (TVA)",
      "changes": {
        "iq": 14,
        "tch": 14,
        "ldr": 11
      },
      "origin": "Loki (2023), season 2 finale · holds the branching timelines",
      "continuity": "Marvel Cinematic Universe",
      "ratingBonus": 3.5
    }
  ],
  "mcu:Odin": [
    {
      "name": "Young Odin (Prehistoric Avengers)",
      "changes": {
        "str": 10,
        "agi": 10,
        "spd": 9
      },
      "origin": "Marvel Legacy (2017) #1 / Avengers (2018) · Avengers of 1,000,000 BC",
      "continuity": "Marvel Comics, prehistoric Odin",
      "source": "https://www.marvel.com/teams-and-groups/avengers/in-comics"
    },
    {
      "name": "Odin in Destroyer Armor",
      "changes": {
        "end": 14,
        "str": 13,
        "tch": 9
      },
      "origin": "Thor (1966) #300 · Odin in the empowered Destroyer against the Celestials",
      "continuity": "Marvel Comics; artifact and collective Asgardian life-force dependent",
      "source": "https://www.comics.org/issue/34789/"
    }
  ],
  "mcu:Thanos": [
    {
      "name": "Infinity Gauntlet Thanos",
      "changes": {
        "tch": 15,
        "iq": 14,
        "clu": 8
      },
      "origin": "The Infinity Gauntlet (1991) · six Gems",
      "continuity": "Earth-616",
      "ratingBonus": 3.5
    },
    {
      "name": "King Thanos",
      "changes": {
        "str": 11,
        "end": 11,
        "iq": 10
      },
      "origin": "Thanos (2016) #13–18 · Thanos Wins",
      "continuity": "Alternate future",
      "source": "https://www.marvel.com/comics/discover/1214/thanos-wins",
      "ratingBonus": 2.5
    },
    {
      "name": "Heart of the Universe Thanos",
      "changes": {
        "tch": 15,
        "ref": 15,
        "iq": 14
      },
      "origin": "Marvel: The End (2003) · Heart of the Universe",
      "continuity": "Alternate continuity",
      "ratingBonus": 4.5
    }
  ],
  "mcu:Ultron": [
    {
      "name": "Infinity Ultron",
      "changes": {
        "tch": 15,
        "str": 14,
        "end": 14
      },
      "origin": "What If...? (2021), episodes 8–9 · Infinity Stones",
      "continuity": "Marvel Studios What If...?",
      "ratingBonus": 4
    },
    {
      "name": "Phalanx Ultron",
      "changes": {
        "tch": 11,
        "iq": 11,
        "end": 9
      },
      "origin": "Annihilation: Conquest (2007) · Ultron / Phalanx merger",
      "continuity": "Earth-616"
    },
    {
      "name": "Ultron Pym",
      "changes": {
        "iq": 11,
        "str": 9,
        "tch": 11
      },
      "origin": "Avengers: Rage of Ultron (2015) · fused with Hank Pym",
      "continuity": "Earth-616"
    }
  ],
  "mcu:Doctor Doom": [
    {
      "name": "God Emperor Doom",
      "changes": {
        "tch": 15,
        "iq": 15,
        "ldr": 14
      },
      "origin": "Secret Wars (2015) · stolen Beyonders power / Battleworld",
      "continuity": "Earth-616 / Battleworld",
      "source": "https://www.marvel.com/articles/comics/secret-wars-official-marvel-guide",
      "ratingBonus": 4.5
    },
    {
      "name": "Sorcerer Supreme Doctor Doom",
      "changes": {
        "tch": 14,
        "iq": 13,
        "ldr": 10
      },
      "origin": "Blood Hunt (2024) / One World Under Doom (2025)",
      "continuity": "Earth-616",
      "source": "https://www.marvel.com/comics/guides/2493/one-world-under-doom",
      "ratingBonus": 2.5
    },
    {
      "name": "Infamous Iron Man (Victor von Doom)",
      "changes": {
        "tch": 11,
        "ref": 9,
        "acc": 9
      },
      "origin": "Infamous Iron Man (2016) · Doom takes up Iron Man armor",
      "continuity": "Earth-616"
    },
    {
      "name": "Doom 2099",
      "changes": {
        "tch": 11,
        "iq": 12,
        "clu": 8
      },
      "origin": "Doom 2099 (1993) · future displaced Victor von Doom",
      "continuity": "Marvel 2099"
    },
    {
      "name": "Beyonder-Powered Doom",
      "changes": {
        "tch": 15,
        "iq": 14,
        "end": 12
      },
      "origin": "Secret Wars (1984) #10–12 · siphoned Beyonder's power",
      "continuity": "Earth-616, temporary",
      "source": "https://www.marvel.com/articles/comics/secret-wars-official-marvel-guide",
      "ratingBonus": 4
    }
  ],
  "mcu:Wolverine": [
    {
      "name": "Old Man Logan",
      "changes": {
        "end": 9,
        "ref": 8,
        "clu": 7
      },
      "origin": "Wolverine: Old Man Logan (2008–09) · alternate future",
      "continuity": "Earth-807128"
    },
    {
      "name": "Hellverine (Logan)",
      "changes": {
        "str": 11,
        "end": 12,
        "tch": 10
      },
      "origin": "Ghost Rider/Wolverine: Weapons of Vengeance (2023) · hellfire possession",
      "continuity": "Marvel Comics; possession"
    },
    {
      "name": "Phoenix Wolverine",
      "changes": {
        "tch": 14,
        "ref": 10,
        "end": 11
      },
      "origin": "Thor (2018) · far-future Wolverine wielding Phoenix",
      "continuity": "Alternate future",
      "ratingBonus": 2.5
    },
    {
      "name": "Weapon X Wolverine",
      "changes": {
        "str": 9,
        "ref": 10,
        "clu": -8
      },
      "origin": "Weapon X (1991) · Weapon X conditioning / adamantium",
      "continuity": "Marvel Comics; historical period"
    }
  ],
  "mcu:Jean Grey": [
    {
      "name": "Phoenix Force Jean Grey",
      "changes": {
        "tch": 14,
        "ref": 11,
        "iq": 9
      },
      "origin": "Uncanny X-Men (1980) / Phoenix Saga · Phoenix host",
      "continuity": "Marvel Comics"
    }
  ],
  "mcu:Sentry": [
    {
      "name": "The Void (Sentry)",
      "changes": {
        "str": 14,
        "tch": 13,
        "clu": -15
      },
      "origin": "The Sentry (2000) / Siege (2010) · Void manifestation",
      "continuity": "Earth-616"
    },
    {
      "name": "Death Seed Sentry",
      "changes": {
        "str": 12,
        "end": 14,
        "ref": 9
      },
      "origin": "Uncanny Avengers (2013) · Apocalypse Twin resurrection",
      "continuity": "Earth-616"
    }
  ],
  "mcu:Deadpool": [
    {
      "name": "Zenpool",
      "changes": {
        "clu": 14,
        "iq": 9,
        "str": -6
      },
      "origin": "AXIS (2014) · inverted pacifist Deadpool",
      "continuity": "Earth-616"
    }
  ],
  "mcu:Captain Marvel": [
    {
      "name": "Binary (Carol Danvers)",
      "changes": {
        "str": 12,
        "end": 13,
        "spd": 11
      },
      "origin": "Uncanny X-Men (1982) #164 · Binary transformation",
      "continuity": "Earth-616"
    },
    {
      "name": "Damnation Ghost Rider",
      "changes": {
        "str": 10,
        "end": 10
      },
      "origin": "Doctor Strange: Damnation (2018) · Carol Danvers turned into a Ghost Rider by Mephisto's Hotel Inferno",
      "continuity": "Marvel Comics",
      "source": "https://marvel.fandom.com/wiki/Damnation"
    }
  ],
  "mcu:Namor": [
    {
      "name": "Phoenix Five Namor",
      "changes": {
        "tch": 14,
        "str": 11,
        "clu": -12
      },
      "origin": "Avengers vs. X-Men (2012) · Phoenix Force shard",
      "continuity": "Earth-616"
    }
  ],
  "mcu:Silver Surfer": [
    {
      "name": "Silver Surfer Black",
      "changes": {
        "tch": 14,
        "ref": 12,
        "clu": 9
      },
      "origin": "Silver Surfer: Black (2019) · cosmic struggle against Knull",
      "continuity": "Earth-616"
    }
  ],
  "mcu:Adam Warlock": [
    {
      "name": "Magus (Corrupted Warlock)",
      "changes": {
        "tch": 13,
        "iq": 10,
        "clu": -10
      },
      "origin": "Warlock (1970s) / Infinity War (1992) · dark future self",
      "continuity": "Alternate/future self"
    }
  ],
  "mcu:Moon Knight": [
    {
      "name": "Mr. Knight",
      "changes": {
        "iq": 10,
        "tch": 10,
        "clu": 8
      },
      "origin": "Moon Knight (2014) #1 · Marc Spector's Mr. Knight persona",
      "continuity": "Marvel Comics"
    },
    {
      "name": "Jake Lockley (Moon Knight)",
      "changes": {
        "ref": 10,
        "iq": 8,
        "clu": 7
      },
      "origin": "Moon Knight (2022) · third alter Jake Lockley",
      "continuity": "Marvel Cinematic Universe; alter/persona"
    }
  ],
  "dc:Batman": [
    {
      "name": "The Batman Who Laughs",
      "changes": {
        "iq": 14,
        "ref": 11,
        "clu": -15
      },
      "origin": "Dark Nights: Metal (2017) · Joker-toxin-corrupted Bruce Wayne",
      "continuity": "Earth -22"
    },
    {
      "name": "The Darkest Knight",
      "changes": {
        "tch": 15,
        "iq": 15,
        "end": 14
      },
      "origin": "Dark Nights: Death Metal (2020) · Manhattan-powered Batman Who Laughs",
      "continuity": "Dark Multiverse",
      "ratingBonus": 4.5
    },
    {
      "name": "Red Death Batman",
      "changes": {
        "spd": 15,
        "ref": 14,
        "clu": -11
      },
      "origin": "Dark Nights: Metal (2017) · Bruce Wayne merged with the Flash",
      "continuity": "Earth -52",
      "ratingBonus": 2
    },
    {
      "name": "Dawnbreaker Batman",
      "changes": {
        "tch": 14,
        "end": 9,
        "clu": -12
      },
      "origin": "Dark Nights: Metal (2017) · Green Lantern Bruce Wayne",
      "continuity": "Earth -32",
      "ratingBonus": 2
    },
    {
      "name": "Murder Machine Batman",
      "changes": {
        "tch": 13,
        "end": 13,
        "iq": 10
      },
      "origin": "Dark Nights: Metal (2017) · Alfred AI merged into Bruce",
      "continuity": "Earth -44"
    },
    {
      "name": "Devastator Batman",
      "changes": {
        "str": 15,
        "siz": 13,
        "clu": -13
      },
      "origin": "Dark Nights: Metal (2017) · Doomsday-virus Bruce Wayne",
      "continuity": "Earth -1"
    },
    {
      "name": "Hellbat Armor Batman",
      "changes": {
        "str": 14,
        "spd": 11,
        "end": 8
      },
      "origin": "Batman and Robin (2014) #35–37 · Justice League-forged armor",
      "continuity": "Earth-0; armor drains Bruce"
    },
    {
      "name": "Kingdom Come Batman",
      "changes": {
        "iq": 12,
        "tch": 9,
        "ldr": 10
      },
      "origin": "Kingdom Come (1996) · future Bruce in powered exoskeleton",
      "continuity": "Earth-22 alternate future"
    }
  ],
  "dc:Superman": [
    {
      "name": "Superman Prime One Million",
      "changes": {
        "str": 15,
        "spd": 14,
        "end": 14
      },
      "origin": "DC One Million (1998) · Kal-El after millennia in the sun",
      "continuity": "Future DC",
      "ratingBonus": 3.5
    },
    {
      "name": "Kingdom Come Superman",
      "changes": {
        "str": 10,
        "end": 12,
        "ldr": 10
      },
      "origin": "Kingdom Come (1996) · alternate future Kal-El",
      "continuity": "Earth-22"
    },
    {
      "name": "Superman Blue",
      "changes": {
        "tch": 13,
        "spd": 12,
        "end": 9
      },
      "origin": "Superman (1997) #123–125 · electric transformation",
      "continuity": "Earth-0"
    },
    {
      "name": "Superman Red",
      "changes": {
        "tch": 12,
        "ref": 12,
        "spd": 10
      },
      "origin": "Superman Red / Superman Blue (1998) · split energy form",
      "continuity": "Earth-0"
    },
    {
      "name": "Superman Doomed",
      "changes": {
        "str": 14,
        "siz": 10,
        "end": 12,
        "clu": -13
      },
      "origin": "Superman: Doomed (2014) · Doomsday infection",
      "continuity": "Prime Earth"
    }
  ],
  "dc:Wonder Woman": [
    {
      "name": "Witching Hour Wonder Woman",
      "changes": {
        "tch": 14,
        "iq": 11,
        "end": 9
      },
      "origin": "Justice League Dark / Wonder Woman: The Witching Hour (2018) · Hecate mark",
      "continuity": "Prime Earth"
    },
    {
      "name": "Flashpoint Wonder Woman",
      "changes": {
        "str": 11,
        "ldr": 10,
        "clu": -9
      },
      "origin": "Flashpoint (2011) · Amazon warlord Diana",
      "continuity": "Flashpoint timeline"
    },
    {
      "name": "Golden Eagle Armor Wonder Woman",
      "changes": {
        "end": 11,
        "acc": 9,
        "tch": 7
      },
      "origin": "Wonder Woman 1984 (2020) · Golden Eagle armor",
      "continuity": "DC film continuity"
    }
  ],
  "dc:Alfred Pennyworth": [
    {
      "name": "The Outsider",
      "changes": {
        "str": 8,
        "end": 12,
        "tch": 15,
        "acc": 10,
        "iq": 3
      },
      "origin": "Detective Comics #334 (1964) and #356 (1966) · revived by Brandon Crawford's machine",
      "continuity": "DC pre-Crisis comics",
      "source": "https://en.wikipedia.org/wiki/Outsider_(comics)"
    }
  ],
  "mcu:Ned Leeds": [
    {
      "name": "Hobgoblin (Ned Leeds)",
      "changes": {
        "spd": 15,
        "agi": 15,
        "str": 15,
        "lep": 15,
        "end": 15,
        "ref": 15,
        "acc": 12
      },
      "origin": "Amazing Spider-Man #289 (1987) and Hobgoblin Lives (1997) · Ned Leeds brainwashed into the Hobgoblin role",
      "continuity": "Marvel Comics",
      "source": "https://en.wikipedia.org/wiki/Ned_Leeds"
    }
  ],
  "mcu:The Thing": [
    {
      "name": "Angrir, Breaker of Souls",
      "changes": {
        "str": 3,
        "end": 3,
        "siz": 5,
        "iq": -6
      },
      "origin": "Fear Itself #3-5 (2011) · Ben Grimm lifts one of the Worthy's hammers on Yancy Street",
      "continuity": "Marvel Comics",
      "source": "https://marvel.fandom.com/wiki/Angrir_(Earth-616)"
    }
  ],
  "mcu:Taserface": [
    {
      "name": "Overkill",
      "changes": {
        "str": 15,
        "end": 12,
        "acc": 12,
        "tch": 6
      },
      "origin": "Guardians of the Galaxy #12-48 (1991-1994) · Taserface rebuilt as a cyborg by the Stark",
      "continuity": "Marvel Comics Earth-691",
      "source": "https://en.wikipedia.org/wiki/Taserface"
    }
  ],
  "mcu:Red Skull": [
    {
      "name": "Red Onslaught",
      "changes": {
        "siz": 15,
        "str": 12,
        "end": 12,
        "iq": 4,
        "agi": -6
      },
      "origin": "Avengers & X-Men: AXIS #1-3 (2014) · the Red Skull with Charles Xavier's brain becomes a new Onslaught",
      "continuity": "Marvel Comics",
      "source": "https://en.wikipedia.org/wiki/AXIS_(comics)"
    }
  ],
  "mcu:Echo": [
    {
      "name": "Phoenix (Maya Lopez)",
      "changes": {
        "str": 15,
        "lep": 14,
        "end": 11,
        "spd": 13,
        "tch": 6
      },
      "origin": "Avengers (vol. 8) #40-44 and Phoenix Song: Echo (2021) · the Phoenix Force chooses Maya Lopez",
      "continuity": "Marvel Comics",
      "source": "https://en.wikipedia.org/wiki/Echo_(Marvel_Comics)"
    }
  ],
  "dc:Commissioner James Gordon": [
    {
      "name": "Batman (Superheavy)",
      "changes": {
        "str": 15,
        "siz": 12,
        "end": 10,
        "lep": 12,
        "spd": 8
      },
      "origin": "Batman #41-50 (2015-2016), Superheavy · Jim Gordon becomes Batman in a robotic suit",
      "continuity": "DC Comics Prime Earth",
      "source": "https://en.wikipedia.org/wiki/James_Gordon_(character)"
    }
  ],
  "dc:The Flash (Barry Allen)": [
    {
      "name": "Black Racer Barry Allen",
      "changes": {
        "spd": 14,
        "end": 13,
        "ref": 11
      },
      "origin": "Justice League: Darkseid War (2015) · avatar of Black Racer",
      "continuity": "Prime Earth"
    },
    {
      "name": "Future Flash (Barry Allen)",
      "changes": {
        "spd": 12,
        "iq": 8,
        "clu": -8
      },
      "origin": "The Flash (2014) · future Barry with blue Speed Force suit",
      "continuity": "New 52 alternate future"
    }
  ],
  "dc:The Flash (Wally West)": [
    {
      "name": "Mobius Chair Wally West",
      "changes": {
        "iq": 15,
        "tch": 13,
        "ref": 13
      },
      "origin": "Flash Forward (2019) #6 / Generation Zero (2020)",
      "continuity": "DC Rebirth"
    },
    {
      "name": "Doctor Manhattan-Powered Wally",
      "changes": {
        "tch": 15,
        "spd": 14,
        "iq": 13
      },
      "origin": "Flash Forward (2019–20) · Manhattan's power",
      "continuity": "DC Rebirth",
      "ratingBonus": 3
    }
  ],
  "dc:Green Lantern (Hal Jordan)": [
    {
      "name": "Parallax Hal Jordan",
      "changes": {
        "str": 12,
        "tch": 14,
        "clu": -13
      },
      "origin": "Emerald Twilight (1994) / Zero Hour (1994) · Parallax host",
      "continuity": "Post-Crisis"
    },
    {
      "name": "The Spectre (Hal Jordan)",
      "changes": {
        "tch": 15,
        "iq": 12,
        "clu": 7
      },
      "origin": "Day of Judgment (1999) / The Spectre (2001) · divine host",
      "continuity": "DC Comics",
      "ratingBonus": 3
    },
    {
      "name": "White Lantern Hal Jordan",
      "changes": {
        "tch": 13,
        "ldr": 10,
        "ref": 9
      },
      "origin": "Brightest Day (2010) · White Lantern ring",
      "continuity": "DC Comics"
    }
  ],
  "dc:Green Lantern (John Stewart)": [
    {
      "name": "Ascended John Stewart",
      "changes": {
        "tch": 14,
        "iq": 12,
        "ldr": 10
      },
      "origin": "Green Lantern: War Journal (2023–24) · ascended powers",
      "continuity": "Prime Earth"
    }
  ],
  "dc:Aquaman": [
    {
      "name": "Water-Hand Aquaman",
      "changes": {
        "tch": 11,
        "ref": 8,
        "end": 7
      },
      "origin": "Aquaman (2003) · Lady of the Lake water hand",
      "continuity": "DC Comics"
    }
  ],
  "dc:Martian Manhunter": [
    {
      "name": "Fernus the Burning",
      "changes": {
        "str": 12,
        "tch": 14,
        "clu": -12
      },
      "origin": "JLA: Trial by Fire (2003) · Fernus persona",
      "continuity": "Post-Crisis"
    }
  ],
  "dc:Shazam": [
    {
      "name": "King Shazam",
      "changes": {
        "tch": 11,
        "str": 10,
        "clu": -12
      },
      "origin": "The Infected: King Shazam! (2019) · Batman Who Laughs corruption",
      "continuity": "Prime Earth"
    }
  ],
  "dc:Raven": [
    {
      "name": "White Raven",
      "changes": {
        "tch": 12,
        "iq": 10,
        "clu": 12
      },
      "origin": "Teen Titans (1980s) · purified spirit form",
      "continuity": "DC Comics"
    },
    {
      "name": "The Unkindness",
      "changes": {
        "tch": 15,
        "ldr": 14,
        "clu": -12
      },
      "origin": "Future State: Teen Titans (2021) · Raven's apocalyptic future",
      "continuity": "Future State"
    }
  ],
  "dc:Beast Boy": [
    {
      "name": "Starro Beast Boy",
      "changes": {
        "str": 12,
        "siz": 14,
        "tch": 10
      },
      "origin": "Titans: Beast World (2023) · giant Starro transformation",
      "continuity": "Prime Earth"
    }
  ],
  "dc:Joker": [
    {
      "name": "Emperor Joker",
      "changes": {
        "tch": 15,
        "iq": 14,
        "clu": -13
      },
      "origin": "Superman: Emperor Joker (2000) · Mxyzptlk's reality-warping powers",
      "continuity": "Post-Crisis",
      "ratingBonus": 3.5
    }
  ],
  "dc:Lex Luthor": [
    {
      "name": "Apex Lex",
      "changes": {
        "iq": 12,
        "str": 11,
        "end": 10
      },
      "origin": "Justice League (2019) · Lex as Apex Predator",
      "continuity": "Prime Earth"
    },
    {
      "name": "Superman-Lex in Apokolips Armor",
      "changes": {
        "str": 10,
        "tch": 10,
        "ldr": 10
      },
      "origin": "Justice League (2016) / Rebirth · Apokoliptian armor",
      "continuity": "Prime Earth"
    }
  ],
  "dc:Darkseid": [
    {
      "name": "Infinite Frontier Darkseid",
      "changes": {
        "str": 14,
        "tch": 13,
        "ldr": 12
      },
      "origin": "Infinite Frontier (2021) · consolidated incarnations",
      "continuity": "DC Omniverse"
    }
  ],
  "dc:Sinestro": [
    {
      "name": "White Lantern Sinestro",
      "changes": {
        "tch": 13,
        "iq": 10,
        "clu": 8
      },
      "origin": "Blackest Night (2010) · temporary White Lantern",
      "continuity": "DC Comics"
    },
    {
      "name": "Parallax Sinestro",
      "changes": {
        "tch": 13,
        "str": 9,
        "clu": -10
      },
      "origin": "Sinestro Corps War (2007) / Green Lantern (2011) · Parallax host",
      "continuity": "DC Comics"
    }
  ],
  "dc:Supergirl (Kara Zor-El)": [
    {
      "name": "Red Lantern Supergirl",
      "changes": {
        "str": 12,
        "clu": -11,
        "tch": 10
      },
      "origin": "Supergirl (2014) #28–30 · Red Lantern ring",
      "continuity": "Prime Earth"
    }
  ],
  "dc:Swamp Thing": [
    {
      "name": "Parliament of Trees Swamp Thing",
      "changes": {
        "tch": 13,
        "end": 13,
        "iq": 9
      },
      "origin": "Swamp Thing (1980s) · expanded Green elemental connection",
      "continuity": "DC Comics"
    }
  ],
  "dc:Blue Beetle (Jaime Reyes)": [
    {
      "name": "Khaji Da Full-Control Beetle",
      "changes": {
        "tch": 11,
        "ref": 10,
        "str": 9
      },
      "origin": "Blue Beetle (2006 / 2016) · Scarab fully synchronized",
      "continuity": "DC Comics"
    }
  ],
  "dc:Deathstroke": [
    {
      "name": "Godkiller Deathstroke",
      "changes": {
        "str": 9,
        "tch": 12,
        "acc": 12
      },
      "origin": "Deathstroke (2014) · Godkiller sword",
      "continuity": "New 52; weapon-dependent"
    }
  ],
  "games:Mario": [
    {
      "name": "Starman Mario",
      "changes": {
        "spd": 13,
        "end": 14,
        "ref": 10
      },
      "origin": "Super Mario Bros. (1985) · invincibility star",
      "continuity": "Nintendo"
    },
    {
      "name": "Metal Mario",
      "changes": {
        "end": 15,
        "str": 13,
        "spd": -7
      },
      "origin": "Super Mario 64 (1996) · Metal Cap",
      "continuity": "Nintendo"
    },
    {
      "name": "Mega Mario",
      "changes": {
        "siz": 15,
        "str": 14,
        "end": 14
      },
      "origin": "New Super Mario Bros. (2006) · Mega Mushroom",
      "continuity": "Nintendo"
    },
    {
      "name": "Ice Mario",
      "changes": {
        "acc": 10,
        "tch": 11
      },
      "origin": "New Super Mario Bros. Wii (2009) · Ice Flower",
      "continuity": "Nintendo"
    },
    {
      "name": "Tanooki Mario",
      "changes": {
        "agi": 11,
        "lep": 12,
        "ref": 8
      },
      "origin": "Super Mario Bros. 3 (1988) · Tanooki Suit",
      "continuity": "Nintendo"
    }
  ],
  "games:Luigi": [
    {
      "name": "Ice Luigi",
      "changes": {
        "tch": 11,
        "acc": 11,
        "ref": 6
      },
      "origin": "New Super Mario Bros. Wii (2009) · Ice Flower",
      "continuity": "Nintendo"
    },
    {
      "name": "Super Star Luigi",
      "changes": {
        "spd": 12,
        "end": 14
      },
      "origin": "Super Mario Bros. · Starman power-up",
      "continuity": "Nintendo"
    }
  ],
  "games:Princess Peach": [
    {
      "name": "Radiant Peach",
      "changes": {
        "tch": 13,
        "ldr": 11,
        "ref": 11
      },
      "origin": "Princess Peach: Showtime! (2024) · Radiant Peach",
      "continuity": "Nintendo"
    },
    {
      "name": "Swordfighter Peach",
      "changes": {
        "tch": 11,
        "acc": 12,
        "agi": 9,
        "str": 8,
        "end": 8
      },
      "origin": "Princess Peach: Showtime! (2024) · Swordfighter transformation",
      "continuity": "Nintendo"
    },
    {
      "name": "Elephant Peach",
      "changes": {
        "str": 15,
        "siz": 14,
        "end": 14
      },
      "origin": "Super Mario Bros. Wonder (2023) · Elephant Fruit",
      "continuity": "Nintendo"
    }
  ],
  "games:Bowser": [
    {
      "name": "Dreamy Bowser",
      "changes": {
        "tch": 14,
        "str": 12,
        "ref": 9
      },
      "origin": "Mario & Luigi: Dream Team (2013) · Dream Stone powers",
      "continuity": "Nintendo"
    },
    {
      "name": "Giga Bowser",
      "changes": {
        "siz": 15,
        "str": 15,
        "end": 13
      },
      "origin": "Super Smash Bros. Melee (2001) · Giga Bowser",
      "continuity": "Nintendo"
    },
    {
      "name": "Dry Bowser",
      "changes": {
        "end": 12,
        "ref": 10,
        "agi": 9
      },
      "origin": "New Super Mario Bros. (2006) · skeletal Bowser",
      "continuity": "Nintendo"
    }
  ],
  "games:Link": [
    {
      "name": "Wolf Link",
      "changes": {
        "agi": 13,
        "spd": 11,
        "ref": 10
      },
      "origin": "The Legend of Zelda: Twilight Princess (2006) · cursed wolf form",
      "continuity": "Nintendo"
    },
    {
      "name": "Ancient Hero's Aspect Link",
      "changes": {
        "str": 9,
        "end": 10,
        "ref": 9
      },
      "origin": "Tears of the Kingdom (2023) · Ancient Hero's Aspect",
      "continuity": "Nintendo; relic-dependent"
    }
  ],
  "games:Zelda": [
    {
      "name": "Sheik (Princess Zelda)",
      "changes": {
        "agi": 12,
        "spd": 10,
        "ref": 11
      },
      "origin": "Ocarina of Time (1998) · Zelda's Sheik disguise",
      "continuity": "Nintendo"
    },
    {
      "name": "Light Dragon Zelda",
      "changes": {
        "siz": 15,
        "end": 14,
        "tch": 13
      },
      "origin": "Tears of the Kingdom (2023) · draconification",
      "continuity": "Nintendo"
    }
  ],
  "games:Ganondorf": [
    {
      "name": "Demon King Ganondorf",
      "changes": {
        "str": 12,
        "tch": 13,
        "clu": -10
      },
      "origin": "Tears of the Kingdom (2023) · Secret Stone",
      "continuity": "Nintendo"
    },
    {
      "name": "Demon Dragon Ganondorf",
      "changes": {
        "siz": 15,
        "end": 14,
        "str": 14
      },
      "origin": "Tears of the Kingdom (2023) · dragon transformation",
      "continuity": "Nintendo"
    }
  ],
  "games:Samus Aran": [
    {
      "name": "Metroid Suit Samus",
      "changes": {
        "end": 14,
        "str": 11,
        "tch": 12
      },
      "origin": "Metroid Dread (2021) · Metroid DNA awakening",
      "continuity": "Nintendo"
    },
    {
      "name": "Phazon Suit Samus",
      "changes": {
        "end": 12,
        "tch": 11,
        "ref": 9,
        "str": 10
      },
      "origin": "Metroid Prime (2002) · Phazon Suit",
      "continuity": "Nintendo"
    },
    {
      "name": "Gravity Suit Samus",
      "changes": {
        "end": 10,
        "agi": 8,
        "ref": 8
      },
      "origin": "Super Metroid (1994) · Gravity Suit",
      "continuity": "Nintendo"
    }
  ],
  "games:Kirby": [
    {
      "name": "Hypernova Kirby",
      "changes": {
        "str": 13,
        "tch": 11,
        "end": 9
      },
      "origin": "Kirby: Triple Deluxe (2014) · Miracle Fruit Hypernova",
      "continuity": "Nintendo"
    },
    {
      "name": "Ultra Sword Kirby",
      "changes": {
        "str": 12,
        "acc": 12,
        "tch": 11
      },
      "origin": "Kirby's Return to Dream Land (2011) · Ultra Sword",
      "continuity": "Nintendo"
    },
    {
      "name": "Star Rod Kirby",
      "changes": {
        "tch": 13,
        "acc": 11,
        "ref": 8
      },
      "origin": "Kirby's Adventure (1993) · Star Rod",
      "continuity": "Nintendo"
    }
  ],
  "games:Sonic the Hedgehog": [
    {
      "name": "Hyper Sonic",
      "changes": {
        "spd": 15,
        "ref": 14,
        "end": 13
      },
      "origin": "Sonic 3 & Knuckles (1994) · Super Emeralds",
      "continuity": "Sega",
      "ratingBonus": 2.5
    },
    {
      "name": "Darkspine Sonic",
      "changes": {
        "str": 12,
        "spd": 12,
        "tch": 10
      },
      "origin": "Sonic and the Secret Rings (2007) · World Rings",
      "continuity": "Sega"
    },
    {
      "name": "Excalibur Sonic",
      "changes": {
        "tch": 13,
        "acc": 12,
        "end": 9
      },
      "origin": "Sonic and the Black Knight (2009) · sacred sword",
      "continuity": "Sega"
    },
    {
      "name": "Sonic the Werehog",
      "changes": {
        "str": 15,
        "end": 15,
        "siz": 10,
        "spd": -9
      },
      "origin": "Sonic Unleashed (2008) · Dark Gaia transformation",
      "continuity": "Sega"
    }
  ],
  "games:Shadow the Hedgehog": [
    {
      "name": "Doom Wings Shadow",
      "changes": {
        "agi": 12,
        "ref": 11,
        "spd": 10
      },
      "origin": "Sonic X Shadow Generations (2024) · Doom Powers",
      "continuity": "Sega"
    }
  ],
  "games:Tails": [
    {
      "name": "Super Tails",
      "changes": {
        "spd": 13,
        "end": 12,
        "agi": 10
      },
      "origin": "Sonic 3 & Knuckles (1994) · Super Emeralds",
      "continuity": "Sega"
    }
  ],
  "games:Knuckles": [
    {
      "name": "Hyper Knuckles",
      "changes": {
        "str": 13,
        "spd": 11,
        "ref": 11
      },
      "origin": "Sonic 3 & Knuckles (1994) · Super Emeralds",
      "continuity": "Sega"
    }
  ],
  "games:Ryu": [
    {
      "name": "Evil Ryu",
      "changes": {
        "str": 11,
        "clu": -13,
        "tch": 12
      },
      "origin": "Street Fighter Alpha series · Satsui no Hado",
      "continuity": "Capcom"
    },
    {
      "name": "Power of Nothingness Ryu",
      "changes": {
        "clu": 13,
        "tch": 12,
        "iq": 8
      },
      "origin": "Street Fighter V (2016) · Mu no Ken",
      "continuity": "Capcom"
    }
  ],
  "games:Jin Kazama": [
    {
      "name": "Devil Jin",
      "changes": {
        "str": 13,
        "tch": 12,
        "clu": -10
      },
      "origin": "Tekken 5 onwards · Devil Gene",
      "continuity": "Bandai Namco"
    },
    {
      "name": "Angel Jin",
      "changes": {
        "tch": 14,
        "clu": 11,
        "ref": 10
      },
      "origin": "Tekken 8 (2024) · Angel form",
      "continuity": "Bandai Namco"
    }
  ],
  "games:Liu Kang": [
    {
      "name": "Fire God Liu Kang",
      "changes": {
        "tch": 14,
        "ldr": 12,
        "end": 11
      },
      "origin": "Mortal Kombat 11 (2019) · Raiden's power",
      "continuity": "Mortal Kombat"
    }
  ],
  "games:Sephiroth": [
    {
      "name": "Safer Sephiroth",
      "changes": {
        "tch": 14,
        "spd": 11,
        "end": 12
      },
      "origin": "Final Fantasy VII (1997) · final boss form",
      "continuity": "Square Enix"
    },
    {
      "name": "Bizarro Sephiroth",
      "changes": {
        "str": 12,
        "end": 12,
        "siz": 11
      },
      "origin": "Final Fantasy VII (1997) · Bizarro form",
      "continuity": "Square Enix"
    }
  ],
  "games:Dante": [
    {
      "name": "Devil Trigger Dante",
      "changes": {
        "str": 12,
        "spd": 11,
        "end": 12
      },
      "origin": "Devil May Cry series · Devil Trigger",
      "continuity": "Capcom"
    },
    {
      "name": "Sin Devil Trigger Dante",
      "changes": {
        "str": 14,
        "end": 14,
        "tch": 12
      },
      "origin": "Devil May Cry 5 (2019) · Sin Devil Trigger",
      "continuity": "Capcom"
    }
  ],
  "games:Bayonetta": [
    {
      "name": "Demon Masquerade Bayonetta",
      "changes": {
        "spd": 11,
        "tch": 13,
        "ref": 10,
        "str": 10,
        "end": 9
      },
      "origin": "Bayonetta 3 (2022) · Demon Masquerade",
      "continuity": "PlatinumGames"
    }
  ],
  "games:Arthas Menethil": [
    {
      "name": "Death Knight Arthas",
      "changes": {
        "str": 10,
        "end": 10,
        "clu": -10
      },
      "origin": "Warcraft III: Reign of Chaos (2002) · Frostmourne",
      "continuity": "Blizzard"
    },
    {
      "name": "The Lich King",
      "changes": {
        "str": 13,
        "tch": 13,
        "ldr": 12
      },
      "origin": "Warcraft III: The Frozen Throne (2003) / Wrath of the Lich King",
      "continuity": "Blizzard"
    }
  ],
  "games:Illidan Stormrage": [
    {
      "name": "Metamorphosis Illidan",
      "changes": {
        "str": 12,
        "end": 12,
        "tch": 13,
        "siz": 8
      },
      "origin": "Warcraft III / World of Warcraft · demon form",
      "continuity": "Blizzard"
    }
  ],
  "games:Mega Man": [
    {
      "name": "Super Adapter Mega Man",
      "changes": {
        "str": 11,
        "agi": 10,
        "lep": 10
      },
      "origin": "Mega Man 7 (1995) · Rush Super Adapter",
      "continuity": "Capcom"
    }
  ],
  "games:Winston": [
    {
      "name": "Primal Rage Winston",
      "changes": {
        "str": 14,
        "end": 13,
        "clu": -10
      },
      "origin": "Overwatch (2016) · Primal Rage ultimate",
      "continuity": "Blizzard"
    }
  ],
  "games:Mewtwo": [
    {
      "name": "Armored Mewtwo",
      "changes": {
        "end": 11,
        "siz": 14,
        "tch": 10,
        "spd": -5
      },
      "origin": "Pokémon: The First Movie (1998) · Giovanni's restraint armor",
      "continuity": "Pokémon anime; defensive gameplay corroborated by Pokémon GO",
      "source": "https://www.pokemon.com/uk/strategy/catch-mewtwo-in-pokemon-go"
    }
  ],
  "games:Charizard": [
    {
      "name": "Gigantamax Charizard",
      "changes": {
        "siz": 15,
        "str": 13,
        "end": 12
      },
      "origin": "Pokémon Sword/Shield (2019) · Gigantamax",
      "continuity": "Pokémon"
    }
  ],
  "pokemon:Venusaur": [
    {
      "name": "Mega Venusaur",
      "changes": {
        "str": 11,
        "tch": 10,
        "end": 8
      },
      "origin": "Pokémon X/Y (2013) and subsequent games · Mega Evolution",
      "continuity": "Pokémon games"
    },
    {
      "name": "Gigantamax Venusaur",
      "changes": {
        "siz": 15,
        "str": 12,
        "end": 12
      },
      "origin": "Pokémon Sword/Shield (2019) · Gigantamax",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Blastoise": [
    {
      "name": "Mega Blastoise",
      "changes": {
        "str": 11,
        "tch": 10,
        "end": 8
      },
      "origin": "Pokémon X/Y (2013) and subsequent games · Mega Evolution",
      "continuity": "Pokémon games"
    },
    {
      "name": "Gigantamax Blastoise",
      "changes": {
        "siz": 15,
        "str": 12,
        "end": 12
      },
      "origin": "Pokémon Sword/Shield (2019) · Gigantamax",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Charizard": [
    {
      "name": "Mega Charizard X",
      "changes": {
        "str": 13,
        "tch": 10,
        "end": 9
      },
      "origin": "Pokémon X/Y · Mega Evolution X",
      "continuity": "Pokémon games"
    },
    {
      "name": "Mega Charizard Y",
      "changes": {
        "acc": 13,
        "spd": 10,
        "tch": 11,
        "agi": 8
      },
      "origin": "Pokémon X/Y · Mega Evolution Y",
      "continuity": "Pokémon games"
    },
    {
      "name": "Gigantamax Charizard",
      "changes": {
        "siz": 15,
        "str": 12,
        "end": 12
      },
      "origin": "Pokémon Sword/Shield (2019) · Gigantamax",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Mewtwo": [
    {
      "name": "Mega Mewtwo X",
      "changes": {
        "str": 14,
        "end": 9,
        "tch": 10,
        "siz": 8
      },
      "origin": "Pokémon X/Y · Mega Evolution X",
      "continuity": "Pokémon games"
    },
    {
      "name": "Mega Mewtwo Y",
      "changes": {
        "tch": 14,
        "spd": 13,
        "iq": 11,
        "end": -10
      },
      "origin": "Pokémon X/Y · Mega Evolution Y",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Pikachu": [
    {
      "name": "Gigantamax Pikachu",
      "changes": {
        "siz": 14,
        "str": 12,
        "end": 12
      },
      "origin": "Pokémon Sword/Shield (2019) · Gigantamax",
      "continuity": "Pokémon games"
    },
    {
      "name": "Partner Pikachu",
      "changes": {
        "spd": 9,
        "ref": 11,
        "clu": 9
      },
      "origin": "Pokémon: Let's Go, Pikachu! (2018) · partner techniques",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Eevee": [
    {
      "name": "Gigantamax Eevee",
      "changes": {
        "siz": 15,
        "str": 12,
        "end": 12
      },
      "origin": "Pokémon Sword/Shield (2019) · Gigantamax",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Gengar": [
    {
      "name": "Mega Gengar",
      "changes": {
        "str": 11,
        "tch": 10,
        "end": 8
      },
      "origin": "Pokémon X/Y (2013) and subsequent games · Mega Evolution",
      "continuity": "Pokémon games"
    },
    {
      "name": "Gigantamax Gengar",
      "changes": {
        "siz": 15,
        "str": 12,
        "end": 12
      },
      "origin": "Pokémon Sword/Shield (2019) · Gigantamax",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Alakazam": [
    {
      "name": "Mega Alakazam",
      "changes": {
        "str": 11,
        "tch": 10,
        "end": 8,
        "spd": 8
      },
      "origin": "Pokémon X/Y (2013) and subsequent games · Mega Evolution",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Gyarados": [
    {
      "name": "Mega Gyarados",
      "changes": {
        "str": 11,
        "tch": 10,
        "end": 8,
        "siz": 8
      },
      "origin": "Pokémon X/Y (2013) and subsequent games · Mega Evolution",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Pidgeot": [
    {
      "name": "Mega Pidgeot",
      "changes": {
        "str": 11,
        "tch": 10,
        "end": 8,
        "spd": 8
      },
      "origin": "Pokémon X/Y (2013) and subsequent games · Mega Evolution",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Beedrill": [
    {
      "name": "Mega Beedrill",
      "changes": {
        "str": 11,
        "tch": 10,
        "end": 8,
        "spd": 8
      },
      "origin": "Pokémon X/Y (2013) and subsequent games · Mega Evolution",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Pinsir": [
    {
      "name": "Mega Pinsir",
      "changes": {
        "str": 11,
        "tch": 10,
        "end": 8
      },
      "origin": "Pokémon X/Y (2013) and subsequent games · Mega Evolution",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Kangaskhan": [
    {
      "name": "Mega Kangaskhan",
      "changes": {
        "str": 11,
        "tch": 10,
        "end": 8
      },
      "origin": "Pokémon X/Y (2013) and subsequent games · Mega Evolution",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Aerodactyl": [
    {
      "name": "Mega Aerodactyl",
      "changes": {
        "str": 11,
        "tch": 10,
        "end": 8,
        "spd": 8
      },
      "origin": "Pokémon X/Y (2013) and subsequent games · Mega Evolution",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Machamp": [
    {
      "name": "Gigantamax Machamp",
      "changes": {
        "siz": 15,
        "str": 12,
        "end": 12
      },
      "origin": "Pokémon Sword/Shield (2019) · Gigantamax",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Snorlax": [
    {
      "name": "Gigantamax Snorlax",
      "changes": {
        "siz": 15,
        "str": 12,
        "end": 12
      },
      "origin": "Pokémon Sword/Shield (2019) · Gigantamax",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Lapras": [
    {
      "name": "Gigantamax Lapras",
      "changes": {
        "siz": 15,
        "str": 12,
        "end": 12
      },
      "origin": "Pokémon Sword/Shield (2019) · Gigantamax",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Kingler": [
    {
      "name": "Gigantamax Kingler",
      "changes": {
        "siz": 15,
        "str": 12,
        "end": 12
      },
      "origin": "Pokémon Sword/Shield (2019) · Gigantamax",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Butterfree": [
    {
      "name": "Gigantamax Butterfree",
      "changes": {
        "siz": 15,
        "str": 12,
        "end": 12
      },
      "origin": "Pokémon Sword/Shield (2019) · Gigantamax",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Meowth": [
    {
      "name": "Alolan Meowth",
      "changes": {
        "agi": 10,
        "iq": 8
      },
      "origin": "Pokémon Sun/Moon (2016) · Alolan form",
      "continuity": "Pokémon games"
    },
    {
      "name": "Galarian Meowth",
      "changes": {
        "str": 10,
        "end": 11
      },
      "origin": "Pokémon Sword/Shield (2019) · Galarian form",
      "continuity": "Pokémon games"
    },
    {
      "name": "Gigantamax Meowth",
      "changes": {
        "siz": 15,
        "str": 12,
        "end": 12
      },
      "origin": "Pokémon Sword/Shield (2019) · Gigantamax",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Vulpix": [
    {
      "name": "Alolan Vulpix",
      "changes": {
        "tch": 9,
        "ref": 9
      },
      "origin": "Pokémon Sun/Moon (2016) · Alolan Ice type",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Ninetales": [
    {
      "name": "Alolan Ninetales",
      "changes": {
        "tch": 12,
        "ref": 10
      },
      "origin": "Pokémon Sun/Moon (2016) · Alolan Ice/Fairy type",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Raichu": [
    {
      "name": "Alolan Raichu",
      "changes": {
        "spd": 11,
        "agi": 11,
        "tch": 10
      },
      "origin": "Pokémon Sun/Moon (2016) · Alolan Psychic/Electric form",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Sandshrew": [
    {
      "name": "Alolan Sandshrew",
      "changes": {
        "end": 12,
        "spd": -6
      },
      "origin": "Pokémon Sun/Moon (2016) · Alolan Ice/Steel form",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Sandslash": [
    {
      "name": "Alolan Sandslash",
      "changes": {
        "end": 12,
        "acc": 10,
        "agi": -6
      },
      "origin": "Pokémon Sun/Moon (2016) · Alolan Ice/Steel form",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Marowak": [
    {
      "name": "Alolan Marowak",
      "changes": {
        "tch": 12,
        "ref": 10
      },
      "origin": "Pokémon Sun/Moon (2016) · Alolan Fire/Ghost form",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Exeggutor": [
    {
      "name": "Alolan Exeggutor",
      "changes": {
        "siz": 15,
        "tch": 10
      },
      "origin": "Pokémon Sun/Moon (2016) · Alolan Grass/Dragon form",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Muk": [
    {
      "name": "Alolan Muk",
      "changes": {
        "end": 11,
        "str": 10
      },
      "origin": "Pokémon Sun/Moon (2016) · Alolan Poison/Dark form",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Slowbro": [
    {
      "name": "Mega Slowbro",
      "changes": {
        "end": 14,
        "str": 10
      },
      "origin": "Pokémon Omega Ruby/Alpha Sapphire (2014) · Mega Evolution",
      "continuity": "Pokémon games"
    },
    {
      "name": "Galarian Slowbro",
      "changes": {
        "acc": 11,
        "tch": 10
      },
      "origin": "Pokémon Sword/Shield Isle of Armor (2020) · Galarian form",
      "continuity": "Pokémon games"
    }
  ],
  "pokemon:Farfetch'd": [
    {
      "name": "Galarian Farfetch'd",
      "changes": {
        "str": 10,
        "end": 9
      },
      "origin": "Pokémon Sword/Shield (2019) · Galarian Fighting type",
      "continuity": "Pokémon games"
    }
  ],
  "starwars:Luke Skywalker": [
    {
      "name": "Grand Master Luke Skywalker",
      "changes": {
        "iq": 12,
        "tch": 13,
        "ldr": 13
      },
      "origin": "Star Wars Legends · Grand Master era",
      "continuity": "Legends"
    },
    {
      "name": "Dark Empire Luke",
      "changes": {
        "tch": 10,
        "clu": -11,
        "iq": 9
      },
      "origin": "Star Wars: Dark Empire (1991) · temporarily serves Emperor",
      "continuity": "Legends"
    }
  ],
  "starwars:Emperor Palpatine": [
    {
      "name": "Sith Eternal Palpatine",
      "changes": {
        "tch": 14,
        "end": 11,
        "clu": -10
      },
      "origin": "The Rise of Skywalker (2019) · Exegol rejuvenation",
      "continuity": "Star Wars canon"
    },
    {
      "name": "Clone Emperor Palpatine",
      "changes": {
        "end": 11,
        "tch": 10
      },
      "origin": "Dark Empire (1991) · clone bodies",
      "continuity": "Star Wars Legends"
    }
  ],
  "starwars:Ahsoka Tano": [
    {
      "name": "Ahsoka the White",
      "changes": {
        "iq": 10,
        "clu": 11,
        "ldr": 9
      },
      "origin": "Ahsoka (2023) episode 5 · post-World Between Worlds",
      "continuity": "Star Wars canon; symbolic/mental transformation"
    }
  ],
  "starwars:Rey": [
    {
      "name": "Rey with Dyad Empowerment",
      "changes": {
        "tch": 13,
        "iq": 9,
        "clu": 9,
        "end": 8
      },
      "origin": "The Rise of Skywalker (2019) · dyad / Jedi spirits",
      "continuity": "Star Wars canon; temporary"
    }
  ],
  "starwars:Obi-Wan Kenobi": [
    {
      "name": "Force Spirit Obi-Wan",
      "changes": {
        "tch": 9,
        "iq": 12,
        "clu": 11
      },
      "origin": "The Empire Strikes Back (1980) · Force ghost",
      "continuity": "Star Wars canon; cannot physically fight"
    }
  ],
  "starwars:Darth Vader": [
    {
      "name": "Vader of Mustafar (Fully Restored)",
      "changes": {
        "tch": 10,
        "ref": 10,
        "clu": -8
      },
      "origin": "Darth Vader (2017) / Mustafar visions · peak Sith fury",
      "continuity": "Star Wars comics, temporary state"
    }
  ],
  "lotr:Gandalf": [
    {
      "name": "Gandalf the White",
      "changes": {
        "tch": 13,
        "ldr": 13,
        "end": 11
      },
      "origin": "The Two Towers · returned as the White Rider",
      "continuity": "Tolkien books"
    },
    {
      "name": "Olórin (Uncloaked Maia)",
      "changes": {
        "tch": 14,
        "iq": 12
      },
      "origin": "The Silmarillion / Unfinished Tales · Maia of Valinor",
      "continuity": "Pre-Istari; unconstrained spirit depiction",
      "ratingBonus": 2
    }
  ],
  "lotr:Sauron": [
    {
      "name": "Annatar, Lord of Gifts",
      "changes": {
        "iq": 12,
        "tch": 10,
        "clu": 12
      },
      "origin": "The Silmarillion / Of the Rings of Power · fair guise",
      "continuity": "Tolkien books; deception form"
    },
    {
      "name": "Sauron with the One Ring",
      "changes": {
        "tch": 14,
        "end": 12,
        "ldr": 13
      },
      "origin": "The Lord of the Rings / The Silmarillion · One Ring worn",
      "continuity": "Second Age; artifact-bound"
    }
  ],
  "lotr:Saruman": [
    {
      "name": "Saruman of Many Colours",
      "changes": {
        "iq": 11,
        "tch": 10,
        "clu": -9
      },
      "origin": "The Fellowship of the Ring · Saruman of Many Colours",
      "continuity": "Tolkien books"
    }
  ],
  "lotr:Helm Hammerhand": [
    {
      "name": "Wraith of the Hornburg",
      "changes": {"str": 3, "end": 3, "agi": 6, "spd": 3, "ref": 6, "acc": 6, "clu": 4, "iq": 8, "ldr": -12},
      "origin": "The Long Winter siege: Helm hunts Wulf's camp alone at night until the Dunlendings take him for a wraith (Appendix A; The War of the Rohirrim, 2024)",
      "continuity": "The War of the Rohirrim (2024) and The Lord of the Rings, Appendix A",
      "source": "https://tolkiengateway.net/wiki/Helm"
    }
  ],
  "lotr:Beorn": [
    {
      "name": "Beorn (Bear Form)",
      "changes": {
        "str": 14,
        "siz": 12,
        "end": 12,
        "agi": 8
      },
      "origin": "The Hobbit · skin-changer bear form",
      "continuity": "Tolkien books"
    }
  ],
  "lotr:Morgoth (Melkor)": [
    {
      "name": "Melkor Unbound",
      "changes": {
        "str": 14,
        "tch": 14,
        "iq": 10
      },
      "origin": "The Silmarillion · undiminished Vala before dispersal",
      "continuity": "First Age / Valinor; original state"
    }
  ],
  "lotr:Gollum (Sméagol)": [
    {
      "name": "Sméagol (Before the Ring)",
      "changes": {
        "clu": 10,
        "end": -7,
        "ref": 8
      },
      "origin": "The Return of the King · Sméagol before Ring-corruption",
      "continuity": "Tolkien books; historical"
    }
  ],
  "harrypotter:Albus Dumbledore": [
    {
      "name": "Dumbledore with Elder Wand",
      "changes": {
        "tch": 12,
        "iq": 10,
        "ref": 9
      },
      "origin": "Harry Potter and the Deathly Hallows · mastery of Elder Wand",
      "continuity": "Wizarding World; wand-dependent"
    }
  ],
  "harrypotter:Lord Voldemort": [
    {
      "name": "Voldemort with Elder Wand",
      "changes": {
        "tch": 11,
        "acc": 9,
        "clu": -8
      },
      "origin": "Harry Potter and the Deathly Hallows · stolen Elder Wand",
      "continuity": "Wizarding World; wand's allegiance did not accept him"
    }
  ],
  "harrypotter:Severus Snape": [
    {
      "name": "Snape as Half-Blood Prince",
      "changes": {
        "tch": 8,
        "iq": 10,
        "ref": 9
      },
      "origin": "Harry Potter and the Half-Blood Prince · inventor of spells",
      "continuity": "Wizarding World; younger-era skill set"
    }
  ],
  "harrypotter:Minerva McGonagall": [
    {
      "name": "McGonagall (Animagus Cat)",
      "changes": {
        "agi": 13,
        "spd": 8,
        "siz": -13
      },
      "origin": "Harry Potter and the Philosopher's Stone · Animagus cat",
      "continuity": "Wizarding World"
    }
  ],
  "harrypotter:Sirius Black": [
    {
      "name": "Sirius (Animagus Dog)",
      "changes": {
        "agi": 11,
        "spd": 9,
        "ref": 9
      },
      "origin": "Harry Potter and the Prisoner of Azkaban · Animagus dog",
      "continuity": "Wizarding World"
    }
  ],
  "harrypotter:Remus Lupin": [
    {
      "name": "Werewolf Remus Lupin",
      "changes": {
        "str": 15,
        "spd": 12,
        "end": 14,
        "siz": 8,
        "clu": -14
      },
      "origin": "Harry Potter and the Prisoner of Azkaban · full moon transformation",
      "continuity": "Wizarding World; involuntary"
    }
  ],
  "harrypotter:Peter Pettigrew": [
    {
      "name": "Scabbers (Animagus Rat)",
      "changes": {
        "siz": -13,
        "agi": 11,
        "ref": 10
      },
      "origin": "Harry Potter and the Prisoner of Azkaban · Animagus rat",
      "continuity": "Wizarding World"
    }
  ],
  "harrypotter:Rita Skeeter": [
    {
      "name": "Rita Skeeter (Beetle Animagus)",
      "changes": {
        "siz": -15,
        "agi": 12,
        "ref": 11
      },
      "origin": "Harry Potter and the Goblet of Fire · beetle Animagus",
      "continuity": "Wizarding World"
    }
  ],
  "harrypotter:Nagini": [
    {
      "name": "Nagini (Human Maledictus)",
      "changes": {
        "iq": 11,
        "ldr": 7,
        "str": -12
      },
      "origin": "Fantastic Beasts: The Crimes of Grindelwald (2018) · pre-curse human form",
      "continuity": "Wizarding World; before permanent snake transformation"
    }
  ],
  "harrypotter:Gellert Grindelwald": [
    {
      "name": "Grindelwald with Elder Wand",
      "changes": {
        "tch": 12,
        "iq": 11,
        "ldr": 9
      },
      "origin": "Fantastic Beasts / Deathly Hallows · Elder Wand",
      "continuity": "Wizarding World; equipment-dependent"
    }
  ],
  "harrypotter:Harry Potter": [
    {
      "name": "Harry Potter with Elder Wand",
      "changes": {
        "tch": 11,
        "clu": 9,
        "ref": 8
      },
      "origin": "Harry Potter and the Deathly Hallows · Elder Wand's true master",
      "continuity": "Wizarding World; weapon not permanently retained"
    }
  ],
  "harrypotter:Credence Barebone": [
    {
      "name": "Obscurial Credence",
      "changes": {
        "tch": 14,
        "end": 11,
        "clu": -12
      },
      "origin": "Fantastic Beasts and Where to Find Them (2016) · Obscurus release",
      "continuity": "Wizarding World"
    }
  ],
  "toons:Bugs Bunny": [
    {
      "name": "Big Chungus (Bugs Bunny)",
      "changes": {
        "siz": 15,
        "str": 12,
        "clu": 6,
        "spd": -10,
        "agi": -10
      },
      "origin": "Wabbit Twouble (1941) · exaggerated rotund Bugs",
      "continuity": "Looney Tunes; gag form"
    }
  ],
  "toons:Popeye": [
    {
      "name": "Spinach-Powered Popeye",
      "changes": {
        "str": 15,
        "end": 14,
        "ref": 9
      },
      "origin": "Popeye cartoons · spinach transformation",
      "continuity": "King Features cartoons"
    }
  ],
  "toons:Mickey Mouse": [
    {
      "name": "Sorcerer's Apprentice Mickey",
      "changes": {
        "tch": 13,
        "iq": 8,
        "clu": -5
      },
      "origin": "Fantasia (1940) · enchanted broom / sorcerer's hat",
      "continuity": "Disney animation; borrowed magic"
    }
  ],
  "toons:Shrek": [
    {
      "name": "Human Shrek",
      "changes": {
        "agi": 10,
        "str": -9,
        "clu": 8
      },
      "origin": "Shrek 2 (2004) · Happily Ever After potion",
      "continuity": "DreamWorks"
    }
  ],
  "toons:Simba": [
    {
      "name": "Adult King Simba",
      "changes": {
        "ldr": 12,
        "str": 10,
        "end": 8
      },
      "origin": "The Lion King (1994) · adult Simba",
      "continuity": "Disney animation; age progression"
    }
  ],
  "toons:Aang": [
    {
      "name": "Avatar State Aang",
      "changes": {
        "tch": 15,
        "spd": 12,
        "ref": 12
      },
      "origin": "Avatar: The Last Airbender · Avatar State",
      "continuity": "Nickelodeon"
    }
  ],
  "toons:Zuko": [
    {
      "name": "Blue Spirit Zuko",
      "changes": {
        "agi": 10,
        "acc": 11,
        "clu": 9
      },
      "origin": "Avatar: The Last Airbender · masked Blue Spirit",
      "continuity": "Nickelodeon; trained identity, not new powers"
    }
  ],
  "toons:Optimus Prime": [
    {
      "name": "Jetfire-Powered Optimus Prime",
      "changes": {
        "spd": 12,
        "tch": 11,
        "end": 9
      },
      "origin": "Transformers: Revenge of the Fallen (2009) · Jetfire parts",
      "continuity": "Paramount films"
    }
  ],
  "toons:Megatron": [
    {
      "name": "Galvatron (Megatron Reborn)",
      "changes": {
        "str": 12,
        "tch": 11,
        "end": 11
      },
      "origin": "The Transformers: The Movie (1986) · Unicron reformats Megatron",
      "continuity": "Transformers G1"
    }
  ],
  "toons:SpongeBob SquarePants": [
    {
      "name": "Invincibubble SpongeBob",
      "changes": {
        "str": 12,
        "end": 13,
        "ref": 10
      },
      "origin": "The SpongeBob Movie: Sponge Out of Water (2015) · superhero form",
      "continuity": "Nickelodeon"
    }
  ],
  "toons:Jafar": [
    {
      "name": "Genie Jafar",
      "changes": {
        "spd": 8,
        "str": 10,
        "siz": 15,
        "lep": 12,
        "end": 15,
        "tch": 5,
        "acc": 5
      },
      "origin": "Aladdin (1992) third wish · The Return of Jafar (1994)",
      "continuity": "Disney animated Aladdin films",
      "source": "https://en.wikipedia.org/wiki/The_Return_of_Jafar"
    }
  ],
  "toons:Elsa": [
    {
      "name": "Fifth Spirit Elsa",
      "changes": {
        "tch": 13,
        "clu": 11,
        "ref": 9
      },
      "origin": "Frozen II (2019) · fifth spirit revealed",
      "continuity": "Disney animation"
    }
  ],
  "toons:Stitch": [
    {
      "name": "Experiment 626 Unrestrained",
      "changes": {
        "str": 12,
        "end": 11,
        "clu": -9
      },
      "origin": "Lilo & Stitch (2002) · instinctive destructive state",
      "continuity": "Disney animation"
    }
  ],
  "games:Ken Masters": [
    {
      "name": "Violent Ken",
      "changes": {
        "spd": 8,
        "str": 6,
        "clu": -12
      },
      "origin": "SNK vs. Capcom: SVC Chaos · Ultra Street Fighter II · Bison brainwashing",
      "continuity": "Capcom"
    }
  ],
  "games:Akuma": [
    {
      "name": "Shin Akuma",
      "changes": {
        "spd": 6,
        "str": 5,
        "ref": 4,
        "end": -8
      },
      "origin": "Super Street Fighter II Turbo · Capcom vs. SNK 2 · Akuma at full power",
      "continuity": "Capcom"
    },
    {
      "name": "Oni Akuma",
      "changes": {
        "siz": 10,
        "str": 5,
        "tch": -10,
        "end": -4
      },
      "origin": "Super Street Fighter IV: Arcade Edition · Akuma without humanity",
      "continuity": "Capcom"
    }
  ],
  "games:Cammy": [
    {
      "name": "Killer Bee",
      "changes": {
        "iq": -10,
        "clu": -10,
        "ldr": -15
      },
      "origin": "Street Fighter Alpha 3 · Shadaloo Doll conditioning",
      "continuity": "Capcom"
    }
  ],
  "games:Sakura Kasugano": [
    {
      "name": "Dark Sakura",
      "changes": {
        "str": 8,
        "tch": -6,
        "clu": -10
      },
      "origin": "Marvel Super Heroes vs. Street Fighter · Street Fighter Unlimited · Satsui no Hado",
      "continuity": "Capcom"
    }
  ],
  "games:Kitana": [
    {
      "name": "Revenant Kitana",
      "changes": {"end": 5, "clu": -10, "ldr": -6},
      "origin": "Mortal Kombat 11 · Quan Chi revenant",
      "continuity": "Midway / NetherRealm"
    },
    {
      "name": "Kitana Kahn",
      "changes": {"str": 4, "end": 4, "ldr": 8},
      "origin": "Mortal Kombat 1 · fusion with General Shao",
      "continuity": "Midway / NetherRealm"
    }
  ],
  "games:Jax": [
    {
      "name": "Revenant Jax",
      "changes": {"end": 6, "clu": -8},
      "origin": "Mortal Kombat X · Quan Chi revenant",
      "continuity": "Midway / NetherRealm"
    }
  ],
  "games:Shang Tsung": [
    {
      "name": "Crowned Shang Tsung",
      "changes": {"end": 6, "ldr": 6, "clu": 4},
      "origin": "Mortal Kombat 11: Aftermath · Kronika's Crown",
      "continuity": "Midway / NetherRealm"
    }
  ],
  "games:Shao Kahn": [
    {
      "name": "General Shao",
      "changes": {"str": -3, "ldr": -8},
      "origin": "Mortal Kombat 1 · war god general",
      "continuity": "Midway / NetherRealm"
    }
  ],
  "games:Motaro": [
    {
      "name": "Minotaur Motaro",
      "changes": {"str": 3, "agi": -4, "spd": -3},
      "origin": "Mortal Kombat: Armageddon · Shokan curse",
      "continuity": "Midway / NetherRealm"
    }
  ],
  "mcu:Cyclops": [
    {
      "name": "Phoenix Five Cyclops",
      "changes": {"str": 10, "end": 12, "tch": 12, "ldr": -4},
      "origin": "Avengers vs. X-Men (2012) · Phoenix Force shard",
      "continuity": "Marvel Comics"
    }
  ],
  "mcu:Gambit": [
    {
      "name": "Horseman Death",
      "changes": {"tch": 8, "acc": 4, "end": 6, "ldr": -4},
      "origin": "X-Men: Second Coming (2010) · Horseman of Apocalypse",
      "continuity": "Marvel Comics"
    }
  ],
  "mcu:Juggernaut": [
    {
      "name": "Kuurth, Breaker of Stone",
      "changes": {"str": 3, "end": 3},
      "origin": "Fear Itself (2011) · Worthy's Hammer",
      "continuity": "Marvel Comics"
    },
    {
      "name": "Captain Universe",
      "changes": {"spd": 14, "agi": 14, "tch": 10},
      "origin": "Amazing Spider-Man #628-629 (2010) · Gauntlet",
      "continuity": "Marvel Comics"
    },
    {
      "name": "Trion Juggernaut",
      "changes": {"spd": 12, "agi": 10, "ref": 10},
      "origin": "Trion saga · Crimson Gem full access",
      "continuity": "Marvel Comics"
    }
  ],
  "mcu:Beast": [
    {
      "name": "Cat-Beast",
      "changes": {"spd": 5, "str": 4, "agi": -4},
      "origin": "X-Treme X-Men #2-4 · feline mutation",
      "continuity": "Marvel Comics"
    }
  ],
  "mcu:Kitty Pryde": [
    {
      "name": "Black Vortex Kitty",
      "changes": {"spd": 14, "str": 15, "end": 15, "tch": 8},
      "origin": "Black Vortex (2015) · cosmic augmentation",
      "continuity": "Marvel Comics"
    }
  ],
  "mcu:Mister Sinister": [
    {
      "name": "Dreaming Celestial Sinister",
      "changes": {"str": 10, "end": 10, "clu": -8},
      "origin": "Uncanny X-Men #544 (2011) · Dreaming Celestial merger",
      "continuity": "Marvel Comics"
    }
  ],
  "mcu:Mystique": [
    {
      "name": "Radiation Mystique",
      "changes": {"str": 6, "end": 8, "lep": 10},
      "origin": "X-Men Forever · radiation power-up",
      "continuity": "Marvel Comics"
    }
  ],
  "mcu:Sabretooth": [
    {
      "name": "Weapon X Sabretooth",
      "changes": {"end": 4, "str": 4},
      "origin": "Weapon X program · adamantium skeleton",
      "continuity": "Marvel Comics"
    }
  ],
  "mcu:Knull": [
    {
      "name": "King in All",
      "changes": {"clu": 10, "acc": 6, "iq": 5},
      "origin": "Queen in Black (2026) · light of the Illuminated joined to the King in Black's darkness",
      "continuity": "Marvel Comics",
      "source": "https://en.wikipedia.org/wiki/Queen_in_Black"
    }
  ],
  "mcu:The Punisher": [
    {
      "name": "Cosmic Ghost Rider",
      "changes": {
        "spd": 15,
        "str": 13,
        "end": 5,
        "lep": 12
      },
      "origin": "Thanos (vol. 2) #13 (2018) · Frank Castle of Earth-TRN666, a Ghost Rider with the Power Cosmic",
      "continuity": "Marvel Comics",
      "source": "https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)"
    },
    {
      "name": "Fist of the Beast",
      "changes": {
        "str": 12,
        "end": 6,
        "spd": 12,
        "lep": 15,
        "ref": 4
      },
      "origin": "Punisher (2022) #1-12 · Frank Castle becomes High Slayer of the Hand",
      "continuity": "Marvel Comics",
      "source": "https://marvel.fandom.com/wiki/Francis_Castle_(Earth-616)"
    },
    {
      "name": "War Machine Armor (Frank Castle)",
      "changes": {
        "str": 12,
        "lep": 15,
        "spd": 14,
        "end": 2
      },
      "origin": "The Punisher #218-228 (2017-2018) · Nick Fury Jr. points Frank Castle to the War Machine armor",
      "continuity": "Marvel Comics",
      "source": "https://comicbook.com/marvel/news/the-punisher-war-machine"
    }
  ],
  "mcu:Phil Coulson": [
    {
      "name": "Ghost Rider (Phil Coulson)",
      "changes": {
        "str": 15,
        "end": 15,
        "spd": 10,
        "agi": 8
      },
      "origin": "Agents of S.H.I.E.L.D. 4x22 \"World's End\" (2017) · Coulson hosts the Spirit of Vengeance to stop Aida",
      "continuity": "Marvel Cinematic Universe",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Spirit_of_Vengeance"
    }
  ],
  "mcu:Hawkeye": [
    {
      "name": "Damnation Ghost Rider",
      "changes": {
        "str": 10,
        "end": 10
      },
      "origin": "Doctor Strange: Damnation (2018) · Clint Barton turned into a Ghost Rider by Mephisto's Hotel Inferno",
      "continuity": "Marvel Comics",
      "source": "https://marvel.fandom.com/wiki/Damnation"
    },
    {
      "name": "Goliath (Clint Barton)",
      "changes": {
        "siz": 15,
        "str": 15,
        "end": 10,
        "lep": -6,
        "agi": -8,
        "acc": -10
      },
      "origin": "Avengers #63 (1969) to the Kree-Skrull War · Clint Barton takes Hank Pym's growth formula",
      "continuity": "Marvel Comics",
      "source": "https://en.wikipedia.org/wiki/Goliath_(Marvel_Comics)"
    }
  ],
  "mcu:Ghost Rider (Johnny Blaze)": [
    {
      "name": "King of Hell",
      "changes": {"ldr": 12, "iq": 3},
      "origin": "Damnation: Johnny Blaze - Ghost Rider (2018) and Ghost Rider (2019) · Johnny Blaze takes Mephisto's throne",
      "continuity": "Marvel Comics",
      "source": "https://www.marvel.com/articles/comics/how-johnny-blaze-became-the-king-of-hell"
    },
    {
      "name": "Zombie Ghost Rider",
      "changes": {
        "iq": -12,
        "end": 5
      },
      "origin": "Marvel Zombies (2005) · the Earth-2149 Johnny Blaze, infected by the zombie plague",
      "continuity": "Marvel Comics",
      "source": "https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-2149)"
    }
  ],
  "anime:Goku": [
    {
      "name": "Great Ape",
      "changes": {"str": 3, "siz": 15, "agi": -12, "tch": -15, "iq": -15, "acc": -10},
      "origin": "Saiyan tail and a full moon (Dragon Ball, Pilaf and Emperor Pilaf saga)",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://dragonball.fandom.com/wiki/Great_Ape"
    },
    {
      "name": "Super Saiyan",
      "changes": {"str": 2, "spd": 2, "clu": -3},
      "origin": "Super Saiyan 1 to 3, first awakened against Frieza on Namek (Dragon Ball ch. 317)",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://dragonball.fandom.com/wiki/Super_Saiyan"
    },
    {
      "name": "Super Saiyan 4",
      "changes": {"str": 3, "end": 2, "clu": 2},
      "origin": "Dragon Ball Daima (2024-2025), Demon Realm",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://comicbook.com/anime/news/dragon-ball-daima-super-saiyan-4-explained"
    },
    {
      "name": "Super Saiyan Blue",
      "changes": {"str": 3, "spd": 3, "tch": 2, "clu": 3},
      "origin": "Super Saiyan God ki with Super Saiyan power (Dragon Ball Super, Resurrection 'F')",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://dragonball.fandom.com/wiki/Super_Saiyan_Blue"
    },
    {
      "name": "Ultra Instinct",
      "changes": {"agi": 3, "ref": 1, "tch": 2, "clu": 2},
      "origin": "Tournament of Power (Dragon Ball Super ep. 109-131; manga ch. 39-41)",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://dragonball.fandom.com/wiki/Ultra_Instinct"
    }
  ],
  "anime:Frieza": [
    {
      "name": "Golden Frieza",
      "changes": {"str": 2, "spd": 2, "end": 2},
      "origin": "Resurrection 'F' (2015) after four months of training",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://dragonball.fandom.com/wiki/Golden_Frieza"
    },
    {
      "name": "Black Frieza",
      "changes": {"str": 3, "spd": 3, "end": 3, "tch": 2},
      "origin": "Ten years of training in the Hyperbolic Time Chamber (Dragon Ball Super manga ch. 87)",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://comicbook.com/anime/news/dragon-ball-super-chapter-87-spoilers-black-frieza-explained"
    }
  ],
  "anime:Piccolo": [
    {
      "name": "Orange Piccolo",
      "changes": {"str": 3, "end": 3, "siz": 4},
      "origin": "Dragon Ball Super: Super Hero (2022), awakened by Shenron's wish",
      "continuity": "Akira Toriyama canon",
      "source": "https://dragonball.fandom.com/wiki/Orange_Piccolo"
    }
  ],
  "anime:Ichigo Kurosaki": [
    {
      "name": "Bankai (Tensa Zangetsu)",
      "changes": {"spd": 3, "agi": 3, "str": 2},
      "origin": "Bankai learned with Urahara's Tenshintai in three days (Bleach, Soul Society arc)",
      "continuity": "Tite Kubo's Bleach manga (2001-2016), anime including Thousand-Year Blood War; teenage Ichigo is the roster default",
      "source": "https://bleach.fandom.com/wiki/Zangetsu_(Ichigo%27s_Zanpakut%C5%8D)"
    },
    {
      "name": "Vasto Lorde Ichigo",
      "changes": {"str": 3, "spd": 3, "end": 3, "iq": -15, "clu": -10},
      "origin": "Full Hollowfication after Ulquiorra killed him (Bleach ch. 348-353)",
      "continuity": "Tite Kubo's Bleach manga (2001-2016), anime including Thousand-Year Blood War; teenage Ichigo is the roster default",
      "source": "https://bleach.fandom.com/wiki/Ichigo_Kurosaki"
    },
    {
      "name": "Mugetsu (Final Getsuga Tenshō)",
      "changes": {"spd": 3, "str": 3, "end": 3, "tch": 2},
      "origin": "Final Getsuga Tenshō against Aizen (Bleach ch. 418-423)",
      "continuity": "Tite Kubo's Bleach manga (2001-2016), anime including Thousand-Year Blood War; teenage Ichigo is the roster default",
      "source": "https://bleach.fandom.com/wiki/Mugetsu"
    }
  ],
  "anime:Tobi (Obito Uchiha)": [
    {
      "name": "Ten-Tails Jinchūriki Obito",
      "changes": {"str": 6, "end": 6, "spd": 4},
      "origin": "Fourth Shinobi World War, sealing the Ten-Tails into himself (Naruto ch. 639)",
      "continuity": "Masashi Kishimoto's Naruto and Naruto Shippuden (manga 1999-2014, anime), from Obito's Kakashi Gaiden childhood to his death in the Fourth Shinobi World War; the masked Tobi of Akatsuki is the roster default",
      "source": "https://naruto.fandom.com/wiki/Ten-Tails"
    }
  ],
  "mcu:Venom": [
    {
      "name": "King in Black",
      "changes": {"ldr": 12, "iq": 5, "end": 3},
      "origin": "King in Black #5 (2021) onward: Eddie kills Knull and becomes the god of the symbiote hive",
      "continuity": "Marvel Comics",
      "source": "https://en.wikipedia.org/wiki/King_in_Black"
    }
  ],
  "games:Spawn": [
    {
      "name": "Angel Form (Armageddon)",
      "changes": {"str": 4, "end": 3, "iq": 4, "clu": 5, "ldr": 8},
      "origin": "Spawn #150-164 (2005-2007), the Armageddon arc: the Mother revives him with fruit from the Garden of Eden",
      "continuity": "Image Comics",
      "source": "https://spawn.fandom.com/wiki/Spawn"
    }
  ],
  "invincible:Invincible": [
    {
      "name": "Emperor Mark",
      "changes": {"str": 3, "end": 2, "iq": 10, "clu": 4, "ldr": 15, "tch": 10},
      "origin": "Invincible #141-144 (2018): Mark kills Thragg and becomes Emperor of the Viltrum Empire",
      "continuity": "Invincible (Image Comics)",
      "source": "https://imagecomics.fandom.com/wiki/Invincible_(Mark_Grayson)"
    }
  ],
  "anime:Vegeta": [
    {
      "name": "Super Saiyan",
      "changes": {"str": 2, "spd": 2, "clu": -2},
      "origin": "Super Saiyan 1 and 2, first reached after Namek (Android saga)",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://dragonball.fandom.com/wiki/Super_Saiyan"
    },
    {
      "name": "Super Saiyan Blue (Evolved)",
      "changes": {"str": 3, "spd": 3, "end": 1},
      "origin": "Super Saiyan Blue from Resurrection 'F'; Evolved in the Tournament of Power",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://dragonball.fandom.com/wiki/Super_Saiyan_Blue"
    },
    {
      "name": "Ultra Ego",
      "changes": {"str": 4, "end": 3, "tch": -2, "iq": -2},
      "origin": "God of Destruction power trained under Beerus (Dragon Ball Super manga, Granolah the Survivor arc)",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://dragonball.fandom.com/wiki/God_of_Destruction_Power"
    },
    {
      "name": "Super Saiyan 3",
      "changes": {"str": 3, "spd": 1, "end": -1, "clu": 1},
      "origin": "Dragon Ball Daima ep. 12, against Tamagami Number One in the Demon Realm",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://sportskeeda.com/anime/dragon-ball-daima-episode-12-vegeta-turns-super-saiyan-3-majin-duu-defeats-tamagami-one"
    }
  ],
  "anime:Gohan": [
    {
      "name": "Super Saiyan 2",
      "changes": {"str": 3, "spd": 2, "clu": -2, "iq": -2},
      "origin": "Cell Games (Dragon Ball ch. 413), first Super Saiyan 2",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://dragonball.fandom.com/wiki/Super_Saiyan_2"
    },
    {
      "name": "Ultimate Gohan",
      "changes": {"str": 3, "spd": 2, "tch": 2, "end": 1},
      "origin": "Elder Kai's potential unlocking, Buu saga",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://dragonball.fandom.com/wiki/Gohan"
    },
    {
      "name": "Beast Gohan",
      "changes": {"str": 5, "spd": 4, "end": 2, "clu": 2},
      "origin": "Dragon Ball Super: Super Hero (2022), against Cell Max",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://dragonball.fandom.com/wiki/Gohan"
    }
  ],
  "anime:Cell": [
    {
      "name": "Super Perfect Cell",
      "changes": {"str": 3, "spd": 2, "end": 2},
      "origin": "Regeneration after his self-destruction, Cell Games",
      "continuity": "Akira Toriyama canon",
      "source": "https://dragonball.fandom.com/wiki/Cell"
    }
  ],
  "anime:Majin Buu": [
    {
      "name": "Super Buu",
      "changes": {"iq": 15, "tch": 10, "agi": 6, "siz": -10, "ldr": 10},
      "origin": "Evil Buu absorbing the good Buu, Buu saga",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://dragonball.fandom.com/wiki/Super_Buu"
    },
    {
      "name": "Kid Buu",
      "changes": {"iq": -10, "agi": 8, "siz": -15, "str": 2},
      "origin": "Buu's original form, released when Gohan and the others were pulled out, Buu saga",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://dragonball.fandom.com/wiki/Kid_Buu"
    }
  ],
  "anime:Broly": [
    {
      "name": "Legendary Super Saiyan (Full Power)",
      "changes": {"str": 1, "spd": 3, "siz": 4, "tch": -4},
      "origin": "Full Power Super Saiyan, Dragon Ball Super: Broly (2018)",
      "continuity": "Dragon Ball Super",
      "source": "https://dragonball.fandom.com/wiki/Broly_(Dragon_Ball_Super)"
    }
  ],
  "anime:Jiren": [
    {
      "name": "Full Power Jiren",
      "changes": {"str": 1, "spd": 1, "end": 1, "clu": 2},
      "origin": "Full Power Jiren, Tournament of Power (Dragon Ball Super ep. 123-131)",
      "continuity": "Dragon Ball Super anime and Toyotarou manga, Universe Survival arc (Tournament of Power)",
      "source": "https://dragonball.fandom.com/wiki/Jiren"
    }
  ],
  "anime:Future Trunks": [
    {
      "name": "Super Saiyan Rage",
      "changes": {"str": 3, "spd": 2, "end": 2, "clu": 2},
      "origin": "Rage at Goku Black and Zamasu, Dragon Ball Super Future Trunks arc",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://dragonball.fandom.com/wiki/Super_Saiyan_Rage"
    }
  ],
  "anime:Goku Black": [
    {
      "name": "Super Saiyan Rosé",
      "changes": {"str": 3, "spd": 2, "end": 1},
      "origin": "Goku Black's god-ki Super Saiyan, Future Trunks arc",
      "continuity": "Dragon Ball Super anime and Toyotarou manga, Future Trunks arc; Goku Black is Zamasu in Goku's body, a separate identity from Goku",
      "source": "https://dragonball.fandom.com/wiki/Super_Saiyan_Ros%C3%A9"
    }
  ],
  "anime:Master Roshi": [
    {
      "name": "MAX Power",
      "changes": {"str": 10, "siz": 12, "end": 5, "agi": -6},
      "origin": "MAX Power muscle form, first used to destroy the moon (Dragon Ball ch. 52)",
      "continuity": "Akira Toriyama and Toyotarou canon",
      "source": "https://dragonball.fandom.com/wiki/Master_Roshi"
    }
  ],
  "games:Sun Wukong": [
    {
      "name": "Law of Heaven and Earth",
      "changes": {"siz": 15, "str": 4, "end": 2, "agi": -8},
      "origin": "Fatian Xiangdi, the cosmic body he takes against Erlang Shen and the Bull Demon King in Journey to the West (chapters 3, 6 and 61)",
      "continuity": "Journey to the West (16th-century novel the game continues)",
      "source": "https://journeytothewestresearch.com/tag/vishnu/"
    }
  ],
  "actionmovies:Godzilla": [
    {
      "name": "Thermonuclear Godzilla",
      "changes": {"acc": 3, "clu": 3, "spd": 2, "agi": -4, "str": 1},
      "origin": "Burning state in the Battle of Boston, Godzilla: King of the Monsters (2019)",
      "continuity": "Godzilla (2014 film)",
      "source": "https://wikizilla.org/wiki/Godzilla_(GVK)"
    },
    {
      "name": "Evolved Godzilla",
      "changes": {"spd": 8, "agi": 12, "ref": 6, "lep": 8, "str": 1},
      "origin": "Evolved in Tiamat's Arctic lair, Godzilla x Kong: The New Empire (2024)",
      "continuity": "Godzilla (2014 film)",
      "source": "https://wikizilla.org/wiki/Godzilla_(GVK)"
    }
  ],
  "theboys:Homelander": [
    {
      "name": "V-One Homelander",
      "changes": {"spd": 4, "str": 4, "end": 3, "acc": 5, "ref": 4, "clu": 4},
      "origin": "The Boys S5E6-8 (2026): Homelander takes the original V-One serum",
      "continuity": "The Boys and Gen V (Prime Video)",
      "source": "https://en.wikipedia.org/wiki/The_Boys_season_5"
    }
  ],
  "theboys:Billy Butcher": [
    {
      "name": "Temp V Butcher",
      "changes": {"spd": 12, "agi": 8, "str": 15, "end": 12, "lep": 14, "acc": 5},
      "origin": "The Boys season 3 (2022): Butcher takes V24, 24 hours of powers at a time",
      "continuity": "The Boys and Gen V (Prime Video)",
      "source": "https://the-boys.fandom.com/wiki/Billy_Butcher"
    },
    {
      "name": "Compound V Butcher",
      "changes": {"spd": 10, "agi": 7, "str": 15, "end": 14, "lep": 8, "tch": 3, "iq": 1},
      "origin": "The Boys S4E8 to S5 (2024-2026): permanent Compound V turns his tumor into tentacles",
      "continuity": "The Boys and Gen V (Prime Video)",
      "source": "https://www.looper.com/2143005/the-boys-season-5-how-powerful-billy-butcher"
    }
  ],
  "theboys:Hughie Campbell": [
    {
      "name": "Temp V Hughie",
      "changes": {"spd": 15, "agi": 12, "str": 15, "end": 12, "lep": 10, "clu": 3},
      "origin": "The Boys season 3 (2022): Hughie takes V24",
      "continuity": "The Boys and Gen V (Prime Video)",
      "source": "https://en.wikipedia.org/wiki/The_Boys_season_3"
    }
  ],
  "theboys:Kimiko": [
    {
      "name": "Irradiated Kimiko",
      "changes": {"str": 3, "lep": 3, "acc": 14, "end": 2, "clu": 5, "tch": 3},
      "origin": "The Boys S5E7-8 (2026): Kimiko undergoes Soldier Boy's uranium treatment",
      "continuity": "The Boys and Gen V (Prime Video)",
      "source": "https://nerdist.com/article/the-boys-plan-to-defeat-homelander-series-finale-chest-blast-radiation-kimiko/"
    }
  ],
  "theboys:Emma Meyer": [
    {
      "name": "Giant Emma",
      "changes": {"str": 15, "siz": 15, "end": 15, "spd": -6, "agi": -12, "lep": 8, "clu": 2, "tch": 3},
      "origin": "Gen V seasons 1-2 (2023-2025): Emma grows to the size of a two-story house",
      "continuity": "The Boys and Gen V (Prime Video)",
      "source": "https://the-boys.fandom.com/wiki/Emma_Meyer"
    }
  ],
  "toons:Ben Tennyson": [
    {
      "name": "Heatblast",
      "changes": {"acc": 10, "end": 4, "lep": 12, "siz": 4, "agi": 2, "spd": 2, "iq": -6, "tch": 2, "ldr": -4},
      "origin": "One of the first ten aliens in the Omnitrix, Ben 10 (2005)",
      "continuity": "Ben 10 (2005) and its sequels",
      "source": "https://ben10.fandom.com/wiki/Heatblast_(Classic)"
    },
    {
      "name": "Wildmutt",
      "changes": {"agi": 10, "spd": 4, "str": 4, "ref": 14, "lep": 8, "acc": -10, "iq": -15, "ldr": -15, "tch": -12, "end": 2},
      "origin": "One of the first ten aliens in the Omnitrix, Ben 10 (2005)",
      "continuity": "Ben 10 (2005) and its sequels",
      "source": "https://ben10.fandom.com/wiki/Wildmutt"
    },
    {
      "name": "Diamondhead",
      "changes": {"str": 12, "end": 15, "acc": 6, "siz": 6, "spd": -10, "agi": -8, "lep": -10, "ref": -2, "tch": 2},
      "origin": "One of the first ten aliens in the Omnitrix, Ben 10 (2005)",
      "continuity": "Ben 10 (2005) and its sequels",
      "source": "https://ben10.fandom.com/wiki/Diamondhead_(Classic)"
    },
    {
      "name": "XLR8",
      "changes": {"spd": 15, "agi": 14, "ref": 14, "str": -12, "end": -10, "lep": 4, "acc": -4, "iq": -2},
      "origin": "One of the first ten aliens in the Omnitrix, Ben 10 (2005)",
      "continuity": "Ben 10 (2005) and its sequels",
      "source": "https://ben10.fandom.com/wiki/XLR8_(Classic)"
    },
    {
      "name": "Grey Matter",
      "changes": {"iq": 15, "tch": 12, "siz": -15, "str": -15, "spd": -15, "end": -15, "lep": -12, "agi": 4, "acc": -4},
      "origin": "One of the first ten aliens in the Omnitrix, Ben 10 (2005)",
      "continuity": "Ben 10 (2005) and its sequels",
      "source": "https://ben10.fandom.com/wiki/Grey_Matter_(Classic)"
    },
    {
      "name": "Four Arms",
      "changes": {"str": 15, "siz": 15, "end": 13, "lep": 6, "spd": -12, "agi": -12, "acc": -6, "iq": -6},
      "origin": "One of the first ten aliens in the Omnitrix, Ben 10 (2005)",
      "continuity": "Ben 10 (2005) and its sequels",
      "source": "https://ben10.fandom.com/wiki/Four_Arms_(Classic)"
    },
    {
      "name": "Stinkfly",
      "changes": {"lep": 15, "agi": 8, "spd": 4, "acc": 6, "str": -6, "end": -8, "iq": -2, "tch": -4},
      "origin": "One of the first ten aliens in the Omnitrix, Ben 10 (2005)",
      "continuity": "Ben 10 (2005) and its sequels",
      "source": "https://ben10.fandom.com/wiki/Stinkfly_(Classic)"
    },
    {
      "name": "Ripjaws",
      "changes": {"str": 8, "end": 4, "siz": 10, "ref": 4, "spd": -6, "agi": -4, "lep": -8, "tch": -6, "iq": -6},
      "origin": "One of the first ten aliens in the Omnitrix, Ben 10 (2005)",
      "continuity": "Ben 10 (2005) and its sequels",
      "source": "https://ben10.fandom.com/wiki/Ripjaws_(Classic)"
    },
    {
      "name": "Upgrade",
      "changes": {"iq": 10, "tch": 15, "end": 8, "acc": 8, "str": 4, "siz": 6, "agi": 4, "spd": -6},
      "origin": "One of the first ten aliens in the Omnitrix, Ben 10 (2005)",
      "continuity": "Ben 10 (2005) and its sequels",
      "source": "https://ben10.fandom.com/wiki/Upgrade_(Classic)"
    },
    {
      "name": "Ghostfreak",
      "changes": {"lep": 15, "end": 8, "agi": 10, "ref": 6, "str": -8, "tch": 6, "clu": 2, "iq": 4, "ldr": -8, "siz": 2},
      "origin": "One of the first ten aliens in the Omnitrix, Ben 10 (2005)",
      "continuity": "Ben 10 (2005) and its sequels",
      "source": "https://ben10.fandom.com/wiki/Ghostfreak"
    },
    {
      "name": "Alien X",
      "changes": {"spd": 15, "agi": 10, "str": 15, "siz": 15, "lep": 15, "end": 15, "tch": 15, "acc": 15, "iq": 15, "ref": -15, "clu": -15, "ldr": -4},
      "origin": "The Celestialsapien, first used in \"X = Ben + 2\", Ben 10: Alien Force (2008)",
      "continuity": "Ben 10 (2005) and its sequels",
      "source": "https://ben10.fandom.com/wiki/Alien_X_(Classic)"
    }
  ],
  "toons:Timmy Turner": [
    {
      "name": "Cleft the Boy Chin Wonder",
      "changes": {"spd": 8, "agi": 12, "str": 14, "lep": 14, "end": 12, "tch": 14, "acc": 15, "ref": 8, "clu": 2, "ldr": -4},
      "origin": "The Crimson Chin's sidekick, The Fairly OddParents (2001)",
      "continuity": "The Fairly OddParents (2001)",
      "source": "https://jimmyneutron.fandom.com/wiki/Cleft_the_Boy_Chin_Wonder"
    }
  ],
  "toons:Barnacle Boy": [
    {
      "name": "Barnacle Man",
      "changes": {"spd": 2, "str": 6, "end": 4, "acc": 6, "iq": 3, "clu": 12, "ldr": 14},
      "origin": "SpongeBob SquarePants, \"Mermaid Man and Barnacle Boy V\" (2002)",
      "continuity": "SpongeBob SquarePants (1999)",
      "source": "https://spongebob.fandom.com/wiki/EVIL"
    }
  ],
  "mcu:Aldrich Killian": [
    {
      "name": "Extremis Killian",
      "changes": {"spd": 14, "agi": 15, "str": 15, "siz": 1, "lep": 14, "end": 15, "tch": -5, "acc": 8, "ref": 15, "clu": 8, "ldr": 1},
      "origin": "Iron Man 3 (2013), the fight on the Norco",
      "continuity": "Iron Man 3 (2013)",
      "source": "https://marvelcinematicuniverse.fandom.com/wiki/Aldrich_Killian"
    }
  ]
};
  for (const [key, forms] of Object.entries(root.DA_RANGERS?.forms || {})) DATA[key] = forms;
  root.DA_CAMPAIGN_VARIANT_EXPANSION = Object.freeze(Object.fromEntries(Object.entries(DATA).map(([id,forms])=>[id,Object.freeze(forms.map(f=>Object.freeze(f)))])));
  if(typeof module!=='undefined'&&module.exports) module.exports=root.DA_CAMPAIGN_VARIANT_EXPANSION;
})(typeof window!=='undefined'?window:globalThis);
