'use strict';
// Owner ruling 2026-12-31: position fits stop at 99 in every sport. Battle Royale is untouched.
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const app = loadApp();

test('no character passes 99 at any sports position, drafting value included', () => {
  const over = app.run(`(()=>{const out=[],cands=getCands('mashup').concat(getCands('nba'));
    for(const sport of SPORT_ORDER){ if(sport==='brawl')continue;
      for(const c of cands){
        for(const p of SPORTS[sport].pos){
          const f=fitIn(sport,c,p),ai=fitAI(sport,c,p)-(p.bench&&isSidekick(c)?6:0);
          if(f>99||ai>99+1e-9)out.push(sport+' '+p.id+' '+c.n+' '+f+' '+ai);
        }
        if(sport==='baseball'&&(batFit(c)>99||batFitAI(c)>99))out.push('bat '+c.n);
      }
    } return JSON.stringify(out.slice(0,5));})()`);
  assert.equal(over, '[]');
});

test('the boost still lifts a cartoon toward 99', () => {
  const [raw, fit] = JSON.parse(app.run(`(()=>{const c=ocCand('toons','Daffy Duck'),p=SPORTS.soccer.pos.find(p=>p.id==='rb');
    return JSON.stringify([fitScore(c.a,p),fitIn('soccer',c,p)]);})()`));
  assert.ok(raw < 90, 'fixture should start below the ceiling');
  assert.equal(fit, 99);
});

test('Battle Royale fits keep the full uncapped formula', () => {
  const r = JSON.parse(app.run(`(()=>{let bad=0,max=0;for(const c of getCands('toons').concat(getCands('lotr')))for(const p of SPORTS.brawl.pos){
    const f=fitIn('brawl',c,p),b=brawlRoleFit('brawl',c,p);
    if(f!==(b+expertAdj('brawl',c,p,b))*characterForceMultiplier('brawl',c,p)+brawlExceptionalPower(c,'brawl',p))bad++;
    max=Math.max(max,f);} return JSON.stringify({bad,max});})()`));
  assert.equal(r.bad, 0);
  assert.ok(r.max > 99);
});
