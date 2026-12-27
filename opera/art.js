/* The drawings for Murder for Fifty Centimes. Loaded after ../engine/art.js, which this adds to. */
{
const { table, note, T } = ART;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const listen = (id, lab) => `<button class="btn" data-a="play" data-s="${id}">${lab}</button>`;

ART.add({
  /* the wax of the control machine: a shelf of cylinders, each with its two minutes */
  cyls: d => note(d) + `<div class="cyls">${d.rows.map(([when, snd, said]) => `<div class="cyl${snd ? '' : ' blank'}">
    <div class="face"><svg viewBox="0 0 90 60" role="img" aria-label="${snd ? 'A wax cylinder in its case' : 'An empty place on the shelf'}">
      <rect x="6" y="10" width="78" height="40" rx="6" fill="${snd ? '#2a1b14' : '#1a1410'}" stroke="#6b5338"/>
      ${snd ? '<g stroke="#6b5338" stroke-width=".8" opacity=".7">' + [...Array(13)].map((_, i) => `<path d="M${12 + i * 5.6} 12V48"/>`).join('') + '</g><ellipse cx="84" cy="30" rx="5" ry="20" fill="#3a2a1e" stroke="#6b5338"/>' : T(45, 34, 'no wax', 'middle', 12, 700).replace('<text', '<text fill="#6b5338"')}
    </svg></div>
    <div class="said"><b>${when}</b><p>${said}</p>${snd ? `<div class="listen">${listen(snd, 'Listen')}<span class="ears">two minutes of wax, cut to its point</span></div>` : ''}</div></div>`).join('')}</div>`,

  /* what one subscriber heard, written down: a ruled five minutes, and the marks on it */
  trace: d => {
    const W = 560, L = 54, w = W - L - 16, x = t => L + t / d.len * w, H = d.ears ? 140 : 112;
    const lane = { left: 60, right: 94, both: 77, one: 70 }, col = { left: '#8c1c13', right: '#1d4e6b', both: '#3a2f23', one: '#3a2f23' };
    let s = '';
    for (let t = 0; t <= d.len; t += d.rule) s += `<path d="M${x(t).toFixed(1)} 40V${H - 26}" stroke="#d8cfb4" stroke-width="${t % (d.rule * 2) ? .7 : 1.4}"/>` +
      (t % (d.rule * 2) ? '' : T(x(t), H - 10, t === 0 ? '0' : (t / 60) + (t % 60 ? ' m ' + (t % 60) : ' m'), 'middle', 11, 700).replace('<text', '<text fill="#8a7f68"'));
    if (d.ears) { s += T(L - 8, 64, 'left ear', 'end', 10, 700) + T(L - 8, 98, 'right ear', 'end', 10, 700) }
    else s += T(L - 8, 74, 'one ear', 'end', 10, 700);
    let lastX = -99;
    d.marks.forEach(([t, ear, lab], i) => { const y = lane[ear] ?? 77, X = x(t), high = X - lastX > 22; lastX = X;
      s += ear === 'both' ? `<path d="M${X.toFixed(1)} 54V104" stroke="${col[ear]}" stroke-width="3" stroke-linecap="round"/>`
        : `<path d="M${X.toFixed(1)} ${y - 14}V${y + 14}" stroke="${col[ear]}" stroke-width="3" stroke-linecap="round"/>`;
      const by = high ? 16 : 34;
      s += `<path d="M${X.toFixed(1)} ${by}V54" stroke="${col[ear]}" stroke-width="1" opacity=".5"/><circle cx="${X.toFixed(1)}" cy="${by}" r="9" fill="${col[ear]}"/>` + T(X, by + 4, String(i + 1), 'middle', 11, 700).replace('<text', '<text fill="#fbfaf3"');
    });
    const mm = d.marks.map(([t, ear, lab], i) => [`<b>${i + 1}</b>`, '<b>' + (t / 60 | 0) + ' m ' + String(t % 60).padStart(2, '0') + ' s</b>',
      (d.ears ? (ear === 'both' ? 'both ears — ' : 'the ' + ear + ' ear — ') : '') + esc(lab)]);
    return note(d) + `<div class="scroll"><svg class="trace" viewBox="0 0 ${W} ${H}" role="img" aria-label="A five-minute turn ruled in half-minutes, with ${d.marks.length} marks on it.">
      <rect x="0" y="6" width="${W}" height="${H - 12}" fill="#fbfaf3" stroke="#c9c2a8"/>${s}</svg></div>`
      + table(null, mm, 'marks') + (d.hand ? `<p class="hand">${d.hand}</p>` : '');
  },

  /* the stage, ruled in pieds from the right-hand wall, with a mouthpiece at each side */
  stage: d => {
    const W = 560, M = 34, w = W - M * 2, x = p => M + p / d.wall * w, Y = 150;
    let s = `<rect x="${x(d.floor[0]).toFixed(1)}" y="46" width="${(x(d.floor[1]) - x(d.floor[0])).toFixed(1)}" height="${Y - 46}" fill="#efe7d2"/>`;
    s += `<path d="M${M} ${Y}H${W - M}" stroke="#3a2f23" stroke-width="2"/>`;
    for (let p = 0; p <= d.wall; p += 2) s += `<path d="M${x(p).toFixed(1)} ${Y}v${p % 10 ? 6 : 12}" stroke="#3a2f23" stroke-width="${p % 10 ? .8 : 1.6}"/>` +
      (p % 10 ? '' : T(x(p), Y + 28, String(p), 'middle', 12, 700));
    d.mics.forEach(([p, lab]) => { s += `<g transform="translate(${x(p).toFixed(1)} ${Y - 6})"><path d="M0 0l-9-15h18z" fill="#8c1c13"/><circle cy="-18" r="5" fill="#8c1c13"/></g>`
      + T(x(p), Y - 32, lab.includes('left') ? 'left' : 'right', 'middle', 12, 700).replace('<text', '<text fill="#8c1c13"') });
    d.marks.forEach(([p, lab], i) => { const up = [96, 76, 56, 116][i % 4];
      s += `<path d="M${x(p).toFixed(1)} ${Y - 2}V${up}" stroke="#1d4e6b" stroke-width="1" stroke-dasharray="3 3"/><circle cx="${x(p).toFixed(1)}" cy="${up}" r="4" fill="#1d4e6b"/>`
        + T(x(p), up - 10, lab, p > d.wall * .7 ? 'end' : p < d.wall * .3 ? 'start' : 'middle', 11, 600).replace('<text', '<text fill="#1d4e6b"') });
    return note(d) + `<div class="scroll"><svg class="plan" viewBox="0 0 ${W} 190" role="img" aria-label="A plan of the stage ruled in pieds from 0 at the right-hand wall to ${d.wall} at the left, the boards running from ${d.floor[0]} to ${d.floor[1]}, with a mouthpiece at ${d.mics.map(m => m[0]).join(' and ')}.">
      <rect width="${W}" height="190" fill="#fbfaf3"/>${s}</svg></div>`;
  },

  /* a tradesman's account, with his tariff at the head of it */
  bill: d => note(d) + `<div class="bill">` + table(['Tariff', ''], d.tariff.map(([a, b]) => [a, `<b>${b}</b>`]), 'tight')
    + table(['', 'For', ''], d.rows.map(r => [r[0], r[1], `<b>${r[2]}</b>`]))
    + `<p class="total">Total for the week <b>${d.total}</b></p><p>${d.foot}</p></div>`,

  /* the back of the house: what opens into what. One column of rooms, and the doors looped out to the right. */
  house: d => { const bw = 184, bh = 36, gap = 16, x0 = 14, W = 520;
    const y = i => 14 + i * (bh + gap), mid = i => y(i) + bh / 2;
    let s = '';
    d.doors.forEach(([a, b, lab], k) => { const out = x0 + bw + 14 + k * 16, top = Math.min(mid(a), mid(b)), bot = Math.max(mid(a), mid(b));
      s += `<path d="M${x0 + bw} ${mid(a)}H${out}V${mid(b)}H${x0 + bw}" fill="none" stroke="#8c1c13" stroke-width="1.5"/>`
        + `<circle cx="${out}" cy="${(top + bot) / 2}" r="3" fill="#8c1c13"/>`
        + T(x0 + bw + 14 + 3 * 16 + 14, (top + bot) / 2 + 4 + (k % 2 ? 0 : 0), lab, 'start', 12, 600).replace('<text', '<text fill="#8c1c13"') });
    d.rooms.forEach(([name], i) => { s += `<rect x="${x0}" y="${y(i)}" width="${bw}" height="${bh}" rx="4" fill="#efe7d2" stroke="#3a2f23"/>` + T(x0 + bw / 2, y(i) + 23, name, 'middle', 12, 700) });
    const H = y(d.rooms.length - 1) + bh + 14;
    return note(d) + `<div class="scroll"><svg class="plan" viewBox="0 0 ${W} ${H}" role="img" aria-label="A plan of the rooms behind the prompt side and the doors between them: ${d.doors.map(([a, b, l]) => d.rooms[a][0] + ' to ' + d.rooms[b][0] + ', ' + l).join('; ')}.">
      <rect width="${W}" height="${H}" fill="#fbfaf3"/>${s}</svg></div>`;
  }
});

/* the lobby drawing: a proscenium, a curtain, and two mouthpieces at the footlights */
Object.assign(ART, { curtain: () => {
  const fold = (x, w2, h) => `<path d="M${x} 0c${w2 * .3} ${h * .25} ${-w2 * .2} ${h * .55} ${w2 * .12} ${h}" fill="none" stroke="#5a0f0c" stroke-width="2" opacity=".55"/>`;
  let f = ''; for (let i = 0; i < 14; i++) f += fold(30 + i * 34, 30, 150);
  return `<svg viewBox="0 0 500 190" role="img" aria-label="A theatre curtain with the footlights below it and a mouthpiece standing at each side.">
    <rect width="500" height="190" fill="#140d12"/>
    <rect x="18" y="0" width="464" height="152" fill="#7a1511"/>${f}
    <path d="M18 0h464v22l-232 16L18 22z" fill="#5a0f0c"/>
    <g fill="#e8c572">${[...Array(11)].map((_, i) => `<circle cx="${52 + i * 40}" cy="166" r="5"/>`).join('')}</g>
    <path d="M18 152h464v8H18z" fill="#2a1b14"/>
    ${[110, 390].map(x => `<g transform="translate(${x} 172)"><path d="M0 0l-10-17h20z" fill="#d8cfb4"/><circle cy="-20" r="5.5" fill="#d8cfb4"/></g>`).join('')}
  </svg>` } });
}
