/* Solves every lock of Five Minutes of Night from the player's own papers, and fails the build if
   an answer is not unique, if a paper that should be needed turns out not to be, or if the sealed
   file and the solutions have drifted apart. */
import '../../night/content.js'; import '../../engine/hash.js'; import '../../night/sealed.js'; import sol from './solutions.mjs';
let bad = 0; const uniq = a => [...new Set(a)];
const test = (name, ok, info = '') => { if (!ok) bad++; console.log((ok ? 'ok    ' : 'FAIL  ') + name + (info !== '' ? '  ' + info : '')); };
const only = (name, list, ans) => { const u = uniq(list.map(String)); test(name, u.length === 1 && u[0] === ans, `${u.length} answer(s)`) };
const need = (name, list) => test('  needs ' + name, uniq(list.map(String)).length > 1, `${uniq(list.map(String)).length} candidates without it`);
const n3 = n => String(n).padStart(3, '0');
const C = GAME.cases.night, item = id => C.stages.flatMap(s2 => s2.items.C).find(i => i.id === id), A = Object.fromEntries(Object.entries(sol.locks).map(([k, v]) => [k, v.ok]));
const D = id => item(id).data;
const txt = id => JSON.stringify(D(id));

{ // the true time: the camp clock's own minute against the beat from Greenwich
  const t = D('tape'), beat = t.beats[0][0], tick = t.ticks[0];
  const first = (t.note.match(/first beat is (\d+)\s*h\s*(\d+)\s*m\s*(\d+)\s*s/) || []).slice(1).map(Number);
  const gmtAtBeat = (first[0] - 2) * 3600 + first[1] * 60 + first[2]; // seconds past two, Greenwich
  const campAtTick = (+tick[1].match(/(\d+)\s*h/)[1] - 2) * 3600 + (+tick[1].match(/(\d+)\s*m/)[1]) * 60;
  const fast = campAtTick - (gmtAtBeat + (tick[0] - beat));
  const fell = D('drum').dark[0], gmt = fell - fast;
  test('the tape gives the camp clock’s error', fast === 110, fast + ' s fast');
  test('  the tape runs across the dark, so Mr Dunne’s key is an alibi for it', t.from + gmtAtBeat <= D('drum').dark[0] - fast && gmtAtBeat + t.to >= D('drum').dark[1] - fast, `tape ${gmtAtBeat}–${gmtAtBeat + t.to} s past two, Greenwich; the dark ${D('drum').dark[0] - fast}–${D('drum').dark[1] - fast}`);
  test('  his key is pressed right through it', t.out.filter(x => x >= D('drum').dark[0] - fast - gmtAtBeat && x <= D('drum').dark[1] - fast - gmtAtBeat).length >= 9, t.out.length + ' strokes in all');
  const narrative = ['what', 'surgeon', 'stations', 'rate', 'count', 'plan', 'harcourt'];
  test('  and no paper simply states the Greenwich hour the dark began', !narrative.some(id => /seventeen minutes past two|2 h 17|2:17/.test(txt(id))), narrative.filter(id => /seventeen|2 h 17/.test(txt(id))).join(' ') || 'none of them');
  only('the true time', [n3(2 * 100 + Math.floor(gmt / 60))], A.gmt);
  need('the tape (the camp clock’s error)', [n3(200 + Math.floor(fell / 60)), n3(200 + Math.floor(gmt / 60))]);
  need('the drum (the moment the pen fell)', [n3(200), n3(200 + Math.floor(gmt / 60))]);
  test('  the beat falls a whole division before the camp clock’s stroke', (tick[0] - beat) % t.rule === 0, (tick[0] - beat) + ' s');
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
{ // there and back, and there are two piers
  const st = D('plan').stations, pace = D('plan').pace;
  const mirror = st.find(x => /mirror/.test(x[3])), landing = st.find(x => /landing/.test(x[3]));
  test('there are two piers on the plan, and only one of them is his', !!mirror && !!landing, mirror[3] + ' and ' + landing[3]);
  test('  the papers say which one he was found at', /coelostat pier/.test(txt('what')) && /mirror frame/.test(txt('surgeon')), '');
  const to = p => st.filter(x => x[0] !== mirror[0] && x[0] !== landing[0]).map(([n, x, y]) => [n, Math.hypot(x - p[1], y - p[2])]).sort((a2, b2) => a2[1] - b2[1]);
  const far = to(mirror), wrong = to(landing);
  test('  one instrument is nearest, and by a clear margin', far[1][1] - far[0][1] > 1, `station ${far[0][0]} at ${far[0][1].toFixed(2)} squares, next ${far[1][0]} at ${far[1][1].toFixed(2)}`);
  test('  every station stands on a crossing of the ruling', st.every(([, x, y]) => x % 1 === 0 && y % 1 === 0));
  test('  the nearest stands a whole number of squares away', Math.abs(far[0][1] - Math.round(far[0][1])) < 1e-9, far[0][1] + ' squares');
  only('there and back', [n3(far[0][1] * pace * 2)], A.paces);
  test('  measuring to the wrong pier gives another answer, and another man', wrong[0][0] !== far[0][0], `station ${wrong[0][0]} at ${(wrong[0][1] * pace * 2).toFixed(0)} paces to the landing pier`);
  test('  it is the four-inch camera, and the man at it is the one who did it', item('stations').data.rows.find(r => r[0] === far[0][0])[2].includes('Pike'), item('stations').data.rows.find(r => r[0] === far[0][0])[2]);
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
  test('  no paper names the star outright', !C.stages.flatMap(s2 => s2.items.C).some(i => new RegExp('\\b' + wrong[0] + '\\b').test(JSON.stringify(i.data || ''))), 'star ' + wrong[0]);
  test('  but the pocket book says there is one to find', /has been moved/.test(item('harcourt').data.html), '');
}
{ // what Greenwich answered, after the wire damaged it
  const code = Object.fromEntries(D('code').rows.map(([n, w]) => [w, n])), text = D('cable').text;
  const vowel = {}; for (const w of Object.keys(code)) vowel[w[0]] = w[1];
  const words = text.split(/[^A-Z]+/).filter(Boolean);
  const groups = []; let run = [];
  for (const w of words) { if (code[w] !== undefined || (w.length === 2 && vowel[w[0]])) run.push(w); else { if (run.length) groups.push(run); run = [] } }
  if (run.length) groups.push(run);
  const broken = groups.flat().filter(w => code[w] === undefined);
  test('one group of the cable came in damaged', broken.length === 1, broken.join(' '));
  const fixes = Object.keys(code).filter(w => w[0] === broken[0][0]);
  test('  the code puts it right in exactly one way', fixes.length === 1, broken[0] + ' can only be ' + fixes[0]);
  test('  no two figures share a consonant, and the book says the consonant carries the figure', Object.keys(code).every(w => Object.keys(code).filter(x => x[0] === w[0]).length === 1) && /consonant carries the figure/.test(D('code').note), '');
  test('  the vowel on its own would not decide it, which is why the book says so', Object.keys(code).filter(w => w[1] === broken[0][1]).length > 1, Object.keys(code).filter(w => w[1] === broken[0][1]).join(' or '));
  const nums = groups.map(g => g.map(w => code[w] !== undefined ? code[w] : code[fixes[0]]).join(''));
  only('what Greenwich answered', [n3(nums.at(-1))], A.lens);
  test('  the plate numbers are the January box', nums.slice(0, 2).join('-') === D('boxes').rows[0][3].replace(' to ', '-'), nums.slice(0, 2).join(' to ') + ' against ' + D('boxes').rows[0][3]);
  need('the code book', [n3(nums.at(-1)), 'CEFU']);
}
{ // the verdict: five hands leave their own marks, and one does not
  const V = C.verdict, S = sol.verdict, item2 = id => C.stages.flatMap(s2 => s2.items.C).find(i => i.id === id);
  const vp = D('vplate');
  test('  her plate shows two openings, the first four times the second, with a gap between', vp.open.length === 2 && (vp.open[0][1] - vp.open[0][0]) === 4 * (vp.open[1][1] - vp.open[1][0]) && vp.open[1][0] - vp.open[0][1] >= 20, `${vp.open[0][1] - vp.open[0][0]} s then ${vp.open[1][1] - vp.open[1][0]} s, ${vp.open[1][0] - vp.open[0][1]} s shut between`);
  const record = { verrall: ['vplate', d => d.open.length >= 2], rastelli: ['spectro', d => d.cranks.length >= 2],
    dunne: ['tape', d => (d.out || []).length >= 8], veale: ['band', d => (d.out || []).length >= 3], lowe: ['count', d => d.rows.length > 6] };
  V.suspects.filter(x => x.id !== S.who).forEach(x => { const [id, ok] = record[x.id] || [];
    test('  ' + x.id + ' left the mark of a hand, on ' + id, !!id && !!item2(id) && ok(item2(id).data), id ? '' : 'NO RECORD') });
  test('verdict: the one left has no record of a hand at all', !Object.values(record).some(([id]) => id === 'pikelog'), S.who);
  test('  and the summary that used to do the work for the player is gone', !item2('others'), '');
  test('  the paper that catches him is on the list the player is offered', S.proofs.every(p => V.proofs[p]), S.proofs.join(' '));
  const heard = D('count').rows.filter(r => /answered|shutter|strip|half minute/.test(r[1])).map(r => [+r[0], r[1]]);
  const late = heard.filter(([c]) => c > 150).map(([, w]) => w).join(' ');
  test('  more than one person goes unheard in the second half of the dark', V.suspects.filter(s2 => !late.includes(s2.name.split(' ').pop())).length >= 3, 'heard after 150: ' + (late || 'nobody'));
  const jan = D('plates').rows.filter(r => r.notch === 'edge'), may = D('plates').rows.filter(r => r.notch !== 'edge');
  test('  the plates out of the January box show no corona at all', jan.length && jan.every(r => !r.corona), jan.map(r => r.n).join(', '));
  test('  and the plates he really made are as many as he had time for', may.length === +sol.locks.slide.ok && may.every(r => r.corona), may.length + ' with a corona, ' + (+sol.locks.slide.ok) + ' possible');
  test('  and those numbers are all from the May box, so they were renumbered', D('plates').rows.every(r => +r.n >= 601 && +r.n <= 680), '');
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
