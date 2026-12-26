/* Draws every paper and object on the desks. Each function returns HTML or SVG text. */
{
const pt = (r, deg, c = 250) => [c + r * Math.sin(deg * Math.PI / 180), c - r * Math.cos(deg * Math.PI / 180)].map(n => +n.toFixed(1));
const SIGN = {
  anchor: '<circle cx="12" cy="4" r="2.2"/><path d="M12 6V21M7 9.500H17M4 14Q5 21 12 21T20 14"/>',
  key: '<circle cx="7" cy="7" r="4.2"/><path d="M10 10L20 20M16.5 16.500L19.5 13.500M13.8 13.800L16.3 11.3"/>',
  moon: '<path d="M16 3A9.5 9.5 0 1 0 16 21A7.5 9.5 0 0 1 16 3Z" fill="currentColor"/>',
  fish: '<path d="M2 12Q9 4 16 12Q9 20 2 12ZM16 12L22 7V17Z" fill="currentColor"/>',
  crown: '<path d="M3 19V7L8 12L12 4L16 12L21 7V19Z" fill="currentColor"/>',
  cup: '<path d="M4 6H16V13Q16 18 10 18T4 13ZM16 8Q21 8 20 11.500T16 14M3 21H17"/>',
  arrow: '<path d="M12 22V3M5 10L12 3L19 10"/>',
  leaf: '<path d="M5 20Q3 6 20 4Q20 20 7 18M4 21L14 10"/>'
};
const sign = (n, x, y, s) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${SIGN[n]}</svg>`;
const NAME = { moon: 'crescent moon' };
const table = (head, rows, cls = '') => `<table class="${cls}">${head ? `<thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const note = d => d?.note ? `<p>${d.note}</p>` : '';
const T = (x, y, s, a = 'middle', z = 15, w = 500) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="${w}">${s}</text>`;
const st = (x, y, n) => `<circle cx="${x}" cy="${y}" r="15" class="st"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="700" class="stn">${n}</text>`;

const DRAW = {
  paper: d => d.html,
  table: d => note(d) + table(d.head || null, d.rows, d.cls || (d.head ? '' : 'num')),
  rooms: d => note(d) + table(['Room', 'Beds', 'Bath', 'Key'], d.rows),
  wire: d => `<div class="wire"><small>${d.head}</small>${d.text}</div>`,
  code: () => `<p>The words are chosen so that one wrong letter can be noticed and put right.</p>` + table(null, GAME.code.map(c => [`<b>${c[0]}</b>`, c[1]]), 'tight'),
  morse: () => table(null, GAME.morse.map((m, i) => [`<b>${i}</b>`, `<span class="morse" aria-label="${m.replace(/\./g, 'dot ').replace(/-/g, 'dash ')}">${[...m].map(c => `<i class="${c === '.' ? 'dot' : 'dash'}"></i>`).join('')}</span>`]), 'tight'),
  board: d => note(d) + `<div class="board">${d.rooms.map(([r, on]) => `<div><svg viewBox="0 0 60 44" aria-hidden="true"><path d="M6 40A24 24 0 0 1 54 40Z" fill="#fff" stroke="#2a1a10" stroke-width="2"/><path d="M30 40V20" stroke="#c0281a" stroke-width="4" stroke-linecap="round" transform="rotate(${on ? 55 : -55} 30 40)"/></svg><b>${r}</b><small>${on ? 'rang' : 'quiet'}</small></div>`).join('')}</div>`,
  signs: d => `<p>${d.note || 'From the maker of the watchman’s clock. Every station key stamps its own sign.'}</p><div class="signs">${d.rows.map(([n, s]) => `<div><b>Station ${n}</b><svg viewBox="0 0 24 24" role="img" aria-label="${NAME[s] || s}">${sign(s, 0, 0, 24)}</svg><small>${NAME[s] || s}</small></div>`).join('')}</div>`,
  disc12: d => {
    const hm = (h, m) => (((h * 60 + m) % 720) / 720) * 360;
    let s = '';
    for (let q = 0; q < 144; q++) { const a = q * 2.5, [x, y] = pt(q % 12 ? 232 : 222, a), [u, v] = pt(242, a); s += `<path d="M${x} ${y}L${u} ${v}" stroke="currentColor" stroke-width="${q % 12 ? 1 : 2.4}"/>` }
    for (let n = 1; n <= 12; n++) { const [x, y] = pt(203, n * 30); s += T(x, y + 7, n, 'middle', 20, 700) }
    const sorted = d.stamps.map(([h, m, k]) => ({ a: hm(h, m), h, m, k })).sort((x, y) => x.a - y.a);
    let last = -99, step = 0;
    sorted.forEach(st => { step = st.a - last < 9 ? (step + 1) % 4 : 0; last = st.a;
      const r0 = 186 - step * 38, [x, y] = pt(r0, st.a), [u, v] = pt(238, st.a), [p2, q2] = pt(r0 + 18, st.a);
      s += `<path d="M${p2} ${q2}L${u} ${v}" class="red"/><g color="#a3200f">${sign(st.k, x - 14, y - 14, 28)}</g>`; });
    const lab = sorted.map(st => `${NAME[st.k] || st.k} at ${st.h % 12 || 12}:${String(st.m).padStart(2, '0')}`).join(', ');
    return `<p>${d.note || ''} It turns once in twelve hours, so the minutes can only be read roughly. Where stamps fall close together they are set further in, so that none is hidden.</p><svg class="disc" viewBox="0 0 500 500" role="img" aria-label="Paper disc, twelve hours round, with ${sorted.length} stamps: ${lab}."><circle cx="250" cy="250" r="246" fill="#fbfaf3" stroke="currentColor" stroke-width="2"/>${s}<circle cx="250" cy="250" r="34" fill="#fbfaf3" stroke="currentColor"/>${T(250, 246, '14 Jan', 'middle', 13)}${T(250, 261, 'Rieder', 'middle', 13)}</svg>`;
  },
  strip: d => {
    const per = d.perRow || 2.5, rows = Math.ceil((d.to - d.from) / per), W = 520, L = 40, H = 186, y0 = r => r * H;
    const x = (h, m, r) => L + ((h * 60 + m) - (d.from + r * per) * 60) / (per * 60) * (W - L - 12), y = (p, r) => y0(r) + 40 + (p - 1) * 14;
    let s = '';
    for (let r = 0; r < rows; r++) {
      const a = (d.from + r * per) * 60, b = Math.min(d.to * 60, a + per * 60);
      s += `<rect x="0" y="${y0(r) + 6}" width="${W}" height="${H - 18}" fill="#fbfaf3" stroke="#c9c2a8"/>`;
      for (let t = Math.ceil(a / 5) * 5; t <= b; t += 5) { const h = Math.floor(t / 60), m = t % 60, X = x(h, m, r), q = m % 15 === 0;
        s += `<path d="M${X.toFixed(1)} ${y0(r) + (q ? 28 : 34)}V${y0(r) + 168}" stroke="#ded7bd" stroke-width="${m ? .8 : 1.6}"/>`;
        if (q) s += T(X, y0(r) + 22, m ? ':' + m : (h % 12 || 12) + (h < 24 ? 'pm' : 'am'), 'middle', m ? 12 : 14, 700) }
      for (let p = 1; p <= 8; p++) s += `<path d="M${L} ${y(p, r)}H${W - 12}" stroke="#e7e1ca"/>` + T(L - 6, y(p, r) + 5, p, 'end', 13, 700);
      s += `<path d="M${L} ${y0(r) + 164}H${W - 12}" stroke="#b9b199" stroke-width="1.4"/>` + T(L - 6, y0(r) + 169, '!', 'end', 13, 700);
      d.marks.forEach(k => { const t = k.t[0] * 60 + k.t[1]; if (t < a || t > b) return; const X = x(k.t[0], k.t[1], r);
        if (k.p) s += `<path d="M${(X - 10).toFixed(1)} ${y(k.p, r)}h20" stroke="#1d3b47" stroke-width="6" stroke-linecap="round"/>` + T(X, y(k.p, r) - 7, k.w, 'middle', 14, 700).replace('<text', '<text fill="#a3200f"');
        else s += `<circle cx="${X.toFixed(1)}" cy="${y0(r) + 164}" r="4" fill="none" stroke="#1d3b47" stroke-width="2"/>` + T(X, y0(r) + 152, k.w, 'middle', 14, 700).replace('<text', '<text fill="#a3200f"');
        for (let i = 0; i < (k.n || 0); i++) { const u = X - (k.n - 1) * 4.5 + i * 9; s += `<path d="M${u.toFixed(1)} ${y0(r) + 156}l4.5 13h-9Z" fill="#1d3b47"/>` } });
    }
    const lab = d.marks.map(k => `wire ${k.w} ${k.p ? 'drawn across number ' + k.p : 'with no number'} at ${k.t[0] % 12 || 12}:${String(k.t[1]).padStart(2, '0')}, ${k.n} notch${k.n > 1 ? 'es' : ''}`).join('; ');
    return `<p>${d.note || ''} The red figure above each mark is the number of the wire.</p><svg class="strip" viewBox="0 0 ${W} ${rows * H}" role="img" aria-label="A paper strip in ${rows} bands, one under the other. Down the left, the numbers 1 to 8, and at the foot a lane of notches marked with an exclamation mark. On it: ${lab}."><rect width="${W}" height="${rows * H}" fill="#f3eddb"/>${s}</svg>`;
  },
  disc: d => {
    let s = '';
    for (let m = 0; m < 60; m++) { const [a, b] = pt(m % 5 ? 226 : 216, m * 6), [x, y] = pt(238, m * 6); s += `<path d="M${a} ${b}L${x} ${y}" stroke="currentColor" stroke-width="${m % 5 ? 1.2 : 2.6}"/>`; if (m % 5 === 0) { const [p, q] = pt(196, m * 6); s += T(p, q + 6, '9:' + String(m).padStart(2, '0'), 'middle', 17, 700) } }
    d.stamps.forEach(([m, k]) => { const [x, y] = pt(132, m * 6), [a, b] = pt(152, m * 6), [p, q] = pt(174, m * 6), [u, v] = pt(228, m * 6); s += `<path d="M${a} ${b}L${p} ${q}" class="red"/><circle cx="${u}" cy="${v}" r="5" class="redf"/><g color="#a3200f">${sign(k, x - 16, y - 16, 32)}</g>` });
    return `<p>From Rieder’s clock, nine to ten in the evening. A red dot marks the minute of each stamp. The first two stamps are still from his first round.</p><svg class="disc" viewBox="0 0 500 500" role="img" aria-label="Paper disc with stamps: ${d.stamps.map(([m, k]) => `${NAME[k] || k} at 9:${String(m).padStart(2, '0')}`).join(', ')}"><circle cx="250" cy="250" r="244" fill="#fbfaf3" stroke="currentColor" stroke-width="2"/>${s}<circle cx="250" cy="250" r="40" fill="none" stroke="currentColor"/>${T(250, 246, 'Clock', 'middle', 14)}${T(250, 264, 'Rieder', 'middle', 14)}</svg>`;
  },
  plan: () => `<p>The numbers are the watchman’s stations. He does not visit 7 and 8 on Christmas Eve.</p><svg class="plan" viewBox="0 0 640 470" role="img" aria-label="Plan. Ground floor: library, station 1; winter garden, 2; great hall with the tree, 3; terrace door, 6; telephone cabin beside the library; front desk; chapel, 7. Cellar: boiler room, 4; kitchen, 5; ski room, 8; bell room.">
    ${T(20, 26, 'Ground floor', 'start', 24, 700)}<g class="room"><path d="M20 40H190V190H20ZM20 190H190V240H20ZM190 40H430V240H190ZM430 40H620V170H430ZM430 170H620V240H430Z"/></g>
    ${T(105, 108, 'Library', 'middle', 22)}${st(105, 142, 1)}${T(105, 221, 'Telephone cabin', 'middle', 22)}${T(310, 222, 'Great hall', 'middle', 22)}${st(384, 142, 3)}<path d="M310 74L338 128H324L346 170H274L296 128H282Z" class="tree"/><path d="M304 170H316V182H304Z" class="trunk"/>${T(246, 70, 'Front desk', 'middle', 20)}<path d="M200 80H292V92H200Z" class="desk"/>
    ${T(525, 82, 'Winter garden', 'middle', 22)}${st(525, 122, 2)}${T(500, 213, 'Chapel', 'middle', 22)}${st(575, 206, 7)}<path d="M430 60V100" class="door"/><path d="M340 40H400" class="door"/>${T(370, 24, 'Terrace door', 'middle', 20)}${st(440, 20, 6)}
    ${T(20, 290, 'Cellar', 'start', 24, 700)}<g class="room"><path d="M20 304H200V440H20ZM200 304H370V440H200ZM370 304H500V440H370ZM500 304H620V440H500Z"/></g>
    ${T(110, 352, 'Boiler room and', 'middle', 22)}${T(110, 376, 'dynamo', 'middle', 22)}${st(110, 406, 4)}${T(285, 362, 'Kitchen', 'middle', 22)}${st(285, 400, 5)}${T(435, 362, 'Ski room', 'middle', 22)}${st(435, 400, 8)}${T(560, 372, 'Bell room', 'middle', 22)}</svg>`,
  landing: () => `<p>Drawn from above, by the architect.</p><svg class="plan" viewBox="0 0 640 400" role="img" aria-label="Second-floor landing from above. Lift in the middle of the south wall, with the landing clock on the wall above the lift door. Opposite, along the whole north wall, a looking glass. Main stairs to the west. Linen cupboard and service stairs to the east.">
    <g class="room"><path d="M90 70H550V310H90Z"/></g><path d="M130 70H510" class="glass"/>${T(320, 48, 'Looking glass, floor to ceiling', 'middle', 21)}
    <path d="M260 310H380V384H260Z" class="lift"/><path d="M276 310H364" class="door"/>${T(320, 358, 'Lift', 'middle', 21)}
    <circle cx="410" cy="310" r="0"/><path d="M302 296H338" class="clock"/>${T(320, 280, 'Landing clock, on the wall above the lift door', 'middle', 21)}
    <path d="M90 130H50M90 150H50M90 170H50M90 190H50M90 210H50M50 120V220" class="thin"/>${T(100, 176, 'Main stairs', 'start', 21)}
    <path d="M550 90H610V160H550Z" class="lift"/>${T(540, 114, 'Linen cupboard', 'end', 21)}${T(540, 138, '(long ladder)', 'end', 19)}
    <path d="M550 210H596M550 226H596M550 242H596M550 258H596M596 200V268" class="thin"/>${T(540, 226, 'Service stairs', 'end', 21)}</svg>`,
  sketch: d => {
    const hand = (deg, r, w) => { const [x, y] = pt(r, deg), [a, b] = pt(-26, deg); return `<path d="M${a} ${b}L${x} ${y}" stroke-width="${w}"/>` }, say = deg => `${Math.floor(((deg + 360) % 360) / 30) || 12}`;
    return d.html + `<div class="sketchbox"><svg id="sketch" viewBox="0 0 500 500" role="img" aria-label="Toni’s drawing: twelve equal dots in a ring and two hands. On an ordinary dial the small hand would be between ${say(d.small)} and ${say(d.small + 30)}, and the long hand exactly at ${say(d.long)}."><rect x="4" y="4" width="492" height="492" fill="#fffdf2" stroke="#b9b39a" stroke-width="2"/><g fill="none" stroke="#33404a" stroke-linecap="round"><path d="M250 44Q398 40 452 180T384 408Q250 500 112 404T62 150Q120 42 262 46" stroke-width="4"/>${hand(d.small, 88, 15)}${hand(d.long, 156, 7)}</g><circle cx="250" cy="250" r="11" fill="#33404a"/>${Array.from({ length: 12 }, (_, i) => { const [x, y] = pt(176, i * 30); return `<circle cx="${x}" cy="${y}" r="10" fill="#c08a14"/>` }).join('')}<text x="20" y="42" font-size="34" fill="#33404a">Toni</text></svg></div><button class="btn" data-a="quarter">Turn the drawing</button>`;
  },
  plan2: () => `<p>The architect’s plan of the second floor, north side. Drawn to his own scale.</p><svg class="plan" viewBox="0 0 640 360" role="img" aria-label="Second floor north. A corridor runs across. Above it: 203, 207, 210. Below it: 214, then a small space with no number between 214 and 216, then 216, then 218 and 220. The small space has a door into 214 and a door into 216 and none into the corridor. The lift and the main stairs at the left, the service stairs at the right.">
    <g class="room"><path d="M40 40H170V140H40ZM170 40H300V140H170ZM300 40H430V140H300ZM430 40H600V140H430Z"/></g>
    <path d="M40 140H600V210H40Z" fill="#e7f0ee" stroke="currentColor" stroke-width="3"/>
    <g class="room"><path d="M40 210H190V320H40ZM190 210H250V320H190ZM250 210H380V320H250ZM380 210H500V320H380ZM500 210H600V320H500Z"/></g>
    ${T(320, 182, 'corridor', 'middle', 20)}
    ${T(105, 72, '203', 'middle', 24, 700)}${T(235, 72, '207', 'middle', 24, 700)}${T(365, 72, '210', 'middle', 24, 700)}${T(515, 96, 'bath and linen chute', 'middle', 18)}
    ${T(115, 308, '214', 'middle', 24, 700)}${T(315, 308, '216', 'middle', 24, 700)}${T(440, 308, '218', 'middle', 24, 700)}${T(550, 308, '220', 'middle', 24, 700)}
    ${T(220, 278, 'linen', 'middle', 13)}${T(220, 294, 'cupboard', 'middle', 13)}${T(220, 312, 'no number', 'middle', 11)}
    <path d="M190 236v34M250 236v34" class="door"/><path d="M60 140v70M560 140v70" class="door"/>
    ${T(100, 30, 'lift and main stairs ↑', 'start', 16)}${T(600, 30, 'service stairs ↑', 'end', 16)}</svg>`,
  wires2: () => `<p>From the electrician’s book: where the bell wires run on this floor. Drawn to the electrician’s scale, which is not the architect’s.</p><svg class="plan wires" viewBox="0 0 640 360" role="img" aria-label="A wiring diagram: one trunk line with spurs. The spurs end in rings numbered 1, 3, 5 above the trunk and 9, 11, 6, 7 below it. The ring numbered 11 is on a very short spur between the rings 9 and 10.">
    <path d="M16 192H636" stroke="#a3200f" stroke-width="4"/>
    ${[[99, 1, 93], [250, 3, 93], [401, 5, 93], [110, 9, 296], [233, 11, 267], [343, 10, 296], [488, 6, 296], [616, 7, 296]].map(([x, n, y]) => `<path d="M${x} 192V${y}" stroke="#a3200f" stroke-width="3"/><circle cx="${x}" cy="${y}" r="16" fill="#fff" stroke="#a3200f" stroke-width="3"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-size="19" font-weight="700" fill="#a3200f">${n}</text>`).join('')}
    <text x="16" y="182" font-size="15" fill="#a3200f">trunk from the bell room</text></svg>`,
  hands: d => { const dig = (n, x, y, cross) => n === 7
    ? `<path d="M${x - 4} ${y - 28}h22l-13 28" fill="none" stroke="#243" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${cross ? `<path d="M${x - 6} ${y - 13}h24" stroke="#243" stroke-width="3" stroke-linecap="round"/>` : ''}`
    : `<path d="M${x + 11} ${y - 28}L${x - 6} ${y - 8}h22M${x + 11} ${y - 28}V${y}" fill="none" stroke="#243" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    return `<p>${d.note}</p><div class="cards">${d.rows.map(([room, name, nights, trunks, crossed]) => `<div class="card2"><svg viewBox="0 0 240 150" role="img" aria-label="Registration card for room ${room}, signed ${name}, ${nights} nights, ${trunks} pieces of luggage${crossed ? '. The seven is written with a bar struck through it' : ''}"><rect width="240" height="150" fill="#fbf6e6" stroke="#cdbf9c"/><text x="14" y="34" font-size="15" fill="#6b6150">Room ${room} · nights · luggage</text><text x="14" y="76" font-size="26" class="hand">${name}</text>${dig(nights, 18, 124, crossed)}<text x="120" y="124" font-size="30" class="hand">${trunks}</text></svg></div>`).join('')}</div>` },
  code5: d => note(d) + table(null, d.rows.map(r => [`<b>${r[0]}</b>`, r[1]]), 'tight'),
  rack: d => `<p>Seen from the front. Each pigeonhole has its number painted inside.</p><div class="rackrow"><span class="side">Window</span><div class="rack">${d.grid.map(r => [...r].map(c => `<b>${c}</b>`).join('')).join('')}</div><span class="side">Stairs</span></div>`,
  plate: d => `<p>A square brass plate with three holes and a word engraved along one edge. It fits over something with five rows of five.</p><div class="platebox"><div class="plate" id="plate"><em>STAIRS</em>${Array.from({ length: 25 }, (_, i) => `<i class="${d.holes.some(([r, c]) => r * 5 + c === i) ? 'hole' : ''}"></i>`).join('')}</div></div><button class="btn" data-a="turn">Turn the plate</button>`,
  bells: () => `<p>Every evening they strike a number for the valley: three groups of five strokes.</p><div class="bells" id="bells">${['small', 'great'].map((n, i) => `<div><svg viewBox="0 0 100 100" id="bell${i}" aria-hidden="true"><path d="M50 ${i ? 10 : 30}V${i ? 18 : 36}" stroke="#2a1a10" stroke-width="5"/><path d="${i ? 'M22 78Q30 66 30 44Q32 18 50 18T70 44Q70 66 78 78Z' : 'M34 78Q38 70 38 56Q40 36 50 36T62 56Q62 70 66 78Z'}" fill="#d9a63a" stroke="#2a1a10" stroke-width="2.5"/><circle cx="50" cy="${i ? 85 : 83}" r="${i ? 7 : 5}" fill="#2a1a10"/></svg><small>${n} bell</small></div>`).join('')}</div><p id="group" class="group" aria-live="polite">&nbsp;</p><button class="btn" data-a="ring" data-v="1">Listen</button> <button class="btn" data-a="ring" data-v="1.9">Listen, slowly</button>`,
  log: d => `<p class="hand">${d.note}</p>` + table(['Time', 'Room', 'Hand at', 'Remarks'], d.rows, 'log') + `<p>${d.foot}</p>`
};
globalThis.ART = { draw: it => DRAW[it.kind](it.data), table,
  board: () => { const dial = (x, y, n, on) => `<g transform="translate(${x},${y})"><circle r="40" fill="${on ? '#fffaf0' : '#f7efdc'}" stroke="#2a1a10" stroke-width="4"/><path d="M0 16V-21" stroke="${on ? '#c0281a' : '#39505a'}" stroke-width="${on ? 7 : 5}" stroke-linecap="round" transform="rotate(${on ? 54 : -52})"/><circle r="6" fill="#2a1a10"/><text y="66" text-anchor="middle" font-size="23" font-weight="700" fill="${on ? '#ffd9a0' : '#f3e3cf'}">${n}</text></g>`;
    return `<svg class="hall" viewBox="0 0 960 520" preserveAspectRatio="xMaxYMax meet" role="img" aria-label="A hotel bell board at night: rows of little dials with room numbers, and one needle swung over at room 214"><rect x="-2000" y="-2000" width="5000" height="4520" fill="#09262f"/>
    <rect x="420" y="40" width="520" height="440" rx="8" fill="#5a2f1c"/><rect x="442" y="62" width="476" height="396" rx="4" fill="#6b3a22"/>
    ${[[540, 150, 203], [660, 150, 207], [780, 150, 210], [900, 150, 212]].map(([x, y, n]) => dial(x, y, n, 0)).join('')}
    ${[[540, 320, 214, 1], [660, 320, 216], [780, 320, 218], [900, 320, 220]].map(([x, y, n, on]) => dial(x, y, n, on)).join('')}
    <text x="680" y="440" text-anchor="middle" font-size="25" fill="#e9c88a" letter-spacing="3">SECOND FLOOR</text></svg>` },
  piece: (t, i) => { const [n, col] = t.pieces[i], d = t.notes[n === 'a' ? 0 : 1], x = col * 80;
    return `<svg viewBox="${x} 0 80 ${d.h}" class="pc" role="img" aria-label="A torn strip of ${n === 'a' ? 'cream paper with a watermark' : 'blue paper'}, in somebody’s handwriting"><rect x="${x}" y="0" width="80" height="${d.h}" fill="${d.paper}"/>${n === 'a' ? `<text x="${d.w / 2}" y="168" text-anchor="middle" font-size="58" fill="#0000001a" transform="rotate(-16 ${d.w / 2} 168)">ALTENFELS</text>` : ''}${d.lines.map(([lx, ly, t2, z]) => `<text x="${lx}" y="${ly}" font-size="${z}" class="hand">${t2.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`).join('')}</svg>` },
  hall: () => {
    let c = ''; [[640, 196], [604, 232], [676, 240], [630, 276], [584, 296], [692, 302], [650, 330], [566, 352], [612, 366], [710, 366], [676, 392], [548, 408], [600, 420], [642, 432], [726, 422]].forEach(([x, y]) => c += `<path d="M${x} ${y}v-11" stroke="#fff6df" stroke-width="4"/><path d="M${x} ${y - 12}q-5 -6 0 -14q5 8 0 14Z" fill="#ffc83d"/>`);
    const win = x => `<path d="M${x} 350V170Q${x} 110 ${x + 55} 110T${x + 110} 170V350Z" fill="#0b2c39"/><path d="M${x} 350V300Q${x + 40} 236 ${x + 62} 268T${x + 110} 290V350Z" fill="#dcecec"/><path d="M${x + 55} 110V350M${x} 220H${x + 110}" stroke="#1d5f6e" stroke-width="6"/>${[[20, 180], [44, 150], [78, 200], [92, 160], [30, 240], [70, 240], [84, 130], [14, 214]].map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="2.6" fill="#fff"/>`).join('')}`;
    return `<svg class="hall" viewBox="0 0 960 520" preserveAspectRatio="xMaxYMax meet" role="img" aria-label="The great hall at night: a tall Christmas tree with candles, a ladder leaning against it, and nothing on its top"><rect x="-3000" y="-2000" width="7000" height="2520" fill="#15505f"/><path d="M-3000 60H4000" stroke="#1d5f6e" stroke-width="10"/>${win(230)}${win(390)}${win(820)}<path d="M-3000 440H4000V520H-3000Z" fill="#0b2c39"/><path d="M430 470Q640 430 860 470T640 510T430 470Z" fill="#8a0e2f"/>
    <path d="M640 120L700 230H676L736 340H706L770 452H510L574 340H544L604 230H580Z" fill="#1f6a4f"/><path d="M640 120L700 230H676L736 340H706L770 452H668Q700 330 640 120Z" fill="#124635"/><path d="M622 452H658V486H622Z" fill="#5a2f1c"/>${c}
    <path d="M640 66L647 86L668 87L651 100L657 121L640 109L623 121L629 100L612 87L633 86Z" fill="none" stroke="#fff6df" stroke-width="2.5" stroke-dasharray="5 6"/>
    <path d="M812 484L700 104M846 484L734 100" stroke="#d9a63a" stroke-width="8" stroke-linecap="round"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${712 + i * 10} ${138 + i * 33}l33 -3" stroke="#d9a63a" stroke-width="6"/>`).join('')}</svg>`;
  } };
}
