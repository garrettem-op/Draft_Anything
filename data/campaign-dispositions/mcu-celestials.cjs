'use strict';
/* Campaign tag dispositions: Marvel Celestials batch (PR #751). Species-level facts come from the Marvel Wiki
   Celestials page; character-specific feats come from the research batch sources. */
const { d, open, S } = require('./_helpers.cjs');
const MW = 'https://marvel.fandom.com/wiki/Celestials';
const CMF = 'https://classicmarvelforever.com/cms/celestials.html';
const common = {
  m: S(MW, 'Nigh Omnipotence; Celestial Pathology (quantum telepathy); Nigh-Absolute Immortality (instant limb regeneration, revival by brethren); size 2,000 ft; Armor'),
  c: S(CMF, 'Celestials roster: roles of the Fourth Host and Class ratings'),
  p: S('https://classicmarvelforever.com/cast/celestials.htm', 'Powers: Flight (Shift-Z in atmosphere, Class 5000 in space) and Teleportation of themselves and others (Class 5000, unlimited range)')
};
const CONT = (extra) => 'Marvel Comics (Eternals 1976 series, Fourth Host) and ' + extra;

/* Each entry: [key, name, continuity extra, specific tag overrides and sources] */
function build(name, id, cont, srcExtra, who, spec) {
  const T = (o) => Object.assign({}, o);
  const tags = {
    flight: d('yes', 'Celestials fly under their own power, at Shift-Z speed in an atmosphere and Class 5000 speed in space, and ' + name + ' belongs to that species.', ['p']),
    magic: d('no', 'The Celestials page says they are cosmic beings of nigh omnipotence and not magic users, so ' + name + ' has no sorcery.', ['m']),
    psychic: d('yes', 'All Celestials are linked by quantum telepathy in the Celestial Pathology section, which gives ' + name + ' a documented mental link.', ['m']),
    aquatic: d('no', 'Nothing on the Celestials page or ' + name + '\'s role gives water control or underwater life; they act on whole worlds.', ['m']),
    fire: d('no', 'The Celestials fire energy blasts from a single eye, and the page names no element, so ' + name + ' has no fire attack on record.', ['m']),
    ice: d('no', 'The page records unelemental cosmic energy blasts and no cold or freezing power for ' + name + '.', ['m']),
    electric: d('no', 'The cosmic energy blasts in the Nigh Omnipotence section are not described as electricity for ' + name + '.', ['m']),
    tech: d('yes', 'Celestials wear thought-controlled armored suits, often built of Vibranium, that can be taken off, so the armor ' + name + ' wears is powered armor and not a body.', ['m']),
    stealth: d('no', 'The page calls their armor all-concealing, which is an appearance and not a stealth feat, and ' + name + ' has no infiltration scene.', ['m']),
    teleport: d('yes', 'Celestials can teleport themselves and others with Class 5000 ability and unlimited range, a species power that ' + name + ' shares.', ['p']),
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
      healing: d('yes', 'Arishem was revived after the Beyonders\' attack and again after the Horde, in addition to the species\' instant limb regeneration.', ['a', 'm'])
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
  { sources: {
      k: S('https://screenrant.com/mcu-every-celestial-explained/', 'Entry on Eson: purple armor') },
    tags: {
      red: d('no', 'Eson wears purple armor in his film and comic appearances, so red is not his design color.', ['k']),
      fire: d('no', 'Eson used an Infinity Stone to wipe out a race in the Collector\'s recording, an act of stone power and not a flame attack.', ['m'])
    } });
add('mcu:Exitar the Exterminator', 'Exitar', 'he',
  'Marvel Comics (Thor, Fourth Host); no Marvel Cinematic Universe depiction',
  { sources: { pic: S('https://comicvine.gamespot.com/exitar-the-exterminator/4005-44937/', 'Character picture: black armor with yellow bands; owner ruling 2026-12-24 (Seeing Red picture review)'),
      e: S('https://marvel.fandom.com/wiki/Exitar_(Earth-616)', 'Exitar page: 20,000-foot size, Class 5000 extermination, Thor hammer blow') },
    tags: {
      red: d('no', 'Exitar is shown in black armor with yellow bands. The project owner viewed the picture and ruled him not red.', ['pic']),
      giants: d('yes', 'Exitar is over 20,000 feet tall per the Celestials page, ten times a normal Celestial and far above the roughly eight foot giants line.', ['m', 'e']),
      fire: d('no', 'Exitar exterminates worlds by wrapping them in a force field and disintegrating the races, which the sources describe as disintegration and not fire.', ['c'])
    } });
add('mcu:Nezarr the Calculator', 'Nezarr', 'he',
  'Marvel Comics (Fourth Host, Thor #300); the Celestial in Eternals is not identified as him',
  { sources: {
      k: S('https://screenrant.com/mcu-every-celestial-explained/', 'Entry on Nezarr: signature blue armor') },
    tags: {
      red: d('no', 'Nezarr is recognized by his signature blue armor, so red is not his design color.', ['k']),
      healing: d('yes', 'In Thor #300 Nezarr lost an arm fighting Odin in Destroyer armor and regenerated it instantly, a specific feat on top of the species\' regeneration.', ['m', 'c'])
    } });
add('mcu:Ziran the Tester', 'Ziran', 'he',
  'Marvel Comics (Fourth Host); no Marvel Cinematic Universe depiction',
  { sources: { pic: S('https://comicvine.gamespot.com/ziran-the-tester/4005-33688/', 'Character picture: blue armor with magenta-pink trim; owner ruling 2026-12-24 (Seeing Red picture review)') },
    tags: { red: d('no', 'Ziran is shown in blue armor with magenta-pink trim. The project owner viewed the picture and ruled him not red.', ['pic']) } });
add('mcu:Jemiah the Analyzer', 'Jemiah', 'he',
  'Marvel Comics (Fourth Host); a Celestial resembling him is shown creating stars in Eternals but is not named on screen',
  { sources: { pic: S('https://comicvine.gamespot.com/jemiah-the-analyzer/4005-46844/', 'Character picture: green and blue armor; owner ruling 2026-12-24 (Seeing Red picture review)') },
    tags: { red: d('no', 'Jemiah is shown in green and blue armor. The project owner viewed the picture and ruled him not red.', ['pic']) } });
add('mcu:Gammenon the Gatherer', 'Gammenon', 'he',
  'Marvel Comics (Fourth Host); not named in the Marvel Cinematic Universe',
  { sources: { pic: S('https://comicvine.gamespot.com/gammenon-the-gatherer/4005-33687/', 'Character picture: yellow and orange armor, red staff; owner ruling 2026-12-24 (Seeing Red picture review)') },
    tags: {
      red: d('no', 'Gammenon is shown in yellow and orange armor, and only the staff he carries is red. The project owner viewed the picture and ruled him not red.', ['pic']),
      magic: d('no', 'Gammenon\'s staff turns targets into life-seed capsules, which the sources present as Celestial technology and cosmic power, not sorcery.', ['m', 'c'])
    } });
add('mcu:Hargen the Measurer', 'Hargen', 'he',
  'Marvel Comics (Fourth Host); not named in the Marvel Cinematic Universe',
  { sources: {
      k: S('https://screenrant.com/mcu-every-celestial-explained/', 'Entry on Hargen: green armor') },
    tags: { red: d('no', 'Hargen wears green armor in his appearances, so red is not his design color.', ['k']) } });
add('mcu:Oneg the Prober', 'Oneg', 'he',
  'Marvel Comics (Fourth Host); not named in the Marvel Cinematic Universe',
  { sources: { pic: S('https://comicvine.gamespot.com/oneg-the-prober/4005-33690/', 'Character picture: dark armor lit purple and pink; owner ruling 2026-12-24 (Seeing Red picture review)') },
    tags: { red: d('no', 'Oneg is shown in dark armor lit purple and pink. The project owner viewed the picture and ruled him not red.', ['pic']) } });
add('mcu:Tefral the Surveyor', 'Tefral', 'he',
  'Marvel Comics (Fourth Host); not named in the Marvel Cinematic Universe',
  { sources: { pic: S('https://comicvine.gamespot.com/tefral-the-surveyor/4005-46186/', 'Character picture: green and purple armor; owner ruling 2026-12-24 (Seeing Red picture review)') },
    tags: { red: d('no', 'Tefral is shown in green and purple armor. The project owner viewed the picture and ruled him not red.', ['pic']) } });

module.exports = { records: R };
