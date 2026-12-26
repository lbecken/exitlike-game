import fs from 'node:fs'; import '../../hotel/content.js'; import '../../hotel/main-case.js'; import sol from './solutions.mjs'; import '../../engine/hash.js';
const out = {};
for (const [cid, c] of Object.entries(sol)) {
  const locks = {};
  for (const [id, l] of Object.entries(c.locks)) {
    const near = {};
    for (const [k, v] of Object.entries(l.near || {})) for (const code of k === 'grille' ? grille().slice(0) : [k]) near[HASH(id + ':' + code)] = v;
    locks[id] = { ok: HASH(id + ':' + l.ok), near, hints: l.hints, solution: l.solution, fact: l.fact };
  }
  out[cid] = { ...c, locks };
}
export function grille() { // the three wrong ways to lay the plate
  const it = GAME.cases.prologue.stages[1].items, g = it.F.find(i => i.id === 'rack').data.grid, all = [];
  let h = it.B.find(i => i.id === 'plate').data.holes;
  for (let r = 0; r < 4; r++) { all.push([...h].sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([y, x]) => g[y][x]).join('')); h = h.map(([y, x]) => [x, 4 - y]); }
  return all.filter((_, i) => i !== 1);
}
fs.writeFileSync(new URL('../../hotel/sealed.js', import.meta.url), '/* Encoded so nobody reads it by accident. Made by SPOILERS/build.mjs */\nglobalThis.SEALED="' + Buffer.from(JSON.stringify(out)).toString('base64') + '";\n');
