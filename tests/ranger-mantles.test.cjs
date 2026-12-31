const test = require('node:test');
const assert = require('node:assert/strict');
const {loadApp} = require('./helpers/option-c-app-harness.cjs');

test('every mantle, villain and mentor keeps their identity through every documented form and reload', () => {
  const app = loadApp();
  const candidates = app.run("getCands('rangers')");
  assert.equal(candidates.length, 15);
  assert.equal(candidates.filter(c => / Ranger$/.test(c.n)).length, 6);

  for (const candidate of candidates) {
    app.sandbox.pick = candidate;
    assert.ok(app.run("getCands('mashup').some(c => c.id === pick.id)"));
    const odds = app.run('variantOdds(pick)');
    // A Surge with several forms always lands on one; a single form can fizzle, and four of the cast have no form.
    const total = odds.reduce((sum, row) => sum + row.percent, 0);
    if (odds.length > 1) assert.ok(Math.abs(total - 100) < 1e-8); else assert.ok(odds.length ? total > 0 && total <= 100 : total === 0);
    for (const {form} of odds) {
      app.sandbox.form = form;
      const active = app.run("variantRoster({roster:{d1:pick},surge:JSON.parse(JSON.stringify([{id:pick.id,name:form.name}]))}).d1");
      assert.equal(active.id, candidate.id);
      assert.equal(active.n, form.name);
      assert.equal(active.sig.name, form.ability.move);
      assert.ok(active.a.every(Number.isFinite));
      assert.ok(form.source.startsWith('https://'));
    }
  }
});

test('eligibility follows the current wearer while draft history keeps the mantle ID', () => {
  const app = loadApp();
  const decisions = app.run(`(()=>{
    const red=getCands('rangers').find(c=>c.n==='Red Ranger');
    const lauren=variantOptions(red).find(f=>f.wearer==='Lauren Shiba');
    const active=campaignProjectForm(red,lauren);
    return [campaignAllowed(red,'women'),campaignFormEligibility(red,active,'women').allowed,active.id===red.id];
  })()`);
  assert.deepEqual(Array.from(decisions), [false,true,true]);
});

test('Tech Titans accepts every Ranger mantle and its active forms', () => {
  const app = loadApp();
  const blocked = app.run(`getCands('rangers').filter(c => /Ranger$/.test(c.n)).flatMap(base => [
    ...(campaignAllowed(base,'tech') ? [] : [base.n]),
    ...variantOptions(base).filter(form =>
      !campaignFormEligibility(base,campaignProjectForm(base,form),'tech').allowed
    ).map(form => form.name)
  ])`);
  assert.deepEqual(Array.from(blocked), []);
});

test('the villains, Zordon and Alpha 5 link up with the right people', () => {
  const app = loadApp();
  const groups = JSON.parse(app.run(`JSON.stringify(Object.fromEntries(getCands('rangers').map(c => [c.n, c.taxonomy || []])))`));
  const of = g => Object.keys(groups).filter(n => groups[n].includes(g)).sort();
  assert.deepEqual(of("Rita's Forces"), ['Goldar', 'Lord Zedd', 'Rita Repulsa', 'Scorpina']);
  assert.deepEqual(of('United Alliance of Evil'), ['Divatox', 'Goldar', 'King Mondo', 'Lord Zedd', 'Rita Repulsa']);
  assert.equal(of('Power Rangers Villains').length, 7);
  for (const n of ['Zordon', 'Alpha 5', 'Red Ranger']) assert.ok(of('Mighty Morphin Power Rangers').includes(n), n);
  for (const n of of('Power Rangers Villains')) assert.ok(!of('Mighty Morphin Power Rangers').includes(n), n + ' is no Ranger ally');
});

test('nobody but the Rangers is drawn in a Ranger helmet', () => {
  const AV = require('../battle-viewer/avatars.js');
  const app = loadApp();
  const cands = JSON.parse(app.run(`JSON.stringify(getCands('rangers').map(c => ({id: c.id, n: c.n, pool: c.pool, a: c.a, g: c.g, taxonomy: c.taxonomy || [], tags: []})))`));
  for (const c of cands) assert.equal(AV.spec(c).headgear === 'helmet' && AV.spec(c).emblem === 'diamond', /Ranger$/.test(c.n), c.n);
});
