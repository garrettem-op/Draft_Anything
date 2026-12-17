/* Fight rule 13 (owner ruling 2026-12-17): documented speed classes. A speedster two classes faster than an
 * ordinary or superhuman body gets a speed action and is rarely hit by its aimed blows; matching speed, a combat
 * rank, a beyond-human body, or an area or unaimed power equalizes. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const { SPEED_CLASSES, speedClassOf } = require('../data/speed-classes.js');

const HARNESS = `const all=getCands('mashup'),pos=SPORTS.brawl.pos.find(p=>p.id==='d1'),find=n=>{const c=all.find(x=>x.n===n);if(!c)throw new Error('no '+n);return c;};
  const T=c=>({rating:80,rows:[{pos,cand:c,fit:fitIn('brawl',c,pos)}]});
  const wins=(a,b,n=150)=>{let w=0;for(let s=0;s<n;s++)if(DA_BRAWL_COMBAT.resolveBrawlCombat(T(find(a)),T(find(b)),[80,80],rngFrom('spd|'+s)).winner===0)w++;return w/n;};`;
const run = (a, body) => JSON.parse(a.run(`JSON.stringify((()=>{${HARNESS}${body}})())`));
const app = loadApp();

test('every speed class names a roster identity, a class from 1 to 3, a feat and a source', () => {
  const ids = new Set(run(app, `return all.map(c=>c.pool+':'+c.n);`));
  for (const [key, [cls, feat, source]] of Object.entries(SPEED_CLASSES)) {
    assert.ok(ids.has(key.split('|')[0]), key + ' is on the roster');
    assert.ok([1, 2, 3].includes(cls), key);
    assert.ok(feat && /^https:\/\//.test(source), key);
  }
  assert.equal(speedClassOf({ pool: 'dc', n: 'Future Flash (Barry Allen)', variantBase: 'The Flash (Barry Allen)' }), 3, 'a form keeps its base class');
  assert.equal(speedClassOf({ pool: 'lotr', n: 'Fëanor' }), 0);
});

test('speed decides against ordinary and superhuman bodies, and only those', () => {
  const r = run(app, `return {feanor:wins('The Flash (Wally West)','Fëanor'),panther:wins('The Flash (Wally West)','Black Panther'),
    omni:wins('The Flash (Wally West)','Omni-Man'),hulk:wins('The Flash (Wally West)','Hulk'),galactus:wins('The Flash (Wally West)','Galactus'),
    rival:wins('The Flash (Barry Allen)','Reverse-Flash (Eobard Thawne)'),thor:wins('The Flash (Wally West)','Thor')};`);
  assert.ok(r.feanor >= 0.9, 'the Flash outpaces an Elf-lord: ' + r.feanor);
  assert.ok(r.panther >= 0.9, 'the Flash outpaces a superhuman fighter: ' + r.panther);
  assert.ok(r.omni < 0.6, 'a Viltrumite matches his speed and outclasses his body: ' + r.omni);
  assert.ok(r.hulk < 0.6, 'speed cannot knock out what it cannot hurt: ' + r.hulk);
  assert.ok(r.galactus < 0.05, 'a combat rank equalizes: ' + r.galactus);
  assert.ok(r.rival > 0.35 && r.rival < 0.65, 'equal speed is an even fight: ' + r.rival);
  assert.ok(r.thor > 0.3 && r.thor < 0.65, 'one class apart is no speed edge: ' + r.thor);
});

test('rule 13 is a Version 2 fight rule', () => {
  const v1 = loadApp({ search: '?researchPowers=0' });
  const r = run(v1, `const x=DA_BRAWL_COMBAT.resolveBrawlCombat(T(find('The Flash (Wally West)')),T(find('Fëanor')),[80,80],rngFrom('v1'));
    const f=x.sides[0].fighters[0];return f.attacks<=f.roundsAlive;`);
  assert.equal(r, true, 'no speed action with ?researchPowers=0');
});
