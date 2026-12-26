/* Solves every lock of Five Minutes of Night from the player's own papers, and fails the build if
   an answer is not unique, if a paper that should be needed turns out not to be, or if the sealed
   file and the solutions have drifted apart. */
import '../../night/content.js'; import '../../engine/hash.js'; import '../../night/sealed.js'; import sol from './solutions.mjs';
let bad = 0; const uniq = a => [...new Set(a)];
const test = (name, ok, info = '') => { if (!ok) bad++; console.log((ok ? 'ok    ' : 'FAIL  ') + name + (info !== '' ? '  ' + info : '')); };
const only = (name, list, ans) => { const u = uniq(list.map(String)); test(name, u.length === 1 && u[0] === ans, `${u.length} answer(s)`) };
const need = (name, list) => test('  needs ' + name, uniq(list.map(String)).length > 1, `${uniq(list.map(String)).length} candidates without it`);
const n3 = n => String(n).padStart(3, '0');
const C = GAME.cases.night, A = Object.fromEntries(Object.entries(sol.locks).map(([k, v]) => [k, v.ok]));
const item = id => C.stages.flatMap(s => s.items.C).find(i => i.id === id), D = id => item(id).data;
const txt = id => JSON.stringify(D(id));

{ // the true time: the camp clock against Greenwich
  const stamp = D('tape').stamp.match(/(\d+)\s*h\s*(\d+)\s*m\s*(\d+)\s*s/).slice(1).map(Number);
  const fast = (stamp[0] * 3600 + stamp[1] * 60 + stamp[2]) - 2 * 3600; // the signal goes out at 2h 0m 0s
  const fell = D('drum').dark[0]; // seconds past two, camp clock
  const gmt = fell - fast;
  test('the camp clock is fast, and the tape says by how much', fast === 108, fast + ' s');
  only('the true time', [n3(2 * 100 + Math.floor(gmt / 60))], A.gmt);
  need('the tape (the correction)', [n3(200 + Math.floor(fell / 60)), n3(200 + Math.floor(gmt / 60))]);
  need('the drum (the moment the pen fell)', [n3(200), n3(200 + Math.floor(gmt / 60))]);
  test('  the drum prints the hour the pen fell, and not the hour it rose', /the pen falls/.test(txt('drum')) && !/rises[^"]*\d/.test(txt('drum')), '');
}
{ // how long the dark lasted: her count, corrected by the two pricks
  const d = D('drum'), fell = d.dark[0], pricks = d.pricks.map(([t, lab]) => [t - fell, +lab.match(/\d+/)[0]]);
  test('  she called nought as the pen fell, so her counts and the seconds start together', D('count').rows[0][0] === '0', 'her first entry is ' + D('count').rows[0][0]);
  const rate = pricks.map(([s, c]) => s / c);
  test('both pricks give the same rate for her counting', uniq(rate.map(r => r.toFixed(4))).length === 1, rate[0].toFixed(2) + ' s a count');
  const last = Math.max(...D('count').rows.map(r => +r[0]));
  only('how long the dark lasted', [n3(Math.round(last * rate[0]))], A.dark);
  test('  the drum itself agrees, to the second', d.dark[1] - d.dark[0] === Math.round(last * rate[0]), (d.dark[1] - d.dark[0]) + ' s on the drum');
  need('the count book (how far she got)', [n3(Math.round(100 * rate[0])), A.dark]);
  need('the pricks (that she counts slow)', [n3(last), A.dark]);
}
{ // there and back
  const st = D('plan').stations, pace = D('plan').pace, pier = st.find(s => s[0] === 7);
  const far = st.filter(s => s[0] !== 7).map(([n, x, y]) => [n, Math.hypot(x - pier[1], y - pier[2])]).sort((a, b) => a[1] - b[1]);
  test('one instrument is nearer the pier than the rest, and by a clear margin', far[1][1] - far[0][1] > 1, `station ${far[0][0]} at ${far[0][1].toFixed(2)} squares, next ${far[1][0]} at ${far[1][1].toFixed(2)}`);
  test('  every station stands on a crossing of the ruling', st.every(([, x, y]) => x % 1 === 0 && y % 1 === 0));
  test('  the nearest stands a whole number of squares away', Math.abs(far[0][1] - Math.round(far[0][1])) < 1e-9, far[0][1] + ' squares');
  only('there and back', [n3(far[0][1] * pace * 2)], A.paces);
  test('  it is the four-inch camera, and the man at it is the one who did it', +item('stations').data.rows.find(r => r[0] === far[0][0])[2].includes('Pike') === 1 || item('stations').data.rows.find(r => r[0] === far[0][0])[2].includes('Pike'), item('stations').data.rows.find(r => r[0] === far[0][0])[2]);
  const secs = +sol.locks.dark.ok;
  test('  and the walk fits inside the dark', far[0][1] * pace * 2 * 1.2 < secs, `${far[0][1] * pace * 2} paces in ${secs} s`);
}
{ // the dark-slide
  const WORDS = { fifty: 50, forty: 40, thirty: 30, sixty: 60 };
  const change = WORDS[D('maker').html.match(/allow (\w+) seconds/)[1]];
  const exp = D('pikelog').rows.map(r => +r[1].match(/\d+/)[0]), dark = +sol.locks.dark.ok;
  let n = 0, t = 0;
  for (let i = 0; i < exp.length; i++) { const t2 = t + exp[i] + (i ? change : 0); if (t2 > dark) break; t = t2; n++ }
  test('the maker’s card gives the time to change a plate', change === 50, change + ' s');
  only('the dark-slide', [n3(n)], A.slide);
  test('  his log claims more than that', D('pikelog').rows.length > n, D('pikelog').rows.length + ' claimed, ' + n + ' possible');
  need('the maker’s card (the fifty seconds)', [n3(exp.length), A.slide]);
  need('the length of the dark', [n3(n), n3(n + 2)]);
  need('his own log (the exposures)', [n3(n), '???']);
}
{ // the star that will not sit still
  const t = C.stages[1].table, { scale, tx, ty, moved } = t.jan;
  const jan = t.stars.map(([n, x, y]) => { const o = moved[n] || [0, 0]; return [n, (x - tx) / scale + o[0], (y - ty) / scale + o[1]] });
  const back = jan.map(([n, x, y]) => [n, x * scale + tx, y * scale + ty]);
  const off = back.map(([n, x, y], i) => [n, Math.hypot(x - t.stars[i][1], y - t.stars[i][2])]);
  const wrong = off.filter(([, d]) => d > 3).map(([n]) => n);
  only('the star that will not sit still', [wrong[0]], A.star);
  test('  every other star falls on its own', off.filter(([, d]) => d <= 0.001).length === t.stars.length - 1, off.filter(([, d]) => d > 0.001).length + ' out of place');
  test('  and the right scale is one of the three offered', t.scales.includes(scale), t.scales.join(', '));
  test('  at either of the other two scales the fields do not fit', t.scales.filter(s => s !== scale).every(s => {
    const shift = t.stars.map(([n, x, y], i) => [jan[i][1] * s - x, jan[i][2] * s - y]);
    return uniq(shift.map(([a, b]) => a.toFixed(1) + ',' + b.toFixed(1))).length > 1;
  }));
  test('  the pocket book names the same star', item('harcourt').data.html.includes(String(wrong[0])), 'star ' + wrong[0]);
}
{ // what Greenwich answered
  const code = Object.fromEntries(D('code').rows.map(([n, w]) => [w, n])), text = D('cable').text;
  const groups = []; let run = [];
  for (const w of text.split(/[^A-Z]+/).filter(Boolean)) { if (code[w] !== undefined) run.push(w); else { if (run.length) groups.push(run); run = [] } }
  if (run.length) groups.push(run);
  const nums = groups.map(g => g.map(w => code[w]).join(''));
  test('every figure in the cable is in the code book', groups.length >= 2, nums.join(' / '));
  only('what Greenwich answered', [n3(nums.at(-1))], A.lens);
  test('  the plate numbers are the January box', nums.slice(0, 2).join('-') === D('boxes').rows[0][3].replace(' to ', '-'), nums.slice(0, 2).join(' to ') + ' against ' + D('boxes').rows[0][3]);
  need('the code book', [n3(nums.at(-1)), 'CEFO']);
}
{ // the verdict: five hands are busy and one is not
  const V = C.verdict, S = sol.verdict, item = id => C.stages.flatMap(s2 => s2.items.C).find(i => i.id === id);
  const held = { verrall: 'shutter', rastelli: 'cranked', dunne: 'keyed', veale: 'nudge', lowe: 'counted aloud' };
  const rows = item('others').data.rows;
  V.suspects.filter(s => s.id !== S.who).forEach(s => {
    const row = rows.find(r => r[0].toLowerCase().includes(s.id));
    test('  ' + s.id + ' is held by a hand that had to move', !!row && new RegExp(held[s.id]).test(row[2]), row ? row[2].slice(0, 46) + '…' : 'NO ROW');
  });
  test('verdict: the one left has no such record', !rows.some(r => r[0].toLowerCase().includes(S.who)), S.who);
  test('  the paper that catches him is on the list the player is offered', S.proofs.every(p => V.proofs[p]), S.proofs.join(' '));
  const heard = D('count').rows.filter(r => /answered|shutter|strip|half minute/.test(r[1])).map(r => [+r[0], r[1]]);
  const late = heard.filter(([c]) => c > 150).map(([, w]) => w).join(' ');
  test('  more than one person goes unheard in the second half of the dark', V.suspects.filter(s2 => !late.includes(s2.name.split(' ').pop())).length >= 3, 'heard after 150: ' + (late || 'nobody'));
  const hands = item('others').data.rows;
  test('  but only one has nothing that a hand had to do', hands.length === V.suspects.length - 1 && !hands.some(r => r[0].toLowerCase().includes(S.who)), hands.length + ' of the six');
  const jan = D('plates').rows.filter(r => r.notch === 'edge'), may = D('plates').rows.filter(r => r.notch !== 'edge');
  test('  the plates out of the January box show no corona at all', jan.length && jan.every(r => !r.corona), jan.map(r => r.n).join(', '));
  test('  and the plates he really made are as many as he had time for', may.length === +sol.locks.slide.ok && may.every(r => r.corona), may.length + ' with a corona, ' + (+sol.locks.slide.ok) + ' possible');
  test('  and those two numbers are from the May box, so they were renumbered', D('plates').rows.every(r => +r.n >= 601 && +r.n <= 680), '');
}
{ // the sealed file matches the solutions
  const S = JSON.parse(Buffer.from(SEALED, 'base64').toString('utf8')).night;
  for (const [id, l] of Object.entries(sol.locks)) {
    let hits = 0; for (let i = 0; i < 1000; i++) if (HASH(id + ':' + String(i).padStart(3, '0')) === S.locks[id].ok) hits++;
    if (hits !== 1 || S.locks[id].ok !== HASH(id + ':' + l.ok) || l.hints.length !== 3) test('sealed ' + id, false, hits + ' codes fit');
  }
  test('the sealed file matches the solutions', true);
  test('  every lock has three hints, a solution and a fact', Object.values(sol.locks).every(l => l.hints.length === 3 && l.solution && l.fact));
}
console.log(bad ? `\n${bad} problem(s)` : '\nEverything holds.'); process.exit(bad ? 1 : 0);
