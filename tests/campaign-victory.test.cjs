// The Campaign victory celebration (battle-viewer/victory.js): its plan and its sounds, as plain data.
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path');
const V = require('../battle-viewer/victory.js');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

test('fireworks stay on screen, go up before they burst, and fit the celebration', () => {
  for (const seed of [1, 7, 12345, 999999]) {
    const plan = V.show(seed);
    assert.ok(plan.length >= 14, 'only ' + plan.length + ' fireworks');
    for (const f of plan) {
      assert.ok(f.x > 0 && f.x < 1 && f.y > 0 && f.y < .5, JSON.stringify(f));
      assert.ok(f.at < f.burst && f.burst < V.LENGTH);
    }
    assert.deepEqual(plan, V.show(seed), 'the same seed must plan the same show');
  }
});

test('every firework has its bang, and every sound can be scheduled', () => {
  const score = V.score(3), bangs = score.filter(l => l.kind === 'tone' && l.to === 34).map(l => l.at);
  assert.deepEqual(bangs, V.show(3).map(f => f.burst));
  for (const l of score) {
    assert.ok([l.at, l.from, l.to, l.dur, l.gain, l.attack, l.pan].every(Number.isFinite), JSON.stringify(l));
    // Exponential ramps cannot reach zero, and the attack has to end before the note does.
    assert.ok(l.at >= 0 && l.from > 0 && l.to > 0 && l.gain > 0 && l.attack < l.dur, JSON.stringify(l));
  }
});

test('claiming the championship starts it, and the finished page can play it again', () => {
  const html = read('index.html');
  assert.match(html, /case 'camp-next': campaignAdvance\(\);[^\n]*campaignCelebrate\(\); break;/);
  assert.match(html, /case 'camp-celebrate': campaignCelebrate\(\); break;/);
  assert.match(html, /battle-viewer\/victory\.js\?v=/);
  assert.match(read('data/campaign.js'), /data-act="camp-celebrate"/);
  assert.equal(V.celebrate({}), false, 'without a page it does nothing');
});
