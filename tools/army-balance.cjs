#!/usr/bin/env node
// Are the armies about equal in strength, and how much do their headcounts need to move?
// Every ordinary number is a win rate from the live engine (playGame): the same heroes, Reinforcement and
// Commander on both sides, every pair of armies on every battlefield, seeded dice.
// Usage: node tools/army-balance.cjs [fightsPerPairPerField=2] [seed] [shard=0] [shards=1]
//   Prints each army's win rate and the headcount (or WORTH, for an army whose number is its name) that would
//   bring it toward 50%. Apply it to army-beta/profiles/<id>.json AND army-beta/catalog.js, then run it again
//   with another seed. The step is already damped; stop when the spread is close to chance.
//   Shards can run side by side; add their "raw" lines together.
'use strict';
const {loadApp}=require('../tests/helpers/option-c-app-harness.cjs');
const [n=2,seed='balance',shard=0,shards=1]=process.argv.slice(2);
const app=loadApp();
const raw=JSON.parse(app.run(`JSON.stringify((()=>{
  const out={},ids=armyCatalog.map(f=>f.id),pool=getCands('mashup');let k=0;
  for(const x of ids)for(const y of ids){if(x>=y)continue;for(const field of DA_ARMY_BATTLE.fields){
    if(k++%${+shards}!==${+shard})continue;
    for(let i=0;i<${+n};i++){
      const roster=randomRosters('brawl',pool,1,rngFrom(${JSON.stringify(seed)}+':roster:'+(k*31+i)%400))[0];
      const A=teamScore('brawl',roster),B=teamScore('brawl',roster);A.armyId=x;B.armyId=y;A.armyField=field;
      const g=playGame('brawl',A,B,0,rngFrom(${JSON.stringify(seed)}+':'+k+':'+i),true),w=g.winner===0?1:g.winner===null?.5:0;
      for(const [id,v] of [[x,w],[y,1-w]]){const c=out[id]||(out[id]=[0,0]);c[0]+=v;c[1]++;}
    }}}
  return out;})())`));
const now=JSON.parse(app.run(`JSON.stringify(Object.fromEntries(armyCatalog.map(f=>[f.id,[f.deployment.units,DA_ARMY_BATTLE.WORTH[f.id]??null]])))`));
const rows=Object.entries(raw).map(([id,[w,c]])=>[id,w/c]).sort((a,b)=>b[1]-a[1]);
const spread=Math.sqrt(rows.reduce((s,[,r])=>s+(r-.5)**2,0)/rows.length);
for(const [id,r] of rows){
  const [units,worth]=now[id],step=Math.exp(-(r-.5)*(worth===null?2.5:1.7));
  console.log((100*r).toFixed(1).padStart(5)+'%  '+id.padEnd(24)+(worth===null?units+' troops -> '+Math.round(units*step):units+' troops, worth '+worth+' -> '+(worth*step).toFixed(2)));
}
console.log('Spread (standard deviation): '+(100*spread).toFixed(1)+' points over '+Object.values(raw)[0][1]+' fights per army; chance alone gives '+(50/Math.sqrt(Object.values(raw)[0][1])).toFixed(1)+'.');
console.log('raw '+JSON.stringify(raw));
