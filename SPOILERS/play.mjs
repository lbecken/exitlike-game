/* Three simulated players play the whole prologue. Usage: node SPOILERS/play.mjs [local|online] [screenshot folder]
   "online" needs the Firebase database emulator running on port 9000 with database.rules.json. */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import sol from './solutions.mjs'; import '../game/content.js';
const { chromium } = createRequire(import.meta.url)('playwright');
const mode = process.argv[2] || 'local', shots = process.argv[3], root = path.resolve(import.meta.dirname, '..');
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' }[path.extname(f)] || 'text/plain' }); r.end(e ? '' : b) }) });
await new Promise(ok => srv.listen(0, ok)); const base = `http://localhost:${srv.address().port}/`;
const br = await chromium.launch(), errs = [], S = ['F', 'B', 'T'], A = sol.prologue.locks, log = s => console.log(((performance.now() / 1000).toFixed(1) + 's').padEnd(7), s);
const shared = mode === 'local' ? await br.newContext({ viewport: { width: 1366, height: 768 } }) : null, P = {}, ctx = {};
const wire = async (p, s) => { p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(s + ': ' + e.message)); p.on('console', m => m.type() === 'error' && !/net::|fonts/.test(m.text()) && errs.push(s + ': ' + m.text()));
  if (mode === 'online') await p.route('**/game/config.js', r => r.fulfill({ contentType: 'text/javascript', body: 'globalThis.FIREBASE_CONFIG={apiKey:"x",projectId:"demo-altenfels",databaseURL:"http://127.0.0.1:9000/?ns=demo-altenfels-default-rtdb"};globalThis.FIREBASE_EMULATOR=9000' })); return p };
for (const s of S) { ctx[s] = shared || await br.newContext({ viewport: { width: 1366, height: 768 } }); P[s] = await wire(await ctx[s].newPage(), s) }
const must = (c, m) => { if (!c) throw new Error(m) }, shot = async (s, n) => shots && P[s].screenshot({ path: `${shots}/${n}-${s}.png`, fullPage: true });
const ok = s => P[s].locator('#cardok').click(), okAll = () => Promise.all(S.map(ok));
const set = async (id, code, by) => { for (let i = 0; i < 3; i++) { const p = P[by || S[i]]; for (let n = 0; n < +code[i]; n++) { await p.locator(`#u${id}${i}`).click(); await p.waitForFunction(([id, i, v]) => document.getElementById(`u${id}${i}`).nextElementSibling.textContent === String(v), [id, i, n + 1]) } } };
try {
  await P.F.goto(base); if (shots) { await P.F.waitForTimeout(600); await shot('F', '0-lobby') }
  await P.F.click(mode === 'online' ? '#goOnline' : '#goLocal'); const link = await P.F.inputValue('#invite'); await Promise.all([P.B.goto(link), P.T.goto(link)]);
  for (const s of S) { await P[s].fill('#myname', { F: 'Anna', B: 'Ben', T: 'Cleo' }[s]); await P[s].click('#s-' + s) }
  await P.F.locator('#begin:enabled').waitFor(); await shot('T', '1-seats'); await P.B.click('#begin'); await okAll(); log('three players seated, game begun');
  must(!(await P.F.locator('#ud11').isEnabled()) && await P.F.locator('#ud10').isEnabled(), 'ring ownership'); await shot('F', '2-part1'); await shot('B', '2-part1'); await shot('T', '2-part1');
  await set('d1', '920'); await P.T.click('#tryd1'); await P.F.locator('.say.near').waitFor(); log('near miss is answered on every screen');
  await P.B.click('#hd1'); await P.B.click('#hd1'); await P.T.getByText('You have everything you need').waitFor(); log('a hint reaches everyone');
  await P.F.fill('#noteinput', 'hall = station 3 <b>'); await P.F.press('#noteinput', 'Enter'); await P.T.getByText('hall = station 3 <b>').waitFor(); log('notes are shared, and typed code stays plain text');
  for (const [i, n] of [[1, 9], [2, 4]]) for (let k = 0; k < n; k++) { const v = await P[S[i]].locator(`#ud1${i} + output`).textContent(); await P[S[i]].click(`#ud1${i}`); await P[S[i]].waitForFunction(([i, v]) => document.querySelector(`#ud1${i} + output`).textContent !== v, [i, v]) }
  await P.F.click('#tryd1'); await okAll(); log('top drawer open'); for (const s of S) await shot(s, '3-part2');
  await P.B.click('[data-a=turn]'); await P.B.click('[data-a=ring]');
  for (const [id, s] of [['cash', 'F'], ['calls', 'B'], ['disp', 'T']]) { await set(id, A[id].ok, s); await P[s].click('#try' + id); if (id === 'cash') { await P.F.getByText('your silent servant').waitFor(); await shot('F', '3b-boxopen'); log('an opened box gives its paper at once') } } await okAll(); log('three boxes open');
  const rejoin = async s => { await P[s].close(); if (mode === 'online') await P.F.getByText('away').waitFor(); P[s] = await wire(await ctx[s].newPage(), s); await P[s].goto(link); await P[s].locator(`#s-${s}:enabled`).click(); await P[s].locator('#desk h2').waitFor() };
  await rejoin('T'); must(/part 3/.test(await P.T.textContent('#where')), 'rejoin'); log('a player closed the tab, came back, and is where they were');
  const pos = { Fire: 1, Champagne: 2, 'Hot water': 3, Lift: 4, Newspaper: 5, Doctor: 6, Milk: 7, Sledge: 8 };
  for (const [w, n] of Object.entries(pos)) { const s = GAME.wishes.F.includes(w) ? 'F' : 'T'; await P[s].click('#w' + w.replace(' ', '')); await P[s].click('#p' + n); await P.B.locator(`#p${n}`, { hasText: w }).waitFor() }
  await shot('B', '4-part3'); await shot('F', '4-part3'); await shot('T', '4-part3'); await set('d2', A.d2.ok); await P.B.click('#tryd2'); await okAll(); log('dial built by two, read by the third, middle drawer open');
  for (const s of S) await shot(s, '5-part4'); await P.B.click('[data-a=over]'); for (let i = 0; i < 3; i++) await P.B.click('[data-a=quarter]'); await P.B.waitForTimeout(700); await shot('B', '5b-turned'); must(/270deg\) scaleX\(-1\)/.test(await P.B.getAttribute('#sketch', 'style')), 'drawing turned'); await set('d3', A.d3.ok); await P.T.click('#tryd3'); await okAll(); log('bottom drawer open');
  const V = sol.prologue.verdict, choose = async (p, f, who, pr) => { await p.check(`#${f}${who}`); await p.selectOption(`#${f}p`, pr) };
  await shot('B', '6-verdict'); await choose(P.F, 'mine', V.who, 'calls'); await choose(P.B, 'mine', 'roux', 'register'); await choose(P.T, 'mine', V.who, 'round'); for (const s of S) await P[s].click('#sealit'); log('three sealed accusations');
  for (const s of ['F', 'B']) await choose(P[s], 'ours', V.who, 'round'); await choose(P.T, 'ours', 'cole', 'round'); must(await P.F.locator('#final').isDisabled(), 'must not allow a split answer'); await choose(P.T, 'ours', V.who, 'round'); await P.B.locator('#final:enabled').waitFor(); await P.B.click('#final'); log('joint answer accepted only when all three agree');
  await Promise.all(S.map(s => P[s].locator('.end').waitFor())); for (const s of S) { await P[s].selectOption('#sv-hard', '3'); await P[s].fill('#sv-text', 'Test ' + s); await P[s].click('#survey .main') }
  await P.F.waitForFunction(() => /Test T/.test(document.querySelector('#reptext').value) && /Test B/.test(document.querySelector('#reptext').value)); await shot('F', '7-end'); console.log('\n' + await P.F.inputValue('#reptext') + '\n');
} catch (e) { errs.push(e.message.split('\n').slice(0, 4).join(' | ')); for (const s of S) if (shots) await P[s].screenshot({ path: `${shots}/fail-${s}.png` }).catch(() => { }) }
await br.close(); srv.close(); console.log(errs.length ? 'PROBLEMS:\n' + [...new Set(errs)].join('\n') : `${mode}: the whole prologue can be played to the end.`); process.exit(errs.length ? 1 : 0);
