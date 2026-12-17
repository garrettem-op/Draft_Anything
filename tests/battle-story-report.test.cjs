const test=require('node:test');
const assert=require('node:assert/strict');
const {resolveBrawlCombat}=require('../data/brawl-combat.js');
const {daComparison,daBattleStory}=require('../data/after-action.js');
global.esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const rng=seed=>{let s=seed>>>0;return()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);};
const team=tag=>({rating:85,rows:['tk1','tk2','d1','d2','d3'].map((id,i)=>({pos:{id,ab:id.startsWith('t')?'TNK':'DPS',tank:id.startsWith('t')},cand:{id:tag+i,n:tag+' '+i,pool:'mcu',a:Array(12).fill(65+i*3)},fit:75+i}))});
test('story beats are chronological actual hits and preserve all eliminations, without affecting outcome',()=>{
  const A=team('A'),B=team('B');
  for(let seed=1;seed<=12;seed++){
    const traced=resolveBrawlCombat(A,B,[85,85],rng(seed),{trace:true});
    const normal=resolveBrawlCombat(A,B,[85,85],rng(seed));
    const {events,...rest}=traced;
    assert.deepEqual(normal,rest);
    const hits=events.filter(e=>e.type==='hit');
    const beats=normal.storyEvents;
    assert.ok(beats.length<=17);
    assert.equal(beats.filter(e=>e.ko).length,hits.filter(e=>e.ko).length);
    for(let i=0;i<beats.length;i++){
      const b=beats[i],h=hits[b.seq];
      assert.ok(h);
      assert.equal(b.round,h.round);
      assert.equal(b.incoming,h.incoming);
      assert.equal(b.ko,h.ko);
      assert.equal(b.move,h.move);
      assert.equal(b.attacker,normal.sides[h.side].fighters.find(f=>f.id===h.attacker).name);
      assert.equal(b.target,normal.sides[1-h.side].fighters.find(f=>f.id===h.target).name);
      if(i)assert.ok(b.seq>beats[i-1].seq);
    }
    const html=daComparison('brawl',A,B,normal.sides[0].kos,normal.sides[1].kos,'Left','Right','test',{combat:normal});
    for(const label of ['Battle Story','Battle Statistics','Damage dealt','Damage taken','Damage blocked','Eliminations','Combat Analysis','Casualties &amp; survivors'])assert.ok(html.includes(label),label);
    for(const f of normal.sides.flatMap(s=>s.fighters))assert.ok(html.includes(f.name));
    const section=html.match(/<section class="da-battle-stats da-fighter-stats">[\s\S]*?<\/section>/)[0];
    const cards=[...section.matchAll(/<article class="da-battle-cell da-fighter-card" data-fighter="([^"]+)">([\s\S]*?)<\/article>/g)];
    const fighters=normal.sides.flatMap(s=>s.fighters);
    assert.equal(cards.length,fighters.length,'one statistics card per fighter');
    for(const f of fighters){
      const matches=cards.filter(c=>c[1]===f.id);
      assert.equal(matches.length,1);
      const card=matches[0][2];
      for(const key of ['dmg','abs','mit','kos','hp'])assert.ok(card.includes('data-metric="'+key+'"'),key);
      for(const key of ['dmg','abs','mit','kos']){
        const max=Math.max(1,...fighters.map(x=>Number(x[key])||0));
        const metric=card.match(new RegExp('data-metric="'+key+'"[\\s\\S]*?style="width:([^%]+)%"'));
        assert.ok(metric);
        assert.ok(Math.abs(Number(metric[1])-100*(Number(f[key])||0)/max)<1e-9);
      }
      assert.ok(card.includes(f.hp>0?'Survived':'Eliminated'));
    }
    const swapped={...normal,sides:[...normal.sides].reverse(),winner:1-normal.winner};
    const story=daBattleStory(swapped,'Right','Left','test');
    assert.ok(story.includes((normal.winner===0?'Left':'Right')+' stands victorious'));
  }
});
test('archived fight reports do not reconstruct unrecorded blows',()=>{
  const A=team('A'),B=team('B');
  const {storyEvents,...old}=resolveBrawlCombat(A,B,[85,85],rng(11));
  const story=daBattleStory(old,'Left','Right','old');
  assert.match(story,/individual attacks were not saved/);
  assert.doesNotMatch(story,/dealing \d+ damage/);
});
test('a fight report leads with one damage bar per character and a story without rounds or figures',()=>{
  const {daDamageBars}=require('../data/after-action.js');
  const A=team('A'),B=team('B');
  for(let seed=1;seed<=12;seed++){
    const combat=resolveBrawlCombat(A,B,[85,85],rng(seed));
    const story=daBattleStory(combat,'Left','Right','novel-'+seed);
    assert.doesNotMatch(story,/\bround\b/i,'no mention of rounds');
    assert.doesNotMatch(story.replace(/[AB] \d/g,''),/\d/,'no figures in the story');
    assert.equal(story,daBattleStory(combat,'Left','Right','novel-'+seed),'same seed, same story');
    for(const e of combat.storyEvents.filter(x=>x.ko))assert.ok(story.includes(e.target),'every fall is told');
    const bars=daDamageBars(combat,A,B,'Left','Right'),fighters=combat.sides.flatMap(s=>s.fighters);
    const rows=[...bars.matchAll(/<div class="da-damage-row[^"]*" data-fighter="([^"]+)">[\s\S]*?style="width:([^%]+)%"[\s\S]*?<b class="num">(\d+)<\/b>/g)];
    assert.equal(rows.length,fighters.length);
    const max=Math.max(1,...fighters.map(f=>f.dmg));
    for(const f of fighters){const row=rows.find(r=>r[1]===f.id);assert.equal(Number(row[3]),f.dmg);assert.ok(Math.abs(Number(row[2])-100*f.dmg/max)<1e-9);}
    const html=daComparison('brawl',A,B,combat.sides[0].kos,combat.sides[1].kos,'Left','Right','novel-'+seed,{combat,contextHTML:'<i id="ctx"></i>'});
    const fold=html.indexOf('<summary>Full breakdown</summary>');
    assert.ok(html.indexOf('da-damage"')>0&&html.indexOf('da-damage"')<html.indexOf('da-novel')&&html.indexOf('da-novel')<fold,'bars, then story, then the fold');
    for(const inside of ['id="ctx"','da-sharebar','Battle Statistics','Combat Analysis'])assert.ok(html.indexOf(inside)>fold,inside+' is inside the fold');
  }
});
