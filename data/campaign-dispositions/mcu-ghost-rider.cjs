'use strict';
/* Campaign tag dispositions: Ghost Rider (Johnny Blaze) and his King of Hell form (added 2026-12-12).
   Facts come from the research record research/option-c/batches/claude-mcu-20261212-ghost-rider.json.
   First character added under the owner's rule (2026-12-12) that every new character ships with a full
   16-tag Campaign audit: a sourced yes or a reasoned no for every challenge tag. */
const { d, S } = require('./_helpers.cjs');
const W = 'https://en.wikipedia.org/wiki/Ghost_Rider_(Johnny_Blaze)';
const F = 'https://marvel.fandom.com/wiki/Johnathon_Blaze_(Earth-616)';
const M = 'https://www.marvel.com/characters/ghost-rider-johnny-blaze/in-comics';
const G = 'https://vengeanceunbound.blogspot.com/2026/02/ghost-rider-vs-galactus-2025-1.html';
const T = 'https://vengeanceunbound.blogspot.com/2015/12/thunderbolts-2013-20now.html';
const A = 'https://marvel.fandom.com/wiki/Avengers_Vol_1_214';
const K = 'https://www.marvel.com/articles/comics/how-johnny-blaze-became-the-king-of-hell';
const V1 = 'https://marvel.fandom.com/wiki/Ghost_Rider_Vol_9_1';
const AV = 'https://the-avocado.org/2021/10/26/comic-book-review-ghost-rider-volume-one-king-of-hell/';
const GR = 'https://www.gamesradar.com/the-war-for-hell-ends-in-ghost-rider-king-in-black-1-spoilers';

module.exports = { records: {
  'mcu:Ghost Rider (Johnny Blaze)': {
    identity: 'mcu:Ghost Rider (Johnny Blaze)',
    continuity: 'Marvel Comics Earth-616 Johnny Blaze, the original Ghost Rider, from Marvel Spotlight #5 (1972) through Ghost Rider: Final Vengeance (2024) and Ghost Rider vs. Galactus (2025); the Sony films read for contrast only',
    sources: {
      w: S(W, 'Fictional character biography; Powers and abilities (hellfire, Hellcycle on vertical surfaces and water, chain, Penance Stare, regeneration); Publication history, Ploog costume quote'),
      f: S(F, 'Powers section (Hellfire Projection, Fire Absorption, Magic citing Thunderbolts vol. 3 #20.NOW, Penance Stare effects, Regeneration citing Ghost Rider vol. 6 #25, Size Alteration citing Ghost Rider vs. Galactus #1); Weaknesses; Transportation'),
      m: S(M, 'Official profile: powers list and Ghost Rider stats (6 ft 2 in, 220 lbs)'),
      g: S(G, 'Review of Ghost Rider vs. Galactus (2025) #1: rocket ride into space, growth to Galactus\'s size, Penance Stare fails, Uatu teleports him home'),
      t: S(T, 'Review of Thunderbolts #20.NOW: five-point mystical gateway spell that transports the Thunderbolts to Hell'),
      a: S(A, 'Avengers #214 synopsis: attacks Angel, hellfire trap in a box canyon, escape from the Avengers')
    },
    tags: {
      flight: d('yes', 'He latches his motorcycle onto a launching rocket at Cape Canaveral, transforms it with hellfire and rides it into space to reach Galactus (Ghost Rider vs. Galactus #1, 2025): a pilot feat.', ['g']),
      magic: d('yes', 'He draws a five-point mystical gateway and casts a spell that carries the Thunderbolts to Hell (Thunderbolts #20.NOW), and his chain and hellfire are mystical; the Marvel Wiki lists Magic among his powers.', ['t', 'f']),
      psychic: d('yes', 'The Penance Stare reaches into a guilty mind and forces it to relive every pain it caused; it has dragged identities and information out of victims (Ghost Rider Annual vol. 2 #1; Ghost Rider vol. 10 #17).', ['f', 'w']),
      aquatic: d('no', 'Riding the Hellcycle across the surface of water is a vehicle trick; his powers are hellfire, the chain, the stare and regeneration, and nothing lets him breathe, swim or fight underwater.', ['w', 'f']),
      fire: d('yes', 'Hellfire projection from his eyes, mouth, hands and chest is his main attack, he builds walls and weapons from it, and he absorbs any fire (Marvel Super-Heroes vol. 2 #11).', ['f', 'w', 'm']),
      ice: d('no', 'Every attack on record is hellfire, the burning chain, the Penance Stare or brute strength; his fire immunity and fire absorption are the opposite of a cold or freezing power.', ['f', 'w']),
      electric: d('no', 'His attacks are hellfire, the chain and the stare; the lightning-summoning Ghost Rider is Alejandra Jones, a different host, so it is not credited to Johnny Blaze.', ['f', 'w']),
      tech: d('no', 'His bike and shotgun are mundane objects remade by hellfire, and the Hellcycle runs on that fire rather than machinery; he is a stunt rider, not an inventor or armored fighter.', ['w', 'f']),
      stealth: d('no', 'He fights in the open: in Avengers #214 he challenges Angel to a race and lures Captain America and Tigra into a box canyon in plain sight, and the burning skull and roaring Hellcycle announce him.', ['a', 'w']),
      teleport: d('yes', 'His gateway spell in Thunderbolts #20.NOW transported him and the Thunderbolts from Earth to Hell; it misfired (it was meant to bring Mercy to them), so it is an unreliable dimensional transport.', ['t', 'f']),
      healing: d('yes', 'He regrows lost limbs and his skull with hellfire and recovered from wounds made by Zadkiel\'s heavenly weapons (Ghost Rider vol. 6 #25); the official profile lists a healing factor.', ['f', 'w', 'm']),
      giants: d('yes', 'He grew until he was comparable in size to Galactus in Ghost Rider vs. Galactus #1 (2025), and the Marvel Wiki also cites growth in Uncanny Avengers Annual #1 and Ghost Rider vol. 2 #71.', ['g', 'f']),
      women: d('no', 'Johnny Blaze is a man, a stunt motorcyclist referred to as he in every source, and the official profile gives his male stats.', ['w', 'm']),
      red: d('yes', 'Owner ruling (GMAN, 2026-12-12): Johnny Blaze qualifies for Seeing Red. His signature image is a skull wreathed in blazing red-orange hellfire, on him and on the Hellcycle, which the ruling counts as a distinctly red design.', ['w', 'm']),
      kids: d('no', 'He takes on the curse as an adult professional stunt rider after his deal with Mephisto and has stayed an adult in every story since 1972.', ['w']),
      mortal: d('no', 'Bonded to the Spirit of Vengeance he has superhuman strength, near-invulnerability, regeneration and hellfire, so the roster\'s Ghost Rider is not an ordinary human.', ['w', 'f'])
    }
  },

  'mcu:Ghost Rider (Johnny Blaze)|King of Hell': {
    identity: 'mcu:Ghost Rider (Johnny Blaze)|King of Hell',
    continuity: 'Marvel Comics Earth-616: Damnation: Johnny Blaze - Ghost Rider #1 (2018), Ghost Rider (2019) #1-7 and Ghost Rider: King in Black #1 (2021), Johnny Blaze\'s reign as King of Hell',
    formDelta: {
      changes: 'He holds Hell\'s throne: the Damnation Stare that sends demons back to Hell, sharper sin perception, command of Hell\'s demons and power to strip a Spirit of Vengeance from its host, drawn with horns like a crown on a more demonic skull.',
      carriesOver: 'The same adult male Johnny Blaze bonded to the same Rider keeps hellfire, the chain, the Hellcycle, superhuman strength and regeneration.'
    },
    sources: {
      k: S(K, 'How he took the throne in Damnation: Johnny Blaze - Ghost Rider #1; freeing souls; former Ghost Riders torment Mephisto'),
      f: S(F, 'King of Hell powers (Damnation Stare, Ghost Rider vol. 9 #2 and #7; sin perception; control over other Spirits); Powers section of the base'),
      v: S(V1, 'Ghost Rider Vol 9 #1 synopsis: horned crown-like skull, chains and hellfire, falls through a portal from Hell to Earth'),
      a: S(AV, 'Review of Ghost Rider Vol. 1: King of Hell: "scary, sinister, and more demonic looking" redesign'),
      r: S(GR, 'Ghost Rider: King in Black #1: reigning King of Hell, spectral chains, Damnation Stare, end of the war for Hell')
    },
    tags: {
      flight: d('yes', 'The form keeps the base\'s hellfire control over vehicles, the power he used to remake a rocket and ride it into space, because the throne adds authority over Hell rather than replacing his Rider powers.', ['f', 'k']),
      magic: d('yes', 'The Damnation Stare judges demons and sends the guilty straight to Hell, and he exorcises a Spirit of Vengeance from Danny Ketch (Ghost Rider vol. 9 #2), both mystic powers of Hell\'s throne.', ['f', 'r']),
      psychic: d('yes', 'As King he senses sin across a city "like cheap cologne" and judges souls with the Damnation Stare, sharpening the soul-reading of the base Penance Stare.', ['v', 'f']),
      aquatic: d('no', 'His reign is fought in Hell, in the streets of Earth and against Lilith and Knull\'s symbiotes; the throne adds judgment and command of demons, with no water or underwater power.', ['k', 'r']),
      fire: d('yes', 'He dismembers a disguised demon with chains and hellfire in Ghost Rider (2019) #1 and rules a realm of hellfire.', ['v', 'f']),
      ice: d('no', 'The new powers are judgment, sin sense and command of Hell, all of them hellfire-based like the base\'s; none freezes or chills.', ['f', 'v']),
      electric: d('no', 'In King in Black #1 he fights with spectral chains and the Damnation Stare; the throne\'s powers are judgment and hellfire, not lightning.', ['r', 'f']),
      tech: d('no', 'Hell\'s throne gives him demons, judgment and mystic chains; Kuder\'s design changes are a horned skull, and his bike stays a hellfire Hellcycle rather than a machine.', ['v', 'a']),
      stealth: d('no', 'He rules openly as warden of Hell and rides out at the head of the war, with Mephisto dragged behind him in chains in King in Black #1.', ['r', 'k']),
      teleport: d('yes', 'As King of Hell he drops through a portal from Hell to Earth to hunt escaped demons in Ghost Rider (2019) #1, and he keeps the base\'s gateway spell.', ['v', 'f']),
      healing: d('yes', 'The form is the same Rider, whose regeneration of limbs and skull carries over; the throne adds to his powers and removes none of them.', ['f', 'k']),
      giants: d('yes', 'He keeps the Rider\'s size alteration from the base, which grew him to Galactus\'s scale; becoming King changes his authority and his horned look, not that power.', ['f', 'v']),
      women: d('no', 'The King of Hell is Johnny Blaze, referred to as he and as Danny Ketch\'s older brother throughout the 2019 series.', ['k', 'v']),
      red: d('yes', 'Owner ruling (GMAN, 2026-12-12) on Johnny Blaze carries over: the King of Hell keeps the same burning hellfire skull, now crowned with horns, so the red-flame design that qualifies the base is still his.', ['v', 'a']),
      kids: d('no', 'He takes the throne as the adult Johnny Blaze after decades as Ghost Rider, older brother to Danny Ketch.', ['k', 'v']),
      mortal: d('no', 'He is the supernatural ruler of a Hell dimension bonded to a Spirit of Vengeance, the opposite of an ordinary human.', ['k', 'f'])
    }
  }
} };
