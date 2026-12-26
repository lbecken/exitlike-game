/* Encodes the solutions into night/sealed.js so nobody reads them by accident. */
import fs from 'node:fs'; import '../../night/content.js'; import sol from './solutions.mjs'; import '../../engine/hash.js';
const locks = {};
for (const [id, l] of Object.entries(sol.locks)) {
  const near = {};
  for (const [k, v] of Object.entries(l.near || {})) near[HASH(id + ':' + k)] = v;
  locks[id] = { ok: HASH(id + ':' + l.ok), near, hints: l.hints, solution: l.solution, fact: l.fact };
}
const out = { night: { ...sol, locks } };
fs.writeFileSync(new URL('../../night/sealed.js', import.meta.url), '/* Encoded so nobody reads it by accident. Made by SPOILERS/night/build.mjs */\nglobalThis.SEALED="' + Buffer.from(JSON.stringify(out)).toString('base64') + '";\n');
console.log('night/sealed.js written');
