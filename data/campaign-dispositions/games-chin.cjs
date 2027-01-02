'use strict';
/* Campaign tag dispositions: Ice Climbers, Roy, Slippy Toad, Peppy Hare (2027-01-02, GMAN's request).
   Facts come from research/option-c/batches/claude-games-20270102-chin.json. */
const { d, S } = require('./_helpers.cjs');

module.exports = { records: {
  "games:Ice Climbers": {
    identity: "games:Ice Climbers",
    continuity: "Popo and Nana of Ice Climber (1985), including their fighting form in the Super Smash Bros. games; both climbers are one roster character, as in Smash",
    sources: {
      b0: S("https://en.wikipedia.org/wiki/Ice_Climber", "Wikipedia, Ice Climber: Popo and Nana, parkas, mallets, thirty-two mountains, vegetables, condor and Topi."),
      b1: S("https://www.ssbwiki.com/Ice_Climbers", "SmashWiki, Ice Climbers: how the two fight as one, their ice moves, their weakness apart, their place in the tier lists."),
      b2: S("https://www.serebii.net/smashbrosultimate/characters/iceclimbers.shtml", "Serebii, Ice Climbers in Super Smash Bros. Ultimate: the move list with Ice Shot, Squall Hammer, Belay, Blizzard and Iceberg."),
    },
    tags: {
      "flight": d("no", "They gain height by jumping and by a rope, and come straight back down afterwards.", ["b0"]),
      "magic": d("no", "A mallet, a rope and the cold of the mountain; nobody in either game casts a spell.", ["b0"]),
      "psychic": d("no", "Move as one because they have practised it, and no game says that they hear each other's thoughts.", ["b0"]),
      "aquatic": d("no", "Their water is frozen; they climb on it and do not breathe or swim in it.", ["b0"]),
      "fire": d("no", "The one thing their parkas and their mountains have no place for is a flame.", ["b0"]),
      "ice": d("yes", "Blow a blizzard from their hands, knock blocks of ice along the ground and call up a whole iceberg.", ["b1"]),
      "electric": d("no", "Snow and ice do all the work, and no spark comes out of their gloves.", ["b0"]),
      "tech": d("no", "Wooden mallets and a climbing rope are tools from a time long before gadgets.", ["b0"]),
      "stealth": d("no", "Two bright parkas on a white slope, hammering as they go, are easy to spot.", ["b0"]),
      "teleport": d("no", "Get up a mountain ledge by ledge, which would be a strange choice for someone who could teleport.", ["b0"]),
      "healing": d("no", "Hurt in Smash the way all its fighters are, without a move that heals them.", ["b0"]),
      "giants": d("no", "The condor is big; the climbers come up to the waist of most fighters.", ["b0"]),
      "women": d("no", "A pair of a boy and a girl: Popo in blue is in front, and the identity is the two together.", ["b0"]),
      "red": d("no", "Parkas in blue and pink; the only red on the mountain is what some old box art shows.", ["b0"]),
      "kids": d("yes", "Two little climbers drawn and written as children, out to get their vegetables back.", ["b0"]),
      "mortal": d("no", "Freezing people with bare hands puts both of them outside the ordinary.", ["b0"]),
    }
  },
  "games:Roy": {
    identity: "games:Roy",
    continuity: "Roy of Fire Emblem: The Binding Blade (2002), with his appearances in Super Smash Bros. and Fire Emblem Heroes",
    sources: {
      b0: S("https://fireemblemwiki.org/wiki/Roy", "Fire Emblem Wiki, Roy: age, height, parents, command of the army, the fall of Zephiel, Idunn, later life."),
      b1: S("https://fireemblemwiki.org/wiki/Binding_Blade", "Fire Emblem Wiki, Binding Blade: fire at range, heals its bearer, raises defences, strong against dragons."),
      b2: S("https://www.ssbwiki.com/Roy", "SmashWiki, Roy: Flare Blade, Double-Edge Dance, Blazer, Counter, and how he differs from Marth."),
      b3: S("https://feheroes.fandom.com/wiki/Roy:_Blazing_Lion", "Fire Emblem Heroes Wiki: Roy as the Blazing Lion."),
    },
    tags: {
      "flight": d("no", "Blazer carries him up for the length of one cut, after which he drops like any swordsman.", ["b0"]),
      "magic": d("no", "The fire sits in the sword he inherited from Hartmut's legend; he studies strategy and casts no spells.", ["b0"]),
      "psychic": d("no", "Reads battlefields and people well, by training under Cecilia and not by any power.", ["b0"]),
      "aquatic": d("no", "His war is fought over land and castles, and the sea is something his army crosses in ships.", ["b0"]),
      "fire": d("yes", "The Binding Blade throws fire at range, and his Flare Blade ends in an explosion of flame.", ["b1"]),
      "ice": d("no", "The legendary ice weapons of Elibe are in other hands; his is the one that burns.", ["b0"]),
      "electric": d("no", "Lightning belongs to the mages of his army, and his blade throws only fire.", ["b0"]),
      "tech": d("no", "A forged sword of legend is no gadget, and his world has neither engines nor circuits.", ["b0"]),
      "stealth": d("no", "Leads from the front with a blue cape and a burning sword, where everybody can see him.", ["b0"]),
      "teleport": d("no", "Marches with his army for the whole war, and gets nowhere faster than his feet allow.", ["b0"]),
      "healing": d("yes", "As long as he bears the Binding Blade it restores his wounds, in the middle of a battle if need be.", ["b1"]),
      "giants": d("no", "A boy of about 160 cm who has to look up at most of his own generals.", ["b0"]),
      "women": d("no", "Son of Eliwood, and the husband in any of six possible endings.", ["b0"]),
      "red": d("no", "Red hair over blue clothes, blue armour and a blue cape: what he wears is blue.", ["b0"]),
      "kids": d("no", "Fifteen and a general; he commands armies as a young man and is never treated as a child.", ["b0"]),
      "mortal": d("no", "Fights at the head of armies with a legendary sword that answers to him and burns what it touches.", ["b0"]),
    }
  },
  "games:Slippy Toad": {
    identity: "games:Slippy Toad",
    continuity: "Slippy Toad of Star Fox 64 and the games that continue it; the first Star Fox (1993) tells the same war in an earlier version",
    sources: {
      b0: S("https://www.starfox-online.net/characters/star-fox/slippy.html", "Star Fox Online, Slippy: age 18, 1.67 m, 65.3 kg, role in the team."),
      b1: S("https://en.wikipedia.org/wiki/List_of_Star_Fox_characters", "Wikipedia, list of Star Fox characters: mechanic, inventions, friend of Fox."),
      b2: S("https://hero.fandom.com/wiki/Slippy_Toad_(Star_Fox)", "Hero Wiki, Slippy Toad: builder of the team's vehicles and gear."),
      b3: S("https://www.tvtropes.org/pmwiki/pmwiki.php/Characters/StarFoxTeam", "TV Tropes, Star Fox team: weak pilot, strong inventor, often rescued."),
    },
    tags: {
      "flight": d("yes", "Flies an Arwing with the Star Fox team through the whole Lylat war, if never as its best pilot.", ["b1"]),
      "magic": d("no", "Lylat runs on engines and lasers, and the cleverest engineer in it has no use for spells.", ["b0"]),
      "psychic": d("no", "Scans enemies with instruments and reads their gauges, which is as far into their heads as he gets.", ["b0"]),
      "aquatic": d("no", "Built a submarine for Aquas instead of diving in himself, frog or not.", ["b0"]),
      "fire": d("no", "Engine fires are what he puts out, and he makes none for a weapon.", ["b0"]),
      "ice": d("no", "Coolant is a tool of his trade and not something he throws at people.", ["b0"]),
      "electric": d("no", "Wires up everything from shields to radios, and electricity stays inside the machines.", ["b0"]),
      "tech": d("yes", "Designed the Landmaster, the Blue-Marine and most of the team's gear, and scans each boss for its weak point.", ["b1"]),
      "stealth": d("no", "Announces on an open channel that somebody is on his tail, and asks for help.", ["b0"]),
      "teleport": d("no", "Warp gates are places the whole team flies through; he steps through none by his own power.", ["b0"]),
      "healing": d("no", "Repairs ships quickly and people not at all, himself included.", ["b0"]),
      "giants": d("no", "1.67 m and 65 kg, one of the smaller members of a small team.", ["b0"]),
      "women": d("no", "A male frog, whatever his voice in the English version made players think.", ["b0"]),
      "red": d("no", "White and blue flight suit with a yellow vest; the cap is the one thing on him that is red.", ["b0"]),
      "kids": d("no", "Eighteen and a paid member of a mercenary team, with a wife by the last game.", ["b0"]),
      "mortal": d("yes", "A frog with a toolbox and no power of any kind; all he can do comes out of a workshop.", ["b0"]),
    }
  },
  "games:Peppy Hare": {
    identity: "games:Peppy Hare",
    continuity: "Peppy Hare of Star Fox 64 and the games that continue it; the first Star Fox (1993) tells the same war in an earlier version",
    sources: {
      b0: S("https://www.starfox-online.net/characters/star-fox/peppy.html", "Star Fox Online, Peppy: age 41, 1.70 m, 71 kg, role in the team."),
      b1: S("https://en.wikipedia.org/wiki/List_of_Star_Fox_characters", "Wikipedia, list of Star Fox characters: James's teammate, mentor, General."),
      b2: S("https://hero.fandom.com/wiki/Peppy_Hare_(Star_Fox)", "Hero Wiki, Peppy Hare: escape from Venom, the Great Fox and the Aparoid shield."),
    },
    tags: {
      "flight": d("yes", "Ace pilot of James McCloud's first Star Fox team and then of Fox's, in an Arwing both times.", ["b1"]),
      "magic": d("no", "An old soldier who believes in practice, engines and lasers, with no spell book in the cockpit.", ["b0"]),
      "psychic": d("no", "Guesses right because he has seen it all before; the games put it down to experience.", ["b0"]),
      "aquatic": d("no", "A hare, a pilot and no swimmer: he left the submarine run to others.", ["b0"]),
      "fire": d("no", "Shoots lasers and keeps his own ship from burning, which is all he has to do with fire.", ["b0"]),
      "ice": d("no", "Flew over Fichina's snow with the rest and brought no cold of his own.", ["b0"]),
      "electric": d("no", "His ship has the electrics, and the pilot has none to throw.", ["b0"]),
      "tech": d("yes", "Flies an Arwing and fights with its lasers, shield and the blaster at his belt, as all his team do.", ["b1"]),
      "stealth": d("no", "A lecturer on an open radio channel, heard by friend and enemy alike.", ["b0"]),
      "teleport": d("no", "Flies the whole way there, and complains about the youngsters' flying while he does.", ["b0"]),
      "healing": d("no", "Ages and aches like any veteran; no wound of his closes by itself.", ["b0"]),
      "giants": d("no", "1.70 m from boots to forehead, and even with the ears no giant.", ["b0"]),
      "women": d("no", "Widower of Vivian and father of Lucy, and a hare rather than a doe.", ["b0"]),
      "red": d("yes", "Red flight suit under a white coat, the part of him that players remember after the advice.", ["b0"]),
      "kids": d("no", "Forty-one in Star Fox 64 and the oldest of the team in every game.", ["b0"]),
      "mortal": d("yes", "An ageing pilot without a single power, who gets by on what he has learned.", ["b0"]),
    }
  },
} };
