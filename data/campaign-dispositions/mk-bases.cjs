'use strict';
/* Campaign tag dispositions: Mortal Kombat batch (PR #754), base characters other than Shao Kahn. */
const { d, open, S } = require('./_helpers.cjs');
const MKW = 'https://mortalkombat.fandom.com/wiki/';
const CONT = 'Mortal Kombat series (Midway and NetherRealm games, 1992-2023) and its comics';
const rec = (id, continuity, sources, tags) => ({ identity: id, continuity, sources, tags });

module.exports = { records: {
  'games:Johnny Cage': rec('games:Johnny Cage', CONT + '; the Mortal Kombat 1 reboot Cage who trades cult magic for a Hype meter shares this record', {
    w: S(MKW + 'Johnny_Cage', 'Magic/powers, gadgets, shadow abilities, age, outfits and "mortal vs supernatural" sections of the character page')
  }, {
    flight: d('no', 'His aerial moves such as Flipkick and Rising Shadow are jumps, flips and kicks, and the page gives him no hover, glide or flight ability.', ['w']),
    magic: d('yes', 'The page says his green shadow afterimages, dashes and kicks come from the magic of the Mediterranean war cult he descends from, and Forceball is a supernatural blast; Mortal Kombat 1 swaps this for a Hype meter.', ['w']),
    psychic: d('no', 'His powers are Forceball energy blasts, shadow dashes, props and stunt doubles; none reads, controls or moves anything with the mind.', ['w']),
    aquatic: d('no', 'He gains no water power; the Mortal Kombat 1 shark Animality is a finishing move, not an ability he uses in a fight.', ['w']),
    fire: d('no', 'His listed attacks are energy blasts, kicks, a camera flash and brass knuckles; no flame or heat move appears on the page.', ['w']),
    ice: d('no', 'Nothing in his shadow, Forceball or gadget kit involves cold or freezing.', ['w']),
    electric: d('no', 'The page states his energy is green, not electrical, and none of his props shocks anyone.', ['w']),
    tech: open('He uses a flashing camera (Say Cheese), explosive sunglasses, brass knuckles and prop weapons, and trained with firearms and tanks, but none of it is advanced technology.',
      'Whether movie-prop gadgets such as a flash camera and explosive sunglasses are "gadgets" for Tech Titans.', 'An owner ruling on novelty gadgets, or a source describing his gear as advanced technology.', ['w']),
    stealth: d('no', 'His shadow abilities leave afterimages and speed him up, and stunt doubles are decoys; he never turns invisible or sneaks anywhere on the page.', ['w']),
    teleport: d('no', 'Shadow Dash moves him quickly forward or behind a foe, which the page says is not true teleportation.', ['w']),
    healing: d('no', 'He has no regeneration; the one healed scar, a bullet graze in the Aftermath expansion, is a story detail rather than a power.', ['w']),
    giants: d('no', 'He is a human martial arts actor drawn at ordinary human scale beside other human kombatants, and neither Forceball nor the shadow powers change his size.', ['w']),
    women: d('no', 'Johnny Cage is male; Janet Cage is a separate alternate-timeline character and Jonathan Cage is male.', ['w']),
    red: d('no', 'Red shows up only as the 1992 debut sash and in Red Shadow trails; later outfits are blue-accented, olive, grey or purple.', ['w']),
    kids: d('no', 'He is an adult film star in every game; the MK11 past version is a younger adult, not a minor.', ['w']),
    mortal: d('no', 'The page calls him a human with superhuman powers: cult-derived shadow magic and Forceball are supernatural.', ['w'])
  }),

  'games:Kitana': rec('games:Kitana', CONT + ', Edenian princess; Revenant Kitana and Kitana Kahn are separate form records', {
    w: S(MKW + 'Kitana', 'Powers and abilities (flight, wind magic, teleport), trivia (height, age) and costume sections')
  }, {
    flight: d('yes', 'The powers section says she can fly to an extent, and Air Float (MKX, MK11) lifts her while airborne, which counts as a glide for Skyborne.', ['w']),
    magic: d('yes', 'She uses Edenian wind magic through her war fans to raise tornadoes, and in Mortal Kombat 1 she charges them to lay wind traps.', ['w']),
    psychic: open('Her only telekinesis is in Mortal Kombat 1, where she steers wind traps toward opponents; the page says she has no self-powered mind control and was controlled by others.',
      'Whether steering wind traps is telekinesis or just a wind-magic projectile.', 'Mortal Kombat 1 move description for the wind traps, or an owner ruling on steerable elemental effects.', ['w']),
    aquatic: d('no', 'Her kit is fans, wind magic, projectile absorption and teleports; the page lists no water ability.', ['w']),
    fire: d('no', 'Wind and steel are her only elements; the page lists no flame move or fire weapon.', ['w']),
    ice: d('no', 'No cold or freezing attack appears among her fan, wind and teleport moves.', ['w']),
    electric: d('no', 'Her fans create wind, not lightning, and the page lists no electric move.', ['w']),
    tech: d('no', 'Her weapons are steel fans from Edenia and the page gives her no machine, gadget or powered gear.', ['w']),
    stealth: d('no', 'The page notes her assassin-style Mortal Kombat X moves are stealthy only in tone and she has no invisibility feat.', ['w']),
    teleport: d('yes', 'The powers section lists short and long-range teleports, including Edenian Fade and the Dive Kick teleport above foes in Mortal Kombat 11.', ['w']),
    healing: d('no', 'Her abilities on the page are fan magic, flight, teleport and projectile absorption; neither self-repair nor healing others is among them.', ['w']),
    giants: d('no', 'The trivia gives her an official height of 5 ft 9 in and the page describes no giant or size-changing form.', ['w']),
    women: d('yes', 'Kitana is female, an Edenian princess later called Empress and Kitana Kahn.', ['w']),
    red: d('no', 'Her costumes are blue in nearly every game, with silver, black and gold accents; red appears only in the separate Kitana Kahn form.', ['w']),
    kids: d('no', 'She is adult-appearing in every game, and the childhood captured by Outworld belongs to the Legacy series rather than the games.', ['w']),
    mortal: d('no', 'She is a long-lived Edenian princess over 10,000 years old who wields wind magic and teleports.', ['w'])
  }),

  'games:Kano': rec('games:Kano', CONT + ', Black Dragon mercenary with cybernetic eye and heart', {
    w: S(MKW + 'Kano', 'Technology (cybernetic eye and heart), fire moves (Molotov Cocktail, Chemical Burn), costume and "mortal vs supernatural" sections')
  }, {
    flight: d('no', 'His Cannon Ball curls him into a ball and launches him, a rolling charge the page does not describe as flight.', ['w']),
    magic: d('no', 'The page states he relies on weapons and technology rather than special powers, and lists no spell.', ['w']),
    psychic: d('no', 'His moves are a cybernetic eye laser, knives, grenades and a charging ball; none reads or moves minds.', ['w']),
    aquatic: d('no', 'No water ability or underwater feat appears among his weapons and implants.', ['w']),
    fire: d('yes', 'Molotov Cocktail sets an area ablaze and the enhanced Chemical Burn lights an opponent with a lighter, which are fire weapons.', ['w']),
    ice: d('no', 'His thermal grenades, explosive charges and lasers are heat or blast based; no cold move appears on the page.', ['w']),
    electric: d('no', 'His eye fires a laser beam, which is an optical beam rather than electricity, and no shock move is listed.', ['w']),
    tech: d('yes', 'A cybernetic eye fires lasers and stuns, a cybernetic heart powers his enhancements, and he carries laser-edged knives and thermal grenades.', ['w']),
    stealth: d('no', 'His kit is grenades, knives and a laser; the page lists no invisibility or infiltration feat, and his criminal role alone does not qualify.', ['w']),
    teleport: d('no', 'His movement is the Cannon Ball charge and Bio-Magnetic Pull; no blink, portal or relocation move appears.', ['w']),
    healing: d('no', 'He survives injuries such as losing his head in Snow Blind through cybernetics, and the page says this is not natural regeneration.', ['w']),
    giants: d('no', 'He is a human-scale mercenary, and none of his implants or gadgets change his size.', ['w']),
    women: d('no', 'Kano is a male mercenary in every depiction on the page, including the Snow Blind comic.', ['w']),
    red: open('His bionic eye glows red and fires a red laser, he wears a red-and-black tunic in Mortal Kombat 3 and a red-and-black gi in the Mortal Kombat 11 past version, but other games use white, black, khaki and camouflage.',
      'Whether a red eye plus two red-black outfits among many others is a distinctly red design.', 'The roster render or default outfit the roster uses for Kano, or an owner ruling on recurring red accents.', ['w']),
    kids: d('no', 'Kano is an adult in every version; the Mortal Kombat 11 past Kano is a younger adult.', ['w']),
    mortal: d('no', 'He is a cyborg whose eye laser and heart implant exceed human physiology, matching the campaign ruling that heavily cybernetic characters such as General Grievous are not ordinary humans.', ['w'])
  }),

  'games:Sonya Blade': rec('games:Sonya Blade', CONT + ', Special Forces officer', {
    w: S(MKW + 'Sonya_Blade', 'Powers (Energy Rings, Flying Kick, Fire Kiss), technology (wrist devices, drone, grenades, techno-portals), age and outfits sections')
  }, {
    flight: d('no', 'Flying Kick and Face Planter are leaping strikes; the page gives her no pilot role, since Black Hawk is only a radio callsign.', ['w']),
    magic: open('She throws pink Energy Rings, which Mortal Kombat 2011 ties to a high-tech wrist weapon, but the page does not say what powers the rings in earlier games.',
      'Whether her Energy Rings are technology (as in 2011) or an innate energy power in the earlier games.', 'The in-game bio or move text for the rings in Mortal Kombat II through Armageddon.', ['w']),
    psychic: d('no', 'Her kit is Special Forces weapons, wrist devices and energy rings; nothing on the page reads or controls minds.', ['w']),
    aquatic: d('no', 'No water ability or aquatic role appears in her soldier kit.', ['w']),
    fire: open('Fire Kiss, her signature Fatality, burns the victim, and her drone carries a flamethrower, but the page says her own abilities are not fire based.',
      'Whether a Fatality plus drone-mounted flamethrower makes her a fire-weapon user.', 'An owner ruling on finishing moves and drone gear for Inferno.', ['w']),
    ice: d('no', 'Nothing in her energy, gadget or grenade kit freezes or chills anything.', ['w']),
    electric: open('Her stun grenades electrocute foes and her drone has an electroshock weapon and electric homing missiles, but these are gadgets she carries, not a power of hers.',
      'Whether equipment-delivered electricity counts as an electric weapon for her.', 'An owner ruling on consumable and drone-borne electric gear.', ['w']),
    tech: d('yes', 'Her wrist-mounted devices, K.A.T. sentry turret, MKX drone, grenades and techno-portal tech are documented gadgets.', ['w']),
    stealth: d('no', 'The Covert Ops variation is a fighting style, and the page lists no invisibility or infiltration feat for her.', ['w']),
    teleport: open('She uses a wrist portal and techno-portals (Mortal Kombat vs. DC Universe), but the page says they are unstable and can send her to unexpected places.',
      'Whether an unreliable gadget portal counts as the portals ability for Blink and Miss.', 'An owner ruling on gadget-based portals.', ['w']),
    healing: d('no', 'Her listed abilities include no regeneration or healing of herself or others.', ['w']),
    giants: d('no', 'She is a human soldier at ordinary human size, and none of her devices change her size.', ['w']),
    women: d('yes', 'Sonya is female and the series\' first female character, added to an all-male cast.', ['w']),
    red: d('no', 'The page describes her outfits as green, black, white, blue and gray, with no red costume element.', ['w']),
    kids: d('no', 'She is an adult soldier born in 1987 per the Mortal Kombat 11 file; the younger Sonya Kronika brings forward is still an adult.', ['w']),
    mortal: open('She is presented as a human soldier, but whether she is mortal depends on whether the Energy Rings are an innate energy power rather than technology.',
      'Same fact as her magic ruling: the origin of the Energy Rings in the earlier games.', 'The in-game bio or move text for the rings in Mortal Kombat II through Armageddon.', ['w'])
  }),

  'games:Jax': rec('games:Jax', CONT + ', Major Jackson Briggs with bionic arms from Mortal Kombat 3; Revenant Jax is a separate form record', {
    w: S(MKW + 'Jax_Briggs', 'Powers and Abilities (Energy Wave and signature moves) and the Mortal Kombat 1 classic-look note'),
    b: S(MKW + 'Bionic_Arms', 'Overview: armor-plated bionic arms from Mortal Kombat 3 and the Revenant version'),
    p: S('https://www.writeups.org/jax-mortal-kombat/', 'Background table: height 6 ft 4 in; Powers and Abilities')
  }, {
    flight: d('no', 'Jax\'s listed moves are an Energy Wave, grabs and arm strikes; he has no flight, hover or pilot role.', ['w', 'p']),
    magic: d('no', 'His Energy Wave is a thrown wave of sonic energy from his arms, and no spell or magical item appears among his powers.', ['w']),
    psychic: d('no', 'His kit is bionic-arm strength, sonic waves and military training; none acts on minds.', ['w', 'p']),
    aquatic: d('no', 'Nothing in his bionic-arm or military kit gives him water powers.', ['w', 'p']),
    fire: d('no', 'His moves are sonic waves, grabs and strikes, with no flame move on the page.', ['w']),
    ice: d('no', 'No cold or freezing power appears among his Energy Wave, grabs and bionic-arm strikes.', ['w']),
    electric: d('no', 'His wave is described as sonic, not electrical, and no shock gadget is listed.', ['w']),
    tech: d('yes', 'The bionic arms he wears from Mortal Kombat 3 onward are armored cybernetic prosthetics, a cyborg trait.', ['b']),
    stealth: d('no', 'He is a front-line brawler and military officer, and no invisibility or infiltration feat appears on the page.', ['w', 'p']),
    teleport: d('no', 'His movement is leaps, charges and grabs; no blink, portal or relocation ability is listed.', ['w']),
    healing: d('no', 'No self-repair or healing ability appears among his Energy Wave, grabs and arm strikes.', ['w']),
    giants: d('no', 'His listed height is 6 ft 4 in, well under the roughly eight foot giants line.', ['p']),
    women: d('no', 'Jax is a male soldier, the first African-American character in the series.', ['w']),
    red: d('no', 'His outfits are a yellow gi with metal forearms and later camouflage and olive military gear, with no red design.', ['w']),
    kids: d('no', 'Major Briggs is an adult career military officer in every depiction on the page.', ['w']),
    mortal: d('no', 'His armored bionic arms give him cybernetic superhuman strength, matching the campaign ruling that heavily cybernetic characters are not ordinary humans.', ['b', 'w'])
  }),

  'games:Shang Tsung': rec('games:Shang Tsung', CONT + ', soul-stealing sorcerer; Crowned Shang Tsung is a separate form record', {
    w: S(MKW + 'Shang_Tsung', 'Magic/Sorcery, Shapeshifting, Fire, Healing, Teleportation, Technology/Science, Stealth/Deception and costume sections')
  }, {
    flight: d('no', 'His listed powers are soul theft, shapeshifting, skulls, portals and necromancy; none involves flying.', ['w']),
    magic: d('yes', 'He is a sorcerer who steals souls, necromances undead monks and Soulnados, curses foes and morphs into others with Form Stealer.', ['w']),
    psychic: d('no', 'The page states that psychic and mind control powers are not among his abilities; his sorcery works by soul theft and transformation.', ['w']),
    aquatic: d('no', 'No water ability appears among his flaming skulls, portals, necromancy or shapeshifting.', ['w']),
    fire: d('yes', 'He fires flaming skulls, conjures a fiery cobra and uses fire pools, and the page ties him to fire.', ['w']),
    ice: d('no', 'The only cold link is a single Fatal Blow move, and his own powers are fire and soul based.', ['w']),
    electric: d('no', 'His projectiles are flaming skulls and soul magic, and the page lists no lightning.', ['w']),
    tech: open('He created Meat and Mileena through genetics, makes serums and booby traps, and his Forge transmutes items, which reads as inventor work, but his fighting is sorcery.',
      'Whether alchemy and genetic engineering make him an inventor for Tech Titans.', 'An owner ruling on alchemical or genetic invention versus technology.', ['w']),
    stealth: open('He is a con artist who uses makeup and disguises and moved between realms unseen by the Elder Gods, but shapeshifting is a power and not obviously stealth.',
      'Whether disguise, unseen realm-hopping and shapeshifting count as infiltration.', 'A feat of him infiltrating a place unnoticed, or an owner ruling on disguise.', ['w']),
    teleport: d('yes', 'He creates portals and uses fire pools to teleport (Mortal Kombat vs. DC Universe), digs underground to reappear, and swaps places with foes.', ['w']),
    healing: d('yes', 'Soul Steal and Soul Well restore his health, and stolen souls keep his body from aging.', ['w']),
    giants: d('no', 'He is a human-sized sorcerer; shapeshifting copies other characters and the page records no giant form.', ['w']),
    women: d('no', 'Shang Tsung is male throughout the games, whether he appears elderly or young.', ['w']),
    red: d('yes', 'From Deadly Alliance on he wears a heavy red uniform, and the 2011 and Mortal Kombat 11 robes are crimson with gold trim.', ['w']),
    kids: d('no', 'He appears as an elderly man or a young adult, never as a child.', ['w']),
    mortal: d('no', 'He is a sorcerer granted power by Shao Kahn who survives by stealing souls, so he has documented supernatural abilities.', ['w'])
  }),

  'games:Goro': rec('games:Goro', CONT + ', four-armed Shokan prince', {
    w: S(MKW + 'Goro', 'Abilities (fire), Trivia (height comparison, number of arms), age and species sections')
  }, {
    flight: d('no', 'His listed attacks are four-armed strikes, fireballs and weapons such as the Dragon Fangs; he has no flight or glide.', ['w']),
    magic: d('no', 'The page notes he serves the sorcerer Shang Tsung and lists no spell or enchanted item of his own.', ['w']),
    psychic: d('no', 'His documented powers are strength, fire and weapons; none acts on minds.', ['w']),
    aquatic: d('no', 'No water power or aquatic trait appears for this half-human, half-dragon Shokan.', ['w']),
    fire: d('yes', 'He is tied to the element of fire, shooting fireballs from his arms and mouth and breathing flame.', ['w']),
    ice: d('no', 'His elemental power is fire; the page lists no cold ability.', ['w']),
    electric: d('no', 'His projectiles are fireballs and no lightning attack is listed.', ['w']),
    tech: d('no', 'He fights with his four arms, Dragon Fangs, sais and swords, which are ordinary weapons rather than technology.', ['w']),
    stealth: d('no', 'He is a huge open-arena champion and no concealment or infiltration feat appears.', ['w']),
    teleport: d('no', 'He travels on foot with charges and strikes; no teleport or portal is listed.', ['w']),
    healing: open('The Goro page says nothing about being revived and notes he appears dead in Mortal Kombat 11, while the Shao Kahn page says Shao Kahn healed and revived him.',
      'Whether Goro was healed or revived, and whether that is his ability or Shao Kahn\'s.', 'A named game or comic scene showing Goro healing or being revived and who did it.', ['w']),
    giants: d('yes', 'Goro is a towering four-armed Shokan whose stop-motion model stands near the Predator\'s height, the series\' standard giant boss.', ['w']),
    women: d('no', 'Goro is a male Shokan prince, referred to with male pronouns throughout the page.', ['w']),
    red: open('The page does not describe his skin color and only links him to fire.',
      'What color Goro\'s skin and armor are in the roster\'s default look.', 'A render or official profile showing his coloring in the depiction the roster uses.', ['w']),
    kids: d('no', 'He is about 4,000 years old and a fully grown Shokan prince, never shown as a child.', ['w']),
    mortal: d('no', 'He is a half-dragon Shokan with four arms who breathes fire, which is superhuman physiology.', ['w'])
  }),

  'games:Motaro': rec('games:Motaro', CONT + ', Centaurian general; the Minotaur Motaro is a separate form record', {
    g: S('https://giantbomb.com/wiki/Characters/Motaro', 'Overview: charge, metal tail that fires lasers'),
    m: S('https://www.mortalkombatwarehouse.com/mko_/mk3/motaro/', 'Special Moves: Fireball, Teleport, Grab and Smack'),
    v: S('https://breezewiki.discard.no/villains/wiki/Motaro', 'Powers and Abilities: projectile reflection and teleport')
  }, {
    flight: d('no', 'His move lists give a fireball, teleport, grab and charge; the centaur body charges across the ground and nothing describes flight.', ['m', 'g']),
    magic: open('One profile calls centaurs "mystical" and his fireball is an energy projectile, but no source names a spell or magic item.',
      'Whether his energy fireball and teleport count as sorcery.', 'A bio or move description calling the fireball or teleport magical.', ['g', 'm']),
    psychic: d('no', 'His documented powers are charges, a laser tail, fireballs, projectile reflection and teleport; none acts on minds.', ['g', 'v']),
    aquatic: d('no', 'Nothing in his centaur or minotaur move lists involves water.', ['m', 'g']),
    fire: open('His Fireball is a special move in Mortal Kombat 3 and Trilogy, but the sources do not say whether it is flame or a plain energy blast.',
      'Whether the Fireball is actual fire.', 'The move description or footage of the Fireball in Mortal Kombat 3 or Trilogy.', ['m']),
    ice: d('no', 'His move list is fireball, teleport, grab and charge, with no cold attack.', ['m']),
    electric: d('no', 'His metal tail fires laser beams, which are optical or energy beams rather than lightning.', ['g']),
    tech: d('no', 'His metallic tail is part of his body and the sources give him no gadget, machine or armor.', ['g']),
    stealth: d('no', 'He is a boss who charges openly, and no invisibility or infiltration feat is documented in his move lists.', ['m', 'v']),
    teleport: d('yes', 'His Teleport special vaporizes him and reappears him behind the opponent in Mortal Kombat 3, Trilogy and Armageddon.', ['m', 'v']),
    healing: d('no', 'His move lists and powers list include no healing or regeneration.', ['m', 'v']),
    giants: open('A fan respect thread puts him at over 9 feet, but no official height source was found for the centaur form.',
      'Motaro\'s official height or size comparison.', 'An official profile or model comparison giving his height.', ['v']),
    women: d('no', 'Motaro is listed as male in the Giant Bomb character profile.', ['g']),
    red: open('The sources describe a centaur with horns and a metal tail but give no color for his skin.',
      'What color his skin and body are in the depiction the roster uses.', 'A render showing his coloring.', ['g']),
    kids: d('no', 'He is a veteran general of the Centaurian race, an adult in all appearances.', ['g', 'v']),
    mortal: d('no', 'He is a centaur with a laser-firing metal tail and a teleport, so he has superhuman physiology.', ['g', 'v'])
  })
}};
