// Researched commander relationships for the army forces (Version 3 army gap, 2026-12-11).
//
// A force fights harder for its own leaders (the profile's commanderId and LEADERS: "affinity"), and about half as
// much harder for anyone else from its own side of the story ("kin": COMRADES and ALLIES).
// A rival is the opposite case: a commander the force's own source shows as its enemy. Troops led by a
// rival fight worse. Each entry names the work that shows the hostility. The size of the effect is a
// game value set in army-beta/battle.js (COMMAND_EDGE), not a research claim.
(function(root){
'use strict';
const rival=(id,basis)=>({id,basis});
const RIVALS=Object.freeze({
  'spartans-300-film':[rival('actionmovies:xerxes','300 (2006): the Spartans die refusing to kneel to Xerxes')],
  'xerxes-infantry':[rival('actionmovies:leonidas','300 (2006): Leonidas holds the pass against them')],
  'imperial-stormtroopers':[rival('starwars:leia-organa','A New Hope: a leader of the Rebellion they hunt'),rival('starwars:luke-skywalker','A New Hope: destroyed the Death Star'),rival('starwars:han-solo','Return of the Jedi: leads the strike team on Endor')],
  'rebel-troopers':[rival('starwars:darth-vader','The Empire Strikes Back: leads the assault on Echo Base'),rival('starwars:emperor-palpatine','Return of the Jedi: the Emperor they rebel against')],
  'first-order':[rival('starwars:leia-organa','The Force Awakens: general of the Resistance'),rival('starwars:poe-dameron','The Force Awakens: Resistance commander'),rival('starwars:finn','The Force Awakens: FN-2187 deserts and fights them')],
  'trade-federation-b1':[rival('starwars:obi-wan-kenobi','The Phantom Menace: cuts through them on the flagship and Naboo'),rival('starwars:qui-gon-jinn','The Phantom Menace: cuts through them on the flagship and Naboo'),rival('starwars:anakin-skywalker','The Phantom Menace: destroys the Droid Control Ship'),rival('starwars:padme-amidala','The Phantom Menace: the queen whose world they occupy')],
  'zergling-brood':[rival('games:jim-raynor','StarCraft and Wings of Liberty: fights the Swarm from Mar Sara to Char')],
  'raynors-raiders':[rival('games:sarah-kerrigan','Wings of Liberty: the Raiders fight the Queen of Blades\' invasion')],
  'dora-milaje':[rival('mcu:killmonger','Black Panther (2018): the Dora Milaje turn on Killmonger at Mount Bashenga'),rival('mcu:thanos','Avengers: Infinity War: they hold the line against his army in Wakanda')],
  'achaeans':[rival('actionmovies:hector','Troy (2004): commander of the city they besiege'),rival('actionmovies:paris','Troy (2004): the prince whose act began the war')],
  'last-alliance':[rival('lotr:sauron','The Silmarillion, Of the Rings of Power: the Alliance was formed to overthrow him')],
  'crazy-88':[rival('actionmovies:the-bride-beatrix-kiddo','Kill Bill: Vol. 1: she cuts them down at the House of Blue Leaves')],
  'rohirrim':[rival('lotr:saruman','The Two Towers: makes war on Rohan'),rival('lotr:grima-wormtongue','The Two Towers: Saruman\'s agent who betrayed the king'),rival('lotr:witch-king-of-angmar','The Return of the King: they charge his host on the Pelennor'),rival('lotr:wulf','The Return of the King, Appendix A: takes Edoras and besieges their king'),rival('lotr:freca','The Return of the King, Appendix A: defies their king at his own council'),rival('lotr:general-targg','The War of the Rohirrim (2024): commands the army that besieges them'),rival('lotr:lord-thorne','The War of the Rohirrim (2024): betrays Edoras to their enemy')],
  'morgul-host':[rival('lotr:gandalf','The Return of the King: commands the defence of Minas Tirith against them'),rival('lotr:aragorn','The Return of the King: breaks the siege'),rival('lotr:eowyn','The Return of the King: slays their captain')],
  'moria-orcs':[rival('lotr:gimli','The Fellowship of the Ring: Durin\'s folk, whose kin they slaughtered in Moria'),rival('lotr:gandalf','The Fellowship of the Ring: fights through them in the Chamber of Mazarbul'),rival('lotr:dain-ii-ironfoot','The Lord of the Rings, Appendix A: slew Azog before the gate of Moria')],
  'chitauri':[rival('mcu:iron-man','The Avengers (2012): destroys their fleet'),rival('mcu:captain-america','The Avengers (2012): leads the defence of New York'),rival('mcu:thor','The Avengers (2012): fights them in New York'),rival('mcu:hulk','The Avengers (2012): fights them in New York')],
  'ultron-sentries':[rival('mcu:iron-man','Avengers: Age of Ultron: Ultron\'s maker and first enemy'),rival('mcu:vision','Avengers: Age of Ultron: destroys the last sentry')],
  'putty-patrol':['red','blue','black','yellow','pink','white'].map(c=>rival('rangers:'+c+'-ranger','Mighty Morphin Power Rangers: the Rangers they are made to fight')).concat(rival('rangers:zordon','Mighty Morphin Power Rangers: sealed Rita away and sends the Rangers against them')),
  'angband-host':[rival('lotr:tulkas','The Silmarillion: wrestled Morgoth down and chained him'),rival('lotr:fingolfin','The Silmarillion: High King of the Noldor at war with Angband')],
  'host-of-valinor':[rival('lotr:morgoth-melkor','The Silmarillion, War of Wrath: the host marched to cast him down'),rival('lotr:sauron','The Silmarillion: Morgoth\'s lieutenant'),rival('lotr:gothmog-lord-of-balrogs','The Silmarillion: Lord of Balrogs, captain of Angband')],
});
// Everyone else on the roster who led a force, or the army it belongs to, in its story (whole roster checked
// against all 23 armies, 2026-12-30). A profile names one commander; most armies had several. As Commander each
// of these lifts the troops exactly as the profile's own commander does.
const own=(id,basis)=>({id,basis});
const LEADERS=Object.freeze({
  'spartans-300-film':[own('actionmovies:gorgo','300: Rise of an Empire (2014): the Queen of Sparta brings the Spartans to Salamis')],
  'achaeans':[own('actionmovies:achilles','Troy (2004): leads the Myrmidons, first ashore of the Greek army')],
  'imperial-stormtroopers':[own('starwars:emperor-palpatine','Return of the Jedi: the Emperor they serve'),own('starwars:grand-moff-tarkin','A New Hope: commands the Death Star and its garrison'),own('starwars:grand-admiral-thrawn','Star Wars Rebels: commands the Imperial forces sent against Lothal'),own('starwars:director-krennic','Rogue One: commands the garrison on Scarif'),own('starwars:moff-gideon','The Mandalorian: leads an Imperial remnant and its stormtroopers'),own('starwars:grand-inquisitor','Star Wars Rebels: leads stormtroopers in the hunt for the Jedi'),own('starwars:reva','Obi-Wan Kenobi, Part V: leads the stormtrooper assault on Jabiim')],
  'rebel-troopers':[own('starwars:mon-mothma','Return of the Jedi: leader of the Rebel Alliance'),own('starwars:bail-organa','Rogue One: a founder of the Alliance on its council'),own('starwars:admiral-ackbar','Return of the Jedi: commands the attack on the second Death Star'),own('starwars:han-solo','Return of the Jedi: the general who leads the strike team on Endor'),own('starwars:luke-skywalker','The Empire Strikes Back: Commander Skywalker, who leads the defence flight on Hoth'),own('starwars:lando-calrissian','Return of the Jedi: the general who leads the fighters at Endor'),own('starwars:hera-syndulla','Star Wars Rebels and Rogue One: a general of the Alliance'),own('starwars:jyn-erso','Rogue One: leads the volunteers to Scarif'),own('starwars:cassian-andor','Rogue One: the captain who gathers the volunteers for Scarif')],
  'first-order':[own('starwars:supreme-leader-snoke','The Force Awakens: Supreme Leader of the First Order'),own('starwars:kylo-ren','The Last Jedi: takes command as Supreme Leader and leads the assault on Crait'),own('starwars:general-hux','The Force Awakens: the general who commands Starkiller Base and its troops')],
  'trade-federation-b1':[own('starwars:count-dooku','Attack of the Clones: head of the Separatists the droid army fights for'),own('starwars:general-grievous','Revenge of the Sith: general of the droid army'),own('starwars:asajj-ventress','The Clone Wars: commands battle droids for Count Dooku')],
  'dora-milaje':[own('mcu:black-panther','Black Panther (2018): the king they are sworn to'),own('mcu:shuri','Black Panther: Wakanda Forever: leads Wakanda against Talokan as the Black Panther'),own('mcu:ayo','Black Panther: Wakanda Forever: takes over from Okoye as their general')],
  'chitauri':[own('mcu:thanos','The Avengers (2012): the master who lends the army to Loki')],
  'last-alliance':[own('lotr:elendil','The Silmarillion, Of the Rings of Power: leads the Alliance with Gil-galad'),own('lotr:isildur','The Silmarillion, Of the Rings of Power: captain in the war and king after his father'),own('lotr:anarion','The Silmarillion, Of the Rings of Power: holds Gondor and falls in the siege'),own('lotr:elrond','The Fellowship of the Ring, The Council of Elrond: herald of Gil-galad, who marched with his host'),own('lotr:cirdan-the-shipwright','The Silmarillion, Of the Rings of Power: stands beside Gil-galad at the last combat'),own('lotr:thranduil','Unfinished Tales: leads the Silvan army home after Oropher falls at Dagorlad')],
  'rohirrim':[own('lotr:eomer','The Return of the King: Third Marshal of the Mark, who leads the Riders on the Pelennor once Théoden falls'),own('lotr:helm-hammerhand','The Return of the King, Appendix A: King of Rohan who leads its riders against Wulf'),own('lotr:hera','The War of the Rohirrim (2024): leads the defence of the Hornburg'),own('lotr:frealaf-hildeson','The Return of the King, Appendix A: leads the riders who retake Edoras and free Rohan')],
  'morgul-host':[own('lotr:sauron','The Return of the King: the lord of Mordor they march for'),own('lotr:gorbag','The Two Towers: captain of the Orcs of Minas Morgul')],
  'moria-orcs':[own('lotr:azog','The Lord of the Rings, Appendix A: the Orc-chieftain who ruled Moria')],
  'angband-host':[own('lotr:sauron','The Silmarillion: Morgoth\'s chief lieutenant, who held Angband for him'),own('lotr:gothmog-lord-of-balrogs','The Silmarillion: high-captain of Angband'),own('lotr:glaurung','The Silmarillion: leads the host of Angband that sacks Nargothrond')],
  'putty-patrol':[own('rangers:rita-repulsa','Mighty Morphin Power Rangers (1993): the sorceress they were made to serve'),own('rangers:goldar','Mighty Morphin Power Rangers (1993): the general who summons them and leads them into battle')],
  'host-of-valinor':[own('lotr:manwe','The Silmarillion, War of Wrath: the king whose host it is'),own('lotr:finarfin','The Silmarillion, War of Wrath: leads the Noldor of Valinor in the host')],
});
// How a commander stands with a force: one of its own leaders, one of its own people, a rival, or none of these.
// Takes the character (or only an id, which cannot tell "one of its own people" by chemistry group).
function relation(force,commander){
  const id=commander&&typeof commander==='object'?commander.id:commander;
  if(!force||!id)return {kind:'neutral',basis:''};
  if(force.commanderId===id)return {kind:'affinity',basis:'their own commander'};
  const find=list=>(list?.[force.id]||[]).find(r=>r.id===id);
  const led=find(LEADERS),hit=find(RIVALS);
  if(led)return {kind:'affinity',basis:led.basis};
  if(hit)return {kind:'rival',basis:hit.basis};
  const c=typeof commander==='object'?commander:{id};
  return sameSide(force,c)?{kind:'kin',basis:find(ALLIES)?.basis||'one of their own'}:{kind:'neutral',basis:''};
}
// Who on the roster stands on an army's own side of its story: the chemistry groups that already exist for that
// side, plus single characters. A force's rivals are never its comrades. Armies left out have none on the roster.
const COMRADES=Object.freeze({
  'spartans-300-film':{ids:['actionmovies:leonidas','actionmovies:gorgo','actionmovies:stelios']},
  'xerxes-infantry':{ids:['actionmovies:xerxes']},
  'achaeans':{ids:['actionmovies:agamemnon','actionmovies:achilles']},
  'crazy-88':{ids:['actionmovies:o-ren-ishii','actionmovies:gogo-yubari']},
  'imperial-stormtroopers':{groups:['starwars:galactic-empire']},
  'rebel-troopers':{groups:['starwars:rebel-alliance']},
  'first-order':{groups:['starwars:first-order']},
  'trade-federation-b1':{groups:['starwars:separatists'],ids:['starwars:emperor-palpatine']},
  'gungan-grand-army':{groups:['starwars:naboo']},
  'dora-milaje':{groups:['mcu:wakanda']},
  'chitauri':{ids:['mcu:loki','mcu:thanos']},
  'ultron-sentries':{ids:['mcu:ultron']},
  'last-alliance':{groups:['lotr:last-alliance','lotr:elves']},
  'rohirrim':{groups:['lotr:rohan']},
  'morgul-host':{groups:['lotr:mordor'],ids:['lotr:sauron']},
  'moria-orcs':{groups:['lotr:orcs']},
  'angband-host':{groups:['lotr:dark-lords'],ids:['lotr:gothmog-lord-of-balrogs','lotr:glaurung','lotr:ancalagon-the-black','lotr:carcharoth']},
  'host-of-valinor':{groups:['lotr:valar'],ids:['lotr:finarfin','lotr:earendil']},
  'zergling-brood':{ids:['games:sarah-kerrigan']},
  'raynors-raiders':{ids:['games:jim-raynor']},
});
// Single characters outside those groups who fought on the army's side, with the work that shows it.
const ALLIES=Object.freeze({
  'spartans-300-film':[own('games:kratos','God of War: the youngest captain of the Spartan army, before he served Ares')],
  'imperial-stormtroopers':[own('starwars:crosshair','The Bad Batch: leads an Imperial squad after Order 66')],
  'rebel-troopers':[own('starwars:captain-rex','Star Wars Rebels: fights for the Rebellion, up to the Battle of Endor'),own('starwars:ahsoka-tano','Star Wars Rebels: works for the Rebellion as Fulcrum'),own('starwars:saw-gerrera','Rogue One: leads his own rebels against the Empire'),own('starwars:chirrut-imwe','Rogue One: goes to Scarif with the volunteers'),own('starwars:baze-malbus','Rogue One: goes to Scarif with the volunteers'),own('starwars:k-2so','Rogue One: goes to Scarif with the volunteers'),own('starwars:chopper','Star Wars Rebels: serves with the Rebellion on the Ghost'),own('starwars:r2-d2','Return of the Jedi: goes to Endor with the strike team'),own('starwars:c-3po','Return of the Jedi: goes to Endor with the strike team'),own('starwars:wicket','Return of the Jedi: the Ewoks join the Rebels in the Battle of Endor')],
  'first-order':[own('starwars:emperor-palpatine','The Rise of Skywalker: the power behind Snoke and the First Order')],
  'trade-federation-b1':[own('starwars:darth-maul','The Phantom Menace: sent by Sidious to Naboo to help the Trade Federation')],
  'dora-milaje':[own('mcu:storm','Black Panther (2005) #18: marries T\'Challa and becomes Queen of Wakanda')],
  'chitauri':['ebony-maw','proxima-midnight','corvus-glaive','cull-obsidian'].map(c=>own('mcu:'+c,'Avengers: Endgame: fights in Thanos\' army beside the Chitauri')),
  'last-alliance':['aragorn','boromir','faramir','denethor-ii'].map(c=>own('lotr:'+c,'The Silmarillion, Of the Rings of Power: a man of Gondor, the realm Elendil and his sons founded and took to this war')),
  'rohirrim':[own('lotr:aragorn','The Two Towers: fights beside them at Helm\'s Deep'),own('lotr:gandalf','The Two Towers: brings the relief to Helm\'s Deep'),own('lotr:legolas','The Two Towers: fights beside them at Helm\'s Deep'),own('lotr:gimli','The Two Towers: fights beside them at Helm\'s Deep')],
  'moria-orcs':[own('lotr:sauron','The Lord of the Rings, Appendix B: peoples Moria with his creatures'),own('lotr:durin-s-bane','The Fellowship of the Ring: comes with them against the Fellowship in Moria')],
  'angband-host':[own('lotr:durin-s-bane','The Lord of the Rings, Appendix A: a Balrog of Morgoth that fled the fall of Angband')],
  'host-of-valinor':[own('lotr:thorondor','The Silmarillion, War of Wrath: leads the great birds against the dragons')],
  'putty-patrol':[own('rangers:scorpina','Mighty Morphin Power Rangers (1993): fights the Rangers beside them for Rita'),own('rangers:lord-zedd','Mighty Morphin Power Rangers (1994): takes command of Rita\'s forces')],
  'pandoran-riders':[own('actionmovies:neytiri','Avatar (2009): an ikran rider who fights with them in the Hallelujah Mountains')],
  'protoss-zealots':[own('games:jim-raynor','StarCraft: fights beside Tassadar and Fenix for Aiur')],
});
function sameSide(force,c){
  const side=COMRADES[force.id],named=list=>!!list[force.id]?.some(r=>r.id===c.id);
  return named(LEADERS)||named(ALLIES)||!!(side?.ids?.includes(c.id)||side?.groups?.some(g=>(c.g||[]).includes(g)));
}
function comrade(force,c){
  return !!(force&&c&&relation(force,c).kind!=='rival'&&(force.commanderId===c.id||sameSide(force,c)));
}
const api={RIVALS,LEADERS,COMRADES,ALLIES,relation,comrade};
if(root)root.DA_ARMY_COMMAND=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:typeof globalThis!=='undefined'?globalThis:null);
