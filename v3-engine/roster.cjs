/* V3 pilot, Node only: builds the pilot cast from the live roster, so the pilot never keeps its own copy of a rating.
 * The live engine's fighter() is private; it is read here from a second, in-memory copy of data/brawl-combat.js. The
 * file itself is not changed. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { loadApp, root } = require('../tests/helpers/option-c-app-harness.cjs');
const { KITS } = require('./kits.js');

function loadCast() {
  const app = loadApp();
  const file = 'data/brawl-combat.js', source = fs.readFileSync(path.join(root, file), 'utf8'), hook = '  const api={STEADY,';
  if (source.split(hook).length !== 2) throw new Error(file + ' changed shape: update the hook in v3-engine/roster.cjs');
  app.run('var __liveEngine=DA_BRAWL_COMBAT;');
  app.run(source.replace(hook, '  root.__v3Live={fighter,defense};\n' + hook));
  app.run('DA_BRAWL_COMBAT=__liveEngine;');
  const rows = JSON.parse(app.run(`JSON.stringify((()=>{
    const all=getCands('mashup'),pos=SPORTS.brawl.pos.find(p=>p.id==='d1'),out={};
    for(const id of ${JSON.stringify(Object.keys(KITS))}){
      const c=all.find(x=>x.pool+':'+x.n===id);if(!c)throw new Error('Not on the roster: '+id);
      const f=__v3Live.fighter({pos,cand:c,fit:fitIn('brawl',c,pos)},0);
      out[id]={maxHp:f.maxHp,attack:f.attack,defense:__v3Live.defense(f),accuracy:f.accuracy,strikeSpeed:f.strikeSpeed,speed:f.speed,reflex:f.reflex,
        agility:f.agility,focus:f.focus,will:f.will,strength:c.a[2],guardTier:f.guardTier,strikeTier:f.strikeTier,speedClass:f.speedClass,parry:f.parry,
        guard:f.guard,shield:f.shieldHp,ordinary:f.ordinaryBody||(f.durability?f.durability.rank<=1:!f.powerStrike)};
    }
    return out;})())`));
  const cast = {};
  for (const [id, stats] of Object.entries(rows)) cast[id] = { id, name: id.split(':')[1], stats, ...KITS[id] };
  return { app, cast };
}
module.exports = { loadCast };
