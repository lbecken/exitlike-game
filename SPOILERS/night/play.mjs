/* Plays Five Minutes of Night from the first screen to the report, at three widths.
   Usage: node SPOILERS/night/play.mjs [shots] */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import sol from './solutions.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(import.meta.dirname, '../..'), shots = process.argv[2] === 'shots' ? '/tmp/claude-0/s/617838868931/shots' : null;
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' }[path.extname(f)] || 'text/plain' }); r.end(e ? '' : b) }) });
await new Promise(ok => srv.listen(0, ok)); const base = `http://localhost:${srv.address().port}/night/`;
const A = Object.fromEntries(Object.entries(sol.locks).map(([k, v]) => [k, v.ok])), V = sol.verdict;
const br = await chromium.launch(), errs = [];
for (const [w, h, n] of [[1366, 900, 'wide'], [720, 900, 'middling'], [390, 780, 'phone']]) {
  const p = await br.newPage({ viewport: { width: w, height: h } }); p.setDefaultTimeout(9000);
  p.on('pageerror', e => errs.push(n + ': ' + e.message));
  p.on('console', m => m.type() === 'error' && !/net::|fonts/.test(m.text()) && errs.push(n + ': ' + m.text()));
  const over = async t => { const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (o > 0) errs.push(`${n} ${t}: ${o}px too wide`) };
  const set = async (id, code) => { for (let i = 0; i < 3; i++) { const out = p.locator(`#u${id}${i} + output`);
      for (let k = ((+code[i]) - (+(await out.textContent())) + 10) % 10; k > 0; k--) { const was = await out.textContent(); await p.locator(`#u${id}${i}`).click(); await p.waitForFunction(([id, i, was]) => document.querySelector(`#u${id}${i} + output`).textContent !== was, [id, i, was]) } }
    await p.locator(`#try${id}`).click(); await p.waitForTimeout(140); if (await p.isVisible('#cardok')) await p.click('#cardok') };
  try {
    await p.goto(base); await p.waitForTimeout(500); await over('the lobby');
    if (shots && n === 'wide') await p.screenshot({ path: `${shots}/n-lobby.png`, fullPage: true });
    await p.click('#goSolo'); await p.click('#cardok'); await p.waitForTimeout(200); await over('act 1');
    if (shots && n === 'wide') await p.screenshot({ path: `${shots}/n-act1.png`, fullPage: true });
    if (!(await p.$('#swC')) === false) errs.push(n + ': a one-player game is offering a desk to switch to');
    await set('gmt', A.gmt); await set('dark', A.dark); await set('paces', A.paces);
    await p.waitForTimeout(200); await over('act 2');
    await p.click('#ovs1'); for (let i = 0; i < 4; i++) { await p.click('#ovxp'); await p.click('#ovyp') }
    await p.waitForTimeout(400); await over('the two plates');
    if (shots && n === 'wide') { await p.screenshot({ path: `${shots}/n-act2.png`, fullPage: true }); await (await p.$('.ovbox')).screenshot({ path: `${shots}/n-overlay.png` }) }
    await set('slide', A.slide); await set('star', A.star); await set('lens', A.lens);
    await p.waitForTimeout(250); await over('the verdict');
    if (shots && n === 'wide') await p.screenshot({ path: `${shots}/n-verdict.png`, fullPage: true });
    await p.check(`#mine${V.who}`); await p.selectOption('#minep', V.proofs[0]); await p.waitForTimeout(150); await p.click('#final');
    await p.locator('.end').waitFor(); await over('the end');
    const stars = await p.getAttribute('.stars', 'aria-label');
    if (!/5 of 5/.test(stars)) errs.push(n + ': ' + stars + ' for the right name and the right paper');
    await p.selectOption('#sv-hard', '4'); await p.fill('#sv-text', 'Test'); await p.click('#survey .main'); await p.waitForTimeout(200);
    if (shots && n === 'wide') { await p.screenshot({ path: `${shots}/n-end.png`, fullPage: true }); console.log('\n' + await p.inputValue('#reptext') + '\n') }
  } catch (e) { errs.push(n + ': ' + e.message.split('\n').slice(0, 3).join(' | ')) }
}
await br.close(); srv.close();
console.log(errs.length ? 'PROBLEMS:\n' + [...new Set(errs)].join('\n') : 'the whole night case can be played to the end, at three widths');
process.exit(errs.length ? 1 : 0);
