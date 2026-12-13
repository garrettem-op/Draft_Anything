'use strict';
/* Campaign tag dispositions: Ghost Rider forms of existing characters (added 2026-12-12).
   Picked by the owner from the Marvel Wiki Ghost Rider page: Cosmic Ghost Rider (The Punisher),
   Coulson's Ghost Rider, the five Avengers Mephisto turned into Ghost Riders in Damnation (2018),
   and the Marvel Zombies Johnny Blaze. Facts come from
   research/option-c/batches/claude-mcu-20261212-ghost-rider-forms.json.
   Red is yes for every form by extension of the owner ruling on Johnny Blaze (2026-12-12): the
   hellfire skull is the design the ruling counted as red. That extension is flagged in the PR. */
const { d, S } = require('./_helpers.cjs');

const FC = 'https://marvel.fandom.com/wiki/Francis_Castle_(Earth-TRN666)';
const WC = 'https://en.wikipedia.org/wiki/Cosmic_Ghost_Rider';
const SVM = 'https://marvelcinematicuniverse.fandom.com/wiki/Spirit_of_Vengeance';
const DG = 'https://www.denofgeek.com/tv/agents-of-shield-season-4-episode-22-review-worlds-end/';
const PH = 'https://marvelcinematicuniverse.fandom.com/wiki/Phil_Coulson%27s_Prosthetic_Hand';
const DE = 'https://marvel.fandom.com/wiki/Damnation';
const SV = 'https://marvel.fandom.com/wiki/Spirits_of_Vengeance';
const D2 = 'https://marvel.fandom.com/wiki/Doctor_Strange:_Damnation_Vol_1_2';
const Z = 'https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-2149)';

const damnationSources = {
  de: S(DE, 'Event synopsis: Hotel Inferno engulfs Falcon, Captain Marvel, Thor (Jane Foster), Hawkeye and Black Panther, who are turned into Ghost Riders; Strange is tortured and turned into one; the damned Avengers fight the Midnight Sons for hours, knock Mephisto down, and are freed when Johnny Blaze becomes King of Hell; Blaze grants Strange the powers of all the damned Avengers'),
  sv: S(SV, 'War of Damnation section (Mephisto bonds Strange, Falcon, Captain Marvel, Thor, Hawkeye, Black Panther and Kaine to Spirits of Vengeance); race powers: hellfire projection, regenerative healing factor, superhuman strength and durability, dimensional travel, Penance'),
  d2: S(D2, 'Appearances list: the Avengers possessed by Spirits of Vengeance as antagonists; items in use include Captain Marvel\'s suit, Falcon\'s wings, the Panther Habit, Hawkeye\'s bow and trick arrows, the Cloak of Levitation and Eye of Agamotto')
};

/* Shared reasoning for the five Damnation forms. Each hero passes the tags their own kit decides. */
function damnation(id, who, pronoun, kit) {
  const P = pronoun === 'she' ? { s: 'she', o: 'her', p: 'her' } : { s: 'he', o: 'him', p: 'his' };
  const tags = {
    fire: d('yes', `Mephisto bonded ${who} to a Spirit of Vengeance and made ${P.o} a Ghost Rider (Damnation, 2018); hellfire projection is the defining power of a Rider.`, ['de', 'sv']),
    healing: d('yes', `As a Spirit of Vengeance host ${who} gains the Riders' regenerative healing factor, the race power that regrows damaged or lost limbs with mystic energy.`, ['sv', 'de']),
    aquatic: d('no', `The War of Damnation is fought on the Las Vegas strip and in Hotel Inferno; the Spirit adds hellfire and a burning skull to ${who}, with no swimming or underwater power.`, ['de', 'sv']),
    ice: d('no', `The Spirit's power is hellfire, the opposite of cold; nothing in the Damnation fight gives ${who} a freezing or chilling attack.`, ['sv', 'de']),
    electric: d('no', `Hellfire, strength and the Penance are what the Spirit adds; the lightning-calling Rider is Alejandra Jones, so it is not credited to ${who}.`, ['sv', 'de']),
    stealth: d('no', `As a Ghost Rider ${who} is a blazing skull leading Mephisto's open assault on the Midnight Sons in the streets of Las Vegas, the opposite of a covert operative.`, ['de', 'd2']),
    giants: d('no', `The Damnation Riders fight at human scale against the Midnight Sons and Mephisto; ${who} never grows, and the possession lasts a single event.`, ['de', 'd2']),
    kids: d('no', `${who} is an adult Avenger when Mephisto's hotel engulfs the heroes in Las Vegas, and stays an adult through the possession.`, ['de']),
    mortal: d('no', `Bonded to a Spirit of Vengeance ${who} has the Rider's superhuman strength, durability and hellfire, so the form is not an ordinary human.`, ['sv', 'de']),
    red: d('yes', `Owner ruling on Johnny Blaze (GMAN, 2026-12-12), extended to every Ghost Rider form: ${who} wears the same blazing hellfire skull the ruling counted as red.`, ['de', 'sv']),
    ...kit
  };
  return {
    identity: id,
    continuity: 'Marvel Comics Earth-616: Doctor Strange: Damnation #1-4 (2018) and its tie-ins, when Mephisto\'s Hotel Inferno turned Avengers into Ghost Riders in Las Vegas',
    formDelta: {
      changes: `Mephisto bonds ${who} to a Spirit of Vengeance: a flaming skull, hellfire, the Rider's strength, durability and healing, under Mephisto's control until Johnny Blaze, as King of Hell, recalls the Spirits.`,
      carriesOver: `${who} keeps ${P.p} own costume and gear in the fight (listed among the items in use in Doctor Strange: Damnation #2), and ${P.p} own body and identity.`
    },
    sources: damnationSources,
    tags
  };
}

module.exports = { records: {
  'mcu:The Punisher|Cosmic Ghost Rider': {
    identity: 'mcu:The Punisher|Cosmic Ghost Rider',
    continuity: 'Marvel Comics Earth-TRN666 Frank Castle, displaced to Earth-616: Thanos (vol. 2) #13-18 (2018), Cosmic Ghost Rider (2018), Guardians of the Galaxy (vol. 6, 2019), Avengers (vol. 8) #23-24, Revenge of the Cosmic Ghost Rider (2020), Cosmic Ghost Rider (vol. 2, 2023) and Imperial Guardians (2024)',
    formDelta: {
      changes: 'Frank Castle of a dead future, a Ghost Rider given the Power Cosmic as Galactus\'s herald: hellfire, Cyttorak-bone chains, cosmic blasts, telekinesis, an incinerating Penance and interstellar travel on a Hell Cycle, with an undying body.',
      carriesOver: 'Frank Castle\'s marksmanship, firearms, combat training and will to punish, and his male adult identity.'
    },
    sources: {
      fc: S(FC, 'Origin (Thanos vol. 2 #16); Powers: hellfire, strength, durability, Penance, immortality and rebuilding from his skull (Revenge of the Cosmic Ghost Rider #1), resurrection (Imperial Guardians #1), meta possession of Avengers Mountain (Avengers vol. 8 #23), Cyttorak-bone chains, Power Cosmic (interstellar travel, energy blasts, telekinesis), weapon fabrication from Iron Man armor (Avengers vol. 8 #24); weaknesses'),
      wc: S(WC, 'Creators, first appearance in Thanos vol. 2 #13, origin, series list and fights with the Fallen One, Hela, the Shi\'ar and the Cosmic King')
    },
    tags: {
      flight: d('yes', 'As Galactus\'s herald he crossed the cosmos for ages on his Hell Cycle, and he rides it between worlds in Thanos vol. 2 #13 and #16: interstellar piloting of a mount.', ['fc', 'wc']),
      magic: d('yes', 'He fights with chains forged from the bones of Cyttorak, the Penance and hellfire of a Spirit of Vengeance, and was brought back from death in Imperial Guardians #1.', ['fc']),
      psychic: d('yes', 'The Power Cosmic gives him telekinesis strong enough to dismantle an entire spaceship (Revenge of the Cosmic Ghost Rider #1), and his Penance reaches into a sinner\'s soul.', ['fc']),
      aquatic: d('no', 'His fights are in space, on dead worlds and against the Shi\'ar, Hela and the Fallen One; his powers are hellfire, the Power Cosmic and chains, with no water or underwater power.', ['fc', 'wc']),
      fire: d('yes', 'Hellfire is his main weapon: omnidirectional hellfire blasts, a burning Hell Cycle and a Penance that incinerates sinners whether or not they feel remorse (Thanos vol. 2 #16).', ['fc', 'wc']),
      ice: d('no', 'His attacks are hellfire, cosmic energy, the Cyttorak chains and guns; none freezes or chills, and hellfire is the opposite of a cold power.', ['fc']),
      electric: d('no', 'The Power Cosmic gives him energy blasts, telekinesis and space travel, and his Rider powers are hellfire; no lightning or electrical attack is credited to him.', ['fc']),
      tech: d('yes', 'He took control of Avengers Mountain and its Iron Man armors (Avengers vol. 8 #23) and built a working gun from pieces of Tony Stark\'s armor (Avengers vol. 8 #24).', ['fc']),
      stealth: d('no', 'He announces himself everywhere with a burning skull and a roaring Hell Cycle and fights head-on, from Thanos\'s court to the Shi\'ar prison break; no covert feat is recorded.', ['fc', 'wc']),
      teleport: d('no', 'He travels by Hell Cycle; his trip to the past came from Odin\'s variant and a Time Stone shard he no longer holds, so he has no teleport of his own.', ['fc', 'wc']),
      healing: d('yes', 'He rebuilt his whole body from his skull in Revenge of the Cosmic Ghost Rider #1 and returned from death in Imperial Guardians #1.', ['fc']),
      giants: d('no', 'He fights at human scale on his Hell Cycle; his cosmic battles with the Fallen One and the Cosmic King are won or lost with hellfire and Power Cosmic, not by growing.', ['fc', 'wc']),
      women: d('no', 'Cosmic Ghost Rider is Frank Castle, a man, referred to as he in every story since Thanos vol. 2 #13.', ['wc', 'fc']),
      red: d('yes', 'Owner ruling on Johnny Blaze (GMAN, 2026-12-12), extended to every Ghost Rider form: Cosmic Ghost Rider keeps the blazing hellfire skull the ruling counted as red.', ['wc', 'fc']),
      kids: d('no', 'He is the adult Frank Castle, a Marine veteran who died fighting Thanos\'s forces before his deal with Mephisto.', ['fc', 'wc']),
      mortal: d('no', 'A Spirit of Vengeance host with the Power Cosmic who has rebuilt himself from his skull and returned from death is the opposite of an ordinary human.', ['fc'])
    }
  },

  'mcu:Phil Coulson|Ghost Rider (Phil Coulson)': {
    identity: 'mcu:Phil Coulson|Ghost Rider (Phil Coulson)',
    continuity: 'Marvel Cinematic Universe: Agents of S.H.I.E.L.D. season 4, episode 22 "World\'s End" (2017), with the cost shown in season 5, episode 12',
    formDelta: {
      changes: 'For one fight Coulson hosts Robbie Reyes\'s Spirit of Vengeance: a flaming skull, an invulnerable body, superhuman strength and hellfire that burned Aida to ashes. The possession cancels the GH.325 keeping him alive.',
      carriesOver: 'Phil Coulson\'s S.H.I.E.L.D. training, leadership and male adult identity; the Spirit returns to Reyes after the fight.'
    },
    sources: {
      svm: S(SVM, 'Hosts include Phil Coulson; Stopping Aida (deal, incineration, cost to the GH.325 in 4x22 and 5x12); Spirit powers: invulnerability, hellfire, dimensional travel'),
      dg: S(DG, 'World\'s End review: Reyes moves the Rider into Coulson, who transforms, teleports and burns Aida in about six seconds'),
      ph: S(PH, 'Coulson\'s prosthetic hand from season 3, with the energy shield added in season 4')
    },
    tags: {
      flight: d('no', 'His one fight as the Rider is a ground-level attack on Aida that lasts seconds; he never flies, and the episode gives him no vehicle.', ['dg', 'svm']),
      magic: d('no', 'He casts no spell and wields no magic item: he is a borrowed host for one fight, and the hellfire is counted under fire.', ['svm', 'dg']),
      psychic: d('no', 'The single fight is an incineration; no Penance Stare, mind reading or telekinesis is shown while Coulson holds the Spirit.', ['dg', 'svm']),
      aquatic: d('no', 'The form exists for one fight against Aida on land; the Spirit gives hellfire and invulnerability, with no swimming or underwater power.', ['svm', 'dg']),
      fire: d('yes', 'With the Spirit of Vengeance inside him he becomes a flaming-skulled Rider and burns Aida to ashes with hellfire (Agents of S.H.I.E.L.D. 4x22).', ['svm', 'dg']),
      ice: d('no', 'His only attack in the form is hellfire, the opposite of cold; nothing in the episode freezes or chills.', ['svm', 'dg']),
      electric: d('no', 'He burns Aida with hellfire; no lightning or electrical attack is part of the Spirit\'s power in the episode.', ['svm', 'dg']),
      tech: d('no', 'The form adds a supernatural Spirit, not machinery; his prosthetic hand and its shield are base Coulson equipment judged on the base record, not something the Rider adds.', ['ph', 'svm']),
      stealth: d('no', 'He transforms in front of Aida and destroys her in seconds in a head-on attack, with no infiltration or concealment.', ['dg', 'svm']),
      teleport: d('yes', 'In World\'s End he transforms, teleports to Aida and burns her; the MCU Wiki also lists dimensional travel among the Spirit\'s powers.', ['dg', 'svm']),
      healing: d('no', 'Hosting the Spirit burned out the GH.325 that had kept him alive since his resurrection, leaving him dying (season 5, episode 12): the possession costs him his healing.', ['svm']),
      giants: d('no', 'He stays human-sized throughout the fight; the Spirit adds hellfire and invulnerability, not growth.', ['dg', 'svm']),
      women: d('no', 'Phil Coulson is a man, referred to as he throughout Agents of S.H.I.E.L.D.', ['svm', 'dg']),
      red: d('yes', 'Owner ruling on Johnny Blaze (GMAN, 2026-12-12), extended to every Ghost Rider form: as the Rider Coulson has the same blazing hellfire skull the ruling counted as red.', ['svm', 'dg']),
      kids: d('no', 'Coulson is a veteran adult S.H.I.E.L.D. director when he makes the deal with the Spirit in season 4.', ['svm']),
      mortal: d('no', 'While the Spirit holds him he has its invulnerable body and hellfire, so the form is not an ordinary human even though base Coulson is.', ['svm', 'dg'])
    }
  },

  'mcu:Doctor Strange|Damnation Ghost Rider': damnation('mcu:Doctor Strange|Damnation Ghost Rider', 'Doctor Strange', 'he', {
    flight: d('yes', 'He keeps the Cloak of Levitation through the Damnation fight (Doctor Strange: Damnation #2 items), so his levitation carries into the form.', ['d2', 'de']),
    magic: d('yes', 'He stays the Sorcerer Supreme with the Eye of Agamotto, and in Damnation #4 Blaze grants him the powers of all the damned Avengers to defeat Mephisto one-on-one.', ['de', 'd2']),
    psychic: d('yes', 'His base mental magic stays with him, and a Spirit of Vengeance host also reads souls for guilt and strikes with the Penance.', ['sv', 'de']),
    tech: d('no', 'His tools are the Cloak, the Eye and spells; the Spirit adds hellfire, and nothing in Damnation is a machine or gadget.', ['d2', 'sv']),
    teleport: d('yes', 'His base portal magic stays with him, and Spirits of Vengeance can travel between dimensions (Spirits of Vengeance race powers).', ['sv', 'de']),
    women: d('no', 'Stephen Strange is a man, referred to as he throughout Damnation.', ['de'])
  }),

  'mcu:Captain Marvel|Damnation Ghost Rider': damnation('mcu:Captain Marvel|Damnation Ghost Rider', 'Captain Marvel', 'she', {
    flight: d('yes', 'She keeps her Kree-hybrid powers and suit under the Spirit (Doctor Strange: Damnation #2 items), so her flight carries into the form.', ['d2', 'de']),
    magic: d('no', 'Her power is Kree-hybrid energy; the Spirit is a possession by Mephisto, not a spell she casts, and its hellfire is counted under fire.', ['de', 'sv']),
    psychic: d('no', 'Her powers are energy absorption, blasts and flight; the Damnation fight gives her no telepathy or telekinesis.', ['de', 'd2']),
    tech: d('no', 'Her powers are her own Kree-hybrid physiology; the Spirit adds hellfire, and she uses no gadget or armor in Damnation.', ['d2', 'sv']),
    teleport: d('yes', 'Her base teleport carries over, and Spirits of Vengeance can also travel between dimensions.', ['sv', 'de']),
    women: d('yes', 'Carol Danvers is a woman, named Captain Marvel among the Avengers Mephisto turned into Ghost Riders.', ['de', 'sv'])
  }),

  'mcu:Black Panther|Damnation Ghost Rider': damnation('mcu:Black Panther|Damnation Ghost Rider', 'Black Panther', 'he', {
    flight: d('no', 'He fights on foot in the Panther Habit; neither his Wakandan kit nor the Spirit gives him flight in Damnation.', ['d2', 'de']),
    magic: d('no', 'He casts no spells; the Spirit is a possession by Mephisto, and its hellfire is counted under fire.', ['de', 'sv']),
    psychic: d('no', 'The Damnation fight is a physical brawl with the Midnight Sons; no telepathy or telekinesis is shown from him.', ['de', 'd2']),
    tech: d('yes', 'He fights in the vibranium Panther Habit, listed among the items in use in Doctor Strange: Damnation #2, so his Wakandan tech carries into the form.', ['d2']),
    teleport: d('no', 'He moves on foot; the only travel in the event is Mephisto\'s hotel and Strange\'s doorway, neither his.', ['de', 'd2']),
    women: d('no', 'T\'Challa is a man, the King of Wakanda, named among the Avengers Mephisto turned into Ghost Riders.', ['de'])
  }),

  'mcu:Hawkeye|Damnation Ghost Rider': damnation('mcu:Hawkeye|Damnation Ghost Rider', 'Hawkeye', 'he', {
    flight: d('no', 'Clint Barton fights on foot with a bow; neither his kit nor the Spirit gives him flight in Damnation.', ['d2', 'de']),
    magic: d('no', 'He casts no spells; the Spirit is a possession by Mephisto, and its hellfire is counted under fire.', ['de', 'sv']),
    psychic: d('no', 'He fights with his bow and fists in the brawl with the Midnight Sons; no telepathy or telekinesis is shown from him.', ['de', 'd2']),
    tech: d('yes', 'His bow and trick arrows are listed among the items in use in Doctor Strange: Damnation #2, so his gadget arrows carry into the form.', ['d2']),
    teleport: d('no', 'He moves on foot; the only travel in the event is Mephisto\'s hotel and Strange\'s doorway, neither his.', ['de', 'd2']),
    women: d('no', 'Clint Barton is a man, named as Hawkeye among the Avengers Mephisto turned into Ghost Riders.', ['de'])
  }),

  'mcu:Falcon|Damnation Ghost Rider': damnation('mcu:Falcon|Damnation Ghost Rider', 'Falcon', 'he', {
    flight: d('yes', 'Sam Wilson keeps Falcon\'s wings in the fight (Doctor Strange: Damnation #2 items), so his winged flight carries into the form.', ['d2', 'de']),
    magic: d('no', 'He casts no spells; the Spirit is a possession by Mephisto, and its hellfire is counted under fire.', ['de', 'sv']),
    psychic: d('no', 'His bond with Redwing is his base link to birds; the Damnation fight shows no telepathy or telekinesis from him.', ['de', 'd2']),
    tech: d('yes', 'Falcon\'s wings, a mechanical flight rig, are listed among the items in use in Doctor Strange: Damnation #2, so his tech carries into the form.', ['d2']),
    teleport: d('no', 'He flies on mechanical wings; the only travel in the event is Mephisto\'s hotel and Strange\'s doorway, neither his.', ['de', 'd2']),
    women: d('no', 'Sam Wilson is a man, named as Falcon among the Avengers Mephisto turned into Ghost Riders.', ['de'])
  }),

  'mcu:Ghost Rider (Johnny Blaze)|Zombie Ghost Rider': {
    identity: 'mcu:Ghost Rider (Johnny Blaze)|Zombie Ghost Rider',
    continuity: 'Marvel Comics Earth-2149: Marvel Zombies: Dead Days (2007), Ultimate Fantastic Four #23 (2005), Marvel Zombies (2005-2006), Marvel Zombies vs. Army of Darkness (2007) and Marvel Zombies 3 #3 (2009)',
    formDelta: {
      changes: 'The Johnny Blaze of Earth-2149, infected by the zombie plague: rotting flesh under a flaming skeleton, driven by hunger, part of the zombie hordes that besiege Doom\'s castle and the Silver Surfer.',
      carriesOver: 'The same male Johnny Blaze bonded to a Spirit of Vengeance: hellfire, a flaming body and the Hell Cycle.'
    },
    sources: {
      z: S(Z, 'History (S.H.I.E.L.D. Resistance in Dead Days #1, zombified, siege of Doomstadt, horde in Ultimate Fantastic Four #23, assault on the Silver Surfer in Marvel Zombies #3, decapitated by Machine Man and survives in Marvel Zombies 3 #3); Powers: Ghost Rider transformation, hellfire generation, flaming body; Transportation: Hell Cycle; Unusual features: putrefied flesh')
    },
    tags: {
      flight: d('no', 'He rides the Hell Cycle with the ground-bound zombie hordes, from Doomstadt to New York; the record gives him no flight.', ['z']),
      magic: d('no', 'He is a hunger-driven zombie whose listed powers are hellfire and a flaming body; he casts nothing, and he cannot break Castle Doom\'s magical defenses.', ['z']),
      psychic: d('no', 'His listed powers are the transformation, hellfire and a flaming body; as a zombie he attacks in hordes and shows no Penance Stare or mental power.', ['z']),
      aquatic: d('no', 'He fights on land in Latveria and New York; hellfire and a flaming body give him no swimming or underwater power.', ['z']),
      fire: d('yes', 'Hellfire generation and a flaming body are his listed powers, and he rides a burning Hell Cycle with the zombie hordes.', ['z']),
      ice: d('no', 'His only listed powers are hellfire and a flaming body, the opposite of cold.', ['z']),
      electric: d('no', 'His listed powers are hellfire and a flaming body; no lightning or electrical attack is part of his record.', ['z']),
      tech: d('no', 'His Hell Cycle runs on hellfire and he fights with hunger and fire; he builds and uses no machines as a zombie.', ['z']),
      stealth: d('no', 'He attacks as part of open zombie hordes, against Magneto\'s survivors and the Silver Surfer, and charges straight at Machine Man.', ['z']),
      teleport: d('no', 'He travels on the Hell Cycle with the horde, from Latveria back to New York; he never teleports.', ['z']),
      healing: d('yes', 'Machine Man decapitates him in Marvel Zombies 3 #3 and it does not kill him; he also shrugs off the Deadite Legion at Doomstadt.', ['z']),
      giants: d('no', 'He stays human-sized throughout his appearances; the zombie plague adds hunger and decay, not growth.', ['z']),
      women: d('no', 'This Johnny Blaze is a man, listed as male and referred to as he throughout.', ['z']),
      red: d('yes', 'Owner ruling on Johnny Blaze (GMAN, 2026-12-12) carries over: the zombie keeps the flaming skeleton and hellfire skull the ruling counted as red.', ['z']),
      kids: d('no', 'He is the adult Johnny Blaze, a former stunt rider and S.H.I.E.L.D. Resistance member before the plague took him.', ['z']),
      mortal: d('no', 'A zombie bonded to a Spirit of Vengeance who survives decapitation is the opposite of an ordinary human.', ['z'])
    }
  }
} };
