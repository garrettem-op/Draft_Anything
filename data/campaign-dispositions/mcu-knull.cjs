'use strict';
/* Campaign tag dispositions: Knull and his King in All form (added 2026-12-12).
   Facts come from the research record research/option-c/batches/claude-mcu-20261212-knull.json. */
const { d, S } = require('./_helpers.cjs');
const W = 'https://en.wikipedia.org/wiki/Knull';
const F = 'https://marvel.fandom.com/wiki/Knull_(Earth-616)';
const Q = 'https://en.wikipedia.org/wiki/Queen_in_Black';
const SR = 'https://screenrant.com/king-black-ultimate-form-knull/';
const A4 = 'https://aiptcomics.com/2026/04/08/knull-4-review/';
const VF = 'https://en.wikipedia.org/wiki/Venom:_The_Last_Dance';

module.exports = { records: {
  'mcu:Knull': {
    identity: 'mcu:Knull',
    continuity: 'Marvel Comics Earth-616 Knull: Venom (2018 series), Absolute Carnage, Silver Surfer: Black, King in Black, Knull (2026) and Queen in Black (2026); the Sony film Venom: The Last Dance read for contrast only',
    sources: {
      w: S(W, 'Fictional character biography (origin, All-Black, Klyntar, King in Black, later returns); Powers and abilities; Other media'),
      f: S(F, 'Powers section (Living Abyss Manipulation, Symbiote Domination, Flight, Regenerative Healing Factor); Weaknesses; Equipment; notable fights with issue numbers'),
      v: S(VF, 'Plot: Knull imprisoned by the symbiotes sends Xenophages to Earth for the Codex')
    },
    tags: {
      flight: d('yes', 'Flight is one of the named powers in the Marvel Wiki Powers section, and he rides symbiote dragons as mounts (Venom vol. 4 #12).', ['f']),
      magic: d('no', 'His power is the living abyss, a primordial darkness from the Void before creation, plus forging symbiotes; he casts no spells and the sources call it eldritch darkness and divine physiology, not sorcery.', ['w', 'f']),
      psychic: d('yes', 'Symbiote Domination is a hive mind that remote-pilots symbiotes and controls their hosts; he used it to take over symbiote-bonded Avengers and X-Men in King in Black #1.', ['f']),
      aquatic: d('no', 'His fights are in space, on Klyntar and in the skies over Earth, and his powers are darkness, symbiotes and strength, with nothing tied to water or breathing underwater.', ['w', 'f']),
      fire: d('no', 'His attacks are living-abyss constructs, All-Black and symbiote dragons; fire and heat are things used against symbiotes, not powers he wields.', ['w', 'f']),
      ice: d('no', 'The Powers section lists darkness, symbiote creation, strength, durability, regeneration, flight and time manipulation, and none of those freezes or chills.', ['f']),
      electric: d('no', 'Lightning is what Thor used to break his hold on the symbiotes; Knull himself fights with darkness, blades and symbiotes rather than electricity.', ['f', 'w']),
      tech: d('no', 'His armor is a living symbiote he grew himself, decorated with a dragon emblem, and All-Black is a symbiote sword, so his gear is organic rather than technology.', ['w', 'f']),
      stealth: d('no', 'He attacks in the open: in King in Black he blots out the sun over Earth and announces himself, and his feats are invasions and duels rather than infiltration or invisibility.', ['w', 'f']),
      teleport: d('no', 'He travels by flying and on symbiote dragons, and in the film he stays imprisoned and has to send Xenophages to Earth rather than cross over himself.', ['f', 'v']),
      healing: d('yes', 'Regenerative Healing Factor is a named power on the Marvel Wiki page, and he came back from his destruction in King in Black and again after Venom War.', ['f', 'w']),
      giants: d('no', 'He is drawn at human scale beside Thor and the Sentry in King in Black; his dragon Grendel and the symbiote dragons are separate creatures, not his own size.', ['w', 'f']),
      women: d('no', 'Every source refers to Knull as he, the God of the Symbiotes and King in Black, and Andy Serkis plays him in the film.', ['w']),
      red: d('no', 'His design is pale skin, long black hair and black symbiote armor; the red dragon and spiral emblem is an accent on that black armor, not a red design.', ['w']),
      kids: d('no', 'He is a primordial god who existed in the Void before the current universe, an adult in every depiction.', ['w']),
      mortal: d('no', 'He is a primordial god of darkness with nigh-immortality, superhuman strength and a regenerative healing factor, not an ordinary human.', ['w', 'f'])
    }
  },

  'mcu:Knull|King in All': {
    identity: 'mcu:Knull|King in All',
    continuity: 'Marvel Comics Earth-616: Queen in Black (2026) and Queen in Black: Defenders of Light and Dark #3, where Knull becomes the King in All',
    formDelta: {
      changes: 'He adds the God of Light\'s power, taken by devouring the Illuminated, to his restored King in Black powers: "a union of opposites", light and darkness in one being, drawn in light armor.',
      carriesOver: 'The same male primordial god keeps his strength, hive mind over symbiotes, flight and regenerative healing, because he reclaims his own King in Black powers from Hela.'
    },
    sources: {
      q: S(Q, 'Plot section: Knull loses his powers to Hela, devours the Illuminated, kills Hela and reclaims his powers as the King in All; ending in Venomworld'),
      s: S(SR, 'Article on Queen in Black: Defenders of Light and Dark #3: "a union of opposites", King in All proclamation'),
      a: S(A4, 'Knull (2026) #4 review: golden armor, Spear of Light, god of light'),
      f: S(F, 'Powers section: Flight, Regenerative Healing Factor, Symbiote Domination')
    },
    tags: {
      flight: d('yes', 'He reclaims his own King in Black powers, which include flight on the Marvel Wiki page, and adds a flying god of light\'s power.', ['q', 'f']),
      magic: d('no', 'The form joins the God of Light\'s cosmic power to the living abyss; the sources describe light and darkness, not spells or sorcery.', ['q', 's']),
      psychic: d('yes', 'Reclaiming his King in Black powers gives him back the hive mind that controls symbiotes and their hosts, which he turns on Venomworld.', ['q', 'f']),
      aquatic: d('no', 'The form fights Hela and invades Earth through Venomworld; light and darkness give it nothing to do with water.', ['q']),
      fire: d('no', 'The new power is light taken from the Illuminated, used as a Spear of Light and radiance, not flame or burning heat.', ['q', 'a']),
      ice: d('no', 'The two halves of the form are light and the living abyss, and neither freezes; the battles with Hela and Venomworld show no cold.', ['q', 's']),
      electric: d('no', 'His light comes from the Lightforce and the Illuminated, which the sources describe as light rather than lightning or electricity.', ['q', 'a']),
      tech: d('no', 'The light armor is part of the god-of-light power he took, and his darkness armor is a symbiote, so neither is a machine or device.', ['q', 'a']),
      stealth: d('no', 'He feigns defeat to trick Hela, which is deception in an open battle; the form makes no hidden or invisible approach.', ['q', 's']),
      teleport: d('no', 'He reaches the Lightforce dimension and Venomworld\'s mindscape by travelling and invading, and the form gains no blink or portal power of its own.', ['q']),
      healing: d('yes', 'His regenerative healing factor is part of the King in Black powers he takes back from Hela when he becomes the King in All.', ['q', 'f']),
      giants: d('no', 'The form changes his power, joining light to darkness, not his body; base Knull is drawn at human scale beside Thor and the Sentry.', ['s', 'f']),
      women: d('no', 'The King in All is Knull, referred to as he throughout Queen in Black and the Defenders of Light and Dark coverage.', ['q', 's']),
      red: d('no', 'Queen in Black draws him in white and blue armor once he holds the Illuminated\'s light, and Knull (2026) gave him golden armor, neither of them red.', ['q', 'a']),
      kids: d('no', 'The form belongs to the same ancient god who predates the current universe, adult in every panel described.', ['q']),
      mortal: d('no', 'The King in All is a primordial god holding both the God of Light\'s power and the living abyss, the opposite of an ordinary human.', ['q', 's'])
    }
  }
} };
