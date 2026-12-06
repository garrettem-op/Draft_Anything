const test = require('node:test');
const assert = require('node:assert/strict');
const {loadApp} = require('./helpers/option-c-app-harness.cjs');

test('six draftable mantles keep their identity through every documented wearer and reload', () => {
  const app = loadApp();
  const candidates = app.run("getCands('rangers')");
  assert.equal(candidates.length, 6);
  for (const candidate of candidates) {
    app.sandbox.pick = candidate;
    assert.ok(app.run("getCands('mashup').some(c => c.id === pick.id)"));
    const odds = app.run('variantOdds(pick)');
    assert.ok(Math.abs(odds.reduce((total, row) => total + row.percent, 0) - 100) < 1e-8);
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
  const blocked = app.run(`getCands('rangers').flatMap(base => [
    ...(campaignAllowed(base,'tech') ? [] : [base.n]),
    ...variantOptions(base).filter(form =>
      !campaignFormEligibility(base,campaignProjectForm(base,form),'tech').allowed
    ).map(form => form.name)
  ])`);
  assert.deepEqual(Array.from(blocked), []);
});
