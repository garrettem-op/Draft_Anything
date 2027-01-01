'use strict';
/* Campaign tag dispositions: Dormammu and Annihilus (2027-01-01, GMAN's request).
   Facts come from research/option-c/batches/claude-mcu-20270101-dormammu-annihilus.json. */
const { d, S } = require('./_helpers.cjs');

module.exports = { records: {
  "mcu:Dormammu": {
    identity: "mcu:Dormammu",
    continuity: "Dormammu of Doctor Strange (2016 film), ruler of the Dark Dimension, and his Marvel Comics Earth-616 self (Strange Tales #126, 1964, onward), counted equally; he is rated as he fights when he comes for another world",
    sources: {
      b0: S("https://marvelcinematicuniverse.fandom.com/wiki/Dormammu", "MCU Wiki: absolute ruler of the Dark Dimension, strength and size, immortality, energy blasts, telekinesis, power for Kaecilius and the zealots, the time loop."),
      b1: S("https://marvel.fandom.com/wiki/Dormammu_(Earth-616)", "Marvel Database: size change, shapeshifting, telepathy and telekinesis, possession, supersonic flight, teleportation, near-invulnerability, weaknesses."),
      b2: S("https://en.wikipedia.org/wiki/Dormammu", "Wikipedia: comics history, his rule of the Dark Dimension, possession, the fights with Strange and Eternity, and the film version."),
      b3: S("https://www.marvel.com/articles/comics/last-annihilation-history-dormammu-guardians-of-the-galaxy-16", "Marvel.com: history of his attacks on Earth, his win over Strange, the Hulk, Namor and Eternity, and his merger with Ego."),
      b4: S("https://www.denofgeek.com/comics/doctor-strange-who-is-dormammu/", "Den of Geek: his flaming head, his first fights with Doctor Strange, the chess game with Odin and his defeats."),
    },
    tags: {
      "flight": d("yes", "Flies under his own power at supersonic speed in the comics, and hangs in the open void of the Dark Dimension in the film.", ["b1", "b0"]),
      "magic": d("yes", "Commands all the magic of the Dark Dimension and lends it to followers such as Kaecilius and Baron Mordo.", ["b0", "b2"]),
      "psychic": d("yes", "Has telepathic and telekinetic powers, takes over the bodies of others (Strange, the Hood, Ego) and hurls a moon-like ball at Strange by thought.", ["b1", "b0"]),
      "aquatic": d("no", "His realm is a void of energy and his attacks are flame and magic; he neither lives in water nor commands it.", ["b2"]),
      "fire": d("yes", "A Faltine whose head and hands burn with mystic flame; he merged with the Flames of Regency, and losing his flame weakens him.", ["b2", "b4"]),
      "ice": d("no", "He burns: his body and weapons are mystic flame, and cold plays no part in the magic he throws.", ["b2"]),
      "electric": d("no", "The energy he projects is mystic flame and dark magic, not lightning or electric current.", ["b1"]),
      "tech": d("no", "An ancient mystic being who predates machines and rules by magic; even his worst schemes run on spells and pacts.", ["b2"]),
      "stealth": d("no", "He announces himself with a burning head and a booming threat; servants do the quiet work while he waits.", ["b4"]),
      "teleport": d("yes", "Teleports himself and others between dimensions whenever no barrier holds him out.", ["b1", "b2"]),
      "healing": d("yes", "Immortal: when his body is destroyed, as it was by Eternity, he re-forms and returns.", ["b3", "b1"]),
      "giants": d("yes", "A colossal face that fills the sky over Doctor Strange in the film, and able to grow to enormous size in the comics.", ["b0", "b1"]),
      "women": d("no", "Dormammu is called he in the film and comics; his sister Umar is the woman of the family.", ["b2"]),
      "red": d("yes", "A head of blazing red-orange flame is his signature image, the same look that qualifies Ghost Rider by the owner's ruling.", ["b4"]),
      "kids": d("no", "He is older than recorded time and was ruling the Dark Dimension long before humans existed.", ["b0"]),
      "mortal": d("no", "An immortal being of pure mystic energy who rules a dimension is nobody's idea of an ordinary person.", ["b0"]),
    }
  },
  "mcu:Annihilus": {
    identity: "mcu:Annihilus",
    continuity: "Annihilus of Marvel Comics Earth-616 (Fantastic Four Annual #6, 1968, onward), with the Cosmic Control Rod he always carries; the Quantum Bands and the strength he stole from the Hulk are brief prizes and do not raise his ratings",
    sources: {
      b0: S("https://en.wikipedia.org/wiki/Annihilus", "Wikipedia: history, exoskeleton, flight, the Cosmic Control Rod, rebirth, the Annihilation Wave, wins over the Thing, Thor, Nova and Quasar, and his defeats."),
      b1: S("https://www.writeups.org/annihilus-marvel-comics-fantastic-four/", "WRITEUPS: height, strength, look and armor, force field, technology and his dependence on the Rod."),
      b2: S("https://comicvine.gamespot.com/annihilus/29-10964/", "Comic Vine: beams and force fields, teleporting with the Rod, hive-minded army, rebirth, Quasar and Nova."),
      b3: S("https://screenrant.com/annihilus-things-to-know/", "Screen Rant: the Annihilation Wave, the death of Quasar, the Quantum Bands and his rebirth."),
      b4: S("https://www.cbr.com/thanos-vs-annihilus-who-wins/", "CBR: Galactus and his heralds taken down, the strength stolen from the Hulk, and the mental and physical fight with Thanos."),
      b5: S("https://marveldirectory.com/individuals/a/annihilus.htm", "Marvel Directory: height, weight, 50-ton strength, flight speed, origin on Arthros."),
    },
    tags: {
      "flight": d("yes", "Flies under his own power on insect wings, at about 150 mph in air and also through space.", ["b0", "b5"]),
      "magic": d("no", "The Cosmic Control Rod is a device built on Tyannan science, and he is a conqueror and technologist who casts no spells.", ["b1"]),
      "psychic": d("yes", "Struck at Thanos with a mental attack before they came to blows, and commands his soldiers through a hive mind.", ["b4", "b2"]),
      "aquatic": d("no", "His wars are fought in space, in the air and on planets; he lives on volcanic Arthros, far from any sea.", ["b5"]),
      "fire": d("no", "The Rod throws cosmic energy that breaks matter apart; flame is only something his shell withstands.", ["b1"]),
      "ice": d("no", "Cold is a thing his armored shell survives in open space, never a weapon that he turns on others.", ["b0"]),
      "electric": d("no", "His beams are cosmic energy from the Control Rod, described as concussive or disintegrating and never as lightning.", ["b1"]),
      "tech": d("yes", "Masters Tyannan technology, fights with the Cosmic Control Rod and armor, and builds warships and doomsday weapons.", ["b1", "b0"]),
      "stealth": d("no", "He arrives at the head of a fleet that blots out the stars and boasts of what he will do next.", ["b3"]),
      "teleport": d("yes", "Has used the Cosmic Control Rod to teleport himself, and opened wormholes while he held the Quantum Bands.", ["b2", "b3"]),
      "healing": d("yes", "Reborn whenever he is killed: his body releases a new self that keeps all his memories.", ["b0", "b2"]),
      "giants": d("no", "Stands 5 ft 11 in by the published figures; the gigantic body of Infinity Relativity was a brief mutation.", ["b5", "b0"]),
      "women": d("no", "Annihilus is referred to as he throughout his comics history and in every animated series.", ["b0"]),
      "red": d("no", "Green skin and wings under purple armor are his colors, and red appears at most in his eyes.", ["b1"]),
      "kids": d("no", "An old tyrant who has prolonged his life with the Rod; his rebirth as an infant was short and his mind stayed old.", ["b0"]),
      "mortal": d("no", "An alien insect with a 50-ton lift and a cosmic weapon at his throat is far from an ordinary person.", ["b5"]),
    }
  },
} };
