/* Fight rule 12 (owner ruling 2026-12-17): an extreme body overpowers an ordinary one. Omni-Man tears through
 * Elves and humans; superhuman durability, an unrecorded body that fights with a power, and a one-tier gap do not. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const HARNESS = `const all=getCands('mashup'),pos=SPORTS.brawl.pos.find(p=>p.id==='d1'),find=n=>{const c=all.find(x=>x.n===n);if(!c)throw new Error('no '+n);return c;};
  const T=c=>({rating:80,rows:[{pos,cand:c,fit:fitIn('brawl',c,pos)}]});
  const wins=(a,b,n=150)=>{let w=0,fin=0;for(let s=0;s<n;s++){const r=DA_BRAWL_COMBAT.resolveBrawlCombat(T(find(a)),T(find(b)),[80,80],rngFrom('op|'+s),{trace:true});
    if(r.winner===0)w++;fin+=r.events.filter(e=>e.type==='hit'&&e.finisher==='overpowered').length;}return {w:w/n,fin};};`;
const run = (a, body) => JSON.parse(a.run(`JSON.stringify((()=>{${HARNESS}${body}})())`));

test('an extreme body overpowers an Elf or a human, and only those', () => {
  const r = run(loadApp(), `return {feanor:wins('Omni-Man','Fëanor'),legolas:wins('Invincible','Legolas'),
    panther:wins('Omni-Man','Black Panther'),goku:wins('Superman','Goku'),cass:wins('Deathstroke','Cassandra Cain')};`);
  assert.ok(r.feanor.w >= 0.97 && r.feanor.fin > 0, 'Omni-Man tears through Fëanor: ' + JSON.stringify(r.feanor));
  assert.ok(r.legolas.w >= 0.97 && r.legolas.fin > 0, 'Invincible overpowers Legolas: ' + JSON.stringify(r.legolas));
  assert.equal(r.panther.fin, 0, 'superhuman durability is not overpowered');
  assert.equal(r.goku.fin, 0, 'an unrecorded body that fights with a power is not overpowered');
  assert.equal(r.cass.fin, 0, 'a one-tier gap stays a fight of skill');
});

test('rule 12 is a Version 2 fight rule', () => {
  const r = run(loadApp({ search: '?researchPowers=0' }), `return wins('Omni-Man','Fëanor');`);
  assert.equal(r.fin, 0);
});
