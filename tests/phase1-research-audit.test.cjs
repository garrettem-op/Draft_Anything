const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {collectPhase1Research}=require('../tools/phase1-research-audit.cjs');
let full=null;
function load(){if(!full)full=collectPhase1Research();return full;}
const base=(pool,n,tag)=>load().pools[pool].base[n].decisions[tag];
const form=(pool,key,tag)=>load().pools[pool].forms[key].decisions[tag];

test('all source characters and forms have exactly 16 decisions',()=>{
 const r=load();
 assert.equal(r.summary.base,1525);
 assert.equal(r.summary.forms,351); // 348 -> 351 on 2027-01-02: Cleft the Boy Chin Wonder, Barnacle Man, Extremis Killian
 // 337 -> 348 on 2027-01-02: the eleven aliens of Ben Tennyson
 // 336 -> 337 on 2026-12-31: Wraith of the Hornburg (Helm Hammerhand)
 // 330 -> 336 on 2026-12-31: the six forms of The Boys pool
 // 327 -> 330 on 2026-12-31: Law of Heaven and Earth (Sun Wukong), Thermonuclear and Evolved Godzilla
 //  318 -> 327 on 2026-12-24: Goliath (Clint Barton), Hobgoblin (Ned Leeds), Angrir, Breaker of Souls, Fist of the Beast, War Machine Armor (Frank Castle), Overkill, Red Onslaught, Phoenix (Maya Lopez), Batman (Superheavy)
 // 317 -> 318 on 2026-12-24: The Outsider (Alfred Pennyworth)
 assert.equal(r.summary.cells,(1525+351)*16);
 assert.equal(Object.keys(r.pools).length,14);
 for(const [pool,items] of Object.entries(r.pools)){
   for(const [name,c] of Object.entries(items.base))
     assert.deepEqual(Object.keys(c.decisions).sort(),r.rules.slice().sort(),pool+':'+name);
   for(const [name,f] of Object.entries(items.forms))
     assert.deepEqual(Object.keys(f.decisions).sort(),r.rules.slice().sort(),name);
 }
 assert.equal(r.gate.phase1Complete,false);
});
test('NBA human classification is researched and all 12 power tags are negative',()=>{
 for(const [name,c] of Object.entries(load().pools.nba.base)){
   assert.equal(c.decisions.mortal.decision,'yes',name);
   assert.equal(c.decisions.women.decision,'no',name);
   assert.equal(c.decisions.kids.decision,'no',name);
   // Owner ruling (GMAN, 2026-12-23): NBA picks go by jersey color, so every one is decided.
   assert.ok(['yes','no'].includes(c.decisions.red.decision),name);
   for(const power of ['flight','magic','psychic','aquatic','fire','ice','electric','tech','stealth','teleport','healing','giants'])
     assert.equal(c.decisions[power].decision,'no',name+' '+power);
 }
});
test('specific ability evidence and researched negative disputes are distinct from absence',()=>{
 assert.equal(base('mcu','Doctor Strange','magic').decision,'yes');
 assert.equal(base('mcu','Hawkeye','stealth').decision,'no');
 assert.equal(base('pokemon','Snorlax','giants').decision,'no');
 // The Watcher was this example until his flight was sourced on 2026-12-24; Silver Surfer is held for review.
 assert.equal(base('mcu','Silver Surfer','aquatic').decision,'needs-review');
 assert.equal(base('mcu','The Watcher','flight').decision,'yes');
 assert.equal(base('games','Blinky','red').decision,'yes');
 assert.equal(base('mcu','Cosmo the Spacedog','women').decision,'yes');
 assert.equal(base('harrypotter','Hedwig','women').decision,'yes');
 assert.equal(base('lotr','Shelob','women').decision,'yes');
 assert.equal(base('muppets','Curly Bear','women').decision,'yes');
 assert.equal(base('mcu','Thanos','women').decision,'no');
 assert.equal(base('starwars','Jabba the Hutt','women').decision,'no');
 assert.equal(base('pokemon','Charmander','red').decision,'no');
});
test('alternate form research uses exact identity instead of copied baseline tags',()=>{
 assert.equal(form('pokemon','pokemon:Snorlax|Gigantamax Snorlax','giants').decision,'yes');
 assert.equal(form('pokemon','pokemon:Ninetales|Alolan Ninetales','ice').decision,'yes');
 assert.equal(form('pokemon','pokemon:Ninetales|Alolan Ninetales','fire').decision,'no');
 assert.equal(form('games','games:Sonic the Hedgehog|Super Sonic','flight').decision,'yes');
 assert.equal(form('games','games:Mario|Ice Mario','ice').decision,'yes');
 assert.equal(form('toons','toons:Simba|Adult King Simba','kids').decision,'no');
 assert.equal(form('mcu','mcu:Iron Man|Godbuster Iron Man','tech').decision,'yes');
 assert.equal(form('dc','dc:Batman|Hellbat Armor Batman','tech').decision,'yes');
});
test('variant gender identity is independently reviewed, without inheriting other combat or Campaign traits',()=>{
 const phoenix=load().pools.mcu.forms['mcu:Jean Grey|White Phoenix of the Crown'];
 assert.equal(phoenix.decisions.women.decision,'yes');
 assert.equal(phoenix.decisions.red.decision,'no','reviewed 2026-12-24: the costume is white and gold');
 assert.equal(phoenix.decisions.magic.decision,'no','reviewed 2026-12-24: cosmic power, not magic');
 assert.equal(form('mcu','mcu:Thanos|King Thanos','women').decision,'no');
 assert.equal(form('mcu','mcu:Silver Surfer|Silver Surfer Black','women').decision,'no');
 assert.equal(form('games','games:Princess Peach|Radiant Peach','women').decision,'yes');
 assert.equal(form('toons','toons:Elsa|Fifth Spirit Elsa','women').decision,'yes');
 const ratio=load().summary.formIdentityYes+load().summary.formIdentityNo;
 assert.ok(ratio>=190);
});
test('committed research snapshots are in sync with the exact live roster',()=>{
 const r=load(),dir=path.join(__dirname,'../docs/phase1-research');
 const summary=JSON.parse(fs.readFileSync(path.join(dir,'summary.json'),'utf8'));
 assert.deepEqual(summary.summary,r.summary);
 for(const [pool,data] of Object.entries(r.pools)){
   const snapshot=JSON.parse(fs.readFileSync(path.join(dir,pool+'.json'),'utf8'));
   function mismatch(a,b,loc=''){
     if(a===b)return null;
     if(!a||!b||typeof a!=='object'||typeof b!=='object')return loc+': '+JSON.stringify(a)+' != '+JSON.stringify(b);
     for(const k of new Set([...Object.keys(a),...Object.keys(b)])){
       const diff=mismatch(a[k],b[k],loc+'.'+k);
       if(diff)return diff;
     }
     return null;
   }
   assert.equal(mismatch(snapshot,data),null,pool);
 }
});

test('Star Wars source-linked #82 batch documents individual visual, age and synthetic-body negatives',()=>{
 const selected=[
  ['Yoda','red'],['Yoda','kids'],['Darth Vader','red'],['Boba Fett','kids'],
  ['Captain Phasma','red'],['Chopper','red'],['R2-D2','mortal'],
  ['IG-11','mortal'],['Battle Droid','mortal'],['Droideka','mortal'],
  ['General Grievous','mortal'],['Grogu','red'],['Omega','red']
 ];
 for(const [name,tag] of selected){
  const f=base('starwars',name,tag);
  assert.equal(f.decision,'no',name+' '+tag);
  // Since 2026-12-17 the Star Wars 16-tag disposition ledger supersedes the #82 review; both cite a Star Wars source.
  assert.ok(['individual-trait-review','disposition-ledger'].includes(f.status),name+' '+tag+' '+f.status);
  assert.ok(f.reason.length>45);
  assert.match(f.source,/^https:\/\/(www\.starwars\.com\/databank\/|starwars\.fandom\.com\/wiki\/)/);
 }
 // Do not collapse continuity ambiguities into unresearched blanket negatives: since 2026-12-17 the disposition ledger
 // decides Ahsoka's and Luke's ages with a reason that names the teenage depiction and the adult one the roster uses.
 for(const name of ['Ahsoka Tano','Luke Skywalker']){
  const f=base('starwars',name,'kids');
  assert.equal(f.status,'disposition-ledger',name);
  assert.match(f.reason,/teenage|19 in A New Hope/,name);
 }
 // 17840 -> 17838 on 2026-11-27: owner ruling PR #678 resolved Shelob and Carcharoth giants to yes.
 // 17838 -> 17820 the same day: PR #679 reviewed 18 form-specific Variant Surge decisions.
 // 17820 -> 17817 on 2026-11-29: V1 PR #707 (Skyborne for Jean Grey, Sam Eagle, Hoots the Owl) carried into V2.
 // 17817 -> 17815 on 2026-12-03: owner approved standard Link and Ancient Hero armor for Young Guns.
 // Captain Rex now has a sourced Tech Titans grant.
 // 18839 -> 18294 on 2026-12-11: the campaign tag disposition ledger reviewed all 784 tags of the 38 additions and 11 forms from
 // PRs #749, #751, #752 and #754: 473 needs-review -> no, 73 needs-review -> yes, Cammy flight yes -> no (animated-series
 // pilot role is another continuity) and Son teleport yes -> open (the cited page does not name teleportation). 153 stay open.
 // 18294 -> 18293 on 2026-12-12: Black Panther stealth (Sambisa ambush, Civil War) reviewed to yes.
 // 18293 -> 18267 the same day: stealth sweep batch 1 reviewed 26 legacy-pool characters to yes (Action Movies is outside phase 1).
 // 18267 -> 18266 the same day: verified Odin in Destroyer Armor for Shock Troopers.
 // 18266 -> 18262 on 2026-12-13: Arcane Assembly resolved the two base grants, a derived DC classification and the Void form ruling.
 // 18262 -> 18260 the same day: verified Apocalypse and the Kuurth form for Giant Problems.
 // 18260 -> 18259 on 2026-12-14: verified Aladdin's stealth feat for Ghost Protocol.
 // 18259 -> 18257 on 2026-12-15: sourced physiology rulings for Troll Chieftain and Daredevil.
 // 18257 -> 18208 on 2026-12-17: catch-up batch 1 reviewed 16 Toons, LOTR and Harry Potter forms (49 decisions).
 // 18208 -> 18093 on 2026-12-17: catch-up batch 2 reviewed 115 form decisions for 77 grandfathered MCU and DC Variant Surge forms.
 // 18093 -> 18081 on 2026-12-17: Pokémon catch-up batch 9 reviewed 12 form tags (Alolan/Galarian Meowth, Alolan Muk,
 // Partner Pikachu, Mega Venusaur): Partner Pikachu electric, aquatic and flight yes; nine giants/flight no.
 // 18081 -> 18071 on 2026-12-17: Pokémon catch-up part 1 reviewed 10 tags across Mega Blastoise, Galarian Farfetch'd, Mega Gengar,
 // Mega Gyarados and Mega Kangaskhan (2 each).
 // 18071 -> 18055 on 2026-12-17: Star Wars catch-up batch 5 reviewed the eight Star Wars forms (14 yes, 2 no).
 // 18055 -> 18019 on 2026-12-17: catch-up batch 4 (Games part 2) reviewed 36 form tags (19 yes, 17 no) for 29 forms that had none.
 // 18019 -> 16989 on 2026-12-17: catch-up batch 3 (Games part 1) gave all 16 tags of 59 grandfathered Games characters and
 // 17 forms a reviewed disposition, replacing their needs-review placeholders.
 // 16989 -> 15646 on 2026-12-17: the Star Wars 16-tag catch-up gave all 98 grandfathered Star Wars characters and their
 // 8 forms a reviewed disposition, replacing their needs-review placeholders.
 // 15646 -> 15645 on 2026-12-19: editing hub owner ruling (set-mxuxdeh9) settled Superboy (Conner Kent) ice as yes.
 // 15645 -> 15636 on 2026-12-20: the 10 editing hub ruling challenges (owner rulings) settled 9 needs-review tags as yes.
 // 15636 -> 15635 on 2026-12-21: editing hub owner ruling (set-mxxnx3qi) settled Odin electric as yes.
 // 15635 -> 15633 on 2026-12-22: owner ruling settled healing as yes for Doctor Strange and his Black Priest form.
 // 15633 -> 15631 on 2026-12-23: Magneto and the Kuurth form reviewed to yes for Seeing Red.
 // 15631 -> 15516 the same day: Seeing Red review of the picks whose recorded main color is red.
 // 15516 -> 15410 the same day: owner ruling settles red for all NBA picks by jersey color.
 // 15410 -> 15407 the same day: Mind Games rulings for Anti-Monitor, Lucifer Morningstar and Mister Mxyzptlk.
 // 15407 -> 14549 on 2026-12-24: hourly campaign check, DC, first 52 characters and their 18 forms.
 // 14549 -> 13714 on 2026-12-24: hourly campaign check, DC, 50 more characters and 18 forms.
 // 13714 -> 12894 on 2026-12-24: hourly campaign check, Marvel, first 43 characters and 21 forms.
 // 12894 -> 12077 on 2026-12-24: hourly campaign check, Marvel, 43 more characters and 20 forms.
 // 12077 -> 11382 on 2026-12-24: hourly campaign check, Marvel, 39 characters and 15 forms (Mole Man to Sprite).
 // 11382 -> 10880 on 2026-12-24: hourly campaign check, Marvel, 28 characters and 11 forms (Star-Lord to Zeus).
 // 10880 -> 10740 on 2026-12-24: hourly campaign check, The two Flashes, Thor and their eight forms.
 // 10740 -> 10025 on 2026-12-24: hourly campaign check, Video Games, King Dedede to Ratchet.
 // 10025 -> 9410 on 2026-12-24: hourly campaign check, Video Games, Rayman to Zelda.
 // 9410 -> 8658 on 2026-12-24: hourly campaign check, Cartoons, Aang to Leonardo.
 // 8658 -> 7432 on 2026-12-24: hourly campaign check, Cartoons, Lightning McQueen to Zuko.
 // 7432 -> 5960 on 2026-12-24: hourly campaign check, Harry Potter.
 // 5960 -> 4280 on 2026-12-24: hourly campaign check, Middle-earth.
 // 4280 -> 1698 on 2026-12-24: hourly campaign check, Pokémon.
 // 1698 -> 219 on 2026-12-24: hourly campaign check, Muppets.
 // 219 -> 83 on 2026-12-24: hourly campaign check, questions the first batches left open.
 assert.equal(load().summary.needsReview,66);
});

test('issue #646: Supergirl teenage classification is source-linked',()=>{
 const f=base('dc',"Supergirl (Kara Zor-El)",'kids');
 assert.equal(f.decision,'yes');
 // The 2026-12-24 campaign check settled every tag for her in the disposition ledger, with the same source.
 assert.equal(f.status,'disposition-ledger');
 assert.ok(f.source.startsWith("https://www.dc.com/blog/2016/08/11/karas-back-steve-orlando-takes-supergirl-to-new-heights"),f.source);
 assert.equal(form('dc','dc:Supergirl (Kara Zor-El)|Red Lantern Supergirl','kids').decision,'yes');
});
