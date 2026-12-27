/* Encodes the solutions into opera/sealed.js so nobody reads them by accident. */
import fs from 'node:fs'; import '../../opera/content.js'; import sol from './solutions.mjs'; import '../../engine/hash.js';
const locks = {};
for (const [id, l] of Object.entries(sol.locks)) {
  const near = {};
  for (const [k, v] of Object.entries(l.near || {})) near[HASH(id + ':' + k)] = v;
  locks[id] = { ok: HASH(id + ':' + l.ok), near, hints: l.hints, solution: l.solution, fact: l.fact };
}
const out = { opera: { ...sol, locks } };
fs.writeFileSync(new URL('../../opera/sealed.js', import.meta.url), '/* Encoded so nobody reads it by accident. Made by SPOILERS/opera/build.mjs */\nglobalThis.SEALED="' + Buffer.from(JSON.stringify(out)).toString('base64') + '";\n');
console.log('opera/sealed.js written');
