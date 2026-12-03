// Every registered character image must exist on disk and use a pool:slug id.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const win = {}; vm.runInNewContext(fs.readFileSync(path.join(root, 'data/character-images.js'), 'utf8'), { window: win });
const map = win.DA_CHARACTER_IMAGES; let bad = 0;
for (const [id, src] of Object.entries(map)) {
  const [pool, slug] = id.split(':');
  const ok = /^[a-z0-9-]+:[a-z0-9-]+$/.test(id) && src === `assets/characters/${pool}/${slug}.png` && fs.existsSync(path.join(root, src));
  if (!ok) { bad++; console.error('FAIL', id, src); }
}
if (bad) process.exit(1);
console.log(`character images ok (${Object.keys(map).length})`);
