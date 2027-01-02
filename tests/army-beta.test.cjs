const test = require('node:test');
const assert = require('node:assert/strict');
const {loadApp} = require('./helpers/option-c-app-harness.cjs');

test('every ordered army matchup resolves on every battlefield with reproducible, conserved outcomes',async()=>{
  const {fields,forceIds,startBattle,validateForce,cpuPick}=await import('../army-beta/battle.mjs');
  const {verify}=await import('../army-beta/core.mjs');
  const app=loadApp();
  const teams=app.run("randomRosters('brawl',getCands('mcu'),2,rngFrom(247)).map(r=>teamScore('brawl',r))");
  const combat=app.sandbox.DA_BRAWL_COMBAT;
  const forces=forceIds.map(id=>validateForce(require('../army-beta/profiles/'+id+'.json')));
  for(const force of forces.filter(f=>f.commanderId !== null)) assert.ok(app.run("BUILTIN.filter(k=>k!=='mashup').flatMap(getCands)").some(c=>c.id===force.commanderId));
  let independentBattles=0;
  for(const field of fields) for(const a of forces) for(const b of forces){
    if(a===b)continue;
    assert.equal(cpuPick([b],field,()=>1,()=>1),b);
    function play(){
      const rng=app.call('rngFrom',521);
      const army=startBattle([a,b],teams,field,rng);
      const result=combat.resolveBrawlCombat(...teams,[80,80],rng,{army});
      assert.ok(result.rounds>=1 && result.rounds<=600);
      const report=army.report();
      for(const [side,state] of report.states.entries()){
        assert.ok(verify(state));
        for(const company of state.companies){
          const fighter=result.sides[side].fighters.find(f=>f.id===company.id);
          if(!fighter){assert.ok(company.alive&&!company.active);continue;}
          assert.ok(Number.isFinite(fighter.hp) && fighter.hp>=0);
          assert.equal(company.alive,fighter.hp>0);
        }
      }
      if(result.sides.some(s=>s.fighters.some(f=>f.id.startsWith("army-resistance:"))))independentBattles++;
      if(result.winner!==null){
        const loser=report.states[1-result.winner];
        assert.equal(loser.phase,'eliminated');
        assert.equal(loser.casualties,loser.initial);
        assert.equal(loser.companies.filter(c=>c.alive).length,0);
      }
      return [result.winner,result.rounds,report];
    }
    assert.deepEqual(play(),play());
  }
  // With a Commander on the field, leaderless troops fall back to guard him and must all be beaten
  // before he can be hurt, so no leaderless remnant is ever left to fight on by itself.
  assert.equal(independentBattles,0,"a full roster never leaves a leaderless remnant");
});

test('gear compatibility and finite shield coverage bound an elite force', async()=>{
  const {startBattle,fields}=await import('../army-beta/battle.mjs');
  const app=loadApp();
  const teams=app.run("randomRosters('brawl',getCands('mcu'),2,rngFrom(931)).map(r=>teamScore('brawl',r))");
  const sp=require('../army-beta/profiles/spartans-300-film.json');
  const imp=require('../army-beta/profiles/imperial-stormtroopers.json');
  function exchange(forces){
    const army=startBattle(forces,teams,fields[0],()=>0.6);
    const fighter=i=>({id:teams[i].rows[0].cand.id,side:i,fit:99,guardTier:1});
    const left=fighter(0),right=fighter(1);
    const damage=army.strike(left,right,80,'psychic',false);
    return {state:army.report().states[1],damage};
  }
  assert.equal(exchange([sp,imp]).state.casualties,0);
  assert.ok(exchange([imp,sp]).state.casualties>0);
  assert.equal(exchange([imp,sp]).damage,80);
});

test('the Reinforcement replaces the first fallen hero at once and acts before anyone can attack it', async()=>{
  const {fields,forceIds,startBattle,validateForce}=await import('../army-beta/battle.mjs');
  const app=loadApp();
  const combat=app.sandbox.DA_BRAWL_COMBAT;
  const forces=forceIds.map(id=>validateForce(require('../army-beta/profiles/'+id+'.json')));
  let entries=0,fallBacks=0,stands=0;
  for(let seed=1;seed<=40;seed++){
    const teams=app.run("randomRosters('brawl',getCands('mashup'),2,rngFrom("+(700+seed)+")).map(r=>teamScore('brawl',r))");
    const rng=app.call('rngFrom',9000+seed);
    const pair=[forces[seed%forces.length],forces[(seed*7+3)%forces.length]];
    const army=startBattle(pair,teams,fields[seed%fields.length],rng);
    const result=combat.resolveBrawlCombat(...teams,[80,80],rng,{army,trace:true});
    const events=result.events;
    for(let side=0;side<2;side++){
      const bench=teams[side].rows.find(r=>r.pos.bench&&r.cand);
      const coach=teams[side].rows.find(r=>r.pos.coach&&r.cand);
      const heroes=new Map(teams[side].rows.filter(r=>r.cand&&!r.pos.bench&&!r.pos.coach).map(r=>[r.cand.id,r.pos.id]));
      // A mind-controlled teammate's friendly-fire KO counts too (Cassandra Nova; surfaced by the 2026-12-14 roster adds).
      const firstKo=events.findIndex(e=>(e.type==='hit'||e.type==='rebound')&&e.ko&&heroes.has(e.target)&&(e.side===1-side||(e.friendlyFire&&e.side===side)));
      const at=events.findIndex(e=>e.type==='reinforce'&&e.side===side);
      if(firstKo<0){assert.equal(at,-1);continue;}
      if(!bench){assert.equal(at,-1);continue;}
      entries++;
      const entry=events[at];
      assert.ok(at>=0,'a hero fell, so the Reinforcement enters');
      assert.equal(entry.fighter,bench.cand.id);
      assert.equal(entry.round,events[firstKo].round,'enters in the round the hero falls');
      assert.equal(entry.position,heroes.get(entry.replaces),'takes the fallen hero\'s slot');
      assert.equal(events.filter(e=>e.type==='reinforce'&&e.side===side).length,1);
      // Nothing may be aimed at the Reinforcement before its own first action.
      const acted=events.findIndex((e,i)=>i>at&&e.attacker===entry.fighter&&e.side===side&&(e.type==='hit'||e.type==='miss'));
      const aimed=events.findIndex((e,i)=>i>at&&e.side===1-side&&e.target===entry.fighter);
      if(aimed>=0)assert.ok(acted>=0&&acted<aimed,'first strike before being attacked');
      if(acted>=0)assert.equal(events[acted].round,entry.round,'the first strike comes in the entry round');
      for(const e of events.filter(e=>e.type==='fall-back'&&e.side===side)){
        fallBacks++;
        assert.equal(e.to,coach.cand.id,'leaderless units fall back to the Commander');
        assert.ok(e.units>0);
      }
      const stand=events.filter(e=>e.type==='last-stand'&&e.side===side);
      stands+=stand.length;
      if(stand.length&&coach)assert.ok(events.indexOf(stand[0])>at,'the Commander stands only after the Reinforcement has entered');
    }
  }
  assert.ok(entries>20&&fallBacks>10&&stands>0,'fixture must exercise entries, fall-backs and last stands: '+[entries,fallBacks,stands]);
});

test('battles without an army are unchanged by the Reinforcement entry rule',()=>{
  const app=loadApp();
  const out=app.run("(()=>{const t=randomRosters('brawl',getCands('mcu'),2,rngFrom(247)).map(r=>teamScore('brawl',r));const r=DA_BRAWL_COMBAT.resolveBrawlCombat(t[0],t[1],[80,80],rngFrom(521),{trace:true});return JSON.stringify([r.winner,r.rounds,r.events.some(e=>['reinforce','fall-back','last-stand'].includes(e.type)),r.sides.map(s=>s.fighters.length)]);})()");
  const [winner,rounds,any,sizes]=JSON.parse(out);
  assert.ok(winner===0||winner===1||winner===null);
  assert.ok(rounds>=1&&rounds<=90);
  assert.equal(any,false);
  assert.deepEqual(sizes,[5,5]);
});

test('every army has a fighting style, and the style shows up in how its exchanges resolve', async()=>{
  const {fields,forceIds,startBattle}=await import('../army-beta/battle.mjs');
  const {doctrineOf,walkerFor,DOCTRINES}=globalThis.DA_ARMY_BATTLE;
  for(const id of forceIds)assert.ok(doctrineOf(id)&&DOCTRINES[doctrineOf(id).id]&&doctrineOf(id).summary,'no style for '+id);
  const force=id=>require('../army-beta/profiles/'+id+'.json'),field=name=>fields.find(f=>f.name===name);
  // Walkers need open ground: none in the pass, light ones where shots are short (Aiur), heavy ones where the
  // range is long. Endor's range is 1 since editing hub set-my8995jn (owner, 2026-12-29), so AT-ATs come there
  // too, as at the Endor landing platform in Return of the Jedi.
  assert.equal(walkerFor(force('imperial-stormtroopers'),field('Thermopylae')),null);
  assert.deepEqual(['Aiur','Endor forest moon','Hoth'].map(n=>walkerFor(force('imperial-stormtroopers'),field(n)).name),['AT-ST walker','AT-AT walker','AT-AT walker']);
  assert.equal(walkerFor(force('rebel-troopers'),field('Hoth')).name,'Snowspeeder');
  assert.equal(walkerFor(force('rebel-troopers'),field('Endor forest moon')),null);
  const app=loadApp(),combat=app.sandbox.DA_BRAWL_COMBAT;
  // Hold the two hero lineups fixed so a roster addition cannot change
  // the combatants in this comparison of army tactics.
  const teams=app.run(`[
    {tk1:'Bruce Banner',tk2:'Phastos',d1:'Echo',d2:'Katy',d3:'Jemiah the Analyzer',
      bn:'Kaecilius',cmd:'Valentina Allegra de Fontaine'},
    {tk1:'Korg',tk2:'Killmonger',d1:'Red Guardian',d2:'Drax',d3:'Kate Bishop',
      bn:'Vulture',cmd:'Zemo'}
  ].map(lineup=>ocTeam('brawl',Object.fromEntries(
    Object.entries(lineup).map(([slot,name])=>[slot,['mcu',name]])
  )))`);
  const seen=(a,b,fieldName)=>{
    const out={};
    for(const seed of [3,11,29]){
      const rng=app.call('rngFrom',seed),army=startBattle([force(a),force(b)],teams,field(fieldName),rng);
      const strike=army.strike;
      const watched={...army,strike:(...args)=>{const v=strike(...args);const t=army.tactic();for(const k of Object.keys(t))if(t[k]&&k!=='side'&&k!=='doctrine')out[k+':'+t.side]=(out[k+':'+t.side]||0)+1;return v;}};
      combat.resolveBrawlCombat(...teams,[80,80],rng,{army:watched});
    }
    return out;
  };
  const pass=seen('spartans-300-film','zergling-brood','Thermopylae');
  assert.ok(pass['warded:1']>0,'the phalanx wards off blows aimed at it: '+JSON.stringify(pass));
  assert.ok(pass['riposte:1']>0,'the phalanx cuts down attackers who strike it: '+JSON.stringify(pass));
  assert.ok(!pass['warded:0']&&!pass['riposte:0'],'a swarm has no shield line');
  const hoth=seen('imperial-stormtroopers','rebel-troopers','Hoth');
  // By the troops they bring down: how often each side fires also depends on whose troops are still standing.
  const kills=(id,shots)=>shots*walkerFor(force(id),field('Hoth')).kills;
  assert.ok(kills('imperial-stormtroopers',hoth['walker:0'])>kills('rebel-troopers',hoth['walker:1']),'the Empire\'s walkers do more than the Rebels\' snowspeeders: '+JSON.stringify(hoth));
  assert.ok(hoth['flank:1']>0&&!hoth['flank:0'],'the rebels flank: '+JSON.stringify(hoth));
  const narrow=seen('imperial-stormtroopers','rebel-troopers','Thermopylae');
  assert.ok(!narrow['walker:0'],'no walkers in close quarters');
  const riders=seen('rohirrim','raynors-raiders','Wakanda');
  assert.ok(riders['charge:0']>0&&riders['volley:1']>0,'riders charge and a firing line volleys: '+JSON.stringify(riders));
});

test('the Commander cannot be hurt while any of his guard still stands', async()=>{
  const {fields,startBattle}=await import('../army-beta/battle.mjs');
  const app=loadApp(),combat=app.sandbox.DA_BRAWL_COMBAT;
  const force=id=>require('../army-beta/profiles/'+id+'.json');
  let guarded=0,exposed=0;
  for(const [a,b] of [['spartans-300-film','zergling-brood'],['imperial-stormtroopers','rebel-troopers'],['rohirrim','dora-milaje']])for(const seed of [3,11,29,57]){
    const teams=app.run("randomRosters('brawl',getCands('mashup'),2,rngFrom("+seed+")).map(r=>teamScore('brawl',r))");
    const rng=app.call('rngFrom',seed*5),army=startBattle([force(a),force(b)],teams,fields[seed%fields.length],rng);
    const watched={...army,strike:(attacker,target,...rest)=>{
      const company=army.report().states[target.side].companies.find(c=>c.id===target.id);
      const before=company?{role:company.role,units:company.units}:null;
      const dealt=army.strike(attacker,target,...rest);
      if(before&&before.role==='commander'){
        if(before.units>0){
          guarded++;
          assert.equal(dealt,0,'a guarded Commander takes no damage');
          const after=army.report().states[target.side].companies.find(c=>c.id===target.id).units;
          assert.ok(after<before.units,'the blow falls on his guard');
          assert.equal(army.tactic().guard,before.units-after);
        } else exposed++;
      }
      return dealt;
    }};
    const result=combat.resolveBrawlCombat(...teams,[80,80],rng,{army:watched});
    assert.ok(result.rounds>=1&&result.rounds<=600);
    assert.ok(!result.sides.some(s=>s.fighters.some(f=>f.id.startsWith('army-resistance:'))),'no survivors stand-in fights');
  }
  assert.ok(guarded>5&&exposed>0,'fixture must reach guarded and unguarded Commanders: '+guarded+'/'+exposed);
});

test('support fits its source and its ground, and some armies have none', async()=>{
  const {fields,forceIds}=await import('../army-beta/battle.mjs');
  const {supportFor,SUPPORT}=globalThis.DA_ARMY_BATTLE;
  const force=id=>require('../army-beta/profiles/'+id+'.json'),field=name=>fields.find(f=>f.name===name);
  for(const id of Object.keys(SUPPORT)){assert.ok(forceIds.includes(id),id);for(const u of SUPPORT[id])assert.ok(u.name&&u.kind&&u.basis&&(u.kind==='shield'?u.ward>0:u.every>0&&u.kills>0),id+' '+u.name);}
  for(const id of ['spartans-300-film','crazy-88','achaeans','last-alliance','putty-patrol','ultron-sentries','xerxes-infantry','rohirrim','pandoran-riders'])
    for(const f of fields)assert.equal(supportFor(force(id),f),null,id+' has no support');
  // A cave troll fights only in tight ground; machines and eagles need open ground.
  assert.equal(supportFor(force('moria-orcs'),field('Thermopylae')).name,'Cave troll');
  assert.equal(supportFor(force('moria-orcs'),field('Hoth')),null);
  assert.equal(supportFor(force('host-of-valinor'),field('Thermopylae')),null);
  assert.equal(supportFor(force('host-of-valinor'),field('Hoth')).kind,'air');
  assert.equal(supportFor(force('gungan-grand-army'),field('Thermopylae')),null);
  assert.equal(supportFor(force('gungan-grand-army'),field('Aiur')).kind,'shield');
  assert.equal(supportFor(force('zergling-brood'),field('Thermopylae')).name,'Baneling');
});
