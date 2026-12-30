/* node v3-engine/report.cjs [fights]  Play-by-play of two sample fights and the measured table in README.md. */
'use strict';
const { resolve } = require('./engine.js');
const { loadCast } = require('./roster.cjs');
const n = Number(process.argv[2]) || 2000;
const { app, cast } = loadCast();
const HP = 'harrypotter:Harry Potter', HE = 'mcu:Hawkeye', TH = 'mcu:Thor', HL = 'mcu:Hela', HU = 'mcu:Hulk', DM = 'harrypotter:Draco Malfoy';
const pct = x => (100 * x).toFixed(1) + '%', at = (list, q) => [...list].sort((a, b) => a - b)[Math.floor(q * (list.length - 1))];

function measure(a, b, without, open) {
  const r = Array.from({ length: n }, (_, i) => resolve([[cast[a]], [cast[b]]], 'pilot-' + i, { without, open }));
  const takes = r.flatMap(x => x.takes.filter(t => t.by === a)), gone = takes.filter(t => ['taken', 'destroyed'].includes(t.outcome));
  return { win: r.filter(x => x.winner === 0).length / n, draw: r.filter(x => x.winner === null).length / n, median: at(r.map(x => x.time), .5) / 1000, p90: at(r.map(x => x.time), .9) / 1000,
    zero: r.filter(x => x.actors.some(f => !f.swings)).length / n, capped: r.filter(x => x.end === 'time').length, tries: takes.length / n, success: takes.length ? gone.length / takes.length : 0,
    out: gone.length ? gone.reduce((s, t) => s + t.outFor, 0) / gone.length / 1000 : 0, back: gone.length ? gone.filter(t => t.back !== null).length / gone.length : 0 };
}
const live = (a, b) => Number(app.run(`(()=>{const all=getCands('mashup'),pos=SPORTS.brawl.pos.find(p=>p.id==='d1'),T=id=>{const c=all.find(x=>x.pool+':'+x.n===id);return {rating:80,rows:[{pos,cand:c,fit:fitIn('brawl',c,pos)}]};};
  let w=0;for(let i=0;i<400;i++)w+=DA_BRAWL_COMBAT.resolveBrawlCombat(T(${JSON.stringify(a)}),T(${JSON.stringify(b)}),[80,80],rngFrom('pilot-'+i)).winner===0;return w/400;})()`));

for (const foe of [HE, TH]) {
  const r = resolve([[cast[HP]], [cast[foe]]], foe === HE ? 'show-6' : 'show-3', { open: { [HP]: 'expelliarmus' } });
  console.log(`\nHarry Potter vs ${cast[foe].name}`);
  for (const e of r.story) console.log(`  ${(e.at / 1000).toFixed(2).padStart(6)}s  ${e.text}`);
}
console.log('\n| Fight | First wins, live engine | First wins, pilot | Without the disarm | Median / 90th percentile length | Disarm tries a fight | Tries that work | Average time without the item | Comes back |\n|---|---|---|---|---|---|---|---|---|');
for (const [a, b, off, ordered] of [[HP, HE, 'expelliarmus'], [HP, TH, 'expelliarmus'], [HP, TH, 'expelliarmus', 'ordered'], [HP, DM, 'expelliarmus'], [HP, HU, 'expelliarmus'], [HL, TH, 'crush']]) {
  const x = measure(a, b, [], ordered && { [a]: off }), y = measure(a, b, [off]);
  console.log(`| ${cast[a].name} vs ${cast[b].name}${ordered ? ', told to open with it' : ''} | ${pct(live(a, b))} | ${pct(x.win)} | ${pct(y.win)} | ${x.median.toFixed(1)}s / ${x.p90.toFixed(1)}s | ${x.tries.toFixed(2)} | ${pct(x.success)} | ${x.out.toFixed(1)}s | ${pct(x.back)} |`);
  if (x.capped || x.draw || x.zero) console.log(`  (draws ${pct(x.draw)}, over time ${x.capped}, a fighter never acted ${pct(x.zero)})`);
}
const FL = 'dc:The Flash (Barry Allen)', JU = 'mcu:Juggernaut', back = id => ({ ...cast[id], back: true });
console.log('\n| Rule | Fight | First side wins with it | Without it | Draws with it | Uses a fight |\n|---|---|---|---|---|---|');
for (const [rule, label, sides] of [['haste', 'The Flash vs Thor', [[cast[FL]], [cast[TH]]]], ['haste', 'The Flash vs Hawkeye', [[cast[FL]], [cast[HE]]]],
  ['trample', 'Juggernaut and Draco vs Harry and Hawkeye', [[cast[JU], back(DM)], [cast[HP], back(HE)]]], ['trample', 'Juggernaut and Harry vs Draco and Hawkeye', [[cast[JU], back(HP)], [cast[DM], back(HE)]]]]) {
  const set = without => Array.from({ length: n }, (_, i) => resolve(sides, 'pilot-' + i, { without })), on = set([]), off = set([rule]), w = l => pct(l.filter(r => r.winner === 0).length / n);
  const swings = l => l.reduce((s, r) => s + r.actors[0].swings / (r.actors[0].downAt ?? r.time), 0), spills = on.flatMap(r => r.log.filter(e => e.type === 'trample'));
  console.log(`| ${rule} | ${label} | ${w(on)} | ${w(off)} | ${pct(on.filter(r => r.winner === null).length / n)} | ${rule === 'haste' ? 'attacks ' + pct(swings(on) / swings(off) - 1) + ' more often' : (spills.length / n).toFixed(2) + ', averaging ' + Math.round(spills.reduce((s, e) => s + e.damage, 0) / spills.length) + ' damage'} |`);
}
const t0 = process.hrtime.bigint();
for (let i = 0; i < 2000; i++) resolve([[cast[HP]], [cast[HE]]], 'time-' + i);
console.log(`\nOne duel takes ${(Number(process.hrtime.bigint() - t0) / 2000 / 1e6).toFixed(3)} ms.`);
