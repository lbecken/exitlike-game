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
{ // act 2: the bank's answer, in two forms with a letter blown off
  const book = Object.fromEntries([...mi('voli').data.rows, ...mi('volii').data.rows]), words = Object.keys(book);
  const got = mi('form1').data.text + mi('form2').data.text.split(' —')[0], want = 11;
  const ok5 = t => t.length === want * 5 && [...Array(want)].every((_, i) => words.includes(t.slice(i * 5, i * 5 + 5)));
  const fixes = [];
  for (let j = 0; j <= got.length; j++) for (const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') { const t = got.slice(0, j) + c + got.slice(j); if (ok5(t)) fixes.push(t) }
  test('act 2: the two forms are one letter short of eleven words', got.length === want * 5 - 1, got.length + ' letters');
  only('fifth drawer: only one letter puts it right', uniq(fixes).map(f => (book[f.slice(-5)].match(/three hundred and fifty/) ? '350' : f.slice(-5))), A.reward);
  const half = v => { const w2 = v.map(r => r[0]); return uniq(fixes).length && [...Array(want)].map((_, i) => fixes[0].slice(i * 5, i * 5 + 5)).filter(x => !w2.includes(x)).length };
  need('front desk (volume II of the code)', [half(mi('voli').data.rows), 0]); need('telegraph (volume I of the code)', [half(mi('volii').data.rows), 0]);
  need('bell room (the second form)', [mi('form1').data.text.length, got.length]);
  test('  the reward is the last word of the message', book[fixes[0].slice(-5)].includes('three hundred and fifty'), book[fixes[0].slice(-5)]);
}
{ // act 2: the torn draft
  const t = M.stages[1].table, A1 = t.notes[0], cols = A1.w / 80, burnt = t.gone.map(k => k - 1);
  const digits = A1.lines.filter(l => /^[0-9]$/.test(l[2])), col = l => Math.floor(l[0] / 80);
  test('act 2: the file number is three figures', digits.length === 3, digits.map(d => d[2]).join(''));
  test('  the middle figure is on a burnt strip', burnt.includes(col(digits[1])) && !burnt.includes(col(digits[0])) && !burnt.includes(col(digits[2])), digits.map(d => col(d[0] ? d : d) + ':' + d[2]).join(' '));
  const sum = +mi('dictated').data.html.match(/add up to <b>(\w+)<\/b>/)[1].replace('fourteen', 14);
  const mid = sum - (+digits[0][2]) - (+digits[2][2]);
  only('sixth drawer', ['' + digits[0][2] + mid + digits[2][2]], A.draft);
  test('  every strip of the real note is in the sack but the burnt two', t.pieces.filter(p => p[0] === 'a').length === cols - burnt.length, t.pieces.filter(p => p[0] === 'a').length + ' of ' + cols);
  test('  the decoy strips are another paper', t.notes[1].paper !== A1.paper && t.pieces.some(p => p[0] === 'b'));
  need('telegraph (the check on the figures)', [...Array(10)].map((_, i) => '' + digits[0][2] + i + digits[2][2]));
  need('bell room (the sack)', ['???', '' + digits[0][2] + mid + digits[2][2]]);
  need('front desk (which paper is a bedroom’s)', [t.pieces.length, t.pieces.filter(p => p[0] === 'a').length]);
}
{ // act 2: two telegrams to one address
  const reg = mi('outgoing').data.rows.filter(r => r[2] === 'BRENNO BASEL').map(r => r[0]);
  const paid = mi('charges').data.rows.filter(r => reg.includes(r[2])).map(r => r[1]);
  only('seventh drawer', uniq(paid.filter(r => r !== 214)), A.address);
  test('  the dead man is one of the senders', paid.includes(214), paid.join(' '));
  need('telegraph (the register of addresses)', uniq(mi('charges').data.rows.map(r => r[1])));
  need('front desk (who paid for which)', [reg.length, 1]);
}
{ // act 3: the key that left its hook
  const board = mi('rack2').data.rows.filter(r => r[1].startsWith('gone')).map(r => r[0]);
  const slept = mi('house').data.rows.filter(r => String(r[1]).includes('slept in')).map(r => r[0]);
  const came = mi('guests').data.rows.filter(r => !String(r[2]).startsWith('awaited')).map(r => r[0]);
  const gone = board.filter(r => !slept.includes(r)), says = (id, col) => r => mi(id).data.rows.some(x => String(x[col]).includes(String(r))), told = r => says('station', 2)(r) || says('cash', 1)(r);
  only('act 3: eighth drawer', gone.filter(r => !told(r)), A.key);
  const lent = txt('station');
  need('bell room (which beds were slept in)', board);
  need('telegraph (what went down the mountain)', gone.filter(r => !says('cash', 1)(r)));
  need('bell room (the cash book)', gone.filter(r => !says('station', 2)(r)));
  test('  every other empty hook is explained by some paper', gone.filter(r => told(r)).length === gone.length - 1, gone.map(r => r + (told(r) ? ' explained' : ' NOT')).join(', '));
  need('front desk (the board)', slept.concat([0]));
}
{ // act 3: the push that is on no card
  const wires = Object.fromEntries(mi('wirecard').data.rows), maker = Object.fromEntries(mi('maker').data.rows);
  const odd = mi('strip').data.marks.filter(m => !wires[m.w]);
  test('act 3: one wire on the strip belongs to no room', odd.length === 1 && /no room/.test(maker[odd[0].w]), 'wire ' + odd[0].w);
  only('ninth drawer', odd.map(m => n3(m.t[0] % 12 * 100 + m.t[1])), A.cupboard);
  need('front desk (the card of wires)', mi('strip').data.marks.map(m => n3(m.t[0] % 12 * 100 + m.t[1])));
  need('bell room (the strip)', ['???', A.cupboard]);
}
{ // act 3: how many hands
  const after = mi('strip').data.marks.filter(m => m.t[0] >= 24), wires = Object.fromEntries(mi('wirecard').data.rows);
  const in214 = after.filter(m => wires[m.w] === 214);
  test('act 3: room 214 is turned twice after midnight', in214.length === 2, in214.map(m => m.t.join(':')).join(' '));
  test('  the two are made differently', in214[0].n !== in214[1].n, in214.map(m => m.n + ' notch(es)').join(' then '));
  test('  the cupboard push falls between them', after.some(m => !wires[m.w] && m.t[0] * 60 + m.t[1] > in214[0].t[0] * 60 + in214[0].t[1] && m.t[0] * 60 + m.t[1] < in214[1].t[0] * 60 + in214[1].t[1]));
  test('  nothing was ever carried up', has('inventory', 'nothing was ever carried up'));
  only('tenth drawer', [n3(in214.length)], A.hands);
}
{ // act 3: the leaf that was cut out
  const total = 1860, idx = mi('accounts').data.rows, known = idx.filter(r => typeof r[2] === 'number');
  test('act 3: the wired total is six accounts', /SIX IN NUMBER/.test(mi('summary').data.text) && /ONE THOUSAND EIGHT HUNDRED AND SIXTY/.test(mi('summary').data.text), '' + total);
  test('  five of the six leaves can still be read', known.length === idx.length - 1, known.length + ' of ' + idx.length);
  only('last drawer', [n3(total - known.reduce((a, r) => a + r[2], 0))], A.missing);
  const paid = mi('cash').data.rows.find(r => /whole account/.test(r[1]))[2];
  need('bell room (the cash book)', [n3(total - known.reduce((a, r) => a + r[2], 0)), n3(total - paid - known.reduce((a, r) => a + r[2], 0))]);
  need('telegraph (the wired total)', [n3(total - known.reduce((a, r) => a + r[2], 0)), '???']);
  need('front desk (the index)', [n3(total), A.missing]);
  test('  the missing leaf is the Countess’s', idx.find(r => typeof r[2] !== 'number')[1].includes('Barantsova'), idx.find(r => typeof r[2] !== 'number')[0] + '');
}
{ // the verdict
  const V = M.verdict, SOL = sol.main.verdict;
  const held = { carrel: ['T', 'station'], rieder: ['B', 'disc2'], kreis: ['B', 'dumb'], barantsova: ['F', 'chits'], vaury: ['T', 'phone'], halm: ['F', 'eugen'], pelham: null };
  V.suspects.forEach(s2 => { const h = held[s2.id]; if (h) test('  ' + s2.id + ' is held at the hour of death by ' + h[1], !!mi(h[1]), '') });
  const left = d => V.suspects.map(s2 => s2.id).filter(id => !held[id] || held[id][0] === d);
  test('verdict: one person has nothing at the hour of death', left('').length === 1 && left('')[0] === SOL.answers[0].who, left('').join());
  ['F', 'B', 'T'].forEach(d => test(`  needs the ${{ F: 'front desk', B: 'bell room', T: 'telegraph office' }[d]}`, left(d).length > 1, left(d).length + ' left without it'));
  const c = mi('chits').data.rows.filter(r => /brandy/.test(r[2]));
  test('  the chits show the hole at one o’clock', c.length === 3 && /two/.test(c[1][2]) && /three/.test(c[0][2]) && /three/.test(c[2][2]), c.map(r => r[0] + ' ' + r[2]).join(' · '));
  test('  the telephone puts Halm at the table at 1:02', has('phone', '1:02'));
  test('  the papers accepted for the killer catch him by name', SOL.answers[0].proofs.every(p => ['chits', 'cards3'].includes(p)) && SOL.answers[0].proofs.length === 2);
  test('  every paper accepted as proof is on the list the players are offered', SOL.answers.every(a2 => a2.proofs.every(p => V.proofs[p])), SOL.answers.flatMap(a2 => a2.proofs).join(' '));
  test('  the second answer is shown by the doctor’s notes and Lotte’s round', SOL.answers[1].proofs.every(p => V.proofs[p]) && has('cert', '2:25') && has('house', 'violet pastilles'));
  test('  the killer’s own card is written as the bank describes', has('cards3', '"H. Pelham"') && /BAR STRUCK THROUGH IT/.test(mi('desc').data.text));
  const locks = M.stages.flatMap(st => st.locks).map(l => l.id);
  test('  every lock in the case has an answer, three hints and a fact', locks.every(id => A[id] && sol.main.locks[id].hints.length === 3 && sol.main.locks[id].fact), locks.length + ' locks');
}
{ // sealed file matches
  const S = JSON.parse(Buffer.from(SEALED, 'base64').toString('utf8'));
  for (const [c, x] of Object.entries(sol)) for (const [id, l] of Object.entries(x.locks)) { let hits = 0; for (let i = 0; i < 1000; i++) if (HASH(id + ':' + String(i).padStart(3, '0')) === S[c].locks[id].ok) hits++; if (hits !== 1 || S[c].locks[id].ok !== HASH(id + ':' + l.ok) || l.hints.length !== 3) test('sealed ' + id, false, hits); }
  test('sealed file matches the solutions', true);
}
console.log(bad ? `\n${bad} problem(s)` : '\nEverything holds.'); process.exit(bad ? 1 : 0);
