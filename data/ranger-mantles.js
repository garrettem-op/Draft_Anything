/* US television identities. Attribute adjustments are gameplay estimates. */
(function(root){
  const bases = {
  "Red Ranger": {
    "wearer": "Jason Lee Scott",
    "signature": {
      "name": "Power Sword",
      "kind": "lift"
    },
    "attributes": [
      82,
      88,
      87,
      62,
      85,
      87,
      86,
      84,
      90,
      81,
      90,
      94
    ],
    "eligibility": {
      "women": false,
      "kids": true,
      "red": true,
      "mortal": false,
      "flight": false,
      "magic": false,
      "psychic": false,
      "aquatic": false,
      "fire": false,
      "ice": false,
      "electric": false,
      "tech": true,
      "stealth": false,
      "teleport": true,
      "healing": false,
      "giants": false
    },
    "source": "https://rangercentral.com/database/1993_mightymorphin/rg-jason.php"
  },
  "Blue Ranger": {
    "wearer": "Billy Cranston",
    "signature": {
      "name": "Power Lance",
      "kind": "lift"
    },
    "attributes": [
      78,
      83,
      78,
      61,
      81,
      83,
      92,
      86,
      84,
      97,
      81,
      77
    ],
    "eligibility": {
      "women": false,
      "kids": true,
      "red": false,
      "mortal": false,
      "flight": false,
      "magic": false,
      "psychic": false,
      "aquatic": false,
      "fire": false,
      "ice": false,
      "electric": false,
      "tech": true,
      "stealth": false,
      "teleport": true,
      "healing": false,
      "giants": false
    },
    "source": "https://rangercentral.com/database/1993_mightymorphin/rg-billy.php"
  },
  "Black Ranger": {
    "wearer": "Zack Taylor",
    "signature": {
      "name": "Power Axe",
      "kind": "lift"
    },
    "attributes": [
      85,
      94,
      85,
      62,
      90,
      84,
      89,
      80,
      89,
      75,
      87,
      81
    ],
    "eligibility": {
      "women": false,
      "kids": true,
      "red": false,
      "mortal": false,
      "flight": false,
      "magic": false,
      "psychic": false,
      "aquatic": false,
      "fire": false,
      "ice": false,
      "electric": false,
      "tech": true,
      "stealth": false,
      "teleport": true,
      "healing": false,
      "giants": false
    },
    "source": "https://rangercentral.com/database/1993_mightymorphin/rg-zack.php"
  },
  "Yellow Ranger": {
    "wearer": "Trini Kwan",
    "signature": {
      "name": "Power Daggers",
      "kind": "lift"
    },
    "attributes": [
      85,
      93,
      80,
      59,
      88,
      84,
      92,
      86,
      92,
      85,
      86,
      79
    ],
    "eligibility": {
      "women": true,
      "kids": true,
      "red": false,
      "mortal": false,
      "flight": false,
      "magic": false,
      "psychic": false,
      "aquatic": false,
      "fire": false,
      "ice": false,
      "electric": false,
      "tech": true,
      "stealth": false,
      "teleport": true,
      "healing": false,
      "giants": false
    },
    "source": "https://rangercentral.com/database/1993_mightymorphin/rg-trini.php"
  },
  "Pink Ranger": {
    "wearer": "Kimberly Hart",
    "signature": {
      "name": "Power Bow",
      "kind": "lift"
    },
    "attributes": [
      85,
      95,
      76,
      58,
      94,
      82,
      90,
      95,
      89,
      80,
      88,
      80
    ],
    "eligibility": {
      "women": true,
      "kids": true,
      "red": false,
      "mortal": false,
      "flight": false,
      "magic": false,
      "psychic": false,
      "aquatic": false,
      "fire": false,
      "ice": false,
      "electric": false,
      "tech": true,
      "stealth": false,
      "teleport": true,
      "healing": false,
      "giants": false
    },
    "source": "https://rangercentral.com/database/1993_mightymorphin/rg-kim.php"
  },
  "White Ranger": {
    "wearer": "Tommy Oliver",
    "signature": {
      "name": "Saba",
      "kind": "lift"
    },
    "attributes": [
      87,
      93,
      90,
      66,
      91,
      90,
      93,
      88,
      94,
      83,
      93,
      93
    ],
    "eligibility": {
      "women": false,
      "kids": true,
      "red": false,
      "mortal": false,
      "flight": false,
      "magic": false,
      "psychic": false,
      "aquatic": false,
      "fire": false,
      "ice": false,
      "electric": false,
      "tech": true,
      "stealth": false,
      "teleport": true,
      "healing": false,
      "giants": false
    },
    "source": "https://rangercentral.com/database/1993_mightymorphin/rg-tommy2.php"
  }
};
  const forms = {
  "rangers:Red Ranger": [
    {
      "name": "Rocky DeSantos · Mighty Morphin · Red Power Ranger",
      "wearer": "Rocky DeSantos",
      "origin": "Power Rangers Mighty Morphin",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1993_mightymorphin/rg-rocky.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Power Sword",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Rocky DeSantos · Mighty Morphin · Red Ninja Ranger",
      "wearer": "Rocky DeSantos",
      "origin": "Power Rangers Mighty Morphin",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1993_mightymorphin/rg-rocky.php",
      "changes": {
        "agi": 6,
        "spd": 3
      },
      "ability": {
        "move": "Ninja Ranger technique",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 3,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": true,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Aurico · Alien Rangers · Red Aquitar Ranger",
      "wearer": "Aurico",
      "origin": "Power Rangers Alien Rangers",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1996_alienrangers/rg-aurico.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Sword",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": true,
        "aquatic": true,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Tommy Oliver · Zeo · Zeo Ranger V - Red",
      "wearer": "Tommy Oliver",
      "origin": "Power Rangers Zeo",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1996_zeo/rg-tommy.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Sword",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Theodore J. Jarvis Johnson · Turbo · Red Turbo Ranger",
      "wearer": "Theodore J. Jarvis Johnson",
      "origin": "Power Rangers Turbo",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1997_turbo/rg-tj.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Lightning Sword",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Tommy Oliver · Turbo · Red Turbo Ranger",
      "wearer": "Tommy Oliver",
      "origin": "Power Rangers Turbo",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1997_turbo/rg-tommy.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Lightning Sword",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Andros · In Space · Red Space Ranger",
      "wearer": "Andros",
      "origin": "Power Rangers In Space",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1998_inspace/rg-andros.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Spiral Saber",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": true,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Leo Corbett · Lost Galaxy · Red Galaxy Ranger",
      "wearer": "Leo Corbett",
      "origin": "Power Rangers Lost Galaxy",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1999_lostgalaxy/rg-leo.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Transdagger",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": true,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Carter Grayson · Lightspeed Rescue · Red Lightspeed Rescue Ranger",
      "wearer": "Carter Grayson",
      "origin": "Power Rangers Lightspeed Rescue",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2000_lightspeedrescue/rg-carter.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Rescue Drill",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Cole Evans · Wild Force · Red Lion Wild Force Ranger",
      "wearer": "Cole Evans",
      "origin": "Power Rangers Wild Force",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2002_wildforce/rg-cole.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Red Lion Fang",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Shane Clarke · Ninja Storm · Red Wind Ranger",
      "wearer": "Shane Clarke",
      "origin": "Power Rangers Ninja Storm",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2003_ninjastorm/rg-shane.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Hawk Blaster",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": true,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Conner McKnight · Dino Thunder · Red Dino Ranger",
      "wearer": "Conner McKnight",
      "origin": "Power Rangers Dino Thunder",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2004_dinothunder/rg-conner.php",
      "changes": {
        "spd": 8
      },
      "ability": {
        "move": "Dino Gem acceleration",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Jack Landors · S.P.D. · Red S.P.D. Ranger",
      "wearer": "Jack Landors",
      "origin": "Power Rangers S.P.D.",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2005_spd/rg-jack.php",
      "changes": {
        "agi": 7
      },
      "ability": {
        "move": "Phasing",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": true,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Nick Russell (Bowen) · Mystic Force · Red Mystic Ranger",
      "wearer": "Nick Russell (Bowen)",
      "origin": "Power Rangers Mystic Force",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2006_mysticforce/rg-nick.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Magi Staff - Sword Mode",
        "domains": [
          "magic"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": true,
        "magic": true,
        "fire": true,
        "flight": true,
        "psychic": false,
        "aquatic": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": true,
        "giants": true
      }
    },
    {
      "name": "Nick Russell (Bowen) · Mystic Force · Red Mystic Legend Warrior",
      "wearer": "Nick Russell (Bowen)",
      "origin": "Power Rangers Mystic Force",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2006_mysticforce/rg-nick.php",
      "changes": {
        "tch": 4,
        "end": 6
      },
      "ability": {
        "move": "Mystic Lion Staff",
        "domains": [
          "magic",
          "elemental"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 3,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": true,
        "magic": true,
        "fire": true,
        "flight": true,
        "psychic": false,
        "aquatic": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": true,
        "giants": false
      }
    },
    {
      "name": "Nick Russell (Bowen) · Mystic Force · Red Dragon Fire Ranger",
      "wearer": "Nick Russell (Bowen)",
      "origin": "Power Rangers Mystic Force",
      "continuity": "US live-action television",
      "source": "https://www.youtube.com/watch?v=xa2rmGOvN6A",
      "changes": {
        "agi": 6,
        "end": 9,
        "acc": 5
      },
      "ability": {
        "move": "Fire Heart aerial assault",
        "domains": [
          "magic",
          "elemental"
        ],
        "guards": [
          "melee"
        ],
        "weakTo": [],
        "tier": 4,
        "kind": "lift",
        "limit": "Requires union with Fire Heart. Dragon-scale protection and flight belong to this Battlizer."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": true,
        "magic": true,
        "fire": true,
        "flight": true,
        "psychic": false,
        "aquatic": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": true,
        "giants": false
      },
      "gearSource": "https://ranger-retrocenter.com/seasons/14-power-rangers-mystic-force/prmf-arsenal/red-dragon-fire-ranger/"
    },
    {
      "name": "Casey Rhodes · Jungle Fury · Red Tiger Ranger",
      "wearer": "Casey Rhodes",
      "origin": "Power Rangers Jungle Fury",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2008_junglefury/rg-casey.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Jungle Chucks",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": true,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Casey Rhodes · Jungle Fury · Jungle Master Red Ranger",
      "wearer": "Casey Rhodes",
      "origin": "Power Rangers Jungle Fury",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2008_junglefury/rg-casey.php",
      "changes": {
        "tch": 4,
        "end": 6
      },
      "ability": {
        "move": "Jungle Chucks",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 3,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Scott Truman · RPM · Ranger Red",
      "wearer": "Scott Truman",
      "origin": "Power Rangers RPM",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2009_rpm/rg-scott.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Nitro Blaster",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Jayden Shiba · Samurai · Red Samurai Ranger",
      "wearer": "Jayden Shiba",
      "origin": "Power Rangers Samurai",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2011_samurai/rg-jayden.php",
      "changes": {
        "str": 4
      },
      "ability": {
        "move": "Fire Smasher",
        "domains": [
          "elemental"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": false,
        "fire": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Lauren Shiba · Samurai · Red Samurai Ranger",
      "wearer": "Lauren Shiba",
      "origin": "Power Rangers Samurai",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2011_samurai/rg-lauren.php",
      "changes": {
        "ldr": 6
      },
      "ability": {
        "move": "Fire Symbol Power",
        "domains": [
          "elemental"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": true,
        "mortal": false,
        "kids": false,
        "fire": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Troy Burrows · Megaforce · Megaforce Red Ranger",
      "wearer": "Troy Burrows",
      "origin": "Power Rangers Megaforce",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2013_megaforce/rg-troy.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Dragon Sword",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": true,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Troy Burrows · Super Megaforce · Super Megaforce Red Ranger",
      "wearer": "Troy Burrows",
      "origin": "Power Rangers Super Megaforce",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2014_supermegaforce/rg-troy.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Super Mega Blaster",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Tyler Navarro · Dino Charge · Dino Charge Red Ranger",
      "wearer": "Tyler Navarro",
      "origin": "Power Rangers Dino Charge",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2015_dinocharge/rg-tyler.php",
      "changes": {
        "str": 4
      },
      "ability": {
        "move": "T-Rex Smasher",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Brody Romero · Ninja Steel · Red Ninja Steel Ranger",
      "wearer": "Brody Romero",
      "origin": "Power Rangers Ninja Steel",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2017_ninjasteel/rg-brody.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Ninja Star Blade",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": true,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Zayto · Dino Fury · Dino Fury Red Ranger",
      "wearer": "Zayto",
      "origin": "Power Rangers Dino Fury",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2021_dinofury/rg-zayto.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Chromafury Saber",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": true,
        "aquatic": false,
        "fire": true,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Amelia Jones · Cosmic Fury · Cosmic Fury Red Ranger",
      "wearer": "Amelia Jones",
      "origin": "Power Rangers Cosmic Fury",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2023_cosmicfury/rg-amelia.php",
      "changes": {
        "str": 4
      },
      "ability": {
        "move": "Ankylo Hammer",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": true,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Wes Collins · Time Force · Red Ranger",
      "wearer": "Wes Collins",
      "origin": "Power Rangers Time Force",
      "continuity": "US live-action television",
      "source": "https://comicvine.gamespot.com/power-rangers/4060-46181/",
      "changes": {
        "tch": 6
      },
      "ability": {
        "move": "Chrono Sabers",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": true,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false,
        "kids": false
      }
    },
    {
      "name": "Eric Myers · Quantum Ranger · Red Ranger",
      "wearer": "Eric Myers",
      "origin": "Power Rangers Quantum Ranger",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2001_timeforce/rg-eric.php",
      "changes": {
        "acc": 7
      },
      "ability": {
        "move": "Quantum Defender",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false,
        "kids": false
      }
    },
    {
      "name": "Devon Daniels · Beast Morphers · Red Ranger",
      "wearer": "Devon Daniels",
      "origin": "Power Rangers Beast Morphers",
      "continuity": "US live-action television",
      "source": "https://morphinlegacy.com/legacy-database/the-seasons/the-hasbro-era-2/beast-morphers/the-rangers/",
      "changes": {
        "spd": 10
      },
      "ability": {
        "move": "Cheetah speed",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false,
        "kids": true
      }
    },
    {
      "name": "Andros · In Space Battlizer · Red Ranger",
      "wearer": "Andros",
      "origin": "Power Rangers In Space Battlizer",
      "continuity": "US live-action television",
      "source": "https://www.youtube.com/watch?v=KlXiXX9Vk1w",
      "changes": {
        "str": 10
      },
      "ability": {
        "move": "Battlizer strike",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 3,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "flight": true,
        "magic": false,
        "psychic": true,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false,
        "kids": false
      }
    },
    {
      "name": "Charlie · S.P.D. A-Squad · Red Ranger",
      "wearer": "Charlie",
      "origin": "Power Rangers S.P.D. A-Squad",
      "continuity": "US live-action television",
      "source": "https://morphinlegacy.com/legacy-database/the-seasons/the-disney-era/xiii-s-p-d/xiii-villains/charlie-red-a-squad-ranger/",
      "changes": {
        "acc": 5
      },
      "ability": {
        "move": "SPD Enforcer",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords excluded."
      },
      "eligibility": {
        "women": true,
        "red": true,
        "mortal": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false,
        "kids": false
      }
    },
    {
      "name": "Hunter Bradley · Ninja Storm Crimson · Red Ranger",
      "wearer": "Hunter Bradley",
      "origin": "Power Rangers Ninja Storm Crimson",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2003_ninjastorm/rg-hunter.php",
      "changes": {
        "acc": 6
      },
      "ability": {
        "move": "Crimson Blaster",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": true,
        "teleport": false,
        "healing": false,
        "giants": false,
        "kids": false
      }
    },
    {
      "name": "Mack Hartford · Operation Overdrive · Red Ranger",
      "wearer": "Mack Hartford",
      "origin": "Power Rangers Operation Overdrive",
      "continuity": "US live-action television",
      "source": "https://morphinlegacy.com/legacy-database/the-seasons/the-disney-era/xv-operation-overdrive/xv-rangers/mackenzie-mack-hartford-red-overdrive-ranger/",
      "changes": {
        "str": 7
      },
      "ability": {
        "move": "Drive Lance",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false,
        "kids": false
      }
    },
    {
      "name": "Sky Tate · S.P.D. Red · Red Ranger",
      "wearer": "Sky Tate",
      "origin": "Power Rangers S.P.D. Red",
      "continuity": "US live-action television",
      "source": "https://morphinlegacy.com/legacy-database/the-seasons/the-disney-era/xiii-s-p-d/xiii-rangers/bridge-carson-green-spd-ranger/",
      "changes": {
        "end": 8
      },
      "ability": {
        "move": "Force field",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords excluded."
      },
      "eligibility": {
        "women": false,
        "red": true,
        "mortal": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": true,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false,
        "kids": false
      }
    }
  ],
  "rangers:Blue Ranger": [
    {
      "name": "Billy Cranston · Mighty Morphin · Blue Ninja Ranger",
      "wearer": "Billy Cranston",
      "origin": "Power Rangers Mighty Morphin",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1993_mightymorphin/rg-billy.php",
      "changes": {
        "agi": 6,
        "spd": 3
      },
      "ability": {
        "move": "Ninja Ranger technique",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 3,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": true,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Cestro · Alien Rangers · Blue Aquitar Ranger",
      "wearer": "Cestro",
      "origin": "Power Rangers Alien Rangers",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1996_alienrangers/rg-cestro.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Sword",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": true,
        "aquatic": true,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Rocky DeSantos · Zeo · Zeo Ranger III - Blue",
      "wearer": "Rocky DeSantos",
      "origin": "Power Rangers Zeo",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1996_zeo/rg-rocky.php",
      "changes": {
        "str": 4
      },
      "ability": {
        "move": "Axes",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Justin Stewart · Turbo · Blue Turbo Ranger",
      "wearer": "Justin Stewart",
      "origin": "Power Rangers Turbo",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1997_turbo/rg-justin.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Hand Blasters",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Theodore J. Jarvis Johnson · In Space · Blue Space Ranger",
      "wearer": "Theodore J. Jarvis Johnson",
      "origin": "Power Rangers In Space",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1998_inspace/rg-tj.php",
      "changes": {
        "str": 4
      },
      "ability": {
        "move": "Astro Axe",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Kai Chen · Lost Galaxy · Blue Galaxy Ranger",
      "wearer": "Kai Chen",
      "origin": "Power Rangers Lost Galaxy",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1999_lostgalaxy/rg-kai.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Transdagger",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": true,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Chad Lee · Lightspeed Rescue · Blue Lightspeed Rescue Ranger",
      "wearer": "Chad Lee",
      "origin": "Power Rangers Lightspeed Rescue",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2000_lightspeedrescue/rg-chad.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Rescue Laser",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": true,
        "fire": false,
        "ice": true,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Lucas Kendall · Time Force · Blue Time Force Ranger",
      "wearer": "Lucas Kendall",
      "origin": "Power Rangers Time Force",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2001_timeforce/rg-lucas.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "V2",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Max Cooper · Wild Force · Blue Shark Wild Force Ranger",
      "wearer": "Max Cooper",
      "origin": "Power Rangers Wild Force",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2002_wildforce/rg-max.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Blue Shark Fighting Fins",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Tori Hanson · Ninja Storm · Blue Wind Ranger",
      "wearer": "Tori Hanson",
      "origin": "Power Rangers Ninja Storm",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2003_ninjastorm/rg-tori.php",
      "changes": {
        "tch": 5
      },
      "ability": {
        "move": "Water manipulation",
        "domains": [
          "elemental"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "aquatic": true,
        "flight": true,
        "magic": false,
        "psychic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": true,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Ethan James · Dino Thunder · Blue Dino Ranger",
      "wearer": "Ethan James",
      "origin": "Power Rangers Dino Thunder",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2004_dinothunder/rg-ethan.php",
      "changes": {
        "end": 8
      },
      "ability": {
        "move": "Dino Gem armor",
        "domains": [
          "melee"
        ],
        "guards": [
          "melee"
        ],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Schuyler \"Sky\" Tate · S.P.D. · Blue S.P.D. Ranger",
      "wearer": "Schuyler \"Sky\" Tate",
      "origin": "Power Rangers S.P.D.",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2005_spd/rg-sky.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Deltamax Striker",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Madison Rocca · Mystic Force · Blue Mystic Ranger",
      "wearer": "Madison Rocca",
      "origin": "Power Rangers Mystic Force",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2006_mysticforce/rg-madison.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Magi Staff - Wand Mode",
        "domains": [
          "magic"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "magic": true,
        "flight": true,
        "psychic": false,
        "aquatic": true,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": true
      }
    },
    {
      "name": "Madison Rocca · Mystic Force · Blue Mystic Legend Warrior",
      "wearer": "Madison Rocca",
      "origin": "Power Rangers Mystic Force",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2006_mysticforce/rg-madison.php",
      "changes": {
        "tch": 4,
        "end": 6
      },
      "ability": {
        "move": "Magi Staff - Wand Mode",
        "domains": [
          "magic"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 3,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "magic": true,
        "flight": true,
        "psychic": false,
        "aquatic": true,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Dax Lo · Operation Overdrive · Blue Overdrive Ranger",
      "wearer": "Dax Lo",
      "origin": "Power Rangers Operation Overdrive",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2007_operationoverdrive/rg-dax.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Drive Vortex",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Theo Martin · Jungle Fury · Blue Jaguar Ranger",
      "wearer": "Theo Martin",
      "origin": "Power Rangers Jungle Fury",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2008_junglefury/rg-theo.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Jungle Tonfa",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": true,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Theo Martin · Jungle Fury · Jungle Master Blue Ranger",
      "wearer": "Theo Martin",
      "origin": "Power Rangers Jungle Fury",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2008_junglefury/rg-theo.php",
      "changes": {
        "tch": 4,
        "end": 6
      },
      "ability": {
        "move": "Jungle Tonfa",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 3,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Flynn McAllistar · RPM · Ranger Blue",
      "wearer": "Flynn McAllistar",
      "origin": "Power Rangers RPM",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2009_rpm/rg-flynn.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Nitro Blaster",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Kevin · Samurai · Blue Samurai Ranger",
      "wearer": "Kevin",
      "origin": "Power Rangers Samurai",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2011_samurai/rg-kevin.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Hydro Bow",
        "domains": [
          "elemental"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": true,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": true,
        "giants": false
      }
    },
    {
      "name": "Noah Carver · Megaforce · Megaforce Blue Ranger",
      "wearer": "Noah Carver",
      "origin": "Power Rangers Megaforce",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2013_megaforce/rg-noah.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Shark Bowgun",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": true,
        "fire": false,
        "ice": true,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Noah Carver · Super Megaforce · Super Megaforce Blue Ranger",
      "wearer": "Noah Carver",
      "origin": "Power Rangers Super Megaforce",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2014_supermegaforce/rg-noah.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Super Mega Blaster",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Koda · Dino Charge · Dino Charge Blue Ranger",
      "wearer": "Koda",
      "origin": "Power Rangers Dino Charge",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2015_dinocharge/rg-koda.php",
      "changes": {
        "end": 4
      },
      "ability": {
        "move": "Stego Shield",
        "domains": [
          "melee"
        ],
        "guards": [
          "melee"
        ],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Preston Tien · Ninja Steel · Blue Ninja Steel Ranger",
      "wearer": "Preston Tien",
      "origin": "Power Rangers Ninja Steel",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2017_ninjasteel/rg-preston.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Ninja Star Blade",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "magic": true,
        "flight": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Ravi Shaw · Beast Morphers · Blue Beast Morpher Ranger",
      "wearer": "Ravi Shaw",
      "origin": "Power Rangers Beast Morphers",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2019_beastmorphers/rg-ravi.php",
      "changes": {
        "str": 7
      },
      "ability": {
        "move": "Gorilla strength",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Ollie Akana · Dino Fury · Dino Fury Blue Ranger",
      "wearer": "Ollie Akana",
      "origin": "Power Rangers Dino Fury",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2021_dinofury/rg-ollie.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Chromafury Saber",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Ollie Akana · Cosmic Fury · Cosmic Fury Blue Ranger",
      "wearer": "Ollie Akana",
      "origin": "Power Rangers Cosmic Fury",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2023_cosmicfury/rg-ollie.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Tricera Blaster (Formerly: Dark Chromafury Saber)",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Blake Bradley · Ninja Storm Navy · Blue Ranger",
      "wearer": "Blake Bradley",
      "origin": "Power Rangers Ninja Storm Navy",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2003_ninjastorm/rg-blake.php",
      "changes": {
        "tch": 6
      },
      "ability": {
        "move": "Navy Antler",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": true,
        "tech": true,
        "stealth": true,
        "teleport": false,
        "healing": false,
        "giants": false,
        "kids": false
      }
    },
    {
      "name": "Bridge Carson · S.P.D. Blue · Blue Ranger",
      "wearer": "Bridge Carson",
      "origin": "Power Rangers S.P.D. Blue",
      "continuity": "US live-action television",
      "source": "https://morphinlegacy.com/legacy-database/the-seasons/the-disney-era/xiii-s-p-d/xiii-rangers/bridge-carson-green-spd-ranger/",
      "changes": {
        "iq": 5
      },
      "ability": {
        "move": "Aura reading",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "flight": false,
        "magic": false,
        "psychic": true,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false,
        "kids": false
      }
    }
  ],
  "rangers:Black Ranger": [
    {
      "name": "Adam Park · Mighty Morphin · Black Power Ranger",
      "wearer": "Adam Park",
      "origin": "Power Rangers Mighty Morphin",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1993_mightymorphin/rg-adam.php",
      "changes": {
        "str": 4
      },
      "ability": {
        "move": "Power Axe",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Adam Park · Mighty Morphin · Black Ninja Ranger",
      "wearer": "Adam Park",
      "origin": "Power Rangers Mighty Morphin",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1993_mightymorphin/rg-adam.php",
      "changes": {
        "agi": 6,
        "spd": 3
      },
      "ability": {
        "move": "Ninja Ranger technique",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 3,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": true,
        "teleport": true,
        "healing": false,
        "giants": true
      }
    },
    {
      "name": "Corcus · Alien Rangers · Black Aquitar Ranger",
      "wearer": "Corcus",
      "origin": "Power Rangers Alien Rangers",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1996_alienrangers/rg-corcus.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Sword",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": true,
        "aquatic": true,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Carlos Vallerte · In Space · Black Space Ranger",
      "wearer": "Carlos Vallerte",
      "origin": "Power Rangers In Space",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1998_inspace/rg-carlos.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Lunar Lance",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Danny Delgado · Wild Force · Black Bison Wild Force Ranger",
      "wearer": "Danny Delgado",
      "origin": "Power Rangers Wild Force",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2002_wildforce/rg-danny.php",
      "changes": {
        "str": 4
      },
      "ability": {
        "move": "Black Bison Axe",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Tommy Oliver · Dino Thunder · Black Dino Ranger",
      "wearer": "Tommy Oliver",
      "origin": "Power Rangers Dino Thunder",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2004_dinothunder/rg-tommy.php",
      "changes": {
        "agi": 5,
        "iq": 3
      },
      "ability": {
        "move": "Dino Gem invisibility",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 3,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "stealth": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": true,
        "fire": true,
        "ice": false,
        "electric": false,
        "tech": true,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Will Aton · Operation Overdrive · Black Overdrive Ranger",
      "wearer": "Will Aton",
      "origin": "Power Rangers Operation Overdrive",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2007_operationoverdrive/rg-will.php",
      "changes": {
        "str": 4
      },
      "ability": {
        "move": "Drive Slammer",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": true,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Dillon · RPM · Ranger Black",
      "wearer": "Dillon",
      "origin": "Power Rangers RPM",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2009_rpm/rg-dillon.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Nitro Blaster",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Jake Holling · Megaforce · Megaforce Black Ranger",
      "wearer": "Jake Holling",
      "origin": "Power Rangers Megaforce",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2013_megaforce/rg-jake.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Snake Ax",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": true,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Chase Randall · Dino Charge · Dino Charge Black Ranger",
      "wearer": "Chase Randall",
      "origin": "Power Rangers Dino Charge",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2015_dinocharge/rg-chase.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Para Chopper",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Javi Garcia · Dino Fury · Dino Fury Black Ranger",
      "wearer": "Javi Garcia",
      "origin": "Power Rangers Dino Fury",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2021_dinofury/rg-javi.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Chromafury Saber",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": true,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Javi Garcia · Cosmic Fury · Cosmic Fury Black Ranger",
      "wearer": "Javi Garcia",
      "origin": "Power Rangers Cosmic Fury",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2023_cosmicfury/rg-javi.php",
      "changes": {
        "str": 4
      },
      "ability": {
        "move": "Stego Spike Axe",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    }
  ],
  "rangers:Yellow Ranger": [
    {
      "name": "Aisha Campbell · Mighty Morphin · Yellow Power Ranger",
      "wearer": "Aisha Campbell",
      "origin": "Power Rangers Mighty Morphin",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1993_mightymorphin/rg-aisha.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Power Daggers",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Aisha Campbell · Mighty Morphin · Yellow Ninja Ranger",
      "wearer": "Aisha Campbell",
      "origin": "Power Rangers Mighty Morphin",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1993_mightymorphin/rg-aisha.php",
      "changes": {
        "agi": 6,
        "spd": 3
      },
      "ability": {
        "move": "Ninja Ranger technique",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 3,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": true,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Tideus · Alien Rangers · Yellow Aquitar Ranger",
      "wearer": "Tideus",
      "origin": "Power Rangers Alien Rangers",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1996_alienrangers/rg-tideus.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Sword",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": true,
        "aquatic": true,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Tanya Sloan · Zeo · Zeo Ranger II - Yellow",
      "wearer": "Tanya Sloan",
      "origin": "Power Rangers Zeo",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1996_zeo/rg-tanya.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Double-Clubs",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Ashley Hammond · Turbo · Yellow Turbo Ranger",
      "wearer": "Ashley Hammond",
      "origin": "Power Rangers Turbo",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1997_turbo/rg-ashley.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Star Charges",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": true,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Tanya Sloan · Turbo · Yellow Turbo Ranger",
      "wearer": "Tanya Sloan",
      "origin": "Power Rangers Turbo",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1997_turbo/rg-tanya.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Star Charges",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": true,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Ashley Hammond · In Space · Yellow Space Ranger",
      "wearer": "Ashley Hammond",
      "origin": "Power Rangers In Space",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1998_inspace/rg-ashley.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Star Slinger",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Maya · Lost Galaxy · Yellow Galaxy Ranger",
      "wearer": "Maya",
      "origin": "Power Rangers Lost Galaxy",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1999_lostgalaxy/rg-maya.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Transdagger",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": true,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Kelsey Winslow · Lightspeed Rescue · Yellow Lightspeed Rescue Ranger",
      "wearer": "Kelsey Winslow",
      "origin": "Power Rangers Lightspeed Rescue",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2000_lightspeedrescue/rg-kelsey.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Rescue Claw",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Katie Walker · Time Force · Yellow Time Force Ranger",
      "wearer": "Katie Walker",
      "origin": "Power Rangers Time Force",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2001_timeforce/rg-katie.php",
      "changes": {
        "str": 9
      },
      "ability": {
        "move": "Enhanced strength",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Taylor Earheart · Wild Force · Yellow Eagle Wild Force Ranger",
      "wearer": "Taylor Earheart",
      "origin": "Power Rangers Wild Force",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2002_wildforce/rg-taylor.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Golden Eagle Sword",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Waldo \"Dustin\" Brooks · Ninja Storm · Yellow Power Ranger",
      "wearer": "Waldo \"Dustin\" Brooks",
      "origin": "Power Rangers Ninja Storm",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2003_ninjastorm/rg-dustin.php",
      "changes": {
        "str": 4
      },
      "ability": {
        "move": "Lion Hammer",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": true,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Kira Ford · Dino Thunder · Yellow Dino Ranger",
      "wearer": "Kira Ford",
      "origin": "Power Rangers Dino Thunder",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2004_dinothunder/rg-kira.php",
      "changes": {
        "end": 4
      },
      "ability": {
        "move": "Ptera scream",
        "domains": [
          "sonic"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Elizabeth \"Z\" Delgado · S.P.D. · Yellow S.P.D. Ranger",
      "wearer": "Elizabeth \"Z\" Delgado",
      "origin": "Power Rangers S.P.D.",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2005_spd/rg-z.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Deltamax Striker",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Lily Chilman · Jungle Fury · Yellow Cheetah Ranger",
      "wearer": "Lily Chilman",
      "origin": "Power Rangers Jungle Fury",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2008_junglefury/rg-lily.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Jungle Bo",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": true,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Lily Chilman · Jungle Fury · Jungle Master Yellow Ranger",
      "wearer": "Lily Chilman",
      "origin": "Power Rangers Jungle Fury",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2008_junglefury/rg-lily.php",
      "changes": {
        "tch": 4,
        "end": 6
      },
      "ability": {
        "move": "Jungle Bo",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 3,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Summer Landsdown · RPM · Ranger Yellow",
      "wearer": "Summer Landsdown",
      "origin": "Power Rangers RPM",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2009_rpm/rg-summer.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Nitro Blaster",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Emily · Samurai · Yellow Samurai Ranger",
      "wearer": "Emily",
      "origin": "Power Rangers Samurai",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2011_samurai/rg-emily.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Earth Slicer",
        "domains": [
          "elemental"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Gia Moran · Megaforce · Megaforce Yellow Ranger",
      "wearer": "Gia Moran",
      "origin": "Power Rangers Megaforce",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2013_megaforce/rg-gia.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Tiger Claw",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": true,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Gia Moran · Super Megaforce · Super Megaforce Yellow Ranger",
      "wearer": "Gia Moran",
      "origin": "Power Rangers Super Megaforce",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2014_supermegaforce/rg-gia.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Super Mega Blaster",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Calvin Maxwell · Ninja Steel · Yellow Ninja Steel Ranger",
      "wearer": "Calvin Maxwell",
      "origin": "Power Rangers Ninja Steel",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2017_ninjasteel/rg-calvin.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Ninja Star Blade",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Zoey Reeves · Beast Morphers · Yellow Beast Morpher Ranger",
      "wearer": "Zoey Reeves",
      "origin": "Power Rangers Beast Morphers",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2019_beastmorphers/rg-zoey.php",
      "changes": {
        "lep": 8
      },
      "ability": {
        "move": "Jackrabbit leap",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Ronny Robinson · Operation Overdrive · Yellow Ranger",
      "wearer": "Ronny Robinson",
      "origin": "Power Rangers Operation Overdrive",
      "continuity": "US live-action television",
      "source": "https://morphinlegacy.com/legacy-database/the-seasons/the-disney-era/xv-operation-overdrive/xv-rangers/veronica-ronny-robinson-yellow-overdrive-ranger/",
      "changes": {
        "spd": 7
      },
      "ability": {
        "move": "Drive Claws",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false,
        "kids": false
      }
    },
    {
      "name": "Chip Thorn · Mystic Force · Yellow Ranger",
      "wearer": "Chip Thorn",
      "origin": "Power Rangers Mystic Force",
      "continuity": "US live-action television",
      "source": "https://morphinlegacy.com/legacy-database/the-seasons/the-disney-era/xi-mystic-force/xiv-rangers/charlie-chip-thorn-yellow-mystic-force-ranger/",
      "changes": {
        "acc": 6
      },
      "ability": {
        "move": "Magi Staff crossbow",
        "domains": [
          "magic"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "magic": true,
        "electric": true,
        "flight": true,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": true,
        "kids": true
      }
    }
  ],
  "rangers:Pink Ranger": [
    {
      "name": "Katherine Hillard · Mighty Morphin · Pink Power Ranger",
      "wearer": "Katherine Hillard",
      "origin": "Power Rangers Mighty Morphin",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1993_mightymorphin/rg-kat.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Power Bow",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Katherine Hillard · Mighty Morphin · Pink Ninja Ranger",
      "wearer": "Katherine Hillard",
      "origin": "Power Rangers Mighty Morphin",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1993_mightymorphin/rg-kat.php",
      "changes": {
        "agi": 6,
        "spd": 3
      },
      "ability": {
        "move": "Ninja Ranger technique",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 3,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": true,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Kimberly Hart · Mighty Morphin · Pink Ninja Ranger",
      "wearer": "Kimberly Hart",
      "origin": "Power Rangers Mighty Morphin",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1993_mightymorphin/rg-kim.php",
      "changes": {
        "agi": 6,
        "spd": 3
      },
      "ability": {
        "move": "Ninja Ranger technique",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 3,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": true,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Cassie Chan · Turbo · Pink Turbo Ranger",
      "wearer": "Cassie Chan",
      "origin": "Power Rangers Turbo",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1997_turbo/rg-cassie.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Wind Fire",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Cassie Chan · In Space · Pink Space Ranger",
      "wearer": "Cassie Chan",
      "origin": "Power Rangers In Space",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1998_inspace/rg-cassie.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Satellite Stunner",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Karone · Lost Galaxy · Pink Galaxy Ranger",
      "wearer": "Karone",
      "origin": "Power Rangers Lost Galaxy",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1999_lostgalaxy/rg-karone.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Transdagger",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": true,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Kendrix Morgan · Lost Galaxy · Pink Galaxy Ranger",
      "wearer": "Kendrix Morgan",
      "origin": "Power Rangers Lost Galaxy",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1999_lostgalaxy/rg-kendrix.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Transdagger",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Dana Mitchell · Lightspeed Rescue · Pink Lightspeed Rescue Ranger",
      "wearer": "Dana Mitchell",
      "origin": "Power Rangers Lightspeed Rescue",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2000_lightspeedrescue/rg-dana.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Rescue Injector",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Jen Scotts · Time Force · Pink Time Force Ranger",
      "wearer": "Jen Scotts",
      "origin": "Power Rangers Time Force",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2001_timeforce/rg-jen.php",
      "changes": {
        "ldr": 9
      },
      "ability": {
        "move": "V5 blaster",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Sydney \"Syd\" Drew · S.P.D. · Pink S.P.D. Ranger",
      "wearer": "Sydney \"Syd\" Drew",
      "origin": "Power Rangers S.P.D.",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2005_spd/rg-syd.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Deltamax Striker",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Vida Rocca · Mystic Force · Pink Mystic Ranger",
      "wearer": "Vida Rocca",
      "origin": "Power Rangers Mystic Force",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2006_mysticforce/rg-vida.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Magi Staff - Wand Mode",
        "domains": [
          "magic"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "magic": true,
        "flight": true,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": true
      }
    },
    {
      "name": "Vida Rocca · Mystic Force · Pink Mystic Legend Warrior",
      "wearer": "Vida Rocca",
      "origin": "Power Rangers Mystic Force",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2006_mysticforce/rg-vida.php",
      "changes": {
        "tch": 4,
        "end": 6
      },
      "ability": {
        "move": "Magi Staff - Wand Mode",
        "domains": [
          "magic"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 3,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "magic": true,
        "flight": true,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Rose Ortiz · Operation Overdrive · Pink Overdrive Ranger",
      "wearer": "Rose Ortiz",
      "origin": "Power Rangers Operation Overdrive",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2007_operationoverdrive/rg-rose.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Drive Geyser",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": true,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Mia · Samurai · Pink Samurai Ranger",
      "wearer": "Mia",
      "origin": "Power Rangers Samurai",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2011_samurai/rg-mia.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Sky Fan",
        "domains": [
          "elemental"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Emma Goodall · Megaforce · Megaforce Pink Ranger",
      "wearer": "Emma Goodall",
      "origin": "Power Rangers Megaforce",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2013_megaforce/rg-emma.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Phoenix Shot",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": true,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": true,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Emma Goodall · Super Megaforce · Super Megaforce Pink Ranger",
      "wearer": "Emma Goodall",
      "origin": "Power Rangers Super Megaforce",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2014_supermegaforce/rg-emma.php",
      "changes": {
        "acc": 4
      },
      "ability": {
        "move": "Super Mega Blaster",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Shelby Watkins · Dino Charge · Dino Charge Pink Ranger",
      "wearer": "Shelby Watkins",
      "origin": "Power Rangers Dino Charge",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2015_dinocharge/rg-shelby.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Tricera Drill",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Sarah Thompson · Ninja Steel · Pink Ninja Steel Ranger",
      "wearer": "Sarah Thompson",
      "origin": "Power Rangers Ninja Steel",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2017_ninjasteel/rg-sarah.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Ninja Star Blade",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Amelia Jones · Dino Fury · Dino Fury Pink Ranger",
      "wearer": "Amelia Jones",
      "origin": "Power Rangers Dino Fury",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2021_dinofury/rg-amelia.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Chromafury Saber",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": true,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Katherine Hillard · Turbo · Pink Ranger",
      "wearer": "Katherine Hillard",
      "origin": "Power Rangers Turbo",
      "continuity": "US live-action television",
      "source": "https://morphinlegacy.com/legacy-database/the-seasons/the-saban-era/v-turbo/v-rangers/pink-turbo-rangers/katherine-hillard-pink-turbo-ranger/",
      "changes": {
        "acc": 5
      },
      "ability": {
        "move": "Turbo Wind Fire",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Katherine Hillard · Zeo · Pink Ranger",
      "wearer": "Katherine Hillard",
      "origin": "Power Rangers Zeo",
      "continuity": "US live-action television",
      "source": "https://morphinlegacy.com/legacy-database/the-seasons/the-saban-era/iv-zeo/iv-rangers/katherine-hillard-pink-zeo-ranger/",
      "changes": {
        "tch": 5
      },
      "ability": {
        "move": "Zeo Power Disc",
        "domains": [
          "tech"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    }
  ],
  "rangers:White Ranger": [
    {
      "name": "Tommy Oliver · Mighty Morphin · White Ninja Ranger",
      "wearer": "Tommy Oliver",
      "origin": "Power Rangers Mighty Morphin",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1993_mightymorphin/rg-tommy2.php",
      "changes": {
        "agi": 6,
        "spd": 3
      },
      "ability": {
        "move": "Ninja Ranger technique",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 3,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": true,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Delphine · Alien Rangers · White Aquitar Ranger",
      "wearer": "Delphine",
      "origin": "Power Rangers Alien Rangers",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/1996_alienrangers/rg-delphine.php",
      "changes": {
        "ldr": 7
      },
      "ability": {
        "move": "Aquitar squad command",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": true,
        "aquatic": true,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Alyssa Enrile · Wild Force · White Tiger Wild Force Ranger",
      "wearer": "Alyssa Enrile",
      "origin": "Power Rangers Wild Force",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2002_wildforce/rg-alyssa.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "White Tiger Baton",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Trent Fernandez-Mercer · Dino Thunder · White Dino Ranger",
      "wearer": "Trent Fernandez-Mercer",
      "origin": "Power Rangers Dino Thunder",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2004_dinothunder/rg-trent.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Drago Sword",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": true,
        "teleport": true,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Udonna · Mystic Force · White Mystic Ranger",
      "wearer": "Udonna",
      "origin": "Power Rangers Mystic Force",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2006_mysticforce/rg-udonna.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Snow Staff",
        "domains": [
          "magic"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": false,
        "magic": true,
        "ice": true,
        "flight": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": true,
        "healing": true,
        "giants": true
      }
    },
    {
      "name": "Dominick Hargan · Jungle Fury · White Rhino Ranger",
      "wearer": "Dominick Hargan",
      "origin": "Power Rangers Jungle Fury",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2008_junglefury/rg-dominick.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Rhino Morpher",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": false,
        "red": false,
        "mortal": false,
        "kids": false,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    },
    {
      "name": "Hayley Foster · Ninja Steel · White Ninja Steel Ranger",
      "wearer": "Hayley Foster",
      "origin": "Power Rangers Ninja Steel",
      "continuity": "US live-action television",
      "source": "https://rangercentral.com/database/2017_ninjasteel/rg-hayley.php",
      "changes": {
        "tch": 4
      },
      "ability": {
        "move": "Ninja Star Blade",
        "domains": [
          "melee"
        ],
        "guards": [],
        "weakTo": [],
        "tier": 2,
        "kind": "lift",
        "limit": "Individual morphed equipment. Shared Zords and team finishers are excluded."
      },
      "eligibility": {
        "women": true,
        "red": false,
        "mortal": false,
        "kids": true,
        "flight": false,
        "magic": false,
        "psychic": false,
        "aquatic": false,
        "fire": false,
        "ice": false,
        "electric": false,
        "tech": true,
        "stealth": false,
        "teleport": false,
        "healing": false,
        "giants": false
      }
    }
  ]
};
  // Villains, Zordon and Alpha 5 (owner request 2026-12-30). Not Ranger mantles: `work` names their show and
  // `groups` their chemistry groups. Ratings: docs/power-rangers-attribute-review.md.
  const cast = {
 "Rita Repulsa": {
  "wearer": "Rita Repulsa",
  "work": "Mighty Morphin Power Rangers",
  "blurb": "Space sorceress whose magic makes monsters grow",
  "groups": [
   "Power Rangers Villains",
   "Rita's Forces",
   "United Alliance of Evil"
  ],
  "signature": {
   "name": "Magic wand bolts",
   "kind": "chaos"
  },
  "attributes": [55,52,48,58,60,78,84,78,70,84,62,84],
  "eligibility": {
   "flight": false,
   "magic": true,
   "psychic": true,
   "aquatic": false,
   "fire": false,
   "ice": false,
   "electric": false,
   "tech": false,
   "stealth": false,
   "teleport": true,
   "healing": false,
   "giants": true,
   "women": true,
   "red": false,
   "kids": false,
   "mortal": false
  },
  "source": "https://en.wikipedia.org/wiki/Rita_Repulsa"
 },
 "Lord Zedd": {
  "wearer": "Lord Zedd",
  "work": "Mighty Morphin Power Rangers",
  "blurb": "Emperor of evil who rules through fear and lightning",
  "groups": [
   "Power Rangers Villains",
   "Rita's Forces",
   "United Alliance of Evil"
  ],
  "signature": {
   "name": "Staff lightning",
   "kind": "chaos"
  },
  "attributes": [64,62,86,70,62,92,82,88,82,90,78,95],
  "eligibility": {
   "flight": false,
   "magic": true,
   "psychic": true,
   "aquatic": false,
   "fire": false,
   "ice": false,
   "electric": true,
   "tech": true,
   "stealth": false,
   "teleport": true,
   "healing": false,
   "giants": true,
   "women": false,
   "red": true,
   "kids": false,
   "mortal": false
  },
  "source": "https://powerrangers.fandom.com/wiki/Z_Staff"
 },
 "Goldar": {
  "wearer": "Goldar",
  "work": "Mighty Morphin Power Rangers",
  "blurb": "Winged golden swordsman and general",
  "groups": [
   "Power Rangers Villains",
   "Rita's Forces",
   "United Alliance of Evil"
  ],
  "signature": {
   "name": "Golden sword",
   "kind": "lift"
  },
  "attributes": [76,78,90,74,86,90,84,80,83,70,70,76],
  "eligibility": {
   "flight": true,
   "magic": false,
   "psychic": false,
   "aquatic": false,
   "fire": true,
   "ice": false,
   "electric": false,
   "tech": true,
   "stealth": false,
   "teleport": true,
   "healing": false,
   "giants": true,
   "women": false,
   "red": false,
   "kids": false,
   "mortal": false
  },
  "source": "https://villains.fandom.com/wiki/Goldar_(Power_Rangers)"
 },
 "Scorpina": {
  "wearer": "Scorpina",
  "work": "Mighty Morphin Power Rangers",
  "blurb": "Golden-armored swordswoman with a scorpion side",
  "groups": [
   "Power Rangers Villains",
   "Rita's Forces"
  ],
  "signature": {
   "name": "Crescent blade",
   "kind": "clutch"
  },
  "attributes": [80,88,78,62,80,82,88,84,88,76,80,66],
  "eligibility": {
   "flight": false,
   "magic": false,
   "psychic": false,
   "aquatic": false,
   "fire": false,
   "ice": false,
   "electric": true,
   "tech": false,
   "stealth": false,
   "teleport": true,
   "healing": false,
   "giants": true,
   "women": true,
   "red": false,
   "kids": false,
   "mortal": false
  },
  "source": "https://tvtropes.org/pmwiki/pmwiki.php/Characters/MightyMorphinPowerRangersVillains"
 },
 "Ivan Ooze": {
  "wearer": "Ivan Ooze",
  "work": "Mighty Morphin Power Rangers: The Movie",
  "blurb": "Shapeshifting tyrant of living slime",
  "groups": [
   "Power Rangers Villains"
  ],
  "signature": {
   "name": "Ooze lightning",
   "kind": "chaos"
  },
  "attributes": [72,74,84,70,72,92,84,84,78,88,70,90],
  "eligibility": {
   "flight": false,
   "magic": true,
   "psychic": true,
   "aquatic": false,
   "fire": false,
   "ice": false,
   "electric": true,
   "tech": true,
   "stealth": false,
   "teleport": true,
   "healing": false,
   "giants": true,
   "women": false,
   "red": false,
   "kids": false,
   "mortal": false
  },
  "source": "https://powerrangers.fandom.com/wiki/Ivan_Ooze"
 },
 "King Mondo": {
  "wearer": "King Mondo",
  "work": "Power Rangers Zeo",
  "blurb": "Robot king of the Machine Empire",
  "groups": [
   "Power Rangers Villains",
   "United Alliance of Evil"
  ],
  "signature": {
   "name": "Royal war staff",
   "kind": "unbreakable"
  },
  "attributes": [48,46,92,76,42,94,64,78,62,82,70,90],
  "eligibility": {
   "flight": false,
   "magic": false,
   "psychic": false,
   "aquatic": false,
   "fire": false,
   "ice": false,
   "electric": false,
   "tech": true,
   "stealth": false,
   "teleport": true,
   "healing": false,
   "giants": true,
   "women": false,
   "red": false,
   "kids": false,
   "mortal": false
  },
  "source": "https://neoencyclopedia.fandom.com/wiki/King_Mondo"
 },
 "Divatox": {
  "wearer": "Divatox",
  "work": "Power Rangers Turbo",
  "blurb": "Space pirate captain who loves a bomb",
  "groups": [
   "Power Rangers Villains",
   "United Alliance of Evil"
  ],
  "signature": {
   "name": "Detonator barrage",
   "kind": "chaos"
  },
  "attributes": [62,66,60,60,58,70,74,80,70,74,66,82],
  "eligibility": {
   "flight": false,
   "magic": false,
   "psychic": false,
   "aquatic": false,
   "fire": false,
   "ice": false,
   "electric": false,
   "tech": true,
   "stealth": false,
   "teleport": true,
   "healing": false,
   "giants": false,
   "women": true,
   "red": false,
   "kids": false,
   "mortal": false
  },
  "source": "https://tvtropes.org/pmwiki/pmwiki.php/Characters/PowerRangersTurbo"
 },
 "Zordon": {
  "wearer": "Zordon",
  "work": "Mighty Morphin Power Rangers",
  "blurb": "Ancient sage who guides the Rangers",
  "groups": [
   "Mighty Morphin Power Rangers"
  ],
  "signature": {
   "name": "Wave of light",
   "kind": "lift"
  },
  "attributes": [12,12,30,88,10,97,70,82,84,98,97,98],
  "eligibility": {
   "flight": false,
   "magic": true,
   "psychic": false,
   "aquatic": false,
   "fire": false,
   "ice": false,
   "electric": false,
   "tech": true,
   "stealth": false,
   "teleport": true,
   "healing": true,
   "giants": true,
   "women": false,
   "red": false,
   "kids": false,
   "mortal": false
  },
  "source": "https://en.wikipedia.org/wiki/Zordon"
 },
 "Alpha 5": {
  "wearer": "Alpha 5",
  "work": "Mighty Morphin Power Rangers",
  "blurb": "Anxious robot who keeps the Command Center running",
  "groups": [
   "Mighty Morphin Power Rangers"
  ],
  "signature": {
   "name": "Freeze device",
   "kind": "lift"
  },
  "attributes": [34,32,40,36,18,74,86,62,48,93,58,62],
  "eligibility": {
   "flight": false,
   "magic": false,
   "psychic": false,
   "aquatic": false,
   "fire": false,
   "ice": false,
   "electric": false,
   "tech": true,
   "stealth": false,
   "teleport": true,
   "healing": false,
   "giants": false,
   "women": false,
   "red": true,
   "kids": false,
   "mortal": false
  },
  "source": "https://en.wikipedia.org/wiki/Alpha_5_(Power_Rangers)"
 }
};
  const castForms = {
 "rangers:Rita Repulsa": [
  {
   "name": "Mistress Vile",
   "wearer": "Rita Repulsa",
   "origin": "Mighty Morphin Power Rangers #102 (BOOM! Studios)",
   "continuity": "BOOM! Studios Mighty Morphin Power Rangers comics",
   "source": "https://comicbookrevolution.com/mighty-morphin-power-rangers-102-review-rita-repulsa-no-more",
   "changes": {
    "str": 12,
    "end": 8,
    "spd": 6,
    "clu": 10
   },
   "ability": {
    "move": "Mistress of darkness blast",
    "domains": [
     "magic"
    ],
    "guards": [],
    "weakTo": [],
    "tier": 3,
    "kind": "chaos",
    "limit": "She overwhelmed two Rangers with Vessel at her side; no lone win over a full team is claimed."
   },
   "eligibility": {
    "flight": false,
    "magic": true,
    "psychic": true,
    "aquatic": false,
    "fire": false,
    "ice": false,
    "electric": false,
    "tech": false,
    "stealth": false,
    "teleport": true,
    "healing": false,
    "giants": false,
    "women": true,
    "red": false,
    "kids": false,
    "mortal": false
   }
  },
  {
   "name": "Mystic Mother",
   "wearer": "Rita Repulsa",
   "origin": "Power Rangers Mystic Force (2006)",
   "continuity": "US live-action television, Mystic Force and Cosmic Fury",
   "source": "https://en.wikipedia.org/wiki/Rita_Repulsa",
   "changes": {
    "ldr": 8,
    "iq": 6,
    "clu": 14,
    "end": 6
   },
   "ability": {
    "move": "Empress of good magic",
    "domains": [
     "magic"
    ],
    "guards": [],
    "weakTo": [],
    "tier": 3,
    "kind": "lift",
    "limit": "She works mostly behind the scenes; her part is granting power and help, with no recorded duel."
   },
   "eligibility": {
    "flight": false,
    "magic": true,
    "psychic": false,
    "aquatic": false,
    "fire": false,
    "ice": false,
    "electric": false,
    "tech": false,
    "stealth": false,
    "teleport": true,
    "healing": false,
    "giants": false,
    "women": true,
    "red": false,
    "kids": false,
    "mortal": false
   }
  }
 ],
 "rangers:Goldar": [
  {
   "name": "Goldar Maximus",
   "wearer": "Goldar",
   "origin": "Power Rangers Beast Morphers",
   "continuity": "US live-action television, Beast Morphers (2020)",
   "source": "https://villains.fandom.com/wiki/Goldar_(Power_Rangers)",
   "changes": {
    "str": 6,
    "end": 6,
    "spd": 3,
    "clu": 8
   },
   "ability": {
    "move": "Lightning broadsword",
    "domains": [
     "melee",
     "elemental"
    ],
    "guards": [],
    "weakTo": [],
    "tier": 3,
    "kind": "lift",
    "limit": "The Dino Power Ultra Blaster of three Ranger teams destroyed him."
   },
   "eligibility": {
    "flight": false,
    "magic": false,
    "psychic": false,
    "aquatic": false,
    "fire": false,
    "ice": false,
    "electric": true,
    "tech": false,
    "stealth": false,
    "teleport": true,
    "healing": false,
    "giants": false,
    "women": false,
    "red": false,
    "kids": false,
    "mortal": false
   }
  }
 ],
 "rangers:Scorpina": [
  {
   "name": "Scorpion Form",
   "wearer": "Scorpina",
   "origin": "Green with Evil, Mighty Morphin Power Rangers (1993)",
   "continuity": "US live-action television, seasons one and two",
   "source": "https://tvtropes.org/pmwiki/pmwiki.php/Characters/MightyMorphinPowerRangersVillains",
   "changes": {
    "str": 14,
    "siz": 30,
    "end": 9,
    "agi": -10,
    "tch": -12
   },
   "ability": {
    "move": "Electrified stinger",
    "domains": [
     "elemental",
     "melee"
    ],
    "guards": [],
    "weakTo": [],
    "tier": 3,
    "kind": "chaos",
    "limit": "Only taken at giant size; the Megazord teams beat it every time."
   },
   "eligibility": {
    "flight": false,
    "magic": false,
    "psychic": false,
    "aquatic": false,
    "fire": false,
    "ice": false,
    "electric": true,
    "tech": false,
    "stealth": false,
    "teleport": true,
    "healing": false,
    "giants": true,
    "women": true,
    "red": false,
    "kids": false,
    "mortal": false
   }
  }
 ],
 "rangers:Ivan Ooze": [
  {
   "name": "Ivan-Ecto Morphicon",
   "wearer": "Ivan Ooze",
   "origin": "Mighty Morphin Power Rangers: The Movie (1995)",
   "continuity": "The 1995 film and its video games",
   "source": "https://powerrangers.fandom.com/wiki/Ivan_Ooze",
   "changes": {
    "str": 12,
    "siz": 29,
    "end": 7,
    "spd": -12,
    "agi": -20,
    "tch": -20
   },
   "ability": {
    "move": "War-machine rampage",
    "domains": [
     "melee",
     "tech"
    ],
    "guards": [],
    "weakTo": [],
    "tier": 3,
    "kind": "chaos",
    "limit": "The Rangers' combined Zords fought him evenly and kicked him into the path of a comet."
   },
   "eligibility": {
    "flight": false,
    "magic": false,
    "psychic": false,
    "aquatic": false,
    "fire": false,
    "ice": false,
    "electric": true,
    "tech": true,
    "stealth": false,
    "teleport": true,
    "healing": false,
    "giants": true,
    "women": false,
    "red": false,
    "kids": false,
    "mortal": false
   }
  }
 ]
};
  Object.assign(bases, cast); Object.assign(forms, castForms);
  root.DA_RANGERS = {bases, forms};
  root.DA_ADDED_POOLS.rangers = {id:"rangers",name:"Power Rangers",short:"Rangers",blurb:"Six Ranger colors, their mentors and their greatest villains", entries:Object.entries(bases).map(([name,b])=>[name,"",b.blurb?b.blurb+" · "+b.work:b.wearer+" · Mighty Morphin Power Rangers",b.attributes,b.groups||["Mighty Morphin Power Rangers"]])};
})(window);
