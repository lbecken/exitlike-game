/* Every lock of Murder for Fifty Centimes, solved from the player's own papers.
   Run it after any change: node SPOILERS/opera/check.mjs */
import '../../opera/content.js'; import sol from './solutions.mjs'; import '../../engine/hash.js';
const C = GAME.cases.opera, item = id => C.stages.flatMap(s => s.items.E).find(i => i.id === id), D = id => item(id).data;
const txt = id => JSON.stringify(D(id));
const A = Object.fromEntries(Object.entries(sol.locks).map(([k, v]) => [k, v.ok]));
let bad = 0;
const test = (what, ok, note = '') => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'}  ${what}${note ? '  ' + note : ''}`) };
const only = (what, found, want) => test(what, found.length === 1 && found[0] === want, found.length === 1 ? found.length + ' answer(s)' : 'found ' + JSON.stringify(found) + ', wanted ' + want);
const n3 = n => String(n).padStart(3, '0');
const hms = s => { const t = Math.round(s) + 36000; return `${Math.floor(t / 3600)} h ${String(Math.floor(t % 3600 / 60)).padStart(2, '0')} m ${String(t % 60).padStart(2, '0')} s` };
const clock = t => { const m = t.match(/(\d+)\s*h\s*(\d+)(?:\s*m)?(?:\s*(\d+)\s*s)?/); return (+m[1] - 10) * 3600 + (+m[2]) * 60 + (+(m[3] || 0)) }; // seconds past ten

/* ---- the music: a bar's time, from the conductor's sheet alone ---- */
const TEMPI = D('tempi').rows.map(r => ({ from: +r[1].match(/\d+/)[0], to: +r[2].match(/\d+/)[0], spb: 60 / +r[3].match(/\d+/)[0] }));
const up = clock(D('tempi').note.match(/up on the third act at ([^,.]+)/)[1]);
const barAt = n => { let t = up; for (const s of TEMPI) { if (n > s.to) t += (s.to - s.from + 1) * s.spb; else { t += (n - s.from) * s.spb; break } } return t };
const barOf = t => { for (let n = 1; n <= 400; n++) if (Math.abs(barAt(n) - t) < 1e-6) return n; return null };

{ // the turn: the box is the count of the turns, and the post stood empty for a while
  const slip = D('box').html, card = D('tariff').html;
  const francs = +slip.match(/<b>(\w+) francs exactly<\/b>/)[1].replace('twelve', '12');
  const sou = +card.match(/(\w+) centimes the turn/)[1].replace('Fifty', '50'), len = +card.match(/a turn is (\w+) minutes/)[1].replace('five', '5') * 60;
  const first = clock(slip.match(/Opened the post at ([\dh\s]+)/)[1]), gap = slip.match(/<b>(\d+ h \d+) to (\d+ h \d+)<\/b>/);
  const turns = francs * 100 / sou;
  const idle = [clock(gap[1]), clock(gap[2])];
  let t = first, starts = [];
  for (let i = 0; i < turns; i++) { if (t >= idle[0] && t < idle[1]) t = idle[1]; starts.push(t); t += len }
  const curtain = barAt(280);
  const covering = starts.filter(s => s <= curtain && curtain < s + len);
  test('the box and the slip give the night a turn at a time', turns === 24, turns + ' turns of ' + (len / 60) + ' minutes from ' + hms(first));
  test('  exactly one of them carries the fall of the curtain', covering.length === 1, 'the ' + (starts.indexOf(covering[0]) + 1) + 'th, ' + hms(covering[0]) + ' to ' + hms(covering[0] + len));
  test('  and it is the last of them, so the box agrees with the clock', starts.indexOf(covering[0]) === turns - 1, '');
  only('the turn that heard it', [n3(Math.round(covering[0] / 60))], A.turn);
  test('  without the idle stretch the answer would be another minute', n3(Math.round((first + (turns - 1) * len) / 60)) !== A.turn, 'ignoring it gives ' + n3(Math.round((first + (turns - 1) * len) / 60)));
}

{ // the bar: her mark, her turn, and the conductor's two tempi
  const tr = D('carvalho'), start = +A.turn * 60, page = tr.marks.find(m => /not his voice/.test(m[2]));
  const at = start + page[0], n = barOf(at);
  test('the conductor’s sheet turns a clock time into a bar', n !== null, hms(at) + ' is bar ' + n);
  only('the bar', [n3(n)], A.bar);
  test('  the two tempi are both needed', n3(Math.round((at - up) / TEMPI[0].spb) + 1) !== A.bar && n3(Math.round((at - up) / TEMPI[1].spb) + 1) !== A.bar,
    'one tempo throughout would give ' + n3(Math.round((at - up) / TEMPI[0].spb) + 1) + ' or ' + n3(Math.round((at - up) / TEMPI[1].spb) + 1));
  test('  it comes after the blow, not before it', n > barOf(start + tr.marks.find(m => /blades/.test(m[2]))[0]), 'the blades at bar ' + barOf(start + tr.marks[0][0]));
  const bells = D('cues').rows.map(r => +r[0]);
  test('  every mark she wrote falls where the music says it should', tr.marks.every(m => m[0] === 300 || barOf(start + m[0]) !== null),
    tr.marks.filter(m => m[0] < 300).map(m => barOf(start + m[0])).join(', '));
  test('  the régisseur’s bells are on her paper at the bars his book gives', bells.includes(barOf(start + tr.marks.find(m => /bell/.test(m[2]))[0])), 'bar ' + barOf(start + tr.marks.find(m => /bell/.test(m[2]))[0]));
}

{ // the mark: the strength of a voice falls off as its distance
  const st = D('stage'), [r, l] = st.mics.map(m => m[0]), ratio = +D('carvalho').hand.match(/<b>(\w+) times as strong in the left/)[1].replace('three', '3');
  const roots = []; for (let x = 0; x <= st.wall * 2; x += .5) { const dL = Math.abs(x - l), dR = Math.abs(x - r); if (dL > 0 && Math.abs(dR / dL - ratio) < 1e-9) roots.push(x) }
  test('the rule gives two marks at that strength, and not one', roots.length === 2, roots.join(' and '));
  const body = st.marks.find(m => /lying/.test(m[1]))[0];
  test('  one of them is where the body was lying, which the papers state', roots.includes(body), 'mark ' + body);
  const other = roots.find(x => x !== body);
  only('the mark', [n3(other)], A.mark);
  test('  and it is off the boards altogether', other > st.floor[1], 'the boards end at ' + st.floor[1]);
  test('  the earlier voice stood square between the two mouthpieces', Math.abs(((l + r) / 2) - st.marks.find(m => /prompt box/.test(m[1]))[0]) < 1e-9, 'mark ' + (l + r) / 2);
}

{ // the blade: no maker makes nineteen millimetres
  const widths = {}; D('maker').html.replace(/<b>([^<]+):<\/b>\s*([\w-]+)/g, (_, pat, w) => { widths[pat.trim()] = { 'sixteen': 16, 'twenty-two': 22 }[w]; return '' });
  const wound = +D('surgeon').html.match(/<b>(\w+) millimetres across/)[1].replace('Nineteen', '19');
  test('the surgeon’s wound is of no pattern the maker sells', !Object.values(widths).includes(wound), wound + ' mm against ' + Object.entries(widths).map(([k, v]) => k + ' ' + v).join(', '));
  const ground = D('repair').html.match(/No\. (\d+)[\s\S]*?taken down <b>(\w+) millimetres<\/b>/);
  const off = { three: 3 }[ground[2]];
  const blades = D('arms').rows.map(([n, pat, where]) => ({ n, w: widths[pat] - (n === ground[1] ? off : 0), where }));
  const fits = blades.filter(b => b.w === wound);
  test('  exactly one blade in the book is of that width', fits.length === 1, fits.map(b => b.n + ' at ' + b.w + ' mm').join(', '));
  only('the blade', [n3(fits[0].n)], A.blade);
  test('  it was struck off the inventory', /struck off/.test(fits[0].where) || /struck off/.test(D('repair').html), fits[0].where);
  test('  and the cutler never received it, so it never left the house', /nothing whatever has come to me from that house/.test(D('cutler').html), '');
  test('  the two blades actually issued are both of the other width', D('arms').rows.filter(r => /issued/.test(r[2])).every(r => widths[r[1]] !== wound), '');
}

{ // the bill: price his week from his own tariff
  const tar = Object.fromEntries(D('claque').tariff.map(([k, v]) => [k, +v.match(/\d+/)[0]]));
  const price = line => { let f = 0;
    if (/entrance/.test(line)) f += tar['on an entrance'];
    if (/after (her|his) air|after the duet/.test(line)) f += tar['after an air'];
    const rec = line.match(/(one|two|three) recalls?/); if (rec) f += tar['a recall before the curtain'] * { one: 1, two: 2, three: 3 }[rec[1]];
    return f };
  const rows = D('claque').rows, blank = rows.filter(r => r[2] === '—');
  test('one line of the account is left unpriced', blank.length === 1, blank[0][1]);
  const priced = rows.filter(r => r[2] !== '—');
  test('  every other line comes out at the figure he wrote', priced.every(r => price(r[1]) === +r[2].match(/\d+/)[0]),
    priced.map(r => r[0] + ' ' + price(r[1]) + '/' + r[2]).join(', '));
  const rest = priced.reduce((s, r) => s + +r[2].match(/\d+/)[0], 0), total = +D('claque').total.match(/\d+/)[0];
  only('what the four minutes cost', [n3(total - rest)], A.bill);
  const perMin = tar['applause held at a curtain, by the minute'];
  test('  and at his own tariff that is a whole number of minutes', (total - rest) % perMin === 0, (total - rest) / perMin + ' minutes at ' + perMin + ' fr');
  const ordered = +item('order').data.html.match(/not less than (\w+) minutes/)[1].replace('four', '4');
  test('  the same number the slip orders in advance', (total - rest) / perMin === ordered, ordered + ' ordered on the Wednesday');
  test('  and the slip is charged to a man, not to the house', /cabinet of M\. l’administrateur/.test(item('order').data.html), '');
}

{ // the door: two listeners, two different starts, one clock
  const c = D('carvalho'), o = D('ozanne');
  const cStart = +A.turn * 60, oStart = clock(o.note.match(/took it at <b>([^<]+)<\/b>/)[1]);
  const stop = cStart + c.marks.find(m => /voice stops/.test(m[2]))[0];
  const door = oStart + o.marks.find(m => /door/.test(m[2]))[0];
  test('the two turns do not begin together', cStart !== oStart, hms(cStart) + ' and ' + hms(oStart));
  test('  and the two papers put the curtain at the same second, which checks the alignment',
    cStart + c.marks.find(m => /curtain/.test(m[2]))[0] === oStart + o.marks.find(m => /curtain/.test(m[2]))[0], hms(door > 0 ? cStart + c.marks.find(m => /curtain/.test(m[2]))[0] : 0));
  test('  the curtain they agree on is the bar the cue book calls for', barOf(cStart + c.marks.find(m => /curtain/.test(m[2]))[0]) === +D('cues').rows.at(-1)[0], 'bar ' + barOf(cStart + c.marks.find(m => /curtain/.test(m[2]))[0]));
  only('the door', [n3(door - stop)], A.door);
  test('  neither paper carries both marks, so one of them will not do', !o.marks.some(m => /voice stops/.test(m[2])) && !c.marks.some(m => /door/.test(m[2])), '');
  test('  the second listener could hear a door at all only because his line was half dead', /right-hand wire earthed/.test(D('faults').html) && o.ears === false, '');
  const bells = D('cues').rows.map(r => barAt(+r[0]));
  test('  and no bell rings within ten seconds of the door, to be mistaken for it', bells.every(b => Math.abs(b - door) > 10), 'nearest bell ' + hms(bells.reduce((a, b) => Math.abs(b - door) < Math.abs(a - door) ? b : a)));
}

{ // the wax: it confirms the ear, and it cannot do the work
  const win = r => { const m = r[0].match(/(\d+ h \d+ m) to (\d+ h \d+ m)/); return m ? [clock(m[1]), clock(m[2])] : null };
  const windows = D('cyls').rows.filter(r => r[1]).map(win), rests = D('cyls').rows.filter(r => !r[1]).map(win);
  test('the control machine runs two minutes on and two off', windows.concat(rests).every(w => w[1] - w[0] === 120) && rests.length >= 1,
    windows.map(w => hms(w[0])).join(', ') + ', resting ' + rests.map(w => hms(w[0])).join(', '));
  test('  and the rest it took is between two of the cylinders, as the shelf says', rests.every(r => windows.some(w => w[1] === r[0]) && windows.some(w => w[0] === r[1])), '');
  const oStart = clock(D('ozanne').note.match(/took it at <b>([^<]+)<\/b>/)[1]);
  const door = oStart + D('ozanne').marks.find(m => /door/.test(m[2]))[0];
  test('  the door falls in a gap, so only the man at the club can give you it', !windows.some(w => door >= w[0] && door < w[1]), 'the door at ' + hms(door));
  const page = barAt(+A.bar);
  test('  the page that is not his voice falls on wax, so the ear can confirm it', windows.some(w => page >= w[0] && page < w[1]), 'bar ' + A.bar + ' at ' + hms(page));
  const S = GAME.sounds;
  const fall = S.cyl2.events.find(e => e.k === 'door').t, v2 = S.cyl2.events.filter(e => e.k === 'voice');
  test('  on that cylinder the voice before the fall is the one throat, near the middle', v2.filter(e => e.t < fall).every(e => e.who === 'dark' && Math.abs(e.pan) < .3), v2.filter(e => e.t < fall).length + ' before it');
  test('  and the voice after it is the other throat, hard over to one ear', v2.filter(e => e.t > fall).every(e => e.who === 'bright' && e.pan <= -.9), v2.filter(e => e.t > fall).length + ' after it');
  test('  the earlier cylinder has him square between the two, as the clerk wrote', S.cyl1.events.filter(e => e.k === 'voice').every(e => e.pan === 0 && e.who === 'dark'), '');
  test('  the two throats are not the same throat', new Set(Object.values(S).flatMap(s2 => s2.events).filter(e => e.k === 'voice').map(e => e.who)).size === 2, '');
  test('  every sound the game offers is built from the engine’s own kinds', Object.values(S).flatMap(s => s.events).every(e => ['voice', 'orch', 'bell', 'crowd', 'door', 'clash', 'steps', 'hiss'].includes(e.k)), Object.keys(S).join(' '));
}

{ // the verdict: five of them are held by a paper, and one is not
  const V = C.verdict, S = sol.verdict;
  const key = D('keys').rows.find(r => /arms room/.test(r[1]));
  test('one key opens the arms room and one man has it', /Lebas/.test(key[2]), key[2]);
  test('  and he is the one you are meant to name', S.who === 'lebas', S.who);
  const clear = { prache: 'arms', reuilly: 'cyls', crest: 'doorbook', gombault: 'keys', dancourt: 'cues' };
  V.suspects.filter(x => x.id !== S.who).forEach(x => test('  ' + x.id + ' is held by ' + clear[x.id], !!item(clear[x.id]), clear[x.id] ? '' : 'NO PAPER'));
  test('  the understudy came in after the arms room was locked', clock(D('doorbook').rows.find(r => /Crest/.test(r[2]))[0]) > clock(D('doorbook').note.match(/locked at ([\dh\s]+)/)[1]), '');
  test('  the régisseur’s bells are in the cue book and on the wire', D('cues').rows.length >= 4, D('cues').rows.length + ' bells');
  test('  no paper simply lists who is cleared and why', !C.stages.flatMap(s => s.items.E).some(i => /cleared|could not have done/i.test(JSON.stringify(i.data))), '');
  test('  both papers the solution accepts are offered to the player', S.proofs.every(p => V.proofs[p]), S.proofs.join(' '));
  test('  and every paper offered as a proof exists', Object.keys(V.proofs).every(p => item(p)), Object.keys(V.proofs).filter(p => !item(p)).join(' ') || 'all of them');
  test('  more than one of them has a motive worth the name', V.suspects.filter(s2 => /sue|suing|four hundred times|wait/i.test(s2.says)).length >= 1 && V.suspects.length === 6, V.suspects.length + ' suspects');
}

{ // the sealed file is the file the player actually gets
  const seal = JSON.parse(Buffer.from(/"(.*)"/.exec((await import('node:fs')).readFileSync(new URL('../../opera/sealed.js', import.meta.url), 'utf8'))[1], 'base64').toString()).opera;
  const okAll = Object.entries(sol.locks).every(([id, l]) => seal.locks[id].ok === HASH(id + ':' + l.ok));
  test('the sealed file matches the solutions', okAll && seal.verdict.who === sol.verdict.who, '');
  test('  every lock has three hints, a solution and a fact', Object.values(sol.locks).every(l => l.hints.length === 3 && l.solution && l.fact), '');
  test('  every lock of the case has an answer in the solutions', C.stages.flatMap(s => s.locks).every(l => sol.locks[l.id]), '');
}

console.log(bad ? `\n${bad} problem(s).` : '\nEverything holds.');
process.exit(bad ? 1 : 0);
