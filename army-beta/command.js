// Researched commander relationships for the army forces (Version 3 army gap, 2026-12-11).
//
// A force already fights harder for its own leader (the profile's commanderId: "affinity").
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
  'rohirrim':[rival('lotr:saruman','The Two Towers: makes war on Rohan'),rival('lotr:grima-wormtongue','The Two Towers: Saruman\'s agent who betrayed the king'),rival('lotr:witch-king-of-angmar','The Return of the King: they charge his host on the Pelennor')],
  'morgul-host':[rival('lotr:gandalf','The Return of the King: commands the defence of Minas Tirith against them'),rival('lotr:aragorn','The Return of the King: breaks the siege'),rival('lotr:eowyn','The Return of the King: slays their captain')],
  'moria-orcs':[rival('lotr:gimli','The Fellowship of the Ring: Durin\'s folk, whose kin they slaughtered in Moria'),rival('lotr:gandalf','The Fellowship of the Ring: fights through them in the Chamber of Mazarbul'),rival('lotr:dain-ii-ironfoot','The Lord of the Rings, Appendix A: slew Azog before the gate of Moria')],
  'chitauri':[rival('mcu:iron-man','The Avengers (2012): destroys their fleet'),rival('mcu:captain-america','The Avengers (2012): leads the defence of New York'),rival('mcu:thor','The Avengers (2012): fights them in New York'),rival('mcu:hulk','The Avengers (2012): fights them in New York')],
  'ultron-sentries':[rival('mcu:iron-man','Avengers: Age of Ultron: Ultron\'s maker and first enemy'),rival('mcu:vision','Avengers: Age of Ultron: destroys the last sentry')],
  'putty-patrol':['red','blue','black','yellow','pink','white'].map(c=>rival('rangers:'+c+'-ranger','Mighty Morphin Power Rangers: the Rangers they are made to fight')),
  'angband-host':[rival('lotr:tulkas','The Silmarillion: wrestled Morgoth down and chained him'),rival('lotr:fingolfin','The Silmarillion: High King of the Noldor at war with Angband')],
  'host-of-valinor':[rival('lotr:morgoth-melkor','The Silmarillion, War of Wrath: the host marched to cast him down'),rival('lotr:sauron','The Silmarillion: Morgoth\'s lieutenant'),rival('lotr:gothmog-lord-of-balrogs','The Silmarillion: Lord of Balrogs, captain of Angband')],
});
// How a commander stands with a force: its own leader, a rival, or neither.
function relation(force,commanderId){
  if(!force||!commanderId)return {kind:'neutral',basis:''};
  if(force.commanderId===commanderId)return {kind:'affinity',basis:'their own commander'};
  const hit=(RIVALS[force.id]||[]).find(r=>r.id===commanderId);
  return hit?{kind:'rival',basis:hit.basis}:{kind:'neutral',basis:''};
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
function comrade(force,c){
  const side=force&&c&&COMRADES[force.id];
  if(!side||relation(force,c.id).kind==='rival')return false;
  return !!(side.ids?.includes(c.id)||side.groups?.some(g=>(c.g||[]).includes(g)));
}
const api={RIVALS,COMRADES,relation,comrade};
if(root)root.DA_ARMY_COMMAND=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:typeof globalThis!=='undefined'?globalThis:null);
