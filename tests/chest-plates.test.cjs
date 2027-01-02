/* Figures: the outlined plate on the chest is for real armour, and a creature's belly patch never sits on its clothes. */
const test = require('node:test');
const assert = require('node:assert');
const LOOKS = require('../battle-viewer/looks.js');
const AV = require('../battle-viewer/avatars.js');

test('clothed characters wear no chest plate; real armour keeps it', () => {
  for (const id of ['dc:superman', 'dc:batman', 'mcu:captain-america', 'mcu:cyclops', 'toons:elsa', 'anime:goku', 'anime:jiren', 'starwars:luke-skywalker', 'invincible:omni-man']) {
    assert.ok(LOOKS[id], id); assert.ok(!LOOKS[id].chest, id + ' has a plate over the clothes');
  }
  for (const id of ['mcu:iron-man', 'starwars:darth-vader', 'games:master-chief', 'lotr:sauron', 'actionmovies:maximus-decimus-meridius']) assert.ok(LOOKS[id].chest, id + ' lost real armour');
  for (const id of ['harrypotter:hermione-granger', 'dc:alfred-pennyworth', 'starwars:han-solo']) assert.ok(LOOKS[id].lapels && !LOOKS[id].chest, id + ' shows a shirt under an open jacket');
});

test('a belly patch is only drawn on bare fur or skin', () => {
  // Records the colour of every wide, flat oval filled at belly height.
  const ovals = s => { const out = []; let last = null; const c = new Proxy({}, { get: (t, k) => k in t ? t[k] : k === 'ellipse' ? (x, y, rx, ry) => { last = [x, y, ry]; } : k === 'fill' ? () => { if (last && last[0] === 0 && last[1] === 27 && last[2] === 9.5) out.push(t.fillStyle); last = null; } : /Gradient/.test(String(k)) ? () => ({ addColorStop() {} }) : k === 'measureText' ? () => ({ width: 1 }) : () => {}, set: (t, k, v) => { t[k] = v; return true; } }); AV.draw(c, s, 0, 0, 100, {}); return out; };
  const base = { ...AV.spec({ id: 'x:y', who: 'x:Y', name: 'Y', pool: 'toons', tags: [] }), species: 'creature', skin: '#c8a878', belly: '#f2f2ee', shell: 0 };
  assert.strictEqual(ovals({ ...base, bare: 0, outfit: '#c9282d' }).length, 0);
  assert.strictEqual(ovals({ ...base, bare: 1, outfit: '#c8a878' }).length, 1);
});
