/* Writes docs/special-attacks.csv: one row per character or form with its attacks, how the battle viewer
 * animates them, whether somebody has reviewed that, and whether the attack's name is a generic label that
 * still has to be researched. The tracker spreadsheet reads this file. Run after changing attack-looks.js:
 *   node tools/special-attacks/export.cjs */
const fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..', '..');
const { loadApp } = require(root + '/tests/helpers/option-c-app-harness.cjs');
const { describe } = require(root + '/battle-viewer/record.js');
const effects = require(root + '/battle-viewer/effects.js');
const avatars = require(root + '/battle-viewer/avatars.js');
const looks = require(root + '/battle-viewer/attack-looks.js');

const app = loadApp();
const env = { characterAbilityTags: app.run('characterAbilityTags') };
const signature = app.run('DA_BRAWL_COMBAT.signatureOf');
const engine = fs.readFileSync(root + '/data/brawl-combat.js', 'utf8'), mark = 'SECONDARY_MOVES=new Map(', at = engine.indexOf(mark) + mark.length;
const second = new Map(eval(engine.slice(at, engine.indexOf(']);', at) + 1)));
const everyone = app.run(`(()=>{const m=new Map();for(const pool of [...new Set(getCands('mashup').map(c=>c.pool)),'nba'])for(const c of getCands(pool)){const k=c.pool+':'+c.n;if(m.has(k))continue;m.set(k,c);
  for(const f of CAMPAIGN_VARIANTS[k]||[])m.set(k+'|'+f.name,{...c,n:f.name,variantBase:c.n,variantAbilities:DA_VARIANT_ABILITY_API.variantAbilityProfile(c,f)});}return [...m];})()`);

// Names that read like a label somebody made up, not like something the source calls the attack.
const GENERIC = /^(\w+ )?(control|spellcasting|magic|powers?|energy|psychic powers)$|cosmic (energy|power)|energy (blast|projection|discharge|assault)|power$|abilit|arts$|mastery$|manipulation$|intervention|superhuman (strength|brawling)|physical|brute|^psionic force|scientist|assault$|onslaught$|duelling spells|lightsaber combat|swordsmanship|^magical|^(standard|advanced|offensive) |^(wand|wand-based) |dueling|incantations$|enforcement$/i;
// They sound generic, but the source really uses them, or they name exactly what the character does there.
const REAL = {
  'Phenomenal cosmic power': 'https://www.slashfilm.com/2322070/robin-williams-best-aladdin-line-funniest-disney-quote/',
  'Healing arts': 'https://tolkiengateway.net/wiki/Elrond',
  'Magical fishhook strikes': 'https://en.wikipedia.org/wiki/Maui_(Moana)',
  'Matter-reshaping energy blast': 'https://en.wikipedia.org/wiki/Atom_Eve',
  'Earth Power': 'https://github.com/PokeAPI/pokeapi/blob/master/data/v2/csv/pokemon_moves.csv',
  'Songs of Power': 'https://tolkiengateway.net/wiki/Finrod_Felagund',
  'Telepathic assault': 'https://www.cbr.com/martian-manhunter-powers-ranked/',
  'Quantum energy blasts': 'https://comicvine.gamespot.com/captain-atom/4005-2050/',
  'Mega-Rod energy blasts': 'https://en.wikipedia.org/wiki/Big_Barda',
  'Blue light energy blasts': 'https://en.wikipedia.org/wiki/Saint_Walker',
};

const POOLS = { mcu: 'Marvel', dc: 'DC', toons: 'Cartoons', muppets: 'Muppets', nba: 'NBA', games: 'Video Games', pokemon: 'Pokémon', starwars: 'Star Wars', lotr: 'Middle-earth', harrypotter: 'Harry Potter', actionmovies: 'Action Movies', anime: 'Anime', invincible: 'Invincible', theboys: 'The Boys', rangers: 'Power Rangers' };
const rows = [['Game ID', 'Character', 'Variant', 'Pool', 'Status', 'Special attack', 'Animation', 'Second attack', 'Second animation', 'Ordinary attack', 'Name check', 'Engine name (if replaced)', 'Name source']];
const count = { Done: 0, 'To do': 0, 'Needs research': 0 };
for (const [who, c] of everyone) {
  const pool = who.slice(0, who.indexOf(':')), main = signature(c), extra = main && second.get(who + '|' + main.move), row = looks.ROWS.get(who);
  const look = describe(env, c), by = { ...look, who, look, figure: avatars.spec(look) };
  const names = [main && main.move, extra && extra.name].filter(Boolean);
  const drawn = move => effects.styleOf({ type: 'hit', sig: true, move, domain: main.domain, seed: 1, by }).style;
  const renamed = names.filter(m => looks.shown(who, m) !== m), real = names.filter(m => REAL[m]);
  const generic = names.some(m => !renamed.includes(m) && !real.includes(m) && (GENERIC.test(m) || m === main.move && main.origin === 'derived'));
  const check = !names.length ? '' : generic ? 'Needs research' : renamed.some(m => looks.find(who, m).source === 'stand-in') ? 'Stand-in' : renamed.length ? 'Replaced' : 'OK';
  const status = !row || !names.every(m => row.moves.has(m)) ? 'To do' : generic ? 'Needs research' : 'Done';
  count[status]++;
  rows.push([who, c.variantBase || c.n, c.variantBase ? c.n : '', POOLS[pool] || pool, status, names[0] ? looks.shown(who, names[0]) : '', names[0] ? drawn(names[0]) : '', names[1] ? looks.shown(who, names[1]) : '', names[1] ? drawn(names[1]) : '',
    effects.ordinary(by).style, check, renamed.join('; '), [...renamed.map(m => looks.find(who, m).source), ...real.map(m => REAL[m])].join(' ')]);
}
const cell = v => /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
fs.writeFileSync(root + '/docs/special-attacks.csv', rows.map(r => r.map(cell).join(',')).join('\n') + '\n');
console.log(rows.length - 1, 'characters and forms', count);
