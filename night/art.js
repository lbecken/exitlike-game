/* The papers, plates and instruments of Five Minutes of Night. The toolkit comes from engine/art.js. */
{
const { table, note, T } = ART;
const hm = s => `${Math.floor(s / 3600) || 2}\u2009h ${String(Math.floor(s / 60) % 60).padStart(2, '0')}\u2009m ${String(s % 60).padStart(2, '0')}\u2009s`;
const clock = s => `2 h ${String(Math.floor(s / 60)).padStart(2, '0')} m ${String(s % 60).padStart(2, '0')} s`;

/* the check field, as it stands on the May plate, and the same stars on the January plate.
   The January plate was taken with a longer glass, so its scale is not the same;
   and one star on it is not where it should be at all. */
const sky = () => GAME.cases.night.stages[1].table;
const STARS = () => sky().stars;
const JAN = () => { const { scale, tx, ty, moved } = sky().jan; return STARS().map(([n, x, y]) => { const o = moved[n] || [0, 0]; return [n, (x - tx) / scale + o[0], (y - ty) / scale + o[1]] }) };
const field = (list, cls) => `<svg class="plate ${cls}" viewBox="0 0 600 400" role="img" aria-label="A photographic plate of a star field: ${list.length} numbered stars on a dark ground."><rect width="600" height="400" fill="#0a1016"/>
  ${list.map(([n, x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${n % 3 ? 4.5 : 6}" fill="#f2f7ff"/><text x="${(x + 11).toFixed(1)}" y="${(y + 5).toFixed(1)}" font-size="15" fill="#9fc4d8">${n}</text>`).join('')}</svg>`;

ART.add({
  /* a tape with three pens: a beat coming in, the camp clock's own minute, and a hand on a key */
  tape: d => {
    const W = 560, L = 112, w = W - L - 14, x = t => L + (t - d.from) / (d.to - d.from) * w, lanes = d.lanes || ['in', 'the clock', 'out'];
    const yb = 56, yt = 96, yo = 136;
    let s = '';
    for (let t = Math.ceil(d.from / d.rule) * d.rule; t <= d.to; t += d.rule) s += `<path d="M${x(t).toFixed(1)} 34V162" stroke="#e4ddc4" stroke-width="${t % (d.rule * 6) ? .7 : 1.5}"/>`;
    d.beats.forEach(([t, lab]) => { s += `<path d="M${x(t).toFixed(1)} ${yb - 16}V${yb + 8}" stroke="#1d3b47" stroke-width="4" stroke-linecap="round"/>` + (lab ? T(Math.min(Math.max(x(t), L + 4), W - 40), 28, lab, t === d.to ? 'end' : 'start', 12, 700) : '') });
    (d.ticks || []).forEach(([t, lab]) => { s += `<path d="M${x(t).toFixed(1)} ${yt - 14}V${yt + 10}" stroke="#2b6070" stroke-width="3" stroke-linecap="round"/>` + T(x(t), yt + 26, lab, 'middle', 11, 700) });
    (d.out || []).forEach(t => { s += `<path d="M${x(t).toFixed(1)} ${yo - 12}V${yo + 12}" stroke="#a3200f" stroke-width="3" stroke-linecap="round"/>` });
    lanes.forEach((lab, i) => lab && (s += T(L - 8, [yb, yt, yo][i] + 4, lab, 'end', 11, 700)));
    const lab = `${d.beats.length} beats of the signal${d.ticks && d.ticks.length ? `, the camp clock's own minutes written beside it (${d.ticks.map(t => t[1]).join(', ')})` : ''}${d.out && d.out.length ? `, and ${d.out.length} strokes of a hand on a key` : ''}`;
    return `<p>${d.note || ''}</p><div class="scroll"><svg class="tape" viewBox="0 0 ${W} 178" role="img" aria-label="A paper tape ruled in ${d.rule}-second divisions: ${lab}."><rect x="0" y="12" width="${W}" height="154" fill="#fbfaf3" stroke="#c9c2a8"/>${s}</svg></div>`;
  },

  /* three strips on one plate, and the crank marks between them */
  spectro: d => {
    const W = 520, L = 40, w = W - L - 14, span = d.strips.at(-1)[1], x = t => L + t / span * w;
    let s = '';
    for (let t = 0; t <= span; t += 10) s += `<path d="M${x(t).toFixed(1)} 26V150" stroke="#243" stroke-width="${t % 60 ? .4 : .9}" opacity=".5"/>`;
    d.strips.forEach(([a2, b2], i) => { s += `<rect x="${x(a2).toFixed(1)}" y="${34 + i * 34}" width="${(x(b2) - x(a2)).toFixed(1)}" height="28" fill="#f2f7ff" opacity=".9"/>` + T(x(a2) + 6, 53 + i * 34, 'strip ' + (i + 1), 'start', 13, 700).replace('<text', '<text fill="#0a1016"') });
    d.cranks.forEach(t => { s += `<path d="M${x(t).toFixed(1)} 150v16" stroke="#e5842e" stroke-width="3"/>` + T(x(t), 180, 'crank', 'middle', 12, 700).replace('<text', '<text fill="#e5842e"') });
    for (let t = 0; t <= span; t += 60) s += T(x(t), 20, t + ' s', 'middle', 11, 700).replace('<text', '<text fill="#9fc4d8"');
    return `<p>${d.note}</p><svg class="plate" viewBox="0 0 ${W} 196" role="img" aria-label="A spectrogram: three strips of exposure, from ${d.strips.map(([a2, b2]) => a2 + ' to ' + b2 + ' seconds').join(', ')}, with crank marks at ${d.cranks.join(' and ')} seconds."><rect width="${W}" height="196" fill="#0a1016"/>${s}</svg>`;
  },

  /* one plate, and the star trails are as long as the shutter was open */
  vplate: d => {
    const W = 520, H = 300, k = 0.62; // how far a star runs across the plate in a second
    let s = '';
    [[40, 56], [150, 112], [60, 176], [250, 44], [206, 232], [296, 150]].forEach(([sx, sy], i) => {
      d.open.forEach(([a2, b2]) => { const x1 = sx + a2 * k, x2 = sx + b2 * k;
        s += `<path d="M${x1.toFixed(1)} ${sy}H${x2.toFixed(1)}" stroke="#eef4ff" stroke-width="${i % 3 ? 2.4 : 3.4}" stroke-linecap="round"/>` });
    });
    s += `<circle cx="250" cy="150" r="52" fill="#eaf7fb" opacity=".20"/><circle cx="250" cy="150" r="38" fill="#f6fcff"/><circle cx="250" cy="150" r="30" fill="#0a1016"/>`;
    return `<p>${d.note}</p><svg class="plate" viewBox="0 0 ${W} ${H}" role="img" aria-label="One photographic plate: the corona, and six stars, each drawn as two trails with a clear gap between them, the first about four times the length of the second."><rect width="${W}" height="${H}" fill="#0a1016"/>${s}</svg>`;
  },

  /* the photometer drum: the pen rides on the light */
  trace: d => {
    const W = 520, H = 230, L = 46, w = W - L - 14, x = t => L + (t - d.start) / d.span * w;
    const hi = 54, lo = 176;
    let s = '';
    for (let t = Math.ceil(d.start / 10) * 10; t <= d.start + d.span; t += 10) s += `<path d="M${x(t).toFixed(1)} ${t % 60 ? 42 : 36}V190" stroke="#e4ddc4" stroke-width="${t % 60 ? .7 : 1.4}"/>` + (t % 60 ? '' : T(x(t), 30, clock(t).replace(' s', ''), 'middle', 12, 700));
    s += `<path d="M${L} ${hi}H${x(d.dark[0]) - 6}Q${x(d.dark[0])} ${hi} ${x(d.dark[0]) + 3} ${lo}H${x(d.dark[1]) - 3}Q${x(d.dark[1])} ${lo} ${x(d.dark[1]) + 6} ${hi}H${W - 14}" fill="none" stroke="#1d3b47" stroke-width="2.6"/>`;
    d.marks.forEach(([t, lab]) => { s += `<path d="M${x(t).toFixed(1)} 196v14" stroke="#a3200f" stroke-width="2"/>` + T(x(t), 224, `${lab}${t === d.dark[0] ? ', ' + clock(t) : ''}`, t > d.start + d.span / 2 ? 'end' : 'start', 13, 700) });
    d.pricks.forEach(([t, lab], i) => { s += `<circle cx="${x(t).toFixed(1)}" cy="${lo}" r="4.5" fill="none" stroke="#a3200f" stroke-width="2"/>` + T(x(t), lo - 10, lab.replace(/\D/g, ''), 'middle', 13, 700) });
    return `<p>${d.note || ''} The pen writes by the camp clock, like everything else here. The pricks stand at ${d.pricks.map(([t, lab]) => `${lab}, ${clock(t)}`).join('; and ')}.</p><svg class="trace" viewBox="0 0 ${W} ${H}" role="img" aria-label="A drum trace of the light. It runs high, falls steeply at ${clock(d.dark[0])}, stays at the bottom, and rises again. Two circles are pricked on the low part: ${d.pricks.map(([t, l]) => l + ' at ' + clock(t)).join(', ')}."><rect x="0" y="12" width="${W}" height="182" fill="#fbfaf3" stroke="#c9c2a8"/>${s}</svg>`;
  },

  /* the camp, ruled in squares of twenty-five paces */
  campplan: d => {
    const px = 46, py = 30, sq = 46; // one square on the paper is one square of paces
    const st = (n, cx, cy, lab) => { const x = px + cx * sq, y = py + cy * sq, below = cy < 0.5 || lab === 'pier';
    return `<circle cx="${x}" cy="${y}" r="15" fill="#a3200f"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">${n}</text><text x="${x}" y="${below ? y + 34 : y - 22}" text-anchor="middle" font-size="14" fill="#13262d">${lab}</text>` };
    let grid = '';
    for (let i = 0; i <= 10; i++) grid += `<path d="M${px + i * sq} ${py}V${py + 7 * sq}" stroke="#cfe0dd"/><path d="M${px} ${py + i * sq % (7 * sq + 1)}H${px + 10 * sq}" stroke="#cfe0dd"/>`;
    for (let j = 0; j <= 7; j++) grid += `<path d="M${px} ${py + j * sq}H${px + 10 * sq}" stroke="#cfe0dd"/>`;
    return `<p>Drawn by Mr Veale, ruled in squares of ${d.pace} paces. The pier is below the cliff; the path down it is counted in the squares like everything else.</p>
    <svg class="plan" viewBox="0 0 560 340" role="img" aria-label="The camp on the plateau, ruled in squares of twenty-five paces. Station 1 the astrographic camera, 2 the spectrograph, 3 the chronometer tent, 4 the four-inch camera, 5 the coelostat drive, 6 the photometer and the count, 7 the pier. Station 4 stands three squares from the pier; every other instrument is further off.">
      <rect width="560" height="340" fill="#eef6f4"/>${grid}
      <path d="M${px} ${py + 4.5 * sq}h${10 * sq}" stroke="#7fa6a0" stroke-width="3" stroke-dasharray="7 5"/>${T(px + 8, py + 4.5 * sq - 8, 'the cliff', 'start', 14)}
      <path d="M${px} ${py + 6.1 * sq}h${10 * sq}" stroke="#5fb4c6" stroke-width="12"/>${T(px + 10 * sq, py + 6.1 * sq + 26, 'the sea', 'end', 14)}
      ${d.stations.map(s2 => st(...s2)).join('')}</svg>`;
  },

  /* the eight plates from the four-inch camera */
  plates: d => `<p>${d.note}</p><div class="cards">${d.rows.map(r => `<div class="card2"><svg viewBox="0 0 150 115" role="img" aria-label="Plate ${r.n}, notched ${r.notch === 'edge' ? 'along the edge' : 'at the corner'}, ${r.corona ? 'with the corona' : 'with no corona at all'}, ${r.stars} stars">
    <rect width="150" height="115" fill="#0a1016"/>
    ${r.corona ? `<circle cx="75" cy="52" r="26" fill="#eaf7fb" opacity=".22"/><circle cx="75" cy="52" r="19" fill="#f6fcff"/><circle cx="75" cy="52" r="15" fill="#0a1016"/>` : ''}
    ${Array.from({ length: r.stars }, (_, i) => { const a = (i * 2.399) % 6.283, rr = 20 + (i * 13) % 42, x = 75 + rr * Math.cos(a) * 1.5, y = 52 + rr * Math.sin(a) * 0.9; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.2" fill="#eef4ff"/>` }).join('')}
    ${r.notch === 'edge' ? '<path d="M0 46l10 9-10 9Z" fill="#f8faf6"/>' : '<path d="M0 0l16 0-16 16Z" fill="#f8faf6"/>'}
    <text x="75" y="106" text-anchor="middle" font-size="15" font-weight="700" fill="#9fc4d8">${r.n}</text></svg></div>`).join('')}</div>`,

  checkmay: () => `<p>The check field, photographed here on the island in May with the four-inch glass.</p>${field(STARS(), 'may')}`,
  checkjan: () => `<p>The same field, photographed at Greenwich in January.</p>${field(JAN(), 'jan')}`
});

/* the picture in the lobby */
Object.assign(ART, {
  eclipse: () => `<svg class="hall" viewBox="0 0 960 520" preserveAspectRatio="xMaxYMax meet" role="img" aria-label="A total eclipse over a dark sea: a black disc ringed with white light">
    <rect x="-3000" y="-2000" width="7000" height="2520" fill="#05131c"/>
    ${[...Array(60)].map((_, i) => { const x = (i * 137.5) % 960, y = (i * 83.3) % 360; return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${i % 7 ? 1.3 : 2.1}" fill="#dff2f8" opacity="${i % 5 ? .55 : .9}"/>` }).join('')}
    <circle cx="640" cy="212" r="150" fill="#9fd8e8" opacity=".10"/><circle cx="640" cy="212" r="116" fill="#cfeef7" opacity=".16"/>
    <circle cx="640" cy="212" r="92" fill="#eaf7fb"/><circle cx="640" cy="212" r="76" fill="#05131c"/>
    <g stroke="#dff2f8" stroke-width="2" opacity=".6"><path d="M640 92V36M640 332v56M484 212h-58M796 212h58M530 102l-40-40M750 102l40-40M530 322l-40 40M750 322l40 40"/></g>
    <path d="M-3000 430q180-26 360 0t360 0 360 0 360 0 360 0 360 0 360 0V520H-3000Z" fill="#0a2630"/>
    <path d="M250 430q40-70 92-70t92 70Z" fill="#071a22"/>${[...Array(7)].map((_, i) => `<path d="M${300 + i * 22} ${430 - 20 - i % 3 * 8}v-26" stroke="#0e3340" stroke-width="3"/>`).join('')}</svg>`
});
}
