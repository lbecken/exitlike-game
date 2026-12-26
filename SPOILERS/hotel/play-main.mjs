/* Three simulated players play the whole main case. Usage: node SPOILERS/play-main.mjs [local|online] [screenshot folder]
   "online" needs the Firebase database emulator running on port 9000 with database.rules.json. */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import sol from './solutions.mjs'; import '../../hotel/content.js'; import '../../hotel/main-case.js';
const { chromium } = createRequire(import.meta.url)('playwright');
const mode = process.argv[2] || 'local', shots = process.argv[3], root = path.resolve(import.meta.dirname, '../..');
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' }[path.extname(f)] || 'text/plain' }); r.end(e ? '' : b) }) });
await new Promise(ok => srv.listen(0, ok)); const base = `http://localhost:${srv.address().port}/hotel/`;
const br = await chromium.launch(), errs = [], S = ['F', 'B', 'T'], A = sol.main.locks, V = sol.main.verdict;
const log = s => console.log(((performance.now() / 1000).toFixed(1) + 's').padEnd(7), s);
const shared = mode === 'local' ? await br.newContext({ viewport: { width: 1366, height: 820 } }) : null, P = {}, ctx = {};
const wire = async (p, s) => { p.setDefaultTimeout(9000); p.on('pageerror', e => errs.push(s + ': ' + e.message)); p.on('console', m => m.type() === 'error' && !/net::|fonts/.test(m.text()) && errs.push(s + ': ' + m.text()));
  if (mode === 'online') await p.route('**/hotel/config.js', r => r.fulfill({ contentType: 'text/javascript', body: 'globalThis.FIREBASE_CONFIG={apiKey:"x",projectId:"demo-altenfels",databaseURL:"http://127.0.0.1:9000/?ns=demo-altenfels-default-rtdb"};globalThis.FIREBASE_EMULATOR=9000' })); return p };
for (const s of S) { ctx[s] = shared || await br.newContext({ viewport: { width: 1366, height: 820 } }); P[s] = await wire(await ctx[s].newPage(), s) }
const must = (c, m) => { if (!c) throw new Error(m) }, shot = async (s, n) => shots && P[s].screenshot({ path: `${shots}/${n}-${s}.png`, fullPage: true });
const okAll = () => Promise.all(S.map(s => P[s].locator('#cardok').click()));
const owner = { rounds: 'F', quarter: 'B', doctor: 'T', reward: 'F', draft: 'B', address: 'T', key: 'F', cupboard: 'B', hands: 'T' };
const set = async (id, code) => { const o = owner[id]; // turn each ring to its figure, wherever it stands now
  for (let i = 0; i < 3; i++) { const p = P[o || S[i]], out = p.locator(`#u${id}${i} + output`);
    for (let n = ((+code[i]) - (+(await out.textContent())) + 10) % 10; n > 0; n--) { const was = await out.textContent(); await p.locator(`#u${id}${i}`).click(); await p.waitForFunction(([id, i, was]) => document.querySelector(`#u${id}${i} + output`).textContent !== was, [id, i, was]) } }
  await P[o || S[0]].locator(`#try${id}`).click(); };
const solve = async ids => { for (const id of ids) await set(id, A[id].ok); await okAll() };
try {
  await P.F.goto(base); await P.F.click('#c-main'); await P.F.click(mode === 'online' ? '#goOnline' : '#goLocal');
  const link = await P.F.inputValue('#invite'); await Promise.all([P.B.goto(link), P.T.goto(link)]);
  for (const s of S) { await P[s].fill('#myname', { F: 'Anna', B: 'Ben', T: 'Cleo' }[s]); await P[s].click('#s-' + s) }
  await P.F.locator('#begin:enabled').waitFor(); await P.B.click('#begin'); await okAll(); log('three players seated, the case has begun');
  must(await P.F.locator('#urounds0').isEnabled() && !(await P.B.locator('#urounds0').count()), 'only the front desk can touch its own drawer');
  must(await P.F.locator('#ucount0').isEnabled() && !(await P.F.locator('#ucount1').isEnabled()), 'on the shared lock each desk turns one ring');
  for (const s of S) await shot(s, '1-act1');
  await set('count', '014'); await P.F.locator('.say.near').waitFor(); log('a near miss is answered on every screen');
  await P.T.click('#hcount'); await P.T.click('#hcount'); await P.B.getByText('You have everything you need').waitFor(); log('a hint reaches all three desks');
  await P.B.fill('#noteinput', 'Rieder stopped at 12:30 <b>'); await P.B.press('#noteinput', 'Enter'); await P.T.getByText('Rieder stopped at 12:30 <b>').waitFor(); log('shared notes, and typed code stays plain text');
  await solve(['count', 'rounds', 'quarter', 'doctor']); log('act 1 done, act 2 opens');
  await P.F.click('#sh-charges'); await P.T.locator('#onthetable h2').waitFor(); must(/charged to the rooms/.test(await P.T.textContent('#onthetable')), 'the paper itself is on the table'); log('a paper put on the table is seen by the others');
  for (const [i, k] of [[0, 1], [1, 2], [3, 4]]) { await P.B.click('#pc' + i); await P.B.click('#sl' + k) }
  for (const [i, k] of [[7, 5], [5, 7], [8, 8]]) { await P.T.click('#pc' + i); await P.T.click('#sl' + k) }
  await P.F.locator('#sl8 svg').waitFor(); await shot('F', '2-strips'); log('the torn draft is rebuilt by two players and read by the third');
  await solve(['reward', 'draft', 'address']); log('act 2 done, act 3 opens');
  const rejoin = async s => { await P[s].close(); if (mode === 'online') await P.F.getByText('away').waitFor(); P[s] = await wire(await ctx[s].newPage(), s); await P[s].goto(link); await P[s].locator(`#s-${s}:enabled`).click(); await P[s].locator('#desk h2').first().waitFor() };
  await rejoin('B'); must(/Act 3/.test(await P.B.textContent('#where')), 'rejoin puts the player back in act 3');
  log('a player closed the tab, came back, and is where they were');
  await P.F.click('#ovs1'); for (let i = 0; i < 3; i++) { await P.T.click('#ovxp'); await P.B.click('#ovyp') }
  await P.B.waitForFunction(() => /scale\(0.86\)/.test(document.querySelector('.ovtop').style.transform));
  await shot('B', '3-overlay'); log('the chart is laid over the plan by all three together');
  await solve(['key', 'cupboard', 'hands', 'missing']); log('act 3 done, the verdict');
  for (const s of S) await shot(s, '4-verdict');
  const seal = async (s, a, pa, b, pb) => { await P[s].check(`#mine${a}`); await P[s].selectOption('#minep', pa); await P[s].check(`#mine2${b}`); await P[s].selectOption('#minep2', pb); await P[s].click('#sealit') };
  await seal('F', 'pelham', 'chits', 'barantsova', 'cert'); await seal('B', 'rieder', 'round2', 'barantsova', 'house'); await seal('T', 'pelham', 'chits', 'vaury', 'cert');
  log('three sealed accusations, each made alone');
  const joint = async (s, a, pa, b, pb) => { await P[s].check(`#ours${a}`); await P[s].selectOption('#oursp', pa); await P[s].check(`#ours2${b}`); await P[s].selectOption('#oursp2', pb) };
  await joint('F', 'pelham', 'chits', 'barantsova', 'cert'); await joint('B', 'pelham', 'chits', 'barantsova', 'cert'); await joint('T', 'pelham', 'chits', 'halm', 'cert');
  must(await P.F.locator('#final').isDisabled(), 'a split answer must not be allowed');
  await joint('T', 'pelham', 'chits', 'barantsova', 'cert'); await P.T.locator('#final:enabled').waitFor(); await P.T.click('#final');
  log('the joint answer is taken only when all three agree, on both questions');
  await Promise.all(S.map(s => P[s].locator('.end').waitFor()));
  must(/5 of 5/.test(await P.F.getAttribute('.stars', 'aria-label')), 'five stars for both answers right');
  for (const s of S) { await P[s].selectOption('#sv-hard', '4'); await P[s].fill('#sv-text', 'Test ' + s); await P[s].click('#survey .main') }
  await P.F.waitForFunction(() => /Test T/.test(document.querySelector('#reptext').value) && /Test B/.test(document.querySelector('#reptext').value));
  await shot('F', '5-end'); console.log('\n' + await P.F.inputValue('#reptext') + '\n');
} catch (e) { errs.push(e.message.split('\n').slice(0, 4).join(' | ')); for (const s of S) if (shots) await P[s].screenshot({ path: `${shots}/fail-${s}.png` }).catch(() => { }) }
await br.close(); srv.close(); console.log(errs.length ? 'PROBLEMS:\n' + [...new Set(errs)].join('\n') : `${mode}: the whole case can be played to the end by three people.`); process.exit(errs.length ? 1 : 0);
