/* The Valar as gods (owner ruling 2026-12-17): every Vala holds a divine rank, the Valar who are not combatants
 * keep the god's body but strike softly and take no second action, the Elf-lords no longer share one template,
 * and Gorr's Necrosword wounds gods past their divine body. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');

const app = loadApp();
const VALAR = ['Manwë', 'Varda (Elbereth)', 'Ulmo', 'Aulë', 'Yavanna', 'Námo (Mandos)', 'Vairë', 'Irmo (Lórien)', 'Estë', 'Nienna', 'Oromë', 'Vána', 'Tulkas', 'Nessa'];
const QUIET = ['Námo (Mandos)', 'Nienna', 'Vairë', 'Estë', 'Irmo (Lórien)', 'Yavanna', 'Vána', 'Nessa'];
const HARNESS = `const all=getCands('mashup'),pos=SPORTS.brawl.pos.find(p=>p.id==='d1'),find=n=>{const c=all.find(x=>x.n===n);if(!c)throw new Error('no '+n);return c;};
  const T=c=>({rating:80,rows:[{pos,cand:c,fit:fitIn('brawl',c,pos)}]});
  const wins=(a,b,n=120)=>{let w=0;for(let s=0;s<n;s++)if(DA_BRAWL_COMBAT.resolveBrawlCombat(T(find(a)),T(find(b)),[80,80],rngFrom('valar|'+s)).winner===0)w++;return w/n;};`;
const run = (body, a = app) => JSON.parse(a.run(`JSON.stringify((()=>{${HARNESS}${body}})())`));

test('every Vala holds a divine rank; the quiet Valar strike softly and act once a round', () => {
  const ranks = run(`return ${JSON.stringify(VALAR)}.map(n=>{const c=find(n);return [n,DA_BRAWL_COMBAT.intrinsicPowerOf(c,DA_BRAWL_COMBAT.signatureOf(c)),DA_TIER_FILTER.tierOf(c)];});`);
  for (const [n, rank, tier] of ranks) {
    assert.equal(rank && rank.rank, 1, n + ' should hold divine rank 1');
    assert.equal(tier, 'god', n + ' should be God tier');
    if (QUIET.includes(n)) { assert.equal(rank.combatant, false, n); assert.ok(rank.multiplier < 1, n); }
    else { assert.equal(rank.combatant, undefined, n); assert.ok(rank.multiplier >= 2, n); }
  }
  const actions = run(`const r=DA_BRAWL_COMBAT.resolveBrawlCombat(T(find('Nienna')),T(find('Tulkas')),[80,80],rngFrom('acts'));
    const [q]=r.sides[0].fighters,[t]=r.sides[1].fighters;return {q:q.attacks<=q.roundsAlive,t:t.attacks>t.roundsAlive};`);
  assert.deepEqual(actions, { q: true, t: true });
});

test('the divine rank and the god-killer are Version 2 fight rules', () => {
  const v1 = loadApp({ search: '?researchPowers=0' });
  const off = run(`return ['Námo (Mandos)','Tulkas'].map(n=>{const c=find(n);return DA_BRAWL_COMBAT.intrinsicPowerOf(c,DA_BRAWL_COMBAT.signatureOf(c));});`, v1);
  assert.deepEqual(off, [null, null]);
});

test('matchups follow the ruling: gods are hard to put down, fighting gods overwhelm, Gorr slays gods', () => {
  const r = run(`return {omniNamo:wins('Omni-Man','Námo (Mandos)'),omniTulkas:wins('Omni-Man','Tulkas'),gorrNamo:wins('Gorr the God Butcher','Námo (Mandos)'),gorrOmni:wins('Gorr the God Butcher','Omni-Man')};`);
  assert.ok(r.omniNamo > 0.15 && r.omniNamo < 0.65, 'a non-combatant god is a contest for Omni-Man, not a sure thing: ' + r.omniNamo);
  assert.ok(r.omniTulkas < 0.1, 'the Champion of the Valar overwhelms Omni-Man: ' + r.omniTulkas);
  assert.ok(r.gorrNamo > r.omniNamo, 'the Necrosword does better against a god than Omni-Man: ' + r.gorrNamo);
  assert.ok(r.gorrNamo > 0.55, 'Gorr is favoured against a god who does not fight: ' + r.gorrNamo);
  assert.ok(r.gorrOmni < 0.6, 'the god-killer edge does not apply to a mortal-born Viltrumite: ' + r.gorrOmni);
});

test('no Vala who is not a combatant keeps the flat 99 template, and Elf-lords have their own builds', () => {
  const a = run(`return Object.fromEntries(all.filter(c=>c.pool==='lotr').map(c=>[c.n,c.a]));`);
  for (const n of QUIET) assert.ok(a[n][2] < 99 && a[n][6] < 99, n + ' keeps a warrior\'s Strength or Touch');
  for (const n of ['Fëanor', 'Finrod Felagund', 'Elrond', 'Galadriel', 'Ecthelion of the Fountain', 'Glorfindel'])
    assert.ok(a[n][0] < 90, n + ' is fleet, not a speedster');
  const lords = ['Elrond', 'Galadriel', 'Círdan the Shipwright', 'Celebrimbor', 'Fëanor', 'Finrod Felagund'].map(n => a[n].join(','));
  assert.equal(new Set(lords).size, lords.length, 'the six Elf-lords that shared one template are now distinct');
});
