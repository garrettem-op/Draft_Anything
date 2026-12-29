'use strict';
/* Version 2 fight rules of 2026-11-30 (docs/option-c/FIGHT_RULES.md, docs/option-c/HEAD_TO_HEAD_REVIEW.md):
   named counters that break a protection, prophecy and protection (rule 9), documented duels (rule 10), and the
   Reinforcement's support beyond healing (rule 8). All follow the research switch. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadApp } = require('./helpers/option-c-app-harness.cjs');
const DATA = require('../data/option-c/research-moves-data.js');
const RM = require('../data/option-c/research-moves.js');
const builder = require('../tools/build-research-moves.cjs');
const read = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'));
const DUELS = read('research/option-c/duels.json'), REVIEW = read('research/option-c/head-to-head-review.json');

const DUEL = `const pos = SPORTS.brawl.pos.find(p => p.id === 'd1'), find = (s) => { const [b, form] = s.split('|'), c = getCands(b.slice(0, b.indexOf(':'))).find(c => c.n === b.slice(b.indexOf(':') + 1)); if (!c) throw new Error('no ' + s);
    return form ? variantRoster({ sport: 'brawl', roster: { d1: c }, surge: [{ id: c.id, name: form }] }).d1 : c; };
  const T = (...cs) => ({ rating: 80, rows: cs.map((c, i) => ({ pos: SPORTS.brawl.pos.find(p => p.id === ['d1', 'd2', 'd3'][i]), cand: c, fit: fitIn('brawl', c, pos) })) });
  const duel = (a, b, n = 200, seed = 'fate') => { const ta = T(find(a)), tb = T(find(b)); let w = 0; for (let s = 0; s < n; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(ta, tb, [80, 80], rngFrom(seed + '|' + s)).winner === 0) w++; return w / n; };`;
const page = (body, search) => JSON.parse(loadApp(search ? { search } : {}).run(`JSON.stringify((() => { ${DUEL} ${body} })())`));

test('named counters: finish and break kinds, holders found in their own records', () => {
  const row = (n) => DATA.counters.find((c) => c[0] === n);
  assert.deepEqual(row('Black Arrow').slice(4), ['finish', 'slain by']);
  assert.deepEqual(row('Barrow-blade').slice(4), ['break', 'spell broken by']);
  assert.deepEqual(row('Barrow-blade')[3].map((h) => h[0]), ['lotr:Meriadoc Brandybuck']);
  assert.deepEqual(row('Dragonrend')[3].map((h) => h[0]), ['games:Dovahkiin']);
  assert.deepEqual(row('Book of Amun-Ra')[3].map((h) => h[0]), ['actionmovies:Evelyn Carnahan']);
  assert.deepEqual(builder.build().counters, DATA.counters);
  const r = page(`
    const out = { bard: duel('lotr:Bard the Bowman', 'lotr:Smaug'), turin: duel('lotr:Túrin Turambar', 'lotr:Glaurung'), dutch: duel('actionmovies:Dutch Schaefer', 'actionmovies:Jungle Hunter Predator'), pippin: duel('lotr:Peregrin Took', 'lotr:Smaug') };
    let broken = 0; for (let s = 0; s < 100; s++) { const x = DA_BRAWL_COMBAT.resolveBrawlCombat(T(find('lotr:Meriadoc Brandybuck')), T(find('lotr:Witch-king of Angmar')), [80, 80], rngFrom('b|' + s)); if (x.sides[1].fighters[0].broken === 'Barrow-blade') broken++; }
    out.broken = broken; return out;`);
  assert.ok(r.bard > 0.5 && r.turin > 0.45 && r.dutch > 0.4, JSON.stringify(r));
  assert.ok(r.pippin < 0.05, 'no Black Arrow, no counter');
  assert.ok(r.broken > 30, 'Merry\'s Barrow-blade breaks the Witch-king\'s protection: ' + r.broken);
});

test('prophecy and protection come from the records and move the fights they name', () => {
  const p = read('research/option-c/prophecies.json');
  assert.equal(DATA.prophecies[0][0], 'lotr:Witch-king of Angmar');
  assert.deepEqual(builder.build().prophecies, { prophecies: DATA.prophecies, protections: DATA.protections });
  assert.equal(RM.prophecyOf({ pool: 'lotr', n: 'Witch-king of Angmar' }).name, "Glorfindel's prophecy");
  assert.equal(RM.protectionOf({ pool: 'harrypotter', n: 'Harry Potter' }).against[0], 'harrypotter:Lord Voldemort');
  assert.ok(p.protections[0].share <= 0.25);
  const r = page(`
    const out = { eowyn: duel('lotr:Éowyn', 'lotr:Witch-king of Angmar'), aragorn: duel('lotr:Aragorn', 'lotr:Witch-king of Angmar'), harry: duel('harrypotter:Harry Potter', 'harrypotter:Lord Voldemort'), albus: duel('harrypotter:Albus Dumbledore', 'harrypotter:Lord Voldemort') };
    let both = 0; for (let s = 0; s < 200; s++) if (DA_BRAWL_COMBAT.resolveBrawlCombat(T(find('lotr:Éowyn'), find('lotr:Meriadoc Brandybuck')), T(find('lotr:Witch-king of Angmar')), [80, 80], rngFrom('em|' + s)).winner === 0) both++;
    out.together = both / 200;
    const x = DA_BRAWL_COMBAT.resolveBrawlCombat(T(find('harrypotter:Albus Dumbledore')), T(find('harrypotter:Lord Voldemort')), [80, 80], rngFrom('x'));
    out.albusRebound = x.sides[0].fighters[0].rebound; return out;`);
  assert.ok(r.eowyn > 0.2 && r.eowyn < 0.5, 'Éowyn is a real threat to the Witch-king: ' + r.eowyn);
  assert.ok(r.together > r.eowyn, 'with Merry she does better: ' + r.together);
  assert.ok(r.aragorn < 0.1, 'no living man can hinder him: ' + r.aragorn);
  assert.ok(r.harry > 0.25 && r.harry < 0.5, 'Lily\'s protection keeps Harry in the fight, Voldemort still the stronger: ' + r.harry);
  assert.equal(r.albusRebound, 0, 'only Harry holds the protection');
  const off = page(`return { eowyn: duel('lotr:Éowyn', 'lotr:Witch-king of Angmar'), harry: duel('harrypotter:Harry Potter', 'harrypotter:Lord Voldemort') };`, '?researchPowers=0');
  assert.ok(off.eowyn < 0.05 && off.harry < 0.15, 'Version 1 with the switch off: ' + JSON.stringify(off));
});

test('documented duels: every entry cites its records and lands in its calibrated band', () => {
  assert.deepEqual(builder.build().duels, DATA.duels, 'generated duels are in step with research/option-c/duels.json');
  assert.ok(DUELS.duels.length >= 25);
  for (const d of DUELS.duels) { assert.ok(d.basis.length >= 1 && d.edge >= 1.05 && d.edge <= 3, d.favours); assert.ok(d.target[0] < d.target[1]); }
  const r = page(`return ${JSON.stringify(DUELS.duels.map((d) => [d.favours, d.over]))}.map(([a, b]) => duel(a, b, 200, 'duelcheck'));`);
  DUELS.duels.forEach((d, i) => assert.ok(r[i] >= d.target[0] - 0.08 && r[i] <= d.target[1] + 0.08, d.favours + ' vs ' + d.over + ': ' + r[i] + ' outside ' + d.target));
  assert.equal(RM.duelOf('games:Mario', 'games:Bowser').favoured, true);
  assert.equal(RM.duelOf('games:Bowser', 'games:Mario').favoured, false);
  assert.equal(RM.withEnabled(false, () => RM.duelOf('games:Mario', 'games:Bowser')), null);
});

test('Reinforcement support: one reviewed kind each, reported, and off with the switch', () => {
  const r = page(`
    const bench = SPORTS.brawl.pos.find(p => p.bench), P = id => SPORTS.brawl.pos.find(p => p.id === id);
    const row = (p, c) => ({ pos: p, cand: c, fit: fitIn('brawl', c, p) });
    const kinds = {}; for (const s of ['toons:Katara', 'dc:Alfred Pennyworth', 'mcu:Invisible Woman', 'mcu:America Chavez', 'mcu:Mantis', 'mcu:Professor X', 'mcu:Shuri', 'dc:Batgirl (Barbara Gordon)', 'mcu:Iron Man', 'toons:Sokka']) kinds[s] = DA_BRAWL_COMBAT.supportKindOf(find(s));
    const team = (m) => ({ rating: 80, rows: [row(P('tk1'), find('actionmovies:Conan')), row(P('d1'), find('actionmovies:John Wick')), row(P('d2'), find('actionmovies:Maximus Decimus Meridius')), ...(m ? [row(bench, find(m))] : [])] });
    const foe = () => ({ rating: 80, rows: [row(P('tk1'), find('actionmovies:John Rambo')), row(P('d1'), find('actionmovies:Jason Bourne')), row(P('d2'), find('actionmovies:Achilles'))] });
    const run = (m) => { let w = 0, used = 0; for (let s = 0; s < 150; s++) { const x = DA_BRAWL_COMBAT.resolveBrawlCombat(team(m), foe(), [80, 80], rngFrom('sup|' + s)); if (x.winner === 0) w++; if (x.sides[0].support && x.sides[0].support.uses) used++; } return { w: w / 150, used }; };
    return { kinds, none: run(null), ...Object.fromEntries(['mcu:Invisible Woman', 'mcu:America Chavez', 'mcu:Mantis'].map(m => [m, run(m)])) };`);
  assert.deepEqual(r.kinds, { 'toons:Katara': 'healing', 'dc:Alfred Pennyworth': 'healing', 'mcu:Invisible Woman': 'shielding', 'mcu:America Chavez': 'extraction', 'mcu:Mantis': 'control', 'mcu:Professor X': 'link', 'mcu:Shuri': 'analysis', 'dc:Batgirl (Barbara Gordon)': 'analysis', 'mcu:Iron Man': 'analysis', 'toons:Sokka': null }, 'a suit\'s energy shield is personal, so Iron Man supports with analysis');
  for (const m of ['mcu:Invisible Woman', 'mcu:America Chavez', 'mcu:Mantis']) { assert.ok(r[m].used > 50, m + ' acts'); assert.ok(r[m].w >= r.none.w, m + ' helps: ' + r[m].w + ' / ' + r.none.w); }
  const off = page(`return DA_BRAWL_COMBAT.supportKindOf(find('mcu:Mantis'));`, '?researchPowers=0');
  assert.equal(off, null);
});

test('head-to-head review: every contradiction the audit found is classified, and the fixes hold', () => {
  const classes = new Set(['team', 'ambush', 'trick', 'special', 'name', 'cosmic', 'mixed', 'one-off', 'duel', 'counter', 'prophecy', 'protection']);
  const entries = Object.entries(REVIEW.results);
  assert.ok(entries.length >= 90);
  for (const [k, v] of entries) { assert.ok(classes.has(v.class), k); assert.ok(v.reason.length >= 15, k); assert.equal(k.split('|').length, 3, k); }
  const pairs = new Set(DUELS.duels.map((d) => [d.favours, d.over].sort().join('~')));
  for (const [k, v] of entries.filter(([, v]) => v.class === 'duel')) { const [a, , b] = k.split('|'); assert.ok(pairs.has([a, b].sort().join('~')), k + ' is in duels.json'); }
  const r = page(`return { cap: duel('mcu:Captain America', 'mcu:Black Widow'), cloud: duel('games:Cloud Strife', 'games:Sephiroth'), mario: duel('games:Mario', 'games:Bowser') };`);
  assert.ok(r.cap > 0.8, 'a super-soldier beats a peak-human spy: ' + r.cap);
  assert.ok(r.cloud > 0.5, 'Cloud wins his documented rivalry: ' + r.cloud);
  assert.ok(r.mario > 0.55, 'Mario beats Bowser: ' + r.mario);
});

test('hand-authored attribute review: every row in the table is what the game loads', () => {
  const md = fs.readFileSync(path.join(__dirname, '../docs/hand-authored-attribute-review.md'), 'utf8');
  const rows = [...md.matchAll(/^\| ([^|]+) \| `([^`]+)` \| ([^|]+) \| (https:\/\/\S+) \|$/gm)];
  assert.equal(rows.length, 3);
  const KEYS = ['spd', 'agi', 'str', 'siz', 'lep', 'end', 'tch', 'acc', 'ref', 'iq', 'clu', 'ldr'];
  const a = JSON.parse(loadApp().run(`JSON.stringify(Object.fromEntries(${JSON.stringify(rows.map((r) => r[1].trim()))}.map(n => [n, ['mcu', 'games', 'toons', 'starwars'].map(p => getCands(p).find(c => c.n === n)).find(Boolean).a])))`));
  for (const [, name, changes, why] of rows) {
    assert.ok(why.trim().length >= 40, name);
    for (const pair of changes.split(',')) { const [k, v] = pair.split('='); assert.equal(a[name.trim()][KEYS.indexOf(k)], Number(v), name + ' ' + k); }
  }
});
