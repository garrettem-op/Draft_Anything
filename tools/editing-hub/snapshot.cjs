#!/usr/bin/env node
'use strict';
/* Editing hub: build the hub snapshot (data/hub.json for the hub page) from a checkout of the game.
 *   node tools/editing-hub/snapshot.cjs [--root <repo>] [--out <file>]
 * Serves the repo over local HTTP, opens index.html in headless Chromium (Supabase blocked) and runs extract.js. */
const http = require('node:http'), fs = require('node:fs'), path = require('node:path'), { execFileSync } = require('node:child_process');
let chromium; try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const root = path.resolve(opt('--root', path.join(__dirname, '..', '..'))), outFile = opt('--out', 'hub.json');
const code = fs.readFileSync(path.join(__dirname, 'extract.js'), 'utf8');
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname), f = path.resolve(root, '.' + (p === '/' ? '/index.html' : p));
  if (!f.startsWith(root)) return res.writeHead(403).end();
  fs.readFile(f, (e, c) => (e ? res.writeHead(404).end() : res.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }).end(c)));
});
(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const browser = await chromium.launch({ headless: true }), page = await browser.newPage(), errors = [];
  await page.route(/supabase\.co|fonts\.g/, (r) => r.abort());
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('http://127.0.0.1:' + server.address().port + '/', { waitUntil: 'load', timeout: 90000 });
  await page.waitForTimeout(1500);
  const snap = JSON.parse(await page.evaluate(code));
  const [commit, date, msg] = execFileSync('git', ['-C', root, 'log', '-1', '--format=%H|%cs|%s']).toString().trim().split('|');
  snap.meta = { commit, date, msg };
  fs.writeFileSync(outFile, JSON.stringify(snap));
  await browser.close(); server.close();
  if (errors.length) console.error('page errors:', errors.slice(0, 5).join(' | '));
  console.log(outFile + ': ' + snap.chars.length + ' characters, ' + Object.keys(snap.groups).length + ' groups, ' + snap.armies.length + ' armies, ' + snap.items.length + ' items at ' + commit.slice(0, 7));
})().catch((e) => { console.error(e); process.exit(1); });
