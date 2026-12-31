'use strict';
/* Campaign rulings for the six Ranger mantles and their 127 wearer forms (2026-12-24, hourly campaign check),
 * and for the villains, Zordon and Alpha 5 (2026-12-31).
 * Rangers are outside the main ledger's roster, so they are kept here. The game reads the eligibility values in
 * data/ranger-mantles.js; tests/ranger-campaign-dispositions.test.cjs keeps the two in step. */
module.exports = { records: {
 "rangers:Red Ranger": {
  "identity": "rangers:Red Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Jason Lee Scott as Red Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-jason.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Jason fights on the ground here with martial arts and the Power Sword; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Jason's kit is martial arts and the Power Sword. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Jason fights with martial arts and the Power Sword, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither martial arts and the Power Sword nor the suit gives Jason command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Jason's attacks come from martial arts and the Power Sword; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Jason's attacks come from martial arts and the Power Sword, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Jason's damage comes from martial arts and the Power Sword, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Jason fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Jason meets enemies openly in a bright suit with a roll call, relying on martial arts and the Power Sword and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Jason teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Jason's abilities are martial arts and the Power Sword. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Jason stays at human height with martial arts and the Power Sword; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Jason is a male character in Power Rangers Mighty Morphin, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Jason wears a mostly red Ranger suit and helmet in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Jason is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Jason morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  }
 },
 "rangers:Blue Ranger": {
  "identity": "rangers:Blue Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Billy Cranston as Blue Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-billy.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Billy fights on the ground here with the Power Lance and his own inventions, such as the communicators and the RADBUG car; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Billy's kit is the Power Lance and his own inventions, such as the communicators and the RADBUG car. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Billy fights with the Power Lance and his own inventions, such as the communicators and the RADBUG car, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Power Lance and his own inventions, such as the communicators and the RADBUG car nor the suit gives Billy command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Billy's attacks come from the Power Lance and his own inventions, such as the communicators and the RADBUG car; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Billy's attacks come from the Power Lance and his own inventions, such as the communicators and the RADBUG car, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Billy's damage comes from the Power Lance and his own inventions, such as the communicators and the RADBUG car, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Billy fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Billy meets enemies openly in a bright suit with a roll call, relying on the Power Lance and his own inventions, such as the communicators and the RADBUG car and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Billy teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Billy's abilities are the Power Lance and his own inventions, such as the communicators and the RADBUG car. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Billy stays at human height with the Power Lance and his own inventions, such as the communicators and the RADBUG car; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Billy is a male character in Power Rangers Mighty Morphin, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Billy's suit is blue, not red, from helmet to boots in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Billy is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Billy morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  }
 },
 "rangers:Black Ranger": {
  "identity": "rangers:Black Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Zack Taylor as Black Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-zack.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Zack fights on the ground here with dance-based martial arts and the Power Axe; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Zack's kit is dance-based martial arts and the Power Axe. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Zack fights with dance-based martial arts and the Power Axe, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither dance-based martial arts and the Power Axe nor the suit gives Zack command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Zack's attacks come from dance-based martial arts and the Power Axe; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Zack's attacks come from dance-based martial arts and the Power Axe, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Zack's damage comes from dance-based martial arts and the Power Axe, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Zack fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Zack meets enemies openly in a bright suit with a roll call, relying on dance-based martial arts and the Power Axe and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Zack teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Zack's abilities are dance-based martial arts and the Power Axe. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Zack stays at human height with dance-based martial arts and the Power Axe; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Zack is a male character in Power Rangers Mighty Morphin, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Zack's suit is black, not red, from helmet to boots in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Zack is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Zack morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  }
 },
 "rangers:Yellow Ranger": {
  "identity": "rangers:Yellow Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Trini Kwan as Yellow Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-trini.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Trini fights on the ground here with precise martial arts and the Power Daggers; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Trini's kit is precise martial arts and the Power Daggers. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Trini fights with precise martial arts and the Power Daggers, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither precise martial arts and the Power Daggers nor the suit gives Trini command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Trini's attacks come from precise martial arts and the Power Daggers; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Trini's attacks come from precise martial arts and the Power Daggers, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Trini's damage comes from precise martial arts and the Power Daggers, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Trini fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Trini meets enemies openly in a bright suit with a roll call, relying on precise martial arts and the Power Daggers and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Trini teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Trini's abilities are precise martial arts and the Power Daggers. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Trini stays at human height with precise martial arts and the Power Daggers; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Trini is a woman, played by an actress in Power Rangers Mighty Morphin.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Trini's suit is yellow, not red, from helmet to boots in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Trini is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Trini morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  }
 },
 "rangers:Pink Ranger": {
  "identity": "rangers:Pink Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Kimberly Hart as Pink Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-kim.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Kimberly fights on the ground here with gymnastics and the Power Bow; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Kimberly's kit is gymnastics and the Power Bow. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Kimberly fights with gymnastics and the Power Bow, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither gymnastics and the Power Bow nor the suit gives Kimberly command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Kimberly's attacks come from gymnastics and the Power Bow; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Kimberly's attacks come from gymnastics and the Power Bow, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Kimberly's damage comes from gymnastics and the Power Bow, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Kimberly fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Kimberly meets enemies openly in a bright suit with a roll call, relying on gymnastics and the Power Bow and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Kimberly teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Kimberly's abilities are gymnastics and the Power Bow. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Kimberly stays at human height with gymnastics and the Power Bow; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Kimberly is a woman, played by an actress in Power Rangers Mighty Morphin.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Kimberly's suit is pink, not red, from helmet to boots in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Kimberly is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Kimberly morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  }
 },
 "rangers:White Ranger": {
  "identity": "rangers:White Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Tommy Oliver as White Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-tommy2.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Tommy fights on the ground here with martial arts and the talking sword Saba; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Tommy's kit is martial arts and the talking sword Saba. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Tommy fights with martial arts and the talking sword Saba, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither martial arts and the talking sword Saba nor the suit gives Tommy command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Tommy's attacks come from martial arts and the talking sword Saba; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Tommy's attacks come from martial arts and the talking sword Saba, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Tommy's damage comes from martial arts and the talking sword Saba, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Tommy fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Tommy meets enemies openly in a bright suit with a roll call, relying on martial arts and the talking sword Saba and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Tommy teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Tommy's abilities are martial arts and the talking sword Saba. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Tommy stays at human height with martial arts and the talking sword Saba; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Tommy is a male character in Power Rangers Mighty Morphin, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Tommy's suit is white, not red, from helmet to boots in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Tommy is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Tommy morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  }
 },
 "rangers:Red Ranger|Rocky DeSantos · Mighty Morphin · Red Power Ranger": {
  "identity": "rangers:Red Ranger|Rocky DeSantos · Mighty Morphin · Red Power Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Rocky DeSantos as Red Power Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-rocky.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Rocky fights on the ground here with martial arts and the Power Sword; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Rocky's kit is martial arts and the Power Sword. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Rocky fights with martial arts and the Power Sword, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither martial arts and the Power Sword nor the suit gives Rocky command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Rocky's attacks come from martial arts and the Power Sword; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Rocky's attacks come from martial arts and the Power Sword, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Rocky's damage comes from martial arts and the Power Sword, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Rocky fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Rocky meets enemies openly in a bright suit with a roll call, relying on martial arts and the Power Sword and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Rocky teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Rocky's abilities are martial arts and the Power Sword. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Rocky stays at human height with martial arts and the Power Sword; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Rocky is a male character in Power Rangers Mighty Morphin, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Rocky wears a mostly red Ranger suit and helmet in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Rocky is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Rocky morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with martial arts and the Power Sword.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Rocky DeSantos · Mighty Morphin · Red Ninja Ranger": {
  "identity": "rangers:Red Ranger|Rocky DeSantos · Mighty Morphin · Red Ninja Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Rocky DeSantos as Red Ninja Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-rocky.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Ninja_Rangers_(MMPR)",
    "locator": "Ninja powers list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Rocky fights on the ground here with the ninja robes: cloning, smokescreens, high leaps and super speed; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Rocky's kit is the ninja robes: cloning, smokescreens, high leaps and super speed. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Rocky fights with the ninja robes: cloning, smokescreens, high leaps and super speed, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the ninja robes: cloning, smokescreens, high leaps and super speed nor the suit gives Rocky command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Rocky's attacks come from the ninja robes: cloning, smokescreens, high leaps and super speed; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Rocky's attacks come from the ninja robes: cloning, smokescreens, high leaps and super speed, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Rocky's damage comes from the ninja robes: cloning, smokescreens, high leaps and super speed, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Rocky fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Rocky attacks from underground, vanishes behind smokescreens and strikes by surprise, a listed skill of the ninja form.",
    "kind": "infiltration",
    "src": [
     "s3"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Rocky teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Rocky's abilities are the ninja robes: cloning, smokescreens, high leaps and super speed. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Rocky stays at human height with the ninja robes: cloning, smokescreens, high leaps and super speed; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Rocky is a male character in Power Rangers Mighty Morphin, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Rocky wears a mostly red Ranger suit and helmet in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Rocky is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Rocky morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the ninja robes: cloning, smokescreens, high leaps and super speed.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Aurico · Alien Rangers · Red Aquitar Ranger": {
  "identity": "rangers:Red Ranger|Aurico · Alien Rangers · Red Aquitar Ranger",
  "continuity": "Power Rangers Alien Rangers (US live-action television), Aurico as Red Aquitar Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1996_alienrangers/rg-aurico.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Alien_Rangers_of_Aquitar",
    "locator": "Team overview"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Cestro",
    "locator": "Powers: hydrokinesis"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Aurico fights on the ground here with a sword, water power and telepathy; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Aurico's kit is a sword, water power and telepathy. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "yes",
    "why": "Aurico directs a personal Battle Borg by telepathy, using the mind alone.",
    "kind": "telepathy",
    "src": [
     "s2"
    ]
   },
   "aquatic": {
    "decision": "yes",
    "why": "Aurico is an Aquitian: the team lives by water and can manipulate water close to them.",
    "kind": "water-control",
    "src": [
     "s3"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Aurico's attacks come from a sword, water power and telepathy; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Aurico's attacks come from a sword, water power and telepathy, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Aurico's damage comes from a sword, water power and telepathy, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Aurico fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Aurico meets enemies openly in a bright suit with a roll call, relying on a sword, water power and telepathy and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Aurico beams between Aquitar, the Command Center and the battlefield, as every Zordon-era team does.",
    "kind": "self-teleport",
    "src": [
     "s4"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Aurico's abilities are a sword, water power and telepathy. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Aurico stays at human height with a sword, water power and telepathy; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Aurico is a male character in Power Rangers Alien Rangers, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Aurico wears a mostly red Ranger suit and helmet in this Power Rangers Alien Rangers form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Aurico is an experienced adult Ranger from Aquitar who covers for the child-aged Earth team.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Aurico morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with a sword, water power and telepathy.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Tommy Oliver · Zeo · Zeo Ranger V - Red": {
  "identity": "rangers:Red Ranger|Tommy Oliver · Zeo · Zeo Ranger V - Red",
  "continuity": "Power Rangers Zeo (US live-action television), Tommy Oliver as Zeo Ranger V - Red",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1996_zeo/rg-tommy.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Tommy fights on the ground here with the Zeo V Power Sword and the Flying Power Kick; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Tommy's kit is the Zeo V Power Sword and the Flying Power Kick. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Tommy fights with the Zeo V Power Sword and the Flying Power Kick, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Zeo V Power Sword and the Flying Power Kick nor the suit gives Tommy command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Tommy's attacks come from the Zeo V Power Sword and the Flying Power Kick; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Tommy's attacks come from the Zeo V Power Sword and the Flying Power Kick, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Tommy's damage comes from the Zeo V Power Sword and the Flying Power Kick, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Tommy fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Tommy meets enemies openly in a bright suit with a roll call, relying on the Zeo V Power Sword and the Flying Power Kick and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Tommy teleports between the Power Chamber and the fight by communicator throughout Zeo.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Tommy's abilities are the Zeo V Power Sword and the Flying Power Kick. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Tommy stays at human height with the Zeo V Power Sword and the Flying Power Kick; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Tommy is a male character in Power Rangers Zeo, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Tommy wears a mostly red Ranger suit and helmet in this Power Rangers Zeo form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Tommy is an Angel Grove High School student during Zeo, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Tommy morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Zeo V Power Sword and the Flying Power Kick.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Theodore J. Jarvis Johnson · Turbo · Red Turbo Ranger": {
  "identity": "rangers:Red Ranger|Theodore J. Jarvis Johnson · Turbo · Red Turbo Ranger",
  "continuity": "Power Rangers Turbo (US live-action television), Theodore J. Jarvis Johnson as Red Turbo Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1997_turbo/rg-tj.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Turbo)",
    "locator": "Turbo personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "T.J. fights on the ground here with the Turbo Lightning Sword, a charged blade; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "T.J.'s kit is the Turbo Lightning Sword, a charged blade. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "T.J. fights with the Turbo Lightning Sword, a charged blade, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Turbo Lightning Sword, a charged blade nor the suit gives T.J. command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "T.J.'s attacks come from the Turbo Lightning Sword, a charged blade; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "T.J.'s attacks come from the Turbo Lightning Sword, a charged blade, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "T.J.'s damage comes from the Turbo Lightning Sword, a charged blade, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "T.J. fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "T.J. meets enemies openly in a bright suit with a roll call, relying on the Turbo Lightning Sword, a charged blade and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "T.J. uses the Turbo team's wrist communicator to teleport as well as to talk.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "T.J.'s abilities are the Turbo Lightning Sword, a charged blade. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "T.J. stays at human height with the Turbo Lightning Sword, a charged blade; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "T.J. is a male character in Power Rangers Turbo, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "T.J. wears a mostly red Ranger suit and helmet in this Power Rangers Turbo form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "T.J. is still a school-age member of the Turbo team, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is T.J. morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Turbo Lightning Sword, a charged blade.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Tommy Oliver · Turbo · Red Turbo Ranger": {
  "identity": "rangers:Red Ranger|Tommy Oliver · Turbo · Red Turbo Ranger",
  "continuity": "Power Rangers Turbo (US live-action television), Tommy Oliver as Red Turbo Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1997_turbo/rg-tommy.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Turbo)",
    "locator": "Turbo personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Tommy fights on the ground here with the Turbo Lightning Sword, a charged blade; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Tommy's kit is the Turbo Lightning Sword, a charged blade. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Tommy fights with the Turbo Lightning Sword, a charged blade, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Turbo Lightning Sword, a charged blade nor the suit gives Tommy command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Tommy's attacks come from the Turbo Lightning Sword, a charged blade; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Tommy's attacks come from the Turbo Lightning Sword, a charged blade, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Tommy's damage comes from the Turbo Lightning Sword, a charged blade, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Tommy fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Tommy meets enemies openly in a bright suit with a roll call, relying on the Turbo Lightning Sword, a charged blade and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Tommy uses the Turbo team's wrist communicator to teleport as well as to talk.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Tommy's abilities are the Turbo Lightning Sword, a charged blade. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Tommy stays at human height with the Turbo Lightning Sword, a charged blade; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Tommy is a male character in Power Rangers Turbo, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Tommy wears a mostly red Ranger suit and helmet in this Power Rangers Turbo form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Tommy is still a school-age member of the Turbo team, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Tommy morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Turbo Lightning Sword, a charged blade.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Andros · In Space · Red Space Ranger": {
  "identity": "rangers:Red Ranger|Andros · In Space · Red Space Ranger",
  "continuity": "Power Rangers In Space (US live-action television), Andros as Red Space Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1998_inspace/rg-andros.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(In_Space)",
    "locator": "In Space personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Andros",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Andros rides a personal Galaxy Glider, a jetboard that flies through space and leaves both arms free to fight.",
    "kind": "mount",
    "src": [
     "s2"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Andros's kit is the Spiral Saber, telekinesis and the Galaxy Glider. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "yes",
    "why": "Andros moves objects with his mind, a telekinetic gift he has with or without the suit.",
    "kind": "telekinesis",
    "src": [
     "s4"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Spiral Saber, telekinesis and the Galaxy Glider nor the suit gives Andros command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Andros's attacks come from the Spiral Saber, telekinesis and the Galaxy Glider; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Andros's attacks come from the Spiral Saber, telekinesis and the Galaxy Glider, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Andros's damage comes from the Spiral Saber, telekinesis and the Galaxy Glider, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Andros fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Andros meets enemies openly in a bright suit with a roll call, relying on the Spiral Saber, telekinesis and the Galaxy Glider and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Andros's wrist communicator and Astro Morpher both teleport the wearer, including straight back to the Megaship.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Andros's abilities are the Spiral Saber, telekinesis and the Galaxy Glider. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Andros stays at human height with the Spiral Saber, telekinesis and the Galaxy Glider; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Andros is a male character in Power Rangers In Space, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Andros wears a mostly red Ranger suit and helmet in this Power Rangers In Space form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Andros is past high school by this season, crewing the Astro Megaship full time.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Andros morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Spiral Saber, telekinesis and the Galaxy Glider.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Leo Corbett · Lost Galaxy · Red Galaxy Ranger": {
  "identity": "rangers:Red Ranger|Leo Corbett · Lost Galaxy · Red Galaxy Ranger",
  "continuity": "Power Rangers Lost Galaxy (US live-action television), Leo Corbett as Red Galaxy Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1999_lostgalaxy/rg-leo.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Lost_Galaxy_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Lost_Galaxy)",
    "locator": "Lost Galaxy personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://www.rangercentral.com/database/1999_lostgalaxy/prlg-ar-vehicles.htm",
    "locator": "Vehicles: Jet Jammers entry"
   },
   "s5": {
    "url": "https://powerrangers.fandom.com/wiki/Leo_Corbett",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Leo flies with the team on Jet Jammers, one-person aircraft built for the Galaxy Rangers.",
    "kind": "pilot",
    "src": [
     "s4"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Leo's kit is the Red Transdagger, flame and a Jet Jammer. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Leo fights with the Red Transdagger, flame and a Jet Jammer, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Red Transdagger, flame and a Jet Jammer nor the suit gives Leo command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "yes",
    "why": "Leo is the first Red Ranger with the power of flame, and fire is the element of his Transdagger.",
    "kind": "fire-control",
    "src": [
     "s5"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Leo's attacks come from the Red Transdagger, flame and a Jet Jammer, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Leo's damage comes from the Red Transdagger, flame and a Jet Jammer, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Leo fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Leo meets enemies openly in a bright suit with a roll call, relying on the Red Transdagger, flame and a Jet Jammer and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Leo reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Red Transdagger, flame and a Jet Jammer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Leo's abilities are the Red Transdagger, flame and a Jet Jammer. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Leo stays at human height with the Red Transdagger, flame and a Jet Jammer; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Leo is a male character in Power Rangers Lost Galaxy, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Leo wears a mostly red Ranger suit and helmet in this Power Rangers Lost Galaxy form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Leo is an adult crew member or settler aboard Terra Venture.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Leo morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Red Transdagger, flame and a Jet Jammer.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Carter Grayson · Lightspeed Rescue · Red Lightspeed Rescue Ranger": {
  "identity": "rangers:Red Ranger|Carter Grayson · Lightspeed Rescue · Red Lightspeed Rescue Ranger",
  "continuity": "Power Rangers Lightspeed Rescue (US live-action television), Carter Grayson as Red Lightspeed Rescue Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2000_lightspeedrescue/rg-carter.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Lightspeed_Rescue_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Lightspeed_Rescue)",
    "locator": "Lightspeed Rescue personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Carter pilots the Mobile Armor Vehicle, a one-man aircraft controlled by the Red Ranger himself.",
    "kind": "pilot",
    "src": [
     "s3"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Carter's kit is the Rescue Blaster, the Trans-Armor Cycle and a one-man aircraft. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Carter fights with the Rescue Blaster, the Trans-Armor Cycle and a one-man aircraft, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Rescue Blaster, the Trans-Armor Cycle and a one-man aircraft nor the suit gives Carter command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Carter's attacks come from the Rescue Blaster, the Trans-Armor Cycle and a one-man aircraft; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Carter's attacks come from the Rescue Blaster, the Trans-Armor Cycle and a one-man aircraft, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Carter's damage comes from the Rescue Blaster, the Trans-Armor Cycle and a one-man aircraft, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Carter fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Carter meets enemies openly in a bright suit with a roll call, relying on the Rescue Blaster, the Trans-Armor Cycle and a one-man aircraft and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Carter reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Rescue Blaster, the Trans-Armor Cycle and a one-man aircraft.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Carter's abilities are the Rescue Blaster, the Trans-Armor Cycle and a one-man aircraft. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Carter stays at human height with the Rescue Blaster, the Trans-Armor Cycle and a one-man aircraft; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Carter is a male character in Power Rangers Lightspeed Rescue, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Carter wears a mostly red Ranger suit and helmet in this Power Rangers Lightspeed Rescue form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Carter is an adult recruited for an established rescue career.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Carter morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Rescue Blaster, the Trans-Armor Cycle and a one-man aircraft.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Cole Evans · Wild Force · Red Lion Wild Force Ranger": {
  "identity": "rangers:Red Ranger|Cole Evans · Wild Force · Red Lion Wild Force Ranger",
  "continuity": "Power Rangers Wild Force (US live-action television), Cole Evans as Red Lion Wild Force Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2002_wildforce/rg-cole.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Wild_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Wild_Force)",
    "locator": "Wild Force personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Battlizers",
    "locator": "Battlizer entries by owner"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Cole's Red Savage Warrior armor gives him flight, with wings that fold into the Falcon Shield.",
    "kind": "powered-flight",
    "src": [
     "s4"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Cole's kit is the Red Lion Fang, animal empathy and the winged Red Savage Warrior armor. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Cole's bond with animals is described as empathy with nature and sharp senses, a talk with living creatures and not mind reading.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Red Lion Fang, animal empathy and the winged Red Savage Warrior armor nor the suit gives Cole command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "\"Blazing Fire\" is a claw strike charged with red energy from the Red Lion Fang; the attack is energy and not flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Cole's attacks come from the Red Lion Fang, animal empathy and the winged Red Savage Warrior armor, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Cole's damage comes from the Red Lion Fang, animal empathy and the winged Red Savage Warrior armor, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Cole fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Cole meets enemies openly in a bright suit with a roll call, relying on the Red Lion Fang, animal empathy and the winged Red Savage Warrior armor and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Cole reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Red Lion Fang, animal empathy and the winged Red Savage Warrior armor.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Cole's abilities are the Red Lion Fang, animal empathy and the winged Red Savage Warrior armor. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Cole stays at human height with the Red Lion Fang, animal empathy and the winged Red Savage Warrior armor; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Cole is a male character in Power Rangers Wild Force, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Cole wears a mostly red Ranger suit and helmet in this Power Rangers Wild Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Cole is a grown member of the Animarium team, not a child, a point the cited page supports.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Cole morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Red Lion Fang, animal empathy and the winged Red Savage Warrior armor.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Shane Clarke · Ninja Storm · Red Wind Ranger": {
  "identity": "rangers:Red Ranger|Shane Clarke · Ninja Storm · Red Wind Ranger",
  "continuity": "Power Rangers Ninja Storm (US live-action television), Shane Clarke as Red Wind Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2003_ninjastorm/rg-shane.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Ninja_Storm_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Ninja_Storm)",
    "locator": "Ninja Storm personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Shane_Clarke",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Shane walks on air and flies with the wings of his Tri-Battlized Armor, whose flight mode gives super flying speed.",
    "kind": "powered-flight",
    "src": [
     "s4"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Shane's kit is air techniques, ninja speed, the Hawk Blaster and Battlizer wings. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Shane fights with air techniques, ninja speed, the Hawk Blaster and Battlizer wings, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither air techniques, ninja speed, the Hawk Blaster and Battlizer wings nor the suit gives Shane command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Shane's attacks come from air techniques, ninja speed, the Hawk Blaster and Battlizer wings; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Shane's attacks come from air techniques, ninja speed, the Hawk Blaster and Battlizer wings, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Shane's damage comes from air techniques, ninja speed, the Hawk Blaster and Battlizer wings, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Shane fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Shane's ninja training lets him evade detection by ordinary people, a listed power of his.",
    "kind": "infiltration",
    "src": [
     "s4"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Shane reaches fights on foot, by vehicle or with the team's transport; the personal kit is air techniques, ninja speed, the Hawk Blaster and Battlizer wings.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Shane's abilities are air techniques, ninja speed, the Hawk Blaster and Battlizer wings. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Shane stays at human height with air techniques, ninja speed, the Hawk Blaster and Battlizer wings; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Shane is a male character in Power Rangers Ninja Storm, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Shane wears a mostly red Ranger suit and helmet in this Power Rangers Ninja Storm form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Shane is a young adult at a ninja academy; the show marks Tori, a teammate, turning 18.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Shane morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with air techniques, ninja speed, the Hawk Blaster and Battlizer wings.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Conner McKnight · Dino Thunder · Red Dino Ranger": {
  "identity": "rangers:Red Ranger|Conner McKnight · Dino Thunder · Red Dino Ranger",
  "continuity": "Power Rangers Dino Thunder (US live-action television), Conner McKnight as Red Dino Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2004_dinothunder/rg-conner.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Dino_Thunder_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Dino_Thunder)",
    "locator": "Dino Thunder personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Conner fights on the ground here with super speed, the Tyranno Staff and the Shield of Triumph; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Conner's kit is super speed, the Tyranno Staff and the Shield of Triumph. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Conner fights with super speed, the Tyranno Staff and the Shield of Triumph, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither super speed, the Tyranno Staff and the Shield of Triumph nor the suit gives Conner command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Conner's attacks come from super speed, the Tyranno Staff and the Shield of Triumph; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Conner's attacks come from super speed, the Tyranno Staff and the Shield of Triumph, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Conner's damage comes from super speed, the Tyranno Staff and the Shield of Triumph, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Conner fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Conner meets enemies openly in a bright suit with a roll call, relying on super speed, the Tyranno Staff and the Shield of Triumph and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Conner's Shield of Triumph transports an opponent into another reality, the Triassic Dimension.",
    "kind": "dimensional-transport",
    "src": [
     "s3"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Conner's abilities are super speed, the Tyranno Staff and the Shield of Triumph. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Conner stays at human height with super speed, the Tyranno Staff and the Shield of Triumph; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Conner is a male character in Power Rangers Dino Thunder, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Conner wears a mostly red Ranger suit and helmet in this Power Rangers Dino Thunder form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Conner is a Reefside High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Conner morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with super speed, the Tyranno Staff and the Shield of Triumph.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Jack Landors · S.P.D. · Red S.P.D. Ranger": {
  "identity": "rangers:Red Ranger|Jack Landors · S.P.D. · Red S.P.D. Ranger",
  "continuity": "Power Rangers S.P.D. (US live-action television), Jack Landors as Red S.P.D. Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2005_spd/rg-jack.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_S.P.D._characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(S.P.D.)",
    "locator": "S.P.D. personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Battlizers",
    "locator": "Battlizer entries by owner"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Jack's Battlizer has a Sonic Mode with a jetpack that gives him flying power.",
    "kind": "powered-flight",
    "src": [
     "s4"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Jack's kit is phasing, the Delta Blasters and the S.P.D. Battlizer. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Jack fights with phasing, the Delta Blasters and the S.P.D. Battlizer, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither phasing, the Delta Blasters and the S.P.D. Battlizer nor the suit gives Jack command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "yes",
    "why": "Jack's Battlizer finisher in Sonic Mode is a flaming sword strike from the air.",
    "kind": "fire-weapon",
    "src": [
     "s4"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Jack's attacks come from phasing, the Delta Blasters and the S.P.D. Battlizer, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Jack's damage comes from phasing, the Delta Blasters and the S.P.D. Battlizer, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Jack fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Jack walks through solid matter; he stays in plain sight while phasing, so his gift is entry and defense, not hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Jack reaches fights on foot, by vehicle or with the team's transport; the personal kit is phasing, the Delta Blasters and the S.P.D. Battlizer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Jack's abilities are phasing, the Delta Blasters and the S.P.D. Battlizer. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Jack stays at human height with phasing, the Delta Blasters and the S.P.D. Battlizer; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Jack is a male character in Power Rangers S.P.D., and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Jack wears a mostly red Ranger suit and helmet in this Power Rangers S.P.D. form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Jack is a serving Space Patrol Delta officer; teammate Bridge is 21.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Jack morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with phasing, the Delta Blasters and the S.P.D. Battlizer.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Mystic Ranger": {
  "identity": "rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Mystic Ranger",
  "continuity": "Power Rangers Mystic Force (US live-action television), Nick Russell (Bowen) as Red Mystic Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2006_mysticforce/rg-nick.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Mystic_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Mystic_Force)",
    "locator": "Mystic Force personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Mystic_Force_Spells",
    "locator": "Spell list"
   },
   "s5": {
    "url": "https://powerrangers.fandom.com/wiki/Code_Busters",
    "locator": "Plot: the Rangers take off on their mystic riders"
   },
   "s6": {
    "url": "https://powerrangers.fandom.com/wiki/Nick_Russell",
    "locator": "Powers and abilities section"
   },
   "s7": {
    "url": "https://powerrangers.fandom.com/wiki/Titan_Megazord",
    "locator": "Mystic Phoenix: the Titan form of the Ranger"
   },
   "s8": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Mystic_Force",
    "locator": "Plot: Udonna gathers the five teenagers"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Nick rides a Mystic Racer, a magic broom turned into a fast flying craft, as a personal vehicle.",
    "kind": "mount",
    "src": [
     "s5"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "Nick casts spells with a Mystic Morpher and Magi Staff; the whole suit runs on magic.",
    "kind": "spellcaster",
    "src": [
     "s3"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Nick fights with fire spells, the Magi Staff and a Mystic Racer, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither fire spells, the Magi Staff and a Mystic Racer nor the suit gives Nick command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "yes",
    "why": "Nick wields the power of Fire and sets his staff alight to strengthen it.",
    "kind": "fire-control",
    "src": [
     "s6"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Nick's attacks come from fire spells, the Magi Staff and a Mystic Racer, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Nick's damage comes from fire spells, the Magi Staff and a Mystic Racer, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Nick fights in a morphed armored suit with a morpher and enchanted weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Nick meets enemies openly in a bright suit with a roll call, relying on fire spells, the Magi Staff and a Mystic Racer and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Nick reaches fights on foot, by vehicle or with the team's transport; the personal kit is fire spells, the Magi Staff and a Mystic Racer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "yes",
    "why": "Nick heals the wounded horse Catastros with his magic, a point the cited page supports.",
    "kind": "heals-others",
    "src": [
     "s6"
    ]
   },
   "giants": {
    "decision": "yes",
    "why": "Nick turns himself into the Mystic Phoenix, a giant Titan body of his own, by spell.",
    "kind": "size-change",
    "src": [
     "s7"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Nick is a male character in Power Rangers Mystic Force, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Nick wears a mostly red Ranger suit and helmet in this Power Rangers Mystic Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Nick is one of the five teenagers Udonna recruits, so this is a teenage or younger wearer.",
    "src": [
     "s8"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Nick morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with fire spells, the Magi Staff and a Mystic Racer.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Mystic Legend Warrior": {
  "identity": "rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Mystic Legend Warrior",
  "continuity": "Power Rangers Mystic Force (US live-action television), Nick Russell (Bowen) as Red Mystic Legend Warrior",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2006_mysticforce/rg-nick.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Mystic_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Mystic_Force)",
    "locator": "Mystic Force personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Mystic_Force_Spells",
    "locator": "Spell list"
   },
   "s5": {
    "url": "https://powerrangers.fandom.com/wiki/Code_Busters",
    "locator": "Plot: the Rangers take off on their mystic riders"
   },
   "s6": {
    "url": "https://powerrangers.fandom.com/wiki/Nick_Russell",
    "locator": "Powers and abilities section"
   },
   "s7": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Mystic_Force",
    "locator": "Plot: Udonna gathers the five teenagers"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Nick rides a Mystic Racer, a magic broom turned into a fast flying craft, as a personal vehicle.",
    "kind": "mount",
    "src": [
     "s5"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "Nick casts spells with a Mystic Morpher and Magi Staff; the whole suit runs on magic.",
    "kind": "spellcaster",
    "src": [
     "s3"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Nick fights with fire spells, the Mystic Lion Staff and a Mystic Racer, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither fire spells, the Mystic Lion Staff and a Mystic Racer nor the suit gives Nick command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "yes",
    "why": "Nick wields the power of Fire and sets his staff alight to strengthen it.",
    "kind": "fire-control",
    "src": [
     "s6"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Nick's attacks come from fire spells, the Mystic Lion Staff and a Mystic Racer, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Nick's damage comes from fire spells, the Mystic Lion Staff and a Mystic Racer, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Nick fights in a morphed armored suit with a morpher and enchanted weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Nick meets enemies openly in a bright suit with a roll call, relying on fire spells, the Mystic Lion Staff and a Mystic Racer and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Nick reaches fights on foot, by vehicle or with the team's transport; the personal kit is fire spells, the Mystic Lion Staff and a Mystic Racer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "yes",
    "why": "Nick heals the wounded horse Catastros with his magic, a point the cited page supports.",
    "kind": "heals-others",
    "src": [
     "s6"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Nick's Titan body belongs to the regular Mystic form; the Legend Warrior upgrade is a stronger suit and staff at human size.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Nick is a male character in Power Rangers Mystic Force, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Nick wears a mostly red Ranger suit and helmet in this Power Rangers Mystic Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Nick is one of the five teenagers Udonna recruits, so this is a teenage or younger wearer.",
    "src": [
     "s7"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Nick morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with fire spells, the Mystic Lion Staff and a Mystic Racer.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Dragon Fire Ranger": {
  "identity": "rangers:Red Ranger|Nick Russell (Bowen) · Mystic Force · Red Dragon Fire Ranger",
  "continuity": "Power Rangers Mystic Force (US live-action television), Nick Russell (Bowen) as Red Dragon Fire Ranger",
  "sources": {
   "s1": {
    "url": "https://www.youtube.com/watch?v=xa2rmGOvN6A",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Mystic_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Mystic_Force)",
    "locator": "Mystic Force personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Mystic_Force_Spells",
    "locator": "Spell list"
   },
   "s5": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Battlizers",
    "locator": "Battlizer entries by owner"
   },
   "s6": {
    "url": "https://powerrangers.fandom.com/wiki/Nick_Russell",
    "locator": "Powers and abilities section"
   },
   "s7": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Mystic_Force",
    "locator": "Plot: Udonna gathers the five teenagers"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Nick's bond with Fire Heart gives this form retractable wings and flight.",
    "kind": "powered-flight",
    "src": [
     "s5"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "Nick casts spells with a Mystic Morpher and Magi Staff; the whole suit runs on magic.",
    "kind": "spellcaster",
    "src": [
     "s3"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Nick fights with the dragon staffs, retractable wings and fire, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the dragon staffs, retractable wings and fire nor the suit gives Nick command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "yes",
    "why": "Nick wields the power of Fire and sets his staff alight to strengthen it.",
    "kind": "fire-control",
    "src": [
     "s6"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Nick's attacks come from the dragon staffs, retractable wings and fire, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Nick's damage comes from the dragon staffs, retractable wings and fire, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Nick fights in a morphed armored suit with a morpher and enchanted weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Nick meets enemies openly in a bright suit with a roll call, relying on the dragon staffs, retractable wings and fire and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Nick reaches fights on foot, by vehicle or with the team's transport; the personal kit is the dragon staffs, retractable wings and fire.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "yes",
    "why": "Nick heals the wounded horse Catastros with his magic, a point the cited page supports.",
    "kind": "heals-others",
    "src": [
     "s6"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "This form is Nick in armor joined with the dragon Fire Heart; it keeps his human size, unlike his Titan body.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Nick is a male character in Power Rangers Mystic Force, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Nick wears a mostly red Ranger suit and helmet in this Power Rangers Mystic Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Nick is one of the five teenagers Udonna recruits, so this is a teenage or younger wearer.",
    "src": [
     "s7"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Nick morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the dragon staffs, retractable wings and fire.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Casey Rhodes · Jungle Fury · Red Tiger Ranger": {
  "identity": "rangers:Red Ranger|Casey Rhodes · Jungle Fury · Red Tiger Ranger",
  "continuity": "Power Rangers Jungle Fury (US live-action television), Casey Rhodes as Red Tiger Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2008_junglefury/rg-casey.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Jungle_Fury_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Jungle_Fury)",
    "locator": "Jungle Fury personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Casey fights on the ground here with the Tiger Spirit and Jungle Chucks; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Casey's kit is the Tiger Spirit and Jungle Chucks. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Casey fights with the Tiger Spirit and Jungle Chucks, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Tiger Spirit and Jungle Chucks nor the suit gives Casey command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Casey's attacks come from the Tiger Spirit and Jungle Chucks; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Casey's attacks come from the Tiger Spirit and Jungle Chucks, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "Casey's Battle Claws charge up with electricity for a powerful punch.",
    "kind": "electric-weapon",
    "src": [
     "s3"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Casey fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Casey meets enemies openly in a bright suit with a roll call, relying on the Tiger Spirit and Jungle Chucks and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Casey reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Tiger Spirit and Jungle Chucks.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Casey's abilities are the Tiger Spirit and Jungle Chucks. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Casey stays at human height with the Tiger Spirit and Jungle Chucks; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Casey is a male character in Power Rangers Jungle Fury, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Casey wears a mostly red Ranger suit and helmet in this Power Rangers Jungle Fury form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Casey is an adult martial artist of the Order of the Claw; Casey and Lily are 18.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Casey morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Tiger Spirit and Jungle Chucks.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Casey Rhodes · Jungle Fury · Jungle Master Red Ranger": {
  "identity": "rangers:Red Ranger|Casey Rhodes · Jungle Fury · Jungle Master Red Ranger",
  "continuity": "Power Rangers Jungle Fury (US live-action television), Casey Rhodes as Jungle Master Red Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2008_junglefury/rg-casey.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Jungle_Fury_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Jungle_Fury)",
    "locator": "Jungle Fury personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Casey's Jungle Master jets push short dashes across the battlefield, with a brief hover at most, so this is a ground-fighting upgrade.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Casey's kit is the Tiger Spirit, Claw Boosters and propulsion jets. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Casey fights with the Tiger Spirit, Claw Boosters and propulsion jets, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Tiger Spirit, Claw Boosters and propulsion jets nor the suit gives Casey command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Casey's attacks come from the Tiger Spirit, Claw Boosters and propulsion jets; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Casey's attacks come from the Tiger Spirit, Claw Boosters and propulsion jets, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Casey trades the electric Battle Claws for Claw Boosters in Jungle Master Mode, held at nearly all times and driven by animal spirit.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Casey fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Casey meets enemies openly in a bright suit with a roll call, relying on the Tiger Spirit, Claw Boosters and propulsion jets and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Casey reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Tiger Spirit, Claw Boosters and propulsion jets.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Casey's abilities are the Tiger Spirit, Claw Boosters and propulsion jets. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Casey stays at human height with the Tiger Spirit, Claw Boosters and propulsion jets; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Casey is a male character in Power Rangers Jungle Fury, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Casey wears a mostly red Ranger suit and helmet in this Power Rangers Jungle Fury form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Casey is an adult martial artist of the Order of the Claw; Casey and Lily are 18.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Casey morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Tiger Spirit, Claw Boosters and propulsion jets.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Scott Truman · RPM · Ranger Red": {
  "identity": "rangers:Red Ranger|Scott Truman · RPM · Ranger Red",
  "continuity": "Power Rangers RPM (US live-action television), Scott Truman as Ranger Red",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2009_rpm/rg-scott.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(RPM)",
    "locator": "RPM personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_RPM",
    "locator": "Characters and episode summaries"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Scott is a trained Air Force pilot, the career he brings to the team.",
    "kind": "pilot",
    "src": [
     "s3"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Scott's kit is Air Force training and the Nitro Blaster. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Scott fights with Air Force training and the Nitro Blaster, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither Air Force training and the Nitro Blaster nor the suit gives Scott command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Scott's attacks come from Air Force training and the Nitro Blaster; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Scott's attacks come from Air Force training and the Nitro Blaster, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Scott's damage comes from Air Force training and the Nitro Blaster, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Scott fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Scott meets enemies openly in a bright suit with a roll call, relying on Air Force training and the Nitro Blaster and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Scott reaches fights on foot, by vehicle or with the team's transport; the personal kit is Air Force training and the Nitro Blaster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Scott's abilities are Air Force training and the Nitro Blaster. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Scott stays at human height with Air Force training and the Nitro Blaster; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Scott is a male character in Power Rangers RPM, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Scott wears a mostly red Ranger suit and helmet in this Power Rangers RPM form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Scott is an adult survivor serving the Corinth military project.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Scott morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with Air Force training and the Nitro Blaster.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Jayden Shiba · Samurai · Red Samurai Ranger": {
  "identity": "rangers:Red Ranger|Jayden Shiba · Samurai · Red Samurai Ranger",
  "continuity": "Power Rangers Samurai (US live-action television), Jayden Shiba as Red Samurai Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2011_samurai/rg-jayden.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Samurai_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Samurai)",
    "locator": "Samurai personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Jayden fights on the ground here with fire Symbol Power and the Fire Smasher; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Jayden's kit is fire Symbol Power and the Fire Smasher. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Jayden fights with fire Symbol Power and the Fire Smasher, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither fire Symbol Power and the Fire Smasher nor the suit gives Jayden command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "yes",
    "why": "Jayden is the Samurai of Fire and strikes with flame through the Fire Smasher.",
    "kind": "fire-control",
    "src": [
     "s2"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Jayden's attacks come from fire Symbol Power and the Fire Smasher, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Jayden's damage comes from fire Symbol Power and the Fire Smasher, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Jayden fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Jayden meets enemies openly in a bright suit with a roll call, relying on fire Symbol Power and the Fire Smasher and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Jayden draws a teleportation symbol to save the team in Super Samurai.",
    "kind": "self-teleport",
    "src": [
     "s4"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Jayden's abilities are fire Symbol Power and the Fire Smasher. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Jayden stays at human height with fire Symbol Power and the Fire Smasher; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Jayden is a male character in Power Rangers Samurai, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Jayden wears a mostly red Ranger suit and helmet in this Power Rangers Samurai form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Jayden is presented as a trained young adult who left home to serve as a samurai.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Jayden morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with fire Symbol Power and the Fire Smasher.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Lauren Shiba · Samurai · Red Samurai Ranger": {
  "identity": "rangers:Red Ranger|Lauren Shiba · Samurai · Red Samurai Ranger",
  "continuity": "Power Rangers Samurai (US live-action television), Lauren Shiba as Red Samurai Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2011_samurai/rg-lauren.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Samurai_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Samurai)",
    "locator": "Samurai personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Lauren fights on the ground here with fire Symbol Power and the Sealing Symbol; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Lauren's kit is fire Symbol Power and the Sealing Symbol. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Lauren fights with fire Symbol Power and the Sealing Symbol, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither fire Symbol Power and the Sealing Symbol nor the suit gives Lauren command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "yes",
    "why": "Lauren has even greater fire Symbol Power than Jayden, as the true Shiba head.",
    "kind": "fire-control",
    "src": [
     "s2"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Lauren's attacks come from fire Symbol Power and the Sealing Symbol, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Lauren's damage comes from fire Symbol Power and the Sealing Symbol, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Lauren fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Lauren meets enemies openly in a bright suit with a roll call, relying on fire Symbol Power and the Sealing Symbol and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Lauren reaches fights on foot, by vehicle or with the team's transport; the personal kit is fire Symbol Power and the Sealing Symbol.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Lauren's abilities are fire Symbol Power and the Sealing Symbol. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Lauren stays at human height with fire Symbol Power and the Sealing Symbol; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Lauren is a woman, played by an actress in Power Rangers Samurai.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Lauren wears a mostly red Ranger suit and helmet in this Power Rangers Samurai form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Lauren is presented as a trained young adult who left home to serve as a samurai.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Lauren morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with fire Symbol Power and the Sealing Symbol.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Troy Burrows · Megaforce · Megaforce Red Ranger": {
  "identity": "rangers:Red Ranger|Troy Burrows · Megaforce · Megaforce Red Ranger",
  "continuity": "Power Rangers Megaforce (US live-action television), Troy Burrows as Megaforce Red Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2013_megaforce/rg-troy.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Power_Cards",
    "locator": "Megaforce Power Card list by Ranger"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Megaforce",
    "locator": "Plot: Gosei recruits five teenagers"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Troy fights on the ground here with sword skill, the Dragon Sword and sky Power Cards; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Troy's kit is sword skill, the Dragon Sword and sky Power Cards. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Troy fights with sword skill, the Dragon Sword and sky Power Cards, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither sword skill, the Dragon Sword and sky Power Cards nor the suit gives Troy command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Troy's attacks come from sword skill, the Dragon Sword and sky Power Cards; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Troy's attacks come from sword skill, the Dragon Sword and sky Power Cards, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "Troy's Lightning Strike card summons a storm cloud that launches lightning bolts.",
    "kind": "electric-control",
    "src": [
     "s2"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Troy fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Troy meets enemies openly in a bright suit with a roll call, relying on sword skill, the Dragon Sword and sky Power Cards and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Troy reaches fights on foot, by vehicle or with the team's transport; the personal kit is sword skill, the Dragon Sword and sky Power Cards.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Troy's abilities are sword skill, the Dragon Sword and sky Power Cards. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Troy stays at human height with sword skill, the Dragon Sword and sky Power Cards; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Troy is a male character in Power Rangers Megaforce, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Troy wears a mostly red Ranger suit and helmet in this Power Rangers Megaforce form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Troy is one of the five teenagers Gosei recruits, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Troy morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with sword skill, the Dragon Sword and sky Power Cards.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Troy Burrows · Super Megaforce · Super Megaforce Red Ranger": {
  "identity": "rangers:Red Ranger|Troy Burrows · Super Megaforce · Super Megaforce Red Ranger",
  "continuity": "Power Rangers Super Megaforce (US live-action television), Troy Burrows as Super Megaforce Red Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2014_supermegaforce/rg-troy.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Megaforce",
    "locator": "Super Megaforce: Legendary transformations"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Power_Cards",
    "locator": "Megaforce Power Card list by Ranger"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Troy fights on the ground here with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Troy's kit is the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Troy fights with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys nor the suit gives Troy command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Troy's attacks come from the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Troy's attacks come from the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Troy's damage comes from the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Troy fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Troy meets enemies openly in a bright suit with a roll call, relying on the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Troy reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Troy's abilities are the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Troy stays at human height with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Troy is a male character in Power Rangers Super Megaforce, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Troy wears a mostly red Ranger suit and helmet in this Power Rangers Super Megaforce form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Troy is the same teenager Gosei recruited, later in the same story, so this is a teenage or younger wearer.",
    "src": [
     "s2"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Troy morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Tyler Navarro · Dino Charge · Dino Charge Red Ranger": {
  "identity": "rangers:Red Ranger|Tyler Navarro · Dino Charge · Dino Charge Red Ranger",
  "continuity": "Power Rangers Dino Charge (US live-action television), Tyler Navarro as Dino Charge Red Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2015_dinocharge/rg-tyler.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Dino_Charge)",
    "locator": "Dino Charge personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Dino_Charge",
    "locator": "Characters section"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Tyler fights on the ground here with the T-Rex Smasher and the armored T-Rex Super Charge Mode; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Tyler's kit is the T-Rex Smasher and the armored T-Rex Super Charge Mode. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Tyler fights with the T-Rex Smasher and the armored T-Rex Super Charge Mode, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the T-Rex Smasher and the armored T-Rex Super Charge Mode nor the suit gives Tyler command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Tyler's attacks come from the T-Rex Smasher and the armored T-Rex Super Charge Mode; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Tyler's attacks come from the T-Rex Smasher and the armored T-Rex Super Charge Mode, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Tyler's damage comes from the T-Rex Smasher and the armored T-Rex Super Charge Mode, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Tyler fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Tyler meets enemies openly in a bright suit with a roll call, relying on the T-Rex Smasher and the armored T-Rex Super Charge Mode and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Tyler reaches fights on foot, by vehicle or with the team's transport; the personal kit is the T-Rex Smasher and the armored T-Rex Super Charge Mode.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Tyler's abilities are the T-Rex Smasher and the armored T-Rex Super Charge Mode. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Tyler stays at human height with the T-Rex Smasher and the armored T-Rex Super Charge Mode; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Tyler is a male character in Power Rangers Dino Charge, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Tyler wears a mostly red Ranger suit and helmet in this Power Rangers Dino Charge form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Tyler is introduced as an adventurous teen searching for his missing father.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Tyler morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the T-Rex Smasher and the armored T-Rex Super Charge Mode.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Brody Romero · Ninja Steel · Red Ninja Steel Ranger": {
  "identity": "rangers:Red Ranger|Brody Romero · Ninja Steel · Red Ninja Steel Ranger",
  "continuity": "Power Rangers Ninja Steel (US live-action television), Brody Romero as Red Ninja Steel Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2017_ninjasteel/rg-brody.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://www.rangercentral.com/database/2017_ninjasteel/ar-powerstars.php",
    "locator": "Ninja Power Star list and effects"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Power_Rangers_Ninja_Steel",
    "locator": "Series overview: a new team of teenage Rangers"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Battlizers",
    "locator": "Battlizer entries by owner"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Brody fights on the ground here with the Ninja Star Blade and Lion Fire Armor; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Brody's kit is the Ninja Star Blade and Lion Fire Armor. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Brody fights with the Ninja Star Blade and Lion Fire Armor, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Ninja Star Blade and Lion Fire Armor nor the suit gives Brody command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "yes",
    "why": "Brody's Lion Fire Armor attacks with flame, including the Flame Strike.",
    "kind": "fire-weapon",
    "src": [
     "s4"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Brody's attacks come from the Ninja Star Blade and Lion Fire Armor, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Brody's damage comes from the Ninja Star Blade and Lion Fire Armor, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Brody fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Brody meets enemies openly in a bright suit with a roll call, relying on the Ninja Star Blade and Lion Fire Armor and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Brody reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Ninja Star Blade and Lion Fire Armor.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Brody's abilities are the Ninja Star Blade and Lion Fire Armor. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Brody stays at human height with the Ninja Star Blade and Lion Fire Armor; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Brody is a male character in Power Rangers Ninja Steel, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Brody wears a mostly red Ranger suit and helmet in this Power Rangers Ninja Steel form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Brody is part of the show's team of teenage Rangers, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Brody morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Ninja Star Blade and Lion Fire Armor.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Zayto · Dino Fury · Dino Fury Red Ranger": {
  "identity": "rangers:Red Ranger|Zayto · Dino Fury · Dino Fury Red Ranger",
  "continuity": "Power Rangers Dino Fury (US live-action television), Zayto as Dino Fury Red Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2021_dinofury/rg-zayto.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://www.rangercentral.com/database/2021_dinofury/ar-keys.php",
    "locator": "Dino Fury Key list and effects"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Dino_Fury",
    "locator": "Characters section"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Zayto",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Zayto fights on the ground here with telepathy by touch, sword mastery and Battle Armor keys; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Zayto's kit is telepathy by touch, sword mastery and Battle Armor keys. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "yes",
    "why": "Zayto reads minds by touch and shares his memories the same way.",
    "kind": "telepathy",
    "src": [
     "s4"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither telepathy by touch, sword mastery and Battle Armor keys nor the suit gives Zayto command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "yes",
    "why": "Zayto uses fire-based attacks in Blazing Battle Armor, unlocked with the Blazing Dino Key.",
    "kind": "fire-weapon",
    "src": [
     "s4"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Zayto's attacks come from telepathy by touch, sword mastery and Battle Armor keys, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Zayto's damage comes from telepathy by touch, sword mastery and Battle Armor keys, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Zayto fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Zayto meets enemies openly in a bright suit with a roll call, relying on telepathy by touch, sword mastery and Battle Armor keys and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Zayto teleports himself and other people during the series, a point the cited page supports.",
    "kind": "self-teleport",
    "src": [
     "s4"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Zayto's abilities are telepathy by touch, sword mastery and Battle Armor keys. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Zayto stays at human height with telepathy by touch, sword mastery and Battle Armor keys; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Zayto is a male character in Power Rangers Dino Fury, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Zayto wears a mostly red Ranger suit and helmet in this Power Rangers Dino Fury form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Zayto is a Rafkonian knight who fought 65 million years ago, not a child or teenager.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Zayto morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with telepathy by touch, sword mastery and Battle Armor keys.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Amelia Jones · Cosmic Fury · Cosmic Fury Red Ranger": {
  "identity": "rangers:Red Ranger|Amelia Jones · Cosmic Fury · Cosmic Fury Red Ranger",
  "continuity": "Power Rangers Cosmic Fury (US live-action television), Amelia Jones as Cosmic Fury Red Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2023_cosmicfury/rg-amelia.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Cosmic_Fury",
    "locator": "Characters and episode summaries"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Dino_Fury_Keys",
    "locator": "Electro, Blazing and Freeze Key entries"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Amelia fights on the ground here with the Ankylo Hammer; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Amelia's kit is the Ankylo Hammer. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Amelia fights with the Ankylo Hammer, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Ankylo Hammer nor the suit gives Amelia command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Amelia's attacks come from the Ankylo Hammer; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Amelia's attacks come from the Ankylo Hammer, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Amelia's damage comes from the Ankylo Hammer, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Amelia fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Amelia meets enemies openly in a bright suit with a roll call, relying on the Ankylo Hammer and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Amelia reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Ankylo Hammer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Amelia's abilities are the Ankylo Hammer. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Amelia stays at human height with the Ankylo Hammer; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Amelia is a woman, played by an actress in Power Rangers Cosmic Fury.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Amelia wears a mostly red Ranger suit and helmet in this Power Rangers Cosmic Fury form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Amelia is a grown veteran by this later season, fighting off-world full time.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Amelia morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Ankylo Hammer.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Wes Collins · Time Force · Red Ranger": {
  "identity": "rangers:Red Ranger|Wes Collins · Time Force · Red Ranger",
  "continuity": "Power Rangers Time Force (US live-action television), Wes Collins as Red Ranger",
  "sources": {
   "s1": {
    "url": "https://comicvine.gamespot.com/power-rangers/4060-46181/",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Time_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Time_Force)",
    "locator": "Time Force personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Battlizers",
    "locator": "Battlizer entries by owner"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Wes has fire-patterned wings in his Battle Warrior armor and is sent the Strata Cycle, a craft with supersonic flight.",
    "kind": "powered-flight",
    "src": [
     "s3"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Wes's kit is the Chrono Sabers and the winged Red Battle Warrior armor. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Wes fights with the Chrono Sabers and the winged Red Battle Warrior armor, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Chrono Sabers and the winged Red Battle Warrior armor nor the suit gives Wes command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "yes",
    "why": "Wes's Red Battle Warrior armor wields the Battle Fire Saber, which finishes enemies with a flaming circle.",
    "kind": "fire-weapon",
    "src": [
     "s4"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Wes's attacks come from the Chrono Sabers and the winged Red Battle Warrior armor, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Wes's damage comes from the Chrono Sabers and the winged Red Battle Warrior armor, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Wes fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Wes meets enemies openly in a bright suit with a roll call, relying on the Chrono Sabers and the winged Red Battle Warrior armor and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Wes reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Chrono Sabers and the winged Red Battle Warrior armor.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Wes's abilities are the Chrono Sabers and the winged Red Battle Warrior armor. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Wes stays at human height with the Chrono Sabers and the winged Red Battle Warrior armor; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Wes is a male character in Power Rangers Time Force, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Wes wears a mostly red Ranger suit and helmet in this Power Rangers Time Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Wes is a working adult, not a child or a school student, a point the cited page supports.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Wes morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Chrono Sabers and the winged Red Battle Warrior armor.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Eric Myers · Quantum Ranger · Red Ranger": {
  "identity": "rangers:Red Ranger|Eric Myers · Quantum Ranger · Red Ranger",
  "continuity": "Power Rangers Quantum Ranger (US live-action television), Eric Myers as Red Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2001_timeforce/rg-eric.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Time_Force)",
    "locator": "Time Force personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Eric_Myers",
    "locator": "Quantum Megabattle Armor and weapons"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Eric's Quantum Megabattle Armor has wings that let him fly, used in Time Force episodes 20, 27 and 33.",
    "kind": "powered-flight",
    "src": [
     "s3"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Eric's kit is the Quantum Defender and the winged Quantum Megabattle Armor. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Eric fights with the Quantum Defender and the winged Quantum Megabattle Armor, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Quantum Defender and the winged Quantum Megabattle Armor nor the suit gives Eric command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Eric's attacks come from the Quantum Defender and the winged Quantum Megabattle Armor; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Eric's \"Freeze Strike\" is a slash with blue energy from the Quantum Defender; it destroys its target instead of icing it.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Eric's damage comes from the Quantum Defender and the winged Quantum Megabattle Armor, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Eric fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Eric meets enemies openly in a bright suit with a roll call, relying on the Quantum Defender and the winged Quantum Megabattle Armor and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Eric reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Quantum Defender and the winged Quantum Megabattle Armor.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Eric's abilities are the Quantum Defender and the winged Quantum Megabattle Armor. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Eric stays at human height with the Quantum Defender and the winged Quantum Megabattle Armor; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Eric is a male character in Power Rangers Quantum Ranger, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Eric wears a mostly red Ranger suit and helmet in this Power Rangers Quantum Ranger form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Eric is an adult Silver Guardians commander, a point the cited page supports.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Eric morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Quantum Defender and the winged Quantum Megabattle Armor.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Devon Daniels · Beast Morphers · Red Ranger": {
  "identity": "rangers:Red Ranger|Devon Daniels · Beast Morphers · Red Ranger",
  "continuity": "Power Rangers Beast Morphers (US live-action television), Devon Daniels as Red Ranger",
  "sources": {
   "s1": {
    "url": "https://morphinlegacy.com/legacy-database/the-seasons/the-hasbro-era-2/beast-morphers/the-rangers/",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Beast_Morphers)",
    "locator": "Beast Morphers personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Beast_Morphers",
    "locator": "Episode 1 summary"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Devon fights on the ground here with cheetah speed and the Red Fury armor; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Devon's kit is cheetah speed and the Red Fury armor. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Devon fights with cheetah speed and the Red Fury armor, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither cheetah speed and the Red Fury armor nor the suit gives Devon command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Devon's attacks come from cheetah speed and the Red Fury armor; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Devon's attacks come from cheetah speed and the Red Fury armor, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Devon's damage comes from cheetah speed and the Red Fury armor, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Devon fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Devon meets enemies openly in a bright suit with a roll call, relying on cheetah speed and the Red Fury armor and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Devon reaches fights on foot, by vehicle or with the team's transport; the personal kit is cheetah speed and the Red Fury armor.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Devon's abilities are cheetah speed and the Red Fury armor. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Devon stays at human height with cheetah speed and the Red Fury armor; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Devon is a male character in Power Rangers Beast Morphers, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Devon wears a mostly red Ranger suit and helmet in this Power Rangers Beast Morphers form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Devon is one of the three teenage cadets Grid Battleforce selects, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Devon morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with cheetah speed and the Red Fury armor.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Andros · In Space Battlizer · Red Ranger": {
  "identity": "rangers:Red Ranger|Andros · In Space Battlizer · Red Ranger",
  "continuity": "Power Rangers In Space Battlizer (US live-action television), Andros as Red Ranger",
  "sources": {
   "s1": {
    "url": "https://www.youtube.com/watch?v=KlXiXX9Vk1w",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(In_Space)",
    "locator": "In Space personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Andros",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Andros rides a personal Galaxy Glider, a jetboard that flies through space and leaves both arms free to fight.",
    "kind": "mount",
    "src": [
     "s2"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Andros's kit is the Spiral Saber, telekinesis and the Galaxy Glider. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "yes",
    "why": "Andros moves objects with his mind, a telekinetic gift he has with or without the suit.",
    "kind": "telekinesis",
    "src": [
     "s4"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Spiral Saber, telekinesis and the Galaxy Glider nor the suit gives Andros command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Andros's attacks come from the Spiral Saber, telekinesis and the Galaxy Glider; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Andros's attacks come from the Spiral Saber, telekinesis and the Galaxy Glider, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Andros's damage comes from the Spiral Saber, telekinesis and the Galaxy Glider, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Andros fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Andros meets enemies openly in a bright suit with a roll call, relying on the Spiral Saber, telekinesis and the Galaxy Glider and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Andros's wrist communicator and Astro Morpher both teleport the wearer, including straight back to the Megaship.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Andros's abilities are the Spiral Saber, telekinesis and the Galaxy Glider. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Andros stays at human height with the Spiral Saber, telekinesis and the Galaxy Glider; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Andros is a male character in Power Rangers In Space Battlizer, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Andros wears a mostly red Ranger suit and helmet in this Power Rangers In Space Battlizer form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Andros is past high school by this season, crewing the Astro Megaship full time.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Andros morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Spiral Saber, telekinesis and the Galaxy Glider.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Charlie · S.P.D. A-Squad · Red Ranger": {
  "identity": "rangers:Red Ranger|Charlie · S.P.D. A-Squad · Red Ranger",
  "continuity": "Power Rangers S.P.D. A-Squad (US live-action television), Charlie as Red Ranger",
  "sources": {
   "s1": {
    "url": "https://morphinlegacy.com/legacy-database/the-seasons/the-disney-era/xiii-s-p-d/xiii-villains/charlie-red-a-squad-ranger/",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_S.P.D._characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(S.P.D.)",
    "locator": "S.P.D. personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Charlie fights on the ground here with the SPD Enforcer weapon and A-Squad combat training; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Charlie's kit is the SPD Enforcer weapon and A-Squad combat training. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Charlie fights with the SPD Enforcer weapon and A-Squad combat training, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the SPD Enforcer weapon and A-Squad combat training nor the suit gives Charlie command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Charlie's attacks come from the SPD Enforcer weapon and A-Squad combat training; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Charlie's attacks come from the SPD Enforcer weapon and A-Squad combat training, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Charlie's damage comes from the SPD Enforcer weapon and A-Squad combat training, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Charlie fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Charlie meets enemies openly in a bright suit with a roll call, relying on the SPD Enforcer weapon and A-Squad combat training and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Charlie reaches fights on foot, by vehicle or with the team's transport; the personal kit is the SPD Enforcer weapon and A-Squad combat training.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Charlie's abilities are the SPD Enforcer weapon and A-Squad combat training. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Charlie stays at human height with the SPD Enforcer weapon and A-Squad combat training; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Charlie is a woman, played by an actress in Power Rangers S.P.D. A-Squad.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Charlie wears a mostly red Ranger suit and helmet in this Power Rangers S.P.D. A-Squad form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Charlie is a serving Space Patrol Delta officer; teammate Bridge is 21.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Charlie morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the SPD Enforcer weapon and A-Squad combat training.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Hunter Bradley · Ninja Storm Crimson · Red Ranger": {
  "identity": "rangers:Red Ranger|Hunter Bradley · Ninja Storm Crimson · Red Ranger",
  "continuity": "Power Rangers Ninja Storm Crimson (US live-action television), Hunter Bradley as Red Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2003_ninjastorm/rg-hunter.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Ninja_Storm_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Ninja_Storm)",
    "locator": "Ninja Storm personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Tori_Hanson",
    "locator": "Powers: stealth shared by Ninja Storm Rangers"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Hunter rides the Ninja Glider Cycle, a motorbike that converts into a rocket-powered glider with lasers.",
    "kind": "mount",
    "src": [
     "s3"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Hunter's kit is the Crimson Blaster, the Thunder Staff and the Ninja Glider Cycle. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Hunter fights with the Crimson Blaster, the Thunder Staff and the Ninja Glider Cycle, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Crimson Blaster, the Thunder Staff and the Ninja Glider Cycle nor the suit gives Hunter command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Hunter's attacks come from the Crimson Blaster, the Thunder Staff and the Ninja Glider Cycle; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Hunter's attacks come from the Crimson Blaster, the Thunder Staff and the Ninja Glider Cycle, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "\"Power of Thunder\" is Hunter's roll call; his Crimson Blaster fires energy bursts, while the electrifying grappler belongs to Blake.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Hunter fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Hunter shares the ninja stealth that lets the Ninja Storm Rangers evade detection by normal people.",
    "kind": "infiltration",
    "src": [
     "s4"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Hunter reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Crimson Blaster, the Thunder Staff and the Ninja Glider Cycle.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Hunter's abilities are the Crimson Blaster, the Thunder Staff and the Ninja Glider Cycle. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Hunter stays at human height with the Crimson Blaster, the Thunder Staff and the Ninja Glider Cycle; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Hunter is a male character in Power Rangers Ninja Storm Crimson, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Hunter wears a mostly red Ranger suit and helmet in this Power Rangers Ninja Storm Crimson form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Hunter is a young adult at a ninja academy; the show marks Tori, a teammate, turning 18.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Hunter morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with the Crimson Blaster, the Thunder Staff and the Ninja Glider Cycle.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Mack Hartford · Operation Overdrive · Red Ranger": {
  "identity": "rangers:Red Ranger|Mack Hartford · Operation Overdrive · Red Ranger",
  "continuity": "Power Rangers Operation Overdrive (US live-action television), Mack Hartford as Red Ranger",
  "sources": {
   "s1": {
    "url": "https://morphinlegacy.com/legacy-database/the-seasons/the-disney-era/xv-operation-overdrive/xv-rangers/mackenzie-mack-hartford-red-overdrive-ranger/",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Operation_Overdrive_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Operation_Overdrive)",
    "locator": "Operation Overdrive personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Mack fights on the ground here with android strength, the Drive Lance and the Sentinel armor; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Mack's kit is android strength, the Drive Lance and the Sentinel armor. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Mack fights with android strength, the Drive Lance and the Sentinel armor, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither android strength, the Drive Lance and the Sentinel armor nor the suit gives Mack command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Mack's attacks come from android strength, the Drive Lance and the Sentinel armor; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Mack's attacks come from android strength, the Drive Lance and the Sentinel armor, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Mack's damage comes from android strength, the Drive Lance and the Sentinel armor, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Mack fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Mack meets enemies openly in a bright suit with a roll call, relying on android strength, the Drive Lance and the Sentinel armor and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Mack reaches fights on foot, by vehicle or with the team's transport; the personal kit is android strength, the Drive Lance and the Sentinel armor.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Mack's abilities are android strength, the Drive Lance and the Sentinel armor. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Mack stays at human height with android strength, the Drive Lance and the Sentinel armor; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Mack is a male character in Power Rangers Operation Overdrive, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Mack wears a mostly red Ranger suit and helmet in this Power Rangers Operation Overdrive form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Mack is recruited for an existing professional specialty, not a child character.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Mack morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with android strength, the Drive Lance and the Sentinel armor.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Red Ranger|Sky Tate · S.P.D. Red · Red Ranger": {
  "identity": "rangers:Red Ranger|Sky Tate · S.P.D. Red · Red Ranger",
  "continuity": "Power Rangers S.P.D. Red (US live-action television), Sky Tate as Red Ranger",
  "sources": {
   "s1": {
    "url": "https://morphinlegacy.com/legacy-database/the-seasons/the-disney-era/xiii-s-p-d/xiii-rangers/bridge-carson-green-spd-ranger/",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_S.P.D._characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(S.P.D.)",
    "locator": "S.P.D. personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Battlizers",
    "locator": "Battlizer entries by owner"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Sky inherits the Red Ranger's Battlizer, whose Sonic Mode jetpack gives the user flying power.",
    "kind": "powered-flight",
    "src": [
     "s4"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Sky's kit is force fields and the S.P.D. Battlizer. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Sky fights with force fields and the S.P.D. Battlizer, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither force fields and the S.P.D. Battlizer nor the suit gives Sky command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "yes",
    "why": "Sky's Battlizer finisher as Red Ranger is a flaming sword strike in Sonic Mode.",
    "kind": "fire-weapon",
    "src": [
     "s4"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Sky's attacks come from force fields and the S.P.D. Battlizer, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Sky's damage comes from force fields and the S.P.D. Battlizer, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Sky fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Sky meets enemies openly in a bright suit with a roll call, relying on force fields and the S.P.D. Battlizer and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Sky reaches fights on foot, by vehicle or with the team's transport; the personal kit is force fields and the S.P.D. Battlizer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Sky's abilities are force fields and the S.P.D. Battlizer. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Sky stays at human height with force fields and the S.P.D. Battlizer; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Sky is a male character in Power Rangers S.P.D. Red, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "Sky wears a mostly red Ranger suit and helmet in this Power Rangers S.P.D. Red form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Sky is a serving Space Patrol Delta officer; teammate Bridge is 21.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Sky morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Red Ranger mantle, with force fields and the S.P.D. Battlizer.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Billy Cranston · Mighty Morphin · Blue Ninja Ranger": {
  "identity": "rangers:Blue Ranger|Billy Cranston · Mighty Morphin · Blue Ninja Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Billy Cranston as Blue Ninja Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-billy.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Ninja_Rangers_(MMPR)",
    "locator": "Ninja powers list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Billy fights on the ground here with the ninja robes: cloning, smokescreens, high leaps and super speed; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Billy's kit is the ninja robes: cloning, smokescreens, high leaps and super speed. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Billy fights with the ninja robes: cloning, smokescreens, high leaps and super speed, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the ninja robes: cloning, smokescreens, high leaps and super speed nor the suit gives Billy command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Billy's attacks come from the ninja robes: cloning, smokescreens, high leaps and super speed; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Billy's attacks come from the ninja robes: cloning, smokescreens, high leaps and super speed, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Billy's damage comes from the ninja robes: cloning, smokescreens, high leaps and super speed, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Billy fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Billy attacks from underground, vanishes behind smokescreens and strikes by surprise, a listed skill of the ninja form.",
    "kind": "infiltration",
    "src": [
     "s3"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Billy teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Billy's abilities are the ninja robes: cloning, smokescreens, high leaps and super speed. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Billy stays at human height with the ninja robes: cloning, smokescreens, high leaps and super speed; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Billy is a male character in Power Rangers Mighty Morphin, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Billy's suit is blue, not red, from helmet to boots in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Billy is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Billy morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with the ninja robes: cloning, smokescreens, high leaps and super speed.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Cestro · Alien Rangers · Blue Aquitar Ranger": {
  "identity": "rangers:Blue Ranger|Cestro · Alien Rangers · Blue Aquitar Ranger",
  "continuity": "Power Rangers Alien Rangers (US live-action television), Cestro as Blue Aquitar Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1996_alienrangers/rg-cestro.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Alien_Rangers_of_Aquitar",
    "locator": "Team overview"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Cestro",
    "locator": "Powers: hydrokinesis"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Cestro fights on the ground here with a sword, water power and technical genius; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Cestro's kit is a sword, water power and technical genius. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "yes",
    "why": "Cestro directs a personal Battle Borg by telepathy, using the mind alone.",
    "kind": "telepathy",
    "src": [
     "s2"
    ]
   },
   "aquatic": {
    "decision": "yes",
    "why": "Cestro is an Aquitian: the team lives by water and can manipulate water close to them.",
    "kind": "water-control",
    "src": [
     "s3"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Cestro's attacks come from a sword, water power and technical genius; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Cestro's attacks come from a sword, water power and technical genius, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Cestro's damage comes from a sword, water power and technical genius, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Cestro fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Cestro meets enemies openly in a bright suit with a roll call, relying on a sword, water power and technical genius and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Cestro beams between Aquitar, the Command Center and the battlefield, as every Zordon-era team does.",
    "kind": "self-teleport",
    "src": [
     "s4"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Cestro's abilities are a sword, water power and technical genius. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Cestro stays at human height with a sword, water power and technical genius; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Cestro is a male character in Power Rangers Alien Rangers, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Cestro's suit is blue, not red, from helmet to boots in this Power Rangers Alien Rangers form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Cestro is an experienced adult Ranger from Aquitar who covers for the child-aged Earth team.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Cestro morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with a sword, water power and technical genius.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Rocky DeSantos · Zeo · Zeo Ranger III - Blue": {
  "identity": "rangers:Blue Ranger|Rocky DeSantos · Zeo · Zeo Ranger III - Blue",
  "continuity": "Power Rangers Zeo (US live-action television), Rocky DeSantos as Zeo Ranger III - Blue",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1996_zeo/rg-rocky.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Rocky fights on the ground here with the Zeo III Power Axes; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Rocky's kit is the Zeo III Power Axes. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Rocky fights with the Zeo III Power Axes, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Zeo III Power Axes nor the suit gives Rocky command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Rocky's attacks come from the Zeo III Power Axes; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Rocky's attacks come from the Zeo III Power Axes, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Rocky's damage comes from the Zeo III Power Axes, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Rocky fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Rocky meets enemies openly in a bright suit with a roll call, relying on the Zeo III Power Axes and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Rocky teleports between the Power Chamber and the fight by communicator throughout Zeo.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Rocky's abilities are the Zeo III Power Axes. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Rocky stays at human height with the Zeo III Power Axes; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Rocky is a male character in Power Rangers Zeo, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Rocky's suit is blue, not red, from helmet to boots in this Power Rangers Zeo form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Rocky is an Angel Grove High School student during Zeo, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Rocky morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with the Zeo III Power Axes.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Justin Stewart · Turbo · Blue Turbo Ranger": {
  "identity": "rangers:Blue Ranger|Justin Stewart · Turbo · Blue Turbo Ranger",
  "continuity": "Power Rangers Turbo (US live-action television), Justin Stewart as Blue Turbo Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1997_turbo/rg-justin.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Turbo)",
    "locator": "Turbo personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Justin fights on the ground here with the Turbo Hand Blasters and a gifted mind; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Justin's kit is the Turbo Hand Blasters and a gifted mind. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Justin fights with the Turbo Hand Blasters and a gifted mind, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Turbo Hand Blasters and a gifted mind nor the suit gives Justin command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Justin's attacks come from the Turbo Hand Blasters and a gifted mind; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Justin's attacks come from the Turbo Hand Blasters and a gifted mind, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Justin's damage comes from the Turbo Hand Blasters and a gifted mind, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Justin fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Justin meets enemies openly in a bright suit with a roll call, relying on the Turbo Hand Blasters and a gifted mind and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Justin uses the Turbo team's wrist communicator to teleport as well as to talk.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Justin's abilities are the Turbo Hand Blasters and a gifted mind. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Justin stays at human height with the Turbo Hand Blasters and a gifted mind; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Justin is a male character in Power Rangers Turbo, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Justin's suit is blue, not red, from helmet to boots in this Power Rangers Turbo form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Justin is a twelve-year-old schoolboy when he becomes the Blue Turbo Ranger, the youngest of the team.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Justin morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with the Turbo Hand Blasters and a gifted mind.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Theodore J. Jarvis Johnson · In Space · Blue Space Ranger": {
  "identity": "rangers:Blue Ranger|Theodore J. Jarvis Johnson · In Space · Blue Space Ranger",
  "continuity": "Power Rangers In Space (US live-action television), Theodore J. Jarvis Johnson as Blue Space Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1998_inspace/rg-tj.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(In_Space)",
    "locator": "In Space personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "T.J. rides a personal Galaxy Glider, a jetboard that flies through space and leaves both arms free to fight.",
    "kind": "mount",
    "src": [
     "s2"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "T.J.'s kit is the Astro Axe and Astro Blaster. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "T.J. fights with the Astro Axe and Astro Blaster, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Astro Axe and Astro Blaster nor the suit gives T.J. command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "T.J.'s attacks come from the Astro Axe and Astro Blaster; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "T.J.'s attacks come from the Astro Axe and Astro Blaster, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "T.J.'s damage comes from the Astro Axe and Astro Blaster, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "T.J. fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "T.J. meets enemies openly in a bright suit with a roll call, relying on the Astro Axe and Astro Blaster and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "T.J.'s wrist communicator and Astro Morpher both teleport the wearer, including straight back to the Megaship.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "T.J.'s abilities are the Astro Axe and Astro Blaster. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "T.J. stays at human height with the Astro Axe and Astro Blaster; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "T.J. is a male character in Power Rangers In Space, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "T.J.'s suit is blue, not red, from helmet to boots in this Power Rangers In Space form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "T.J. is past high school by this season, crewing the Astro Megaship full time.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is T.J. morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with the Astro Axe and Astro Blaster.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Kai Chen · Lost Galaxy · Blue Galaxy Ranger": {
  "identity": "rangers:Blue Ranger|Kai Chen · Lost Galaxy · Blue Galaxy Ranger",
  "continuity": "Power Rangers Lost Galaxy (US live-action television), Kai Chen as Blue Galaxy Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1999_lostgalaxy/rg-kai.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Lost_Galaxy_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Lost_Galaxy)",
    "locator": "Lost Galaxy personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://www.rangercentral.com/database/1999_lostgalaxy/prlg-ar-vehicles.htm",
    "locator": "Vehicles: Jet Jammers entry"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Kai flies with the team on Jet Jammers, one-person aircraft built for the Galaxy Rangers.",
    "kind": "pilot",
    "src": [
     "s4"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Kai's kit is the Blue Transdagger, water and a Jet Jammer. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Kai fights with the Blue Transdagger, water and a Jet Jammer, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "yes",
    "why": "Water is the element of Kai's own Transdagger and its Cosma Claw, so he strikes with it directly.",
    "kind": "water-control",
    "src": [
     "s3"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Kai's attacks come from the Blue Transdagger, water and a Jet Jammer; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Kai's attacks come from the Blue Transdagger, water and a Jet Jammer, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Kai's damage comes from the Blue Transdagger, water and a Jet Jammer, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Kai fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Kai meets enemies openly in a bright suit with a roll call, relying on the Blue Transdagger, water and a Jet Jammer and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Kai reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Blue Transdagger, water and a Jet Jammer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Kai's abilities are the Blue Transdagger, water and a Jet Jammer. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Kai stays at human height with the Blue Transdagger, water and a Jet Jammer; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Kai is a male character in Power Rangers Lost Galaxy, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Kai's suit is blue, not red, from helmet to boots in this Power Rangers Lost Galaxy form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Kai is an adult crew member or settler aboard Terra Venture.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Kai morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with the Blue Transdagger, water and a Jet Jammer.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Chad Lee · Lightspeed Rescue · Blue Lightspeed Rescue Ranger": {
  "identity": "rangers:Blue Ranger|Chad Lee · Lightspeed Rescue · Blue Lightspeed Rescue Ranger",
  "continuity": "Power Rangers Lightspeed Rescue (US live-action television), Chad Lee as Blue Lightspeed Rescue Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2000_lightspeedrescue/rg-chad.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Lightspeed_Rescue_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Lightspeed_Rescue)",
    "locator": "Lightspeed Rescue personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Chad fights on the ground here with the Rescue Laser and the Blue Mega Battle water and ice cannon; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Chad's kit is the Rescue Laser and the Blue Mega Battle water and ice cannon. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Chad fights with the Rescue Laser and the Blue Mega Battle water and ice cannon, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "yes",
    "why": "Chad's Blue Mega Battle armor fires concentrated blasts of water, and he is a lifeguard and marine performer.",
    "kind": "water-control",
    "src": [
     "s3"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Chad's attacks come from the Rescue Laser and the Blue Mega Battle water and ice cannon; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "yes",
    "why": "Chad's Blue Mega Battle armor carries a large cannon that shoots concentrated blasts of ice.",
    "kind": "ice-weapon",
    "src": [
     "s3"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Chad's damage comes from the Rescue Laser and the Blue Mega Battle water and ice cannon, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Chad fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Chad meets enemies openly in a bright suit with a roll call, relying on the Rescue Laser and the Blue Mega Battle water and ice cannon and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Chad reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Rescue Laser and the Blue Mega Battle water and ice cannon.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Chad's abilities are the Rescue Laser and the Blue Mega Battle water and ice cannon. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Chad stays at human height with the Rescue Laser and the Blue Mega Battle water and ice cannon; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Chad is a male character in Power Rangers Lightspeed Rescue, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Chad's suit is blue, not red, from helmet to boots in this Power Rangers Lightspeed Rescue form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Chad is an adult recruited for an established rescue career.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Chad morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with the Rescue Laser and the Blue Mega Battle water and ice cannon.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Lucas Kendall · Time Force · Blue Time Force Ranger": {
  "identity": "rangers:Blue Ranger|Lucas Kendall · Time Force · Blue Time Force Ranger",
  "continuity": "Power Rangers Time Force (US live-action television), Lucas Kendall as Blue Time Force Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2001_timeforce/rg-lucas.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Time_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Time_Force)",
    "locator": "Time Force personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Lucas fights on the ground here with race driving and the V2 blaster; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Lucas's kit is race driving and the V2 blaster. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Lucas fights with race driving and the V2 blaster, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither race driving and the V2 blaster nor the suit gives Lucas command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Lucas's attacks come from race driving and the V2 blaster; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Lucas's attacks come from race driving and the V2 blaster, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Lucas's damage comes from race driving and the V2 blaster, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Lucas fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Lucas meets enemies openly in a bright suit with a roll call, relying on race driving and the V2 blaster and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Lucas reaches fights on foot, by vehicle or with the team's transport; the personal kit is race driving and the V2 blaster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Lucas's abilities are race driving and the V2 blaster. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Lucas stays at human height with race driving and the V2 blaster; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Lucas is a male character in Power Rangers Time Force, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Lucas's suit is blue, not red, from helmet to boots in this Power Rangers Time Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Lucas is a working adult, not a child or a school student, a point the cited page supports.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Lucas morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with race driving and the V2 blaster.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Max Cooper · Wild Force · Blue Shark Wild Force Ranger": {
  "identity": "rangers:Blue Ranger|Max Cooper · Wild Force · Blue Shark Wild Force Ranger",
  "continuity": "Power Rangers Wild Force (US live-action television), Max Cooper as Blue Shark Wild Force Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2002_wildforce/rg-max.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Wild_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Wild_Force)",
    "locator": "Wild Force personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Max fights on the ground here with the Blue Shark Fighting Fins; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Max's kit is the Blue Shark Fighting Fins. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Max fights with the Blue Shark Fighting Fins, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "The shark is Max's animal emblem; his Fighting Fins cut with blue energy in fights on land, which is neither swimming nor water power.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Max's attacks come from the Blue Shark Fighting Fins; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Max's attacks come from the Blue Shark Fighting Fins, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Max's damage comes from the Blue Shark Fighting Fins, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Max fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Max meets enemies openly in a bright suit with a roll call, relying on the Blue Shark Fighting Fins and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Max reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Blue Shark Fighting Fins.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Max's abilities are the Blue Shark Fighting Fins. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Max stays at human height with the Blue Shark Fighting Fins; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Max is a male character in Power Rangers Wild Force, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Max's suit is blue, not red, from helmet to boots in this Power Rangers Wild Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Max is a grown member of the Animarium team, not a child, a point the cited page supports.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Max morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with the Blue Shark Fighting Fins.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Tori Hanson · Ninja Storm · Blue Wind Ranger": {
  "identity": "rangers:Blue Ranger|Tori Hanson · Ninja Storm · Blue Wind Ranger",
  "continuity": "Power Rangers Ninja Storm (US live-action television), Tori Hanson as Blue Wind Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2003_ninjastorm/rg-tori.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Ninja_Storm_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Ninja_Storm)",
    "locator": "Ninja Storm personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Tori_Hanson",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Tori flies a Ninja Glider, the aerial transport the Wind Rangers summon from their belts.",
    "kind": "glide",
    "src": [
     "s3"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Tori's kit is water techniques, ninja speed, the Sonic Fin and a Ninja Glider. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Tori fights with water techniques, ninja speed, the Sonic Fin and a Ninja Glider, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "yes",
    "why": "Tori walks across water, throws high-powered water bursts and shapes water into objects.",
    "kind": "water-control",
    "src": [
     "s4"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Tori's attacks come from water techniques, ninja speed, the Sonic Fin and a Ninja Glider; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Tori's attacks come from water techniques, ninja speed, the Sonic Fin and a Ninja Glider, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Tori's damage comes from water techniques, ninja speed, the Sonic Fin and a Ninja Glider, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Tori fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Tori's ninja training lets her evade detection by normal people, a listed power of hers.",
    "kind": "infiltration",
    "src": [
     "s4"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Tori reaches fights on foot, by vehicle or with the team's transport; the personal kit is water techniques, ninja speed, the Sonic Fin and a Ninja Glider.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Tori's abilities are water techniques, ninja speed, the Sonic Fin and a Ninja Glider. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Tori stays at human height with water techniques, ninja speed, the Sonic Fin and a Ninja Glider; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Tori is a woman, played by an actress in Power Rangers Ninja Storm.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Tori's suit is blue, not red, from helmet to boots in this Power Rangers Ninja Storm form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Tori is a young adult at a ninja academy; the show marks Tori, a teammate, turning 18.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Tori morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with water techniques, ninja speed, the Sonic Fin and a Ninja Glider.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Ethan James · Dino Thunder · Blue Dino Ranger": {
  "identity": "rangers:Blue Ranger|Ethan James · Dino Thunder · Blue Dino Ranger",
  "continuity": "Power Rangers Dino Thunder (US live-action television), Ethan James as Blue Dino Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2004_dinothunder/rg-ethan.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Dino_Thunder_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Dino_Thunder)",
    "locator": "Dino Thunder personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Ethan rides the Hovercraft Cycle, his own bike with a flight mode.",
    "kind": "mount",
    "src": [
     "s3"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Ethan's kit is armored skin, the Tricera Shield and the Hovercraft Cycle. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Ethan fights with armored skin, the Tricera Shield and the Hovercraft Cycle, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither armored skin, the Tricera Shield and the Hovercraft Cycle nor the suit gives Ethan command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Ethan's attacks come from armored skin, the Tricera Shield and the Hovercraft Cycle; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Ethan's attacks come from armored skin, the Tricera Shield and the Hovercraft Cycle, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Ethan's damage comes from armored skin, the Tricera Shield and the Hovercraft Cycle, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Ethan fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Ethan meets enemies openly in a bright suit with a roll call, relying on armored skin, the Tricera Shield and the Hovercraft Cycle and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Ethan reaches fights on foot, by vehicle or with the team's transport; the personal kit is armored skin, the Tricera Shield and the Hovercraft Cycle.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Ethan's abilities are armored skin, the Tricera Shield and the Hovercraft Cycle. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Ethan stays at human height with armored skin, the Tricera Shield and the Hovercraft Cycle; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Ethan is a male character in Power Rangers Dino Thunder, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Ethan's suit is blue, not red, from helmet to boots in this Power Rangers Dino Thunder form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Ethan is a Reefside High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Ethan morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with armored skin, the Tricera Shield and the Hovercraft Cycle.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Schuyler \"Sky\" Tate · S.P.D. · Blue S.P.D. Ranger": {
  "identity": "rangers:Blue Ranger|Schuyler \"Sky\" Tate · S.P.D. · Blue S.P.D. Ranger",
  "continuity": "Power Rangers S.P.D. (US live-action television), Schuyler \"Sky\" Tate as Blue S.P.D. Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2005_spd/rg-sky.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_S.P.D._characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(S.P.D.)",
    "locator": "S.P.D. personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Sky fights on the ground here with force fields and the Deltamax Striker; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Sky's kit is force fields and the Deltamax Striker. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Sky fights with force fields and the Deltamax Striker, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither force fields and the Deltamax Striker nor the suit gives Sky command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Sky's attacks come from force fields and the Deltamax Striker; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Sky's attacks come from force fields and the Deltamax Striker, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Sky's damage comes from force fields and the Deltamax Striker, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Sky fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Sky meets enemies openly in a bright suit with a roll call, relying on force fields and the Deltamax Striker and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Sky reaches fights on foot, by vehicle or with the team's transport; the personal kit is force fields and the Deltamax Striker.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Sky's abilities are force fields and the Deltamax Striker. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Sky stays at human height with force fields and the Deltamax Striker; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Sky is a male character in Power Rangers S.P.D., and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Sky's suit is blue, not red, from helmet to boots in this Power Rangers S.P.D. form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Sky is a serving Space Patrol Delta officer; teammate Bridge is 21.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Sky morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with force fields and the Deltamax Striker.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Madison Rocca · Mystic Force · Blue Mystic Ranger": {
  "identity": "rangers:Blue Ranger|Madison Rocca · Mystic Force · Blue Mystic Ranger",
  "continuity": "Power Rangers Mystic Force (US live-action television), Madison Rocca as Blue Mystic Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2006_mysticforce/rg-madison.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Mystic_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Mystic_Force)",
    "locator": "Mystic Force personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Mystic_Force_Spells",
    "locator": "Spell list"
   },
   "s5": {
    "url": "https://powerrangers.fandom.com/wiki/Code_Busters",
    "locator": "Plot: the Rangers take off on their mystic riders"
   },
   "s6": {
    "url": "https://powerrangers.fandom.com/wiki/Madison_Rocca",
    "locator": "Powers and abilities section"
   },
   "s7": {
    "url": "https://powerrangers.fandom.com/wiki/Titan_Megazord",
    "locator": "Mystic Mermaid: the Titan form of the Ranger"
   },
   "s8": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Mystic_Force",
    "locator": "Plot: Udonna gathers the five teenagers"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Madison rides a Mystic Racer, a magic broom turned into a fast flying craft, as a personal vehicle.",
    "kind": "mount",
    "src": [
     "s5"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "Madison casts spells with a Mystic Morpher and Magi Staff; the whole suit runs on magic.",
    "kind": "spellcaster",
    "src": [
     "s3"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Madison fights with water spells, the Magi Staff and a Mystic Racer, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "yes",
    "why": "Madison wields the element of water and, as the Mystic Mermaid, swims with a fishtail.",
    "kind": "water-control",
    "src": [
     "s6"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Madison's attacks come from water spells, the Magi Staff and a Mystic Racer; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Madison's attacks come from water spells, the Magi Staff and a Mystic Racer, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Madison's damage comes from water spells, the Magi Staff and a Mystic Racer, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Madison fights in a morphed armored suit with a morpher and enchanted weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Madison meets enemies openly in a bright suit with a roll call, relying on water spells, the Magi Staff and a Mystic Racer and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Madison reaches fights on foot, by vehicle or with the team's transport; the personal kit is water spells, the Magi Staff and a Mystic Racer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Madison's abilities are water spells, the Magi Staff and a Mystic Racer. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "yes",
    "why": "Madison turns herself into the Mystic Mermaid, a giant Titan body of her own, by spell.",
    "kind": "size-change",
    "src": [
     "s7"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Madison is a woman, played by an actress in Power Rangers Mystic Force.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Madison's suit is blue, not red, from helmet to boots in this Power Rangers Mystic Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Madison is one of the five teenagers Udonna recruits, so this is a teenage or younger wearer.",
    "src": [
     "s8"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Madison morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with water spells, the Magi Staff and a Mystic Racer.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Madison Rocca · Mystic Force · Blue Mystic Legend Warrior": {
  "identity": "rangers:Blue Ranger|Madison Rocca · Mystic Force · Blue Mystic Legend Warrior",
  "continuity": "Power Rangers Mystic Force (US live-action television), Madison Rocca as Blue Mystic Legend Warrior",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2006_mysticforce/rg-madison.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Mystic_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Mystic_Force)",
    "locator": "Mystic Force personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Mystic_Force_Spells",
    "locator": "Spell list"
   },
   "s5": {
    "url": "https://powerrangers.fandom.com/wiki/Code_Busters",
    "locator": "Plot: the Rangers take off on their mystic riders"
   },
   "s6": {
    "url": "https://powerrangers.fandom.com/wiki/Madison_Rocca",
    "locator": "Powers and abilities section"
   },
   "s7": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Mystic_Force",
    "locator": "Plot: Udonna gathers the five teenagers"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Madison rides a Mystic Racer, a magic broom turned into a fast flying craft, as a personal vehicle.",
    "kind": "mount",
    "src": [
     "s5"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "Madison casts spells with a Mystic Morpher and Magi Staff; the whole suit runs on magic.",
    "kind": "spellcaster",
    "src": [
     "s3"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Madison fights with water spells, the Mystic Lion Staff and a Mystic Racer, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "yes",
    "why": "Madison wields the element of water and, as the Mystic Mermaid, swims with a fishtail.",
    "kind": "water-control",
    "src": [
     "s6"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Madison's attacks come from water spells, the Mystic Lion Staff and a Mystic Racer; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Madison's attacks come from water spells, the Mystic Lion Staff and a Mystic Racer, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Madison's damage comes from water spells, the Mystic Lion Staff and a Mystic Racer, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Madison fights in a morphed armored suit with a morpher and enchanted weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Madison meets enemies openly in a bright suit with a roll call, relying on water spells, the Mystic Lion Staff and a Mystic Racer and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Madison reaches fights on foot, by vehicle or with the team's transport; the personal kit is water spells, the Mystic Lion Staff and a Mystic Racer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Madison's abilities are water spells, the Mystic Lion Staff and a Mystic Racer. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Madison's Titan body belongs to the regular Mystic form; the Legend Warrior upgrade is a stronger suit and staff at human size.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Madison is a woman, played by an actress in Power Rangers Mystic Force.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Madison's suit is blue, not red, from helmet to boots in this Power Rangers Mystic Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Madison is one of the five teenagers Udonna recruits, so this is a teenage or younger wearer.",
    "src": [
     "s7"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Madison morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with water spells, the Mystic Lion Staff and a Mystic Racer.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Dax Lo · Operation Overdrive · Blue Overdrive Ranger": {
  "identity": "rangers:Blue Ranger|Dax Lo · Operation Overdrive · Blue Overdrive Ranger",
  "continuity": "Power Rangers Operation Overdrive (US live-action television), Dax Lo as Blue Overdrive Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2007_operationoverdrive/rg-dax.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Operation_Overdrive_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Operation_Overdrive)",
    "locator": "Operation Overdrive personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Dax fights on the ground here with enhanced jumping, stunt work and the air-blasting Drive Vortex; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Dax's kit is enhanced jumping, stunt work and the air-blasting Drive Vortex. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Dax fights with enhanced jumping, stunt work and the air-blasting Drive Vortex, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither enhanced jumping, stunt work and the air-blasting Drive Vortex nor the suit gives Dax command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Dax's attacks come from enhanced jumping, stunt work and the air-blasting Drive Vortex; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Dax's attacks come from enhanced jumping, stunt work and the air-blasting Drive Vortex, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Dax's damage comes from enhanced jumping, stunt work and the air-blasting Drive Vortex, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Dax fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Dax meets enemies openly in a bright suit with a roll call, relying on enhanced jumping, stunt work and the air-blasting Drive Vortex and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Dax reaches fights on foot, by vehicle or with the team's transport; the personal kit is enhanced jumping, stunt work and the air-blasting Drive Vortex.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Dax's abilities are enhanced jumping, stunt work and the air-blasting Drive Vortex. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Dax stays at human height with enhanced jumping, stunt work and the air-blasting Drive Vortex; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Dax is a male character in Power Rangers Operation Overdrive, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Dax's suit is blue, not red, from helmet to boots in this Power Rangers Operation Overdrive form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Dax is recruited for an existing professional specialty, not a child character.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Dax morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with enhanced jumping, stunt work and the air-blasting Drive Vortex.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Theo Martin · Jungle Fury · Blue Jaguar Ranger": {
  "identity": "rangers:Blue Ranger|Theo Martin · Jungle Fury · Blue Jaguar Ranger",
  "continuity": "Power Rangers Jungle Fury (US live-action television), Theo Martin as Blue Jaguar Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2008_junglefury/rg-theo.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Jungle_Fury_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Jungle_Fury)",
    "locator": "Jungle Fury personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Theo fights on the ground here with the Jaguar Spirit and Jungle Tonfa; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Theo's kit is the Jaguar Spirit and Jungle Tonfa. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Theo fights with the Jaguar Spirit and Jungle Tonfa, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Jaguar Spirit and Jungle Tonfa nor the suit gives Theo command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Theo's attacks come from the Jaguar Spirit and Jungle Tonfa; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Theo's attacks come from the Jaguar Spirit and Jungle Tonfa, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "Theo's Battle Claws charge up with electricity for a powerful punch.",
    "kind": "electric-weapon",
    "src": [
     "s3"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Theo fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Theo meets enemies openly in a bright suit with a roll call, relying on the Jaguar Spirit and Jungle Tonfa and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Theo reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Jaguar Spirit and Jungle Tonfa.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Theo's abilities are the Jaguar Spirit and Jungle Tonfa. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Theo stays at human height with the Jaguar Spirit and Jungle Tonfa; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Theo is a male character in Power Rangers Jungle Fury, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Theo's suit is blue, not red, from helmet to boots in this Power Rangers Jungle Fury form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Theo is an adult martial artist of the Order of the Claw; Casey and Lily are 18.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Theo morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with the Jaguar Spirit and Jungle Tonfa.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Theo Martin · Jungle Fury · Jungle Master Blue Ranger": {
  "identity": "rangers:Blue Ranger|Theo Martin · Jungle Fury · Jungle Master Blue Ranger",
  "continuity": "Power Rangers Jungle Fury (US live-action television), Theo Martin as Jungle Master Blue Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2008_junglefury/rg-theo.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Jungle_Fury_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Jungle_Fury)",
    "locator": "Jungle Fury personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Theo's Jungle Master jets push short dashes across the battlefield, with a brief hover at most, so this is a ground-fighting upgrade.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Theo's kit is the Jaguar Spirit, Claw Boosters and propulsion jets. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Theo fights with the Jaguar Spirit, Claw Boosters and propulsion jets, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Jaguar Spirit, Claw Boosters and propulsion jets nor the suit gives Theo command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Theo's attacks come from the Jaguar Spirit, Claw Boosters and propulsion jets; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Theo's attacks come from the Jaguar Spirit, Claw Boosters and propulsion jets, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Theo trades the electric Battle Claws for Claw Boosters in Jungle Master Mode, held at nearly all times and driven by animal spirit.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Theo fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Theo meets enemies openly in a bright suit with a roll call, relying on the Jaguar Spirit, Claw Boosters and propulsion jets and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Theo reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Jaguar Spirit, Claw Boosters and propulsion jets.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Theo's abilities are the Jaguar Spirit, Claw Boosters and propulsion jets. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Theo stays at human height with the Jaguar Spirit, Claw Boosters and propulsion jets; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Theo is a male character in Power Rangers Jungle Fury, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Theo's suit is blue, not red, from helmet to boots in this Power Rangers Jungle Fury form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Theo is an adult martial artist of the Order of the Claw; Casey and Lily are 18.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Theo morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with the Jaguar Spirit, Claw Boosters and propulsion jets.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Flynn McAllistar · RPM · Ranger Blue": {
  "identity": "rangers:Blue Ranger|Flynn McAllistar · RPM · Ranger Blue",
  "continuity": "Power Rangers RPM (US live-action television), Flynn McAllistar as Ranger Blue",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2009_rpm/rg-flynn.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(RPM)",
    "locator": "RPM personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_RPM",
    "locator": "Characters and episode summaries"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Flynn fights on the ground here with a ten-second time freeze, mechanics and the Turbo Cannon; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Flynn's kit is a ten-second time freeze, mechanics and the Turbo Cannon. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Flynn fights with a ten-second time freeze, mechanics and the Turbo Cannon, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither a ten-second time freeze, mechanics and the Turbo Cannon nor the suit gives Flynn command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Flynn's attacks come from a ten-second time freeze, mechanics and the Turbo Cannon; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Flynn's attacks come from a ten-second time freeze, mechanics and the Turbo Cannon, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Flynn's damage comes from a ten-second time freeze, mechanics and the Turbo Cannon, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Flynn fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Flynn meets enemies openly in a bright suit with a roll call, relying on a ten-second time freeze, mechanics and the Turbo Cannon and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Flynn reaches fights on foot, by vehicle or with the team's transport; the personal kit is a ten-second time freeze, mechanics and the Turbo Cannon.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Flynn's abilities are a ten-second time freeze, mechanics and the Turbo Cannon. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Flynn stays at human height with a ten-second time freeze, mechanics and the Turbo Cannon; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Flynn is a male character in Power Rangers RPM, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Flynn's suit is blue, not red, from helmet to boots in this Power Rangers RPM form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Flynn is an adult survivor serving the Corinth military project.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Flynn morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with a ten-second time freeze, mechanics and the Turbo Cannon.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Kevin · Samurai · Blue Samurai Ranger": {
  "identity": "rangers:Blue Ranger|Kevin · Samurai · Blue Samurai Ranger",
  "continuity": "Power Rangers Samurai (US live-action television), Kevin as Blue Samurai Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2011_samurai/rg-kevin.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Samurai_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Samurai)",
    "locator": "Samurai personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Kevin fights on the ground here with water Symbol Power and the Hydro Bow; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Kevin's kit is water Symbol Power and the Hydro Bow. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Kevin fights with water Symbol Power and the Hydro Bow, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "yes",
    "why": "Kevin is the Samurai of Water and shoots with that element through the Hydro Bow.",
    "kind": "water-control",
    "src": [
     "s2"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Kevin's attacks come from water Symbol Power and the Hydro Bow; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Kevin's attacks come from water Symbol Power and the Hydro Bow, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Kevin's damage comes from water Symbol Power and the Hydro Bow, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Kevin fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Kevin meets enemies openly in a bright suit with a roll call, relying on water Symbol Power and the Hydro Bow and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Kevin reaches fights on foot, by vehicle or with the team's transport; the personal kit is water Symbol Power and the Hydro Bow.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "yes",
    "why": "Kevin fires the Swordfish Disk through his Hydro Bow as a special healing mist.",
    "kind": "heals-others",
    "src": [
     "s2"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Kevin stays at human height with water Symbol Power and the Hydro Bow; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Kevin is a male character in Power Rangers Samurai, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Kevin's suit is blue, not red, from helmet to boots in this Power Rangers Samurai form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Kevin is presented as a trained young adult who left home to serve as a samurai.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Kevin morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with water Symbol Power and the Hydro Bow.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Noah Carver · Megaforce · Megaforce Blue Ranger": {
  "identity": "rangers:Blue Ranger|Noah Carver · Megaforce · Megaforce Blue Ranger",
  "continuity": "Power Rangers Megaforce (US live-action television), Noah Carver as Megaforce Blue Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2013_megaforce/rg-noah.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Power_Cards",
    "locator": "Megaforce Power Card list by Ranger"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Megaforce",
    "locator": "Plot: Gosei recruits five teenagers"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Noah fights on the ground here with the Shark Bowgun and sea Power Cards; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Noah's kit is the Shark Bowgun and sea Power Cards. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Noah fights with the Shark Bowgun and sea Power Cards, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "yes",
    "why": "Noah's Seashower and Defenstream cards raise water jets and a wall of water.",
    "kind": "water-control",
    "src": [
     "s2"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Noah's attacks come from the Shark Bowgun and sea Power Cards; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "yes",
    "why": "Noah's Ice Axe card freezes anything in its path, a point the cited page supports.",
    "kind": "ice-control",
    "src": [
     "s2"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Noah's damage comes from the Shark Bowgun and sea Power Cards, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Noah fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Noah meets enemies openly in a bright suit with a roll call, relying on the Shark Bowgun and sea Power Cards and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Noah reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Shark Bowgun and sea Power Cards.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Noah's abilities are the Shark Bowgun and sea Power Cards. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Noah stays at human height with the Shark Bowgun and sea Power Cards; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Noah is a male character in Power Rangers Megaforce, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Noah's suit is blue, not red, from helmet to boots in this Power Rangers Megaforce form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Noah is one of the five teenagers Gosei recruits, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Noah morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with the Shark Bowgun and sea Power Cards.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Noah Carver · Super Megaforce · Super Megaforce Blue Ranger": {
  "identity": "rangers:Blue Ranger|Noah Carver · Super Megaforce · Super Megaforce Blue Ranger",
  "continuity": "Power Rangers Super Megaforce (US live-action television), Noah Carver as Super Megaforce Blue Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2014_supermegaforce/rg-noah.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Megaforce",
    "locator": "Super Megaforce: Legendary transformations"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Power_Cards",
    "locator": "Megaforce Power Card list by Ranger"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Noah fights on the ground here with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Noah's kit is the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Noah fights with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys nor the suit gives Noah command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Noah's attacks come from the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Noah's attacks come from the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Noah's damage comes from the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Noah fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Noah meets enemies openly in a bright suit with a roll call, relying on the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Noah reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Noah's abilities are the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Noah stays at human height with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Noah is a male character in Power Rangers Super Megaforce, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Noah's suit is blue, not red, from helmet to boots in this Power Rangers Super Megaforce form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Noah is the same teenager Gosei recruited, later in the same story, so this is a teenage or younger wearer.",
    "src": [
     "s2"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Noah morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Koda · Dino Charge · Dino Charge Blue Ranger": {
  "identity": "rangers:Blue Ranger|Koda · Dino Charge · Dino Charge Blue Ranger",
  "continuity": "Power Rangers Dino Charge (US live-action television), Koda as Dino Charge Blue Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2015_dinocharge/rg-koda.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Dino_Charge)",
    "locator": "Dino Charge personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Dino_Charge",
    "locator": "Characters section"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Koda fights on the ground here with great strength and the Stego Shield; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Koda's kit is great strength and the Stego Shield. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Koda fights with great strength and the Stego Shield, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither great strength and the Stego Shield nor the suit gives Koda command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Koda's attacks come from great strength and the Stego Shield; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Koda was frozen in an ice-filled ocean for 100,000 years; ice happened to him, and his own gifts are strength and the Stego Shield.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Koda's damage comes from great strength and the Stego Shield, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Koda fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Koda meets enemies openly in a bright suit with a roll call, relying on great strength and the Stego Shield and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Koda reaches fights on foot, by vehicle or with the team's transport; the personal kit is great strength and the Stego Shield.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "The Blue Energem stops Koda from aging; long life is separate from closing wounds or healing others.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Koda stays at human height with great strength and the Stego Shield; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Koda is a male character in Power Rangers Dino Charge, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Koda's suit is blue, not red, from helmet to boots in this Power Rangers Dino Charge form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Koda is a 100,000-year-old caveman kept alive by his Energem, not a child or teenager.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Koda morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with great strength and the Stego Shield.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Preston Tien · Ninja Steel · Blue Ninja Steel Ranger": {
  "identity": "rangers:Blue Ranger|Preston Tien · Ninja Steel · Blue Ninja Steel Ranger",
  "continuity": "Power Rangers Ninja Steel (US live-action television), Preston Tien as Blue Ninja Steel Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2017_ninjasteel/rg-preston.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://www.rangercentral.com/database/2017_ninjasteel/ar-powerstars.php",
    "locator": "Ninja Power Star list and effects"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Power_Rangers_Ninja_Steel",
    "locator": "Series overview: a new team of teenage Rangers"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Preston_Tien",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Preston fights on the ground here with real magic and the Ninja Star Blade; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "Preston performs real magic, a gift he gained from the Ninja Steel.",
    "kind": "spellcaster",
    "src": [
     "s4"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Preston fights with real magic and the Ninja Star Blade, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither real magic and the Ninja Star Blade nor the suit gives Preston command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Preston's attacks come from real magic and the Ninja Star Blade; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Preston's attacks come from real magic and the Ninja Star Blade, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Preston's damage comes from real magic and the Ninja Star Blade, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Preston fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Preston meets enemies openly in a bright suit with a roll call, relying on real magic and the Ninja Star Blade and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Preston reaches fights on foot, by vehicle or with the team's transport; the personal kit is real magic and the Ninja Star Blade.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Preston's abilities are real magic and the Ninja Star Blade. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Preston stays at human height with real magic and the Ninja Star Blade; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Preston is a male character in Power Rangers Ninja Steel, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Preston's suit is blue, not red, from helmet to boots in this Power Rangers Ninja Steel form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Preston is part of the show's team of teenage Rangers, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Preston morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with real magic and the Ninja Star Blade.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Ravi Shaw · Beast Morphers · Blue Beast Morpher Ranger": {
  "identity": "rangers:Blue Ranger|Ravi Shaw · Beast Morphers · Blue Beast Morpher Ranger",
  "continuity": "Power Rangers Beast Morphers (US live-action television), Ravi Shaw as Blue Beast Morpher Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2019_beastmorphers/rg-ravi.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Beast_Morphers)",
    "locator": "Beast Morphers personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Beast_Morphers",
    "locator": "Episode 1 summary"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Ravi fights on the ground here with gorilla strength and the Beast-X armor; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Ravi's kit is gorilla strength and the Beast-X armor. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Ravi fights with gorilla strength and the Beast-X armor, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither gorilla strength and the Beast-X armor nor the suit gives Ravi command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Ravi's attacks come from gorilla strength and the Beast-X armor; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Ravi's attacks come from gorilla strength and the Beast-X armor, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Ravi's damage comes from gorilla strength and the Beast-X armor, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Ravi fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Ravi meets enemies openly in a bright suit with a roll call, relying on gorilla strength and the Beast-X armor and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Ravi reaches fights on foot, by vehicle or with the team's transport; the personal kit is gorilla strength and the Beast-X armor.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Ravi's abilities are gorilla strength and the Beast-X armor. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Ravi stays at human height with gorilla strength and the Beast-X armor; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Ravi is a male character in Power Rangers Beast Morphers, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Ravi's suit is blue, not red, from helmet to boots in this Power Rangers Beast Morphers form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Ravi is one of the three teenage cadets Grid Battleforce selects, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Ravi morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with gorilla strength and the Beast-X armor.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Ollie Akana · Dino Fury · Dino Fury Blue Ranger": {
  "identity": "rangers:Blue Ranger|Ollie Akana · Dino Fury · Dino Fury Blue Ranger",
  "continuity": "Power Rangers Dino Fury (US live-action television), Ollie Akana as Dino Fury Blue Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2021_dinofury/rg-ollie.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://www.rangercentral.com/database/2021_dinofury/ar-keys.php",
    "locator": "Dino Fury Key list and effects"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Dino_Fury",
    "locator": "Characters section"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Ollie fights on the ground here with gadgets, science and the Chromafury Saber; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Ollie's kit is gadgets, science and the Chromafury Saber. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Ollie fights with gadgets, science and the Chromafury Saber, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither gadgets, science and the Chromafury Saber nor the suit gives Ollie command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Ollie's attacks come from gadgets, science and the Chromafury Saber; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Ollie's attacks come from gadgets, science and the Chromafury Saber, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Ollie's damage comes from gadgets, science and the Chromafury Saber, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Ollie fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Ollie meets enemies openly in a bright suit with a roll call, relying on gadgets, science and the Chromafury Saber and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Ollie reaches fights on foot, by vehicle or with the team's transport; the personal kit is gadgets, science and the Chromafury Saber.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Ollie's abilities are gadgets, science and the Chromafury Saber. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Ollie stays at human height with gadgets, science and the Chromafury Saber; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Ollie is a male character in Power Rangers Dino Fury, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Ollie's suit is blue, not red, from helmet to boots in this Power Rangers Dino Fury form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Ollie is one of the teenagers who join Zayto, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Ollie morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with gadgets, science and the Chromafury Saber.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Ollie Akana · Cosmic Fury · Cosmic Fury Blue Ranger": {
  "identity": "rangers:Blue Ranger|Ollie Akana · Cosmic Fury · Cosmic Fury Blue Ranger",
  "continuity": "Power Rangers Cosmic Fury (US live-action television), Ollie Akana as Cosmic Fury Blue Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2023_cosmicfury/rg-ollie.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Cosmic_Fury",
    "locator": "Characters and episode summaries"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Dino_Fury_Keys",
    "locator": "Electro, Blazing and Freeze Key entries"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Ollie fights on the ground here with the Tricera Blaster; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Ollie's kit is the Tricera Blaster. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Ollie fights with the Tricera Blaster, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Tricera Blaster nor the suit gives Ollie command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Ollie's attacks come from the Tricera Blaster; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Ollie's attacks come from the Tricera Blaster, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Ollie's damage comes from the Tricera Blaster, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Ollie fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Ollie meets enemies openly in a bright suit with a roll call, relying on the Tricera Blaster and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Ollie reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Tricera Blaster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Ollie's abilities are the Tricera Blaster. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Ollie stays at human height with the Tricera Blaster; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Ollie is a male character in Power Rangers Cosmic Fury, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Ollie's suit is blue, not red, from helmet to boots in this Power Rangers Cosmic Fury form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Ollie is a grown veteran by this later season, fighting off-world full time.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Ollie morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with the Tricera Blaster.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Blake Bradley · Ninja Storm Navy · Blue Ranger": {
  "identity": "rangers:Blue Ranger|Blake Bradley · Ninja Storm Navy · Blue Ranger",
  "continuity": "Power Rangers Ninja Storm Navy (US live-action television), Blake Bradley as Blue Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2003_ninjastorm/rg-blake.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Ninja_Storm_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Ninja_Storm)",
    "locator": "Ninja Storm personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Tori_Hanson",
    "locator": "Powers: stealth shared by Ninja Storm Rangers"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Blake fights on the ground here with the Navy Antler, the Thunder Staff and ninja training; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Blake's kit is the Navy Antler, the Thunder Staff and ninja training. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Blake fights with the Navy Antler, the Thunder Staff and ninja training, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Navy Antler, the Thunder Staff and ninja training nor the suit gives Blake command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Blake's attacks come from the Navy Antler, the Thunder Staff and ninja training; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Blake's attacks come from the Navy Antler, the Thunder Staff and ninja training, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "Blake's Navy Antler grapples a target and electrifies it on the catch.",
    "kind": "electric-weapon",
    "src": [
     "s3"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Blake fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Blake shares the ninja stealth that lets the Ninja Storm Rangers evade detection by normal people.",
    "kind": "infiltration",
    "src": [
     "s4"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Blake reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Navy Antler, the Thunder Staff and ninja training.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Blake's abilities are the Navy Antler, the Thunder Staff and ninja training. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Blake stays at human height with the Navy Antler, the Thunder Staff and ninja training; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Blake is a male character in Power Rangers Ninja Storm Navy, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Blake's suit is blue, not red, from helmet to boots in this Power Rangers Ninja Storm Navy form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Blake is a young adult at a ninja academy; the show marks Tori, a teammate, turning 18.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Blake morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with the Navy Antler, the Thunder Staff and ninja training.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Blue Ranger|Bridge Carson · S.P.D. Blue · Blue Ranger": {
  "identity": "rangers:Blue Ranger|Bridge Carson · S.P.D. Blue · Blue Ranger",
  "continuity": "Power Rangers S.P.D. Blue (US live-action television), Bridge Carson as Blue Ranger",
  "sources": {
   "s1": {
    "url": "https://morphinlegacy.com/legacy-database/the-seasons/the-disney-era/xiii-s-p-d/xiii-rangers/bridge-carson-green-spd-ranger/",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_S.P.D._characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(S.P.D.)",
    "locator": "S.P.D. personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Bridge_Carson",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Bridge fights on the ground here with aura reading, telepathic reception and S.P.D. weapons; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Bridge's kit is aura reading, telepathic reception and S.P.D. weapons. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "yes",
    "why": "Bridge reads auras and picks up thoughts, such as Jack's about the Shadow Saber, with an extrasensory gift.",
    "kind": "telepathy",
    "src": [
     "s4"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither aura reading, telepathic reception and S.P.D. weapons nor the suit gives Bridge command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Bridge's attacks come from aura reading, telepathic reception and S.P.D. weapons; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Bridge's attacks come from aura reading, telepathic reception and S.P.D. weapons, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Bridge's damage comes from aura reading, telepathic reception and S.P.D. weapons, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Bridge fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Bridge meets enemies openly in a bright suit with a roll call, relying on aura reading, telepathic reception and S.P.D. weapons and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Bridge reaches fights on foot, by vehicle or with the team's transport; the personal kit is aura reading, telepathic reception and S.P.D. weapons.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Bridge's abilities are aura reading, telepathic reception and S.P.D. weapons. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Bridge stays at human height with aura reading, telepathic reception and S.P.D. weapons; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Bridge is a male character in Power Rangers S.P.D. Blue, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Bridge's suit is blue, not red, from helmet to boots in this Power Rangers S.P.D. Blue form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Bridge is a serving Space Patrol Delta officer; teammate Bridge is 21.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Bridge morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Blue Ranger mantle, with aura reading, telepathic reception and S.P.D. weapons.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Black Ranger|Adam Park · Mighty Morphin · Black Power Ranger": {
  "identity": "rangers:Black Ranger|Adam Park · Mighty Morphin · Black Power Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Adam Park as Black Power Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-adam.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Adam fights on the ground here with martial arts and the Power Axe; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Adam's kit is martial arts and the Power Axe. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Adam fights with martial arts and the Power Axe, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither martial arts and the Power Axe nor the suit gives Adam command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Adam's attacks come from martial arts and the Power Axe; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Adam's attacks come from martial arts and the Power Axe, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Adam's damage comes from martial arts and the Power Axe, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Adam fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Adam meets enemies openly in a bright suit with a roll call, relying on martial arts and the Power Axe and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Adam teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Adam's abilities are martial arts and the Power Axe. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Adam stays at human height with martial arts and the Power Axe; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Adam is a male character in Power Rangers Mighty Morphin, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Adam's suit is black, not red, from helmet to boots in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Adam is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Adam morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Black Ranger mantle, with martial arts and the Power Axe.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Black Ranger|Adam Park · Mighty Morphin · Black Ninja Ranger": {
  "identity": "rangers:Black Ranger|Adam Park · Mighty Morphin · Black Ninja Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Adam Park as Black Ninja Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-adam.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Ninja_Rangers_(MMPR)",
    "locator": "Ninja powers list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Adam_Park",
    "locator": "Black Ninja Ranger powers: Giant Mode"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Adam fights on the ground here with the ninja robes: cloning, smokescreens, high leaps and super speed; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Adam's kit is the ninja robes: cloning, smokescreens, high leaps and super speed. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Adam fights with the ninja robes: cloning, smokescreens, high leaps and super speed, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the ninja robes: cloning, smokescreens, high leaps and super speed nor the suit gives Adam command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Adam's attacks come from the ninja robes: cloning, smokescreens, high leaps and super speed; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Adam's attacks come from the ninja robes: cloning, smokescreens, high leaps and super speed, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Adam's damage comes from the ninja robes: cloning, smokescreens, high leaps and super speed, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Adam fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Adam attacks from underground, vanishes behind smokescreens and strikes by surprise, a listed skill of the ninja form.",
    "kind": "infiltration",
    "src": [
     "s3"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Adam teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Adam's abilities are the ninja robes: cloning, smokescreens, high leaps and super speed. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "yes",
    "why": "Adam grows to almost Zord height in Giant Mode, a power of his frog ninja form.",
    "kind": "size-change",
    "src": [
     "s4"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Adam is a male character in Power Rangers Mighty Morphin, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Adam's suit is black, not red, from helmet to boots in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Adam is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Adam morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Black Ranger mantle, with the ninja robes: cloning, smokescreens, high leaps and super speed.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Black Ranger|Corcus · Alien Rangers · Black Aquitar Ranger": {
  "identity": "rangers:Black Ranger|Corcus · Alien Rangers · Black Aquitar Ranger",
  "continuity": "Power Rangers Alien Rangers (US live-action television), Corcus as Black Aquitar Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1996_alienrangers/rg-corcus.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Alien_Rangers_of_Aquitar",
    "locator": "Team overview"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Cestro",
    "locator": "Powers: hydrokinesis"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Corcus fights on the ground here with a sword, water power and telepathy; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Corcus's kit is a sword, water power and telepathy. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "yes",
    "why": "Corcus directs a personal Battle Borg by telepathy, using the mind alone.",
    "kind": "telepathy",
    "src": [
     "s2"
    ]
   },
   "aquatic": {
    "decision": "yes",
    "why": "Corcus is an Aquitian: the team lives by water and can manipulate water close to them.",
    "kind": "water-control",
    "src": [
     "s3"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Corcus's attacks come from a sword, water power and telepathy; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Corcus's attacks come from a sword, water power and telepathy, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Corcus's damage comes from a sword, water power and telepathy, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Corcus fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Corcus meets enemies openly in a bright suit with a roll call, relying on a sword, water power and telepathy and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Corcus beams between Aquitar, the Command Center and the battlefield, as every Zordon-era team does.",
    "kind": "self-teleport",
    "src": [
     "s4"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Corcus's abilities are a sword, water power and telepathy. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Corcus stays at human height with a sword, water power and telepathy; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Corcus is a male character in Power Rangers Alien Rangers, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Corcus's suit is black, not red, from helmet to boots in this Power Rangers Alien Rangers form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Corcus is an experienced adult Ranger from Aquitar who covers for the child-aged Earth team.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Corcus morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Black Ranger mantle, with a sword, water power and telepathy.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Black Ranger|Carlos Vallerte · In Space · Black Space Ranger": {
  "identity": "rangers:Black Ranger|Carlos Vallerte · In Space · Black Space Ranger",
  "continuity": "Power Rangers In Space (US live-action television), Carlos Vallerte as Black Space Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1998_inspace/rg-carlos.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(In_Space)",
    "locator": "In Space personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Carlos rides a personal Galaxy Glider, a jetboard that flies through space and leaves both arms free to fight.",
    "kind": "mount",
    "src": [
     "s2"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Carlos's kit is the Lunar Lance and Astro Blaster. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Carlos fights with the Lunar Lance and Astro Blaster, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Lunar Lance and Astro Blaster nor the suit gives Carlos command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Carlos's attacks come from the Lunar Lance and Astro Blaster; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Carlos's attacks come from the Lunar Lance and Astro Blaster, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Carlos's damage comes from the Lunar Lance and Astro Blaster, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Carlos fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Carlos meets enemies openly in a bright suit with a roll call, relying on the Lunar Lance and Astro Blaster and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Carlos's wrist communicator and Astro Morpher both teleport the wearer, including straight back to the Megaship.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Carlos's abilities are the Lunar Lance and Astro Blaster. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Carlos stays at human height with the Lunar Lance and Astro Blaster; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Carlos is a male character in Power Rangers In Space, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Carlos's suit is black, not red, from helmet to boots in this Power Rangers In Space form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Carlos is past high school by this season, crewing the Astro Megaship full time.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Carlos morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Black Ranger mantle, with the Lunar Lance and Astro Blaster.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Black Ranger|Danny Delgado · Wild Force · Black Bison Wild Force Ranger": {
  "identity": "rangers:Black Ranger|Danny Delgado · Wild Force · Black Bison Wild Force Ranger",
  "continuity": "Power Rangers Wild Force (US live-action television), Danny Delgado as Black Bison Wild Force Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2002_wildforce/rg-danny.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Wild_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Wild_Force)",
    "locator": "Wild Force personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Danny fights on the ground here with enhanced strength and the Black Bison Axe; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Danny's kit is enhanced strength and the Black Bison Axe. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Danny fights with enhanced strength and the Black Bison Axe, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither enhanced strength and the Black Bison Axe nor the suit gives Danny command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Danny's attacks come from enhanced strength and the Black Bison Axe; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Danny's attacks come from enhanced strength and the Black Bison Axe, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Danny's damage comes from enhanced strength and the Black Bison Axe, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Danny fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Danny meets enemies openly in a bright suit with a roll call, relying on enhanced strength and the Black Bison Axe and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Danny reaches fights on foot, by vehicle or with the team's transport; the personal kit is enhanced strength and the Black Bison Axe.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Danny's abilities are enhanced strength and the Black Bison Axe. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Danny stays at human height with enhanced strength and the Black Bison Axe; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Danny is a male character in Power Rangers Wild Force, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Danny's suit is black, not red, from helmet to boots in this Power Rangers Wild Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Danny is a grown member of the Animarium team, not a child, a point the cited page supports.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Danny morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Black Ranger mantle, with enhanced strength and the Black Bison Axe.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Black Ranger|Tommy Oliver · Dino Thunder · Black Dino Ranger": {
  "identity": "rangers:Black Ranger|Tommy Oliver · Dino Thunder · Black Dino Ranger",
  "continuity": "Power Rangers Dino Thunder (US live-action television), Tommy Oliver as Black Dino Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2004_dinothunder/rg-tommy.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Dino_Thunder_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Dino_Thunder)",
    "locator": "Dino Thunder personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Tommy fights on the ground here with invisibility and the Brachio Staff; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Tommy's kit is invisibility and the Brachio Staff. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Tommy fights with invisibility and the Brachio Staff, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "yes",
    "why": "Tommy's most used Brachio Staff attack is the Wave Strike, which hits with water.",
    "kind": "water-control",
    "src": [
     "s3"
    ]
   },
   "fire": {
    "decision": "yes",
    "why": "Tommy's Brachio Staff has a Fire Strike mode, one of its four elemental attacks.",
    "kind": "fire-weapon",
    "src": [
     "s3"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Tommy's attacks come from invisibility and the Brachio Staff, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Tommy's damage comes from invisibility and the Brachio Staff, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Tommy fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Tommy turns invisible with the power of the Black Dino Gem, a point the cited page supports.",
    "kind": "invisibility",
    "src": [
     "s2"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Tommy reaches fights on foot, by vehicle or with the team's transport; the personal kit is invisibility and the Brachio Staff.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Tommy's abilities are invisibility and the Brachio Staff. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Tommy stays at human height with invisibility and the Brachio Staff; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Tommy is a male character in Power Rangers Dino Thunder, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Tommy's suit is black, not red, from helmet to boots in this Power Rangers Dino Thunder form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Tommy is a grown teacher and paleontologist by this season, mentoring the high school Rangers.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Tommy morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Black Ranger mantle, with invisibility and the Brachio Staff.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Black Ranger|Will Aton · Operation Overdrive · Black Overdrive Ranger": {
  "identity": "rangers:Black Ranger|Will Aton · Operation Overdrive · Black Overdrive Ranger",
  "continuity": "Power Rangers Operation Overdrive (US live-action television), Will Aton as Black Overdrive Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2007_operationoverdrive/rg-will.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Operation_Overdrive_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Operation_Overdrive)",
    "locator": "Operation Overdrive personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Will_Aston",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Will's own HoverTek Cycle is built for air or land combat and has a helicopter-type Hover Mode.",
    "kind": "mount",
    "src": [
     "s3"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Will's kit is enhanced senses, spy skills, the Drive Slammer and the HoverTek Cycle. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Will fights with enhanced senses, spy skills, the Drive Slammer and the HoverTek Cycle, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither enhanced senses, spy skills, the Drive Slammer and the HoverTek Cycle nor the suit gives Will command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Will's attacks come from enhanced senses, spy skills, the Drive Slammer and the HoverTek Cycle; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Will's attacks come from enhanced senses, spy skills, the Drive Slammer and the HoverTek Cycle, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Will's damage comes from enhanced senses, spy skills, the Drive Slammer and the HoverTek Cycle, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Will fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Will is a professional spy who can break into a secure bank past infrared lasers without being detected.",
    "kind": "infiltration",
    "src": [
     "s4"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Will reaches fights on foot, by vehicle or with the team's transport; the personal kit is enhanced senses, spy skills, the Drive Slammer and the HoverTek Cycle.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Will's abilities are enhanced senses, spy skills, the Drive Slammer and the HoverTek Cycle. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Will stays at human height with enhanced senses, spy skills, the Drive Slammer and the HoverTek Cycle; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Will is a male character in Power Rangers Operation Overdrive, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Will's suit is black, not red, from helmet to boots in this Power Rangers Operation Overdrive form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Will is recruited for an existing professional specialty, not a child character.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Will morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Black Ranger mantle, with enhanced senses, spy skills, the Drive Slammer and the HoverTek Cycle.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Black Ranger|Dillon · RPM · Ranger Black": {
  "identity": "rangers:Black Ranger|Dillon · RPM · Ranger Black",
  "continuity": "Power Rangers RPM (US live-action television), Dillon as Ranger Black",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2009_rpm/rg-dillon.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(RPM)",
    "locator": "RPM personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_RPM",
    "locator": "Characters and episode summaries"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Dillon fights on the ground here with cyborg hardware and an invincibility shield; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Dillon's kit is cyborg hardware and an invincibility shield. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Dillon fights with cyborg hardware and an invincibility shield, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither cyborg hardware and an invincibility shield nor the suit gives Dillon command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Dillon's attacks come from cyborg hardware and an invincibility shield; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Dillon's attacks come from cyborg hardware and an invincibility shield, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Dillon's damage comes from cyborg hardware and an invincibility shield, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Dillon fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Dillon meets enemies openly in a bright suit with a roll call, relying on cyborg hardware and an invincibility shield and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Dillon reaches fights on foot, by vehicle or with the team's transport; the personal kit is cyborg hardware and an invincibility shield.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Dillon's shield stops damage for five seconds and his Venjix hardware boosts strength; both prevent harm and neither mends it.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Dillon stays at human height with cyborg hardware and an invincibility shield; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Dillon is a male character in Power Rangers RPM, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Dillon's suit is black, not red, from helmet to boots in this Power Rangers RPM form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Dillon is an adult survivor serving the Corinth military project.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Dillon morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Black Ranger mantle, with cyborg hardware and an invincibility shield.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Black Ranger|Jake Holling · Megaforce · Megaforce Black Ranger": {
  "identity": "rangers:Black Ranger|Jake Holling · Megaforce · Megaforce Black Ranger",
  "continuity": "Power Rangers Megaforce (US live-action television), Jake Holling as Megaforce Black Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2013_megaforce/rg-jake.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Power_Cards",
    "locator": "Megaforce Power Card list by Ranger"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Megaforce",
    "locator": "Plot: Gosei recruits five teenagers"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Jake fights on the ground here with the Snake Axe and earth Power Cards; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Jake's kit is the Snake Axe and earth Power Cards. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Jake fights with the Snake Axe and earth Power Cards, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Snake Axe and earth Power Cards nor the suit gives Jake command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Jake's attacks come from the Snake Axe and earth Power Cards; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Jake's attacks come from the Snake Axe and earth Power Cards, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "Jake's Megaquake card, Sparquake, produces electricity from ground vibrations.",
    "kind": "electric-control",
    "src": [
     "s2"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Jake fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Jake meets enemies openly in a bright suit with a roll call, relying on the Snake Axe and earth Power Cards and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Jake reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Snake Axe and earth Power Cards.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Jake's abilities are the Snake Axe and earth Power Cards. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Jake stays at human height with the Snake Axe and earth Power Cards; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Jake is a male character in Power Rangers Megaforce, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Jake's suit is black, not red, from helmet to boots in this Power Rangers Megaforce form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Jake is one of the five teenagers Gosei recruits, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Jake morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Black Ranger mantle, with the Snake Axe and earth Power Cards.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Black Ranger|Chase Randall · Dino Charge · Dino Charge Black Ranger": {
  "identity": "rangers:Black Ranger|Chase Randall · Dino Charge · Dino Charge Black Ranger",
  "continuity": "Power Rangers Dino Charge (US live-action television), Chase Randall as Dino Charge Black Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2015_dinocharge/rg-chase.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Dino_Charge)",
    "locator": "Dino Charge personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Dino_Charge",
    "locator": "Characters section"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Chase fights on the ground here with skating, marksmanship and the Para Chopper; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Chase's kit is skating, marksmanship and the Para Chopper. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Chase fights with skating, marksmanship and the Para Chopper, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither skating, marksmanship and the Para Chopper nor the suit gives Chase command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Chase's attacks come from skating, marksmanship and the Para Chopper; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Chase's attacks come from skating, marksmanship and the Para Chopper, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Chase's damage comes from skating, marksmanship and the Para Chopper, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Chase fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Chase meets enemies openly in a bright suit with a roll call, relying on skating, marksmanship and the Para Chopper and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Chase reaches fights on foot, by vehicle or with the team's transport; the personal kit is skating, marksmanship and the Para Chopper.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Chase's abilities are skating, marksmanship and the Para Chopper. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Chase stays at human height with skating, marksmanship and the Para Chopper; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Chase is a male character in Power Rangers Dino Charge, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Chase's suit is black, not red, from helmet to boots in this Power Rangers Dino Charge form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Chase is introduced by a job at the Amber Beach museum, not as a child or student.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Chase morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Black Ranger mantle, with skating, marksmanship and the Para Chopper.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Black Ranger|Javi Garcia · Dino Fury · Dino Fury Black Ranger": {
  "identity": "rangers:Black Ranger|Javi Garcia · Dino Fury · Dino Fury Black Ranger",
  "continuity": "Power Rangers Dino Fury (US live-action television), Javi Garcia as Dino Fury Black Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2021_dinofury/rg-javi.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://www.rangercentral.com/database/2021_dinofury/ar-keys.php",
    "locator": "Dino Fury Key list and effects"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Dino_Fury",
    "locator": "Characters section"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Dino_Fury_Keys",
    "locator": "Electro, Blazing and Freeze Key entries"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Javi fights on the ground here with music, the Chromafury Saber and Freeze Battle Armor; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Javi's kit is music, the Chromafury Saber and Freeze Battle Armor. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Javi fights with music, the Chromafury Saber and Freeze Battle Armor, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither music, the Chromafury Saber and Freeze Battle Armor nor the suit gives Javi command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Javi's attacks come from music, the Chromafury Saber and Freeze Battle Armor; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "yes",
    "why": "Javi receives the Freeze Key, which unlocks armor with ice-based attacks.",
    "kind": "ice-weapon",
    "src": [
     "s4"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Javi's damage comes from music, the Chromafury Saber and Freeze Battle Armor, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Javi fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Javi meets enemies openly in a bright suit with a roll call, relying on music, the Chromafury Saber and Freeze Battle Armor and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Javi reaches fights on foot, by vehicle or with the team's transport; the personal kit is music, the Chromafury Saber and Freeze Battle Armor.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Javi's abilities are music, the Chromafury Saber and Freeze Battle Armor. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Javi stays at human height with music, the Chromafury Saber and Freeze Battle Armor; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Javi is a male character in Power Rangers Dino Fury, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Javi's suit is black, not red, from helmet to boots in this Power Rangers Dino Fury form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Javi is one of the teenagers who join Zayto, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Javi morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Black Ranger mantle, with music, the Chromafury Saber and Freeze Battle Armor.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Black Ranger|Javi Garcia · Cosmic Fury · Cosmic Fury Black Ranger": {
  "identity": "rangers:Black Ranger|Javi Garcia · Cosmic Fury · Cosmic Fury Black Ranger",
  "continuity": "Power Rangers Cosmic Fury (US live-action television), Javi Garcia as Cosmic Fury Black Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2023_cosmicfury/rg-javi.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Cosmic_Fury",
    "locator": "Characters and episode summaries"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Dino_Fury_Keys",
    "locator": "Electro, Blazing and Freeze Key entries"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Javi fights on the ground here with the Stego Spike Axe and a prosthetic arm; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Javi's kit is the Stego Spike Axe and a prosthetic arm. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Javi fights with the Stego Spike Axe and a prosthetic arm, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Stego Spike Axe and a prosthetic arm nor the suit gives Javi command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Javi's attacks come from the Stego Spike Axe and a prosthetic arm; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Javi's attacks come from the Stego Spike Axe and a prosthetic arm, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Javi's damage comes from the Stego Spike Axe and a prosthetic arm, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Javi fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Javi meets enemies openly in a bright suit with a roll call, relying on the Stego Spike Axe and a prosthetic arm and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Javi reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Stego Spike Axe and a prosthetic arm.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Javi's abilities are the Stego Spike Axe and a prosthetic arm. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Javi stays at human height with the Stego Spike Axe and a prosthetic arm; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Javi is a male character in Power Rangers Cosmic Fury, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Javi's suit is black, not red, from helmet to boots in this Power Rangers Cosmic Fury form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Javi is a grown veteran by this later season, fighting off-world full time.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Javi morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Black Ranger mantle, with the Stego Spike Axe and a prosthetic arm.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Aisha Campbell · Mighty Morphin · Yellow Power Ranger": {
  "identity": "rangers:Yellow Ranger|Aisha Campbell · Mighty Morphin · Yellow Power Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Aisha Campbell as Yellow Power Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-aisha.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Aisha fights on the ground here with martial arts and the Power Daggers; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Aisha's kit is martial arts and the Power Daggers. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Aisha fights with martial arts and the Power Daggers, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither martial arts and the Power Daggers nor the suit gives Aisha command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Aisha's attacks come from martial arts and the Power Daggers; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Aisha's attacks come from martial arts and the Power Daggers, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Aisha's damage comes from martial arts and the Power Daggers, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Aisha fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Aisha meets enemies openly in a bright suit with a roll call, relying on martial arts and the Power Daggers and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Aisha teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Aisha's abilities are martial arts and the Power Daggers. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Aisha stays at human height with martial arts and the Power Daggers; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Aisha is a woman, played by an actress in Power Rangers Mighty Morphin.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Aisha's suit is yellow, not red, from helmet to boots in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Aisha is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Aisha morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with martial arts and the Power Daggers.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Aisha Campbell · Mighty Morphin · Yellow Ninja Ranger": {
  "identity": "rangers:Yellow Ranger|Aisha Campbell · Mighty Morphin · Yellow Ninja Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Aisha Campbell as Yellow Ninja Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-aisha.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Ninja_Rangers_(MMPR)",
    "locator": "Ninja powers list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Aisha fights on the ground here with the ninja robes: cloning, smokescreens, high leaps and super speed; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Aisha's kit is the ninja robes: cloning, smokescreens, high leaps and super speed. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Aisha fights with the ninja robes: cloning, smokescreens, high leaps and super speed, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the ninja robes: cloning, smokescreens, high leaps and super speed nor the suit gives Aisha command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Aisha's attacks come from the ninja robes: cloning, smokescreens, high leaps and super speed; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Aisha's attacks come from the ninja robes: cloning, smokescreens, high leaps and super speed, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Aisha's damage comes from the ninja robes: cloning, smokescreens, high leaps and super speed, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Aisha fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Aisha attacks from underground, vanishes behind smokescreens and strikes by surprise, a listed skill of the ninja form.",
    "kind": "infiltration",
    "src": [
     "s3"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Aisha teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Aisha's abilities are the ninja robes: cloning, smokescreens, high leaps and super speed. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Aisha stays at human height with the ninja robes: cloning, smokescreens, high leaps and super speed; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Aisha is a woman, played by an actress in Power Rangers Mighty Morphin.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Aisha's suit is yellow, not red, from helmet to boots in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Aisha is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Aisha morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with the ninja robes: cloning, smokescreens, high leaps and super speed.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Tideus · Alien Rangers · Yellow Aquitar Ranger": {
  "identity": "rangers:Yellow Ranger|Tideus · Alien Rangers · Yellow Aquitar Ranger",
  "continuity": "Power Rangers Alien Rangers (US live-action television), Tideus as Yellow Aquitar Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1996_alienrangers/rg-tideus.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Alien_Rangers_of_Aquitar",
    "locator": "Team overview"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Cestro",
    "locator": "Powers: hydrokinesis"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Tideus fights on the ground here with a sword, water power and telepathy; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Tideus's kit is a sword, water power and telepathy. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "yes",
    "why": "Tideus directs a personal Battle Borg by telepathy, using the mind alone.",
    "kind": "telepathy",
    "src": [
     "s2"
    ]
   },
   "aquatic": {
    "decision": "yes",
    "why": "Tideus is an Aquitian: the team lives by water and can manipulate water close to them.",
    "kind": "water-control",
    "src": [
     "s3"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Tideus's attacks come from a sword, water power and telepathy; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Tideus's attacks come from a sword, water power and telepathy, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Tideus's damage comes from a sword, water power and telepathy, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Tideus fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Tideus meets enemies openly in a bright suit with a roll call, relying on a sword, water power and telepathy and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Tideus beams between Aquitar, the Command Center and the battlefield, as every Zordon-era team does.",
    "kind": "self-teleport",
    "src": [
     "s4"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Tideus's abilities are a sword, water power and telepathy. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Tideus stays at human height with a sword, water power and telepathy; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Tideus is a male character in Power Rangers Alien Rangers, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Tideus's suit is yellow, not red, from helmet to boots in this Power Rangers Alien Rangers form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Tideus is an experienced adult Ranger from Aquitar who covers for the child-aged Earth team.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Tideus morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with a sword, water power and telepathy.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Tanya Sloan · Zeo · Zeo Ranger II - Yellow": {
  "identity": "rangers:Yellow Ranger|Tanya Sloan · Zeo · Zeo Ranger II - Yellow",
  "continuity": "Power Rangers Zeo (US live-action television), Tanya Sloan as Zeo Ranger II - Yellow",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1996_zeo/rg-tanya.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Tanya fights on the ground here with the Zeo II Power Clubs; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Tanya's kit is the Zeo II Power Clubs. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Tanya fights with the Zeo II Power Clubs, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Zeo II Power Clubs nor the suit gives Tanya command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Tanya's attacks come from the Zeo II Power Clubs; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Tanya's attacks come from the Zeo II Power Clubs, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Tanya's damage comes from the Zeo II Power Clubs, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Tanya fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Tanya meets enemies openly in a bright suit with a roll call, relying on the Zeo II Power Clubs and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Tanya teleports between the Power Chamber and the fight by communicator throughout Zeo.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Tanya's abilities are the Zeo II Power Clubs. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Tanya stays at human height with the Zeo II Power Clubs; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Tanya is a woman, played by an actress in Power Rangers Zeo.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Tanya's suit is yellow, not red, from helmet to boots in this Power Rangers Zeo form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Tanya is an Angel Grove High School student during Zeo, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Tanya morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with the Zeo II Power Clubs.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Ashley Hammond · Turbo · Yellow Turbo Ranger": {
  "identity": "rangers:Yellow Ranger|Ashley Hammond · Turbo · Yellow Turbo Ranger",
  "continuity": "Power Rangers Turbo (US live-action television), Ashley Hammond as Yellow Turbo Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1997_turbo/rg-ashley.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Turbo)",
    "locator": "Turbo personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Ashley fights on the ground here with the Turbo Star Chargers; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Ashley's kit is the Turbo Star Chargers. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Ashley fights with the Turbo Star Chargers, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Turbo Star Chargers nor the suit gives Ashley command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Ashley's attacks come from the Turbo Star Chargers; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Ashley's attacks come from the Turbo Star Chargers, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "Ashley's personal weapons are the Turbo Star Chargers, which charge powerful amounts of electricity for each strike.",
    "kind": "electric-weapon",
    "src": [
     "s2"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Ashley fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Ashley meets enemies openly in a bright suit with a roll call, relying on the Turbo Star Chargers and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Ashley uses the Turbo team's wrist communicator to teleport as well as to talk.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Ashley's abilities are the Turbo Star Chargers. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Ashley stays at human height with the Turbo Star Chargers; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Ashley is a woman, played by an actress in Power Rangers Turbo.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Ashley's suit is yellow, not red, from helmet to boots in this Power Rangers Turbo form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Ashley is still a school-age member of the Turbo team, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Ashley morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with the Turbo Star Chargers.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Tanya Sloan · Turbo · Yellow Turbo Ranger": {
  "identity": "rangers:Yellow Ranger|Tanya Sloan · Turbo · Yellow Turbo Ranger",
  "continuity": "Power Rangers Turbo (US live-action television), Tanya Sloan as Yellow Turbo Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1997_turbo/rg-tanya.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Turbo)",
    "locator": "Turbo personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Tanya fights on the ground here with the Turbo Star Chargers; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Tanya's kit is the Turbo Star Chargers. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Tanya fights with the Turbo Star Chargers, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Turbo Star Chargers nor the suit gives Tanya command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Tanya's attacks come from the Turbo Star Chargers; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Tanya's attacks come from the Turbo Star Chargers, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "Tanya's personal weapons are the Turbo Star Chargers, which charge powerful amounts of electricity for each strike.",
    "kind": "electric-weapon",
    "src": [
     "s2"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Tanya fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Tanya meets enemies openly in a bright suit with a roll call, relying on the Turbo Star Chargers and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Tanya uses the Turbo team's wrist communicator to teleport as well as to talk.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Tanya's abilities are the Turbo Star Chargers. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Tanya stays at human height with the Turbo Star Chargers; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Tanya is a woman, played by an actress in Power Rangers Turbo.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Tanya's suit is yellow, not red, from helmet to boots in this Power Rangers Turbo form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Tanya is still a school-age member of the Turbo team, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Tanya morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with the Turbo Star Chargers.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Ashley Hammond · In Space · Yellow Space Ranger": {
  "identity": "rangers:Yellow Ranger|Ashley Hammond · In Space · Yellow Space Ranger",
  "continuity": "Power Rangers In Space (US live-action television), Ashley Hammond as Yellow Space Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1998_inspace/rg-ashley.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(In_Space)",
    "locator": "In Space personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Ashley rides a personal Galaxy Glider, a jetboard that flies through space and leaves both arms free to fight.",
    "kind": "mount",
    "src": [
     "s2"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Ashley's kit is the Star Slinger and its energy pellets. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Ashley fights with the Star Slinger and its energy pellets, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Star Slinger and its energy pellets nor the suit gives Ashley command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Ashley's attacks come from the Star Slinger and its energy pellets; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Ashley's attacks come from the Star Slinger and its energy pellets, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Ashley's damage comes from the Star Slinger and its energy pellets, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Ashley fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Ashley meets enemies openly in a bright suit with a roll call, relying on the Star Slinger and its energy pellets and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Ashley's wrist communicator and Astro Morpher both teleport the wearer, including straight back to the Megaship.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Ashley's abilities are the Star Slinger and its energy pellets. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Ashley stays at human height with the Star Slinger and its energy pellets; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Ashley is a woman, played by an actress in Power Rangers In Space.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Ashley's suit is yellow, not red, from helmet to boots in this Power Rangers In Space form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Ashley is past high school by this season, crewing the Astro Megaship full time.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Ashley morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with the Star Slinger and its energy pellets.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Maya · Lost Galaxy · Yellow Galaxy Ranger": {
  "identity": "rangers:Yellow Ranger|Maya · Lost Galaxy · Yellow Galaxy Ranger",
  "continuity": "Power Rangers Lost Galaxy (US live-action television), Maya as Yellow Galaxy Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1999_lostgalaxy/rg-maya.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Lost_Galaxy_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Lost_Galaxy)",
    "locator": "Lost Galaxy personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://www.rangercentral.com/database/1999_lostgalaxy/prlg-ar-vehicles.htm",
    "locator": "Vehicles: Jet Jammers entry"
   },
   "s5": {
    "url": "https://powerrangers.fandom.com/wiki/Maya",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Maya flies with the team on Jet Jammers, one-person aircraft built for the Galaxy Rangers.",
    "kind": "pilot",
    "src": [
     "s4"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Maya's kit is the Yellow Transdagger, lightning, empathy with animals and a Jet Jammer. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Maya fights with the Yellow Transdagger, lightning, empathy with animals and a Jet Jammer, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Yellow Transdagger, lightning, empathy with animals and a Jet Jammer nor the suit gives Maya command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Maya's attacks come from the Yellow Transdagger, lightning, empathy with animals and a Jet Jammer; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Maya's attacks come from the Yellow Transdagger, lightning, empathy with animals and a Jet Jammer, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "Maya is the first Yellow Ranger with electricity as an element; her Transdagger and Delta Daggers carry lightning.",
    "kind": "electric-control",
    "src": [
     "s5"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Maya fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Maya meets enemies openly in a bright suit with a roll call, relying on the Yellow Transdagger, lightning, empathy with animals and a Jet Jammer and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Maya reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Yellow Transdagger, lightning, empathy with animals and a Jet Jammer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Maya's abilities are the Yellow Transdagger, lightning, empathy with animals and a Jet Jammer. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Maya stays at human height with the Yellow Transdagger, lightning, empathy with animals and a Jet Jammer; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Maya is a woman, played by an actress in Power Rangers Lost Galaxy.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Maya's suit is yellow, not red, from helmet to boots in this Power Rangers Lost Galaxy form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Maya is an adult crew member or settler aboard Terra Venture.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Maya morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with the Yellow Transdagger, lightning, empathy with animals and a Jet Jammer.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Kelsey Winslow · Lightspeed Rescue · Yellow Lightspeed Rescue Ranger": {
  "identity": "rangers:Yellow Ranger|Kelsey Winslow · Lightspeed Rescue · Yellow Lightspeed Rescue Ranger",
  "continuity": "Power Rangers Lightspeed Rescue (US live-action television), Kelsey Winslow as Yellow Lightspeed Rescue Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2000_lightspeedrescue/rg-kelsey.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Lightspeed_Rescue_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Lightspeed_Rescue)",
    "locator": "Lightspeed Rescue personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Kelsey fights on the ground here with climbing, extreme sports and the Rescue Claw; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Kelsey's kit is climbing, extreme sports and the Rescue Claw. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Kelsey fights with climbing, extreme sports and the Rescue Claw, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither climbing, extreme sports and the Rescue Claw nor the suit gives Kelsey command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Kelsey's attacks come from climbing, extreme sports and the Rescue Claw; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Kelsey's attacks come from climbing, extreme sports and the Rescue Claw, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Kelsey's damage comes from climbing, extreme sports and the Rescue Claw, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Kelsey fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Kelsey meets enemies openly in a bright suit with a roll call, relying on climbing, extreme sports and the Rescue Claw and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Kelsey reaches fights on foot, by vehicle or with the team's transport; the personal kit is climbing, extreme sports and the Rescue Claw.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Kelsey's abilities are climbing, extreme sports and the Rescue Claw. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Kelsey stays at human height with climbing, extreme sports and the Rescue Claw; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Kelsey is a woman, played by an actress in Power Rangers Lightspeed Rescue.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Kelsey's suit is yellow, not red, from helmet to boots in this Power Rangers Lightspeed Rescue form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Kelsey is an adult recruited for an established rescue career.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Kelsey morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with climbing, extreme sports and the Rescue Claw.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Katie Walker · Time Force · Yellow Time Force Ranger": {
  "identity": "rangers:Yellow Ranger|Katie Walker · Time Force · Yellow Time Force Ranger",
  "continuity": "Power Rangers Time Force (US live-action television), Katie Walker as Yellow Time Force Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2001_timeforce/rg-katie.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Time_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Time_Force)",
    "locator": "Time Force personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Katie fights on the ground here with superhuman strength; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Katie's kit is superhuman strength. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Katie fights with superhuman strength, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither superhuman strength nor the suit gives Katie command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Katie's attacks come from superhuman strength; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Katie's attacks come from superhuman strength, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Katie's damage comes from superhuman strength, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Katie fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Katie meets enemies openly in a bright suit with a roll call, relying on superhuman strength and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Katie reaches fights on foot, by vehicle or with the team's transport; the personal kit is superhuman strength.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Katie's abilities are superhuman strength. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Katie stays at human height with superhuman strength; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Katie is a woman, played by an actress in Power Rangers Time Force.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Katie's suit is yellow, not red, from helmet to boots in this Power Rangers Time Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Katie is a working adult, not a child or a school student, a point the cited page supports.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Katie morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with superhuman strength.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Taylor Earheart · Wild Force · Yellow Eagle Wild Force Ranger": {
  "identity": "rangers:Yellow Ranger|Taylor Earheart · Wild Force · Yellow Eagle Wild Force Ranger",
  "continuity": "Power Rangers Wild Force (US live-action television), Taylor Earheart as Yellow Eagle Wild Force Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2002_wildforce/rg-taylor.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Wild_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Wild_Force)",
    "locator": "Wild Force personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Taylor_Earhardt",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Taylor summons eagle wings from under her arms and flies with them as the Yellow Eagle Ranger.",
    "kind": "powered-flight",
    "src": [
     "s4"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Taylor's kit is the Golden Eagle Sword and eagle wings. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Taylor fights with the Golden Eagle Sword and eagle wings, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Golden Eagle Sword and eagle wings nor the suit gives Taylor command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Taylor's attacks come from the Golden Eagle Sword and eagle wings; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Taylor's attacks come from the Golden Eagle Sword and eagle wings, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Taylor's damage comes from the Golden Eagle Sword and eagle wings, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Taylor fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Taylor meets enemies openly in a bright suit with a roll call, relying on the Golden Eagle Sword and eagle wings and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Taylor reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Golden Eagle Sword and eagle wings.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Taylor's abilities are the Golden Eagle Sword and eagle wings. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Taylor stays at human height with the Golden Eagle Sword and eagle wings; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Taylor is a woman, played by an actress in Power Rangers Wild Force.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Taylor's suit is yellow, not red, from helmet to boots in this Power Rangers Wild Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Taylor is a grown member of the Animarium team, not a child.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Taylor morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with the Golden Eagle Sword and eagle wings.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Waldo \"Dustin\" Brooks · Ninja Storm · Yellow Power Ranger": {
  "identity": "rangers:Yellow Ranger|Waldo \"Dustin\" Brooks · Ninja Storm · Yellow Power Ranger",
  "continuity": "Power Rangers Ninja Storm (US live-action television), Waldo \"Dustin\" Brooks as Yellow Power Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2003_ninjastorm/rg-dustin.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Ninja_Storm_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Ninja_Storm)",
    "locator": "Ninja Storm personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Tori_Hanson",
    "locator": "Powers: stealth shared by Ninja Storm Rangers"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Dustin flies a Ninja Glider, the aerial transport the Wind Rangers summon from their belts.",
    "kind": "glide",
    "src": [
     "s3"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Dustin's kit is earth techniques, ninja speed, the Lion Hammer and a Ninja Glider. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Dustin fights with earth techniques, ninja speed, the Lion Hammer and a Ninja Glider, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither earth techniques, ninja speed, the Lion Hammer and a Ninja Glider nor the suit gives Dustin command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Dustin's attacks come from earth techniques, ninja speed, the Lion Hammer and a Ninja Glider; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Dustin's attacks come from earth techniques, ninja speed, the Lion Hammer and a Ninja Glider, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Dustin's damage comes from earth techniques, ninja speed, the Lion Hammer and a Ninja Glider, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Dustin fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Dustin shares the ninja stealth that lets the Ninja Storm Rangers evade detection by normal people.",
    "kind": "infiltration",
    "src": [
     "s4"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Dustin reaches fights on foot, by vehicle or with the team's transport; the personal kit is earth techniques, ninja speed, the Lion Hammer and a Ninja Glider.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Dustin's abilities are earth techniques, ninja speed, the Lion Hammer and a Ninja Glider. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Dustin stays at human height with earth techniques, ninja speed, the Lion Hammer and a Ninja Glider; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Dustin is a male character in Power Rangers Ninja Storm, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Dustin's suit is yellow, not red, from helmet to boots in this Power Rangers Ninja Storm form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Dustin is a young adult at a ninja academy; the show marks Tori, a teammate, turning 18.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Dustin morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with earth techniques, ninja speed, the Lion Hammer and a Ninja Glider.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Kira Ford · Dino Thunder · Yellow Dino Ranger": {
  "identity": "rangers:Yellow Ranger|Kira Ford · Dino Thunder · Yellow Dino Ranger",
  "continuity": "Power Rangers Dino Thunder (US live-action television), Kira Ford as Yellow Dino Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2004_dinothunder/rg-kira.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Dino_Thunder_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Dino_Thunder)",
    "locator": "Dino Thunder personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Kira_Ford",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Kira's Super Dino Mode gives her suit wings, and she attacks from the air with her Ptera Grips.",
    "kind": "glide",
    "src": [
     "s4"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Kira's kit is the Ptera scream, the Ptera Grips and suit wings. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Kira fights with the Ptera scream, the Ptera Grips and suit wings, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Ptera scream, the Ptera Grips and suit wings nor the suit gives Kira command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Kira's attacks come from the Ptera scream, the Ptera Grips and suit wings; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Kira's attacks come from the Ptera scream, the Ptera Grips and suit wings, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Kira's damage comes from the Ptera scream, the Ptera Grips and suit wings, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Kira fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Kira meets enemies openly in a bright suit with a roll call, relying on the Ptera scream, the Ptera Grips and suit wings and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Kira reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Ptera scream, the Ptera Grips and suit wings.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Kira's abilities are the Ptera scream, the Ptera Grips and suit wings. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Kira stays at human height with the Ptera scream, the Ptera Grips and suit wings; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Kira is a woman, played by an actress in Power Rangers Dino Thunder.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Kira's suit is yellow, not red, from helmet to boots in this Power Rangers Dino Thunder form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Kira is a Reefside High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Kira morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with the Ptera scream, the Ptera Grips and suit wings.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Elizabeth \"Z\" Delgado · S.P.D. · Yellow S.P.D. Ranger": {
  "identity": "rangers:Yellow Ranger|Elizabeth \"Z\" Delgado · S.P.D. · Yellow S.P.D. Ranger",
  "continuity": "Power Rangers S.P.D. (US live-action television), Elizabeth \"Z\" Delgado as Yellow S.P.D. Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2005_spd/rg-z.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_S.P.D._characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(S.P.D.)",
    "locator": "S.P.D. personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Z fights on the ground here with copies of herself and the Deltamax Striker; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Z's kit is copies of herself and the Deltamax Striker. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Z fights with copies of herself and the Deltamax Striker, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither copies of herself and the Deltamax Striker nor the suit gives Z command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Z's attacks come from copies of herself and the Deltamax Striker; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Z's attacks come from copies of herself and the Deltamax Striker, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Z's damage comes from copies of herself and the Deltamax Striker, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Z fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Z meets enemies openly in a bright suit with a roll call, relying on copies of herself and the Deltamax Striker and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Z reaches fights on foot, by vehicle or with the team's transport; the personal kit is copies of herself and the Deltamax Striker.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Z's abilities are copies of herself and the Deltamax Striker. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Z stays at human height with copies of herself and the Deltamax Striker; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Z is a woman, played by an actress in Power Rangers S.P.D., a point the cited page supports.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Z's suit is yellow, not red, from helmet to boots in this Power Rangers S.P.D. form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Z is a serving Space Patrol Delta officer; teammate Bridge is 21.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Z morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with copies of herself and the Deltamax Striker.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Lily Chilman · Jungle Fury · Yellow Cheetah Ranger": {
  "identity": "rangers:Yellow Ranger|Lily Chilman · Jungle Fury · Yellow Cheetah Ranger",
  "continuity": "Power Rangers Jungle Fury (US live-action television), Lily Chilman as Yellow Cheetah Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2008_junglefury/rg-lily.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Jungle_Fury_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Jungle_Fury)",
    "locator": "Jungle Fury personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Lily fights on the ground here with the Cheetah Spirit and Jungle Bo; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Lily's kit is the Cheetah Spirit and Jungle Bo. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Lily fights with the Cheetah Spirit and Jungle Bo, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Cheetah Spirit and Jungle Bo nor the suit gives Lily command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Lily's attacks come from the Cheetah Spirit and Jungle Bo; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Lily's attacks come from the Cheetah Spirit and Jungle Bo, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "Lily's Jungle Bo channels her animal spirit in electrical blasts, and her Battle Claws carry a charge.",
    "kind": "electric-weapon",
    "src": [
     "s3"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Lily fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Lily meets enemies openly in a bright suit with a roll call, relying on the Cheetah Spirit and Jungle Bo and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Lily reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Cheetah Spirit and Jungle Bo.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Lily's abilities are the Cheetah Spirit and Jungle Bo. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Lily stays at human height with the Cheetah Spirit and Jungle Bo; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Lily is a woman, played by an actress in Power Rangers Jungle Fury.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Lily's suit is yellow, not red, from helmet to boots in this Power Rangers Jungle Fury form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Lily is an adult martial artist of the Order of the Claw; Casey and Lily are 18.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Lily morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with the Cheetah Spirit and Jungle Bo.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Lily Chilman · Jungle Fury · Jungle Master Yellow Ranger": {
  "identity": "rangers:Yellow Ranger|Lily Chilman · Jungle Fury · Jungle Master Yellow Ranger",
  "continuity": "Power Rangers Jungle Fury (US live-action television), Lily Chilman as Jungle Master Yellow Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2008_junglefury/rg-lily.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Jungle_Fury_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Jungle_Fury)",
    "locator": "Jungle Fury personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Lily's Jungle Master jets push short dashes across the battlefield, with a brief hover at most, so this is a ground-fighting upgrade.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Lily's kit is the Cheetah Spirit, Claw Boosters and propulsion jets. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Lily fights with the Cheetah Spirit, Claw Boosters and propulsion jets, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Cheetah Spirit, Claw Boosters and propulsion jets nor the suit gives Lily command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Lily's attacks come from the Cheetah Spirit, Claw Boosters and propulsion jets; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Lily's attacks come from the Cheetah Spirit, Claw Boosters and propulsion jets, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Lily trades the electric Battle Claws for Claw Boosters in Jungle Master Mode, held at nearly all times and driven by animal spirit.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Lily fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Lily meets enemies openly in a bright suit with a roll call, relying on the Cheetah Spirit, Claw Boosters and propulsion jets and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Lily reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Cheetah Spirit, Claw Boosters and propulsion jets.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Lily's abilities are the Cheetah Spirit, Claw Boosters and propulsion jets. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Lily stays at human height with the Cheetah Spirit, Claw Boosters and propulsion jets; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Lily is a woman, played by an actress in Power Rangers Jungle Fury.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Lily's suit is yellow, not red, from helmet to boots in this Power Rangers Jungle Fury form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Lily is an adult martial artist of the Order of the Claw; Casey and Lily are 18.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Lily morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with the Cheetah Spirit, Claw Boosters and propulsion jets.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Summer Landsdown · RPM · Ranger Yellow": {
  "identity": "rangers:Yellow Ranger|Summer Landsdown · RPM · Ranger Yellow",
  "continuity": "Power Rangers RPM (US live-action television), Summer Landsdown as Ranger Yellow",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2009_rpm/rg-summer.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(RPM)",
    "locator": "RPM personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_RPM",
    "locator": "Characters and episode summaries"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Summer fights on the ground here with enhanced agility, the Zip Charger and focused energy surges; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Summer's kit is enhanced agility, the Zip Charger and focused energy surges. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Summer fights with enhanced agility, the Zip Charger and focused energy surges, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither enhanced agility, the Zip Charger and focused energy surges nor the suit gives Summer command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Summer's attacks come from enhanced agility, the Zip Charger and focused energy surges; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Summer's attacks come from enhanced agility, the Zip Charger and focused energy surges, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Summer reads energy signatures and focuses that flow into surges of force; it is bio-field energy and is described apart from electricity.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Summer fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Summer meets enemies openly in a bright suit with a roll call, relying on enhanced agility, the Zip Charger and focused energy surges and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Summer reaches fights on foot, by vehicle or with the team's transport; the personal kit is enhanced agility, the Zip Charger and focused energy surges.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Summer's abilities are enhanced agility, the Zip Charger and focused energy surges. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Summer stays at human height with enhanced agility, the Zip Charger and focused energy surges; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Summer is a woman, played by an actress in Power Rangers RPM.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Summer's suit is yellow, not red, from helmet to boots in this Power Rangers RPM form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Summer is an adult survivor serving the Corinth military project.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Summer morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with enhanced agility, the Zip Charger and focused energy surges.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Emily · Samurai · Yellow Samurai Ranger": {
  "identity": "rangers:Yellow Ranger|Emily · Samurai · Yellow Samurai Ranger",
  "continuity": "Power Rangers Samurai (US live-action television), Emily as Yellow Samurai Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2011_samurai/rg-emily.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Samurai_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Samurai)",
    "locator": "Samurai personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Emily fights on the ground here with earth Symbol Power and the Earth Slicer; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Emily's kit is earth Symbol Power and the Earth Slicer. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Emily fights with earth Symbol Power and the Earth Slicer, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither earth Symbol Power and the Earth Slicer nor the suit gives Emily command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Emily's attacks come from earth Symbol Power and the Earth Slicer; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Emily's attacks come from earth Symbol Power and the Earth Slicer, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Emily's damage comes from earth Symbol Power and the Earth Slicer, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Emily fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Emily meets enemies openly in a bright suit with a roll call, relying on earth Symbol Power and the Earth Slicer and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Emily reaches fights on foot, by vehicle or with the team's transport; the personal kit is earth Symbol Power and the Earth Slicer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Emily's abilities are earth Symbol Power and the Earth Slicer. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Emily stays at human height with earth Symbol Power and the Earth Slicer; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Emily is a woman, played by an actress in Power Rangers Samurai.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Emily's suit is yellow, not red, from helmet to boots in this Power Rangers Samurai form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Emily is presented as a trained young adult who left home to serve as a samurai.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Emily morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with earth Symbol Power and the Earth Slicer.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Gia Moran · Megaforce · Megaforce Yellow Ranger": {
  "identity": "rangers:Yellow Ranger|Gia Moran · Megaforce · Megaforce Yellow Ranger",
  "continuity": "Power Rangers Megaforce (US live-action television), Gia Moran as Megaforce Yellow Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2013_megaforce/rg-gia.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Power_Cards",
    "locator": "Megaforce Power Card list by Ranger"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Megaforce",
    "locator": "Plot: Gosei recruits five teenagers"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Gia fights on the ground here with the Tiger Claw and earth Power Cards; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Gia's kit is the Tiger Claw and earth Power Cards. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Gia fights with the Tiger Claw and earth Power Cards, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Tiger Claw and earth Power Cards nor the suit gives Gia command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Gia's attacks come from the Tiger Claw and earth Power Cards; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Gia's attacks come from the Tiger Claw and earth Power Cards, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "Gia's Megaquake card, Sparquake, produces electricity from ground vibrations.",
    "kind": "electric-control",
    "src": [
     "s2"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Gia fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Gia meets enemies openly in a bright suit with a roll call, relying on the Tiger Claw and earth Power Cards and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Gia reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Tiger Claw and earth Power Cards.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Gia's abilities are the Tiger Claw and earth Power Cards. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Gia stays at human height with the Tiger Claw and earth Power Cards; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Gia is a woman, played by an actress in Power Rangers Megaforce.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Gia's suit is yellow, not red, from helmet to boots in this Power Rangers Megaforce form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Gia is one of the five teenagers Gosei recruits, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Gia morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with the Tiger Claw and earth Power Cards.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Gia Moran · Super Megaforce · Super Megaforce Yellow Ranger": {
  "identity": "rangers:Yellow Ranger|Gia Moran · Super Megaforce · Super Megaforce Yellow Ranger",
  "continuity": "Power Rangers Super Megaforce (US live-action television), Gia Moran as Super Megaforce Yellow Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2014_supermegaforce/rg-gia.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Megaforce",
    "locator": "Super Megaforce: Legendary transformations"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Power_Cards",
    "locator": "Megaforce Power Card list by Ranger"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Gia fights on the ground here with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Gia's kit is the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Gia fights with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys nor the suit gives Gia command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Gia's attacks come from the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Gia's attacks come from the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Gia's damage comes from the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Gia fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Gia meets enemies openly in a bright suit with a roll call, relying on the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Gia reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Gia's abilities are the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Gia stays at human height with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Gia is a woman, played by an actress in Power Rangers Super Megaforce.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Gia's suit is yellow, not red, from helmet to boots in this Power Rangers Super Megaforce form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Gia is the same teenager Gosei recruited, later in the same story, so this is a teenage or younger wearer.",
    "src": [
     "s2"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Gia morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Calvin Maxwell · Ninja Steel · Yellow Ninja Steel Ranger": {
  "identity": "rangers:Yellow Ranger|Calvin Maxwell · Ninja Steel · Yellow Ninja Steel Ranger",
  "continuity": "Power Rangers Ninja Steel (US live-action television), Calvin Maxwell as Yellow Ninja Steel Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2017_ninjasteel/rg-calvin.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://www.rangercentral.com/database/2017_ninjasteel/ar-powerstars.php",
    "locator": "Ninja Power Star list and effects"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Power_Rangers_Ninja_Steel",
    "locator": "Series overview: a new team of teenage Rangers"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Calvin fights on the ground here with mechanical skill and the Ninja Star Blade; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Calvin's kit is mechanical skill and the Ninja Star Blade. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Calvin fights with mechanical skill and the Ninja Star Blade, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither mechanical skill and the Ninja Star Blade nor the suit gives Calvin command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Calvin's attacks come from mechanical skill and the Ninja Star Blade; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Calvin's attacks come from mechanical skill and the Ninja Star Blade, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Calvin's damage comes from mechanical skill and the Ninja Star Blade, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Calvin fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Calvin meets enemies openly in a bright suit with a roll call, relying on mechanical skill and the Ninja Star Blade and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Calvin reaches fights on foot, by vehicle or with the team's transport; the personal kit is mechanical skill and the Ninja Star Blade.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Calvin's abilities are mechanical skill and the Ninja Star Blade. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Calvin stays at human height with mechanical skill and the Ninja Star Blade; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Calvin is a male character in Power Rangers Ninja Steel, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Calvin's suit is yellow, not red, from helmet to boots in this Power Rangers Ninja Steel form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Calvin is part of the show's team of teenage Rangers, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Calvin morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with mechanical skill and the Ninja Star Blade.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Zoey Reeves · Beast Morphers · Yellow Beast Morpher Ranger": {
  "identity": "rangers:Yellow Ranger|Zoey Reeves · Beast Morphers · Yellow Beast Morpher Ranger",
  "continuity": "Power Rangers Beast Morphers (US live-action television), Zoey Reeves as Yellow Beast Morpher Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2019_beastmorphers/rg-zoey.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Beast_Morphers)",
    "locator": "Beast Morphers personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Beast_Morphers",
    "locator": "Episode 1 summary"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Zoey fights on the ground here with jackrabbit leaps and the Beast-X armor; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Zoey's kit is jackrabbit leaps and the Beast-X armor. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Zoey fights with jackrabbit leaps and the Beast-X armor, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither jackrabbit leaps and the Beast-X armor nor the suit gives Zoey command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Zoey's attacks come from jackrabbit leaps and the Beast-X armor; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Zoey's attacks come from jackrabbit leaps and the Beast-X armor, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Zoey's damage comes from jackrabbit leaps and the Beast-X armor, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Zoey fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Zoey meets enemies openly in a bright suit with a roll call, relying on jackrabbit leaps and the Beast-X armor and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Zoey reaches fights on foot, by vehicle or with the team's transport; the personal kit is jackrabbit leaps and the Beast-X armor.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Zoey's abilities are jackrabbit leaps and the Beast-X armor. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Zoey stays at human height with jackrabbit leaps and the Beast-X armor; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Zoey is a woman, played by an actress in Power Rangers Beast Morphers.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Zoey's suit is yellow, not red, from helmet to boots in this Power Rangers Beast Morphers form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Zoey is one of the three teenage cadets Grid Battleforce selects, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Zoey morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with jackrabbit leaps and the Beast-X armor.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Ronny Robinson · Operation Overdrive · Yellow Ranger": {
  "identity": "rangers:Yellow Ranger|Ronny Robinson · Operation Overdrive · Yellow Ranger",
  "continuity": "Power Rangers Operation Overdrive (US live-action television), Ronny Robinson as Yellow Ranger",
  "sources": {
   "s1": {
    "url": "https://morphinlegacy.com/legacy-database/the-seasons/the-disney-era/xv-operation-overdrive/xv-rangers/veronica-ronny-robinson-yellow-overdrive-ranger/",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Operation_Overdrive_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Operation_Overdrive)",
    "locator": "Operation Overdrive personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Ronny pilots the S.H.A.R.C., a jet-like craft that is fast in the air and on water.",
    "kind": "pilot",
    "src": [
     "s3"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Ronny's kit is superhuman speed, race driving, the Drive Claws and piloting the S.H.A.R.C.. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Ronny fights with superhuman speed, race driving, the Drive Claws and piloting the S.H.A.R.C., all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither superhuman speed, race driving, the Drive Claws and piloting the S.H.A.R.C. nor the suit gives Ronny command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Ronny's attacks come from superhuman speed, race driving, the Drive Claws and piloting the S.H.A.R.C.; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Ronny's attacks come from superhuman speed, race driving, the Drive Claws and piloting the S.H.A.R.C., and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Ronny's damage comes from superhuman speed, race driving, the Drive Claws and piloting the S.H.A.R.C., which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Ronny fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Ronny meets enemies openly in a bright suit with a roll call, relying on superhuman speed, race driving, the Drive Claws and piloting the S.H.A.R.C. and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Ronny reaches fights on foot, by vehicle or with the team's transport; the personal kit is superhuman speed, race driving, the Drive Claws and piloting the S.H.A.R.C..",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Ronny's abilities are superhuman speed, race driving, the Drive Claws and piloting the S.H.A.R.C.. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Ronny stays at human height with superhuman speed, race driving, the Drive Claws and piloting the S.H.A.R.C.; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Ronny is a woman, played by an actress in Power Rangers Operation Overdrive.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Ronny's suit is yellow, not red, from helmet to boots in this Power Rangers Operation Overdrive form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Ronny is recruited for an existing professional specialty, not a child character.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Ronny morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with superhuman speed, race driving, the Drive Claws and piloting the S.H.A.R.C..",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Yellow Ranger|Chip Thorn · Mystic Force · Yellow Ranger": {
  "identity": "rangers:Yellow Ranger|Chip Thorn · Mystic Force · Yellow Ranger",
  "continuity": "Power Rangers Mystic Force (US live-action television), Chip Thorn as Yellow Ranger",
  "sources": {
   "s1": {
    "url": "https://morphinlegacy.com/legacy-database/the-seasons/the-disney-era/xi-mystic-force/xiv-rangers/charlie-chip-thorn-yellow-mystic-force-ranger/",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Mystic_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Mystic_Force)",
    "locator": "Mystic Force personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Mystic_Force_Spells",
    "locator": "Spell list"
   },
   "s5": {
    "url": "https://powerrangers.fandom.com/wiki/Code_Busters",
    "locator": "Plot: the Rangers take off on their mystic riders"
   },
   "s6": {
    "url": "https://powerrangers.fandom.com/wiki/Chip_Thorn",
    "locator": "Powers and abilities section"
   },
   "s7": {
    "url": "https://powerrangers.fandom.com/wiki/Titan_Megazord",
    "locator": "Mystic Garuda: the Titan form of the Ranger"
   },
   "s8": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Mystic_Force",
    "locator": "Plot: Udonna gathers the five teenagers"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Chip rides a Mystic Racer, a magic broom turned into a fast flying craft, as a personal vehicle.",
    "kind": "mount",
    "src": [
     "s5"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "Chip casts spells with a Mystic Morpher and Magi Staff; the whole suit runs on magic.",
    "kind": "spellcaster",
    "src": [
     "s3"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Chip fights with lightning spells, the Magi Staff crossbow and a Mystic Racer, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither lightning spells, the Magi Staff crossbow and a Mystic Racer nor the suit gives Chip command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Chip's attacks come from lightning spells, the Magi Staff crossbow and a Mystic Racer; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Chip's attacks come from lightning spells, the Magi Staff crossbow and a Mystic Racer, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "Chip wields the power of lightning and fires it as bolts from his Magi Staff crossbow.",
    "kind": "electric-control",
    "src": [
     "s6"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Chip fights in a morphed armored suit with a morpher and enchanted weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Chip meets enemies openly in a bright suit with a roll call, relying on lightning spells, the Magi Staff crossbow and a Mystic Racer and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Chip reaches fights on foot, by vehicle or with the team's transport; the personal kit is lightning spells, the Magi Staff crossbow and a Mystic Racer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Chip's abilities are lightning spells, the Magi Staff crossbow and a Mystic Racer. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "yes",
    "why": "Chip turns himself into the Mystic Garuda, a flying giant Titan body of his own, by spell.",
    "kind": "size-change",
    "src": [
     "s7"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Chip is a male character in Power Rangers Mystic Force, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Chip's suit is yellow, not red, from helmet to boots in this Power Rangers Mystic Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Chip is one of the five teenagers Udonna recruits, so this is a teenage or younger wearer.",
    "src": [
     "s8"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Chip morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Yellow Ranger mantle, with lightning spells, the Magi Staff crossbow and a Mystic Racer.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Katherine Hillard · Mighty Morphin · Pink Power Ranger": {
  "identity": "rangers:Pink Ranger|Katherine Hillard · Mighty Morphin · Pink Power Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Katherine Hillard as Pink Power Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-kat.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Katherine fights on the ground here with athletics and the Power Bow; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Katherine's kit is athletics and the Power Bow. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Katherine fights with athletics and the Power Bow, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither athletics and the Power Bow nor the suit gives Katherine command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Katherine's attacks come from athletics and the Power Bow; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Katherine's attacks come from athletics and the Power Bow, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Katherine's damage comes from athletics and the Power Bow, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Katherine fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Katherine meets enemies openly in a bright suit with a roll call, relying on athletics and the Power Bow and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Katherine teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Katherine's abilities are athletics and the Power Bow. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Katherine stays at human height with athletics and the Power Bow; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Katherine is a woman, played by an actress in Power Rangers Mighty Morphin.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Katherine's suit is pink, not red, from helmet to boots in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Katherine is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Katherine morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with athletics and the Power Bow.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Katherine Hillard · Mighty Morphin · Pink Ninja Ranger": {
  "identity": "rangers:Pink Ranger|Katherine Hillard · Mighty Morphin · Pink Ninja Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Katherine Hillard as Pink Ninja Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-kat.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Ninja_Rangers_(MMPR)",
    "locator": "Ninja powers list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Katherine fights on the ground here with the ninja robes: cloning, smokescreens, high leaps and super speed; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Katherine's kit is the ninja robes: cloning, smokescreens, high leaps and super speed. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Katherine fights with the ninja robes: cloning, smokescreens, high leaps and super speed, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the ninja robes: cloning, smokescreens, high leaps and super speed nor the suit gives Katherine command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Katherine's attacks come from the ninja robes: cloning, smokescreens, high leaps and super speed; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Katherine's attacks come from the ninja robes: cloning, smokescreens, high leaps and super speed, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Katherine's damage comes from the ninja robes: cloning, smokescreens, high leaps and super speed, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Katherine fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Katherine attacks from underground, vanishes behind smokescreens and strikes by surprise, a listed skill of the ninja form.",
    "kind": "infiltration",
    "src": [
     "s3"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Katherine teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Katherine's abilities are the ninja robes: cloning, smokescreens, high leaps and super speed. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Katherine stays at human height with the ninja robes: cloning, smokescreens, high leaps and super speed; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Katherine is a woman, played by an actress in Power Rangers Mighty Morphin.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Katherine's suit is pink, not red, from helmet to boots in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Katherine is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Katherine morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with the ninja robes: cloning, smokescreens, high leaps and super speed.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Kimberly Hart · Mighty Morphin · Pink Ninja Ranger": {
  "identity": "rangers:Pink Ranger|Kimberly Hart · Mighty Morphin · Pink Ninja Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Kimberly Hart as Pink Ninja Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-kim.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Ninja_Rangers_(MMPR)",
    "locator": "Ninja powers list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Kimberly fights on the ground here with the ninja robes: cloning, smokescreens, high leaps and super speed; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Kimberly's kit is the ninja robes: cloning, smokescreens, high leaps and super speed. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Kimberly fights with the ninja robes: cloning, smokescreens, high leaps and super speed, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the ninja robes: cloning, smokescreens, high leaps and super speed nor the suit gives Kimberly command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Kimberly's attacks come from the ninja robes: cloning, smokescreens, high leaps and super speed; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Kimberly's attacks come from the ninja robes: cloning, smokescreens, high leaps and super speed, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Kimberly's damage comes from the ninja robes: cloning, smokescreens, high leaps and super speed, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Kimberly fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Kimberly attacks from underground, vanishes behind smokescreens and strikes by surprise, a listed skill of the ninja form.",
    "kind": "infiltration",
    "src": [
     "s3"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Kimberly teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Kimberly's abilities are the ninja robes: cloning, smokescreens, high leaps and super speed. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Kimberly stays at human height with the ninja robes: cloning, smokescreens, high leaps and super speed; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Kimberly is a woman, played by an actress in Power Rangers Mighty Morphin.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Kimberly's suit is pink, not red, from helmet to boots in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Kimberly is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Kimberly morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with the ninja robes: cloning, smokescreens, high leaps and super speed.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Cassie Chan · Turbo · Pink Turbo Ranger": {
  "identity": "rangers:Pink Ranger|Cassie Chan · Turbo · Pink Turbo Ranger",
  "continuity": "Power Rangers Turbo (US live-action television), Cassie Chan as Pink Turbo Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1997_turbo/rg-cassie.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Turbo)",
    "locator": "Turbo personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Cassie fights on the ground here with the Turbo Wind Fire bow and its energy bolts; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Cassie's kit is the Turbo Wind Fire bow and its energy bolts. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Cassie fights with the Turbo Wind Fire bow and its energy bolts, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Turbo Wind Fire bow and its energy bolts nor the suit gives Cassie command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Cassie's attacks come from the Turbo Wind Fire bow and its energy bolts; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Cassie's attacks come from the Turbo Wind Fire bow and its energy bolts, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Cassie's damage comes from the Turbo Wind Fire bow and its energy bolts, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Cassie fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Cassie meets enemies openly in a bright suit with a roll call, relying on the Turbo Wind Fire bow and its energy bolts and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Cassie uses the Turbo team's wrist communicator to teleport as well as to talk.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Cassie's abilities are the Turbo Wind Fire bow and its energy bolts. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Cassie stays at human height with the Turbo Wind Fire bow and its energy bolts; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Cassie is a woman, played by an actress in Power Rangers Turbo.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Cassie's suit is pink, not red, from helmet to boots in this Power Rangers Turbo form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Cassie is still a school-age member of the Turbo team, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Cassie morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with the Turbo Wind Fire bow and its energy bolts.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Cassie Chan · In Space · Pink Space Ranger": {
  "identity": "rangers:Pink Ranger|Cassie Chan · In Space · Pink Space Ranger",
  "continuity": "Power Rangers In Space (US live-action television), Cassie Chan as Pink Space Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1998_inspace/rg-cassie.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(In_Space)",
    "locator": "In Space personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Cassie rides a personal Galaxy Glider, a jetboard that flies through space and leaves both arms free to fight.",
    "kind": "mount",
    "src": [
     "s2"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Cassie's kit is the Satellite Stunner and its energy rings. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Cassie fights with the Satellite Stunner and its energy rings, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Satellite Stunner and its energy rings nor the suit gives Cassie command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Cassie's attacks come from the Satellite Stunner and its energy rings; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Cassie's attacks come from the Satellite Stunner and its energy rings, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Cassie's damage comes from the Satellite Stunner and its energy rings, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Cassie fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Cassie meets enemies openly in a bright suit with a roll call, relying on the Satellite Stunner and its energy rings and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Cassie's wrist communicator and Astro Morpher both teleport the wearer, including straight back to the Megaship.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Cassie's abilities are the Satellite Stunner and its energy rings. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Cassie stays at human height with the Satellite Stunner and its energy rings; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Cassie is a woman, played by an actress in Power Rangers In Space.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Cassie's suit is pink, not red, from helmet to boots in this Power Rangers In Space form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Cassie is past high school by this season, crewing the Astro Megaship full time.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Cassie morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with the Satellite Stunner and its energy rings.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Karone · Lost Galaxy · Pink Galaxy Ranger": {
  "identity": "rangers:Pink Ranger|Karone · Lost Galaxy · Pink Galaxy Ranger",
  "continuity": "Power Rangers Lost Galaxy (US live-action television), Karone as Pink Galaxy Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1999_lostgalaxy/rg-karone.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Lost_Galaxy_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Lost_Galaxy)",
    "locator": "Lost Galaxy personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Karone",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Karone's own gifts as Pink Galaxy Ranger are telekinesis and her blade; the Jet Jammers were issued to the original crew before she joined.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Karone's sorcery belongs to her life as the villain Astronema; as Pink Galaxy Ranger her listed gift is telekinesis.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "yes",
    "why": "Karone moves objects with her mind, just like her brother Andros, and keeps that gift as Pink Galaxy Ranger.",
    "kind": "telekinesis",
    "src": [
     "s4"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Pink Transdagger and telekinesis nor the suit gives Karone command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Karone's attacks come from the Pink Transdagger and telekinesis; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Karone's attacks come from the Pink Transdagger and telekinesis, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Karone's damage comes from the Pink Transdagger and telekinesis, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Karone fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Karone meets enemies openly in a bright suit with a roll call, relying on the Pink Transdagger and telekinesis and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Karone teleports as the villain Astronema, in swirls of purple energy; the Pink Galaxy Ranger powers are a blade and telekinesis.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Karone's abilities are the Pink Transdagger and telekinesis. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Karone stays at human height with the Pink Transdagger and telekinesis; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Karone is a woman, played by an actress in Power Rangers Lost Galaxy.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Karone's suit is pink, not red, from helmet to boots in this Power Rangers Lost Galaxy form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Karone is a grown former villain making amends, not a child or student.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Karone morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with the Pink Transdagger and telekinesis.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Kendrix Morgan · Lost Galaxy · Pink Galaxy Ranger": {
  "identity": "rangers:Pink Ranger|Kendrix Morgan · Lost Galaxy · Pink Galaxy Ranger",
  "continuity": "Power Rangers Lost Galaxy (US live-action television), Kendrix Morgan as Pink Galaxy Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1999_lostgalaxy/rg-kendrix.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Lost_Galaxy_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Lost_Galaxy)",
    "locator": "Lost Galaxy personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://www.rangercentral.com/database/1999_lostgalaxy/prlg-ar-vehicles.htm",
    "locator": "Vehicles: Jet Jammers entry"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Kendrix flies with the team on Jet Jammers, one-person aircraft built for the Galaxy Rangers.",
    "kind": "pilot",
    "src": [
     "s4"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Kendrix's kit is the Pink Transdagger, the Beta Bow and a Jet Jammer. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Kendrix fights with the Pink Transdagger, the Beta Bow and a Jet Jammer, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Pink Transdagger, the Beta Bow and a Jet Jammer nor the suit gives Kendrix command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Kendrix's attacks come from the Pink Transdagger, the Beta Bow and a Jet Jammer; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Kendrix's attacks come from the Pink Transdagger, the Beta Bow and a Jet Jammer, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Kendrix's damage comes from the Pink Transdagger, the Beta Bow and a Jet Jammer, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Kendrix fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Kendrix meets enemies openly in a bright suit with a roll call, relying on the Pink Transdagger, the Beta Bow and a Jet Jammer and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Kendrix reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Pink Transdagger, the Beta Bow and a Jet Jammer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Kendrix's abilities are the Pink Transdagger, the Beta Bow and a Jet Jammer. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Kendrix stays at human height with the Pink Transdagger, the Beta Bow and a Jet Jammer; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Kendrix is a woman, played by an actress in Power Rangers Lost Galaxy.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Kendrix's suit is pink, not red, from helmet to boots in this Power Rangers Lost Galaxy form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Kendrix is an adult crew member or settler aboard Terra Venture.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Kendrix morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with the Pink Transdagger, the Beta Bow and a Jet Jammer.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Dana Mitchell · Lightspeed Rescue · Pink Lightspeed Rescue Ranger": {
  "identity": "rangers:Pink Ranger|Dana Mitchell · Lightspeed Rescue · Pink Lightspeed Rescue Ranger",
  "continuity": "Power Rangers Lightspeed Rescue (US live-action television), Dana Mitchell as Pink Lightspeed Rescue Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2000_lightspeedrescue/rg-dana.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Lightspeed_Rescue_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Lightspeed_Rescue)",
    "locator": "Lightspeed Rescue personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Dana fights on the ground here with medic training and the Rescue Injector; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Dana's kit is medic training and the Rescue Injector. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Dana fights with medic training and the Rescue Injector, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither medic training and the Rescue Injector nor the suit gives Dana command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Dana's attacks come from medic training and the Rescue Injector; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Dana's attacks come from medic training and the Rescue Injector, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Dana's damage comes from medic training and the Rescue Injector, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Dana fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Dana meets enemies openly in a bright suit with a roll call, relying on medic training and the Rescue Injector and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Dana reaches fights on foot, by vehicle or with the team's transport; the personal kit is medic training and the Rescue Injector.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Dana is a trained medic with a medical injector; that is first aid and equipment, not a healing power.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Dana stays at human height with medic training and the Rescue Injector; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Dana is a woman, played by an actress in Power Rangers Lightspeed Rescue.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Dana's suit is pink, not red, from helmet to boots in this Power Rangers Lightspeed Rescue form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Dana is an adult recruited for an established rescue career.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Dana morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with medic training and the Rescue Injector.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Jen Scotts · Time Force · Pink Time Force Ranger": {
  "identity": "rangers:Pink Ranger|Jen Scotts · Time Force · Pink Time Force Ranger",
  "continuity": "Power Rangers Time Force (US live-action television), Jen Scotts as Pink Time Force Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2001_timeforce/rg-jen.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Time_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Time_Force)",
    "locator": "Time Force personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Jen fights on the ground here with martial arts and the V5 blaster; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Jen's kit is martial arts and the V5 blaster. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Jen fights with martial arts and the V5 blaster, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither martial arts and the V5 blaster nor the suit gives Jen command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Jen's attacks come from martial arts and the V5 blaster; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Cryogenic freezing belongs to Time Force prison equipment used by the whole squad; Jen's own kit is martial arts and the V5 blaster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Jen's damage comes from martial arts and the V5 blaster, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Jen fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Jen meets enemies openly in a bright suit with a roll call, relying on martial arts and the V5 blaster and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Jen reaches fights on foot, by vehicle or with the team's transport; the personal kit is martial arts and the V5 blaster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Jen's abilities are martial arts and the V5 blaster. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Jen stays at human height with martial arts and the V5 blaster; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Jen is a woman, played by an actress in Power Rangers Time Force.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Jen's suit is pink, not red, from helmet to boots in this Power Rangers Time Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Jen is a working adult, not a child or a school student, a point the cited page supports.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Jen morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with martial arts and the V5 blaster.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Sydney \"Syd\" Drew · S.P.D. · Pink S.P.D. Ranger": {
  "identity": "rangers:Pink Ranger|Sydney \"Syd\" Drew · S.P.D. · Pink S.P.D. Ranger",
  "continuity": "Power Rangers S.P.D. (US live-action television), Sydney \"Syd\" Drew as Pink S.P.D. Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2005_spd/rg-syd.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_S.P.D._characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(S.P.D.)",
    "locator": "S.P.D. personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Syd fights on the ground here with taking on the properties of what she touches, as in the Fist of Iron; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Syd's kit is taking on the properties of what she touches, as in the Fist of Iron. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Syd fights with taking on the properties of what she touches, as in the Fist of Iron, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither taking on the properties of what she touches, as in the Fist of Iron nor the suit gives Syd command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Syd's attacks come from taking on the properties of what she touches, as in the Fist of Iron; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Syd's attacks come from taking on the properties of what she touches, as in the Fist of Iron, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Syd's damage comes from taking on the properties of what she touches, as in the Fist of Iron, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Syd fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Syd meets enemies openly in a bright suit with a roll call, relying on taking on the properties of what she touches, as in the Fist of Iron and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Syd reaches fights on foot, by vehicle or with the team's transport; the personal kit is taking on the properties of what she touches, as in the Fist of Iron.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Syd's abilities are taking on the properties of what she touches, as in the Fist of Iron. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Syd stays at human height with taking on the properties of what she touches, as in the Fist of Iron; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Syd is a woman, played by an actress in Power Rangers S.P.D..",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Syd's suit is pink, not red, from helmet to boots in this Power Rangers S.P.D. form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Syd is a serving Space Patrol Delta officer; teammate Bridge is 21.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Syd morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with taking on the properties of what she touches, as in the Fist of Iron.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Vida Rocca · Mystic Force · Pink Mystic Ranger": {
  "identity": "rangers:Pink Ranger|Vida Rocca · Mystic Force · Pink Mystic Ranger",
  "continuity": "Power Rangers Mystic Force (US live-action television), Vida Rocca as Pink Mystic Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2006_mysticforce/rg-vida.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Mystic_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Mystic_Force)",
    "locator": "Mystic Force personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Mystic_Force_Spells",
    "locator": "Spell list"
   },
   "s5": {
    "url": "https://powerrangers.fandom.com/wiki/Code_Busters",
    "locator": "Plot: the Rangers take off on their mystic riders"
   },
   "s6": {
    "url": "https://powerrangers.fandom.com/wiki/Titan_Megazord",
    "locator": "Mystic Sprite: the Titan form of the Ranger"
   },
   "s7": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Mystic_Force",
    "locator": "Plot: Udonna gathers the five teenagers"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Vida rides a Mystic Racer, a magic broom turned into a fast flying craft, as a personal vehicle.",
    "kind": "mount",
    "src": [
     "s5"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "Vida casts spells with a Mystic Morpher and Magi Staff; the whole suit runs on magic.",
    "kind": "spellcaster",
    "src": [
     "s3"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Vida fights with wind and shapeshifting spells, the Magi Staff and a Mystic Racer, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither wind and shapeshifting spells, the Magi Staff and a Mystic Racer nor the suit gives Vida command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Vida's attacks come from wind and shapeshifting spells, the Magi Staff and a Mystic Racer; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Vida's attacks come from wind and shapeshifting spells, the Magi Staff and a Mystic Racer, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Vida's damage comes from wind and shapeshifting spells, the Magi Staff and a Mystic Racer, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Vida fights in a morphed armored suit with a morpher and enchanted weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Vida meets enemies openly in a bright suit with a roll call, relying on wind and shapeshifting spells, the Magi Staff and a Mystic Racer and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Vida reaches fights on foot, by vehicle or with the team's transport; the personal kit is wind and shapeshifting spells, the Magi Staff and a Mystic Racer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Vida's abilities are wind and shapeshifting spells, the Magi Staff and a Mystic Racer. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "yes",
    "why": "Vida turns herself into the Mystic Sprite, a winged giant Titan body of her own, by spell.",
    "kind": "size-change",
    "src": [
     "s6"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Vida is a woman, played by an actress in Power Rangers Mystic Force.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Vida's suit is pink, not red, from helmet to boots in this Power Rangers Mystic Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Vida is one of the five teenagers Udonna recruits, so this is a teenage or younger wearer.",
    "src": [
     "s7"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Vida morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with wind and shapeshifting spells, the Magi Staff and a Mystic Racer.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Vida Rocca · Mystic Force · Pink Mystic Legend Warrior": {
  "identity": "rangers:Pink Ranger|Vida Rocca · Mystic Force · Pink Mystic Legend Warrior",
  "continuity": "Power Rangers Mystic Force (US live-action television), Vida Rocca as Pink Mystic Legend Warrior",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2006_mysticforce/rg-vida.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Mystic_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Mystic_Force)",
    "locator": "Mystic Force personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Mystic_Force_Spells",
    "locator": "Spell list"
   },
   "s5": {
    "url": "https://powerrangers.fandom.com/wiki/Code_Busters",
    "locator": "Plot: the Rangers take off on their mystic riders"
   },
   "s6": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Mystic_Force",
    "locator": "Plot: Udonna gathers the five teenagers"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Vida rides a Mystic Racer, a magic broom turned into a fast flying craft, as a personal vehicle.",
    "kind": "mount",
    "src": [
     "s5"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "Vida casts spells with a Mystic Morpher and Magi Staff; the whole suit runs on magic.",
    "kind": "spellcaster",
    "src": [
     "s3"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Vida fights with wind and shapeshifting spells, the Mystic Lion Staff and a Mystic Racer, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither wind and shapeshifting spells, the Mystic Lion Staff and a Mystic Racer nor the suit gives Vida command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Vida's attacks come from wind and shapeshifting spells, the Mystic Lion Staff and a Mystic Racer; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Vida's attacks come from wind and shapeshifting spells, the Mystic Lion Staff and a Mystic Racer, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Vida's damage comes from wind and shapeshifting spells, the Mystic Lion Staff and a Mystic Racer, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Vida fights in a morphed armored suit with a morpher and enchanted weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Vida meets enemies openly in a bright suit with a roll call, relying on wind and shapeshifting spells, the Mystic Lion Staff and a Mystic Racer and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Vida reaches fights on foot, by vehicle or with the team's transport; the personal kit is wind and shapeshifting spells, the Mystic Lion Staff and a Mystic Racer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Vida's abilities are wind and shapeshifting spells, the Mystic Lion Staff and a Mystic Racer. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Vida's Titan body belongs to the regular Mystic form; the Legend Warrior upgrade is a stronger suit and staff at human size.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Vida is a woman, played by an actress in Power Rangers Mystic Force.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Vida's suit is pink, not red, from helmet to boots in this Power Rangers Mystic Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Vida is one of the five teenagers Udonna recruits, so this is a teenage or younger wearer.",
    "src": [
     "s6"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Vida morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with wind and shapeshifting spells, the Mystic Lion Staff and a Mystic Racer.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Rose Ortiz · Operation Overdrive · Pink Overdrive Ranger": {
  "identity": "rangers:Pink Ranger|Rose Ortiz · Operation Overdrive · Pink Overdrive Ranger",
  "continuity": "Power Rangers Operation Overdrive (US live-action television), Rose Ortiz as Pink Overdrive Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2007_operationoverdrive/rg-rose.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Operation_Overdrive_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Operation_Overdrive)",
    "locator": "Operation Overdrive personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Rose_Ortiz",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Rose fights on the ground here with invisibility, genius and the Drive Geyser; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Rose's kit is invisibility, genius and the Drive Geyser. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Rose fights with invisibility, genius and the Drive Geyser, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Rose's Drive Geyser fires \"liquefied laser\", an energy blast in liquid form, and her genetic power is invisibility.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Rose's attacks come from invisibility, genius and the Drive Geyser; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Rose's attacks come from invisibility, genius and the Drive Geyser, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Rose's damage comes from invisibility, genius and the Drive Geyser, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Rose fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Rose's enhanced genes let her turn invisible at will, a point the cited page supports.",
    "kind": "invisibility",
    "src": [
     "s4"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Rose reaches fights on foot, by vehicle or with the team's transport; the personal kit is invisibility, genius and the Drive Geyser.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Rose's abilities are invisibility, genius and the Drive Geyser. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Rose stays at human height with invisibility, genius and the Drive Geyser; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Rose is a woman, played by an actress in Power Rangers Operation Overdrive.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Rose's suit is pink, not red, from helmet to boots in this Power Rangers Operation Overdrive form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Rose is recruited for an existing professional specialty, not a child character.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Rose morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with invisibility, genius and the Drive Geyser.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Mia · Samurai · Pink Samurai Ranger": {
  "identity": "rangers:Pink Ranger|Mia · Samurai · Pink Samurai Ranger",
  "continuity": "Power Rangers Samurai (US live-action television), Mia as Pink Samurai Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2011_samurai/rg-mia.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Samurai_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Samurai)",
    "locator": "Samurai personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Mia's sky element comes out as cutting gusts from the Sky Fan, such as Airway; it moves the air at enemies while she fights on the ground.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Mia's kit is sky Symbol Power and the Sky Fan. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Mia fights with sky Symbol Power and the Sky Fan, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither sky Symbol Power and the Sky Fan nor the suit gives Mia command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Mia's attacks come from sky Symbol Power and the Sky Fan; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Mia's attacks come from sky Symbol Power and the Sky Fan, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Mia's damage comes from sky Symbol Power and the Sky Fan, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Mia fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Mia meets enemies openly in a bright suit with a roll call, relying on sky Symbol Power and the Sky Fan and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Mia reaches fights on foot, by vehicle or with the team's transport; the personal kit is sky Symbol Power and the Sky Fan.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Mia's abilities are sky Symbol Power and the Sky Fan. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Mia stays at human height with sky Symbol Power and the Sky Fan; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Mia is a woman, played by an actress in Power Rangers Samurai.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Mia's suit is pink, not red, from helmet to boots in this Power Rangers Samurai form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Mia is presented as a trained young adult who left home to serve as a samurai.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Mia morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with sky Symbol Power and the Sky Fan.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Emma Goodall · Megaforce · Megaforce Pink Ranger": {
  "identity": "rangers:Pink Ranger|Emma Goodall · Megaforce · Megaforce Pink Ranger",
  "continuity": "Power Rangers Megaforce (US live-action television), Emma Goodall as Megaforce Pink Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2013_megaforce/rg-emma.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Power_Cards",
    "locator": "Megaforce Power Card list by Ranger"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Megaforce",
    "locator": "Plot: Gosei recruits five teenagers"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Emma_Goodall",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "Emma gains the ability to fly for a time with her Phoenix Shot.",
    "kind": "powered-flight",
    "src": [
     "s4"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Emma's kit is the Phoenix Shot and sky Power Cards. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Emma fights with the Phoenix Shot and sky Power Cards, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Phoenix Shot and sky Power Cards nor the suit gives Emma command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Emma's attacks come from the Phoenix Shot and sky Power Cards; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Emma's attacks come from the Phoenix Shot and sky Power Cards, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "Emma's Lightning Strike card summons a storm cloud that launches lightning bolts.",
    "kind": "electric-control",
    "src": [
     "s2"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Emma fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Emma meets enemies openly in a bright suit with a roll call, relying on the Phoenix Shot and sky Power Cards and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Emma reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Phoenix Shot and sky Power Cards.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Emma's abilities are the Phoenix Shot and sky Power Cards. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Emma stays at human height with the Phoenix Shot and sky Power Cards; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Emma is a woman, played by an actress in Power Rangers Megaforce.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Emma's suit is pink, not red, from helmet to boots in this Power Rangers Megaforce form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Emma is one of the five teenagers Gosei recruits, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Emma morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with the Phoenix Shot and sky Power Cards.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Emma Goodall · Super Megaforce · Super Megaforce Pink Ranger": {
  "identity": "rangers:Pink Ranger|Emma Goodall · Super Megaforce · Super Megaforce Pink Ranger",
  "continuity": "Power Rangers Super Megaforce (US live-action television), Emma Goodall as Super Megaforce Pink Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2014_supermegaforce/rg-emma.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Megaforce",
    "locator": "Super Megaforce: Legendary transformations"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Power_Cards",
    "locator": "Megaforce Power Card list by Ranger"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Emma fights on the ground here with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Emma's kit is the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Emma fights with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys nor the suit gives Emma command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Emma's attacks come from the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Emma's attacks come from the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Emma's damage comes from the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Emma fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Emma meets enemies openly in a bright suit with a roll call, relying on the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Emma reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Emma's abilities are the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Emma stays at human height with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Emma is a woman, played by an actress in Power Rangers Super Megaforce.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Emma's suit is pink, not red, from helmet to boots in this Power Rangers Super Megaforce form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Emma is the same teenager Gosei recruited, later in the same story, so this is a teenage or younger wearer.",
    "src": [
     "s2"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Emma morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with the Super Mega Blaster, the Super Mega Saber and Legendary Ranger Keys.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Shelby Watkins · Dino Charge · Dino Charge Pink Ranger": {
  "identity": "rangers:Pink Ranger|Shelby Watkins · Dino Charge · Dino Charge Pink Ranger",
  "continuity": "Power Rangers Dino Charge (US live-action television), Shelby Watkins as Dino Charge Pink Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2015_dinocharge/rg-shelby.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Dino_Charge)",
    "locator": "Dino Charge personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Dino_Charge",
    "locator": "Characters section"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Shelby fights on the ground here with dinosaur knowledge and the Tricera Drill; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Shelby's kit is dinosaur knowledge and the Tricera Drill. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Shelby fights with dinosaur knowledge and the Tricera Drill, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither dinosaur knowledge and the Tricera Drill nor the suit gives Shelby command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Shelby's attacks come from dinosaur knowledge and the Tricera Drill; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Shelby's attacks come from dinosaur knowledge and the Tricera Drill, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Shelby's damage comes from dinosaur knowledge and the Tricera Drill, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Shelby fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Shelby meets enemies openly in a bright suit with a roll call, relying on dinosaur knowledge and the Tricera Drill and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Shelby reaches fights on foot, by vehicle or with the team's transport; the personal kit is dinosaur knowledge and the Tricera Drill.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Shelby's abilities are dinosaur knowledge and the Tricera Drill. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Shelby stays at human height with dinosaur knowledge and the Tricera Drill; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Shelby is a woman, played by an actress in Power Rangers Dino Charge.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Shelby's suit is pink, not red, from helmet to boots in this Power Rangers Dino Charge form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Shelby is introduced by a job at the Amber Beach museum, not as a child or student.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Shelby morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with dinosaur knowledge and the Tricera Drill.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Sarah Thompson · Ninja Steel · Pink Ninja Steel Ranger": {
  "identity": "rangers:Pink Ranger|Sarah Thompson · Ninja Steel · Pink Ninja Steel Ranger",
  "continuity": "Power Rangers Ninja Steel (US live-action television), Sarah Thompson as Pink Ninja Steel Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2017_ninjasteel/rg-sarah.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://www.rangercentral.com/database/2017_ninjasteel/ar-powerstars.php",
    "locator": "Ninja Power Star list and effects"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Power_Rangers_Ninja_Steel",
    "locator": "Series overview: a new team of teenage Rangers"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Sarah fights on the ground here with invention, her handmade hoverboard and the Ninja Star Blade; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Sarah's kit is invention, her handmade hoverboard and the Ninja Star Blade. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Sarah fights with invention, her handmade hoverboard and the Ninja Star Blade, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither invention, her handmade hoverboard and the Ninja Star Blade nor the suit gives Sarah command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Sarah's attacks come from invention, her handmade hoverboard and the Ninja Star Blade; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Sarah's attacks come from invention, her handmade hoverboard and the Ninja Star Blade, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Sarah's damage comes from invention, her handmade hoverboard and the Ninja Star Blade, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Sarah fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Sarah meets enemies openly in a bright suit with a roll call, relying on invention, her handmade hoverboard and the Ninja Star Blade and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Sarah reaches fights on foot, by vehicle or with the team's transport; the personal kit is invention, her handmade hoverboard and the Ninja Star Blade.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Sarah's abilities are invention, her handmade hoverboard and the Ninja Star Blade. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Sarah stays at human height with invention, her handmade hoverboard and the Ninja Star Blade; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Sarah is a woman, played by an actress in Power Rangers Ninja Steel.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Sarah's suit is pink, not red, from helmet to boots in this Power Rangers Ninja Steel form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Sarah is part of the show's team of teenage Rangers, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Sarah morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with invention, her handmade hoverboard and the Ninja Star Blade.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Amelia Jones · Dino Fury · Dino Fury Pink Ranger": {
  "identity": "rangers:Pink Ranger|Amelia Jones · Dino Fury · Dino Fury Pink Ranger",
  "continuity": "Power Rangers Dino Fury (US live-action television), Amelia Jones as Dino Fury Pink Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2021_dinofury/rg-amelia.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://www.rangercentral.com/database/2021_dinofury/ar-keys.php",
    "locator": "Dino Fury Key list and effects"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Dino_Fury",
    "locator": "Characters section"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Dino_Fury_Keys",
    "locator": "Electro, Blazing and Freeze Key entries"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Amelia fights on the ground here with the Chromafury Saber and Blazing Battle Armor; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Amelia's kit is the Chromafury Saber and Blazing Battle Armor. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Amelia fights with the Chromafury Saber and Blazing Battle Armor, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Chromafury Saber and Blazing Battle Armor nor the suit gives Amelia command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "yes",
    "why": "Amelia receives the Blazing Key from Pop-Pop and fights with its fire-based armor.",
    "kind": "fire-weapon",
    "src": [
     "s4"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Amelia's attacks come from the Chromafury Saber and Blazing Battle Armor, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Amelia's damage comes from the Chromafury Saber and Blazing Battle Armor, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Amelia fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Amelia meets enemies openly in a bright suit with a roll call, relying on the Chromafury Saber and Blazing Battle Armor and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Amelia reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Chromafury Saber and Blazing Battle Armor.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Amelia's abilities are the Chromafury Saber and Blazing Battle Armor. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Amelia stays at human height with the Chromafury Saber and Blazing Battle Armor; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Amelia is a woman, played by an actress in Power Rangers Dino Fury.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Amelia's suit is pink, not red, from helmet to boots in this Power Rangers Dino Fury form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Amelia is one of the teenagers who join Zayto, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Amelia morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with the Chromafury Saber and Blazing Battle Armor.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Katherine Hillard · Turbo · Pink Ranger": {
  "identity": "rangers:Pink Ranger|Katherine Hillard · Turbo · Pink Ranger",
  "continuity": "Power Rangers Turbo (US live-action television), Katherine Hillard as Pink Ranger",
  "sources": {
   "s1": {
    "url": "https://morphinlegacy.com/legacy-database/the-seasons/the-saban-era/v-turbo/v-rangers/pink-turbo-rangers/katherine-hillard-pink-turbo-ranger/",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Turbo)",
    "locator": "Turbo personal weapons and vehicles list"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Katherine fights on the ground here with the Turbo Wind Fire bow and its energy bolts; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Katherine's kit is the Turbo Wind Fire bow and its energy bolts. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Katherine fights with the Turbo Wind Fire bow and its energy bolts, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Turbo Wind Fire bow and its energy bolts nor the suit gives Katherine command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Katherine's attacks come from the Turbo Wind Fire bow and its energy bolts; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Katherine's attacks come from the Turbo Wind Fire bow and its energy bolts, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Katherine's damage comes from the Turbo Wind Fire bow and its energy bolts, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Katherine fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Katherine meets enemies openly in a bright suit with a roll call, relying on the Turbo Wind Fire bow and its energy bolts and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Katherine uses the Turbo team's wrist communicator to teleport as well as to talk.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Katherine's abilities are the Turbo Wind Fire bow and its energy bolts. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Katherine stays at human height with the Turbo Wind Fire bow and its energy bolts; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Katherine is a woman, played by an actress in Power Rangers Turbo.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Katherine's suit is pink, not red, from helmet to boots in this Power Rangers Turbo form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Katherine is still a school-age member of the Turbo team, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Katherine morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with the Turbo Wind Fire bow and its energy bolts.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Pink Ranger|Katherine Hillard · Zeo · Pink Ranger": {
  "identity": "rangers:Pink Ranger|Katherine Hillard · Zeo · Pink Ranger",
  "continuity": "Power Rangers Zeo (US live-action television), Katherine Hillard as Pink Ranger",
  "sources": {
   "s1": {
    "url": "https://morphinlegacy.com/legacy-database/the-seasons/the-saban-era/iv-zeo/iv-rangers/katherine-hillard-pink-zeo-ranger/",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Katherine fights on the ground here with the Zeo I Power Disc shield; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Katherine's kit is the Zeo I Power Disc shield. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Katherine fights with the Zeo I Power Disc shield, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Zeo I Power Disc shield nor the suit gives Katherine command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Katherine's attacks come from the Zeo I Power Disc shield; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Katherine's attacks come from the Zeo I Power Disc shield, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Katherine's damage comes from the Zeo I Power Disc shield, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Katherine fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Katherine meets enemies openly in a bright suit with a roll call, relying on the Zeo I Power Disc shield and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Katherine teleports between the Power Chamber and the fight by communicator throughout Zeo.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Katherine's abilities are the Zeo I Power Disc shield. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Katherine stays at human height with the Zeo I Power Disc shield; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Katherine is a woman, played by an actress in Power Rangers Zeo.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Katherine's suit is pink, not red, from helmet to boots in this Power Rangers Zeo form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Katherine is an Angel Grove High School student during Zeo, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Katherine morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the Pink Ranger mantle, with the Zeo I Power Disc shield.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:White Ranger|Tommy Oliver · Mighty Morphin · White Ninja Ranger": {
  "identity": "rangers:White Ranger|Tommy Oliver · Mighty Morphin · White Ninja Ranger",
  "continuity": "Power Rangers Mighty Morphin (US live-action television), Tommy Oliver as White Ninja Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1993_mightymorphin/rg-tommy2.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Ninja_Rangers_(MMPR)",
    "locator": "Ninja powers list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Tommy fights on the ground here with the ninja robes: cloning, smokescreens, high leaps and super speed; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Tommy's kit is the ninja robes: cloning, smokescreens, high leaps and super speed. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Tommy fights with the ninja robes: cloning, smokescreens, high leaps and super speed, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the ninja robes: cloning, smokescreens, high leaps and super speed nor the suit gives Tommy command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Tommy's attacks come from the ninja robes: cloning, smokescreens, high leaps and super speed; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Tommy's attacks come from the ninja robes: cloning, smokescreens, high leaps and super speed, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Tommy's damage comes from the ninja robes: cloning, smokescreens, high leaps and super speed, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Tommy fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Tommy attacks from underground, vanishes behind smokescreens and strikes by surprise, a listed skill of the ninja form.",
    "kind": "infiltration",
    "src": [
     "s3"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Tommy teleports anywhere through the wrist communicator, the standard way this team travels in the series.",
    "kind": "self-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Tommy's abilities are the ninja robes: cloning, smokescreens, high leaps and super speed. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Tommy stays at human height with the ninja robes: cloning, smokescreens, high leaps and super speed; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Tommy is a male character in Power Rangers Mighty Morphin, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Tommy's suit is white, not red, from helmet to boots in this Power Rangers Mighty Morphin form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Tommy is an Angel Grove High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Tommy morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the White Ranger mantle, with the ninja robes: cloning, smokescreens, high leaps and super speed.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:White Ranger|Delphine · Alien Rangers · White Aquitar Ranger": {
  "identity": "rangers:White Ranger|Delphine · Alien Rangers · White Aquitar Ranger",
  "continuity": "Power Rangers Alien Rangers (US live-action television), Delphine as White Aquitar Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/1996_alienrangers/rg-delphine.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Alien_Rangers_of_Aquitar",
    "locator": "Team overview"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Cestro",
    "locator": "Powers: hydrokinesis"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Rangers section: which teams teleport and how"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Delphine fights on the ground here with command of the squad, water power and telepathy; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Delphine's kit is command of the squad, water power and telepathy. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "yes",
    "why": "Delphine directs a personal Battle Borg by telepathy, using the mind alone.",
    "kind": "telepathy",
    "src": [
     "s2"
    ]
   },
   "aquatic": {
    "decision": "yes",
    "why": "Delphine is an Aquitian: the team lives by water and can manipulate water close to them.",
    "kind": "water-control",
    "src": [
     "s3"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Delphine's attacks come from command of the squad, water power and telepathy; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Delphine's attacks come from command of the squad, water power and telepathy, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Delphine's damage comes from command of the squad, water power and telepathy, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Delphine fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Delphine meets enemies openly in a bright suit with a roll call, relying on command of the squad, water power and telepathy and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Delphine beams between Aquitar, the Command Center and the battlefield, as every Zordon-era team does.",
    "kind": "self-teleport",
    "src": [
     "s4"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Delphine's abilities are command of the squad, water power and telepathy. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Delphine stays at human height with command of the squad, water power and telepathy; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Delphine is a woman, played by an actress in Power Rangers Alien Rangers.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Delphine's suit is white, not red, from helmet to boots in this Power Rangers Alien Rangers form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Delphine is an experienced adult Ranger from Aquitar who covers for the child-aged Earth team.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Delphine morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the White Ranger mantle, with command of the squad, water power and telepathy.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:White Ranger|Alyssa Enrile · Wild Force · White Tiger Wild Force Ranger": {
  "identity": "rangers:White Ranger|Alyssa Enrile · Wild Force · White Tiger Wild Force Ranger",
  "continuity": "Power Rangers Wild Force (US live-action television), Alyssa Enrile as White Tiger Wild Force Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2002_wildforce/rg-alyssa.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Wild_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Wild_Force)",
    "locator": "Wild Force personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Alyssa fights on the ground here with enhanced agility and the White Tiger Baton; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Alyssa's kit is enhanced agility and the White Tiger Baton. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Alyssa fights with enhanced agility and the White Tiger Baton, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither enhanced agility and the White Tiger Baton nor the suit gives Alyssa command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Alyssa's attacks come from enhanced agility and the White Tiger Baton; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Alyssa's attacks come from enhanced agility and the White Tiger Baton, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Alyssa's damage comes from enhanced agility and the White Tiger Baton, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Alyssa fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Alyssa meets enemies openly in a bright suit with a roll call, relying on enhanced agility and the White Tiger Baton and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Alyssa reaches fights on foot, by vehicle or with the team's transport; the personal kit is enhanced agility and the White Tiger Baton.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Alyssa's abilities are enhanced agility and the White Tiger Baton. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Alyssa stays at human height with enhanced agility and the White Tiger Baton; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Alyssa is a woman, played by an actress in Power Rangers Wild Force.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Alyssa's suit is white, not red, from helmet to boots in this Power Rangers Wild Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Alyssa is a grown member of the Animarium team, not a child.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Alyssa morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the White Ranger mantle, with enhanced agility and the White Tiger Baton.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:White Ranger|Trent Fernandez-Mercer · Dino Thunder · White Dino Ranger": {
  "identity": "rangers:White Ranger|Trent Fernandez-Mercer · Dino Thunder · White Dino Ranger",
  "continuity": "Power Rangers Dino Thunder (US live-action television), Trent Fernandez-Mercer as White Dino Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2004_dinothunder/rg-trent.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Dino_Thunder_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Dino_Thunder)",
    "locator": "Dino Thunder personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Trent_Fernandez-Mercer",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Trent fights on the ground here with super speed, camouflage, teleportation and the Drago Sword's laser arrows; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Trent's kit is super speed, camouflage, teleportation and the Drago Sword's laser arrows. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Trent fights with super speed, camouflage, teleportation and the Drago Sword's laser arrows, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither super speed, camouflage, teleportation and the Drago Sword's laser arrows nor the suit gives Trent command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Trent's attacks come from super speed, camouflage, teleportation and the Drago Sword's laser arrows; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Trent's attacks come from super speed, camouflage, teleportation and the Drago Sword's laser arrows, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Trent's damage comes from super speed, camouflage, teleportation and the Drago Sword's laser arrows, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Trent fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "yes",
    "why": "Trent blends into his background like a chameleon, the power of the White Dino Gem.",
    "kind": "invisibility",
    "src": [
     "s4"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Trent can teleport to any location at will, a listed power of the White Dino Ranger.",
    "kind": "self-teleport",
    "src": [
     "s4"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Trent's abilities are super speed, camouflage, teleportation and the Drago Sword's laser arrows. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Trent stays at human height with super speed, camouflage, teleportation and the Drago Sword's laser arrows; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Trent is a male character in Power Rangers Dino Thunder, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Trent's suit is white, not red, from helmet to boots in this Power Rangers Dino Thunder form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Trent is a Reefside High School student during the series, so this is a teenage or younger wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Trent morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the White Ranger mantle, with super speed, camouflage, teleportation and the Drago Sword's laser arrows.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:White Ranger|Udonna · Mystic Force · White Mystic Ranger": {
  "identity": "rangers:White Ranger|Udonna · Mystic Force · White Mystic Ranger",
  "continuity": "Power Rangers Mystic Force (US live-action television), Udonna as White Mystic Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2006_mysticforce/rg-udonna.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Mystic_Force_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Mystic_Force)",
    "locator": "Mystic Force personal weapons and vehicles list"
   },
   "s4": {
    "url": "https://powerrangers.fandom.com/wiki/Mystic_Force_Spells",
    "locator": "Spell list"
   },
   "s5": {
    "url": "https://powerrangers.fandom.com/wiki/Udonna",
    "locator": "Powers and abilities section"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Udonna fights on foot with snow magic and her Snow Staff; the Mystic Racers are the vehicles of the five younger Rangers.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "Udonna casts spells with a Mystic Morpher and Magi Staff; the whole suit runs on magic.",
    "kind": "spellcaster",
    "src": [
     "s3"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Udonna fights with snow magic and the Snow Staff, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither snow magic and the Snow Staff nor the suit gives Udonna command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Udonna's attacks come from snow magic and the Snow Staff; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "yes",
    "why": "Udonna commands snow and ice at will through her Snow Staff.",
    "kind": "ice-control",
    "src": [
     "s5"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Udonna's damage comes from snow magic and the Snow Staff, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Udonna fights in a morphed armored suit with a morpher and enchanted weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Udonna meets enemies openly in a bright suit with a roll call, relying on snow magic and the Snow Staff and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "Udonna can teleport herself out of the Underworld by magic, a point the cited page supports.",
    "kind": "magical-teleport",
    "src": [
     "s2"
    ]
   },
   "healing": {
    "decision": "yes",
    "why": "Udonna uses her Snow Staff to revive Leanbow in the Underworld.",
    "kind": "heals-others",
    "src": [
     "s5"
    ]
   },
   "giants": {
    "decision": "yes",
    "why": "Udonna can grow into a giant version of herself, though she is not a Titan.",
    "kind": "size-change",
    "src": [
     "s2"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Udonna is a woman, played by an actress in Power Rangers Mystic Force.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Udonna's suit is white, not red, from helmet to boots in this Power Rangers Mystic Force form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Udonna is an adult sorceress and mother who mentors the teenage team.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Udonna morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the White Ranger mantle, with snow magic and the Snow Staff.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:White Ranger|Dominick Hargan · Jungle Fury · White Rhino Ranger": {
  "identity": "rangers:White Ranger|Dominick Hargan · Jungle Fury · White Rhino Ranger",
  "continuity": "Power Rangers Jungle Fury (US live-action television), Dominick Hargan as White Rhino Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2008_junglefury/rg-dominick.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/List_of_Power_Rangers_Jungle_Fury_characters",
    "locator": "Ranger entries: powers and weapons"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Category:Arsenal_(Jungle_Fury)",
    "locator": "Jungle Fury personal weapons and vehicles list"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Dominick fights on the ground here with the Rhino Spirit and the Rhino Morpher's blade; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Dominick's kit is the Rhino Spirit and the Rhino Morpher's blade. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Dominick fights with the Rhino Spirit and the Rhino Morpher's blade, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither the Rhino Spirit and the Rhino Morpher's blade nor the suit gives Dominick command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Dominick's attacks come from the Rhino Spirit and the Rhino Morpher's blade; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Dominick's attacks come from the Rhino Spirit and the Rhino Morpher's blade, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Dominick's damage comes from the Rhino Spirit and the Rhino Morpher's blade, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Dominick fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Dominick meets enemies openly in a bright suit with a roll call, relying on the Rhino Spirit and the Rhino Morpher's blade and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Dominick reaches fights on foot, by vehicle or with the team's transport; the personal kit is the Rhino Spirit and the Rhino Morpher's blade.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Dominick's abilities are the Rhino Spirit and the Rhino Morpher's blade. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Dominick stays at human height with the Rhino Spirit and the Rhino Morpher's blade; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Dominick is a male character in Power Rangers Jungle Fury, and this entry is that wearer.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Dominick's suit is white, not red, from helmet to boots in this Power Rangers Jungle Fury form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Dominick is an adult martial artist of the Order of the Claw; Casey and Lily are 18.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Dominick morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the White Ranger mantle, with the Rhino Spirit and the Rhino Morpher's blade.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:White Ranger|Hayley Foster · Ninja Steel · White Ninja Steel Ranger": {
  "identity": "rangers:White Ranger|Hayley Foster · Ninja Steel · White Ninja Steel Ranger",
  "continuity": "Power Rangers Ninja Steel (US live-action television), Hayley Foster as White Ninja Steel Ranger",
  "sources": {
   "s1": {
    "url": "https://rangercentral.com/database/2017_ninjasteel/rg-hayley.php",
    "locator": "Ranger profile and featured footage or arsenal"
   },
   "s2": {
    "url": "https://www.rangercentral.com/database/2017_ninjasteel/ar-powerstars.php",
    "locator": "Ninja Power Star list and effects"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Power_Rangers_Ninja_Steel",
    "locator": "Series overview: a new team of teenage Rangers"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Hayley fights on the ground here with athletics and the Ninja Star Blade; flying Zords are shared machines and are left out of this roster.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Hayley's kit is athletics and the Ninja Star Blade. The powers come through a morpher and the Morphing Grid or training, not spellcasting.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Hayley fights with athletics and the Ninja Star Blade, all of which work through body, weapon or suit and not by mind reading or mind control.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Neither athletics and the Ninja Star Blade nor the suit gives Hayley command of water or a life beneath it; those fights are on dry land.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Hayley's attacks come from athletics and the Ninja Star Blade; they land as blows, blades, blasts or other forces and not as flame.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Hayley's attacks come from athletics and the Ninja Star Blade, and none of those freezes an enemy or throws ice or cold.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Hayley's damage comes from athletics and the Ninja Star Blade, which hits in ways other than lightning or electric shock.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Hayley fights in a morphed armored suit with a morpher and built weapons, which this roster counts as technology for every Ranger.",
    "kind": "powered-armor",
    "src": [
     "s2",
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Hayley meets enemies openly in a bright suit with a roll call, relying on athletics and the Ninja Star Blade and not on hiding.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "teleport": {
    "decision": "no",
    "why": "Hayley reaches fights on foot, by vehicle or with the team's transport; the personal kit is athletics and the Ninja Star Blade.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Hayley's abilities are athletics and the Ninja Star Blade. The suit absorbs hits, which protects without closing wounds.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Hayley stays at human height with athletics and the Ninja Star Blade; the giant bodies in these battles are shared Zords.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Hayley is a woman, played by an actress in Power Rangers Ninja Steel.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Hayley's suit is white, not red, from helmet to boots in this Power Rangers Ninja Steel form.",
    "src": [
     "s2",
     "s1"
    ]
   },
   "kids": {
    "decision": "yes",
    "why": "Hayley is part of the show's team of teenage Rangers, so this is a teenage or younger wearer.",
    "src": [
     "s3"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "This entry is Hayley morphed: the Ranger suit gives superhuman strength and protection, so it is not an unpowered human.",
    "src": [
     "s2",
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A different wearer or suit of the White Ranger mantle, with athletics and the Ninja Star Blade.",
   "carriesOver": "Only the mantle color and draft identity carry over; powers are ruled for this wearer and season."
  }
 },
 "rangers:Rita Repulsa": {
  "identity": "rangers:Rita Repulsa",
  "continuity": "Mighty Morphin Power Rangers (1993) and the shows, film and comics that continue it, Rita Repulsa",
  "sources": {
   "s1": {
    "url": "https://en.wikipedia.org/wiki/Rita_Repulsa",
    "locator": "Fictional character biography and powers"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Opening section: villains teleport by their own power or devices in every season"
   },
   "x": {
    "url": "https://tvtropes.org/pmwiki/pmwiki.php/Characters/MightyMorphinPowerRangersVillains",
    "locator": "Lord Zedd entry: the giant-sized rampage"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Rita Repulsa fights on foot with staff sorcery and energy blasts; she has neither wings nor a power that carries her through the air.",
    "src": [
     "s1"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "She is a sorceress: her staff casts binding spells and makes monsters grow to giant size through all of season one.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "psychic": {
    "decision": "yes",
    "why": "She brainwashed Tommy Oliver into her evil Green Ranger and later turned Katherine Hillard, a lasting control of the mind.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Rita Repulsa fights on land and in space with staff sorcery and energy blasts; none of it commands water or allows a life beneath it.",
    "src": [
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Rita Repulsa attacks with staff sorcery and energy blasts; those land as blows, blasts or shocks and not as flames.",
    "src": [
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Rita Repulsa attacks with staff sorcery and energy blasts, and none of these freezes an enemy or brings down cold.",
    "src": [
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "The lightning that enlarges monsters in season three comes from crossing staffs with Zedd; her own attacks are spells.",
    "src": [
     "s1"
    ]
   },
   "tech": {
    "decision": "no",
    "why": "Rita Repulsa depends on staff sorcery and energy blasts, personal gifts and hand weapons with no machine or device behind them.",
    "src": [
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Rita Repulsa announces herself loudly and attacks in the open with staff sorcery and energy blasts, without hiding or turning invisible.",
    "src": [
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "She crosses between the Moon and Earth by short-range teleportation, a power on her own record.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Her long life comes from being sealed in a space dumpster; her spells bind, blast and enlarge, and close no wounds.",
    "src": [
     "s1"
    ]
   },
   "giants": {
    "decision": "yes",
    "why": "She grew to giant size with Zedd, Goldar and Rito in a rampage that Master Vile ended by shrinking them.",
    "src": [
     "x"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Rita is a woman, the daughter of Master Vile and the wife of Lord Zedd.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Rita Repulsa has a mainly brown design (tan and brown gown), so red is not what defines the look.",
    "src": [
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Rita Repulsa is an ancient or full-grown being who commands or serves for years, and is neither a child nor a teenager.",
    "src": [
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "Rita Repulsa is not an ordinary human: staff sorcery and energy blasts and an origin beyond Earth set this character apart.",
    "src": [
     "s1"
    ]
   }
  }
 },
 "rangers:Rita Repulsa|Mistress Vile": {
  "identity": "rangers:Rita Repulsa|Mistress Vile",
  "continuity": "BOOM! Studios Mighty Morphin Power Rangers comics (Mistress Vile)",
  "sources": {
   "s1": {
    "url": "https://comicbookrevolution.com/mighty-morphin-power-rangers-102-review-rita-repulsa-no-more",
    "locator": "Mistress Vile entry or issue review"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/Rita_Repulsa",
    "locator": "Fictional character biography and powers"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Opening section: villains teleport by their own power or devices in every season"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Mistress Vile fights on foot with staff sorcery and energy blasts; she has neither wings nor a power that carries her through the air.",
    "src": [
     "s1"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "She is a sorceress: her staff casts binding spells and makes monsters grow to giant size through all of season one.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "psychic": {
    "decision": "yes",
    "why": "She brainwashed Tommy Oliver into her evil Green Ranger and later turned Katherine Hillard, a lasting control of the mind.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Mistress Vile fights on land and in space with staff sorcery and energy blasts; none of it commands water or allows a life beneath it.",
    "src": [
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Mistress Vile attacks with staff sorcery and energy blasts; those land as blows, blasts or shocks and not as flames.",
    "src": [
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Mistress Vile attacks with staff sorcery and energy blasts, and none of these freezes an enemy or brings down cold.",
    "src": [
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "The lightning that enlarges monsters in season three comes from crossing staffs with Zedd; her own attacks are spells.",
    "src": [
     "s1"
    ]
   },
   "tech": {
    "decision": "no",
    "why": "Mistress Vile depends on staff sorcery and energy blasts, personal gifts and hand weapons with no machine or device behind them.",
    "src": [
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Mistress Vile announces herself loudly and attacks in the open with staff sorcery and energy blasts, without hiding or turning invisible.",
    "src": [
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "She crosses between the Moon and Earth by short-range teleportation, a power on her own record.",
    "src": [
     "s3"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Her long life comes from being sealed in a space dumpster; her spells bind, blast and enlarge, and close no wounds.",
    "src": [
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "This comic form fights at human height beside Vessel; the giant rampage belongs to the television Rita.",
    "src": [
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Rita is a woman, the daughter of Master Vile and the wife of Lord Zedd.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Mistress Vile has a mainly brown design (tan and brown gown), so red is not what defines the look.",
    "src": [
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Mistress Vile is an ancient or full-grown being who commands or serves for years, and is neither a child nor a teenager.",
    "src": [
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "Mistress Vile is not an ordinary human: staff sorcery and energy blasts and an origin beyond Earth set this character apart.",
    "src": [
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "A reborn, stronger Rita who beats the White and Pink Rangers together and leaves Lord Zedd badly hurt.",
   "carriesOver": "Sorcery, her command of monsters and her identity carry over; giant growth is left with the television version."
  }
 },
 "rangers:Rita Repulsa|Mystic Mother": {
  "identity": "rangers:Rita Repulsa|Mystic Mother",
  "continuity": "US live-action television, Mystic Force and Cosmic Fury (Mystic Mother)",
  "sources": {
   "s1": {
    "url": "https://en.wikipedia.org/wiki/Rita_Repulsa",
    "locator": "Mystic Mother entry or issue review"
   },
   "s2": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Opening section: villains teleport by their own power or devices in every season"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Mystic Mother fights on foot with staff sorcery and energy blasts; she has neither wings nor a power that carries her through the air.",
    "src": [
     "s1"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "She is a sorceress: her staff casts binding spells and makes monsters grow to giant size through all of season one.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "As the empress of good magic she grants powers and guides others; brainwashing belongs to her wicked past.",
    "src": [
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Mystic Mother fights on land and in space with staff sorcery and energy blasts; none of it commands water or allows a life beneath it.",
    "src": [
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Mystic Mother attacks with staff sorcery and energy blasts; those land as blows, blasts or shocks and not as flames.",
    "src": [
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Mystic Mother attacks with staff sorcery and energy blasts, and none of these freezes an enemy or brings down cold.",
    "src": [
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "The lightning that enlarges monsters in season three comes from crossing staffs with Zedd; her own attacks are spells.",
    "src": [
     "s1"
    ]
   },
   "tech": {
    "decision": "no",
    "why": "Mystic Mother depends on staff sorcery and energy blasts, personal gifts and hand weapons with no machine or device behind them.",
    "src": [
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Mystic Mother announces herself loudly and attacks in the open with staff sorcery and energy blasts, without hiding or turning invisible.",
    "src": [
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "She crosses between the Moon and Earth by short-range teleportation, a power on her own record.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Her long life comes from being sealed in a space dumpster; her spells bind, blast and enlarge, and close no wounds.",
    "src": [
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "She appears at human height in Mystic Force and Cosmic Fury; the giant rampage belongs to her wicked past.",
    "src": [
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Rita is a woman, the daughter of Master Vile and the wife of Lord Zedd.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Mystic Mother has a mainly brown design (tan and brown gown), so red is not what defines the look.",
    "src": [
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Mystic Mother is an ancient or full-grown being who commands or serves for years, and is neither a child nor a teenager.",
    "src": [
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "Mystic Mother is not an ordinary human: staff sorcery and energy blasts and an origin beyond Earth set this character apart.",
    "src": [
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "Rita after Zordon purified her: ruler of good magic, who links Rangers to the Morphing Grid and gives Clare her powers.",
   "carriesOver": "She is the same woman and still a great sorceress; the wicked mind control and monster rampages are gone."
  }
 },
 "rangers:Lord Zedd": {
  "identity": "rangers:Lord Zedd",
  "continuity": "Mighty Morphin Power Rangers (1994) and the shows, film and comics that continue it, Lord Zedd",
  "sources": {
   "s1": {
    "url": "https://powerrangers.fandom.com/wiki/Z_Staff",
    "locator": "Powers and history sections"
   },
   "s2": {
    "url": "https://www.cbr.com/power-rangers-things-fans-need-know-lord-zedd/",
    "locator": "Titles, powers and Serpentera entries"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Opening section: villains teleport by their own power or devices in every season"
   },
   "x": {
    "url": "https://tvtropes.org/pmwiki/pmwiki.php/Characters/MightyMorphinPowerRangersVillains",
    "locator": "Lord Zedd entry: the giant-sized rampage"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Lord Zedd fights on foot with a lightning staff and dark curses; he has neither wings nor a power that carries him through the air.",
    "src": [
     "s1"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "His staff turns ordinary objects into living monsters and lays curses on things, such as the glasses in \"Putty on the Brain\".",
    "src": [
     "s1",
     "s2"
    ]
   },
   "psychic": {
    "decision": "yes",
    "why": "His staff brainwashed Tommy in \"The Green Dream\", and a curse of his made its victim see friends as enemies.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Lord Zedd fights on land and in space with a lightning staff and dark curses; none of it commands water or allows a life beneath it.",
    "src": [
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Lord Zedd attacks with a lightning staff and dark curses; those land as blows, blasts or shocks and not as flames.",
    "src": [
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Lord Zedd attacks with a lightning staff and dark curses, and none of these freezes an enemy or brings down cold.",
    "src": [
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "He fires white lightning from his staff, and one bolt struck Tommy down in their single combat.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "He commands Serpentera, a colossal war machine, and renews his own strength in a recharging machine.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Lord Zedd announces himself loudly and attacks in the open with a lightning staff and dark curses, without hiding or turning invisible.",
    "src": [
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "He travels between his palace on the Moon and the battlefield by teleporting under his own power.",
    "src": [
     "s3"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "A machine recharges his energy once a century; that restores power and does not mend wounds in or after a fight.",
    "src": [
     "s1"
    ]
   },
   "giants": {
    "decision": "yes",
    "why": "He grew to giant size with Rita, Goldar and Rito in a rampage that Master Vile ended by shrinking them.",
    "src": [
     "x"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Lord Zedd is written and voiced as a male character throughout Power Rangers.",
    "src": [
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "His whole body is exposed red muscle under silver plating, so he is distinctively red in design.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Lord Zedd is an ancient or full-grown being who commands or serves for years, and is neither a child nor a teenager.",
    "src": [
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "Lord Zedd is not an ordinary human: a lightning staff and dark curses and an origin beyond Earth set this character apart.",
    "src": [
     "s1"
    ]
   }
  }
 },
 "rangers:Goldar": {
  "identity": "rangers:Goldar",
  "continuity": "Mighty Morphin Power Rangers (1993) and the shows, film and comics that continue it, Goldar",
  "sources": {
   "s1": {
    "url": "https://villains.fandom.com/wiki/Goldar_(Power_Rangers)",
    "locator": "Powers and abilities, arsenal and history"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/Goldar",
    "locator": "Character history"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Opening section: villains teleport by their own power or devices in every season"
   }
  },
  "tags": {
   "flight": {
    "decision": "yes",
    "why": "He flies on his own wings from \"Day of the Dumpster\" on; Rita took the wings away and Zedd gave them back in \"The Mutiny\".",
    "src": [
     "s1",
     "s2"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "His growth comes from Rita and Zedd casting it on him; his own strength lies in sword, wings and fireballs.",
    "src": [
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Goldar wins with a golden sword, wings and fireballs, all of which act on the body and leave an enemy's mind untouched.",
    "src": [
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Goldar fights on land and in space with a golden sword, wings and fireballs; none of it commands water or allows a life beneath it.",
    "src": [
     "s1"
    ]
   },
   "fire": {
    "decision": "yes",
    "why": "He shoots exploding fireballs from his eyes, and his sword throws waves and ropes of flame.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Goldar attacks with a golden sword, wings and fireballs, and none of these freezes an enemy or brings down cold.",
    "src": [
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Goldar does damage with a golden sword, wings and fireballs, which hurts in other ways than lightning or electric shock.",
    "src": [
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "He pilots the war machines Cyclopsis and Serpentera alone, and flew the captured Dragonzord.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Goldar announces himself loudly and attacks in the open with a golden sword, wings and fireballs, without hiding or turning invisible.",
    "src": [
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "He vanishes to dodge attacks and strikes from behind with it in \"The Green Candle\".",
    "src": [
     "s3"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Goldar has a golden sword, wings and fireballs to attack and defend with; these neither mend wounds nor help allies recover.",
    "src": [
     "s1"
    ]
   },
   "giants": {
    "decision": "yes",
    "why": "He grows to giant size to fight the Megazord hand to hand, for example in \"A Star Is Born\".",
    "src": [
     "s1",
     "s2"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Goldar is written and voiced as a male character throughout Power Rangers.",
    "src": [
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Goldar has a mainly yellow design (gold armor from head to foot), so red is not what defines the look.",
    "src": [
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Goldar is an ancient or full-grown being who commands or serves for years, and is neither a child nor a teenager.",
    "src": [
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "Goldar is not an ordinary human: a golden sword, wings and fireballs and an origin beyond Earth set this character apart.",
    "src": [
     "s1"
    ]
   }
  }
 },
 "rangers:Goldar|Goldar Maximus": {
  "identity": "rangers:Goldar|Goldar Maximus",
  "continuity": "US live-action television, Beast Morphers (2020) (Goldar Maximus)",
  "sources": {
   "s1": {
    "url": "https://villains.fandom.com/wiki/Goldar_(Power_Rangers)",
    "locator": "Goldar Maximus entry or issue review"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/Goldar",
    "locator": "Character history"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Opening section: villains teleport by their own power or devices in every season"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "This revived form fights on foot with kicks and a broadsword; the wings belong to his first life.",
    "src": [
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "His growth comes from Rita and Zedd casting it on him; his own strength lies in sword, wings and fireballs.",
    "src": [
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Goldar Maximus wins with a golden sword, wings and fireballs, all of which act on the body and leave an enemy's mind untouched.",
    "src": [
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Goldar Maximus fights on land and in space with a golden sword, wings and fireballs; none of it commands water or allows a life beneath it.",
    "src": [
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "His broadsword throws lightning and energy waves; the eye fireballs belong to his first life.",
    "src": [
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Goldar Maximus attacks with a golden sword, wings and fireballs, and none of these freezes an enemy or brings down cold.",
    "src": [
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "His broadsword fires a bolt of lightning that destroyed Sledge in one hit in Beast Morphers.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "tech": {
    "decision": "no",
    "why": "He fights in person with broadsword and shockwave kicks; the war machines belong to his first life.",
    "src": [
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Goldar Maximus announces himself loudly and attacks in the open with a golden sword, wings and fireballs, without hiding or turning invisible.",
    "src": [
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "He vanishes to dodge attacks and strikes from behind with it in \"The Green Candle\".",
    "src": [
     "s3"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Goldar Maximus has a golden sword, wings and fireballs to attack and defend with; these neither mend wounds nor help allies recover.",
    "src": [
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "He is beaten at human height by three Ranger teams; the giant battles belong to his first life.",
    "src": [
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Goldar Maximus is written and voiced as a male character throughout Power Rangers.",
    "src": [
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Goldar Maximus has a mainly yellow design (gold armor from head to foot), so red is not what defines the look.",
    "src": [
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Goldar Maximus is an ancient or full-grown being who commands or serves for years, and is neither a child nor a teenager.",
    "src": [
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "Goldar Maximus is not an ordinary human: a golden sword, wings and fireballs and an origin beyond Earth set this character apart.",
    "src": [
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "Revived and strengthened by Scrozzle: his broadsword throws lightning that destroys Sledge, and he beats four Rangers at once.",
   "carriesOver": "He is still Goldar, a great swordsman in gold armor; wings, eye fireballs and war machines belong to his first life."
  }
 },
 "rangers:Scorpina": {
  "identity": "rangers:Scorpina",
  "continuity": "Mighty Morphin Power Rangers (1993) and the shows, film and comics that continue it, Scorpina",
  "sources": {
   "s1": {
    "url": "https://tvtropes.org/pmwiki/pmwiki.php/Characters/MightyMorphinPowerRangersVillains",
    "locator": "Scorpina entry"
   },
   "s2": {
    "url": "https://www.cbr.com/power-rangers-comics-scorpina/",
    "locator": "Powers and comic history"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Opening section: villains teleport by their own power or devices in every season"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Scorpina fights on foot with a curved throwing blade and energy bursts; she has neither wings nor a power that carries her through the air.",
    "src": [
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Scorpina relies on a curved throwing blade and energy bursts, which is a matter of body, blade or machine and involves no spells.",
    "src": [
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Scorpina wins with a curved throwing blade and energy bursts, all of which act on the body and leave an enemy's mind untouched.",
    "src": [
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Scorpina fights on land and in space with a curved throwing blade and energy bursts; none of it commands water or allows a life beneath it.",
    "src": [
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Scorpina attacks with a curved throwing blade and energy bursts; those land as blows, blasts or shocks and not as flames.",
    "src": [
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Scorpina attacks with a curved throwing blade and energy bursts, and none of these freezes an enemy or brings down cold.",
    "src": [
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "Her scorpion form carries an electrified stinger that shocked the Megazord in \"Green with Evil\".",
    "src": [
     "s1",
     "s2"
    ]
   },
   "tech": {
    "decision": "no",
    "why": "Scorpina depends on a curved throwing blade and energy bursts, personal gifts and hand weapons with no machine or device behind them.",
    "src": [
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "She once posed as a teenager to lure victims, which is a disguise and a trick; in battle she attacks in the open.",
    "src": [
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "She appears and vanishes on the battlefield by teleporting, as the villains of every season do.",
    "src": [
     "s3"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Scorpina has a curved throwing blade and energy bursts to attack and defend with; these neither mend wounds nor help allies recover.",
    "src": [
     "s1"
    ]
   },
   "giants": {
    "decision": "yes",
    "why": "She becomes a giant scorpion monster to fight the Megazord beside Goldar.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Scorpina is a woman, played by actresses in the first two seasons.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Scorpina has a mainly yellow design (gold scorpion-themed armor), so red is not what defines the look.",
    "src": [
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Scorpina is an ancient or full-grown being who commands or serves for years, and is neither a child nor a teenager.",
    "src": [
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "Scorpina is not an ordinary human: a curved throwing blade and energy bursts and an origin beyond Earth set this character apart.",
    "src": [
     "s1"
    ]
   }
  }
 },
 "rangers:Scorpina|Scorpion Form": {
  "identity": "rangers:Scorpina|Scorpion Form",
  "continuity": "US live-action television, seasons one and two (Scorpion Form)",
  "sources": {
   "s1": {
    "url": "https://tvtropes.org/pmwiki/pmwiki.php/Characters/MightyMorphinPowerRangersVillains",
    "locator": "Scorpion Form entry or issue review"
   },
   "s2": {
    "url": "https://www.cbr.com/power-rangers-comics-scorpina/",
    "locator": "Powers and comic history"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Opening section: villains teleport by their own power or devices in every season"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Scorpion Form fights on foot with a curved throwing blade and energy bursts; she has neither wings nor a power that carries her through the air.",
    "src": [
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Scorpion Form relies on a curved throwing blade and energy bursts, which is a matter of body, blade or machine and involves no spells.",
    "src": [
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Scorpion Form wins with a curved throwing blade and energy bursts, all of which act on the body and leave an enemy's mind untouched.",
    "src": [
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Scorpion Form fights on land and in space with a curved throwing blade and energy bursts; none of it commands water or allows a life beneath it.",
    "src": [
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Scorpion Form attacks with a curved throwing blade and energy bursts; those land as blows, blasts or shocks and not as flames.",
    "src": [
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Scorpion Form attacks with a curved throwing blade and energy bursts, and none of these freezes an enemy or brings down cold.",
    "src": [
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "Her scorpion form carries an electrified stinger that shocked the Megazord in \"Green with Evil\".",
    "src": [
     "s1",
     "s2"
    ]
   },
   "tech": {
    "decision": "no",
    "why": "Scorpion Form depends on a curved throwing blade and energy bursts, personal gifts and hand weapons with no machine or device behind them.",
    "src": [
     "s1"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "She once posed as a teenager to lure victims, which is a disguise and a trick; in battle she attacks in the open.",
    "src": [
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "She appears and vanishes on the battlefield by teleporting, as the villains of every season do.",
    "src": [
     "s3"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Scorpion Form has a curved throwing blade and energy bursts to attack and defend with; these neither mend wounds nor help allies recover.",
    "src": [
     "s1"
    ]
   },
   "giants": {
    "decision": "yes",
    "why": "She becomes a giant scorpion monster to fight the Megazord beside Goldar.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Scorpina is a woman, played by actresses in the first two seasons.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Scorpion Form has a mainly yellow design (gold scorpion-themed armor), so red is not what defines the look.",
    "src": [
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Scorpion Form is an ancient or full-grown being who commands or serves for years, and is neither a child nor a teenager.",
    "src": [
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "Scorpion Form is not an ordinary human: a curved throwing blade and energy bursts and an origin beyond Earth set this character apart.",
    "src": [
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "She becomes a giant scorpion monster with a claw for one hand, a shocking stinger and exploding balls of light.",
   "carriesOver": "Her identity, skill beside Goldar and teleporting carry over; the curved blade is replaced by claw and stinger."
  }
 },
 "rangers:Ivan Ooze": {
  "identity": "rangers:Ivan Ooze",
  "continuity": "Mighty Morphin Power Rangers: The Movie (1995) and the shows, film and comics that continue it, Ivan Ooze",
  "sources": {
   "s1": {
    "url": "https://powerrangers.fandom.com/wiki/Ivan_Ooze",
    "locator": "Powers and abilities"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers:_The_Movie",
    "locator": "Plot section"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Opening section: villains teleport by their own power or devices in every season"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Ivan Ooze fights on foot with living slime, lightning and spells; he has neither wings nor a power that carries him through the air.",
    "src": [
     "s1"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "He makes objects from nothing, shrinks Rita and Zedd into a snow globe and conjures warriors from slime.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "psychic": {
    "decision": "yes",
    "why": "His slime hypnotizes the parents of Angel Grove, who then obey him.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Ivan Ooze fights on land and in space with living slime, lightning and spells; none of it commands water or allows a life beneath it.",
    "src": [
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Ivan Ooze attacks with living slime, lightning and spells; those land as blows, blasts or shocks and not as flames.",
    "src": [
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Ivan Ooze attacks with living slime, lightning and spells, and none of these freezes an enemy or brings down cold.",
    "src": [
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "He throws lightning that moves objects, traps things in fields of energy and starts up his war machines.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "He digs up two giant war machines built in his reign and takes control of the second himself.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Ivan Ooze announces himself loudly and attacks in the open with living slime, lightning and spells, without hiding or turning invisible.",
    "src": [
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "He moves from place to place at will as the villains of this story do, and slips past sealed doors as liquid.",
    "src": [
     "s3"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "He laughs off a blast from Zedd through sheer toughness, and turning liquid lets him pass doors; no wounds are shown closing.",
    "src": [
     "s1"
    ]
   },
   "giants": {
    "decision": "yes",
    "why": "He merges with his giant war machine Hornitor to battle the Rangers' combined Zords.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Ivan Ooze is written and voiced as a male character throughout Power Rangers.",
    "src": [
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Ivan Ooze has a mainly purple design (purple skin and robes), so red is not what defines the look.",
    "src": [
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Ivan Ooze is an ancient or full-grown being who commands or serves for years, and is neither a child nor a teenager.",
    "src": [
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "Ivan Ooze is not an ordinary human: living slime, lightning and spells and an origin beyond Earth set this character apart.",
    "src": [
     "s1"
    ]
   }
  }
 },
 "rangers:Ivan Ooze|Ivan-Ecto Morphicon": {
  "identity": "rangers:Ivan Ooze|Ivan-Ecto Morphicon",
  "continuity": "The 1995 film and its video games (Ivan-Ecto Morphicon)",
  "sources": {
   "s1": {
    "url": "https://powerrangers.fandom.com/wiki/Ivan_Ooze",
    "locator": "Ivan-Ecto Morphicon entry or issue review"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers:_The_Movie",
    "locator": "Plot section"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Opening section: villains teleport by their own power or devices in every season"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Ivan-Ecto Morphicon fights on foot with living slime, lightning and spells; he has neither wings nor a power that carries him through the air.",
    "src": [
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "In this shape he attacks with the machine's claws and weapons; the spells belong to his ordinary form.",
    "src": [
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Merged with his machine he fights by brute force; the hypnotic slime was his plan on the ground before this.",
    "src": [
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Ivan-Ecto Morphicon fights on land and in space with living slime, lightning and spells; none of it commands water or allows a life beneath it.",
    "src": [
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Ivan-Ecto Morphicon attacks with living slime, lightning and spells; those land as blows, blasts or shocks and not as flames.",
    "src": [
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Ivan-Ecto Morphicon attacks with living slime, lightning and spells, and none of these freezes an enemy or brings down cold.",
    "src": [
     "s1"
    ]
   },
   "electric": {
    "decision": "yes",
    "why": "He throws lightning that moves objects, traps things in fields of energy and starts up his war machines.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "He digs up two giant war machines built in his reign and takes control of the second himself.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Ivan-Ecto Morphicon announces himself loudly and attacks in the open with living slime, lightning and spells, without hiding or turning invisible.",
    "src": [
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "He moves from place to place at will as the villains of this story do, and slips past sealed doors as liquid.",
    "src": [
     "s3"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "He laughs off a blast from Zedd through sheer toughness, and turning liquid lets him pass doors; no wounds are shown closing.",
    "src": [
     "s1"
    ]
   },
   "giants": {
    "decision": "yes",
    "why": "He merges with his giant war machine Hornitor to battle the Rangers' combined Zords.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Ivan-Ecto Morphicon is written and voiced as a male character throughout Power Rangers.",
    "src": [
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Ivan-Ecto Morphicon has a mainly purple design (purple skin and robes), so red is not what defines the look.",
    "src": [
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Ivan-Ecto Morphicon is an ancient or full-grown being who commands or serves for years, and is neither a child nor a teenager.",
    "src": [
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "Ivan-Ecto Morphicon is not an ordinary human: living slime, lightning and spells and an origin beyond Earth set this character apart.",
    "src": [
     "s1"
    ]
   }
  },
  "formDelta": {
   "changes": "He fuses in rage with Hornitor, his second war machine, and fights the Rangers' combined Zords at giant size.",
   "carriesOver": "His mind, malice and power over his machines carry over; hypnosis and disguise play no part in this last battle."
  }
 },
 "rangers:King Mondo": {
  "identity": "rangers:King Mondo",
  "continuity": "Power Rangers Zeo (1996) and the shows, film and comics that continue it, King Mondo",
  "sources": {
   "s1": {
    "url": "https://neoencyclopedia.fandom.com/wiki/King_Mondo",
    "locator": "Character history"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/Power_Rangers_Zeo",
    "locator": "Episode list: \"Mondo's Last Stand\", \"Good as Gold\""
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Opening section: villains teleport by their own power or devices in every season"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "King Mondo fights on foot with a staff, a mystical sword and a metal body; he has neither wings nor a power that carries him through the air.",
    "src": [
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "The Damocles Sword is a mystical object he fetches and swings; the king himself is a machine and casts nothing.",
    "src": [
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "King Mondo wins with a staff, a mystical sword and a metal body, all of which act on the body and leave an enemy's mind untouched.",
    "src": [
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "King Mondo fights on land and in space with a staff, a mystical sword and a metal body; none of it commands water or allows a life beneath it.",
    "src": [
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "King Mondo attacks with a staff, a mystical sword and a metal body; those land as blows, blasts or shocks and not as flames.",
    "src": [
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "King Mondo attacks with a staff, a mystical sword and a metal body, and none of these freezes an enemy or brings down cold.",
    "src": [
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Sparks fly from his ears when he loses his temper, which is a comic malfunction and not an attack.",
    "src": [
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "He is a robot king whose body, soldiers and war beasts are all machines.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "King Mondo announces himself loudly and attacks in the open with a staff, a mystical sword and a metal body, without hiding or turning invisible.",
    "src": [
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "He travels from his base on the Moon to battle by teleporting, as the villains of this era do.",
    "src": [
     "s3"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "His servants rebuild him after his destruction; that is a repair in a workshop, and no wound closes on its own.",
    "src": [
     "s1"
    ]
   },
   "giants": {
    "decision": "yes",
    "why": "With the Damocles Sword he grows to the height of a tall building in \"Mondo's Last Stand\".",
    "src": [
     "s1",
     "s2"
    ]
   },
   "women": {
    "decision": "no",
    "why": "King Mondo is written and voiced as a male character throughout Power Rangers.",
    "src": [
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "King Mondo has a mainly yellow design (gold and brass machine body), so red is not what defines the look.",
    "src": [
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "King Mondo is an ancient or full-grown being who commands or serves for years, and is neither a child nor a teenager.",
    "src": [
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "King Mondo is not an ordinary human: a staff, a mystical sword and a metal body and an origin beyond Earth set this character apart.",
    "src": [
     "s1"
    ]
   }
  }
 },
 "rangers:Divatox": {
  "identity": "rangers:Divatox",
  "continuity": "Power Rangers Turbo (1997) and the shows, film and comics that continue it, Divatox",
  "sources": {
   "s1": {
    "url": "https://tvtropes.org/pmwiki/pmwiki.php/Characters/PowerRangersTurbo",
    "locator": "Divatox entry"
   },
   "s2": {
    "url": "https://en.wikipedia.org/wiki/Divatox",
    "locator": "Characters and episode list"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Opening section: villains teleport by their own power or devices in every season"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Divatox fights on foot with bombs, torpedoes and laser fire; she has neither wings nor a power that carries her through the air.",
    "src": [
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "Divatox relies on bombs, torpedoes and laser fire, which is a matter of body, blade or machine and involves no spells.",
    "src": [
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Divatox wins with bombs, torpedoes and laser fire, all of which act on the body and leave an enemy's mind untouched.",
    "src": [
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "She lives aboard a submarine and stays dry inside it; the vessel travels under water and she has no power over it.",
    "src": [
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Divatox attacks with bombs, torpedoes and laser fire; those land as blows, blasts or shocks and not as flames.",
    "src": [
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Divatox attacks with bombs, torpedoes and laser fire, and none of these freezes an enemy or brings down cold.",
    "src": [
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Divatox does damage with bombs, torpedoes and laser fire, which hurts in other ways than lightning or electric shock.",
    "src": [
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "Her favorite weapon is a bomb on a timer, and she fights with torpedoes and lasers from her submarine.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Divatox announces herself loudly and attacks in the open with bombs, torpedoes and laser fire, without hiding or turning invisible.",
    "src": [
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "She steps from her submarine to the shore by teleporting, and used a teleporting ray in \"Trouble by the Slice\".",
    "src": [
     "s3"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Divatox has bombs, torpedoes and laser fire to attack and defend with; these neither mend wounds nor help allies recover.",
    "src": [
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Her torpedoes enlarge her monsters while she stays aboard at human height.",
    "src": [
     "s1"
    ]
   },
   "women": {
    "decision": "yes",
    "why": "Divatox is a woman, sister of General Havoc and daughter of Mama D.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Divatox has a mainly black design (black pirate outfit), so red is not what defines the look.",
    "src": [
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Divatox is an ancient or full-grown being who commands or serves for years, and is neither a child nor a teenager.",
    "src": [
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "Divatox is not an ordinary human: bombs, torpedoes and laser fire and an origin beyond Earth set this character apart.",
    "src": [
     "s1"
    ]
   }
  }
 },
 "rangers:Zordon": {
  "identity": "rangers:Zordon",
  "continuity": "Mighty Morphin Power Rangers (1993) and the shows, film and comics that continue it, Zordon",
  "sources": {
   "s1": {
    "url": "https://en.wikipedia.org/wiki/Zordon",
    "locator": "Character biography"
   },
   "s2": {
    "url": "https://hero.fandom.com/wiki/Power_Rangers",
    "locator": "Zordon entry"
   },
   "s3": {
    "url": "https://en.wikipedia.org/wiki/Unlimited_Power_(comics)",
    "locator": "Issue summaries, Mighty Morphin #12-16"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Zordon fights on foot with the energy of the Morphing Grid; he has neither wings nor a power that carries him through the air.",
    "src": [
     "s1"
    ]
   },
   "magic": {
    "decision": "yes",
    "why": "He is an ancient sage who sealed Rita away in their duel 10,000 years ago and channels the Morphing Grid to grant powers.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "He senses danger and speaks from his tube aloud; he teaches and persuades people and never takes over a mind.",
    "src": [
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Zordon fights on land and in space with the energy of the Morphing Grid; none of it commands water or allows a life beneath it.",
    "src": [
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Zordon attacks with the energy of the Morphing Grid; those land as blows, blasts or shocks and not as flames.",
    "src": [
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "Zordon attacks with the energy of the Morphing Grid, and none of these freezes an enemy or brings down cold.",
    "src": [
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Zordon does damage with the energy of the Morphing Grid, which hurts in other ways than lightning or electric shock.",
    "src": [
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "He made the Command Center, the Power Morphers and the Power Coins that the Rangers use.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Zordon announces himself loudly and attacks in the open with the energy of the Morphing Grid, without hiding or turning invisible.",
    "src": [
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "His Command Center carries the Rangers to him and into battle, so he sends others by teleport.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "healing": {
    "decision": "yes",
    "why": "His last wave of energy cleansed Rita, Zedd and Divatox of evil and made them human in \"Countdown to Destruction\".",
    "src": [
     "s1",
     "s2"
    ]
   },
   "giants": {
    "decision": "yes",
    "why": "He appears as an enormous face in a column of light, far larger than the Rangers who stand before him.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Zordon is written and voiced as a male character throughout Power Rangers.",
    "src": [
     "s1"
    ]
   },
   "red": {
    "decision": "no",
    "why": "Zordon has a mainly blue design (glowing blue face in a column of light), so red is not what defines the look.",
    "src": [
     "s1"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Zordon is an ancient or full-grown being who commands or serves for years, and is neither a child nor a teenager.",
    "src": [
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "Zordon is not an ordinary human: the energy of the Morphing Grid and an origin beyond Earth set this character apart.",
    "src": [
     "s1"
    ]
   }
  }
 },
 "rangers:Alpha 5": {
  "identity": "rangers:Alpha 5",
  "continuity": "Mighty Morphin Power Rangers (1993) and the shows, film and comics that continue it, Alpha 5",
  "sources": {
   "s1": {
    "url": "https://en.wikipedia.org/wiki/Alpha_5_(Power_Rangers)",
    "locator": "Character history"
   },
   "s2": {
    "url": "https://hero.fandom.com/wiki/Power_Rangers",
    "locator": "Alpha 5 entry"
   },
   "s3": {
    "url": "https://powerrangers.fandom.com/wiki/Teleportation",
    "locator": "Opening section: villains teleport by their own power or devices in every season"
   }
  },
  "tags": {
   "flight": {
    "decision": "no",
    "why": "Alpha 5 fights on foot with home-made gadgets; he has neither wings nor a power that carries him through the air.",
    "src": [
     "s1"
    ]
   },
   "magic": {
    "decision": "no",
    "why": "He uses the Morphing Grid through his instruments as a technician; robots like him cast no spells.",
    "src": [
     "s1"
    ]
   },
   "psychic": {
    "decision": "no",
    "why": "Alpha 5 wins with home-made gadgets, all of which act on the body and leave an enemy's mind untouched.",
    "src": [
     "s1"
    ]
   },
   "aquatic": {
    "decision": "no",
    "why": "Alpha 5 fights on land and in space with home-made gadgets; none of it commands water or allows a life beneath it.",
    "src": [
     "s1"
    ]
   },
   "fire": {
    "decision": "no",
    "why": "Alpha 5 attacks with home-made gadgets; those land as blows, blasts or shocks and not as flames.",
    "src": [
     "s1"
    ]
   },
   "ice": {
    "decision": "no",
    "why": "The device he used on Goldar held him still like a paused picture; it brought no cold and made no ice.",
    "src": [
     "s1"
    ]
   },
   "electric": {
    "decision": "no",
    "why": "Alpha 5 does damage with home-made gadgets, which hurts in other ways than lightning or electric shock.",
    "src": [
     "s1"
    ]
   },
   "tech": {
    "decision": "yes",
    "why": "He is a self-aware robot and a technician who builds and maintains the Rangers' weapons.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "stealth": {
    "decision": "no",
    "why": "Alpha 5 announces himself loudly and attacks in the open with home-made gadgets, without hiding or turning invisible.",
    "src": [
     "s1"
    ]
   },
   "teleport": {
    "decision": "yes",
    "why": "He works the controls that teleport the Rangers in and out of the Command Center, sending others.",
    "src": [
     "s3"
    ]
   },
   "healing": {
    "decision": "no",
    "why": "Alpha 5 has home-made gadgets to attack and defend with; these neither mend wounds nor help allies recover.",
    "src": [
     "s1"
    ]
   },
   "giants": {
    "decision": "no",
    "why": "Alpha 5 is only about four feet tall, and none of his gadgets makes him grow in any battle.",
    "src": [
     "s1"
    ]
   },
   "women": {
    "decision": "no",
    "why": "Alpha 5 is written and voiced as a male character throughout Power Rangers.",
    "src": [
     "s1"
    ]
   },
   "red": {
    "decision": "yes",
    "why": "His body is mostly red with a gold dome, so he is a distinctively red design.",
    "src": [
     "s1",
     "s2"
    ]
   },
   "kids": {
    "decision": "no",
    "why": "Alpha 5 is an ancient or full-grown being who commands or serves for years, and is neither a child nor a teenager.",
    "src": [
     "s1"
    ]
   },
   "mortal": {
    "decision": "no",
    "why": "Alpha 5 is not an ordinary human: home-made gadgets and an origin beyond Earth set this character apart.",
    "src": [
     "s1"
    ]
   }
  }
 }
} };
