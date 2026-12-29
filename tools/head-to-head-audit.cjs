#!/usr/bin/env node
'use strict';
/* Documented head-to-head results in the V2 research records against the Battle Royale engine (d1 duels).
   Lists every result the engine contradicts: a documented win under 40%, a loss over 60%, a draw outside 20-80%.
   Each one is classified in research/option-c/head-to-head-review.json (docs/option-c/HEAD_TO_HEAD_REVIEW.md).
   Usage: node tools/head-to-head-audit.cjs [duels per pair, default 200] [out.json] */
// Documented head-to-head results in the research records vs the engine (d1 duels).
const path=require('path'),fs=require('fs');const root=path.join(__dirname,'..');const N=+(process.argv[2]||200);
const pipe=require(path.join(root,'tools/v2-research-pipeline.cjs'));
const {loadApp}=require(path.join(root,'tests/helpers/option-c-app-harness.cjs'));
const ids=pipe.rosterIds();const idset=new Set(ids);const recs=new Map();
for(const {batch} of pipe.loadBatches())for(const r of batch.characters||[])if(idset.has(r.id))recs.set(r.id,r);
const norm=s=>String(s).normalize('NFKD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const byPool={};for(const id of ids){if(id.includes('|'))continue;const [p,n]=[id.slice(0,id.indexOf(':')),id.slice(id.indexOf(':')+1)];(byPool[p]=byPool[p]||[]).push([n,norm(n)]);}
const match=(pool,opp)=>{const o=norm(opp);if(!o||o.length<3)return null;let best=null;
 for(const [n,k] of byPool[pool]||[]){if(o===k||(k.length>=4&&(` ${o} `).includes(` ${k} `))||(o.length>=5&&(` ${k} `).includes(` ${o} `))){if(o===k)return n; // an exact name wins: "Omni-Man" is not Kid Omni-Man
  if(!best||k.length>best[1].length)best=[n,k];}}
 if(!best)return null;
 // reject team/army phrases
 if(/\b(army|armies|forces|team|league|avengers|squad|horde|hordes|soldiers|troops|minions|and|with)\b/.test(o)&&o!==best[1])return null;return best[0];};
const pairs=[];
for(const [id,r] of recs){if(id.includes('|')||id.startsWith('nba:'))continue;const pool=id.split(':')[0];
 for(const nr of r.notableResults||[]){const res=String(nr.result||'').toLowerCase();if(!['win','loss','draw'].includes(res))continue;
  const opp=match(pool,nr.opponent);if(!opp||pool+':'+opp===id)continue;pairs.push({a:id,b:pool+':'+opp,res,note:String(nr.note||'').slice(0,120),cit:nr.citation||''});}}
const app=loadApp();
const out=JSON.parse(app.run(`JSON.stringify((()=>{const pos=SPORTS.brawl.pos.find(p=>p.id==='d1');const find=s=>getCands(s.slice(0,s.indexOf(':'))).find(c=>c.n===s.slice(s.indexOf(':')+1));
const T=c=>({rating:80,rows:[{pos,cand:c,fit:fitIn('brawl',c,pos)}]});const memo={};
return ${JSON.stringify(pairs)}.map(p=>{const k=p.a+'>'+p.b;if(memo[k]==null){const A=find(p.a),B=find(p.b);if(!A||!B)return {...p,win:null};const ta=T(A),tb=T(B);let w=0;for(let s=0;s<${N};s++)if(DA_BRAWL_COMBAT.resolveBrawlCombat(ta,tb,[80,80],rngFrom('h2h|'+s)).winner===0)w++;memo[k]=w/${N};}return {...p,win:memo[k]};});})())`));
const bad=out.filter(p=>p.win!=null&&((p.res==='win'&&p.win<0.4)||(p.res==='loss'&&p.win>0.6)||(p.res==='draw'&&(p.win<0.2||p.win>0.8))));
fs.writeFileSync(process.argv[3]||require('os').tmpdir()+'/head-to-head.json',JSON.stringify(out,null,1));
console.log('pairs',out.length,'contradicting',bad.length);
for(const p of bad.sort((x,y)=>x.a.localeCompare(y.a)))console.log(`${p.a} ${p.res} vs ${p.b.split(':')[1]}: engine ${(100*p.win).toFixed(0)}% | ${p.note}`);
