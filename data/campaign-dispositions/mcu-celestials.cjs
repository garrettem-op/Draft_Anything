'use strict';
/* Campaign tag dispositions: Marvel Celestials batch (PR #751). Species-level facts come from the Marvel Wiki
   Celestials page; character-specific feats come from the research batch sources. */
const { d, open, S } = require('./_helpers.cjs');
const MW = 'https://marvel.fandom.com/wiki/Celestials';
const CMF = 'https://classicmarvelforever.com/cms/celestials.html';
const common = {
  m: S(MW, 'Nigh Omnipotence; Celestial Pathology (quantum telepathy); Nigh-Absolute Immortality (instant limb regeneration, revival by brethren); size 2,000 ft; Armor'),
  c: S(CMF, 'Celestials roster: roles of the Fourth Host and Class ratings')
};
const CONT = (extra) => 'Marvel Comics (Eternals 1976 series, Fourth Host) and ' + extra;

/* Each entry: [key, name, continuity extra, specific tag overrides and sources] */
function build(name, id, cont, srcExtra, who, spec) {
  const T = (o) => Object.assign({}, o);
  const tags = {
    flight: open('The Celestials page lists no flight power for ' + name + ', but they travel between worlds as Hosts, so it is unclear whether that travel is flight.',
      'Whether interstellar travel or walking worlds counts as flight for ' + name + '.', 'A depiction of ' + name + ' flying or gliding, or an owner ruling on Celestial travel.', ['m']),
    magic: d('no', 'The Celestials page says they are cosmic beings of nigh omnipotence and not magic users, so ' + name + ' has no sorcery.', ['m']),
    psychic: d('yes', 'All Celestials are linked by quantum telepathy in the Celestial Pathology section, which gives ' + name + ' a documented mental link.', ['m']),
    aquatic: d('no', 'Nothing on the Celestials page or ' + name + '\'s role gives water control or underwater life; they act on whole worlds.', ['m']),
    fire: d('no', 'The Celestials fire energy blasts from a single eye, and the page names no element, so ' + name + ' has no fire attack on record.', ['m']),
    ice: d('no', 'The page records unelemental cosmic energy blasts and no cold or freezing power for ' + name + '.', ['m']),
    electric: d('no', 'The cosmic energy blasts in the Nigh Omnipotence section are not described as electricity for ' + name + '.', ['m']),
    tech: open('The Celestials page describes armored, modular bodies, often Vibranium, and ' + name + ' wears that armor, but it is unclear whether a body that is also armor counts as technology.',
      'Whether Celestial armor, which is also the body, counts as worn technology.', 'An owner ruling on armor that is part of the body for Tech Support.', ['m']),
    stealth: d('no', 'The page calls their armor all-concealing, which is an appearance and not a stealth feat, and ' + name + ' has no infiltration scene.', ['m']),
    teleport: open('The Celestials page says they transcend space-time and exist in multiple places at once, but it does not describe ' + name + ' blinking between places.',
      'Whether existing in multiple locations at once counts as teleportation for ' + name + '.', 'A depiction of ' + name + ' relocating instantly, or an owner ruling.', ['m']),
    healing: d('yes', 'Celestials can instantly regenerate lost limbs and be revived by their brethren per the Nigh-Absolute Immortality section, so ' + name + ' is a healer of self.', ['m']),
    giants: d('yes', 'Celestials stand about 2,000 feet tall per the Celestials page and ' + name + ' is one, far above the roughly eight foot giants line.', ['m']),
    women: d('no', 'The sources refer to ' + name + ' as he or it, and the page names only the Celestial Madonna as an apparent female.', ['m']),
    red: open('Celestial armor colors vary by individual on the Celestials page, and the sources read do not give ' + name + '\'s armor color.',
      'The armor color of ' + name + ' in the comics or Eternals.', 'Comic panels or the Eternals frame showing ' + name + '\'s armor.', ['m']),
    kids: d('no', 'Celestials gestate for millions of years and the page gives the Hosts no ages, so ' + name + ' is an ancient being and not a child.', ['m']),
    mortal: d('no', 'Celestials have nigh-absolute immortality and instant regeneration, so ' + name + ' is not an ordinary mortal.', ['m'])
  };
  Object.assign(tags, spec.tags || {});
  return { identity: id, continuity: cont, sources: Object.assign({}, common, spec.sources || {}), tags };
}

const R = {};
const add = (id, name, who, cont, spec) => { R[id] = build(name, id, cont, null, who, spec || {}); };

add('mcu:Arishem the Judge', 'Arishem', 'he',
  'Marvel Cinematic Universe (Eternals 2021) and Marvel Comics (Eternals 1976 series, Fourth Host)',
  { sources: {
      a: S('https://marvel.fandom.com/wiki/Arishem_(Earth-616)', 'Powers: cosmic energy control; feats: melted the Odinsword; resurrection after the Beyonders\' attack'),
      l: S('https://brickset.com/article/63376/review-76155-in-arishem-s-shadow', 'Review of LEGO set 76155 In Arishem\'s Shadow: the Arishem model portrays the Eternals film Celestial'),
      b: S('https://www.brickfanatics.com/lego-marvel-76155-in-arishems-shadow-review', 'Review text: dark red, dark pink and transparent pink colour scheme over a black frame'),
      f: S('https://slashfilm.com/eternals-concept-art', 'Concept art article: head design and red color identify the front Celestial as Arishem the Judge')
    },
    tags: {
      red: d('yes', 'Arishem\'s Eternals design is red: the LEGO model of the film Celestial is dark red and pink over a black frame, and the concept art article identifies him by his head and red color.', ['b', 'f']),
      fire: d('no', 'Arishem melted the Odinsword with cosmic energy, which the page presents as unelemental cosmic power and not flame.', ['a']),
      healing: d('yes', 'Arishem was revived after the Beyonders\' attack and again after the Horde, in addition to the species\' instant limb regeneration.', ['a', 'm']),
      tech: open('Arishem wears the armored Celestial body, and the Arishem page has an empty Celestial starships heading, so it is unclear whether his armor counts as technology.',
        'Whether Arishem\'s armor, which is also his body, counts as worn technology.', 'An owner ruling on armor that is part of the body for Tech Support.', ['m', 'a'])
    } });
add('mcu:Tiamut the Dreaming Celestial', 'Tiamut', 'he',
  'Marvel Cinematic Universe (Eternals 2021) and Marvel Comics (the Dreaming Celestial storyline)',
  { tags: {
      red: d('no', 'The comics call the Dreaming Celestial the Golden Celestial, and in Eternals Tiamut is turned to stone, so red is not his design color.', ['m']),
      healing: d('yes', 'Celestials regenerate lost limbs and are revived by brethren per the Celestials page, and Tiamut is a Celestial who was buried and later rejoined the Uni-Mind.', ['m']),
      women: d('no', 'The Celestials page notes the Dreaming Celestial is referred to as both it and him, with no female reference.', ['m'])
    } });
add('mcu:Eson the Searcher', 'Eson', 'he',
  'Marvel Comics (Fourth Host) and the Marvel Cinematic Universe (Guardians of the Galaxy 2014 recording)',
  { tags: {
      fire: d('no', 'Eson used an Infinity Stone to wipe out a race in the Collector\'s recording, an act of stone power and not a flame attack.', ['m'])
    } });
add('mcu:Exitar the Exterminator', 'Exitar', 'he',
  'Marvel Comics (Thor, Fourth Host); no Marvel Cinematic Universe depiction',
  { sources: { e: S('https://marvel.fandom.com/wiki/Exitar_(Earth-616)', 'Exitar page: 20,000-foot size, Class 5000 extermination, Thor hammer blow') },
    tags: {
      giants: d('yes', 'Exitar is over 20,000 feet tall per the Celestials page, ten times a normal Celestial and far above the roughly eight foot giants line.', ['m', 'e']),
      fire: d('no', 'Exitar exterminates worlds by wrapping them in a force field and disintegrating the races, which the sources describe as disintegration and not fire.', ['c'])
    } });
add('mcu:Nezarr the Calculator', 'Nezarr', 'he',
  'Marvel Comics (Fourth Host, Thor #300); the Celestial in Eternals is not identified as him',
  { tags: {
      healing: d('yes', 'In Thor #300 Nezarr lost an arm fighting Odin in Destroyer armor and regenerated it instantly, a specific feat on top of the species\' regeneration.', ['m', 'c'])
    } });
add('mcu:Ziran the Tester', 'Ziran', 'he',
  'Marvel Comics (Fourth Host); no Marvel Cinematic Universe depiction', {});
add('mcu:Jemiah the Analyzer', 'Jemiah', 'he',
  'Marvel Comics (Fourth Host); a Celestial resembling him is shown creating stars in Eternals but is not named on screen', {});
add('mcu:Gammenon the Gatherer', 'Gammenon', 'he',
  'Marvel Comics (Fourth Host); not named in the Marvel Cinematic Universe',
  { tags: {
      magic: d('no', 'Gammenon\'s staff turns targets into life-seed capsules, which the sources present as Celestial technology and cosmic power, not sorcery.', ['m', 'c'])
    } });
add('mcu:Hargen the Measurer', 'Hargen', 'he',
  'Marvel Comics (Fourth Host); not named in the Marvel Cinematic Universe', {});
add('mcu:Oneg the Prober', 'Oneg', 'he',
  'Marvel Comics (Fourth Host); not named in the Marvel Cinematic Universe', {});
add('mcu:Tefral the Surveyor', 'Tefral', 'he',
  'Marvel Comics (Fourth Host); not named in the Marvel Cinematic Universe', {});

module.exports = { records: R };
