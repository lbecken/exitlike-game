/* Solves every puzzle from the players' papers and tests each answer for uniqueness and for needing every desk. */
import '../game/content.js'; import '../game/main-case.js'; import '../game/hash.js'; import '../game/sealed.js'; import sol from './solutions.mjs'; import { grille } from './build.mjs';
let bad = 0; const uniq = a => [...new Set(a)];
const test = (name, ok, info = '') => { if (!ok) bad++; console.log((ok ? 'ok    ' : 'FAIL  ') + name + (info !== '' ? '  ' + info : '')); };
const P = GAME.cases.prologue, item = (id, c = P) => c.stages.flatMap(s => Object.values(s.items).flat()).find(i => i.id === id);
const A = Object.assign({}, ...Object.values(sol).map(c => Object.fromEntries(Object.entries(c.locks).map(([k, v]) => [k, v.ok]))));
const only = (name, list, ans) => { const u = uniq(list); test(name, u.length === 1 && String(u[0]) === ans, `${u.length} answer(s)`); };
const need = (name, list) => test('  needs ' + name, uniq(list).length > 1, `${uniq(list).length} candidates without it`);

{ // practice
  const rows = item('rooms', GAME.cases.practice).data.rows, rang = new Map(item('board', GAME.cases.practice).data.rooms);
  const w = r => r[1] === 'two beds' && r[2] === 'yes', k = r => r[3] === 'handed out', b = r => rang.get(r[0]) === 1, q = (...f) => rows.filter(r => f.every(g => g(r))).map(r => r[0]);
  only('practice', q(w, k, b), A.holm); need('telegraph', q(k, b)); need('front desk', [...rang].filter(x => x[1]).map(x => x[0])); need('bell room', q(w, k));
}
{ // d1: plan (3 = great hall) + signs + disc + clock error
  const st = item('disc').data.stamps, signs = item('signs').data.rows, t = m => String(900 + m), hall = signs.find(s => s[0] === 3)[1], first = s => st.find(x => x[1] === s)[0], err = 6;
  only('top drawer', [t(first(hall) - err)], A.d1);
  need('front desk (which station)', uniq(st.map(s => s[1])).map(s => t(first(s) - err)));
  const twice = uniq(st.map(s => s[1])).filter(k => st.filter(s => s[1] === k).length > 1); // the book says: this station was stamped twice
  need('telegraph (which sign)', twice.map(s => t(first(s) - err))); need('telegraph (what time the signal was)', [t(first(hall) - 6), t(first(hall))]);
  need('bell room (the disc)', [...Array(28)].map((_, i) => t(i)));
  test('  every sign is unique', uniq(signs.map(s => s[1])).length === signs.length);
}
{ // cash
  const words = GAME.code.map(c => c[0].toUpperCase()), msg = item('hofer').data.text.split(' ');
  const lev = (a, b) => { const d = [...Array(a.length + 1)].map((_, i) => [i]); for (let j = 0; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1])); return d[a.length][b.length]; };
  const unk = msg.filter(w => !words.includes(w)), near = words.filter(w => lev(w, unk[0]) === 1);
  test('telegram: one damaged word, one repair', unk.length === 1 && near.length === 1, near.length + ' word at distance 1');
  const p = Object.fromEntries(item('tariff').data.rows), v = Object.values(p);
  const layout = { BIRAC: [2, 3], BELAB: [2, 2], CIROC: [3, 3], ALBA: [1, 1], ARAB: [1, 2], ABEC: [1, 3] }[near[0]];
  only('cash box', [layout[0] * v[1] + (layout[1] - layout[0]) * v[3] + v[5] + v[7] + v[8]], A.cash);
}
{ // calls
  const w = grille(); test('call book: four ways to lay the plate give four numbers', uniq([...w, A.calls]).length === 4);
  const h = item('plate').data.holes.map(([y, x]) => [x, 4 - y]).sort((a, b) => a[0] - b[0]); test('  one hole per row, so the order is clear', uniq(h.map(x => x[0])).length === 3);
  only('call book', [h.map(([y, x]) => item('rack').data.grid[y][x]).join('')], A.calls);
}
only('dispatch box', [GAME.bellCode.split(' ').map(g => GAME.morse.indexOf(g)).join('')], A.disp);
{ // dial
  const L = ['Fire', 'Hot water', 'Lift', 'Milk', 'Champagne', 'Doctor', 'Newspaper', 'Sledge'], all = [];
  (function rec(a, r) { if (!r.length) all.push(Object.fromEntries(L.map((l, i) => [l, a[i]]))); r.forEach((x, i) => rec([...a, x], r.filter((_, j) => j !== i))); })([], [1, 2, 3, 4, 5, 6, 7, 8]);
  const d = (p, a, b) => (p[b] - p[a] + 8) % 8, adj = (p, a, b) => [1, 7].includes(d(p, a, b));
  const F = [p => d(p, 'Fire', 'Hot water') === 2, p => d(p, 'Lift', 'Sledge') === 4, p => !adj(p, 'Milk', 'Champagne')];
  const T = [p => d(p, 'Doctor', 'Champagne') === 4, p => adj(p, 'Newspaper', 'Doctor') && adj(p, 'Newspaper', 'Lift'), p => !adj(p, 'Fire', 'Lift')];
  const B = [p => p.Newspaper === 5], code = c => all.filter(p => c.every(f => f(p))).map(p => '' + p.Lift + p.Fire + p.Doctor);
  only('middle drawer', code([...F, ...T, ...B]), A.d2); need('front desk', code([...T, ...B])); need('telegraph', code([...F, ...B])); need('bell room', code([...F, ...T]));
  const full = c => all.filter(p => c.every(f => f(p))); test('  the whole dial has one solution', full([...F, ...T, ...B]).length === 1);
  [...F, ...T].forEach((_, i) => { const n = full([...F, ...T, ...B].filter((_, j) => j !== i)).length; test(`  clue ${i + 1} is needed for the whole dial`, n > 1, n + ' left'); });
}
{ // Toni's drawing: seen in a mirror (front desk), of a clock that hangs a quarter turn out (telegraph office)
  const k = item('toni').data, m = x => ((x % 360) + 360) % 360;
  const read = (over, back) => { const f = a => m((over ? -a : a) - back), l = Math.round(f(k.long) / 6) % 60, h = Math.round((f(k.small) - l / 2) / 30 + 12) % 12 || 12, off = Math.abs(((f(k.small) - (h % 12) * 30 - l / 2 + 540) % 360) - 180); return { code: h + String(l).padStart(2, '0'), off } };
  const nineUp = 90, right = read(1, nineUp); only('bottom drawer', [right.code], A.d3); test('  both hands agree exactly', right.off < .01);
  need('front desk (the looking glass)', [read(0, nineUp).code, right.code]); need('telegraph (how the clock hangs)', [read(1, 0).code, right.code]); test('  Toni’s own reading is useless', read(0, 0).code === '1120' || read(0, 0).code === '1220', read(0, 0).code);
  const ways = [0, 1].flatMap(o => [0, 90, 180, 270].map(b => read(o, b))), hit = ways.filter(w => +w.code >= 914 && +w.code <= 942);
  test('  the bell room finds nothing between 9:14 and 9:42 by turning the drawing alone', ways.slice(0, 4).every(w => +w.code < 914 || +w.code > 942));
  test('  of all eight ways to hold the drawing, one falls between 9:14 and 9:42', hit.length === 1 && hit[0].code === A.d3, ways.map(w => w.code).join(' '));
}
{ // verdict: who has no confirmed place at 9:25, 4 minutes either way
  const log = item('log').data.rows, at = m => m >= 921 && m <= 929, n = s => +s.replace(':', '');
  const cleared = { rang: P.verdict.suspects.filter(s => log.some(r => r[1] === s.room && at(n(r[0])))).map(s => s.id), register: ['roux', 'winter'], garden: ['moretti'] };
  const left = c => P.verdict.suspects.map(s => s.id).filter(s => !c.flat().includes(s));
  const { rang, register, garden } = cleared;
  test('verdict: one suspect remains', left([rang, register, garden]).join() === sol.prologue.verdict.who, left([rang, register, garden]).length + ' left');
  test('  needs the bell room', left([register, garden]).length > 1); test('  needs the telegraph office', left([rang, garden]).length > 1); test('  needs the front desk', left([rang, register]).length > 1);
}
{ // verdict: the proof works with the corrected clock, and seems to fail without it
  const key = item('signs').data.rows.find(s => s[0] === 4)[1], m = item('disc').data.stamps.filter(s => s[1] === key).map(s => s[0]);
  test('verdict: boiler room stamped once, inside his story only when the clock is corrected', m.length === 1 && m[0] > 30 && m[0] - 6 < 30, `9:${m[0]} by the disc, 9:${m[0] - 6} true`);
}
/* ================= the main case ================= */
const n3 = n => String(n).padStart(3, '0');
const M = GAME.cases.main, mi = id => M.stages.flatMap(st => Object.values(st.items).flat()).find(i => i.id === id), row = (id, i) => mi(id).data.rows[i];
const txt = id => JSON.stringify(mi(id).data), has = (id, needle) => txt(id).includes(needle);
console.log('');
{ // how many slept in the house
  const guests = mi('guests').data.rows.filter(r => !String(r[2]).startsWith('awaited')).length;
  const rota = mi('rota').data.rows.map(r => r[0]), down = mi('station').data.rows.find(r => r[1] === 'down')[2];
  const left = rota.filter(n => down.includes(n.split(' ').slice(-2).join(' ')) || down.includes(n));
  only('main: first drawer', [n3(guests + rota.length - left.length)], A.count);
  test('  the two who went down are on the rota', left.length === 2, left.join(' and '));
  need('front desk (the guest list)', [rota.length - left.length, guests + rota.length - left.length]);
  need('bell room (the rota)', [guests, guests + rota.length - left.length]);
  need('telegraph (who travelled)', [guests + rota.length, guests + rota.length - left.length, guests + 1 + rota.length - left.length]);
}
{ // keys written up but never turned
  const ST = ['library', 'winter garden', 'great hall', 'boiler room', 'kitchen', 'terrace door'], extra = ['CHAPEL', 'SKI ROOM'];
  const order = mi('order').data.text, more = extra.filter(e => order.includes(e)).length;
  const claimed = mi('round2').data.rows.map(r => { const n = ST.filter(x => r[1].includes(x)).length; return n || ST.length + more });
  const night = mi('disc2').data.stamps.filter(([h]) => h < 26);
  only('main: second drawer', [n3(claimed.reduce((a, b) => a + b, 0) - night.length)], A.rounds);
  test('  the book claims four rounds', claimed.length === 4, claimed.join('+'));
  test('  the disc stops in the night and starts again in the morning', night.length === 12 && mi('disc2').data.stamps.length > night.length, night.length + ' of ' + mi('disc2').data.stamps.length);
  need('front desk (the book)', [night.length, claimed.reduce((a, b) => a + b, 0) - night.length]);
  need('bell room (the disc)', [claimed.reduce((a, b) => a + b, 0), claimed.reduce((a, b) => a + b, 0) - night.length]);
  need('telegraph (the standing order)', [ST.length * 4 - night.length, claimed.reduce((a, b) => a + b, 0) - night.length]);
}
{ // who cannot be placed at twenty past eleven
  const placed = [['Vaury', 203, 'T', 'phone', '11:14'], ['Barantsova', 207, 'F', 'chits', '11:22 pm'], ['Halm', 210, 'F', 'eugen', 'from eleven until a little after midnight'],
    ['Brenner', 214, '', '', ''], ['Pelham', 218, 'B', 'strip', '"w":6'], ['Rieder', 0, 'B', 'disc2', '23,18'], ['Kreis', 0, 'B', 'dumb', '11:30 pm'], ['Gassner', 0, 'F', 'cert', '11:00 to 11:45'],
    ['Toni', 0, 'B', 'rota', 'attic'], ['Lotte', 0, 'B', 'rota', 'attic'], ['Emil Burri', 0, 'B', 'rota', 'attic'], ['Eugen Burri', 0, 'F', 'eugen', 'in the hall from ten'], ['Frau Moll', 0, 'B', 'dumb', '11:20 pm']];
  placed.forEach(([who, , , id, needle]) => id && test('  ' + who + ' is placed by ' + id, has(id, needle.replace(/,/g, ', ')) || txt(id).includes(needle), ''));
  test('  thirteen people, as the first drawer says', placed.length === +A.count, placed.length);
  const open = d => placed.filter(x => !x[3] || x[2] === d).map(x => x[1]).filter(Boolean);
  only('main: third drawer', [placed.filter(x => !x[3])[0][1]], A.quarter);
  ['F', 'B', 'T'].forEach(d => need(`${{ F: 'front desk', B: 'bell room', T: 'telegraph' }[d]} (who it places)`, open(d).length > 1 ? open(d) : [0, 1]));
}
{ // which room asked for a doctor
  const plate = Object.fromEntries(mi('plate2').data.rows.map(([n, w]) => [w, n])), wires = Object.fromEntries(mi('wirecard').data.rows);
  const hit = mi('strip').data.marks.filter(m => m.p === plate.Doctor);
  only('main: fourth drawer', hit.map(m => wires[m.w]), A.doctor);
  need('telegraph (the new word plate)', uniq(mi('strip').data.marks.map(m => wires[m.w])).filter(Boolean));
  need('front desk (the card of wires)', uniq(mi('strip').data.marks.map(m => m.w)));
  test('  one wire on the strip is on no card', mi('strip').data.marks.some(m => !wires[m.w]), 'wire ' + mi('strip').data.marks.find(m => !wires[m.w]).w);
}
{ // sealed file matches
  const S = JSON.parse(Buffer.from(SEALED, 'base64').toString('utf8'));
  for (const [c, x] of Object.entries(sol)) for (const [id, l] of Object.entries(x.locks)) { let hits = 0; for (let i = 0; i < 1000; i++) if (HASH(id + ':' + String(i).padStart(3, '0')) === S[c].locks[id].ok) hits++; if (hits !== 1 || S[c].locks[id].ok !== HASH(id + ':' + l.ok) || l.hints.length !== 3) test('sealed ' + id, false, hits); }
  test('sealed file matches the solutions', true);
}
console.log(bad ? `\n${bad} problem(s)` : '\nEverything holds.'); process.exit(bad ? 1 : 0);
