/* The drawing toolkit both games share, the few papers that look the same in either,
   and the torn strip that lives on the shared table.
   Each game adds its own drawings with ART.add({ kind: data => html }). */
{
const pt = (r, deg, c = 250) => [c + r * Math.sin(deg * Math.PI / 180), c - r * Math.cos(deg * Math.PI / 180)].map(n => +n.toFixed(1));
const table = (head, rows, cls = '') => `<table class="${cls}">${head ? `<thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const note = d => d?.note ? `<p>${d.note}</p>` : '';
const T = (x, y, s, a = 'middle', z = 15, w = 500) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="${w}">${s}</text>`;

const DRAW = {
  paper: d => d.html,
  table: d => note(d) + table(d.head || null, d.rows, d.cls || (d.head ? '' : 'num')),
  wire: d => `<div class="wire"><small>${d.head}</small>${d.text}</div>`,
  code5: d => note(d) + table(null, d.rows.map(r => [`<b>${r[0]}</b>`, r[1]]), 'tight'),
};

globalThis.ART = { draw: it => DRAW[it.kind](it.data), add: o => Object.assign(DRAW, o), table, note, T, pt,
  piece: (t, i) => { const [n, col] = t.pieces[i], d = t.notes[n === 'a' ? 0 : 1], x = col * 80;
    return `<svg viewBox="${x} 0 80 ${d.h}" class="pc" role="img" aria-label="A torn strip of ${n === 'a' ? 'cream paper with a watermark' : 'blue paper'}, in somebody’s handwriting"><rect x="${x}" y="0" width="80" height="${d.h}" fill="${d.paper}"/>${n === 'a' ? `<text x="${d.w / 2}" y="168" text-anchor="middle" font-size="58" fill="#0000001a" transform="rotate(-16 ${d.w / 2} 168)">ALTENFELS</text>` : ''}${d.lines.map(([lx, ly, t2, z]) => `<text x="${lx}" y="${ly}" font-size="${z}" class="hand">${t2.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`).join('')}</svg>` } };
}
