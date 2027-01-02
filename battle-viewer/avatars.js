/* Battle Viewer prototype: stand-in characters.
 *
 * Toy-style caricatures drawn from what the roster already says about a character: colour tags,
 * emoji, taxonomy groups, archetype, ability tags, size and strength. They are stand-ins, not
 * likenesses: no logos, no faces, no artwork from any source. Humans without a stated colour get
 * the same neutral toy-yellow, and NBA players are bronze trophy figures in their kit colours.
 *
 * spec(character) -> a plain description of the figure (pure data, used by tests)
 * draw(ctx, spec, x, y, height, { bust }) -> draws it; bust fills a round token with the head
 */
(function (root) {
  'use strict';

  function hash(n) {
    n = (n ^ 61) ^ (n >>> 16); n = (n + (n << 3)) | 0; n ^= n >>> 4; n = Math.imul(n, 0x27d4eb2d); n ^= n >>> 15;
    return (n >>> 0) / 4294967296;
  }
  const seedOf = s => [...String(s)].reduce((a, ch) => a * 31 + ch.charCodeAt(0) | 0, 7);
  const pick = (list, seed, salt) => list[Math.floor(hash(seed + salt * 7919) * list.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const TOY = '#f6cf57', BRONZE = '#b9814a', INK = '#1b1b24';
  const TAG_COLOR = { green: '#56b947', blue: '#3f7fe0', purple: '#8e5bd0', yellow: '#f2c81e', red: '#d63a34', pink: '#f08ab8', orange: '#f08a2c' };
  const HAIR = ['#2a2018', '#5a3a22', '#d9b25a', '#a8492b', '#e8e6df', '#7d7d86', '#15151c'];
  const OUTFIT = ['#3b6fb6', '#b63b3b', '#3f9a5d', '#7a52b8', '#c98a2b', '#2f8f9a', '#555c6e', '#a8456f', '#6b7a34'];
  const FELT = ['#f08a2c', '#e0589a', '#56b947', '#3fa7e0', '#b06be0', '#f2c81e', '#d63a34', '#8a6a44', '#4cc0a8'];
  const TYPE = { Electric: ['#f5d02c', 'electric'], Fire: ['#ee6b2f', 'fire'], Water: ['#4a90e2', 'water'], Grass: ['#5bbf5a', null], Poison: ['#9a5fc0', null],
    Flying: ['#9fb8ea', null], Bug: ['#9dba2c', null], Normal: ['#c9b79a', null], Ground: ['#c9a45c', null], Fighting: ['#c0543c', null], Psychic: ['#f06a9a', 'psychic'],
    Rock: ['#a8935a', null], Steel: ['#9aa7b8', null], Ice: ['#8fd8e8', 'ice'], Ghost: ['#6a5a9a', null], Dragon: ['#6a5ae0', null] };
  const HOUSE = { Gryffindor: ['#8f1f2a', '#e0a82e'], Slytherin: ['#1f6b45', '#b8c0c8'], Ravenclaw: ['#23427a', '#a8763a'], Hufflepuff: ['#e0b82e', '#2a2018'] };
  const AURA = { fire: '#ff8a2a', ice: '#9fe8ff', electric: '#fff36b', psychic: '#ff8fd8', cosmic: '#ffe9a0', water: '#6fb8ff', dark: '#9a6bff', light: '#fff8d8', energy: '#7fd4ff', fury: '#ff2f2a' };

  // What an emoji on a roster card says about the figure. [ears, face, colour, extra]
  const EMOJI = {
    '🐍': ['none', 'snout', '#5aa845'], '🐕': ['floppy', 'muzzle', '#b98a55'], '🦀': ['none', 'none', '#d9482e', { claws: 1 }], '🐦': ['none', 'beak', '#5a9ae0', { back: 'wings' }],
    '🦅': ['none', 'beak', '#7a5a38', { back: 'wings' }], '🐉': ['horns', 'snout', '#4f9a55', { back: 'wings', tail: 1 }], '🐲': ['horns', 'snout', '#4f9a55', { back: 'wings', tail: 1 }],
    '🦆': ['none', 'bill', '#f2f2ee'], '🐀': ['round', 'muzzle', '#8d8d95'], '🐭': ['round', 'muzzle', '#8d8d95'], '🐴': ['pointy', 'longmuzzle', '#9a6a3c'], '🐎': ['pointy', 'longmuzzle', '#9a6a3c'],
    '🐟': ['fin', 'none', '#4aa8d8'], '🐠': ['fin', 'none', '#f08a2c'], '👻': ['none', 'ghost', '#eef0f8'], '🦏': ['pointy', 'horn', '#8f97a3'], '🦊': ['pointy', 'muzzle', '#e07a2c'],
    '🐙': ['none', 'none', '#b05ac0', { tentacles: 1 }], '🤖': ['antenna', 'robot', '#9aa7b8'], '🐻': ['round', 'muzzle', '#8a5a34'], '🐰': ['long', 'muzzle', '#b9b9c2'], '🐷': ['floppy', 'pig', '#f2a0b4'],
    '🦁': ['round', 'muzzle', '#d9a23c', { hair: 'mane' }], '🐢': ['none', 'snout', '#5aa860', { shell: 1 }], '🐛': ['antenna', 'none', '#8fc23c'], '🦋': ['antenna', 'none', '#7a8ae0', { back: 'wings' }],
    '🦇': ['pointy', 'fangs', '#5a4a6a', { back: 'wings' }], '🦍': ['round', 'muzzle', '#3a3a42', { bulk: 1.3 }], '🐝': ['antenna', 'none', '#f2c81e', { back: 'wings' }], '🐸': ['frog', 'frog', '#56b947'],
    '🐺': ['pointy', 'muzzle', '#7d7d86'], '🐈': ['pointy', 'muzzle', '#e0a04c'], '🐱': ['pointy', 'muzzle', '#e0a04c'], '😼': ['pointy', 'muzzle', '#4a4a55'], '🐤': ['none', 'beak', '#f2d21e'],
    '🐓': ['none', 'beak', '#f2f2ee', { comb: 1 }], '🐔': ['none', 'beak', '#f2f2ee', { comb: 1 }], '🐼': ['round', 'panda', '#f2f2ee'], '🐯': ['round', 'muzzle', '#f08a2c'], '🐿️': ['pointy', 'muzzle', '#b0703c'],
    '🐒': ['round', 'muzzle', '#8a5a34'], '🐵': ['round', 'muzzle', '#8a5a34'], '🐘': ['bigfloppy', 'trunk', '#9aa0ab'], '🦣': ['bigfloppy', 'trunk', '#7a5a3c'], '🦉': ['pointy', 'beak', '#8a6a44', { back: 'wings' }],
    '🐄': ['horns', 'pig', '#f2f2ee'], '🐂': ['horns', 'pig', '#7a4a2c'], '🦎': ['none', 'snout', '#6ab84a', { tail: 1 }], '🦖': ['none', 'snout', '#5a9a4a', { tail: 1 }], '🦕': ['none', 'snout', '#5a8ab0', { tail: 1 }],
    '🦛': ['round', 'pig', '#9a8aa8'], '🦘': ['long', 'muzzle', '#c08a4c', { tail: 1 }], '🐗': ['pointy', 'tusks', '#7a5a3c'], '🐐': ['horns', 'muzzle', '#e8e6df'], '👽': ['none', 'alien', '#8fd86a'],
    '🦝': ['pointy', 'panda', '#8d8d95'], '🦔': ['pointy', 'muzzle', '#3f7fe0', { hair: 'spiky' }], '🦦': ['round', 'muzzle', '#8a5a34'], '🦭': ['none', 'muzzle', '#8f97a3'], '🐚': ['none', 'none', '#e8c8d8', { shell: 1 }],
    '🪼': ['none', 'none', '#b8a0f0', { tentacles: 1 }], '🦐': ['antenna', 'none', '#f08a6c'], '🪲': ['antenna', 'none', '#4a8a5a'], '🪱': ['none', 'none', '#e08a9a'], '🐜': ['antenna', 'none', '#7a2c2c'],
    '🕷️': ['none', 'fangs', '#3a3a42'], '🧽': ['none', 'none', '#f2d84a'], '⛄': ['none', 'none', '#f4f8ff'], '🥚': ['none', 'none', '#f4ecd8'], '🍄': ['none', 'none', '#d9482e'], '🌳': ['none', 'none', '#7a5a3c', { hair: 'leaves' }],
    '🧛': ['elf', 'fangs', '#e8e0e8', { back: 'cape' }], '🧜‍♀️': ['fin', 'none', null, { tail: 1 }], '🧞': ['elf', 'none', '#5ab8e0'],
  };
  const EMOJI_EXTRA = { '🔥': { aura: 'fire' }, '⚡': { aura: 'electric' }, '🌩️': { aura: 'electric' }, '❄️': { aura: 'ice' }, '🧊': { aura: 'ice' }, '💧': { aura: 'water' }, '🌊': { aura: 'water' }, '💦': { aura: 'water' },
    '👑': { headgear: 'crown' }, '🤴': { headgear: 'crown' }, '🎩': { headgear: 'tophat' }, '🧙': { headgear: 'wizard' }, '🤠': { headgear: 'cowboy' }, '🕶️': { face: 'shades' }, '🧠': { aura: 'psychic' }, '🔮': { aura: 'psychic' },
    '💪': { bulk: 1.3 }, '🗡️': { prop: 'sword' }, '⚔️': { prop: 'sword' }, '🏹': { prop: 'bow' }, '🛡️': { prop: 'shield' }, '🔨': { prop: 'hammer' }, '🔱': { prop: 'trident' }, '💀': { face: 'skull' }, '☠️': { face: 'skull' },
    '🌿': { color: '#5bbf5a' }, '🌱': { color: '#5bbf5a' }, '🍃': { color: '#5bbf5a' }, '🪴': { color: '#5bbf5a' }, '🪨': { color: '#9a8f80', bulk: 1.2 }, '🌺': { color: '#e0589a' }, '🌸': { color: '#f0a0c0' },
    '😈': { ears: 'horns', color: '#c0392b' }, '🏴‍☠️': { headgear: 'tophat' }, '🥊': { headgear: 'headband' }, '🥋': { headgear: 'headband' }, '🚀': { back: 'jet' }, '🦾': { headgear: 'helmet' }, '🦿': { headgear: 'helmet' } };

  // A few marquee figures get a hand-written description in the same vocabulary.
  const LOOKS = {
    'mcu:hulk': { skin: '#5fae3e', hair: '#15151c', hairStyle: 'spiky', outfit: '#6b3fa0', bare: 1, face: 'angry', bulk: 1.45 },
    'mcu:smart-hulk': { skin: '#5fae3e', hair: '#15151c', hairStyle: 'short', outfit: '#8d8d95', face: 'glasses', bulk: 1.45 },
    'mcu:she-hulk': { skin: '#5fae3e', hair: '#1f5a2a', hairStyle: 'long', outfit: '#6b3fa0', accent: '#f4f4f4', bulk: 1.2 },
    'mcu:thor': { hair: '#d9b25a', hairStyle: 'long', outfit: '#3a3f4a', back: 'cape', cape: '#b3262b', prop: 'hammer', face: 'beard', aura: 'electric' },
    'mcu:iron-man': { headgear: 'helmet', helm: '#b3262b', visor: '#f2c81e', outfit: '#b3262b', accent: '#f2c81e', emblem: 'circle', back: 'jet' },
    'mcu:captain-america': { headgear: 'cowl', helm: '#2f55a8', outfit: '#2f55a8', accent: '#f4f4f4', prop: 'shield' },
    'mcu:spider-man': { headgear: 'fullmask', helm: '#c9282d', outfit: '#c9282d', accent: '#2f55a8' },
    'mcu:black-panther': { headgear: 'fullmask', skin: '#5a3a28', helm: '#1c1c24', cowlEars: 1, outfit: '#1c1c24', accent: '#8e8ea8' },
    'mcu:black-widow': { hair: '#a8492b', hairStyle: 'long', outfit: '#1c1c24' },
    'mcu:hawkeye': { hair: '#5a3a22', outfit: '#3a2f4a', prop: 'bow' },
    'mcu:doctor-strange': { hair: '#2a2018', outfit: '#2f4f9a', back: 'cape', cape: '#b3262b', face: 'beard', aura: 'fire' },
    'mcu:scarlet-witch': { hair: '#8a3a2a', hairStyle: 'long', outfit: '#a8222b', headgear: 'tiara', helm: '#a8222b', aura: 'dark' },
    'mcu:thanos': { skin: '#8a5fb8', bald: 1, outfit: '#c9a22e', face: 'angry', bulk: 1.45 },
    'mcu:wolverine': { hair: '#15151c', hairStyle: 'spiky', outfit: '#e0b82e', accent: '#2f55a8', face: 'angry', claws: 1 },
    'mcu:groot': { skin: '#8a6a44', hair: '#5bbf5a', hairStyle: 'leaves', bare: 1 },
    'dc:superman': { hair: '#15151c', outfit: '#2f62c0', back: 'cape', cape: '#c9282d', accent: '#c9282d' },
    'dc:batman': { headgear: 'cowl', helm: '#1c1c24', cowlEars: 1, outfit: '#4a4d58', back: 'cape', cape: '#1c1c24', accent: '#e0b82e' },
    'dc:wonder-woman': { hair: '#15151c', hairStyle: 'long', headgear: 'tiara', helm: '#e0b82e', outfit: '#b3262b', accent: '#e0b82e', prop: 'shield' },
    'dc:the-flash-barry-allen': { headgear: 'cowl', helm: '#c9282d', outfit: '#c9282d', accent: '#f2c81e', aura: 'electric' },
    'dc:aquaman': { hair: '#d9b25a', hairStyle: 'long', outfit: '#e08a2c', accent: '#3f9a5d', prop: 'trident', face: 'beard' },
    'dc:darkseid': { skin: '#7d8591', headgear: 'cowl', helm: '#3a4a7a', outfit: '#3a4a7a', face: 'angry', bulk: 1.4, aura: 'fire' },
    'dc:joker': { skin: '#f2f2ee', hair: '#3f9a5d', outfit: '#6b3fa0', accent: '#e08a2c' },
    'starwars:darth-vader': { headgear: 'helmet', helm: '#15151c', visor: '#3a3a42', outfit: '#15151c', back: 'cape', cape: '#15151c', prop: 'saber', saber: '#ff4b4b' },
    'starwars:yoda': { skin: '#8fbf5a', ears: 'elfbig', bald: 1, outfit: '#b8a888', height: .72, prop: 'saber', saber: '#5dff7a' },
    'starwars:luke-skywalker': { hair: '#c9a25a', outfit: '#e8e0d0', prop: 'saber', saber: '#5dff7a' },
    'starwars:chewbacca': { skin: '#7a5230', species: 'creature', hair: '#7a5230', hairStyle: 'fuzzy', face: 'muzzle', height: 1.25, bulk: 1.2 },
    'starwars:r2-d2': { species: 'robot', skin: '#e8ecf2', outfit: '#e8ecf2', accent: '#2f62c0', ears: 'none', face: 'robot', height: .7 },
    'starwars:c-3po': { species: 'robot', skin: '#d9a82e', outfit: '#d9a82e', ears: 'none', face: 'robot' },
    'lotr:gandalf': { hair: '#d8d8d8', headgear: 'wizard', helm: '#8d8d95', outfit: '#8d8d95', face: 'longbeard', prop: 'staff' },
    'lotr:legolas': { hair: '#e0c878', hairStyle: 'long', ears: 'elf', outfit: '#4f7a45', prop: 'bow' },
    'lotr:gimli': { hair: '#a8492b', headgear: 'helmetopen', helm: '#7d7d86', outfit: '#7a3a2a', face: 'longbeard', height: .78, bulk: 1.25, prop: 'axe' },
    'lotr:sauron': { headgear: 'helmet', helm: '#2a2a32', visor: '#ff6a2a', spikes: 1, outfit: '#2a2a32', bulk: 1.3, height: 1.25, aura: 'fire' },
    'games:mario': { hair: '#5a3a22', headgear: 'cap', helm: '#d63a34', outfit: '#3f62c8', sleeves: '#d63a34', face: 'moustache' },
    'games:luigi': { hair: '#5a3a22', headgear: 'cap', helm: '#3f9a5d', outfit: '#3f62c8', sleeves: '#3f9a5d', face: 'moustache' },
    'games:link': { hair: '#d9b25a', ears: 'elf', headgear: 'cap', helm: '#4f9a55', outfit: '#4f9a55', prop: 'sword' },
    'games:sonic-the-hedgehog': { species: 'creature', skin: '#2f62d8', hair: '#2f62d8', hairStyle: 'spiky', ears: 'pointy', face: 'muzzle', belly: '#f0d0a0' },
    'games:pikachu': { species: 'creature', skin: '#f5d02c', ears: 'long', earTip: '#15151c', face: 'cheeks', aura: 'electric', height: .75 },
    'pokemon:pikachu': { species: 'creature', skin: '#f5d02c', ears: 'long', earTip: '#15151c', face: 'cheeks', aura: 'electric', height: .75 },
    'games:kratos': { skin: '#e8e0d8', bald: 1, bare: 1, outfit: '#7a3a2a', face: 'beard', stripe: '#b3262b', bulk: 1.3, prop: 'axe' },
    'games:master-chief': { headgear: 'helmet', helm: '#5a7a45', visor: '#e0a82e', outfit: '#5a7a45', prop: 'gun' },
    'toons:bugs-bunny': { species: 'creature', skin: '#a9a9b4', ears: 'long', face: 'muzzle', belly: '#f2f2ee' },
    'toons:shrek': { skin: '#9ab83c', ears: 'trumpet', bald: 1, outfit: '#e8e0c8', bulk: 1.35 },
    'harrypotter:harry-potter': { hair: '#15151c', hairStyle: 'spiky', face: 'glasses', outfit: '#2a2a32', scarf: ['#8f1f2a', '#e0a82e'], prop: 'wand' },
    'harrypotter:lord-voldemort': { skin: '#e8ece0', bald: 1, outfit: '#1c241c', face: 'angry', prop: 'wand', aura: 'dark' },
    'harrypotter:albus-dumbledore': { hair: '#e8e6df', hairStyle: 'long', face: 'longbeard', outfit: '#6b5aa8', headgear: 'wizard', helm: '#6b5aa8', prop: 'wand' },
    'actionmovies:leonidas': { hair: '#2a2018', headgear: 'helmetopen', helm: '#b08a3c', crest: '#b3262b', bare: 1, outfit: '#7a3a2a', back: 'cape', cape: '#b3262b', face: 'beard', prop: 'spear' },
    'muppets:kermit-the-frog': { species: 'creature', skin: '#6cc24a', ears: 'frog', face: 'frog', collar: '#9be06a', bare: 1, height: .85 },
  };

  const MORE = (typeof module === 'object' && module.exports ? require('./looks.js') : (root && root.DA_AVATAR_LOOKS)) || {};
  const has = (list, re) => (list || []).some(x => re.test(x));

  /* character: { id, n, e, t, pool, g, taxonomy, archetype, tags, a, kit, number } */
  function spec(ch) {
    const seed = seedOf(ch.id), tags = (ch.tags || []).filter(Boolean), tax = ch.taxonomy || [], g = ch.g || [], arch = ch.archetype || '';
    const name = (ch.n || '').toLowerCase(), line = (ch.t || '').toLowerCase(), words = name + ' ' + line;
    const size = ch.a ? ch.a[3] : 50, str = ch.a ? ch.a[2] : 50;
    const s = { species: 'human', skin: TOY, hair: pick(HAIR, seed, 1), hairStyle: pick(['short', 'short', 'spiky', 'long', 'curly', 'side', 'bun'], seed, 2),
      outfit: pick(OUTFIT, seed, 3), accent: pick(['#f4f4f4', '#f2c81e', '#15151c', '#e0589a', '#4cc0a8'], seed, 4), ears: 'human', headgear: null, face: 'plain',
      back: null, prop: null, aura: null, emblem: pick([null, null, 'circle', 'diamond', 'stripe'], seed, 5), bulk: clamp(.85 + (str - 40) / 60 * .4, .85, 1.28), height: clamp(.84 + (size - 30) / 70 * .34, .8, 1.2) };

    const colour = g.map(x => TAG_COLOR[x.replace('tag:', '')]).find(Boolean);
    const creature = () => { s.species = 'creature'; s.bare = 1; s.hairStyle = 'none'; };
    const robot = () => { s.species = 'robot'; s.skin = colour || '#9aa7b8'; s.outfit = s.skin; s.ears = 'antenna'; s.face = 'robot'; s.hairStyle = 'none'; s.bare = 1; };

    // Pool defaults.
    if (ch.pool === 'nba') { s.skin = BRONZE; s.hair = '#8a5a30'; s.hairStyle = pick(['short', 'bald', 'short', 'curly'], seed, 6); s.outfit = (ch.kit && ch.kit[0]) || s.outfit; s.accent = (ch.kit && ch.kit[1]) || '#f4f4f4'; s.number = ch.number || ''; s.prop = 'ball'; s.emblem = null; s.sleeveless = 1; if (hash(seed + 9) < .3) s.headgear = 'headband'; s.helm = s.accent; }
    if (ch.pool === 'muppets') { creature(); s.skin = colour || pick(FELT, seed, 7); s.hair = pick(FELT, seed, 8); s.hairStyle = pick(['fuzzy', 'none', 'fuzzy', 'spiky'], seed, 9); s.face = 'nose'; s.nose = pick(FELT, seed, 10); }
    if (ch.pool === 'pokemon') { creature(); s.skin = colour || '#c9b79a'; s.ears = pick(['pointy', 'round', 'none', 'long'], seed, 11); s.tail = 1; s.height = clamp(s.height * .85, .62, 1.1); }
    if (ch.pool === 'rangers' && /ranger/i.test(String(ch.id || '').replace(/^rangers:/, '') + ' ' + name)) { const c = Object.keys(TAG_COLOR).find(k => name.includes(k)) || (name.includes('white') ? 'white' : name.includes('black') ? 'black' : 'red'); s.helm = c === 'white' ? '#f2f2ee' : c === 'black' ? '#1c1c24' : TAG_COLOR[c]; s.headgear = 'helmet'; s.visor = '#15151c'; s.outfit = s.helm; s.accent = '#f4f4f4'; s.emblem = 'diamond'; }
    if (colour && s.species === 'human' && ch.pool !== 'nba' && ch.pool !== 'rangers') s.outfit = colour;

    // Taxonomy groups.
    for (const t of tax) { const m = /^(\w+) Types$/.exec(t); if (m && TYPE[m[1]]) { s.skin = colour || TYPE[m[1]][0]; if (TYPE[m[1]][1]) s.aura = TYPE[m[1]][1]; if (m[1] === 'Flying') s.back = 'wings'; if (m[1] === 'Ghost') s.face = 'ghost'; break; } }
    for (const t of tax) if (HOUSE[t]) { s.outfit = '#2a2a32'; s.scarf = HOUSE[t]; }
    if (ch.pool === 'harrypotter' && s.species === 'human') { s.prop = 'wand'; s.outfit = s.scarf ? s.outfit : '#33303a'; }
    if (has(tax, /^Jedi/)) { s.headgear = hash(seed + 12) < .4 ? 'hood' : s.headgear; s.helm = '#8a6a44'; s.outfit = '#c8b890'; s.prop = 'saber'; s.saber = pick(['#58b8ff', '#5dff7a', '#58b8ff', '#c77dff'], seed, 13); }
    if (has(tax, /^Sith/)) { s.headgear = 'hood'; s.helm = '#1c1c24'; s.outfit = '#1c1c24'; s.prop = 'saber'; s.saber = '#ff4b4b'; s.face = 'angry'; }
    if (has(tax, /Droids|Robots/)) robot();
    if (has(tax, /Clone Troopers|Galactic Empire|First Order|Soldiers|Mandalorian|Bounty Hunters/) && s.species === 'human' && !s.prop) { s.headgear = has(tax, /Clone|Mandalorian/) ? 'helmet' : s.headgear; s.helm = has(tax, /Clone/) ? '#eef0f4' : pick(['#5a7a8a', '#7a5a4a', '#4a6a4a'], seed, 14); s.visor = '#15151c'; s.prop = 'gun'; }
    if (has(tax, /Wookiees|Ewoks/)) { creature(); s.skin = '#7a5230'; s.face = 'muzzle'; s.ears = has(tax, /Ewoks/) ? 'round' : 'none'; s.hairStyle = 'fuzzy'; s.hair = s.skin; if (has(tax, /Wookiees/)) s.height = 1.25; else s.height = .72; }
    if (has(tax, /Ghosts/)) { s.skin = '#dfe8f4'; s.outfit = '#c8d4e8'; s.ghostly = 1; }
    if (has(tax, /^Elves$|Noldor|Sindar|Vanyar/) || /^elf/.test(arch)) { s.ears = 'elf'; s.hairStyle = 'long'; s.hair = pick(['#e0c878', '#2a2018', '#d8d8d8', '#5a3a22'], seed, 15); }
    if (has(tax, /Dwarves/) || arch === 'dwarf') { s.height = .76; s.bulk = 1.25; s.face = 'longbeard'; s.headgear = 'helmetopen'; s.helm = '#7d7d86'; s.prop = 'axe'; }
    if (arch === 'hobbit') { s.height = .7; s.hairStyle = 'curly'; s.outfit = pick(['#6b7a34', '#8a5a30', '#b63b3b'], seed, 16); }
    if (has(tax, /Orcs|Trolls/) || arch === 'orc' || arch === 'troll') { s.skin = arch === 'troll' ? '#8f9a8a' : '#7a9a5a'; s.face = 'tusks'; s.bald = 1; s.bulk = 1.3; s.ears = 'elf'; s.outfit = '#4a3a2a'; }
    if (has(tax, /Ents/)) { s.skin = '#7a5a3c'; s.hairStyle = 'leaves'; s.hair = '#4f9a45'; s.bare = 1; s.height = 1.25; }
    if (has(tax, /Great Eagles/)) { creature(); s.skin = '#7a5a38'; s.face = 'beak'; s.back = 'wings'; s.ears = 'none'; }
    if (has(tax, /Dragons|Dragon Types/) || arch === 'dragon' || arch === 'balrog') { creature(); s.skin = arch === 'balrog' ? '#5a1c1c' : colour || pick(['#b3262b', '#3f9a5d', '#c9a22e', '#4a4a5a'], seed, 17); s.ears = 'horns'; s.face = 'snout'; s.back = 'wings'; s.tail = 1; s.bulk = 1.25; if (arch === 'balrog') s.aura = 'fire'; }
    if (has(tax, /Gods|Valar|Ainur|Cosmic Entities/) || /deity|vala|cosmic|titan/.test(arch)) { s.aura = s.aura || 'cosmic'; if (!s.headgear) s.headgear = 'halo'; }
    if (has(tax, /Ninjas/) || arch === 'assassin') { s.headgear = s.headgear || 'hood'; s.helm = s.helm || '#2a2a32'; s.face = 'mask'; }
    if (has(tax, /Death Eaters/)) { s.headgear = 'hood'; s.helm = '#1c1c24'; s.outfit = '#1c1c24'; s.face = 'skull'; }
    if (has(tax, /Swordsmen/) && !s.prop) s.prop = 'sword';
    if (ch.pool === 'lotr' && s.species === 'human' && !s.prop) s.prop = /wizardMaster|maia|mage/.test(arch) ? 'staff' : hash(seed + 18) < .6 ? 'sword' : 'bow';

    // Archetype and ability tags.
    if (/wizard|mage|maia|mystic|auror/i.test(arch) && s.species === 'human') { if (/Master|maia|archmage/.test(arch)) { s.headgear = s.headgear || 'wizard'; s.helm = s.helm || s.outfit; s.face = s.face === 'plain' && hash(seed + 19) < .6 ? 'longbeard' : s.face; s.hair = hash(seed + 20) < .7 ? '#d8d8d8' : s.hair; } s.prop = s.prop || 'staff'; }
    if (/robot/.test(arch) || tags.includes('robot-or-ai')) robot();
    if (/armored/.test(arch) || tags.includes('powered-armor')) { s.headgear = 'helmet'; s.helm = s.helm || s.outfit; s.visor = s.visor || '#bfe9ff'; }
    if (/powerhouse|titan/.test(arch)) s.bulk = Math.max(s.bulk, 1.32);
    if (/commander/.test(arch) && !s.back) { s.back = 'cape'; }
    if (/tactician|genius/.test(arch) && s.face === 'plain' && hash(seed + 21) < .5) s.face = 'glasses';
    if (/fighter/.test(arch) && !s.headgear && hash(seed + 22) < .5) { s.headgear = 'headband'; s.helm = '#c9282d'; }
    if (/child/.test(arch)) s.height = .7;
    if (/speedster/.test(arch)) { s.emblem = 'bolt'; s.aura = 'electric'; }
    if (/monstrousBeast|magicalBeast/.test(arch) && s.species === 'human') { creature(); s.skin = colour || pick(['#7a5a3c', '#5a5a66', '#8a3a2a', '#4a6a4a'], seed, 23); s.face = 'muzzle'; s.ears = 'pointy'; s.tail = 1; }
    if (tags.includes('giants') || tags.includes('giant-sized')) { s.height = Math.max(s.height, 1.2); s.bulk = Math.max(s.bulk, 1.25); }
    if (tags.includes('natural-flight') && !s.back) s.back = 'wings';
    if (tags.includes('powered-flight') && !s.back) s.back = 'jet';
    if ((tags.includes('magic') || tags.includes('spellcaster')) && !s.prop && s.species === 'human') s.prop = ch.pool === 'harrypotter' ? 'wand' : 'staff';
    if ((tags.includes('stealth') || tags.includes('invisibility')) && s.face === 'plain' && s.species === 'human' && !s.headgear) s.face = 'mask';
    if (tags.includes('cyborg') && s.face === 'plain') s.face = 'cyborg';
    if ((tags.includes('aquatic') || arch === 'aquatic') && s.ears === 'human') s.ears = 'fin';
    if (!s.aura) s.aura = tags.includes('fire-control') ? 'fire' : tags.includes('ice-control') ? 'ice' : tags.includes('electric-control') ? 'electric' : tags.includes('telepathy') || tags.includes('mind-control') ? 'psychic' : null;

    // Words in the name or tagline.
    if (/\b(king|queen|prince|princess|emperor|empress|pharaoh)\b/.test(words) && !s.headgear) s.headgear = 'crown';
    if (/\b(captain|general|admiral|commander)\b/.test(name) && !s.back && s.species === 'human') s.back = 'cape';
    if (/\b(doctor|dr\.?|professor)\b/.test(name) && s.face === 'plain') s.face = 'glasses';
    if (/\bghost\b/.test(words)) { s.skin = '#dfe8f4'; s.ghostly = 1; }
    if (/skeleton|skull|reaper/.test(words)) s.face = 'skull';
    if (/\b(witch|wizard|sorcer)/.test(words) && !s.headgear && s.species === 'human') { s.headgear = 'wizard'; s.helm = s.outfit; }
    if (/pirate/.test(words) && !s.headgear) { s.headgear = 'tophat'; s.helm = '#2a2018'; s.prop = s.prop || 'sword'; }
    if (/\b(ogre|troll|monster|beast|giant)\b/.test(words) && s.species === 'human' && s.skin === TOY) { s.skin = colour || pick(['#7a9a5a', '#8a6a9a', '#9a6a4a'], seed, 24); s.bulk = Math.max(s.bulk, 1.3); s.face = s.face === 'plain' ? 'tusks' : s.face; }

    // Roster emoji: the strongest plain-data hint for cartoons, puppets and creatures.
    const emo = ch.e && EMOJI[ch.e];
    if (emo) { creature(); s.ears = emo[0]; s.face = emo[1]; if (emo[2] && !colour && !(ch.pool === 'pokemon' && s.skin !== '#c9b79a')) s.skin = emo[2]; if (colour) s.skin = colour; Object.assign(s, emo[3] || {}); if (emo[3] && emo[3].hair) { s.hairStyle = emo[3].hair; s.hair = s.skin; delete s.hair2; } }
    const extra = ch.e && EMOJI_EXTRA[ch.e];
    if (extra) { const { color, ...rest } = extra; Object.assign(s, rest); if (color && !colour) { if (s.species === 'creature') s.skin = color; else s.outfit = color; } if (rest.headgear && !s.helm) s.helm = rest.headgear === 'crown' ? '#e0b82e' : '#2a2a32'; }
    if (s.species === 'creature' && ch.pool !== 'nba') { s.outfit = s.skin; s.prop = /sword|bow|shield|hammer|trident/.test(s.prop || '') ? s.prop : null; }

    // A form with a line of its own (keyed 'pool:Base|Form') wears it; every other form looks like its base.
    const look = MORE[ch.who] || MORE[ch.id] || LOOKS[ch.id];
    if (look) {
      // A hand-written figure starts from a clean slate so derived extras do not pile on top of it.
      const kind = look.species || 'human';
      Object.assign(s, { species: kind, skin: TOY, ears: kind === 'human' ? 'human' : 'none', face: 'plain', back: null, aura: null, prop: null, headgear: null, helm: null, bare: kind === 'human' ? 0 : 1,
        tail: 0, scarf: null, emblem: null, ghostly: 0, claws: 0, number: '', sleeveless: 0, shell: 0, tentacles: 0, comb: 0, spikes: 0, horn: 0, crest: null, visor: null, stripe: null, cape: null,
        body: null, shades: null, ride: null, rideCol: null, rideTrim: null, rideGlow: null, eyes: null, cracks: 0, legs: null, belt: null, gloves: null, boots: null, mask: null, patch: null, chest: null, visorShape: null, arms4: 0, sleeves: null, collar: null, belly: null, earTip: null, lapels: null, top: null, trim: null, robe: null, drape: null, shoulders: null, tails: 0, dorsal: null, crackCol: null, fur: null, ruff: null, gown: 0, bell: 0, moon: null, hatCol: null, knife: 0, serpent: 0, soft: 0, mane: null, orb: null, tuft: null, whisk: null, horns: null, brow: null, noArms: 0, tailFire: null, wing: null, watch: null, badge: null, circuit: null, facets: null, seams: null, starry: null, lure: null, tailBands: null, stinger: null, placket: null, twin: null, hoodRim: null, jaw: 0 });
      if (kind !== 'human') s.hairStyle = 'none';
      Object.assign(s, look);
      if (kind !== 'human') { if (look.outfit) s.bare = look.bare || 0; else s.outfit = s.skin; }
    }
    if ((s.headgear === 'fullmask' || s.headgear === 'helmet') && s.ears === 'human') s.ears = 'none';
    if (s.bald) s.hairStyle = 'none';
    if (s.headgear === 'crown' && !s.helm) s.helm = '#e0b82e';
    if (s.headgear && !s.helm) s.helm = s.outfit;
    return s;
  }

  // ------------------------------------------------------------ giants' helmets
  // Plates that rise from the helmet: [mirrored on both sides, outline, in the trim colour]. battle-viewer/open/figure.js has the same list.
  const TOPS = {
    tower: [[0, [[-25, -30], [-21, -62], [21, -62], [25, -30]]], [0, [[-22.5, -51], [-21.8, -56.5], [21.8, -56.5], [22.5, -51]], 1]],
    fin: [[0, [[-5, -38], [-3.5, -65], [3.5, -65], [5, -38]], 1]],
    wings: [[1, [[22, -32], [41, -58], [35, -17], [25, -9]]]],
    horns: [[1, [[8, -42], [12, -64], [18, -64], [21, -36]]]],
    pods: [[1, [[24, -31], [37, -34], [37, -5], [24, -8]], 1]],
    steps: [[0, [[-21, -36], [-21, -51], [-11, -51], [-11, -61], [11, -61], [11, -51], [21, -51], [21, -36]]]],
    spire: [[0, [[-15, -42], [0, -70], [15, -42]]]],
    fan: [[0, [[-29, -26], [-37, -54], [-15, -49], [0, -64], [15, -49], [37, -54], [29, -26]], 1]],
    arch: [[0, [[-30, -10], [-34, -44], [-20, -60], [20, -60], [34, -44], [30, -10]], 1]],
  };
  const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  // The front of the helmet, measured from the middle of the head.
  const HELMS = {
    six: { plate: [[[-5, -26], [5, -26], [4, 24], [-4, 24]]], round: [-13, 13].flatMap(x => [-10, 1, 12].map(y => [x, y, 4])) },
    slits: { plate: [[[-24, -14], [24, -14], [21, -7], [-21, -7]]], slot: [box(-18, -3, 36, 4), box(-15, 5, 30, 4), box(-11, 13, 22, 4)] },
    bar: { slot: [[[-24, -6], [24, -6], [21, 3], [-21, 3]]], seam: [-12, -6, 0, 6, 12].map(x => [[x, 8], [x, 21]]), plate: [[[-9, -26], [9, -26], [5, -9], [-5, -9]]] },
    ring: { plate: [[[-15, -14], [0, -20], [15, -14], [18, 2], [11, 16], [-11, 16], [-18, 2]]], round: [[0, -1, 9.5]], seam: [[[-6, 21], [6, 21]]] },
    vee: { plate: [[[-24, -17], [0, -4], [24, -17], [24, -11], [0, 3], [-24, -11]]], slot: [[[-22, -7], [-4, 4], [-6, 9], [-21, 1]], [[22, -7], [4, 4], [6, 9], [21, 1]]], seam: [[[0, 6], [0, 24]]] },
    pillars: { plate: [[[-24, -14], [24, -14], [24, -9], [-24, -9]]], slot: [-17, -8.5, 0, 8.5, 17].map(x => box(x - 2.2, -5, 4.4, x ? 17 : 24)) },
    wye: { slot: [[[-22, -13], [-3, -2], [-3, 20], [-7, 20], [-9, 3], [-22, -5]], [[22, -13], [3, -2], [3, 20], [7, 20], [9, 3], [22, -5]]], seam: [[[-22, 10], [-9, 14]], [[22, 10], [9, 14]]] },
    quad: { plate: [[[-7, -26], [7, -26], [3, 4], [-3, 4]]], slot: [box(-20, -9, 11, 6), box(9, -9, 11, 6), box(-17, 2, 9, 5), box(8, 2, 9, 5)], seam: [[[-10, 14], [10, 14]], [[-8, 18], [8, 18]]] },
    crescent: { slot: [[[-22, -9], [-12, 1], [0, 4], [12, 1], [22, -9], [19, 5], [9, 11], [-9, 11], [-19, 5]]], seam: [[[-12, -26], [-7, -8]], [[12, -26], [7, -8]]] },
    triad: { round: [[0, -12, 5], [-12, 5, 5], [12, 5, 5]], seam: [[[0, -5], [0, 24]], [[-6, -8], [-22, -16]], [[6, -8], [22, -16]]] },
    grate: { plate: [[[-20, -10], [20, -10], [16, 20], [-16, 20]]], slot: [box(-15, -6, 12, 5), box(3, -6, 12, 5)], seam: [[[-13, 5], [13, 5]], [[-12, 10], [12, 10]], [[-11, 15], [11, 15]]] },
  };

  // Extra heads: [x, y from the head's middle, radius]. figure.js has the same list.
  const HEADS = { 2: [[43, 2, 21]], 3: [[-36, 9, 18], [36, 9, 18]], 6: [[-37, 12, 15], [37, 12, 15], [-24, -30, 14], [24, -30, 14], [0, -40, 13]] };

  // Sunglasses: the right-hand lens, measured from the middle of the eyes; the other is its mirror. figure.js has the same list. shades=<shape>
  const SHADES = {
    classic: [[2.5, -5.5], [20, -7.5], [22.5, -5.5], [21.5, 1], [17, 6.5], [9, 7], [4, 3]],
    slim: [[3, -3], [20.5, -6], [22, -4], [18, 2.5], [8, 4], [4, 1.5]],
    wrap: [[0, -5], [12, -6.5], [26, -8], [26.5, -3], [20, 5], [9, 5.5], [3, .5], [0, 0]],
    round: [...Array(14)].map((_, i) => [11 + Math.cos(i / 7 * Math.PI) * 7.5, Math.sin(i / 7 * Math.PI) * 7.5]),
  };

  // ------------------------------------------------------------ drawing
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16), ch = sh => clamp(Math.round(((n >> sh) & 255) * f), 0, 255);
    return 'rgb(' + ch(16) + ',' + ch(8) + ',' + ch(0) + ')';
  }
  // ------------------------------------------------------------ bodies that are not people
  // body=<kind>: boulders (rock snake), cobra, spider, horse, hound, bear, car, droid, heap, grub (caterpillar), cocoon, bird (heads=2 is a two-headed
  // runner), critter (small four-legged beast), jelly, fish, tadpole, crab, seal, snail, moth. Drawn whole, facing right, feet near y 50.
  // figure.js builds the same bodies in 3D. HEAD_AT: where the head is, and how much to enlarge it, for a round token.
  const HEAD_AT = { boulders: [20, -24, 1.15], cobra: [0, -18, 1.1], spider: [20, 14, 1.25], horse: [36, -16, 1.2], hound: [34, -2, 1.25], bear: [34, 2, 1.15], car: [6, 30, .62], droid: [0, -4, .95], heap: [0, 8, .85],
    grub: [20, -6, 1.05], cocoon: [0, -18, 1], bird: [22, -18, 1.25], critter: [30, 2, 1.05], jelly: [0, -6, .8], fish: [10, 6, .8], tadpole: [8, 10, .85], crab: [4, 16, .75], seal: [26, -12, 1.1], snail: [6, 10, .8], moth: [0, -14, 1] };
  function drawBody(c, s, vis, edge) {
    const sk = vis(s.skin), dk = shade(s.skin, .74), lt = s.belly || shade(s.skin, 1.28), eyeCol = s.eyes || '#f2d24a', lw = edge;
    const fs = col => { c.fillStyle = vis(col); c.fill(); c.stroke(); }, fill = col => { c.fillStyle = col; c.fill(); };
    const path = f => { c.beginPath(); f(); c.closePath(); }, circ = (x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); }, ell = (x, y, a, b, r = 0) => { c.beginPath(); c.ellipse(x, y, a, b, r, 0, 7); };
    const poly = p => path(() => p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))), rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
    const line = (p, w, col) => { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); c.lineWidth = lw; c.strokeStyle = INK; };
    const limb = (p, w, col) => { line(p, w + lw * 1.9, INK); line(p, w, vis(col)); };
    const eye = (x, y, r, angry) => { circ(x, y, r); fill(eyeCol); c.lineWidth = 1.3; c.stroke(); ell(x + r * .25, y, r * .35, r * .75); fill(INK); circ(x - r * .2, y - r * .35, r * .22); fill('#fff'); if (angry) line([[x - r * 1.5, y - r * 1.5], [x + r * 1.3, y - r * .6]], 3, INK); c.lineWidth = lw; };
    c.lineWidth = lw; c.strokeStyle = INK;
    if (s.body === 'boulders') {
      // A chain of boulders: the tail on the ground, the body reared up, a great ridged head.
      for (const [x, y, r, a] of [[-66, 44, 5, 0], [-55, 43, 7.5, .4], [-41, 40, 10, .2], [-23, 38, 12.5, .6], [-1, 37, 14, .1], [20, 30, 14.5, .5], [27, 11, 14, .9], [19, -7, 13.5, .3]]) {
        c.save(); c.translate(x, y); c.rotate(a); poly([[-r, -r * .35], [-r * .45, -r], [r * .5, -r * .92], [r, -r * .2], [r * .8, r * .7], [-r * .1, r], [-r * .85, r * .62]]); fs(s.skin); poly([[-r * .45, -r * .8], [r * .4, -r * .74], [r * .1, -r * .25], [-r * .6, -r * .2]]); fill(shade(s.skin, 1.22)); line([[r * .3, r * .1], [r * .1, r * .5], [r * .45, r * .6]], 1.3, dk); c.restore();
      }
      for (const [x, h] of [[2, 9], [13, 15], [25, 11]]) { poly([[x - 6, -45], [x - 3, -47 - h], [x + 5, -46 - h * .7], [x + 8, -44]]); fs(shade(s.skin, 1.15)); }
      poly([[-6, -36], [4, -48], [30, -47], [47, -34], [50, -20], [38, -10], [8, -10], [-5, -20]]); fs(s.skin); poly([[4, -45], [28, -44], [38, -36], [10, -36]]); fill(shade(s.skin, 1.22));
      poly([[14, -21], [49, -22], [39, -11], [18, -11]]); fs(shade(s.skin, .8)); eye(26, -31, 4.6, 1);
    } else if (s.body === 'cobra') {
      for (const [y, w] of [[43, 42], [33, 33], [24, 24]]) { ell(0, y, w, 9); fs(s.skin); c.save(); c.beginPath(); c.ellipse(0, y, w, 9, 0, 0, 7); c.clip(); ell(0, y + 8, w * .8, 6); fill(lt); c.restore(); ell(0, y, w, 9); c.stroke(); }
      poly([[38, 44], [58, 38], [66, 26], [60, 45], [44, 51]]); fs(s.skin);
      path(() => { c.moveTo(-9, 24); c.bezierCurveTo(-14, 10, -46, 2, -40, -24); c.bezierCurveTo(-36, -46, -14, -50, 0, -50); c.bezierCurveTo(14, -50, 36, -46, 40, -24); c.bezierCurveTo(46, 2, 14, 10, 9, 24); }); fs(s.skin);
      path(() => { c.moveTo(-6, 24); c.bezierCurveTo(-9, 8, -30, 0, -28, -22); c.bezierCurveTo(-24, -36, 24, -36, 28, -22); c.bezierCurveTo(30, 0, 9, 8, 6, 24); }); fill(dk);
      path(() => { c.moveTo(-6, 24); c.quadraticCurveTo(-11, 0, -9, -14); c.lineTo(9, -14); c.quadraticCurveTo(11, 0, 6, 24); }); fill(lt); for (const y of [2, 9, 16]) line([[-8 + y * .1, y], [8 - y * .1, y]], 1.3, shade(s.skin, .7));
      for (const d of [-1, 1]) poly([[d * 15, -12], [d * 25, -18], [d * 22, -4]]), fill(s.stripe || lt);
      ell(0, -28, 17, 14.5); fs(s.skin); for (const d of [-1, 1]) { eye(d * 8, -31, 4.2); line([[d * 3, -34], [d * 14, -38]], 3, INK); poly([[d * 4, -19], [d * 8, -20], [d * 6, -10]]); fs('#f6f2e4'); }
      line([[0, -18], [0, -9], [-3, -5]], 1.8, '#d8324a'); line([[0, -9], [3, -5]], 1.8, '#d8324a');
    } else if (s.body === 'spider') {
      for (const [near, x, kx, ky, f] of [[0, -6, -40, -20, -70], [0, 0, -18, -24, -40], [0, 12, 44, -20, 62], [0, 16, 60, -16, 88], [1, -4, -28, -10, -56], [1, 2, -8, -12, -24], [1, 14, 38, -6, 48], [1, 18, 54, -6, 75]]) limb([[x, 26], [kx, ky], [f, near ? 51 : 44]], 4.4, near ? s.skin : dk);
      if (s.stinger) { poly([[-54, 20], [-70, 30], [-52, 31]]); fs(s.stinger); }
      ell(-28, 16, 29, 23, -.12); fs(s.skin); for (const [x, y, r] of [[-38, 4, 4], [-26, 0, 5], [-15, 6, 3.6], [-42, 16, 3], [-28, 13, 3.4]]) { circ(x, y, r); fill(lt); }
      if (s.fur) for (let i = 0; i < 9; i++) { const a = -2.9 + i * .3; line([[-28 + Math.cos(a) * 28, 16 + Math.sin(a) * 22], [-28 + Math.cos(a) * 35, 16 + Math.sin(a) * 29]], 1.8, s.fur); }
      ell(16, 20, 20, 15); fs(s.skin); for (const [x, y, r] of [[17, 13, 3.4], [26, 14, 4], [32, 19, 2.6], [22, 20, 2.4], [11, 16, 2.2], [29, 24, 1.9]]) { circ(x, y, r); fill(s.eyes || '#e8403a'); c.lineWidth = 1; c.stroke(); circ(x - r * .3, y - r * .3, r * .3); fill('#fff'); } c.lineWidth = lw;
      for (const x of [22, 31]) { path(() => { c.moveTo(x - 4, 31); c.quadraticCurveTo(x + 5, 34, x + 1, 46); c.quadraticCurveTo(x - 5, 40, x - 4, 31); }); fs('#e9dfca'); }
    } else if (/^(horse|hound|bear)$/.test(s.body)) {
      const H = s.body === 'horse', B = s.body === 'bear', top = H ? 6 : B ? 4 : 11, w = H ? 7 : B ? 12 : 7.5, foot = s.boots || dk, fire = s.tailFire;
      const flame = (pts, k = 1) => { for (const [z, col] of [[1, fire], [.55, '#ffe08a']]) { path(() => { pts.forEach((p, i) => { const m = [pts[0][0] + (p[0] - pts[0][0]) * z, pts[0][1] + (p[1] - pts[0][1]) * z]; i ? c.lineTo(...m) : c.moveTo(...m); }); }); z === 1 ? fs(col) : fill(col); } };
      if (fire) flame([[-34, 14], [-44, 2], [-50, -18], [-55, -2], [-68, -12], [-62, 6], [-74, 12], [-58, 20], [-60, 32], [-44, 26]]);
      else if (H || s.body === 'hound') { path(() => { c.moveTo(-32, top + 2); c.quadraticCurveTo(-54, top - 4, -62, top - 22); c.quadraticCurveTo(-66, top + 6, -34, top + 15); }); fs(s.skin); }
      if (s.wing) for (const k of [1, 0]) { poly([[14 - k * 6, 12], [2 + k * 12, -30], [-16 + k * 12, -58], [-26 + k * 8, -36], [-44 + k * 6, -40], [-42 + k * 6, -20], [-58 + k * 4, -14], [-38, 0], [-18, 14]]); fs(k ? shade(s.wing, .7) : s.wing); }
      const leg = (x, far) => { const y0 = 28, k = far ? 4 : 0; limb([[x, y0], [x + (x < 0 ? -3 : 1), 39 - k], [x, 46 - k]], w, far ? dk : s.skin); rr(x - w * .75, 44 - k, w * 1.5 + 3, 7, 3); fs(foot); };
      leg(-19, 1); leg(27, 1);
      path(() => { c.moveTo(-36, top + 10); c.quadraticCurveTo(-34, top - 4, -14, top - (B ? 5 : 0)); c.quadraticCurveTo(4, top - (B ? 12 : 1), 26, top - 5); c.quadraticCurveTo(40, top + 8, 32, 33); c.quadraticCurveTo(0, B ? 42 : 32, -28, 34); c.quadraticCurveTo(-40, 28, -36, top + 10); }); fs(s.skin);
      if (s.belly) { ell(0, B ? 33 : 29, 22, 4.5); fill(lt); }
      if (s.seams) for (const x of [-16, -8, 0, 8]) line([[x, 9], [x - 3, 19], [x, 29]], 2.2, s.seams);
      leg(-28); leg(20);
      if (H) {
        path(() => { c.moveTo(10, 10); c.quadraticCurveTo(16, -14, 27, -30); c.lineTo(42, -24); c.quadraticCurveTo(36, -4, 36, 16); }); fs(s.skin); c.lineWidth = lw;
        if (fire) flame([[18, 0], [6, 8], [-8, -2], [2, -8], [-10, -22], [6, -22], [2, -40], [16, -34], [22, -52], [29, -34], [28, -24]]); else { path(() => { c.moveTo(28, -38); c.quadraticCurveTo(4, -30, 8, 8); c.quadraticCurveTo(20, -8, 29, -26); }); fs(s.hair); }
        poly([[27, -32], [28, -47], [36, -33]]); fs(s.skin); path(() => { c.moveTo(24, -28); c.quadraticCurveTo(32, -37, 42, -30); c.lineTo(61, -12); c.quadraticCurveTo(62, -3, 53, -3); c.quadraticCurveTo(36, -6, 29, -14); }); fs(s.skin);
        eye(40, -23, 3.6, 1); circ(56, -9, 1.5); fill(INK); line([[59, -6], [50, -7]], 1.5, INK); if (s.hornCol) { poly([[36, -34], [50, -60], [43, -30]]); fs(s.hornCol); }
      } else {
        const hx = 35, hy = B ? 1 : -4, r = B ? 21 : 16.5;
        path(() => { c.moveTo(8, top); c.lineTo(hx - 6, hy - r * .5); c.lineTo(hx + 8, hy + r); c.lineTo(20, 28); }); fill(sk);
        if (s.mane) for (const [x, y, a] of [[13, 1, 2.5], [17, 11, 2.2], [22, 21, 1.9], [29, 27, 1.6]]) { c.save(); c.translate(x, y); c.rotate(a); poly([[-3, -6], [13, 0], [-3, 6]]); fs(s.mane); c.restore(); }
        for (const d of B ? [-1, 1] : [1, -1]) { if (B) { circ(hx + d * 12 - 3, hy - 17, 7); fs(s.skin); circ(hx + d * 12 - 3, hy - 17, 3.4); fill(dk); } else if (s.ears === 'floppy') { /* in front, below */ } else { poly([[hx - 12 + (d > 0 ? 9 : 0), hy - 9], [hx - 9 + (d > 0 ? 10 : 0), hy - 33], [hx + 2 + (d > 0 ? 8 : 0), hy - 12]]); fs(d > 0 ? dk : s.skin); } }
        ell(hx, hy, r, r * .9); fs(s.skin);
        path(() => { c.moveTo(hx + 4, hy - 4); c.quadraticCurveTo(hx + r + 10, hy - 4, hx + r + (B ? 11 : 16), hy + 4); c.quadraticCurveTo(hx + r + 14, hy + 13, hx + 8, hy + 14); c.quadraticCurveTo(hx - 2, hy + 6, hx + 4, hy - 4); }); fs(s.belly || s.skin);
        ell(hx + r + (B ? 9 : 14), hy + 1, 4.2, 3.4); fill(INK); line([[hx + r + 10, hy + 9], [hx + 9, hy + 9]], 1.8, INK); for (const x of [14, 20]) { poly([[hx + x - 2, hy + 9], [hx + x + 2, hy + 9], [hx + x, hy + 14]]); fill('#f6f2e4'); }
        eye(hx + 3, hy - 5, 3.8, 1); if (s.ears === 'floppy') { path(() => { c.moveTo(hx - 12, hy - 11); c.quadraticCurveTo(hx - 24, hy + 2, hx - 15, hy + 14); c.quadraticCurveTo(hx - 5, hy + 6, hx - 4, hy - 11); }); fs(dk); }
      }
    } else if (s.body === 'car') {
      for (const x of [-34, 36]) { circ(x, 40, 11.5); fs('#23262c'); }
      poly([[-60, 12], [-38, 12], [-40, 17], [-52, 19], [-50, 30], [-57, 30]]); fs(dk); // spoiler
      path(() => { c.moveTo(-58, 38); c.quadraticCurveTo(-60, 24, -42, 21); c.lineTo(-30, 20); c.quadraticCurveTo(-20, 4, -4, 4); c.quadraticCurveTo(14, 4, 26, 20); c.quadraticCurveTo(58, 22, 65, 36); c.quadraticCurveTo(66, 44, 58, 45); c.lineTo(-52, 45); c.quadraticCurveTo(-58, 45, -58, 38); }); fs(s.skin);
      poly([[-23, 19], [-15, 9], [-3, 9], [-3, 19]]); fs('#bfe2f4'); poly([[2, 19], [2, 9], [10, 11], [19, 19]]); fs('#bfe2f4');
      path(() => { c.moveTo(-57, 31); c.lineTo(61, 29); c.lineTo(64, 35); c.lineTo(-58, 36); }); fill(s.stripe || '#f2f2ee');
      ell(57, 27, 5, 3.6, .5); fs('#fff6c0'); for (const x of [-34, 36]) { circ(x, 40, 11.5); fs('#23262c'); circ(x, 40, 6); fs('#c4c9d2'); circ(x, 40, 2); fill(INK); }
      for (const [y, L] of [[24, 16], [33, 24]]) line([[-68, y], [-68 - L, y]], 2, 'rgba(255,255,255,.7)');
    } else if (s.body === 'droid') {
      for (const d of [-1, 1]) { rr(d * 27 - 6, 4, 12, 36, 5); fs(s.outfit); rr(d * 27 - 3, 10, 6, 14, 2); fill(s.accent); poly([[d * 27 - 9, 40], [d * 27 + 9, 40], [d * 27 + 11, 51], [d * 27 - 11, 51]]); fs(s.outfit); }
      rr(-8, 38, 16, 11, 3); fs(shade(s.skin, .8)); rr(-21, -2, 42, 42, 6); fs(s.skin);
      poly([[-21, 8], [21, 20], [21, 28], [-21, 16]]); fill(s.accent); for (const x of [-12, -5, 2]) line([[x, 27], [x, 35]], 2, shade(s.skin, .7)); circ(12, 6, 3); fill('#f2c81e'); rr(-21, -2, 42, 42, 6); c.stroke();
      path(() => { c.moveTo(-22, -3); c.bezierCurveTo(-22, -32, 22, -32, 22, -3); }); fs(s.accent); rr(-22, -7, 44, 5, 2); fs(s.skin); line([[-9, -23], [-13, -38]], 2.2, INK); circ(-13, -39, 3); fs('#e8403a'); rr(-13, -17, 26, 7, 3.5); fs('#1c1c24'); rr(-4, -15.5, 9, 4, 2); fill('#8fe0ff');
    } else if (s.body === 'heap') {
      path(() => { c.moveTo(-58, 51); c.quadraticCurveTo(-60, 34, -44, 30); c.quadraticCurveTo(-46, 10, -30, 6); c.quadraticCurveTo(-30, -18, -10, -20); c.quadraticCurveTo(0, -34, 12, -20); c.quadraticCurveTo(32, -18, 31, 4); c.quadraticCurveTo(48, 8, 46, 28); c.quadraticCurveTo(62, 34, 58, 51); }); fs(s.skin);
      const P = [s.hair, '#8a6a34', shade(s.skin, .7), '#b08a3c', shade(s.skin, 1.3)];
      for (const [x, y, a, i] of [[-46, 42, .4, 0], [-34, 22, -.6, 1], [-24, 0, -.9, 2], [-10, -14, -.3, 3], [8, -19, .3, 0], [23, -6, .9, 1], [36, 16, .5, 2], [48, 40, -.3, 3], [-30, 44, -.3, 4], [30, 42, .5, 0], [0, 46, .1, 1], [-38, 34, .8, 3], [38, 32, -.6, 4], [14, 44, -.5, 2], [-16, 42, .6, 0]]) { c.save(); c.translate(x, y); c.rotate(a); path(() => { c.moveTo(-11, 0); c.quadraticCurveTo(0, -9, 11, 0); c.quadraticCurveTo(0, 9, -11, 0); }); c.lineWidth = 1.6; fs(P[i]); line([[-8, 0], [8, 0]], 1.1, INK); c.restore(); }
      c.lineWidth = lw; rr(38, 2, 12, 15, 2); fs('#b8c0c8'); rr(38, 6, 12, 6, 0); fill('#c9282d'); path(() => { c.moveTo(-48, 18); c.quadraticCurveTo(-58, 4, -46, -2); c.quadraticCurveTo(-50, 8, -38, 14); }); fs('#f2c81e');
      for (const d of [-1, 1]) { ell(d * 11, 4, 8.5, 9.5); fs('#fdfbe8'); circ(d * 11 + 1, 6, 3.4); fill(INK); path(() => { c.moveTo(d * 11 - 10, 3); c.quadraticCurveTo(d * 11, -12, d * 11 + 10, 3); c.quadraticCurveTo(d * 11, -4, d * 11 - 10, 3); }); fs(dk); }
      ell(0, 16, 6, 5); fs(s.nose || '#c8642a'); path(() => { c.moveTo(-17, 25); c.quadraticCurveTo(0, 30, 17, 25); c.quadraticCurveTo(10, 40, 0, 40); c.quadraticCurveTo(-10, 40, -17, 25); }); fs('#5a1a20'); ell(0, 37, 7, 3); fill('#d8607a');
    } else if (s.body === 'grub') {
      if (s.stinger) { poly([[-52, 38], [-72, 28], [-54, 48]]); fs(s.stinger); }
      const B = [[-47, 41, 9], [-34, 39, 11], [-18, 37, 13], [-1, 33, 14], [11, 21, 14.5]];
      for (const [x, y, r] of B) { ell(x, y + r - 1, 4.5, 4); fs(s.boots || dk); circ(x, y, r); fs(s.skin); circ(x + 1, y + 2, r * .42); fill(lt); }
      if (s.earTip) for (const d of [0, 1]) { path(() => { c.moveTo(14 + d * 10, -18); c.quadraticCurveTo(8 + d * 14, -34, 2 + d * 26, -38); c.quadraticCurveTo(16 + d * 12, -30, 21 + d * 8, -18); }); fs(s.earTip); }
      if (s.hornCol) { poly([[13, -18], [22, -46], [31, -18]]); fs(s.hornCol); }
      circ(21, -3, 20); fs(s.skin); eye(28, -6, 6, s.face === 'angry'); circ(40, 4, s.nose ? 5.5 : 2.6); fs(s.nose || dk); line([[25, 9], [33, 10]], 1.8, INK);
    } else if (s.body === 'cocoon') {
      path(() => { c.moveTo(0, -46); c.bezierCurveTo(26, -46, 27, -22, 24, -8); c.bezierCurveTo(36, 12, 18, 40, 0, 51); c.bezierCurveTo(-18, 40, -36, 12, -24, -8); c.bezierCurveTo(-27, -22, -26, -46, 0, -46); }); fs(s.skin);
      for (const [y, w] of [[-5, 23], [10, 27], [23, 22], [34, 15]]) { c.beginPath(); c.moveTo(-w, y); c.quadraticCurveTo(0, y + 9, w, y); c.stroke(); }
      for (const d of [-1, 1]) { eye(d * 10, -22, 6, 0); line([[d * 3, -28], [d * 18, -34]], 3, INK); poly([[d * 24, -4], [d * 34, 10], [d * 6, 24], [d * 16, 8]]); fs(dk); }
    } else if (s.body === 'bird') {
      const two = s.heads === 2, big = s.claws, wing = s.wing || dk, leg = s.boots || '#e0a03a', beak = s.nose || '#e0a03a', crest = s.tuft;
      const head = (x, y, r) => {
        if (crest) { poly([[x - r * .9, y + r * .1], [x - r * 1.9, y - r * .7], [x - r * 1.1, y - r * .75], [x - r * 1.5, y - r * 1.6], [x - r * .4, y - r * 1.2], [x - r * .1, y - r * 1.9], [x + r * .5, y - r * .7]]); fs(crest); }
        circ(x, y, r); fs(s.skin); if (s.belly) { ell(x + r * .35, y + r * .45, r * .55, r * .42); fill(lt); }
        poly(big ? [[x + r * .7, y - r * .35], [x + r * 1.7, y - r * .05], [x + r * 1.75, y + r * .75], [x + r * 1.3, y + r * .4], [x + r * .7, y + r * .45]] : [[x + r * .75, y - r * .3], [x + r * 1.8, y + r * .15], [x + r * .7, y + r * .5]]); fs(beak); eye(x + r * .3, y - r * .2, r * .27, big || s.face === 'angry'); };
      if (!two) { poly([[-22, 14], [-60, 20], [-52, 27], [-62, 34], [-20, 30]]); fs(wing); if (big) { poly([[-2, 8], [6, -18], [-2, -52], [-16, -38], [-26, -46], [-28, -30], [-40, -32], [-26, 2]]); fs(dk); } }
      for (const x of two ? [-8, 9] : [-6, 8]) { limb([[x, 30], [x + (two ? 5 : 1), 40], [x, 49]], two ? 4 : 3.4, leg); line([[x - 4, 50], [x + 9, 50]], 3.6, INK); }
      if (two) { limb([[-6, 6], [-18, -12], [-13, -28]], 7, s.belly || s.skin); limb([[8, 4], [20, -14], [22, -34]], 7, s.belly || s.skin); ell(0, 16, 26, 20); fs(s.skin); head(-14, -33, 12); head(23, -39, 12); }
      else { path(() => { c.moveTo(-32, 20); c.quadraticCurveTo(-26, 2, 4, -12); c.lineTo(30, -8); c.quadraticCurveTo(36, 20, 14, 34); c.quadraticCurveTo(-14, 42, -32, 20); }); fs(s.skin); path(() => { c.moveTo(30, -2); c.quadraticCurveTo(34, 20, 13, 31); c.quadraticCurveTo(2, 20, 12, 2); }); fill(lt);
        if (s.ruff) for (const x of [8, 16, 24]) { poly([[x - 5, -4], [x + 5, -4], [x, 10]]); fs(s.ruff); } head(20, -19, big ? 15 : 17);
        poly(big ? [[4, 12], [0, -14], [-20, -50], [-28, -34], [-42, -44], [-42, -26], [-58, -28], [-52, -12], [-64, -8], [-50, 4], [-26, 20]] : [[10, 8], [0, 0], [-16, 2], [-44, 20], [-32, 21], [-38, 29], [-22, 27], [-24, 34], [-4, 29], [8, 20]]); fs(wing); line(big ? [[-4, 8], [-24, -14], [-34, -24]] : [[2, 9], [-14, 13], [-28, 20]], 2, INK); }
    } else if (s.body === 'critter') {
      const long = s.ears === 'long', w = 6.5, foot = s.boots || s.skin, A = s.face === 'angry' || s.claws;
      if (s.tails > 1) { path(() => { c.moveTo(-32, 24); c.bezierCurveTo(-74, 26, -72, -26, -40, -40); c.bezierCurveTo(-20, -50, -8, -34, -20, -26); c.bezierCurveTo(-48, -18, -48, 4, -30, 10); }); fs(s.tuft || dk); line([[-45, 12], [-54, -8], [-40, -30], [-24, -34]], 2, INK); }
      else if (s.tuft) { path(() => { c.moveTo(-32, 24); c.bezierCurveTo(-66, 26, -66, -8, -50, -24); c.bezierCurveTo(-40, -14, -42, 6, -28, 12); }); fs(s.tuft); } else if (s.tail) { limb([[-36, 24], [-52, 20], [-62, 4], [-58, -8]], 3, s.tailBands || s.skin); }
      for (const [x, y, h] of s.dorsal ? [[-34, 16, 13], [-22, 9, 16], [-8, 6, 16]] : []) { poly([[x - 6, y + 4], [x - 7, y - h], [x + 7, y + 1]]); fs(s.dorsal); }
      const leg = (x, far) => { limb([[x, 32], [x, 44]], w, far ? dk : s.skin); ell(x + 2, 47, 8, 4.5); fs(far ? dk : foot); if (s.claws) for (const q of [5, 9]) line([[x + q, 46], [x + q + 4, 50]], 2, '#f6f2e4'); }; leg(-18, 1); leg(18, 1);
      path(() => { c.moveTo(-40, 26); c.quadraticCurveTo(-38, 6, -8, 6); c.quadraticCurveTo(20, 4, 26, 18); c.quadraticCurveTo(24, 40, -4, 40); c.quadraticCurveTo(-38, 42, -40, 26); }); fs(s.skin); if (s.belly) { ell(-4, 36, 22, 4); fill(lt); }
      if (s.facets) for (const [x, y] of [[-28, 16], [-14, 12], [0, 13], [-22, 25], [-8, 23], [6, 24]]) { c.beginPath(); c.arc(x, y, 7, .3, 2.8); c.strokeStyle = s.facets; c.stroke(); c.strokeStyle = INK; }
      if (s.stripe) for (const x of [-30, -20, -10, 0]) line([[x, 11], [x - 3, 24]], 3.4, vis(s.stripe)); if (s.patch) for (const [x, y, r] of [[-28, 18, 5], [-14, 13, 4], [-16, 27, 4.5], [0, 21, 3.5]]) { circ(x, y, r); fill(vis(s.patch)); } leg(-28); leg(10);
      const ear = (d) => { const x = 28 + d * 10, t = s.earTip || dk; if (long) { ell(x - 3, -28, 7.5, 19, -.2 + d * .2); fs(s.skin); ell(x - 3, -27, 3.6, 13, -.2 + d * .2); fill(vis(t)); } else if (s.ears === 'round') { circ(x - 2, -14, 9.5); fs(s.skin); circ(x - 2, -14, 5); fill(vis(t)); } else if (s.ears === 'pointy') { poly([[x - 9, -8], [x - 6 + d * 3, -31], [x + 7, -12]]); fs(s.skin); poly([[x - 5, -11], [x - 4 + d * 3, -24], [x + 3, -13]]); fill(vis(t)); } }; ear(-1);
      if (s.mane) for (let i = 0; i < 11; i++) { const a = .9 + i * .44; c.save(); c.translate(27 + Math.cos(a) * 17, 6 + Math.sin(a) * 15); c.rotate(a); poly([[-3, -7], [15, 0], [-3, 7]]); fs(s.mane); c.restore(); } ear(1);
      ell(29, 6, 20, 18); fs(s.skin); if (s.hornCol) { poly([[36, -10], [47, -30], [46, -5]]); fs(s.hornCol); }
      if (s.face === 'bill') { path(() => { c.moveTo(40, 6); c.quadraticCurveTo(64, 4, 66, 13); c.quadraticCurveTo(58, 19, 38, 16); }); fs(s.nose); } else { ell(43, 12, 10, 7.5); fs(s.belly || s.skin); ell(51, 8, 3.2, 2.6); fill(s.nose || INK); line([[50, 15], [41, 16]], 1.8, INK); if (s.face === 'teeth') { rr(43.5, 15, 6.5, 8, 1); fs('#f6f2e4'); } if (s.face === 'fangs') for (const x of [41, 48]) { poly([[x - 2, 15], [x + 2, 15], [x, 22]]); fs('#f6f2e4'); } }
      if (s.whisk) for (const y of [9, 14]) line([[38, y], [22, y - 4 + (y - 9) * 1.4]], 1.6, vis(s.whisk)); eye(34, 0, 5, A);
    } else if (s.body === 'jelly') {
      const n = s.tentacles > 1 ? s.tentacles : 4; for (let i = 0; i < n; i++) { const x = -24 + i * 48 / (n - 1), e = x * 1.45, b = i % 2 ? 5 : -5; limb([[x * .8, 14], [e + b, 28], [e - b, 39], [e + b, 50]], i % 2 ? 4.4 : 5.6, i % 2 ? dk : s.belly || s.skin); }
      for (const d of s.hornCol ? [-1, 1] : []) { poly([[d * 28, 2], [d * 50, 12], [d * 26, 16]]); fs(s.hornCol); }
      path(() => { c.moveTo(-36, 10); c.bezierCurveTo(-46, -56, 46, -56, 36, 10); c.quadraticCurveTo(0, 24, -36, 10); }); fs(s.skin); ell(-12, -27, 11, 6, -.5); fill(shade(s.skin, 1.25)); if (s.orb) for (const [x, y, r] of [[-21, -16, 6], [21, -16, 6], [0, -33, 5]]) { circ(x, y, r); fs(s.orb); circ(x - 2, y - 2, 1.6); fill('#fff'); }
      for (const d of [-1, 1]) { eye(d * 12, 1, 5.4); if (s.face === 'angry') line([[d * 4, -4], [d * 19, -10]], 3, INK); }
    } else if (s.body === 'fish') {
      const fin = s.wing || lt; path(() => { c.moveTo(-22, 6); c.bezierCurveTo(-40, -28, -66, -30, -70, -16); c.quadraticCurveTo(-54, -4, -64, 4); c.quadraticCurveTo(-54, 10, -68, 28); c.quadraticCurveTo(-42, 34, -22, 12); }); fs(fin); for (const y of [-14, 4, 20]) line([[-34, 6], [-54, y]], 1.6, INK);
      path(() => { c.moveTo(-14, -8); c.quadraticCurveTo(-18, -40, 4, -38); c.quadraticCurveTo(24, -30, 24, -6); }); fs(fin); path(() => { c.moveTo(-6, 24); c.quadraticCurveTo(-18, 44, -2, 46); c.quadraticCurveTo(12, 40, 12, 24); }); fs(fin);
      ell(8, 7, 35, 21); fs(s.skin); c.save(); ell(8, 7, 35, 21); c.clip(); ell(12, 24, 32, 12); fill(lt); if (s.patch) for (const [x, y, r] of [[-14, -4, 8], [6, -10, 7], [-10, 14, 5]]) { circ(x, y, r); fill(s.patch); } c.restore(); ell(8, 7, 35, 21); c.stroke();
      if (s.hornCol) { poly([[24, -11], [41, -32], [36, -5]]); fs(s.hornCol); } path(() => { c.moveTo(0, 8); c.quadraticCurveTo(-18, 10, -18, 24); c.quadraticCurveTo(-2, 24, 6, 14); }); fs(fin); eye(26, 1, 5.4, 0); ell(42, 11, 4, 5); fs(s.nose || '#f2a8a0');
    } else if (s.body === 'tadpole') {
      path(() => { c.moveTo(-18, 24); c.bezierCurveTo(-34, 30, -50, 8, -70, -4); c.bezierCurveTo(-74, 24, -56, 44, -16, 36); }); fs(s.wing || lt); for (const x of [-4, 18]) { limb([[x, 38], [x + 1, 45]], 6, s.skin); ell(x + 5, 48, 9, 4); fs(s.skin); }
      circ(6, 12, 30); fs(s.skin); ell(16, 20, 18, 16); fs(s.belly || lt); eye(13, -12, 6.5, 0); eye(31, -7, 5.2, 0); ell(37, 4, 4.5, 3); fs(s.nose || '#f2a8a0');
    } else if (s.body === 'crab') {
      const dome = s.shellCol, cap = s.hatCol, big = s.shell === 2; for (const [x, f, far] of [[-20, -40, 1], [0, -6, 1], [-24, -50, 0], [-6, -18, 0], [10, 18, 0]]) limb([[x, 30], [(x + f) / 2 - 3, 26], [f, 50]], 5, far ? dk : s.boots || s.skin);
      if (!dome) for (const k of [1, 0]) { limb([[22, 30], [40, 34 - k * 6], [50, 22 - k * 6]], 5.5, k ? dk : s.skin); path(() => { c.moveTo(46, 22 - k * 6); c.quadraticCurveTo(44, 6 - k * 6, 58, 4 - k * 6); c.lineTo(54, 14 - k * 6); c.lineTo(64, 11 - k * 6); c.quadraticCurveTo(64, 24 - k * 6, 50, 26 - k * 6); }); fs(k ? dk : s.skin); }
      if (!dome) { ell(-4, 24, 33, 17); fs(s.skin); line([[-16, 9], [-20, 24], [-16, 39]], 1.8, INK); ell(20, 22, 17, 14); fs(s.skin); eye(20, 17, 5.6, 0); eye(32, 18, 4.6, 0); line([[22, 30], [32, 30]], 2, INK); if (s.face === 'teeth') for (const x of [24, 30]) { poly([[x - 2, 30], [x + 2, 30], [x, 36]]); fs('#f6f2e4'); } }
      else { path(() => { c.moveTo(-50, 34); c.bezierCurveTo(-48, -20, 40, -24, 50, 30); c.quadraticCurveTo(4, 46, -50, 34); }); fs(dome); path(() => { c.moveTo(-30, 8); c.quadraticCurveTo(-4, -12, 20, 2); c.quadraticCurveTo(-4, -2, -30, 8); }); fill(shade(dome, 1.3)); path(() => { c.moveTo(4, 32); c.quadraticCurveTo(26, 20, 48, 28); c.quadraticCurveTo(30, 42, 4, 38); }); fill(vis('#1c1c24')); for (const x of [20, 34]) { circ(x, 31, 3.6); fill(eyeCol); } }
      const shroom = (x, y, r, a) => { c.save(); c.translate(x, y); c.rotate(a); rr(-r * .28, -r * .3, r * .56, r * .8, 3); fs('#efe2c4'); path(() => { c.moveTo(-r, -r * .1); c.bezierCurveTo(-r, -r * 1.3, r, -r * 1.3, r, -r * .1); c.quadraticCurveTo(0, r * .25, -r, -r * .1); }); fs(cap); for (const [q, z, m] of [[-.5, -.45, .2], [.1, -.68, .22], [.55, -.35, .16]]) { circ(q * r, z * r, m * r); fill(s.patch || '#f2c81e'); } c.restore(); };
      if (cap) big ? shroom(-8, 2, 44, 0) : (shroom(-24, 8, 15, -.35), shroom(0, 3, 15, .2));
    } else if (s.body === 'seal') {
      path(() => { c.moveTo(-40, 38); c.quadraticCurveTo(-64, 22, -74, 30); c.quadraticCurveTo(-66, 38, -76, 48); c.quadraticCurveTo(-58, 52, -38, 46); }); fs(s.skin); path(() => { c.moveTo(-48, 42); c.bezierCurveTo(-40, 16, -10, 20, 2, -6); c.lineTo(38, 0); c.bezierCurveTo(44, 30, 30, 51, 4, 51); c.lineTo(-36, 51); c.quadraticCurveTo(-46, 50, -48, 42); }); fs(s.skin); path(() => { c.moveTo(36, 12); c.bezierCurveTo(40, 34, 26, 50, 6, 50); c.quadraticCurveTo(22, 34, 22, 14); }); fill(lt);
      if (s.hornCol) { poly([[16, -30], [26, -50], [31, -29]]); fs(s.hornCol); } circ(22, -12, 21); fs(s.skin); ell(37, -5, 12, 9); fs(s.belly || lt); ell(43, -11, 4, 3); fill(INK); eye(26, -17, 5, 0); for (const x of [33, 41]) { poly([[x - 2, 3], [x + 2.4, 3], [x, 11]]); fs('#f6f2e4'); } path(() => { c.moveTo(-2, 28); c.quadraticCurveTo(-4, 44, -22, 52); c.quadraticCurveTo(6, 56, 14, 32); }); fs(dk);
    } else if (s.body === 'snail') {
      for (const [x, e] of [[-16, -32], [-4, -12], [8, 10], [20, 32], [28, 50]]) limb([[x, 32], [(x + e) / 2 + 3, 44], [e, 49]], 5.5, x % 8 ? s.skin : dk); circ(-6, 6, 32); fs(s.shellCol); c.beginPath(); for (let a = 0; a < 13.5; a += .25) { const r = 31 - a * 2.2, X = -6 + Math.cos(a + .6) * r, Y = 6 + Math.sin(a + .6) * r; a ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); ell(-16, -14, 9, 5, -.7); fill(shade(s.shellCol, 1.25));
      if (s.dorsal) for (const a of [-2.9, -2.35, -1.8, -1.25]) { c.save(); c.translate(-6 + Math.cos(a) * 31, 6 + Math.sin(a) * 31); c.rotate(a); poly([[-2, -5], [11, 0], [-2, 5]]); fs(s.dorsal); c.restore(); } ell(20, 22, 21, 17); fs(s.skin); eye(20, 18, 6, 0); eye(34, 19, 5, 0); line([[24, 31], [32, 31]], 2, INK);
    } else if (s.body === 'moth') {
      const wing = s.wing || lt; for (const d of [-1, 1]) { path(() => { c.moveTo(d * 6, 12); c.bezierCurveTo(d * 30, 12, d * 50, 26, d * 40, 42); c.bezierCurveTo(d * 30, 50, d * 14, 36, d * 6, 24); }); fs(shade(wing, .86)); path(() => { c.moveTo(d * 6, 10); c.bezierCurveTo(d * 20, -30, d * 54, -48, d * 68, -32); c.bezierCurveTo(d * 70, -4, d * 46, 20, d * 6, 20); }); fs(wing); line([[d * 10, 10], [d * 54, -24]], 1.8, INK); line([[d * 12, 14], [d * 54, -4]], 1.8, INK); if (s.patch) { circ(d * 50, -24, 5); fill(s.patch); } line([[d * 6, -30], [d * 12, -46], [d * 24, -50]], 3, INK); circ(d * 24, -50, 3.4); fs(s.earTip || dk); }
      for (const [y, r] of [[38, 8], [27, 11], [12, 13]]) { ell(0, y, r, r * .85); fs(s.skin); } circ(0, -14, 19); fs(s.skin); for (const d of [-1, 1]) eye(d * 10, -15, 7, 0); line([[-4, -3], [4, -3]], 2, INK);
    }
  }

  // Two people who fight as one (Ice Climbers): twin=<colour> is the partner's outfit. They stand half a step behind.
  const mates = new WeakMap(), mateOf = s => { if (!mates.has(s)) mates.set(s, { ...s, twin: null, outfit: s.twin, helm: s.headgear ? s.twin : s.helm, sleeves: s.twin, aura: null }); return mates.get(s); };
  function draw(c, s, x, y, h, o = {}) {
    if (s.twin && !o.bust) { const k = h / 100 * clamp(s.height, .7, 1.25) / 1.12; draw(c, mateOf(s), x - 22 * k, y - 3 * k, h, o); draw(c, { ...s, twin: null }, x + 17 * k, y, h, o); return; }
    const bust = !!o.bust, k = h / 100 * (bust ? 1 : clamp(s.height, .7, 1.25) / 1.12);
    c.save(); c.translate(x, y); c.scale(k, k); if (bust) c.translate(0, 21); else c.translate(0, (1.12 - clamp(s.height, .7, 1.25)) * 40);
    c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = '#0c0c12'; c.lineWidth = bust ? 2 : 2.4;
    // Near-black parts are lifted a little so a dark figure still reads on a dark background.
    const vis = col => { if (typeof col !== 'string' || col[0] !== '#' || col.length !== 7) return col; const n = parseInt(col.slice(1), 16); return ((n >> 16) & 255) + ((n >> 8) & 255) + (n & 255) < 150 ? '#34384a' : col; };
    const fs = col => { c.fillStyle = vis(col); c.fill(); c.stroke(); };
    const rr = (px, py, w, hh, r) => { c.beginPath(); c.roundRect(px, py, w, hh, r); };
    const circ = (px, py, r) => { c.beginPath(); c.arc(px, py, r, 0, 7); };
    const lerp0 = (a, b, k) => a + (b - a) * k;
    const poly = pts => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); };
    const bw = 15 * s.bulk, HY = -20, skin = s.skin, ghost = s.ghostly ? .78 : 1;
    const lizard = s.face === 'lizard', dragon = s.face === 'dragon', seahorse = s.face === 'seahorse', serpent = seahorse || dragon && !!s.serpent, wings = dragon && s.back === 'wings' || s.back === 'batwings'; // the great reptiles, drawn side on
    // A fighting pose (moves.js) replaces the still arms and legs with jointed ones. The lowest foot stays on
    // the ground, so bending the knees lowers the body and a long stance raises it.
    const P = !bust && o.pose, RAD = Math.PI / 180, joints = {};
    let nearArm = null;
    if (P) {
      const seg = P.leg * Math.min(1.1, .9 + s.bulk * .1), up = clamp((P.leg - 6) / 10, 0, 1); joints.up = up; // up: 0 standing still .. 1 in the thick of it
      const limb = (x0, y0, a, len, reach) => { const x1 = x0 + Math.cos(a[0] * RAD) * len * reach, y1 = y0 + Math.sin(a[0] * RAD) * len * reach; return [x0, y0, x1, y1, x1 + Math.cos(a[1] * RAD) * len * reach, y1 + Math.sin(a[1] * RAD) * len * reach]; };
      joints.lf = limb(bw * .5, 36, P.lf, seg, P.reach[2]); joints.lb = limb(-bw * .5, 36, P.lb, seg, P.reach[3]);
      joints.af = limb(bw - 1, 16, P.af, 9 + 8 * up, P.reach[0]); joints.ab = limb(-bw + 2, 16, P.ab, 9 + 8 * up, P.reach[1]);
      if (P.rot) { c.translate(0, 10); c.rotate(P.rot * Math.PI * 2); c.translate(0, -10); }
      if (P.turn % 1) { const w = Math.cos(P.turn * Math.PI * 2); c.scale(Math.abs(w) < .22 ? (w < 0 ? -.22 : .22) : w, 1); }
      if (!s.body && !s.ride) c.translate(0, 48 - Math.max(joints.lf[5], joints.lb[5]));
    }
    // One jointed limb: outline first, colour on top, then the hand or foot.
    const drawLimb = (j, w, col, end, foot) => {
      for (const [ww, cc] of [[w + 4.4, INK], [w, vis(col)]]) { c.beginPath(); c.moveTo(j[0], j[1]); c.lineTo(j[2], j[3]); c.lineTo(j[4], j[5]); c.lineWidth = ww; c.strokeStyle = cc; c.stroke(); }
      c.lineWidth = 2.4; c.strokeStyle = INK;
      if (foot) { const a = Math.atan2(j[5] - j[3], j[4] - j[2]) - Math.PI / 2; c.save(); c.translate(j[4], j[5]); c.rotate(a); rr(-6, -3, 14, 7, 3); fs(end); c.restore(); }
      else { circ(j[4], j[5], 5.2); fs(end); }
    };
    // ride=hoverbike: the rider sits up off the ground, and the bike is drawn over the legs further down.
    const ride = !bust && s.ride; if (ride) c.translate(0, -15);
    c.globalAlpha = ghost;

    if (AURA[s.aura]) { const g = c.createRadialGradient(0, -4, 8, 0, -4, 62); g.addColorStop(0, AURA[s.aura] + 'cc'); g.addColorStop(1, AURA[s.aura] + '00'); c.fillStyle = g; c.beginPath(); c.arc(0, -4, 62, 0, 7); c.fill(); }
    if (s.body) { if (bust) { const [hx, hy, z] = HEAD_AT[s.body] || [0, 0, 1]; c.translate(0, HY); c.scale(z, z); c.translate(-hx, -hy); } drawBody(c, s, vis, bust ? 2 : 2.4); c.restore(); return; }
    const plate = (x, y, z, a) => {
      c.save(); c.translate(x, y); c.rotate(a * RAD); c.scale(z, z);
      poly([[-10, 12], [-13, -3], [-8, -1], [-8, -13], [-3, -8], [0, -23], [3, -8], [8, -13], [8, -1], [13, -3], [10, 12]]); fs(s.dorsal);
      poly([[-6, 12], [-7, 1], [-3, -1], [0, -11], [3, -1], [7, 1], [6, 12]]); c.fillStyle = shade(skin, .8); c.fill(); c.restore();
    };
    if (!bust) {
      // behind the body
      if (s.back === 'cape') { poly([[-bw + 2, 8], [bw - 2, 8], [bw + 12, 47], [-bw - 12, 47]]); fs(s.cape || shade(s.outfit, .7)); }
      // A dragon's wings: long finger bones with skin stretched between them.
      if (wings) for (const d of [-1, 1]) {
        const w = s.wing || shade(skin, .78), z = s.soft ? .72 : 1, at = (x, y) => [d * (bw - 6 + x * z), 14 + (y - 14) * z], tips = [[72, -14], [66, 10], [50, 26], [28, 34]];
        c.beginPath(); c.moveTo(...at(0, 12)); c.quadraticCurveTo(...at(14, -26), ...at(38, -44)); c.quadraticCurveTo(...at(62, -36), ...at(...tips[0]));
        for (const [cx, cy, i] of [[56, -4, 1], [48, 10, 2], [31, 20, 3]]) c.quadraticCurveTo(...at(cx, cy), ...at(...tips[i]));
        c.quadraticCurveTo(...at(14, 24), ...at(0, 30)); c.closePath(); fs(w);
        c.lineWidth = 3; c.strokeStyle = shade(skin, .6); for (const p of tips.slice(1)) { c.beginPath(); c.moveTo(...at(38, -43)); c.quadraticCurveTo(...at((38 + p[0]) / 2 + 5, (p[1] - 43) / 2), ...at(...p)); c.stroke(); }
        c.strokeStyle = INK; c.lineWidth = 2.4; const [hx, hy] = at(38, -44); poly([[hx - 3, hy + 3], [hx + d * 2, hy - 10], [hx + 4, hy + 3]]); fs('#e8e0c8');
      }
      else if (s.back === 'wings') for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * (bw - 2), 12); c.quadraticCurveTo(d * (bw + 34), -14, d * (bw + 30), 12); c.quadraticCurveTo(d * (bw + 22), 16, d * (bw + 22), 24); c.quadraticCurveTo(d * (bw + 12), 22, d * (bw + 10), 30); c.quadraticCurveTo(d * bw, 26, d * (bw - 2), 12); fs(s.wing || shade(s.skin === TOY ? '#e8e6df' : s.skin, .82)); }
      // Four clear insect wings, two up and two down (Stinkfly): back=insect, wing=<colour>.
      if (s.back === 'insect') for (const d of [-1, 1]) for (const [a, L, w] of [[-.62, 52, 11], [.12, 44, 9]]) { c.save(); c.translate(d * (bw - 4), 14); c.scale(d, 1); c.rotate(a); c.globalAlpha = .82 * ghost; c.beginPath(); c.ellipse(L * .55, 0, L * .6, w, 0, 0, 7); fs(s.wing || '#dff0c8'); c.globalAlpha = ghost; c.lineWidth = 1.2; for (const e of [-.5, 0, .5]) { c.beginPath(); c.moveTo(2, 0); c.quadraticCurveTo(L * .5, e * w * 1.4, L * 1.05, e * w * .7); c.stroke(); } c.lineWidth = 2.4; c.restore(); }
      if (s.back === 'jet') for (const d of [-1, 1]) { poly([[d * 7 - 4, 47], [d * 7 + 4, 47], [d * 7, 60]]); c.fillStyle = '#ffb02e'; c.fill(); }
      // The long body of a serpent dragon: a thick coil on the ground that thins out to the tail.
      if (serpent) {
        const K = seahorse ? [[-5, -8], [2, 5], [4, 19], [-5, 31], [-10, 42], [-2, 50], [9, 46], [8, 37], [1, 40]] : [[0, -6], [-13, 8], [-26, 22], [-20, 37], [4, 42], [30, 41], [45, 29], [42, 12], [53, 0], [68, -7]], N = 90, pt = [];
        for (let i = 0; i <= N; i++) { const q = i / N * (K.length - 1), j = Math.min(K.length - 2, Math.floor(q)), t = q - j, [a, b, e, g] = [K[Math.max(0, j - 1)], K[j], K[j + 1], K[Math.min(K.length - 1, j + 2)]], cr = n => .5 * (2 * b[n] + (e[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * e[n] - g[n]) * t * t + (3 * b[n] - a[n] - 3 * e[n] + g[n]) * t * t * t); pt.push([cr(0), cr(1), seahorse ? 2.4 + 11.5 * Math.pow(Math.max(0, Math.cos((i / N - .16) * 1.75)), 1.7) : 10.5 * (1 - Math.pow(i / N, 2.2) * .86)]); }
        const side = (i, k) => { const p = pt[i], a = pt[Math.max(0, i - 1)], b = pt[Math.min(N, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - (b[1] - a[1]) / l * p[2] * k, p[1] + (b[0] - a[0]) / l * p[2] * k, (b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
        if (seahorse) { poly([[-6, 2], [-30, -4], [-25, 5], [-34, 11], [-25, 15], [-28, 25], [-5, 22]]); fs(s.dorsal || s.belly || shade(skin, 1.3)); c.lineWidth = 1.4; for (const [x, y] of [[-25, 5], [-25, 15]]) { c.beginPath(); c.moveTo(-6, 12); c.lineTo(x, y); c.stroke(); } c.lineWidth = 2.4; }
        const mane = seahorse ? s.spikes && skin : s.mane || s.dorsal;
        if (mane) for (let i = 3; i < N - 4; i += 5) { const [x, y, tx, ty] = side(i, .8), h = (s.mane ? 11 : 8) * (1 - i / N * .5); poly([[x - tx * 5, y - ty * 5], [x + tx * 5, y + ty * 5], [x + tx * 6 - ty * h, y + ty * 6 + tx * h]]); fs(mane); }
        if (s.tuft || s.mane) { const e = pt[N]; for (const a of [-.9, -.35, .2]) { c.beginPath(); c.ellipse(e[0] + Math.cos(a) * 7, e[1] + Math.sin(a) * 7, 8, 3.6, a, 0, 7); fs(s.tuft || s.mane); } }
        c.fillStyle = INK; for (const [x, y, w] of pt) { circ(x, y, w + 2.2); c.fill(); }
        c.fillStyle = vis(skin); for (const [x, y, w] of pt) { circ(x, y, w); c.fill(); }
        c.lineCap = 'butt'; c.strokeStyle = s.belly || shade(skin, 1.3); for (let i = 0; i < N; i += 1) { const [x, y] = side(i, -.5), [u, v] = side(i + 1, -.5); c.lineWidth = pt[i][2] * .75; c.beginPath(); c.moveTo(x, y); c.lineTo(u + (u - x) * .4, v + (v - y) * .4); c.stroke(); }
        c.lineCap = 'round'; c.lineWidth = 1.1; c.strokeStyle = shade(skin, .6); for (let i = 4; i < N - 6; i += 5) { const a = side(i, -.15), b = side(i, -.86); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
        if (s.orb) { circ(-29, 27, 4.6); fs(s.orb); circ(56, -2, 4); fs(s.orb); }
        c.strokeStyle = INK; c.lineWidth = 2.4;
      }
      // A great reptile's tail, thick at the hips and tapering out behind, with small plates along the top.
      const many = dragon && !serpent && s.tentacles > 1 ? s.tentacles : 0;
      // A body that trails off into long tentacles instead of legs and a tail: face=dragon tentacles=<how many>.
      for (let k = 0; k < many; k++) {
        const i = (k * 2 + (k * 2 >= many ? 1 - many % 2 : 0)) % many, q = many > 1 ? i / (many - 1) * 2 - 1 : 0, L = 30 + 44 * Math.abs(q), d = q < 0 ? -1 : 1, lift = i % 2 ? 30 : 15, N = 12, pts = [];
        for (let j = 0; j <= N; j++) { const t = j / N; pts.push([q * 15 + d * L * t, 36 + 22 * Math.sin(Math.min(1, t * 1.25) * Math.PI / 2) - lift * Math.max(0, t - .55) ** 1.4 * 2.6, 7.2 * (1 - t) + 1.3]); }
        const up = [], low = []; pts.forEach(([x, y, w], j) => { const a = pts[Math.max(0, j - 1)], b = pts[Math.min(N, j + 1)], n = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2; up.push([x - Math.cos(n) * w, y - Math.sin(n) * w]); low.unshift([x + Math.cos(n) * w, y + Math.sin(n) * w]); });
        poly([...up, ...low]); fs(shade(skin, i % 2 ? .8 : .95));
      }
      if (lizard || dragon && !serpent && !many) {
        const u = -bw;
        if (s.dorsal) for (const [x, y, z, a] of [[-1, 13, .72, -52], [-13, 22, .62, -34], [-25, 31, .5, -22], [-37, 35, .38, -12]]) plate(u + x, y, z, a);
        c.beginPath(); c.moveTo(u + 12, 16); c.bezierCurveTo(u - 6, 22, u - 16, 38, u - 36, 37); c.quadraticCurveTo(u - 50, 36, u - 54, 22); c.quadraticCurveTo(u - 60, 44, u - 38, 48); c.bezierCurveTo(u - 14, 52, u + 2, 48, u + 16, 42); c.closePath(); fs(shade(skin, .92));
        if (s.tailFire) { for (const [k, col] of [[1, s.tailFire], [.55, '#fff3b0']]) { c.beginPath(); c.moveTo(u - 54 - 8 * k, 24); c.quadraticCurveTo(u - 54 - 12 * k, 24 - 16 * k, u - 54 + 2, 24 - 27 * k); c.quadraticCurveTo(u - 54 + 12 * k, 24 - 10 * k, u - 54 + 7 * k, 25); c.quadraticCurveTo(u - 54, 24 + 7 * k, u - 54 - 8 * k, 24); c.closePath(); if (k === 1) fs(col); else { c.fillStyle = col; c.fill(); } } }
        else if (dragon && !s.soft) { poly([[u - 54, 6], [u - 63, 21], [u - 54, 25], [u - 46, 20]]); fs(s.dorsal || shade(skin, .7)); }
        c.lineWidth = 1.2; for (const [x, y] of [[-10, 38], [-20, 42], [-31, 43]]) { c.beginPath(); c.moveTo(u + x, y - 4); c.quadraticCurveTo(u + x - 4, y, u + x - 1, y + 5); c.stroke(); } c.lineWidth = 2.4;
      }
      // A runner's long stiff tail with dark bands (XLR8), or an insect's tail that ends in a blade (Stinkfly).
      else if (s.tailBands || s.stinger) {
        const T = [[-bw + 4, 36, 7.5], [-bw - 14, 36, 6.4], [-bw - 27, 30, 5.2], [-bw - 38, 20, 4], [-bw - 46, 8, 2.4]];
        poly([...T.map(([x, y, w]) => [x + w * .35, y - w]), ...T.slice().reverse().map(([x, y, w]) => [x - w * .35, y + w])]); fs(skin);
        if (s.tailBands) for (let i = 1; i < 4; i++) { const [x, y, w] = T[i], [x2, y2] = T[i + 1], a = Math.atan2(y2 - y, x2 - x); c.save(); c.translate(x, y); c.rotate(a); rr(-2.6, -w, 5.2, w * 2, 1.5); c.fillStyle = s.tailBands; c.fill(); c.restore(); }
        if (s.stinger) { poly([[-bw - 41, 13], [-bw - 62, -4], [-bw - 51, -22], [-bw - 47, -3]]); fs(s.stinger); }
      }
      else if (s.tail) { c.beginPath(); c.moveTo(bw - 3, 34); c.quadraticCurveTo(bw + 22, 38, bw + 18, 20); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3.2; c.strokeStyle = skin; c.stroke(); c.strokeStyle = INK; c.lineWidth = 2.4; }
      // A fan of big fox tails behind everything, dark at the tips: tails=9.
      if (s.tails) for (let i = 0; i < s.tails; i++) {
        const k = s.tails > 1 ? i / (s.tails - 1) : .5, a = (-172 + 164 * k) * RAD, bend = (k - .5) * .8, L = 92 - 34 * Math.abs(k - .5), at = (q, w) => { const b = a + bend * q, n = b + Math.PI / 2; return [Math.cos(b) * L * q + Math.cos(n) * w, 32 + Math.sin(b) * L * q + Math.sin(n) * w]; };
        const tip = at(1.06, 0), body = at(0, 3), other = at(0, -3), cp = at(.62, 13), cq = at(.62, -13);
        c.beginPath(); c.moveTo(...body); c.quadraticCurveTo(...cp, ...tip); c.quadraticCurveTo(...cq, ...other); c.closePath(); fs(shade(skin, i % 2 ? .9 : 1));
        c.beginPath(); c.moveTo(...at(.8, 5.6)); c.quadraticCurveTo(...at(.92, 4.4), ...tip); c.quadraticCurveTo(...at(.92, -4.4), ...at(.8, -5.6)); c.closePath(); c.fillStyle = s.earTip || shade(skin, .6); c.fill();
      }
      // Jagged plates down the back, glowing at the edges: dorsal=<colour>.
      if (s.dorsal) for (const [x, y, z, a] of serpent ? [] : dragon ? [[-bw + 1, 2, .6, -58], [-23, -10, .7, -52], [-21, -26, .6, -62]] : lizard ? [[-15, -38, .7, -28], [-bw - 1, -4, 1, -58], [-23, -22, 1.15, -46]] : [[-31, 14, .72, -58], [31, 14, .72, 58], [-26, -14, .95, -40], [26, -14, .95, 40], [-13, -34, 1.1, -16], [13, -34, 1.1, 16], [0, -38, 1.3, 0]]) plate(x, y, z, a);
      if (s.tentacles && !many) for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 6, 38); c.quadraticCurveTo(i * 9 + 4, 48, i * 10, 54); c.lineWidth = 6; c.stroke(); c.lineWidth = 3.4; c.strokeStyle = skin; c.stroke(); c.strokeStyle = INK; c.lineWidth = 2.4; }
      if (s.shell) { c.beginPath(); c.ellipse(0, 26, bw + 7, 20, 0, 0, 7); fs(s.shellCol || shade(skin, .6)); }
      // shell=2: a great domed shell that rises behind the head, ringed with plates and flecked with stars.
      if (s.shell > 1) {
        const dome = s.shellCol || shade(skin, .6);
        c.beginPath(); c.ellipse(0, 4, bw + 29, 45, 0, 0, 7); fs(shade(dome, .75)); c.beginPath(); c.ellipse(0, 2, bw + 23, 39, 0, 0, 7); fs(dome);
        for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.beginPath(); c.moveTo(Math.cos(a) * (bw + 23), 2 + Math.sin(a) * 39); c.lineTo(Math.cos(a) * (bw + 13), 2 + Math.sin(a) * 29); c.lineWidth = 1.6; c.stroke(); circ(Math.cos(a + .26) * (bw + 18), 2 + Math.sin(a + .26) * 34, i % 3 ? 1.2 : 2); c.fillStyle = '#fff6d0'; c.fill(); }
        c.lineWidth = 2.4;
      }
      // legs, arms, torso
      const legs = s.legs || (s.bare || s.species !== 'human' ? skin : shade(s.outfit, .62));
      const boots = s.boots || (s.species === 'human' ? INK : shade(skin, .75)), hands = s.gloves || (s.claws && s.species === 'creature' ? shade(skin, .8) : skin);
      if (P) { if (!s.tentacles && !s.ghostly && !serpent) { drawLimb(joints.lb, 9, legs, boots, true); drawLimb(joints.lf, 9, legs, boots, true); } }
      else if (!s.tentacles && !s.ghostly && !serpent) for (const d of [-1, 1]) { rr(d * (bw * .5) - 5.5, 36, 11, 13, 4); fs(legs); rr(d * (bw * .5) - 7, 45, 14, 6, 3); fs(s.boots || (s.species === 'human' ? INK : shade(skin, .75))); }
      if (lizard || dragon && !serpent && !many) {
        if (!P) for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * bw * .62, 35, 10.5, 11, d * -.2, 0, 7); fs(skin); }
        if (!P) for (const d of [-1, 1]) for (let i = -1; i <= 1; i++) { const x = d * (bw * .5) + i * 4.6; poly([[x - 2, 48], [x + 2, 48], [x, 53]]); c.fillStyle = '#f2ecd8'; c.fill(); c.lineWidth = 1; c.stroke(); c.lineWidth = 2.4; }
      }
      // A full-length gown that hides the feet: gown=1 with robe=<colour>.
      if (s.robe && s.gown) { c.beginPath(); c.moveTo(-bw + 2, 24); c.quadraticCurveTo(-bw - 5, 38, -bw - 14, 54); c.quadraticCurveTo(0, 60, bw + 14, 54); c.quadraticCurveTo(bw + 5, 38, bw - 2, 24); c.closePath(); fs(s.robe); c.strokeStyle = shade(vis(s.robe), .72); c.lineWidth = 1.8; for (const x of [-.55, 0, .55]) { c.beginPath(); c.moveTo(x * bw * .8, 38); c.lineTo(x * (bw + 13), 54); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 2.4; }
      else if (s.robe) { poly([[-bw + 1, 28], [bw - 1, 28], [bw + 5, 50], [-bw - 5, 50]]); fs(s.robe); poly([[-4, 34], [4, 34], [7, 50], [-7, 50]]); c.fillStyle = s.belt || shade(vis(s.robe), 1.4); c.fill(); }
      const sleeve = s.sleeves || (s.bare || s.sleeveless || s.species !== 'human' ? skin : s.outfit);
      if (s.arms4 > 1) for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * (bw + 9), 33, 6.6, 14, d * -.95, 0, 7); fs(sleeve); circ(d * (bw + 20), 41, 5.6); fs(s.gloves || skin); } // a full second pair, held out low (Four Arms)
      else if (s.arms4) for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * (bw + 5), 30, 5.5 * Math.min(1.25, s.bulk), 10, d * -.5, 0, 7); fs(sleeve); circ(d * (bw + 10), 38, 4.4); fs(s.gloves || skin); }
      if (seahorse || serpent && s.noArms) { /* a water serpent has none */ }
      else if (P) { drawLimb(joints.ab, 7.5 * Math.min(1.25, s.bulk), sleeve, hands); nearArm = () => drawLimb(joints.af, 7.5 * Math.min(1.25, s.bulk), sleeve, hands); } // the near arm goes over the head, last
      else for (const d of s.prop === 'cobra' ? [-1] : [-1, 1]) { c.beginPath(); c.ellipse(d * (bw + 4), 22, 5.5 * Math.min(1.25, s.bulk), 12, d * -.18, 0, 7); fs(sleeve); circ(d * (bw + 6), 33, 4.6); fs(s.gloves || (s.claws && s.species === 'creature' ? shade(skin, .8) : skin)); }
      // A chunky watch on the left wrist: watch=<light>.
      const watch = (x, y, a) => { c.save(); c.translate(x, y); c.rotate(a); rr(-6.4, -3.6, 12.8, 7.2, 2.4); fs('#23262c'); circ(0, 0, 4.6); fs('#8d95a2'); circ(0, 0, 2.7); c.fillStyle = s.watch; c.fill(); c.restore(); };
      if (s.watch && !P) watch(bw + 6, 27, -.18);
      if (s.watch && P) { const arm = nearArm; nearArm = () => { arm(); const j = joints.af; watch(lerp0(j[2], j[4], .62), lerp0(j[3], j[5], .62), Math.atan2(j[5] - j[3], j[4] - j[2]) + Math.PI / 2); }; }
      // Wide bell sleeves that open towards the hand: bell=1.
      if (s.bell && !P) for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * (bw - 4), 11); c.quadraticCurveTo(d * (bw + 11), 14, d * (bw + 15), 35); c.quadraticCurveTo(d * (bw + 7), 42, d * (bw - 3), 35); c.closePath(); fs(sleeve); if (d < 0 || !s.moon) { circ(d * (bw + 8), 38, 4.4); fs(hands); } }
      if (s.claws && s.species === 'human' && !P) for (const d of [-1, 1]) for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(d * (bw + 6) + i * 2.2, 36); c.lineTo(d * (bw + 7) + i * 2.6, 47); c.strokeStyle = '#d8dee8'; c.lineWidth = 1.6; c.stroke(); c.strokeStyle = INK; c.lineWidth = 2.4; }
      if (s.ghostly) { c.beginPath(); c.moveTo(-bw, 12); c.lineTo(bw, 12); c.lineTo(bw + 3, 50); c.lineTo(bw / 2, 44); c.lineTo(0, 50); c.lineTo(-bw / 2, 44); c.lineTo(-bw - 3, 50); c.closePath(); fs(s.outfit); }
      else if (serpent) { /* the coil is the body */ }
      else if (lizard || dragon) { // sloping shoulders, wide hips
        c.beginPath(); c.moveTo(-15, 2); c.quadraticCurveTo(-bw, 8, -bw - 1, 27); c.quadraticCurveTo(-bw - 1, 42, -bw + 11, 42); c.lineTo(bw - 11, 42); c.quadraticCurveTo(bw + 1, 42, bw + 1, 27); c.quadraticCurveTo(bw, 8, 15, 2); c.closePath(); fs(skin); }
      else { rr(-bw, 9, bw * 2, 30, 8); fs(s.bare ? skin : s.outfit); }
      if (s.bare && s.species === 'human') { rr(-bw, 30, bw * 2, 9, 4); fs(s.outfit); }
      if (s.chest && !s.ghostly) { rr(-bw + 3.5, 12, bw * 2 - 7, 13, 4); fs(s.chest); }
      if (s.belt && !s.ghostly) { rr(-bw, 31, bw * 2, 5.5, 2); fs(s.belt); }
      // Banded belly scales of a reptile, or a turtle's plated underside.
      if (serpent) { /* drawn with the coil */ }
      else if (lizard || dragon || s.face === 'turtle') {
        const w = bw * .6, t = s.face === 'turtle' ? 12 : 4, b = s.face === 'turtle' ? 37 : 40;
        c.beginPath(); c.moveTo(-w * .7, t); c.quadraticCurveTo(-w * 1.25, (t + b) / 2, -w * .7, b); c.lineTo(w * .7, b); c.quadraticCurveTo(w * 1.25, (t + b) / 2, w * .7, t); c.closePath(); c.fillStyle = s.belly || shade(skin, 1.22); c.fill();
        c.lineWidth = 1.3; c.strokeStyle = shade(skin, .7); for (let y = t + 7; y < b - 2; y += 7) { c.beginPath(); c.moveTo(-w * .85, y); c.quadraticCurveTo(0, y + 3, w * .85, y); c.stroke(); } if (s.face === 'turtle') { c.beginPath(); c.moveTo(0, t); c.lineTo(0, b); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 2.4;
      }
      else if (s.species === 'creature' && !s.shell && (s.bare || s.outfit === s.skin) && !s.starry && !s.circuit) { // clothes cover it, whatever its colour
        c.beginPath(); c.ellipse(0, 27, bw * .62, 9.5, 0, 0, 7); c.fillStyle = s.belly || shade(skin, 1.22); c.fill(); }
      // A broad stripe straight down the front of a shirt or suit: placket=<colour>.
      if (s.placket) { rr(-4.5, 10, 9, 28, 1); c.fillStyle = vis(s.placket); c.fill(); }
      // Cut faces of a crystal body.
      if (s.facets) { c.strokeStyle = s.facets; c.lineWidth = 1.7; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 4, 11); c.lineTo(d * (bw - 5), 20); c.lineTo(d * 6, 31); c.moveTo(d * (bw - 5), 20); c.lineTo(d * (bw - 1), 33); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 2.4; }
      // Dark lines that run down a pale body (Ghostfreak).
      if (s.seams) { c.strokeStyle = s.seams; c.lineWidth = 2.6; for (const [x, b] of [[-.62, -3], [-.2, 3], [.26, -3], [.66, 3]]) { c.beginPath(); c.moveTo(x * bw, 11); c.quadraticCurveTo(x * bw + b, 24, x * bw * 1.15, 42); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 2.4; }
      // Glowing circuit lines (Upgrade).
      if (s.circuit) { c.strokeStyle = s.circuit; c.lineWidth = 2; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 4, 23); c.lineTo(d * 8, 27); c.lineTo(d * 8, 37); c.moveTo(d * 5, 16); c.lineTo(d * (bw - 5), 16); c.lineTo(d * (bw - 2), 20); c.moveTo(d * 11, 16); c.lineTo(d * 11, 11); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 2.4; }
      // A night sky inside the body (Alien X): starry=<star colour>.
      if (s.starry) { c.fillStyle = s.starry; for (const [x, y, r] of [[-.8, 13, 1.1], [-.45, 30, 1.7], [-.7, 23, .8], [-.15, 35, 1], [.25, 29, 1.2], [.5, 14, 1.6], [.78, 25, 1], [.55, 35, .9], [-.3, 12, .8], [.86, 33, 1.3], [-.9, 34, 1]]) { circ(x * bw, y, r); c.fill(); } if (!P) for (const d of [-1, 1]) for (const [x, y, r] of [[bw + 3, 16, 1], [bw + 6, 24, 1.3], [bw * .5 - 2, 41, 1.1], [bw * .5 + 3, 45, .8]]) { circ(d * x, y, r); c.fill(); } }
      // A round device set in the chest: badge=<light>. Our own plain disc.
      if (s.badge) { circ(0, 18.5, 6); fs('#3a3f46'); circ(0, 18.5, 3.6); c.fillStyle = s.badge; c.fill(); }
      if (s.crackCol) { c.strokeStyle = s.crackCol; c.lineWidth = 2; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * (bw - 2), 14); c.lineTo(d * (bw - 7), 18); c.lineTo(d * (bw - 4), 24); c.lineTo(d * (bw - 9), 30); c.lineTo(d * (bw - 5), 36); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 2.4; }
      if (s.stripe) { c.beginPath(); c.moveTo(-bw + 3, 12); c.lineTo(bw - 6, 30); c.strokeStyle = s.stripe; c.lineWidth = 4; c.stroke(); c.strokeStyle = INK; c.lineWidth = 2.4; }
      if (!s.bare && s.emblem === 'spider') { c.strokeStyle = s.accent; c.lineWidth = 1.5; for (const d of [-1, 1]) for (const [dy, ex, ey2] of [[-2, 8, -7], [-1, 9, -2], [1, 9, 3], [2, 7, 8]]) { c.beginPath(); c.moveTo(0, 21 + dy); c.quadraticCurveTo(d * ex * .6, 21 + dy + ey2 * .2, d * ex, 21 + ey2); c.stroke(); } c.fillStyle = s.accent; c.beginPath(); c.ellipse(0, 23, 2.6, 4.2, 0, 0, 7); c.fill(); circ(0, 17.5, 2); c.fill(); c.strokeStyle = INK; c.lineWidth = 2.4; }
      else if (!s.bare && s.emblem) { c.fillStyle = s.accent; if (s.emblem === 'circle') { circ(0, 22, 5); c.fill(); } else if (s.emblem === 'diamond') { poly([[0, 15], [6, 22], [0, 29], [-6, 22]]); c.fill(); } else if (s.emblem === 'star') { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 2.8 : 6.5; c.lineTo(Math.cos(a) * r, 22 + Math.sin(a) * r); } c.fill(); } else if (s.emblem === 'bolt') { poly([[2, 14], [-5, 23], [0, 23], [-2, 31], [5, 21], [0, 21]]); c.fill(); } else if (s.emblem === 'stripe') c.fillRect(-bw + 1.5, 20, bw * 2 - 3, 4); }
      if (s.number) { c.fillStyle = s.accent; c.font = '800 13px system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(s.number), 0, 24); }
      if (s.scarf) { rr(-bw + 2, 7, bw * 2 - 4, 6, 3); fs(s.scarf[0]); rr(3, 10, 6, 15, 2); fs(s.scarf[0]); c.fillStyle = s.scarf[1]; c.fillRect(3.5, 15, 5, 3); c.fillRect(3.5, 21, 5, 3); }
      // An open robe front: a pale undershirt between two lapels.
      if (s.lapels) { poly([[-11, 9], [11, 9], [0, 31]]); fs(s.lapels); }
      // Tall shoulder pieces that sweep out and curl up to a point.
      if (s.shoulders) for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * (bw - 7), 9); c.quadraticCurveTo(d * (bw + 14), 14, d * (bw + 23), -7); c.quadraticCurveTo(d * (bw + 27), 14, d * (bw + 10), 22); c.quadraticCurveTo(d * (bw - 2), 22, d * (bw - 7), 9); c.closePath(); fs(s.shoulders); }
      // A ragged fur mantle: a ring of tufts from shoulder to shoulder.
      if (s.fur) { const n = 7, w = bw + 7; c.beginPath(); c.moveTo(-w + 5, 6); c.lineTo(-w, 12); for (let i = 0; i < n; i++) { const a = -w + i * 2 * w / n, b = a + 2 * w / n, dip = 5 * (1 - Math.abs((a + b) / 2) / w); c.lineTo((a + b) / 2, 20 + dip); c.lineTo(b, i < n - 1 ? 14 + dip : 12); } c.lineTo(w - 5, 6); c.closePath(); fs(s.fur); }
      // A stiff collar of long points that stands out past both shoulders: ruff=<colour>.
      if (s.ruff) { rr(-9, 2, 18, 12, 3); fs(s.chest || shade(s.outfit, .6)); }
      if (s.ruff) for (const d of [-1, 1]) { poly([[d * 7, 9], [d * (bw - 5), 19], [d * (bw + 5), 15], [d * (bw + 17), 17], [d * (bw + 13), 9], [d * (bw + 25), 6], [d * (bw + 17), 1], [d * (bw + 25), -7], [d * (bw + 13), -6], [d * 9, 2]]); fs(s.ruff); }
      if (s.collar) { poly([[-12, 8], [-6, 15], [0, 9], [6, 15], [12, 8]]); fs(s.collar); }
    // The hoverbike, side on, nose to the right, under the rider. rideCol=<body> rideTrim=<seat and fins> rideGlow=<lights>
    if (ride) {
      const col = s.rideCol || '#e0b02e', tr = s.rideTrim || '#3a3f4c', lit = s.rideGlow || '#5dffe0';
      for (const x of [-34, 36]) { const g = c.createRadialGradient(x, 62, 1, x, 62, 20); g.addColorStop(0, lit + 'cc'); g.addColorStop(1, lit + '00'); c.save(); c.scale(1, 1); c.fillStyle = g; c.beginPath(); c.ellipse(x, 62, 20, 7, 0, 0, 7); c.fill(); c.restore(); }
      poly([[-57, 36], [-84, 42], [-57, 49]]); c.fillStyle = '#ff8a2a'; c.fill(); poly([[-57, 39], [-72, 42], [-57, 46]]); c.fillStyle = '#fff3b0'; c.fill();
      poly([[-52, 33], [-62, 14], [-44, 20], [-34, 33]]); fs(tr); // tail fin
      rr(-60, 33, 18, 18, 4); fs('#8d95a2'); // engine
      c.beginPath(); c.moveTo(-50, 33); c.quadraticCurveTo(-30, 27, -12, 33); c.lineTo(14, 33); c.quadraticCurveTo(28, 20, 38, 20); c.quadraticCurveTo(58, 27, 74, 46); c.quadraticCurveTo(50, 53, 20, 52); c.lineTo(-44, 52); c.quadraticCurveTo(-54, 44, -50, 33); c.closePath(); fs(col);
      rr(-26, 29, 42, 7, 3.5); fs(tr); // seat
      c.beginPath(); c.moveTo(34, 22); c.lineTo(28, 10); c.lineTo(20, 9); c.lineWidth = 6.5; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#8d95a2'; c.stroke(); c.strokeStyle = INK; c.lineWidth = 2.4; // handlebar
      poly([[38, 20], [47, 11], [54, 27]]); fs(lit); // windscreen
      poly([[-38, 41], [44, 41], [54, 45], [-34, 46]]); c.fillStyle = vis(tr); c.fill(); circ(63, 42, 4.5); fs(lit);
      for (const x of [-34, 36]) { c.beginPath(); c.ellipse(x, 54, 14, 5, 0, 0, 7); fs(tr); c.beginPath(); c.ellipse(x, 56, 9, 2.2, 0, 0, 7); c.fillStyle = lit; c.fill(); }
      // the near leg, over the side
      poly([[2, 31], [14, 31], [17, 45], [6, 45]]); fs(s.legs || shade(s.outfit, .62)); rr(3, 43, 20, 7.5, 3); fs(s.boots || INK);
    }
      // what the figure carries (always in its left hand, the viewer's right)
      const px = bw + (s.prop === 'raycannon' ? 2 : 8), py = s.prop === 'raycannon' ? 27 : 31;
      // In a fighting pose it goes where the hand goes, turning with the forearm.
      const held = P && s.prop && (s.knife || !/^(shield|ball)$/.test(s.prop));
      if (held) { const j = joints.af; c.save(); c.translate(j[4], j[5]); c.rotate((P.af[1] + 45) * RAD * (/^(staff|spear|trident|cobra|bow|gun|raycannon)$/.test(s.prop) ? .45 : 1)); c.translate(s.prop === 'cobra' ? -43 : -px, s.prop === 'cobra' ? -23 : -py); }
      const stick = (x1, y1, x2, y2, col, w) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineWidth = w + 2.4; c.strokeStyle = INK; c.stroke(); c.lineWidth = w; c.strokeStyle = col; c.stroke(); c.strokeStyle = INK; c.lineWidth = 2.4; };
      // With a colour of its own it is a fighting staff: a dark iron rod with bright bands at both ends.
      if (s.prop === 'staff' && s.propCol && s.species !== 'human') { stick(px + 3, 50, px + 3, -30, '#3a2026', 4); stick(px + 3, 50, px + 3, 38, s.propCol, 4.6); stick(px + 3, -18, px + 3, -30, s.propCol, 4.6); }
      // A moon staff: an open crescent on a tall rod, with a small gem set under it. moon=<gem colour>, propCol=<metal>.
      else if (s.prop === 'staff' && s.moon) { const x = px + 10, y = -76, m = s.propCol || '#8d95a2'; stick(x, 52, x, -62, '#3a3038', 3); c.beginPath(); c.arc(x, y - 2, 15, -1, 4.14); c.quadraticCurveTo(x - 9, y + 5, x, y + 6); c.quadraticCurveTo(x + 9, y + 5, x + 8, y - 14.6); c.closePath(); fs(m); circ(x, y + 17, 4); fs(s.moon); if (!P) { circ(x, 33, 4.6); fs(hands); } }
      else if (s.prop === 'staff') { stick(px + 3, 48, px + 3, -22, '#8a5a30', 2.6); circ(px + 3, -25, 4.5); fs(AURA[s.aura] || '#bfe9ff'); }
      // A gold staff topped with a rearing cobra: wide hood, narrow head, glowing red eyes.
      if (s.prop === 'cobra') {
        const gold = s.propCol || '#d9a82e', sx = 43;
        // The arm reaches out so the hood clears the head and hat.
        if (!P) { c.beginPath(); c.moveTo(bw - 2, 13); c.lineTo(sx - 4, 17); c.lineTo(sx - 5, 29); c.lineTo(bw - 2, 24); c.closePath(); fs(sleeve); }
        stick(sx, 49, sx, -8, gold, 3.4);
        c.beginPath(); c.moveTo(sx - 3, 2); c.bezierCurveTo(sx - 15, -8, sx - 14, -30, sx, -31); c.bezierCurveTo(sx + 14, -30, sx + 15, -8, sx + 3, 2); c.closePath(); fs(gold);
        c.beginPath(); c.ellipse(sx, -12, 4.2, 11, 0, 0, 7); c.fillStyle = shade(gold, .7); c.fill();
        c.beginPath(); c.moveTo(sx - 7, -26); c.quadraticCurveTo(sx, -34, sx + 7, -26); c.quadraticCurveTo(sx + 6, -17, sx, -13); c.quadraticCurveTo(sx - 6, -17, sx - 7, -26); c.closePath(); fs(shade(gold, 1.15));
        c.fillStyle = '#e0251f'; for (const d of [-1, 1]) { poly([[sx + d * 1.2, -21.5], [sx + d * 5.4, -25], [sx + d * 4.6, -20.5]]); c.fill(); }
        circ(sx, 23, 5); fs(s.gloves || skin);
      }
      if (s.prop === 'wand') { stick(px, py, px + 11, py - 15, '#6a4a2a', 1.8); c.fillStyle = '#fff6c9'; circ(px + 12, py - 17, 2.6); c.fill(); }
      if (s.prop === 'saber') { stick(px, py + 2, px + 2, py - 4, '#8d8d95', 3); c.beginPath(); c.moveTo(px + 2, py - 5); c.lineTo(px + 9, py - 38); c.lineWidth = 7; c.strokeStyle = (s.saber || '#58b8ff') + '66'; c.stroke(); c.lineWidth = 3; c.strokeStyle = s.saber || '#58b8ff'; c.stroke(); c.lineWidth = 1.2; c.strokeStyle = '#fff'; c.stroke(); c.strokeStyle = INK; c.lineWidth = 2.4; }
      if (s.prop === 'sword') { stick(px + 1, py - 3, px + 8, py - 34, s.propCol ? vis(s.propCol) : '#d8dee8', 3); stick(px - 4, py - 5, px + 7, py - 2, '#8a6a2a', 2.4); }
      if (s.prop === 'knife' || s.knife) { stick(px + 1, py - 3, px + 5, py - 19, '#d8dee8', 3); stick(px - 3, py - 5, px + 5, py - 3, '#6a4a2a', 2.2); }
      if (s.prop === 'spear') { stick(px + 3, 48, px + 3, -24, '#8a5a30', 2.2); poly([[px + 3, -34], [px + 7, -23], [px - 1, -23]]); fs('#d8dee8'); }
      if (s.prop === 'trident') { stick(px + 3, 48, px + 3, -18, '#c9a22e', 2.4); for (const d of [-5, 0, 5]) stick(px + 3 + d, -18, px + 3 + d, -30, '#c9a22e', 2); stick(px - 2, -18, px + 8, -18, '#c9a22e', 2); }
      if (s.prop === 'hammer') { stick(px + 2, py + 6, px + 2, py - 22, '#8a5a30', 2.6); rr(px - 8, py - 33, 20, 12, 2); fs('#9aa0ab'); }
      if (s.prop === 'axe') { stick(px + 2, py + 8, px + 2, py - 26, '#8a5a30', 2.6); c.beginPath(); c.moveTo(px + 2, py - 26); c.quadraticCurveTo(px + 20, py - 28, px + 16, py - 12); c.lineTo(px + 2, py - 16); c.closePath(); fs('#b8c0c8'); }
      if (s.prop === 'bow') { c.beginPath(); c.arc(px - 2, py - 8, 19, -1.15, 1.15); c.lineWidth = 3; c.strokeStyle = '#8a5a30'; c.stroke(); c.lineWidth = 1; c.strokeStyle = '#eee'; c.beginPath(); c.moveTo(px + 5.8, py - 25.3); c.lineTo(px + 5.8, py + 9.3); c.stroke(); c.strokeStyle = INK; c.lineWidth = 2.4; }
      if (s.prop === 'whip') { c.beginPath(); c.moveTo(px, py); c.bezierCurveTo(px + 22, py - 30, px + 26, py + 10, px + 10, py + 16); c.lineWidth = 4.6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 2.2; c.strokeStyle = s.propCol || '#7a5230'; c.stroke(); c.strokeStyle = INK; c.lineWidth = 2.4; }
      if (s.prop === 'broom') { stick(px + 3, 30, px + 3, -36, '#8a5a30', 3); c.beginPath(); c.moveTo(px, 28); c.lineTo(px + 6, 28); c.quadraticCurveTo(px + 15, 40, px + 10, 52); c.lineTo(px - 4, 52); c.quadraticCurveTo(px - 9, 40, px, 28); c.closePath(); fs(s.propCol || '#c8a05a'); c.beginPath(); c.moveTo(px - 2, 34); c.lineTo(px + 8, 34); c.stroke(); }
      if (s.prop === 'guitar') { const g = s.propCol || '#c8763a'; stick(px - 2, py + 2, px + 15, py - 30, '#4a3222', 3); stick(px + 14, py - 29, px + 18, py - 36, g, 5); circ(px - 1, py - 3, 7); fs(g); circ(px - 7, py + 8, 10); fs(g); circ(px - 1, py - 3, 5.6); c.fillStyle = vis(g); c.fill(); circ(px - 4, py + 3, 3); c.fillStyle = INK; c.fill(); }
      if (s.prop === 'trumpet') { const g = s.propCol || '#e0b82e'; stick(px - 6, py + 3, px + 14, py - 13, g, 3); rr(px - 2, py - 10, 10, 9, 3); fs(g); poly([[px + 12, py - 14], [px + 18, py - 26], [px + 27, py - 15], [px + 15, py - 9]]); fs(g); }
      if (s.prop === 'sax') { const g = s.propCol || '#e0b82e'; for (const [w, col] of [[8.4, INK], [5, vis(g)]]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); c.moveTo(px - 5, py - 27); c.lineTo(px + 1, py - 24); c.lineTo(px + 1, py + 6); c.quadraticCurveTo(px + 3, py + 15, px + 12, py + 8); c.lineTo(px + 15, py - 3); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 2.4; poly([[px + 9, py - 3], [px + 11, py - 12], [px + 23, py - 9], [px + 19, py]]); fs(g); }
      if (s.prop === 'fish') { const g = s.propCol || '#7fb0c8'; c.beginPath(); c.moveTo(px - 2, py); c.quadraticCurveTo(px - 4, py - 20, px + 8, py - 30); c.quadraticCurveTo(px + 16, py - 14, px + 4, py); c.closePath(); fs(g); poly([[px + 1, py - 2], [px - 7, py + 10], [px + 9, py + 9]]); fs(g); circ(px + 7, py - 22, 1.9); c.fillStyle = '#fff'; c.fill(); }
      if (s.prop === 'harp') { const hx = px + 1, hy = py - 6; c.lineWidth = 1; c.strokeStyle = '#eee'; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(hx - 4 + i * 3.4, hy - 13 + i * .8); c.lineTo(hx - 4 + i * 3.4, hy + 13 - i * 4.4); c.stroke(); } for (const [w, col] of [[6, INK], [2.8, vis(s.propCol || '#e0b82e')]]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); c.moveTo(hx + 13, hy - 9); c.quadraticCurveTo(hx + 4, hy - 20, hx - 8, hy - 14); c.lineTo(hx - 8, hy + 16); c.lineTo(hx + 13, hy - 9); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 2.4; }
      if (s.prop === 'scythe') { stick(px + 3, 48, px + 3, -24, '#6a4a2a', 2.4); c.beginPath(); c.moveTo(px + 3, -24); c.quadraticCurveTo(px - 22, -30, px - 30, -10); c.quadraticCurveTo(px - 16, -20, px + 3, -17); c.closePath(); fs('#d8dee8'); }
      if (s.prop === 'club') { stick(px + 1, py + 6, px + 4, py - 8, s.propCol || '#8a5a30', 3.4); stick(px + 4, py - 10, px + 8, py - 30, s.propCol || '#8a5a30', 7.5); }
      if (s.prop === 'saber2') { stick(px, py + 4, px + 2, py - 6, '#8d8d95', 3); for (const d of [-1, 1]) { c.beginPath(); c.moveTo(px + 1 + d * 1, py - 1 + d * -5); c.lineTo(px + 1 + d * 7, py - 1 + d * -34); c.lineWidth = 7; c.strokeStyle = (s.saber || '#ff4b4b') + '66'; c.stroke(); c.lineWidth = 3; c.strokeStyle = s.saber || '#ff4b4b'; c.stroke(); } c.strokeStyle = INK; c.lineWidth = 2.4; }
      // A shoulder cannon as long as its owner: propCol=<casing> saber=<glow>.
      if (s.prop === 'raycannon') {
        const col = s.propCol || '#5a6478', lit = s.saber || '#5dffe0';
        poly([[px - 26, py - 13], [px - 14, py - 16], [px - 14, py + 1], [px - 26, py + 5]]); fs(shade(col, .7)); rr(px - 15, py - 18, 32, 18, 4); fs(col); rr(px - 2, py - 3, 5, 11, 2); fs(shade(col, .6));
        rr(px - 9, py - 25, 17, 6, 2.5); fs(shade(col, .7)); rr(px + 16, py - 15, 26, 12, 2); fs(shade(col, 1.25));
        for (const x of [20, 28, 36]) { rr(px + x, py - 18, 4.5, 18, 2); fs(lit); }
        poly([[px + 42, py - 17], [px + 53, py - 22], [px + 53, py + 4], [px + 42, py - 1]]); fs(col); c.beginPath(); c.ellipse(px + 53, py - 9, 4, 12.5, 0, 0, 7); fs(lit); c.beginPath(); c.ellipse(px + 53.5, py - 9, 1.8, 7, 0, 0, 7); c.fillStyle = '#fff'; c.fill();
        rr(px - 10, py - 13, 20, 5, 2); c.fillStyle = lit; c.fill(); if (!P) { circ(px + 1, py + 4, 5); fs(hands); }
      }
      if (s.prop === 'gun') { rr(px - 2, py - 6, 17, 5.5, 1.5); fs('#3a3a42'); rr(px - 1, py - 3, 5, 9, 1.5); fs('#3a3a42'); }
      if (held) c.restore();
      if (s.prop === 'shield') { if (P) { c.save(); c.translate(joints.ab[4] + bw + 7, joints.ab[5] - 26); } circ(-bw - 7, 26, 12); fs(s.accent === '#f4f4f4' ? '#b8c0c8' : s.accent); circ(-bw - 7, 26, 6.5); fs(s.outfit); if (P) c.restore(); }
      if (s.prop === 'ball' && !P) { circ(px + 2, py + 2, 8); fs('#e07a2c'); c.beginPath(); c.moveTo(px - 6, py + 2); c.lineTo(px + 10, py + 2); c.moveTo(px + 2, py - 6); c.lineTo(px + 2, py + 10); c.lineWidth = 1.2; c.stroke(); c.lineWidth = 2.4; }
    }

    // A toy's big head would hide every punch, so it is drawn a little smaller while fighting.
    if (P) { const w = 1 - .24 * joints.up; c.save(); c.translate(2 * joints.up, 9); c.scale(w, w); c.translate(0, -9); }
    // Tall plates of a giant's helmet, behind the head shell.
    if (s.headgear === 'helmet' && s.top) for (const t of String(s.top).split('+')) for (const [side, pts, trim] of TOPS[t] || []) for (const d of side ? [-1, 1] : [1]) { poly(pts.map(p => [p[0] * d, p[1]])); fs(trim ? s.trim || '#8d95a2' : s.helm); }
    // ears and horns sit behind the head
    const earCol = s.species === 'robot' ? '#6a7482' : skin;
    const ear = { human: () => { for (const d of [-1, 1]) { circ(d * 27, HY + 3, 5); fs(skin); } },
      elf: () => { for (const d of [-1, 1]) { poly([[d * 24, HY - 3], [d * 39, HY - 12], [d * 26, HY + 9]]); fs(skin); } },
      elfbig: () => { for (const d of [-1, 1]) { poly([[d * 22, HY - 2], [d * 50, HY - 6], [d * 25, HY + 11]]); fs(skin); } },
      trumpet: () => { for (const d of [-1, 1]) { rr(d * 26 - (d < 0 ? 9 : 0), HY - 16, 9, 8, 3); fs(skin); } },
      round: () => { for (const d of [-1, 1]) { circ(d * 20, HY - 23, 10); fs(skin); circ(d * 20, HY - 23, 5); c.fillStyle = shade(skin, 1.25); c.fill(); } },
      side: () => { for (const d of [-1, 1]) { circ(d * 29, HY - 2, 9); fs(skin); circ(d * 30, HY - 2, 5); c.fillStyle = s.earTip || shade(skin, 1.25); c.fill(); } },
      pointy: () => { for (const d of [-1, 1]) { poly([[d * 9, HY - 22], [d * 23, HY - 43], [d * 27, HY - 14]]); fs(skin); } },
      // Tall, thin cat ears that lean outward.
      tallcat: () => { for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 5, HY - 20); c.quadraticCurveTo(d * 9, HY - 46, d * 25, HY - 66); c.quadraticCurveTo(d * 32, HY - 40, d * 25, HY - 12); c.closePath(); fs(skin); c.beginPath(); c.moveTo(d * 13, HY - 24); c.quadraticCurveTo(d * 15, HY - 42, d * 23, HY - 54); c.quadraticCurveTo(d * 26, HY - 38, d * 21, HY - 21); c.closePath(); c.fillStyle = s.earTip || shade(skin, 1.35); c.fill(); } },
      long: () => { for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 13, HY - 40, 6.5, 21, d * .16, 0, 7); fs(skin); if (s.earTip) { c.beginPath(); c.ellipse(d * 15, HY - 54, 5, 7, d * .16, 0, 7); c.fillStyle = s.earTip; c.fill(); } } },
      floppy: () => { for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 27, HY - 2, 7, 15, d * .35, 0, 7); fs(shade(skin, .78)); } },
      bigfloppy: () => { for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 31, HY, 13, 19, d * .2, 0, 7); fs(shade(skin, .86)); } },
      horns: () => { for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 12, HY - 20); c.quadraticCurveTo(d * 30, HY - 30, d * 24, HY - 44); c.quadraticCurveTo(d * 18, HY - 32, d * 20, HY - 18); c.closePath(); fs('#e8e0c8'); } },
      fin: () => { for (const d of [-1, 1]) { poly([[d * 24, HY - 8], [d * 38, HY - 2], [d * 30, HY + 2], [d * 38, HY + 8], [d * 24, HY + 10]]); fs(shade(skin === TOY ? '#4aa8d8' : skin, .85)); } },
      antenna: () => { for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 10, HY - 22); c.lineTo(d * 15, HY - 38); c.stroke(); circ(d * 15, HY - 40, 3.2); fs(s.species === 'robot' ? '#ff6a5a' : earCol); } },
      // Eyes on stalks: two big ones and two small ones (Stinkfly). eyes=<colour>.
      stalks: () => { for (const [d, x, y, r] of [[-1, 11, 42, 4.6], [1, 11, 42, 4.6], [-1, 31, 34, 7.6], [1, 31, 34, 7.6]]) { c.lineWidth = r > 6 ? 7 : 5; c.beginPath(); c.moveTo(d * x * .55, HY - 15); c.quadraticCurveTo(d * x * .7, HY - y * .8, d * x, HY - y); c.strokeStyle = INK; c.stroke(); c.lineWidth = r > 6 ? 3.4 : 2; c.strokeStyle = vis(skin); c.stroke(); c.strokeStyle = INK; c.lineWidth = 2.2; circ(d * x, HY - y, r); fs(s.eyes || '#f08a2a'); circ(d * x + 1, HY - y, r * .42); c.fillStyle = INK; c.fill(); } c.lineWidth = bust ? 2 : 2.4; },
      frog: () => { for (const d of [-1, 1]) { circ(d * 13, HY - 21, 9.5); fs(skin); } },
      none: () => {} };
    (ear[s.ears] || ear.none)();
    // An anglerfish's light on a stalk over the forehead: lure=<light>.
    if (s.lure) { c.lineWidth = 5; c.beginPath(); c.moveTo(-4, HY - 24); c.bezierCurveTo(-10, HY - 52, 22, HY - 58, 25, HY - 36); c.stroke(); c.lineWidth = 2.2; c.strokeStyle = vis(skin); c.stroke(); c.strokeStyle = INK; c.lineWidth = 2; const g = c.createRadialGradient(25, HY - 32, 1, 25, HY - 32, 16); g.addColorStop(0, s.lure + 'cc'); g.addColorStop(1, s.lure + '00'); c.fillStyle = g; circ(25, HY - 32, 16); c.fill(); circ(25, HY - 32, 5); fs(s.lure); c.lineWidth = bust ? 2 : 2.4; }
    if (s.comb) { for (const d of [-6, 0, 6]) { circ(d, HY - 26, 5); fs('#d63a34'); } }
    // One big horn on the brow, curving back: horn=1.
    if (s.horn) { c.beginPath(); c.moveTo(-8, HY - 22); c.quadraticCurveTo(-6, HY - 46, 15, HY - 56); c.quadraticCurveTo(7, HY - 40, 9, HY - 22); c.closePath(); fs(s.hornCol || s.helm || '#e6dcc0'); }
    if (s.spikes && !seahorse) for (const d of [-16, -6, 6, 16]) { poly([[d - 4, HY - 20], [d, HY - 42 + Math.abs(d) * .5], [d + 4, HY - 20]]); fs(s.helm); }

    // Extra heads beside or around the main one (heads=2 a second head, 3 one on each side, 6 a cluster).
    for (const [dx, dy, r] of (HEADS[s.heads] || [])) {
      circ(dx, HY + dy, r); fs(skin); c.fillStyle = INK;
      for (const d of [-1, 1]) { circ(dx + d * r * .36, HY + dy, r * .15); c.fill(); }
      c.beginPath(); c.arc(dx, HY + dy + r * .28, r * .3, .3, 2.84); c.stroke();
    }

    // A great reptile's head from the side: heavy brow, long jaw hanging open, a row of teeth above and below.
    const lizardHead = () => {
      c.save(); c.translate(0, HY);
      c.beginPath(); c.moveTo(4, 5); c.lineTo(38, 6); c.lineTo(34, 17); c.lineTo(6, 18); c.closePath(); c.fillStyle = '#7a2230'; c.fill();
      c.beginPath(); c.moveTo(-2, 9); c.quadraticCurveTo(14, 17, 37, 13); c.quadraticCurveTo(39, 21, 29, 23); c.quadraticCurveTo(14, 27, 8, 34); c.lineTo(-14, 34); c.closePath(); fs(shade(skin, .9)); // lower jaw
      const teeth = (x0, x1, n, y, h) => { c.fillStyle = '#f6f2e4'; c.lineWidth = 1.1; for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * i / (n - 1), w = 2.2; poly([[x - w, y(x)], [x + w, y(x)], [x, y(x) + h]]); c.fill(); c.stroke(); } c.lineWidth = bust ? 2 : 2.4; };
      teeth(13, 33, 5, x => 15.2 - Math.abs(x - 22) * .06, -5);
      c.beginPath(); c.moveTo(-17, 32); c.quadraticCurveTo(-31, 6, -23, -12); c.quadraticCurveTo(-15, -26, 2, -24); c.quadraticCurveTo(11, -23, 15, -16); c.quadraticCurveTo(27, -15, 33, -13.5); c.quadraticCurveTo(43, -13, 43, -2); c.quadraticCurveTo(43, 6, 37, 6.5); c.quadraticCurveTo(20, 6, 6, 9); c.quadraticCurveTo(0, 14, 3, 22); c.lineTo(8, 34); c.closePath(); fs(skin); // skull and upper jaw
      teeth(14, 38, 6, x => 6.6 - (x - 14) * .02, 5.2);
      c.fillStyle = INK; c.beginPath(); c.ellipse(37, -7, 2, 1.4, -.5, 0, 7); c.fill();
      c.lineWidth = 1.3; c.strokeStyle = shade(skin, .62); for (const [x, y] of [[-17, -4], [-12, 6], [-18, 12], [-9, 17], [-5, -14], [23, -8]]) { c.beginPath(); c.arc(x, y, 3.4, .3, 2.6); c.stroke(); }
      c.strokeStyle = INK; c.lineWidth = bust ? 2 : 2.4;
      if (s.eyes) { c.beginPath(); c.ellipse(8, -7, 9, 7.5, 0, 0, 7); c.fillStyle = s.eyes + '55'; c.fill(); }
      c.beginPath(); c.ellipse(8.5, -7, 5, 4, .1, 0, 7); c.fillStyle = s.eyes || '#f2d24a'; c.fill(); c.lineWidth = 1.4; c.stroke(); c.beginPath(); c.ellipse(9.4, -7, 1.3, 3.4, 0, 0, 7); c.fillStyle = INK; c.fill();
      c.lineWidth = 4; c.beginPath(); c.moveTo(-1, -15); c.lineTo(15, -9.5); c.stroke(); // brow
      if (s.cracks) { c.lineWidth = 1.8; c.strokeStyle = s.crackCol || INK; c.beginPath(); c.moveTo(-20, -8); c.lineTo(-13, -1); c.lineTo(-18, 8); c.lineTo(-10, 14); c.lineTo(-13, 24); c.moveTo(18, -12); c.lineTo(22, -5); c.lineTo(18, 1); c.stroke(); }
      c.restore(); c.strokeStyle = INK; c.lineWidth = bust ? 2 : 2.4;
    };

    // horns=prow: an eyeless, domed head with one great horn that curves up and back from the brow, thin horns swept back from the cheeks,
    // hooked teeth round a blunt snout, and a jaw that hangs wide open with a curling tongue (the Dweller-in-Darkness).
    const prowHead = () => {
      const edge = bust ? 2 : 2.4, horn = s.hornCol || '#1c1a22', low = shade(skin, .82), hook = (x, y, a, l, w) => { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, -w); c.quadraticCurveTo(l * .7, -w, l, w * .9); c.quadraticCurveTo(l * .45, w * .5, 0, w); c.closePath(); c.fillStyle = '#e9dfca'; c.fill(); c.lineWidth = 1.1; c.stroke(); c.restore(); };
      const spike = (x0, y0, x1, y1, cx, cy, w, col) => { c.beginPath(); c.moveTo(x0, y0 - w); c.quadraticCurveTo(cx, cy - w * .6, x1, y1); c.quadraticCurveTo(cx, cy + w * .9, x0, y0 + w); c.closePath(); fs(col); };
      c.save(); c.translate(0, HY); c.lineWidth = edge;
      spike(-4, -8, -36, -25, -22, -9, 3.2, shade(horn, 1.25)); // the far cheek's horn
      // a thick neck, humped behind the skull
      c.beginPath(); c.moveTo(-15, 34); c.quadraticCurveTo(-33, 8, -19, -11); c.lineTo(2, 0); c.quadraticCurveTo(-3, 14, 12, 34); c.fillStyle = vis(skin); c.fill();
      c.beginPath(); c.moveTo(-15, 34); c.quadraticCurveTo(-33, 8, -19, -11); c.moveTo(0, 8); c.quadraticCurveTo(-1, 18, 12, 34); c.stroke();
      c.beginPath(); c.moveTo(-2, 11); c.quadraticCurveTo(-3, 21, 9, 32.8); c.lineTo(0, 32.8); c.quadraticCurveTo(-12, 20, -7, 9); c.closePath(); c.fillStyle = s.belly || shade(skin, 1.22); c.fill();
      // gullet, then the lower jaw hanging down with its own hooks
      c.beginPath(); c.moveTo(0, -2); c.lineTo(36, -1); c.quadraticCurveTo(27, 8, 30, 25); c.lineTo(20, 25); c.quadraticCurveTo(4, 18, 0, 6); c.closePath(); c.fillStyle = '#7a1630'; c.fill();
      c.beginPath(); c.moveTo(5, 2); c.quadraticCurveTo(13, 4, 14, 14); c.lineTo(8, 14); c.closePath(); c.fillStyle = '#3c0a18'; c.fill();
      for (const [w, cc] of [[9, INK], [5.6, '#d8507e']]) { c.lineWidth = w; c.strokeStyle = cc; c.beginPath(); c.moveTo(13, 13); c.bezierCurveTo(19, 3, 29, 7, 30, 15); c.bezierCurveTo(31, 22, 37, 24, 42, 18); c.stroke(); } c.strokeStyle = INK;
      for (const [x, y, a, l] of [[17, 19.5, -1.25, 7], [22.5, 23, -1.1, 7.5], [28.5, 26, -.9, 8]]) hook(x, y, a, l, 1.9);
      c.lineWidth = edge; c.beginPath(); c.moveTo(-9, 2); c.quadraticCurveTo(-7, 18, 12, 26); c.quadraticCurveTo(22, 32, 32, 29); c.quadraticCurveTo(34, 25, 29, 24); c.quadraticCurveTo(13, 20, 6, 3); c.closePath(); fs(low);
      for (const [x, y, a] of [[1, 22, 2.3], [11, 27, 2]]) { c.save(); c.translate(x, y); c.rotate(a); poly([[0, -2.6], [8, 0], [0, 2.6]]); fs(horn); c.restore(); }
      // hooks along the upper lip, the skull over them: a dome that slopes to a blunt snout, and no eyes
      for (const [x, y, a, l] of [[17, 1, 1.5, 6.5], [23, .5, 1.4, 7.5], [29, 0, 1.25, 8.5], [35, -1, 1, 9], [39, -4, .55, 9], [40, -8, .1, 8]]) hook(x, y, a, l, 2);
      c.lineWidth = edge; c.beginPath(); c.moveTo(-20, -4); c.quadraticCurveTo(-20, -21, -3, -24); c.quadraticCurveTo(12, -27, 21, -20); c.quadraticCurveTo(29, -16, 34, -13); c.quadraticCurveTo(44, -11, 41, -4); c.quadraticCurveTo(38, 2, 29, 1); c.quadraticCurveTo(16, -1, 8, 5); c.quadraticCurveTo(0, 11, -10, 8); c.quadraticCurveTo(-18, 5, -20, -4); c.closePath(); fs(skin);
      c.lineWidth = 1.5; c.strokeStyle = shade(skin, .6); for (const [x0, y0, x1, y1, x2, y2] of [[-14, -12, -4, -17, 6, -15], [-15, -6, -3, -11, 9, -8], [-12, 0, -2, -4, 7, -2], [19, -14, 27, -12, 32, -7]]) { c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x1, y1, x2, y2); c.stroke(); } c.strokeStyle = INK;
      c.lineWidth = edge; spike(-4, 1, -37, -7, -20, 7, 3.6, horn); spike(-7, 8, -27, 13, -17, 13, 2.6, horn);
      for (const [x, y, a] of [[-10, -21, -2.1], [-1, -24, -1.9], [29, -16, -1.2]]) { c.save(); c.translate(x, y); c.rotate(a); poly([[0, -3], [8, 0], [0, 3]]); fs(horn); c.restore(); }
      // the great horn, with a spur at its front edge
      c.beginPath(); c.moveTo(9, -22); c.quadraticCurveTo(15, -35, -2, -44); c.quadraticCurveTo(-12, -49, -24, -47); c.quadraticCurveTo(-5, -59, 12, -50); c.quadraticCurveTo(22, -44, 30, -35); c.quadraticCurveTo(23, -32, 22, -19); c.quadraticCurveTo(15, -17, 9, -22); c.closePath(); fs(horn);
      c.lineWidth = 1.5; c.strokeStyle = shade(vis(horn), 1.9); c.beginPath(); c.moveTo(-10, -50); c.quadraticCurveTo(13, -49, 18, -30); c.stroke();
      c.restore(); c.strokeStyle = INK; c.lineWidth = edge;
    };
    // A dragon's head from the side, on a long arched neck: a wedge of a skull, horns swept back, nostril ridge, spines behind the jaw.
    // soft = friendly (closed mouth, round eye, no teeth). horns= swept, antlers, small or none; whisk = long whiskers; mane = hair.
    const dragonHead = () => {
      const edge = bust ? 2 : 2.4, soft = s.soft, horn = s.hornCol || '#e8e0c8', kind = s.horns || (soft ? 'small' : 'swept');
      c.save(); c.translate(0, HY);
      const horns = back => {
        const o = back ? 7 : 0, col = back ? shade(horn[0] === '#' ? horn : '#e8e0c8', .75) : horn;
        if (kind === 'swept') { c.beginPath(); c.moveTo(-10 + o, -13 - o * .3); c.quadraticCurveTo(-22 + o, -22, -42 + o, -36); c.quadraticCurveTo(-30 + o, -14, -16 + o, -5); c.closePath(); fs(col); }
        if (kind === 'small') { c.beginPath(); c.moveTo(-9 + o, -15); c.quadraticCurveTo(-13 + o, -26, -22 + o, -32); c.quadraticCurveTo(-21 + o, -18, -16 + o, -9); c.closePath(); fs(col); }
        if (kind === 'antlers') for (const [w, cc] of [[6.4, INK], [3, col]]) { c.lineWidth = w; c.strokeStyle = cc; c.beginPath(); c.moveTo(-9 + o, -14); c.quadraticCurveTo(-14 + o, -28, -30 + o, -40); c.moveTo(-15 + o, -27); c.lineTo(-12 + o, -40); c.moveTo(-22 + o, -34); c.lineTo(-34 + o, -31); c.stroke(); c.strokeStyle = INK; c.lineWidth = edge; }
        if (kind === 'feelers') { for (const [w, cc] of [[5, INK], [2.2, skin]]) { c.lineWidth = w; c.strokeStyle = cc; c.beginPath(); c.moveTo(-4 + o, -16); c.quadraticCurveTo(-6 + o, -34, -20 + o, -36); c.stroke(); } c.strokeStyle = INK; c.lineWidth = edge; }
        if (kind === 'fins') { poly([[-10 + o, -10], [-17 + o, -34], [-23 + o, -22], [-33 + o, -24], [-29 + o, -13], [-37 + o, -8], [-16 + o, 2]]); fs(s.hornCol || '#f2f2ee'); }
      };
      horns(1);
      if (s.mane) for (const [x, y, a, l] of [[-8, -15, -2.5, 20], [-15, -7, -2.75, 24], [-18, 3, 3.1, 24], [-18, 13, 2.8, 23], [-14, 23, 2.55, 20]]) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(-5, -8); c.quadraticCurveTo(l * .7, -8, l, 1); c.quadraticCurveTo(l * .5, 9, -5, 8); c.closePath(); fs(s.mane); c.restore(); }
      // neck and lower jaw
      const foot = serpent ? 23 : 34;
      c.beginPath(); c.moveTo(-14, foot); c.quadraticCurveTo(-29, 10, -18, -8); c.lineTo(4, -4); c.quadraticCurveTo(-4, 12, 12, foot); c.fillStyle = vis(skin); c.fill();
      c.beginPath(); c.moveTo(-14, foot); c.quadraticCurveTo(-29, 10, -18, -8); c.moveTo(4, -4); c.quadraticCurveTo(-4, 12, 12, foot); c.stroke();
      if (!serpent) { c.beginPath(); c.moveTo(-1, 9); c.quadraticCurveTo(-3, 20, 9, foot - 1.2); c.lineTo(0, foot - 1.2); c.quadraticCurveTo(-11, 20, -6, 8); c.closePath(); c.fillStyle = s.belly || shade(skin, 1.22); c.fill(); }
      const teeth = (x0, x1, n, y, h) => { c.fillStyle = '#f6f2e4'; c.lineWidth = 1; for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * i / (n - 1), q = y(x); poly([[x - 2, q], [x + 2, q], [x + .6, q + h]]); c.fill(); c.stroke(); } c.lineWidth = edge; };
      if (!soft) {
        c.beginPath(); c.moveTo(2, 2); c.lineTo(40, 3); c.lineTo(34, 13); c.lineTo(4, 12); c.closePath(); c.fillStyle = '#7a2230'; c.fill();
        c.beginPath(); c.moveTo(-8, 5); c.quadraticCurveTo(10, 13, 37, 10); c.quadraticCurveTo(38, 16, 28, 17); c.quadraticCurveTo(8, 21, -8, 12); c.closePath(); fs(shade(skin, .88));
        teeth(14, 33, 4, () => 11.6, -4.4);
        for (const [x, y, a] of [[-10, 10, 2.6], [-13, 3, 2.95]]) { c.save(); c.translate(x, y); c.rotate(a); poly([[0, -4], [13, 0], [0, 4]]); fs(s.dorsal || horn); c.restore(); } // spines behind the jaw
      } else { c.beginPath(); c.moveTo(-8, 4); c.quadraticCurveTo(6, 17, 28, 11); c.quadraticCurveTo(35, 8, 32, 3); c.closePath(); fs(shade(skin, .92)); }
      // skull and upper jaw
      c.beginPath(); c.moveTo(-18, 2); c.quadraticCurveTo(-21, -14, -6, -18);
      if (soft) { c.quadraticCurveTo(8, -21, 15, -11); c.quadraticCurveTo(26, -10, 32, -7); c.quadraticCurveTo(38, -2, 33, 4); c.quadraticCurveTo(18, 9, 2, 5); }
      else { c.quadraticCurveTo(5, -20, 11, -13); c.lineTo(27, -9); c.quadraticCurveTo(32, -15, 36, -10); c.quadraticCurveTo(46, -7, 43, 1); c.quadraticCurveTo(42, 5, 38, 4); c.quadraticCurveTo(20, 2, 3, 5); }
      c.quadraticCurveTo(-4, 11, -11, 9); c.closePath(); fs(skin);
      if (!soft) teeth(12, 39, 6, x => 3.4 + (x > 36 ? .6 : 0), 5);
      c.fillStyle = INK; c.beginPath(); c.ellipse(soft ? 29 : 38, soft ? -3 : -6, 1.8, 1.2, -.5, 0, 7); c.fill();
      if (s.whisk) for (const [y, dx, dy] of [[-3, 24, -20], [0, 25, 14]]) for (const [w, cc] of [[4.2, INK], [1.8, s.whisk]]) { c.lineWidth = w; c.strokeStyle = cc; c.beginPath(); c.moveTo(soft ? 30 : 38, y); c.bezierCurveTo(38 + dx * .5, y + dy * .1, 34 + dx, y + dy, 38 + dx * 1.1, y + dy * 1.1); c.stroke(); }
      c.strokeStyle = INK; c.lineWidth = edge;
      // eye
      if (s.eyes && !soft) { c.beginPath(); c.ellipse(4, -7, 8, 6.4, 0, 0, 7); c.fillStyle = s.eyes + '55'; c.fill(); }
      if (soft) { c.beginPath(); c.ellipse(5, -7, 5, 6, 0, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 1.4; c.stroke(); c.beginPath(); c.ellipse(6.4, -6.6, 3.2, 4.4, 0, 0, 7); c.fillStyle = s.eyes || INK; c.fill(); c.beginPath(); c.ellipse(6.8, -6.4, 1.6, 2.7, 0, 0, 7); c.fillStyle = INK; c.fill(); c.fillStyle = '#fff'; circ(5.4, -8.6, 1.2); c.fill(); }
      else { c.beginPath(); c.ellipse(4.6, -7, 4.6, 3.5, .15, 0, 7); c.fillStyle = s.eyes || '#f2d24a'; c.fill(); c.lineWidth = 1.3; c.stroke(); c.beginPath(); c.ellipse(5.4, -7, 1.1, 3, 0, 0, 7); c.fillStyle = INK; c.fill(); c.lineWidth = 3.4; c.beginPath(); c.moveTo(-4, -14); c.lineTo(11, -9.4); c.stroke(); }
      if (s.brow) { c.beginPath(); c.moveTo(-5, -11); c.quadraticCurveTo(3, -22, 14, -15); c.quadraticCurveTo(8, -12, 4, -11); c.closePath(); c.lineWidth = 1.6; fs(s.brow); }
      if (kind === 'fins' && s.orb) { poly([[7, -15], [9, -29], [14, -12]]); fs('#f2f2ee'); }
      c.lineWidth = edge; horns(0); c.restore(); c.strokeStyle = INK; c.lineWidth = edge;
    };

    // A seahorse's head from the side: round, tipped down a little, with a long tube of a snout and a crown of fins.
    const seahorseHead = () => {
      c.save(); c.translate(-2, HY + 4); c.lineWidth = bust ? 2 : 2.4;
      const fin = s.dorsal || s.belly || shade(skin, 1.3);
      poly(s.spikes ? [[4, -16], [6, -38], [-5, -24], [-14, -40], [-15, -22], [-33, -31], [-24, -14], [-41, -9], [-25, -3], [-36, 10], [-14, 11]] : [[2, -16], [0, -31], [-9, -22], [-20, -31], [-20, -17], [-33, -14], [-24, -5], [-30, 6], [-14, 9]]); fs(s.spikes ? skin : fin);
      c.beginPath(); c.moveTo(-14, 6); c.lineTo(-13, 24); c.lineTo(9, 24); c.lineTo(9, 8); c.closePath(); c.fillStyle = vis(skin); c.fill();
      c.beginPath(); c.moveTo(-15, 7); c.quadraticCurveTo(-17, 16, -14, 22); c.moveTo(9, 10); c.quadraticCurveTo(8, 16, 12, 22); c.stroke();
      c.beginPath(); c.moveTo(10, -4); c.quadraticCurveTo(22, 1, 37, 0); c.lineTo(40, -3); c.quadraticCurveTo(45, 4, 41, 12); c.lineTo(37, 10); c.quadraticCurveTo(22, 11, 8, 12); c.closePath(); fs(skin);
      c.beginPath(); c.ellipse(41, 4.6, 2.2, 5, .1, 0, 7); c.fillStyle = '#2a2030'; c.fill();
      c.beginPath(); c.ellipse(-3, -2, 18, 16.5, 0, 0, 7); fs(skin);
      c.save(); c.beginPath(); c.moveTo(12, -3); c.lineTo(24, 1); c.lineTo(24, 10); c.lineTo(9, 10.5); c.closePath(); c.fillStyle = vis(skin); c.fill(); c.restore(); // snout runs into the face
      c.beginPath(); c.ellipse(3, -5, 5.4, 6.4, 0, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 1.4; c.stroke();
      c.beginPath(); c.ellipse(4.6, -4.6, 3, 4.4, 0, 0, 7); c.fillStyle = s.eyes || '#b03a3a'; c.fill(); c.fillStyle = INK; circ(5, -4.4, 1.7); c.fill(); c.fillStyle = '#fff'; circ(3.8, -6.6, 1.2); c.fill();
      if (s.spikes) { c.lineWidth = 3; c.beginPath(); c.moveTo(-3, -13); c.lineTo(10, -9); c.stroke(); }
      c.restore(); c.strokeStyle = INK; c.lineWidth = 2.4;
    };

    // A short golden rod worn across the throat (the Cosmic Control Rod): rod=colour.
    const throatRod = () => { if (!s.rod || bust) return; c.lineWidth = 2; rr(-15, 9, 30, 6, 2.5); fs(s.rod); for (const d of [-1, 1]) { rr(d * 15 - 3.5, 7, 7, 10, 2.5); fs(shade(s.rod, .78)); } c.lineWidth = 2.4; };
    // head
    const mask = s.headgear === 'fullmask' || s.headgear === 'helmet', hair0 = () => s.hair && s.hair[0] === '#' ? s.hair : '#ffc23c';
    if (lizard) lizardHead();
    else if (dragon) s.horns === 'prow' ? prowHead() : dragonHead();
    else if (seahorse) seahorseHead();
    else if (s.face === 'flame') {
      // A head that is nothing but fire, with burning eyes in it (Dormammu). flat: only the face, for the 3D figure.
      const lick = (k, col, edge) => { const at = (x, y) => [x * k, HY + 6 + (y + 2) * k], T = [[-27, 15], [-35, 2], [-29, -4], [-38, -22], [-25, -19], [-28, -42], [-14, -30], [-9, -56], [2, -34], [14, -50], [17, -28], [31, -39], [27, -17], [39, -19], [30, -3], [36, 4], [27, 15]];
        c.beginPath(); c.moveTo(...at(0, 25)); c.quadraticCurveTo(...at(-20, 25), ...at(...T[0])); for (let i = 1; i < T.length; i++) { const a = T[i - 1], b = T[i]; c.quadraticCurveTo(...at((a[0] + b[0]) / 2 + (i % 2 ? 3 : -2), (a[1] + b[1]) / 2 + 3), ...at(...b)); } c.quadraticCurveTo(...at(20, 25), ...at(0, 25)); c.closePath(); if (edge) fs(col); else { c.fillStyle = col; c.fill(); } };
      if (s.flat) { rr(-27, HY - 25, 54, 49, 21); fs(skin); } else { lick(1, shade(skin, .78), 1); lick(.86, skin); }
      lick(.62, hair0());
    }
    else { if (s.jaw) { c.beginPath(); c.moveTo(-27, HY - 4); c.bezierCurveTo(-27, HY - 30, 27, HY - 30, 27, HY - 4); c.lineTo(28, HY + 12); c.quadraticCurveTo(27, HY + 19, 17, HY + 27); c.lineTo(-17, HY + 27); c.quadraticCurveTo(-27, HY + 19, -28, HY + 12); c.closePath(); fs(mask ? s.helm : s.face === 'skull' ? '#f2f2ee' : skin); } else { rr(-27, HY - 25, 54, 49, 21); fs(mask ? s.helm : s.face === 'skull' ? '#f2f2ee' : skin); } }

    // hair
    const hair = s.hair;
    if (!s.headgear || /headband|tiara|halo|crown|dome/.test(s.headgear)) {
      if (/^(short|side|bun|long|ponytail|buns|pigtails)$/.test(s.hairStyle)) { c.beginPath(); c.moveTo(-27, HY - 4); c.quadraticCurveTo(-29, HY - 30, 0, HY - 29); c.quadraticCurveTo(29, HY - 30, 27, HY - 4); c.quadraticCurveTo(s.hairStyle === 'side' ? 8 : 18, HY - 17, s.hairStyle === 'side' ? -6 : 0, HY - 14); c.quadraticCurveTo(-18, HY - 17, -27, HY - 4); fs(hair); }
      if (s.hairStyle === 'long') for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 27, HY - 8); c.quadraticCurveTo(d * 35, HY + 12, d * 26, HY + 34); c.quadraticCurveTo(d * 20, HY + 20, d * 23, HY - 4); c.closePath(); fs(hair); }
      if (s.hairStyle === 'ponytail') { c.beginPath(); c.ellipse(31, HY + 4, 6, 17, -.3, 0, 7); fs(hair); }
      if (s.hairStyle === 'buns') for (const d of [-1, 1]) { circ(d * 24, HY - 22, 8.5); fs(hair); }
      if (s.hairStyle === 'pigtails') for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 33, HY + 8, 6.5, 15, d * .25, 0, 7); fs(hair); }
      if (s.hairStyle === 'afro') for (let i = 0; i < 9; i++) { const a = Math.PI * .92 + (i + .5) / 9 * Math.PI * 1.16; circ(Math.cos(a) * 24, HY - 9 + Math.sin(a) * 23, 12); fs(hair); }
      if (s.hairStyle === 'mohawk') { rr(-5.5, HY - 41, 11, 27, 4.5); fs(hair); }
      if (s.hairStyle === 'bun') { circ(0, HY - 32, 8); fs(hair); }
      if (s.hairStyle === 'spiky') { c.beginPath(); c.moveTo(-27, HY - 6); for (let i = 0; i < 6; i++) { c.lineTo(-22 + i * 9.5, HY - 36 - (i % 2 ? 5 : 0)); c.lineTo(-17 + i * 9.5, HY - 20); } c.lineTo(27, HY - 6); c.quadraticCurveTo(0, HY - 22, -27, HY - 6); fs(hair); }
      if (s.hairStyle === 'curly' || s.hairStyle === 'fuzzy' || s.hairStyle === 'leaves' || s.hairStyle === 'mane') { const n = s.hairStyle === 'mane' ? 14 : 7; for (let i = 0; i < n; i++) { const a = s.hairStyle === 'mane' ? i / n * 6.283 : Math.PI + (i + .5) / n * Math.PI; circ(Math.cos(a) * (s.hairStyle === 'mane' ? 28 : 21), HY + (s.hairStyle === 'mane' ? 0 : -8) + Math.sin(a) * (s.hairStyle === 'mane' ? 26 : 19), s.hairStyle === 'fuzzy' ? 6 : 8); fs(s.hairStyle === 'mane' ? shade(skin, .7) : hair); } if (s.hairStyle === 'mane') { rr(-23, HY - 21, 46, 41, 18); fs(skin); } }
    }
    // headgear
    const hg = s.headgear, helm = s.helm;
    // A parka hood, closed all round the face with a padded rim: hoodRim=<colour>.
    if (hg === 'hood' && s.hoodRim) {
      c.beginPath(); c.moveTo(0, HY + 31); c.bezierCurveTo(-26, HY + 31, -36, HY + 18, -35, HY - 4); c.bezierCurveTo(-34, HY - 28, -16, HY - 36, 0, HY - 42); c.bezierCurveTo(16, HY - 36, 34, HY - 28, 35, HY - 4); c.bezierCurveTo(36, HY + 18, 26, HY + 31, 0, HY + 31);
      c.closePath(); c.moveTo(22, HY + 3); c.ellipse(0, HY + 3, 22, 20, 0, 0, Math.PI * 2, true); c.closePath(); fs(helm);
      c.beginPath(); c.ellipse(0, HY + 3, 23, 21, 0, 0, Math.PI * 2); c.lineWidth = 6; c.strokeStyle = vis(s.hoodRim); c.stroke();
    } else if (hg === 'hood') { c.beginPath(); c.moveTo(-30, HY + 22); c.quadraticCurveTo(-36, HY - 34, 0, HY - 33); c.quadraticCurveTo(36, HY - 34, 30, HY + 22); c.quadraticCurveTo(22, HY - 16, 0, HY - 17); c.quadraticCurveTo(-22, HY - 16, -30, HY + 22); fs(helm); }
    if (hg === 'wizard') { poly([[-17, HY - 22], [4, HY - 66], [17, HY - 22]]); fs(helm); c.beginPath(); c.ellipse(0, HY - 21, 34, 7, 0, 0, 7); fs(helm); }
    // A soft cap whose two sides sweep out into wide points, with a dark band: hg=twopoint, hatCol=<band>, trim=<tips>.
    if (hg === 'twopoint') { for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 6, HY - 36); c.quadraticCurveTo(d * 30, HY - 38, d * 52, HY - 34); c.quadraticCurveTo(d * 44, HY - 20, d * 25, HY - 7); c.closePath(); fs(helm); c.beginPath(); c.moveTo(d * 44, HY - 36); c.quadraticCurveTo(d * 55, HY - 35, d * 58, HY - 45); c.quadraticCurveTo(d * 62, HY - 30, d * 47, HY - 25); c.closePath(); fs(s.trim || '#c4c9d2'); } c.beginPath(); c.moveTo(-28, HY - 8); c.quadraticCurveTo(-26, HY - 38, 0, HY - 37); c.quadraticCurveTo(26, HY - 38, 28, HY - 8); c.quadraticCurveTo(0, HY - 18, -28, HY - 8); c.closePath(); fs(helm); c.beginPath(); c.moveTo(-28, HY - 6); c.quadraticCurveTo(0, HY - 17, 28, HY - 6); c.lineTo(27, HY - 13); c.quadraticCurveTo(0, HY - 25, -27, HY - 13); c.closePath(); fs(s.hatCol || shade(vis(helm), .6)); }
    if (hg === 'cap') { c.beginPath(); c.moveTo(-27, HY - 8); c.quadraticCurveTo(-28, HY - 32, 0, HY - 31); c.quadraticCurveTo(28, HY - 32, 27, HY - 8); c.closePath(); fs(helm); rr(-4, HY - 12, 34, 6, 3); fs(shade(helm, .8)); }
    // A racer's open helmet: a hard shell with a stripe, ear pods and goggles pushed up on the brow. visor=<lenses> trim=<stripe and pods>
    if (hg === 'racer') {
      c.beginPath(); c.moveTo(-29, HY + 4); c.quadraticCurveTo(-32, HY - 33, 0, HY - 33); c.quadraticCurveTo(32, HY - 33, 29, HY + 4); c.lineTo(22, HY + 3); c.quadraticCurveTo(21, HY - 9, 0, HY - 10); c.quadraticCurveTo(-21, HY - 9, -22, HY + 3); c.closePath(); fs(helm);
      poly([[-5, HY - 32.5], [5, HY - 32.5], [4, HY - 22], [-4, HY - 22]]); fs(s.trim || '#c9282d');
      for (const d of [-1, 1]) { rr(d * 29 - 4.5, HY - 7, 9, 17, 4); fs(s.trim || '#c9282d'); }
      rr(-25, HY - 20, 50, 7, 2); fs('#3a3a42'); for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 10.5, HY - 17, 9.5, 7, 0, 0, 7); fs(s.visor || '#ffb02e'); c.beginPath(); c.ellipse(d * 10.5 - 3, HY - 19, 2.8, 1.8, -.5, 0, 7); c.fillStyle = '#ffffffcc'; c.fill(); }
    }
    if (hg === 'cowl') { c.beginPath(); c.moveTo(-27, HY + 6); c.quadraticCurveTo(-29, HY - 30, 0, HY - 29); c.quadraticCurveTo(29, HY - 30, 27, HY + 6); c.lineTo(14, HY + 6); c.quadraticCurveTo(0, HY - 2, -14, HY + 6); c.closePath(); fs(helm); if (s.cowlEars) for (const d of [-1, 1]) { poly([[d * 12, HY - 24], [d * 21, HY - 42], [d * 25, HY - 18]]); fs(helm); } }
    // Short cat ears on a full mask (Black Panther, Killmonger): the whole face stays covered.
    if (hg === 'fullmask' && s.cowlEars) for (const d of [-1, 1]) { poly([[d * 9, HY - 23], [d * 17, HY - 35], [d * 23, HY - 17]]); fs(helm); }
    if (hg === 'helmetopen') { c.beginPath(); c.moveTo(-28, HY + 2); c.quadraticCurveTo(-30, HY - 31, 0, HY - 30); c.quadraticCurveTo(30, HY - 31, 28, HY + 2); c.lineTo(18, HY - 8); c.lineTo(3, HY - 8); c.lineTo(0, HY + 4); c.lineTo(-3, HY - 8); c.lineTo(-18, HY - 8); c.closePath(); fs(helm); if (s.crest) { c.beginPath(); c.moveTo(-6, HY - 28); c.quadraticCurveTo(0, HY - 50, 22, HY - 34); c.quadraticCurveTo(6, HY - 34, 6, HY - 28); c.closePath(); fs(s.crest); } }
    if (hg === 'crown') { poly([[-18, HY - 22], [-18, HY - 38], [-9, HY - 30], [0, HY - 41], [9, HY - 30], [18, HY - 38], [18, HY - 22]]); fs('#e0b82e'); }
    if (hg === 'tiara') { poly([[-24, HY - 14], [0, HY - 26], [24, HY - 14], [22, HY - 9], [0, HY - 17], [-22, HY - 9]]); fs(helm); }
    if (hg === 'headband') { rr(-27, HY - 16, 54, 6, 2); fs(helm); }
    if (hg === 'halo') { c.beginPath(); c.ellipse(0, HY - 36, 17, 5, 0, 0, 7); c.lineWidth = 4.5; c.strokeStyle = '#ffe27a'; c.stroke(); c.strokeStyle = INK; c.lineWidth = 2.4; }
    if (hg === 'tophat') { rr(-13, HY - 48, 26, 24, 2); fs(helm); c.beginPath(); c.ellipse(0, HY - 24, 23, 5, 0, 0, 7); fs(helm); }
    if (hg === 'cowboy') { rr(-12, HY - 42, 24, 18, 6); fs(helm || '#8a5a30'); c.beginPath(); c.ellipse(0, HY - 24, 32, 6, 0, 0, 7); fs(helm || '#8a5a30'); }
    if (hg === 'horned') { c.beginPath(); c.moveTo(-27, HY - 8); c.quadraticCurveTo(-28, HY - 32, 0, HY - 31); c.quadraticCurveTo(28, HY - 32, 27, HY - 8); c.closePath(); fs(helm); for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 14, HY - 24); c.quadraticCurveTo(d * 36, HY - 36, d * 22, HY - 60); c.quadraticCurveTo(d * 22, HY - 38, d * 22, HY - 20); c.closePath(); fs(s.hornCol || helm); } }
    if (hg === 'tricorn') { poly([[-35, HY - 17], [-10, HY - 40], [10, HY - 40], [35, HY - 17], [0, HY - 24]]); fs(helm); }
    if (hg === 'beret') { c.beginPath(); c.ellipse(4, HY - 26, 25, 9.5, -.18, 0, 7); fs(helm); }
    if (hg === 'turban') { c.beginPath(); c.ellipse(0, HY - 23, 29, 13, 0, 0, 7); fs(helm); circ(0, HY - 22, 3.4); fs(s.accent); }
    // A towering vizier's turban: cloth down both sides of the face, wide swept-out wings, gold trim, a jewel and a plume.
    if (hg === 'vizier') {
      if (s.drape) for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 15, HY - 18); c.quadraticCurveTo(d * 22, HY + 6, d * 16, HY + 29); c.quadraticCurveTo(d * 24, HY + 33, d * 30, HY + 27); c.quadraticCurveTo(d * 30, HY + 4, d * 28, HY - 18); c.closePath(); fs(s.drape); }
      if (s.crest) { c.beginPath(); c.moveTo(-3, HY - 36); c.quadraticCurveTo(-9, HY - 52, -4, HY - 60); c.quadraticCurveTo(7, HY - 56, 3, HY - 36); c.closePath(); fs(s.crest); }
      c.beginPath(); c.moveTo(0, HY - 12); c.quadraticCurveTo(-21, HY - 11, -30, HY - 14); c.bezierCurveTo(-46, HY - 28, -42, HY - 49, -25, HY - 49); c.quadraticCurveTo(-9, HY - 49, 0, HY - 39); c.quadraticCurveTo(9, HY - 49, 25, HY - 49); c.bezierCurveTo(42, HY - 49, 46, HY - 28, 30, HY - 14); c.quadraticCurveTo(21, HY - 11, 0, HY - 12); c.closePath(); fs(helm);
      for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 4, HY - 22); c.bezierCurveTo(d * 13, HY - 24, d * 13, HY - 42, d * 24, HY - 42); c.bezierCurveTo(d * 35, HY - 41, d * 36, HY - 28, d * 29, HY - 18); c.lineWidth = 5; c.stroke(); c.lineWidth = 2.8; c.strokeStyle = '#e0b82e'; c.stroke(); c.strokeStyle = INK; c.lineWidth = bust ? 2 : 2.4; }
      c.beginPath(); c.ellipse(0, HY - 21, 6.5, 8.5, 0, 0, 7); fs('#e0b82e'); c.beginPath(); c.ellipse(0, HY - 21, 3.8, 5.6, 0, 0, 7); c.fillStyle = s.accent; c.fill(); c.fillStyle = '#ffffffcc'; circ(-1.2, HY - 23.5, 1.2); c.fill();
    }
    if (hg === 'helmet' && s.crest) { c.beginPath(); c.moveTo(-5, HY - 24); c.quadraticCurveTo(0, HY - 50, 20, HY - 30); c.quadraticCurveTo(6, HY - 34, 5, HY - 24); c.closePath(); fs(s.crest); }

    // face
    // A monkey's pale face: round the eyes and down over the mouth.
    if (s.face === 'monkey') { c.fillStyle = s.belly || shade(skin, 1.4); for (const d of [-9, 9]) { circ(d, HY + 1, 11); c.fill(); } c.beginPath(); c.ellipse(0, HY + 11, 16, 11, 0, 0, 7); c.fill(); }
    // A hand painted flat across the face: the heel on the chin side, four fingers up over the brow, a thumb on the cheek.
    if (s.palm && !mask) {
      c.save(); rr(-26, HY - 24, 52, 47, 20); c.clip(); c.fillStyle = s.palm; c.strokeStyle = s.palm; c.lineCap = 'round'; c.globalAlpha *= .92;
      c.beginPath(); c.ellipse(3, HY + 9, 12.5, 10.5, -.15, 0, 7); c.fill(); c.lineWidth = 6.2;
      for (const [x0, x1, y1] of [[-6, -12, -13], [0, -3, -18], [6, 6, -18], [12, 14, -13]]) { c.beginPath(); c.moveTo(x0, HY + 5); c.lineTo(x1, HY + y1); c.stroke(); }
      c.beginPath(); c.moveTo(-6, HY + 12); c.lineTo(-19, HY + 5); c.stroke(); c.restore();
    }
    const eye = (px, py, r, col) => { if (s.eyes && !col) { c.beginPath(); c.ellipse(px, py, r * 1.9, r * 1.9, 0, 0, 7); c.fillStyle = s.eyes + '55'; c.fill(); c.beginPath(); c.ellipse(px, py, r * .95, r * .8, 0, 0, 7); c.fillStyle = s.eyes; c.fill(); return; } c.beginPath(); c.ellipse(px, py, r * .86, r, 0, 0, 7); c.fillStyle = col || INK; c.fill(); if (!col || col === INK) { c.fillStyle = '#fff'; circ(px - r * .3, py - r * .35, r * .3); c.fill(); } };
    const f = s.face, ey = HY + 3, white = (hg === 'fullmask' || hg === 'cowl' || f === 'domino') && !s.eyes;
    if (hg === 'helmet') {
      const vz = s.visor || '#15151c', vs = s.visorShape;
      if (vs === 'T') { rr(-19, HY - 5, 38, 8, 2.5); fs(vz); rr(-4.5, HY - 1, 9, 23, 2.5); fs(vz); c.fillStyle = vis(vz); c.fillRect(-3.3, HY - 3, 6.6, 6); }
      else if (vs === 'eyes') { for (const d of [-1, 1]) { poly([[d * 5, HY + 3], [d * 20, HY - 5], [d * 21, HY + 5], [d * 7, HY + 8]]); fs(vz); } c.beginPath(); c.moveTo(-7, HY + 16); c.lineTo(7, HY + 16); c.stroke(); }
      else if (vs === 'grill') { for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 11, HY + 1, 7.5, 6.5, d * .2, 0, 7); fs(vz); } poly([[-7, HY + 10], [7, HY + 10], [0, HY + 22]]); fs(shade(vis(helm), 1.5)); for (const d of [-3, 0, 3]) { c.beginPath(); c.moveTo(d, HY + 11); c.lineTo(d * .4, HY + 19); c.lineWidth = 1; c.stroke(); c.lineWidth = bust ? 2 : 2.4; } }
      else if (HELMS[vs]) {
        // Giants' helmets: no face at all, only seams, a brow plate and lit openings.
        const H = HELMS[vs], tr = s.trim || '#8d95a2';
        for (const pts of H.plate || []) { poly(pts.map(p => [p[0], HY + p[1]])); fs(tr); }
        c.lineWidth = 1.4; for (const l of H.seam || []) { c.beginPath(); l.forEach((p, i) => i ? c.lineTo(p[0], HY + p[1]) : c.moveTo(p[0], HY + p[1])); c.stroke(); } c.lineWidth = bust ? 1.6 : 1.9;
        for (const [ex, ey0, r] of H.round || []) { circ(ex, HY + ey0, r); fs(vz); }
        for (const pts of H.slot || []) { poly(pts.map(p => [p[0], HY + p[1]])); fs(vz); }
        c.lineWidth = bust ? 2 : 2.4;
      }
      else if (vs === 'dots') { for (const d of [-1, 1]) { circ(d * 10, HY + 1, 3.2); fs(vz); } c.beginPath(); c.moveTo(-9, HY + 13); c.quadraticCurveTo(0, HY + 9, 9, HY + 13); c.stroke(); }
      else { rr(-20, HY - 4, 40, 10, 4); fs(vz); c.beginPath(); c.moveTo(0, HY + 6); c.lineTo(0, HY + 20); c.stroke(); }
    }
    else if (f === 'metalmask') {
      // A riveted face plate with eye slots and a mouth grille.
      rr(-22, HY - 11, 44, 33, 9); fs(s.mask || '#a8b0bc');
      for (const d of [-1, 1]) { rr(d * 11 - 6.5, ey - 3.5, 13, 6.5, 2); c.fillStyle = INK; c.fill(); circ(d * 17, HY - 6, 1.3); c.fill(); circ(d * 16, HY + 16, 1.3); c.fill(); }
      rr(-8, HY + 10, 16, 7.5, 1.5); c.lineWidth = 1.4; c.stroke(); for (const d of [-4, 0, 4]) { c.beginPath(); c.moveTo(d, HY + 10); c.lineTo(d, HY + 17.5); c.stroke(); } c.lineWidth = bust ? 2 : 2.4;
    }
    else if (lizard || dragon || seahorse) { /* its whole head is drawn above */ }
    else if (f === 'flame') {
      for (const d of [-1, 1]) { poly([[d * 4, ey + 3], [d * 21, ey - 9], [d * 20, ey + 4], [d * 9, ey + 7]]); c.fillStyle = '#4a0f14'; c.fill(); poly([[d * 7, ey + 2.5], [d * 18, ey - 5], [d * 17, ey + 2], [d * 10, ey + 4.5]]); c.fillStyle = s.eyes || '#fff3b0'; c.fill(); }
      c.beginPath(); c.moveTo(-14, HY + 15); c.quadraticCurveTo(-5, HY + 12, 0, HY + 14); c.quadraticCurveTo(5, HY + 12, 14, HY + 15); c.quadraticCurveTo(7, HY + 23, 0, HY + 22); c.quadraticCurveTo(-7, HY + 23, -14, HY + 15); c.closePath(); c.fillStyle = '#4a0f14'; c.fill();
    }
    else if (f === 'mandibles') {
      // An insect's face: big slanted eyes with a shine, a ridge down the middle, and a pair of jaws that close sideways (Annihilus).
      for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 12.5, ey - 1, 8.6, 11, d * .55, 0, 7); fs(s.eyes || '#ffe14a'); c.beginPath(); c.ellipse(d * 11, ey, 2.4, 6, d * .5, 0, 7); c.fillStyle = INK; c.fill(); }
      c.lineWidth = 1.5; c.beginPath(); c.moveTo(-2, ey - 4); c.lineTo(-3, HY + 10); c.moveTo(2, ey - 4); c.lineTo(3, HY + 10); c.stroke(); c.lineWidth = bust ? 2 : 2.4;
      rr(-9, HY + 12, 18, 9, 3); c.fillStyle = '#3a1420'; c.fill(); for (const d of [-5, 0, 5]) { poly([[d - 2.4, HY + 12], [d + 2.4, HY + 12], [d, HY + 17]]); c.fillStyle = '#f2f2ee'; c.fill(); }
      for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 21, HY + 7); c.quadraticCurveTo(d * 27, HY + 21, d * 4, HY + 26); c.quadraticCurveTo(d * 15, HY + 19, d * 11, HY + 11); c.closePath(); fs(shade(skin, 1.15)); }
    }
    else if (f === 'oneeye') {
      // One round eye in the middle of the face: a lit ring for a machine (circuit=), a staring eye for a phantom.
      if (s.circuit) { c.strokeStyle = s.circuit; c.lineWidth = 2.2; c.beginPath(); c.moveTo(0, HY - 27); c.lineTo(0, HY - 11); c.moveTo(0, HY + 12); c.lineTo(0, HY + 24); for (const d of [-1, 1]) { c.moveTo(d * 11, HY + 3); c.lineTo(d * 18, HY + 9); c.lineTo(d * 18, HY + 20); c.moveTo(d * 10, HY - 4); c.lineTo(d * 17, HY - 11); c.lineTo(d * 17, HY - 20); } c.stroke(); circ(0, HY + 1, 10.5); c.strokeStyle = s.eyes; c.lineWidth = 3.6; c.stroke(); circ(0, HY + 1, 5); c.fillStyle = s.eyes; c.fill(); c.strokeStyle = INK; c.lineWidth = bust ? 2 : 2.4; }
      else { if (s.seams) { c.strokeStyle = s.seams; c.lineWidth = 2.8; for (const [x, b] of [[-17, -4], [17, 4]]) { c.beginPath(); c.moveTo(x * .7, HY - 24); c.quadraticCurveTo(x + b, HY, x * .6, HY + 24); c.stroke(); } c.lineWidth = 8; c.beginPath(); c.moveTo(-26, HY + 1); c.quadraticCurveTo(0, HY - 5, 26, HY + 1); c.moveTo(0, HY - 27); c.lineTo(0, HY - 6); c.stroke(); c.strokeStyle = INK; c.lineWidth = bust ? 2 : 2.4; } c.beginPath(); c.ellipse(0, HY + 1, 9.5, 9.5, 0, 0, 7); fs('#f4f0ff'); circ(0, HY + 1, 5.6); c.fillStyle = s.eyes || '#a65cff'; c.fill(); circ(0, HY + 1, 2.3); c.fillStyle = INK; c.fill(); }
    }
    else if (f === 'foureyes') {
      // Two pairs of eyes, the lower pair bigger, under one heavy brow, and a broad mouth (Four Arms).
      for (const d of [-1, 1]) for (const [x, y, r] of [[7.5, -5, 3.6], [11, 4.5, 5]]) { poly([[d * (x - r * 1.1), HY + y + r * .5], [d * (x + r * 1.15), HY + y - r * .75], [d * (x + r * 1.2), HY + y + r * .55], [d * (x + r * .1), HY + y + r]]); fs(s.eyes || '#f2c81e'); }
      c.fillStyle = INK; for (const d of [-1, 1]) { poly([[d * 2, HY - 9], [d * 17, HY - 17], [d * 18, HY - 12.5], [d * 3, HY - 5.5]]); c.fill(); }
      c.beginPath(); c.moveTo(-12, HY + 16); c.quadraticCurveTo(0, HY + 13, 12, HY + 16); c.quadraticCurveTo(0, HY + 23, -12, HY + 16); c.closePath(); fs('#f4f0e6'); c.beginPath(); c.moveTo(-11, HY + 17); c.lineTo(11, HY + 17); c.lineWidth = 1.2; c.stroke(); c.lineWidth = bust ? 2 : 2.4;
      poly([[-3, HY - 27], [3, HY - 27], [1.6, HY - 14], [-1.6, HY - 14]]); c.fillStyle = INK; c.fill();
    }
    else if (f === 'eyeless') {
      // No eyes at all: a smooth brow, gill slits on the cheeks and a huge mouth of teeth (Wildmutt).
      c.lineWidth = 2; c.strokeStyle = shade(skin, .55); for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(d * (20 - i * .8), HY - 13 + i * 5.5); c.quadraticCurveTo(d * 24, HY - 11 + i * 5.5, d * 26, HY - 7 + i * 5.5); c.stroke(); } c.beginPath(); c.moveTo(-12, HY - 13); c.quadraticCurveTo(0, HY - 18, 12, HY - 13); c.stroke(); c.strokeStyle = INK; c.lineWidth = bust ? 2 : 2.4;
      c.beginPath(); c.moveTo(-22, HY + 2); c.quadraticCurveTo(0, HY - 5, 22, HY + 2); c.quadraticCurveTo(20, HY + 23, 0, HY + 24); c.quadraticCurveTo(-20, HY + 23, -22, HY + 2); c.closePath(); fs('#5a1620'); c.beginPath(); c.ellipse(0, HY + 18, 10, 5, 0, 0, 7); c.fillStyle = '#d8507e'; c.fill();
      c.fillStyle = '#f6f2e4'; c.lineWidth = 1.1; for (let i = -3; i <= 3; i++) { const x = i * 5.6, h = Math.abs(i) === 2 ? 10 : 6.5, y = HY - 1 + Math.abs(i) * .9; poly([[x - 2.7, y], [x + 2.7, y], [x, y + h]]); c.fill(); c.stroke(); if (Math.abs(i) < 3) { const b = HY + 22.5 - Math.abs(i) * 1.5; poly([[x - 2.3, b], [x + 2.3, b], [x, b - 6]]); c.fill(); c.stroke(); } } c.lineWidth = bust ? 2 : 2.4;
    }
    else if (f === 'angler') {
      // A deep-sea fish: small lit eyes set wide and a jaw of needle teeth that do not fit in the mouth (Ripjaws).
      for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 15, HY - 7, 6, 5, d * .3, 0, 7); fs(s.eyes || '#e8ff9a'); circ(d * 14.4, HY - 6.6, 1.9); c.fillStyle = INK; c.fill(); }
      c.beginPath(); c.moveTo(-24, HY + 5); c.quadraticCurveTo(0, HY + 1, 24, HY + 5); c.quadraticCurveTo(23, HY + 25, 0, HY + 26); c.quadraticCurveTo(-23, HY + 25, -24, HY + 5); c.closePath(); fs('#3a1420');
      c.fillStyle = '#f6f2e4'; c.lineWidth = 1; for (let i = -4; i <= 4; i++) { const x = i * 5.1; poly([[x - 2, HY + 3.6], [x + 2, HY + 3.6], [x, HY + 17 - Math.abs(i)]]); c.fill(); c.stroke(); } for (let i = -3; i <= 4; i++) { const x = i * 5.1 - 2.5, b = HY + 25 - Math.abs(x) * .12; poly([[x - 1.9, b], [x + 1.9, b], [x, b - 13]]); c.fill(); c.stroke(); } c.lineWidth = bust ? 2 : 2.4;
    }
    else if (f === 'galvan') {
      // A Galvan: bulging eyes with level pupils that take up half the face, and a thin mouth (Grey Matter).
      for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 13, HY - 4, 11.5, 13, d * .28, 0, 7); fs(s.eyes || '#7fd84a'); rr(d * 13 - 7, HY - 6, 14, 4.4, 2.2); c.fillStyle = INK; c.fill(); circ(d * 13 - 4, HY - 10, 2.2); c.fillStyle = '#ffffffcc'; c.fill(); }
      c.beginPath(); c.moveTo(-11, HY + 16); c.quadraticCurveTo(0, HY + 20, 11, HY + 16); c.stroke();
    }
    else if (f === 'fly') {
      // An insect with its eyes elsewhere (ears=stalks): a beak-like mouth with a pair of pincers.
      c.beginPath(); c.moveTo(-15, HY + 2); c.quadraticCurveTo(0, HY - 8, 15, HY + 2); c.quadraticCurveTo(11, HY + 17, 0, HY + 20); c.quadraticCurveTo(-11, HY + 17, -15, HY + 2); c.closePath(); fs(s.belly || shade(skin, 1.2));
      for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 11, HY + 9); c.quadraticCurveTo(d * 17, HY + 22, d * 2, HY + 25); c.quadraticCurveTo(d * 9, HY + 18, d * 5, HY + 11); c.closePath(); fs(shade(skin, .7)); }
      c.beginPath(); c.moveTo(-8, HY + 5); c.lineTo(8, HY + 5); c.stroke();
    }
    else if (f === 'robot') { rr(-19, HY - 5, 38, 13, 5); fs('#1c2430'); c.fillStyle = '#6fe8ff'; circ(-9, HY + 1.5, 3.6); c.fill(); circ(9, HY + 1.5, 3.6); c.fill(); c.beginPath(); c.moveTo(-8, HY + 15); c.lineTo(8, HY + 15); c.stroke(); }
    else if (f === 'skull') { eye(-10, ey, 7, '#15151c'); eye(10, ey, 7, '#15151c'); poly([[0, HY + 9], [-3, HY + 14], [3, HY + 14]]); c.fillStyle = INK; c.fill(); for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 4, HY + 17); c.lineTo(i * 4, HY + 22); c.stroke(); } }
    else if (f === 'ghost') { eye(-10, ey, 6.5, '#15151c'); eye(10, ey, 6.5, '#15151c'); c.beginPath(); c.ellipse(0, HY + 15, 4, 5, 0, 0, 7); c.fillStyle = INK; c.fill(); }
    else if (f === 'frog') { eye(-13, HY - 22, 4.6); eye(13, HY - 22, 4.6); c.beginPath(); c.moveTo(-17, HY + 8); c.quadraticCurveTo(0, HY + 18, 17, HY + 8); c.stroke(); }
    else {
      const big = white ? 7 : 5.4;
      if (f === 'domino') { rr(-25, ey - 8.5, 50, 16, 7); fs(s.mask || s.helm || '#1c1c24'); }
      if (s.patch) for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 11.5, ey, 10.5, 12.5, d * .25, 0, 7); c.fillStyle = vis(s.patch); c.fill(); }
      // A cowl's visor is one band (Cyclops); everyone else gets real sunglasses: arms, two lenses, a bridge and a glint.
      if (f === 'shades' && hg === 'cowl') { rr(-21, ey - 6, 42, 11, 4); fs(s.visor || '#15151c'); }
      else if (f === 'shades') {
        const L = SHADES[s.shades] || SHADES.classic, dark = s.visor || '#1d2130';
        for (const d of [-1, 1]) { c.lineWidth = bust ? 2.6 : 3; c.beginPath(); c.moveTo(d * 20, ey - 5); c.lineTo(d * 27, ey - 4); c.stroke(); }
        if (s.shades !== 'wrap') { c.beginPath(); c.moveTo(-5, ey - 3); c.quadraticCurveTo(0, ey - 5.5, 5, ey - 3); c.stroke(); }
        c.lineWidth = bust ? 2 : 2.4;
        for (const d of [-1, 1]) { poly(L.map(([x, y]) => [d * x, ey + y])); c.fillStyle = dark; c.fill(); c.stroke(); }
        if (s.shades === 'wrap') { poly([...L.slice(0, 5), [0, L[5][1] - 4]].map(([x, y]) => [x * .2, ey + y * .8])); c.fillStyle = dark; c.fill(); }
        c.save(); c.beginPath(); for (const d of [-1, 1]) { L.forEach(([x, y], i) => i ? c.lineTo(d * x, ey + y) : c.moveTo(d * x, ey + y)); c.closePath(); } c.clip();
        for (const d of [-13, 10]) { c.fillStyle = 'rgba(255,255,255,.55)'; poly([[d, ey - 9], [d + 4.5, ey - 9], [d - 1.5, ey + 8], [d - 6, ey + 8]]); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; poly([[d + 6.5, ey - 9], [d + 8, ey - 9], [d + 2, ey + 8], [d + .5, ey + 8]]); c.fill(); }
        c.restore();
      }
      else if (f === 'goggles') { rr(-27, ey - 2, 54, 4, 1); fs('#3a3a42'); for (const d of [-11, 11]) { circ(d, ey, 8.6); fs(s.visor || '#bfe9ff'); } }
      else { eye(-11, ey, big, white ? '#fff' : null); eye(11, ey, big, white ? '#fff' : null); if (white) { for (const d of [-11, 11]) { c.beginPath(); c.ellipse(d, ey, big * .86, big, 0, 0, 7); c.stroke(); } } }
      if (f === 'angry' || f === 'tusks') { c.lineWidth = 3; c.beginPath(); c.moveTo(-18, ey - 11); c.lineTo(-5, ey - 6); c.moveTo(18, ey - 11); c.lineTo(5, ey - 6); c.stroke(); c.lineWidth = 2.4; }
      if (f === 'glasses') { c.lineWidth = 1.8; for (const d of [-11, 11]) { circ(d, ey, 8.2); c.stroke(); } c.beginPath(); c.moveTo(-3, ey); c.lineTo(3, ey); c.stroke(); c.lineWidth = 2.4; }
      if (f === 'mask') { c.globalAlpha = ghost; rr(-27, HY + 8, 54, 16, 8); fs(s.helm || '#2a2a32'); }
      if (s.cracks) { c.lineWidth = 1.3; c.strokeStyle = s.crackCol || 'rgba(0,0,0,.45)'; c.beginPath(); c.moveTo(-22, HY - 8); c.lineTo(-15, HY - 2); c.lineTo(-19, HY + 6); c.moveTo(21, HY - 10); c.lineTo(15, HY - 3); c.moveTo(-9, HY + 12); c.lineTo(-13, HY + 19); c.moveTo(9, HY + 11); c.lineTo(14, HY + 18); c.lineTo(11, HY + 22); c.moveTo(-3, HY - 16); c.lineTo(2, HY - 11); c.stroke(); c.strokeStyle = INK; c.lineWidth = bust ? 2 : 2.4; c.beginPath(); c.moveTo(-10, HY + 16); c.lineTo(10, HY + 16); c.stroke(); }
      if (f === 'eyepatch') { c.beginPath(); c.moveTo(-26, ey - 13); c.lineTo(26, ey + 4); c.lineWidth = 1.8; c.stroke(); c.lineWidth = bust ? 2 : 2.4; circ(-11, ey, 7.6); c.fillStyle = INK; c.fill(); }
      if (f === 'scar') { c.beginPath(); c.moveTo(8, ey - 12); c.lineTo(14, ey + 11); c.lineWidth = 1.8; c.strokeStyle = '#b5483c'; c.stroke(); c.strokeStyle = INK; c.lineWidth = bust ? 2 : 2.4; }
      if (f === 'clown' || f === 'smile') { c.beginPath(); c.moveTo(-13, HY + 11); c.quadraticCurveTo(0, HY + 23, 13, HY + 11); c.lineWidth = f === 'clown' ? 3.4 : 2; c.strokeStyle = f === 'clown' ? '#c9282d' : INK; c.stroke(); c.strokeStyle = INK; c.lineWidth = bust ? 2 : 2.4; }
      if (f === 'cyborg') { circ(11, ey, 7.5); fs('#8d8d95'); c.fillStyle = '#ff4b4b'; circ(11, ey, 3.4); c.fill(); }
      if (f === 'beard' || f === 'longbeard') { c.beginPath(); c.moveTo(-25, HY + 6); c.quadraticCurveTo(-24, HY + 27, 0, f === 'longbeard' ? HY + 52 : HY + 28); c.quadraticCurveTo(24, HY + 27, 25, HY + 6); c.quadraticCurveTo(12, HY + 14, 0, HY + 12); c.quadraticCurveTo(-12, HY + 14, -25, HY + 6); fs(hair); }
      // A schemer: heavy arched brows, half-lidded eyes, a long nose, thin moustache and a chin beard that curls at the tip.
      if (f === 'schemer') {
        for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 10, ey, 6.4, 6.6, 0, 0, 7); c.fillStyle = '#f5eeb0'; c.fill(); c.lineWidth = 1.4; c.stroke(); circ(d * 8.8, ey + 1, 2.5); c.fillStyle = INK; c.fill(); }
        for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 3, ey - 3); c.quadraticCurveTo(d * 10, ey - 8, d * 18, ey - 13); c.quadraticCurveTo(d * 13, ey - 1, d * 3, ey - 3); c.closePath(); c.fillStyle = INK; c.fill(); c.lineWidth = 1.2; c.stroke(); }
        c.lineWidth = 1.8; c.beginPath(); c.moveTo(-2, ey + 1); c.quadraticCurveTo(-6, HY + 12, 0, HY + 12); c.quadraticCurveTo(6, HY + 12, 2, ey + 1); c.fillStyle = shade(skin, .9); c.fill(); c.stroke();
        for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d, HY + 14); c.quadraticCurveTo(d * 8, HY + 12.5, d * 13, HY + 19); c.quadraticCurveTo(d * 7, HY + 16.5, d, HY + 16); c.closePath(); c.fillStyle = INK; c.fill(); }
        c.lineWidth = bust ? 2 : 2.4;
        c.beginPath(); c.moveTo(-6, HY + 21); c.quadraticCurveTo(0, HY + 19, 6, HY + 21); c.quadraticCurveTo(5, HY + 32, 2, HY + 37); c.quadraticCurveTo(1, HY + 43, 8, HY + 40); c.quadraticCurveTo(5, HY + 48, -2, HY + 43); c.quadraticCurveTo(-5, HY + 36, -6, HY + 21); c.closePath(); fs(hair);
      }
      if (f === 'moustache') { c.beginPath(); c.ellipse(-7, HY + 14, 8, 4, .3, 0, 7); fs(hair); c.beginPath(); c.ellipse(7, HY + 14, 8, 4, -.3, 0, 7); fs(hair); circ(0, HY + 9, 4.5); fs(shade(skin, .9)); }
      if (f === 'tusks') for (const d of [-1, 1]) { poly([[d * 8, HY + 20], [d * 11, HY + 9], [d * 14, HY + 20]]); fs('#f2f2ee'); }
      if (f === 'fangs') for (const d of [-1, 1]) { poly([[d * 3, HY + 13], [d * 5.5, HY + 20], [d * 8, HY + 13]]); fs('#f2f2ee'); }
      if (f === 'nose') { c.beginPath(); c.ellipse(0, HY + 11, 7, 5.5, 0, 0, 7); fs(s.nose || '#e0589a'); }
      if (f === 'cheeks') { c.fillStyle = '#e0483c'; circ(-19, HY + 12, 5); c.fill(); circ(19, HY + 12, 5); c.fill(); c.fillStyle = INK; poly([[-2, HY + 9], [2, HY + 9], [0, HY + 11.5]]); c.fill(); }
      if (f === 'monkey') { c.fillStyle = INK; for (const d of [-2.4, 2.4]) { circ(d, HY + 9, 1.3); c.fill(); } c.beginPath(); c.moveTo(-6, HY + 14); c.quadraticCurveTo(0, HY + 18, 6, HY + 14); c.stroke(); }
      if (f === 'muzzle' || f === 'longmuzzle' || f === 'panda') { if (f === 'panda') { c.fillStyle = '#1c1c24'; for (const d of [-11, 11]) { c.beginPath(); c.ellipse(d, ey, 8, 9.5, d * .03, 0, 7); c.fill(); } c.fillStyle = '#fff'; circ(-11, ey, 2.6); c.fill(); circ(11, ey, 2.6); c.fill(); } c.beginPath(); c.ellipse(0, HY + (f === 'longmuzzle' ? 16 : 14), f === 'longmuzzle' ? 11 : 12, f === 'longmuzzle' ? 12 : 8.5, 0, 0, 7); fs(s.belly || shade(skin, 1.28)); c.beginPath(); c.ellipse(0, HY + 10.5, 4.2, 3, 0, 0, 7); c.fillStyle = INK; c.fill(); }
      if (f === 'pig') { c.beginPath(); c.ellipse(0, HY + 13, 10, 7, 0, 0, 7); fs(shade(skin, .86)); c.fillStyle = INK; circ(-3.5, HY + 13, 1.8); c.fill(); circ(3.5, HY + 13, 1.8); c.fill(); }
      if (f === 'snout') { rr(-11, HY + 8, 22, 14, 6); fs(shade(skin, 1.18)); c.fillStyle = INK; circ(-4, HY + 12, 1.5); c.fill(); circ(4, HY + 12, 1.5); c.fill(); }
      // A turtle: a broad beak, hooked in the middle, with a long mouth line.
      if (f === 'turtle') { c.beginPath(); c.moveTo(-20, HY + 11); c.quadraticCurveTo(-13, HY + 3, 0, HY + 3); c.quadraticCurveTo(13, HY + 3, 20, HY + 11); c.quadraticCurveTo(12, HY + 17, 4, HY + 16); c.lineTo(0, HY + 21); c.lineTo(-4, HY + 16); c.quadraticCurveTo(-12, HY + 17, -20, HY + 11); c.closePath(); fs(s.belly || shade(skin, 1.2)); c.fillStyle = INK; for (const d of [-3, 3]) { circ(d, HY + 8, 1.1); c.fill(); } c.lineWidth = 1.5; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 8, HY - 17); c.lineTo(d * 14, HY - 13); c.lineTo(d * 13, HY - 19); c.stroke(); } c.lineWidth = bust ? 2 : 2.4; }
      if (f === 'beak') { poly([[-7, HY + 8], [7, HY + 8], [0, HY + 21]]); fs('#f0a02c'); }
      if (f === 'bill') { c.beginPath(); c.ellipse(0, HY + 14, 14, 6.5, 0, 0, 7); fs('#f0a02c'); }
      if (f === 'trunk') { c.beginPath(); c.moveTo(-6, HY + 8); c.quadraticCurveTo(-7, HY + 34, 7, HY + 36); c.quadraticCurveTo(12, HY + 30, 5, HY + 28); c.quadraticCurveTo(4, HY + 18, 6, HY + 8); c.closePath(); fs(skin); }
      if (f === 'horn') { poly([[-5, HY + 12], [0, HY - 6], [5, HY + 12]]); fs('#e8e0c8'); }
      if (f === 'alien') { c.fillStyle = INK; for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 11, ey, 7, 10, d * .4, 0, 7); c.fill(); } if (hg === 'racer') { for (const d of [-1, 1]) { c.fillStyle = s.eyes || '#ffb02e'; c.beginPath(); c.ellipse(d * 11, ey + 1.5, 2.6, 4.6, d * .4, 0, 7); c.fill(); poly([[d * 2, ey - 2], [d * 19, ey - 11], [d * 18, ey - 15], [d * 2, ey - 7]]); c.fillStyle = shade(skin, .7); c.fill(); } c.beginPath(); c.moveTo(-6, HY + 19); c.lineTo(4, HY + 18); c.lineTo(8, HY + 16); c.stroke(); } }
    }
    if (s.starry) { c.fillStyle = s.starry; for (const [x, y, r] of [[-20, -10, 1.3], [-14, 14, 1.1], [-5, -17, 1], [3, 17, 1.5], [9, -14, 1.6], [20, -4, 1.1], [18, 12, 1.4], [-22, 6, 1], [0, 9, .9], [-9, 20, .8]]) { circ(x, HY + y, r); c.fill(); } }
    if (s.facets && !hg) { c.strokeStyle = s.facets; c.lineWidth = 1.7; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(0, HY - 25); c.lineTo(d * 13, HY - 15); c.lineTo(d * 25, HY - 12); c.moveTo(d * 13, HY - 15); c.lineTo(d * 4, HY - 8); c.moveTo(d * 24, HY + 8); c.lineTo(d * 15, HY + 14); c.lineTo(d * 11, HY + 23); c.stroke(); } c.strokeStyle = INK; c.lineWidth = bust ? 2 : 2.4; }
    throatRod();
    if (hg === 'dome') { circ(0, HY - 2, 35); c.fillStyle = (s.helm && s.helm[0] === '#' ? s.helm : '#bfe9ff') + '55'; c.fill(); c.stroke(); c.beginPath(); c.arc(0, HY - 2, 28, 3.6, 4.6); c.strokeStyle = 'rgba(255,255,255,.7)'; c.stroke(); c.strokeStyle = INK; }
    if (s.aura === 'psychic' && hg !== 'dome') { c.fillStyle = '#ff8fd8'; circ(0, HY - 13, 3); c.fill(); }
    if (P) c.restore();
    if (nearArm) nearArm();
    c.restore();
  }

  const api = { spec, draw, mateOf, AURA, LOOKS: Object.assign({}, LOOKS, MORE) };
  if (root) root.DA_AVATARS = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : null);
