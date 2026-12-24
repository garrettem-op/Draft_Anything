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
    tech: d('no', 'His props are a flash camera, exploding sunglasses and brass knuckles, everyday movie-set gear used for show rather than advanced equipment.', ['w']),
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
    psychic: d('no', 'Steering her wind traps in Mortal Kombat 1 is part of her fan-driven wind magic, and the page says she has no self-powered mind control.', ['w']),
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
    red: d('no', 'Black, white, khaki and camouflage outfits dominate across the games, and the red sits in his bionic eye and in the trim of two costumes.', ['w']),
    kids: d('no', 'Kano is an adult in every version; the Mortal Kombat 11 past Kano is a younger adult.', ['w']),
    mortal: d('no', 'He is a cyborg whose eye laser and heart implant exceed human physiology, matching the campaign ruling that heavily cybernetic characters such as General Grievous are not ordinary humans.', ['w'])
  }),

  'games:Sonya Blade': rec('games:Sonya Blade', CONT + ', Special Forces officer', {
    w: S(MKW + 'Sonya_Blade', 'Powers (Energy Rings, Flying Kick, Fire Kiss), technology (wrist devices, drone, grenades, techno-portals), age and outfits sections')
  }, {
    flight: d('no', 'Flying Kick and Face Planter are leaping strikes; the page gives her no pilot role, since Black Hawk is only a radio callsign.', ['w']),
    magic: d('no', 'Mortal Kombat 2011 explains her Energy Rings as a high-tech weapon worn on her wrists and not magical in origin, and the rest of her kit is training and equipment.', ['w']),
    psychic: d('no', 'Her kit is Special Forces weapons, wrist devices and energy rings; nothing on the page reads or controls minds.', ['w']),
    aquatic: d('no', 'No water ability or aquatic role appears in her soldier kit.', ['w']),
    fire: d('yes', 'Her Kiss of Death blows a flame that burns the opponent, a trademark finisher since the first Mortal Kombat, and her combat drone carries a flamethrower.', ['w']),
    ice: d('no', 'Nothing in her energy, gadget or grenade kit freezes or chills anything.', ['w']),
    electric: d('yes', 'She fights with stun grenades that electrocute foes and a combat drone fitted with an electroshock weapon and electric homing missiles.', ['w']),
    tech: d('yes', 'Her wrist-mounted devices, K.A.T. sentry turret, MKX drone, grenades and techno-portal tech are documented gadgets.', ['w']),
    stealth: d('no', 'The Covert Ops variation is a fighting style, and the page lists no invisibility or infiltration feat for her.', ['w']),
    teleport: d('yes', 'Her wrist device opens techno-portals that she steps through in Mortal Kombat vs. DC Universe, although they are unstable.', ['w']),
    healing: d('no', 'Her listed abilities include no regeneration or healing of herself or others.', ['w']),
    giants: d('no', 'She is a human soldier at ordinary human size, and none of her devices change her size.', ['w']),
    women: d('yes', 'Sonya is female and the series\' first female character, added to an all-male cast.', ['w']),
    red: d('no', 'The page describes her outfits as green, black, white, blue and gray, with no red costume element.', ['w']),
    kids: d('no', 'She is an adult soldier born in 1987 per the Mortal Kombat 11 file; the younger Sonya Kronika brings forward is still an adult.', ['w']),
    mortal: d('yes', 'She is a human Special Forces officer whose fighting comes from training and carried equipment, including the wrist devices that make her Energy Rings.', ['w'])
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
    tech: d('yes', 'He calls himself an inventor, engineered Mileena and Meat through genetic experiments, brews serums and runs a Forge that builds new gear.', ['w']),
    stealth: d('yes', 'As Damashi he slipped into another timeline unrecognized and steered its rulers, and he impersonates Raiden in Shaolin Monks.', ['w']),
    teleport: d('yes', 'He creates portals and uses fire pools to teleport (Mortal Kombat vs. DC Universe), digs underground to reappear, and swaps places with foes.', ['w']),
    healing: d('yes', 'Soul Steal and Soul Well restore his health, and stolen souls keep his body from aging.', ['w']),
    giants: d('no', 'He is a human-sized sorcerer; shapeshifting copies other characters and the page records no giant form.', ['w']),
    women: d('no', 'Shang Tsung is male throughout the games, whether he appears elderly or young.', ['w']),
    red: d('yes', 'From Deadly Alliance on he wears a heavy red uniform, and the 2011 and Mortal Kombat 11 robes are crimson with gold trim.', ['w']),
    kids: d('no', 'He appears as an elderly man or a young adult, never as a child.', ['w']),
    mortal: d('no', 'He is a sorcerer granted power by Shao Kahn who survives by stealing souls, so he has documented supernatural abilities.', ['w'])
  }),

  'games:Goro': rec('games:Goro', CONT + ', four-armed Shokan prince', { pic: S('https://comicvine.gamespot.com/goro/4005-15719/', 'Character picture: tan-orange skin, red belt, blue trunks; owner ruling 2026-12-24 (Seeing Red picture review)'),
     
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
    healing: d('no', 'Shao Kahn healed and revived the defeated Goro, so the recovery was another ruler\'s power and Goro does not mend himself or others.', ['w']),
    giants: d('yes', 'Goro is a towering four-armed Shokan whose stop-motion model stands near the Predator\'s height, the series\' standard giant boss.', ['w']),
    women: d('no', 'Goro is a male Shokan prince, referred to with male pronouns throughout the page.', ['w']),
    red: d('no', 'Goro is shown with tan-orange skin and only a red belt over blue trunks, so red is an accent. The project owner viewed the picture and ruled him not red.', ['pic']),
    kids: d('no', 'He is about 4,000 years old and a fully grown Shokan prince, never shown as a child.', ['w']),
    mortal: d('no', 'He is a half-dragon Shokan with four arms who breathes fire, which is superhuman physiology.', ['w'])
  }),

  'games:Motaro': rec('games:Motaro', CONT + ', Centaurian general; the Minotaur Motaro is a separate form record', { pic: S('https://fightersgeneration.com/characters2/motaro.html', 'Full-body art: brown centaur body, blue metal tail; owner ruling 2026-12-24 (Seeing Red picture review)'),
      bc: S('https://bleedingcool.com/collectibles/motaro-mortal-kombat-3-storm-collectibles', 'Figure size: stands 9.5 inches tall, 240mm'),
      ty: S('https://www.toyark.com/?p=395576', 'Storm Collectibles Motaro announcement: 1:12 scale, 240 mm tall'),
     
    g: S('https://giantbomb.com/wiki/Characters/Motaro', 'Overview: charge, metal tail that fires lasers'),
    m: S('https://www.mortalkombatwarehouse.com/mko_/mk3/motaro/', 'Special Moves: Fireball, Teleport, Grab and Smack'),
    v: S('https://breezewiki.discard.no/villains/wiki/Motaro', 'Powers and Abilities: projectile reflection and teleport')
  }, {
    flight: d('no', 'His move lists give a fireball, teleport, grab and charge; the centaur body charges across the ground and nothing describes flight.', ['m', 'g']),
    magic: d('no', 'His kit is a metal tail that concentrates energy into shots, reflective skin, a teleport and a charge, with no spell or enchanted item among them.', ['g', 'm']),
    psychic: d('no', 'His documented powers are charges, a laser tail, fireballs, projectile reflection and teleport; none acts on minds.', ['g', 'v']),
    aquatic: d('no', 'Nothing in his centaur or minotaur move lists involves water.', ['m', 'g']),
    fire: d('no', 'The shot his tail fires is concentrated energy, described as lasers and energy blasts, so the move called Fireball is not flame.', ['g', 'm']),
    ice: d('no', 'His move list is fireball, teleport, grab and charge, with no cold attack.', ['m']),
    electric: d('no', 'His metal tail fires laser beams, which are optical or energy beams rather than lightning.', ['g']),
    tech: d('no', 'His metallic tail is part of his body and the sources give him no gadget, machine or armor.', ['g']),
    stealth: d('no', 'He is a boss who charges openly, and no invisibility or infiltration feat is documented in his move lists.', ['m', 'v']),
    teleport: d('yes', 'His Teleport special vaporizes him and reappears him behind the opponent in Mortal Kombat 3, Trilogy and Armageddon.', ['m', 'v']),
    healing: d('no', 'His move lists and powers list include no healing or regeneration.', ['m', 'v']),
    giants: d('yes', 'The licensed 1:12 scale Motaro stands about 9.5 inches (240 mm), which scales to roughly nine and a half feet, matching the over nine feet in a feat compilation.', ['ty', 'bc']),
    women: d('no', 'Motaro is listed as male in the Giant Bomb character profile.', ['g']),
    red: d('no', 'Motaro is shown as a brown centaur with a blue metal tail and harness. One comic panel colors his horse half dark red, but his usual look is brown. The project owner viewed the picture and ruled him not red.', ['pic']),
    kids: d('no', 'He is a veteran general of the Centaurian race, an adult in all appearances.', ['g', 'v']),
    mortal: d('no', 'He is a centaur with a laser-firing metal tail and a teleport, so he has superhuman physiology.', ['g', 'v'])
  })
}};
