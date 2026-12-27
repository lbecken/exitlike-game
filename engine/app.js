/* The game itself: lobby, desks, locks, dial, verdict and report. */
{
const $ = (s, r = document) => r.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const SEATS = Object.keys(GAME.seats), ONE = SEATS.length === 1, seatName = s => GAME.seats[s].name, store = SYNC.store;
const SEALED_DATA = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(SEALED), c => c.charCodeAt(0))));
const q = new URLSearchParams(location.search);
let S = null, caseId = null, C = null, X = null, seat = null, solo = false, R = null, ui = {};

/* ---------- small helpers ---------- */
function put(id, html) { const el = document.getElementById(id); if (!el || el.shown === html) return; const f = document.activeElement?.id; el.shown = html; el.innerHTML = html; if (f && !document.activeElement?.id) document.getElementById(f)?.focus() }
function screen(html) { $('#app').innerHTML = html }
let toastT; const toast = s => { $('#toast').textContent = s; $('#toast').className = 'on'; clearTimeout(toastT); toastT = setTimeout(() => $('#toast').className = '', 5000) };
function card(title, paras, button, then) { const d = $('#card'); d.innerHTML = `<h2>${esc(title)}</h2>${paras.map(p => `<p>${p}</p>`).join('')}<button class="btn main" id="cardok">${esc(button)}</button>`; let left = 0; const finish = () => { if (!left++) then?.() };
  /* finish before closing: an update from another player between the two must not bring the card back */
  $('#cardok').onclick = () => { finish(); d.close(); if (S) update() }; d.oncancel = finish; if (!d.open) d.showModal() }
const mins = ms => Math.max(0, Math.round(ms / 60000)), dur = ms => { const s = Math.max(0, Math.round(ms / 1000)); return s < 60 ? s + ' s' : Math.floor(s / 60) + ' min ' + (s % 60) + ' s' };
let AC; const audio = () => { try { AC ??= new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); return AC } catch { return null } };
function strike(freq, len, when = 0, vol = .3) { const a = audio(); if (!a) return; [1, 2.76, 5.4].forEach((m, i) => { const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + when; o.frequency.value = freq * m; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol / (i * 2 + 1), t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + len / (i + 1)); o.connect(g).connect(a.destination); o.start(t); o.stop(t + len + .1) }) }

/* ---------- state from the event list ---------- */
const lockOf = id => C.stages.flatMap(s => s.locks).find(l => l.id === id);
function judge(id, code) { const l = X.locks[id], h = HASH(id + ':' + code); return h === l.ok ? { ok: 1, msg: 'It opens.' } : { ok: 0, near: !!l.near[h], msg: l.near[h] || 'Wrong.' } }
function reduce() {
  const r = { begun: 0, stage: 0, solved: {}, tries: [], hints: {}, notes: [], seals: {}, verdict: null, surveys: {}, last: 0, stageAt: [] };
  S.log.forEach((e, i) => {
    if (e.t === 'begin' && !r.begun) { r.begun = r.last = e.at; r.stageAt[0] = e.at }
    if (e.t === 'try' && !r.solved[e.l] && X.locks[e.l]) { const j = judge(e.l, e.c); r.tries.push({ ...e, ...j }); if (j.ok) { r.solved[e.l] = e; r.last = e.at; while (r.stage < C.stages.length && C.stages[r.stage].locks.every(l => r.solved[l.id])) r.stageAt[++r.stage] = e.at } }
    if (e.t === 'hint' && e.n === (r.hints[e.l] || 0) + 1) { r.hints[e.l] = e.n; r.last = e.at }
    if (e.t === 'note') r.notes.push({ ...e, i }); if (e.t === 'unnote') r.notes = r.notes.filter(n => n.i !== e.i);
    if (e.t === 'seal' && !r.seals[e.s]) r.seals[e.s] = e; if (e.t === 'verdict' && !r.verdict) r.verdict = e; if (e.t === 'survey') r.surveys[e.s] = e;
  });
  return r;
}
const send = e => S.push({ ...e, at: S.now() }).catch(() => toast('That did not reach the others. Check your connection and try again.'));

/* ---------- lobby ---------- */
function lobby() {
  S = null; const on = SYNC.canPlayOnline(); let pick = GAME.first || Object.keys(GAME.cases)[0];
  screen(`<header class="hero"><div id="hero"></div><div class="title"><h1>${esc(GAME.title)}</h1><p>${esc(GAME.where)}</p></div></header>
  <main class="lobby"><p class="lead">${esc(GAME.lead)}</p>
  <h2>What would you like to play?</h2><div class="choice" id="cases"></div>
  ${ONE ? `<div class="ways"><div><h3>Ready?</h3><p>Everything is on one table in front of you. Nothing you do leaves this computer.</p><button class="btn main" id="goSolo">Begin</button><button class="btn" id="again" hidden>Start again from the beginning</button></div></div>` : `<h2>How?</h2><div class="ways">
    <div><h3>The three of you, online</h3><p>${on ? 'Creates a private room and a link for the other two.' : 'Not switched on yet. The README explains how to connect the free online service.'}</p><button class="btn main" id="goOnline" ${on ? '' : 'disabled'}>Open an online room</button></div>
    <div><h3>Three windows on this computer</h3><p>To see how the desks work together. Nothing leaves your computer.</p><button class="btn" id="goLocal">Open a local room</button></div>
    <div><h3>Alone, to look around</h3><p>One window. You switch between the three desks yourself.</p><button class="btn" id="goSolo">Look around alone</button><button class="btn" id="again" hidden>Start again from the beginning</button></div></div>`}
  <p class="soft">${esc(GAME.foot)}</p></main>`);
  const draw = () => put('cases', (GAME.order || Object.keys(GAME.cases)).filter(k => GAME.cases[k]?.blurb).map(k => `<button id="c-${k}" data-c="${k}" aria-pressed="${k === pick}"><b>${GAME.cases[k].title}</b><span>${GAME.cases[k].blurb} ${GAME.cases[k].time[0].toUpperCase() + GAME.cases[k].time.slice(1)}.</span></button>`).join('')), oldSolo = () => store.keys(`altenfels-room-solo-${pick}/`);
  const label = () => { $('#goSolo').textContent = oldSolo().length ? 'Go on where you stopped' : ONE ? 'Begin' : 'Look around alone'; $('#again').hidden = !oldSolo().length };
  const hero = () => put('hero', (ART[GAME.cases[pick]?.hero] || ART[GAME.hero] || (() => ''))());
  draw(); label(); hero(); $('#cases').onclick = e => { const b = e.target.closest('button'); if (b) { pick = b.dataset.c; draw(); label(); hero() } };
  $('#again').onclick = () => { oldSolo().forEach(k => store.del(k)); store.del('altenfels-seen-solo-' + pick); $('#goSolo').click() };
  if (!ONE) { $('#goOnline').onclick = () => enter('online', SYNC.newRoom(), pick, true); $('#goLocal').onclick = () => enter('local', SYNC.newRoom(), pick, true) }
  $('#goSolo').onclick = () => { solo = true; enter('local', 'solo-' + pick, pick) };
}
const link = () => { const u = new URL(location.href); u.search = new URLSearchParams({ room: S.room, case: caseId, mode: S.mode }); u.hash = ''; return u.href };
async function enter(mode, room, cid, fresh) {
  if (!GAME.cases[cid]) return lobby();
  caseId = cid; C = GAME.cases[cid]; X = SEALED_DATA[cid]; ui = { open: {}, confirm: null, pick: null };
  screen('<main class="wait"><p>Opening the room…</p></main>');
  try { S = await SYNC.open(mode, room) } catch (e) { screen(`<main class="wait"><h1>The line is dead</h1><p>${esc(e.message)}</p><button class="btn main" onclick="location.reload()">Try again</button></main>`); return }
  if (fresh) try { history.replaceState(null, '', link()) } catch {}
  R = reduce(); S.onChange(update);
  if (solo) { seat = SEATS[0]; if (!R.begun) await send({ t: 'begin' }); return play() }
  seats();
}

/* ---------- choosing desks ---------- */
function seats() {
  ui.view = 'seats';
  screen(`<main class="lobby"><h1>${esc(C.title)}</h1><p class="lead">Choose a desk. Each of you takes a different one.</p>
  <label for="myname">Your name</label><input id="myname" maxlength="20" autocomplete="off" value="${esc(store.get('altenfels-name') || '')}">
  <div class="choice three" id="posts"></div>
  <div class="invite"><label for="invite">${S.mode === 'online' ? 'Send this link to the other two' : 'Open this link in two more windows of this browser'}</label><div class="row"><input id="invite" readonly value="${esc(link())}"><button class="btn" id="copy">Copy</button></div></div>
  <div id="go"></div></main>`);
  $('#copy').onclick = () => copy($('#invite').value, $('#invite'));
  $('#posts').onclick = async e => { const b = e.target.closest('button'); if (!b || S.seat) return; const n = $('#myname').value.trim() || seatName(b.dataset.s); store.set('altenfels-name', $('#myname').value.trim());
    if (await S.claim(b.dataset.s, n)) { seat = b.dataset.s; if (R.begun) return play(); update() } else toast('Somebody is already sitting there.') };
  update();
}
function drawSeats() {
  put('posts', SEATS.map(s => { const o = S.seats[s], mine = seat === s; return `<button id="s-${s}" class="seat-${s}" data-s="${s}" aria-pressed="${mine}" ${(o?.on && !mine) || (seat && !mine) ? 'disabled' : ''}><b>${seatName(s)}</b><span>${GAME.seats[s].text}</span><em>${o ? esc(o.name) + (o.on ? '' : ', away. Free to take') : 'Free'}</em></button>` }).join(''));
  const all = SEATS.every(s => S.seats[s]?.on);
  put('go', !seat ? '' : `<button class="btn main" id="begin" ${all ? '' : 'disabled'}>${all ? 'Begin' : 'Waiting for the others'}</button>`);
  const b = $('#begin'); if (b) b.onclick = () => R.begun || send({ t: 'begin' });
}

/* ---------- the desks ---------- */
const seenKey = () => 'altenfels-seen-' + S.room + (solo ? '' : seat);
function play() {
  ui.view = 'play'; ui.said = R.tries.length;
  screen(`<header class="bar"><div class="brand"><b>${esc(C.title)}</b><span id="where"></span></div><div id="who" class="who"></div><span id="clock" class="clock"></span></header>
  <div id="line"></div><div class="stage"><main id="main"><div id="table"></div><div id="onthetable"></div><div id="desk"></div></main>
  <aside><section id="locks"></section><section id="hints"></section><section id="file"></section>
  <section class="notes"><h2>${ONE ? 'Notes' : 'Shared notes'}</h2><ul id="notes"></ul><form id="noteform" class="row"><input id="noteinput" maxlength="160" autocomplete="off" aria-label="${ONE ? 'Write yourself a note' : 'Write a note for everyone'}" placeholder="${ONE ? 'Write yourself a note' : 'Write a note for everyone'}"><button class="btn">Add</button></form></section></aside></div>`);
  $('#noteform').onsubmit = e => { e.preventDefault(); const v = $('#noteinput').value.trim(); if (v) { send({ t: 'note', text: v, s: seat }); $('#noteinput').value = '' } };
  const seen = store.get(seenKey());
  if (seen === null) card(C.title, C.intro.map(esc).concat(ONE ? [] : solo ? ['<i>You are looking around alone. The buttons at the top switch between the three desks. In the real game each player sees only one.</i>'] : [`You are at the <b>${seatName(seat).toLowerCase()}</b>.`]), ONE ? 'Begin' : 'Take your place', () => { store.set(seenKey(), '0'); update() });
  update();
}
const itemsAt = (s, upto) => C.stages.slice(0, upto + 1).flatMap((st, i) => (st.items[s] || []).map(it => ({ ...it, stage: i })));
const shown = () => (S.live.show || '').split(',').filter(Boolean);
const sheet = (it, open) => `<details class="sheet k-${it.kind}" ${open ? 'open' : ''}><summary>${it.name}</summary><div class="body">${it.kind === 'lock' ? `<div id="box-${it.lock}"></div>` : ART.draw(it) + (solo || ONE || !C.verdict ? '' : `<button class="btn" id="sh-${it.id}" data-a="show" data-id="${it.id}">${shown().includes(it.id) ? 'Take it off the table' : 'Put it on the table for all three'}</button>`)}</div></details>`;
const anyItem = id => C.stages.flatMap(st => SEATS.flatMap(s => st.items[s] || [])).find(i => i.id === id);

function drawDesk() {
  const n = C.stages.length, end = R.stage >= n;
  if (end) return C.verdict ? drawVerdict() : null;
  const items = itemsAt(seat, R.stage).filter(i => !(i.kind === 'lock' && i.stage < R.stage)), now = (C.stages[R.stage + 1]?.items[seat] || []).filter(i => R.solved[i.after]).concat(items.filter(i => i.stage === R.stage)), old = items.filter(i => i.stage < R.stage);
  put('desk', `<h2>${seatName(seat)}${ONE ? '' : `<small>${solo ? 'In the real game, only one player sees this desk' : 'Only you can see this desk'}</small>`}</h2><div class="sheets">${now.map(i => sheet(i, true)).join('')}</div>${old.length ? `<h3>Earlier papers</h3><div class="sheets">${old.map(i => sheet(i, false)).join('')}</div>` : ''}`);
}
function lockHTML(l) {
  const done = R.solved[l.id], digit = i => done ? done.c[i] : (S.live[`r_${l.id}_${i}`] ?? 0), last = R.tries.filter(t => t.l === l.id).at(-1);
  const can = i => !done && (solo || ONE || (l.owner ? l.owner === seat : SEATS[i] === seat)), any = !done && (solo || ONE || !l.owner || l.owner === seat);
  return `<div class="lock ${done ? 'done' : ''}"><h2>${esc(l.name)}</h2><p>${esc(l.ask)}</p><div class="rings">${[0, 1, 2].map(i => `<div class="ring ${l.owner ? '' : 'seat-' + SEATS[i]}"><button id="u${l.id}${i}" data-a="ring+" data-l="${l.id}" data-i="${i}" ${can(i) ? '' : 'disabled'} aria-label="Ring ${i + 1} up">+</button><output>${digit(i)}</output><button id="d${l.id}${i}" data-a="ring-" data-l="${l.id}" data-i="${i}" ${can(i) ? '' : 'disabled'} aria-label="Ring ${i + 1} down">−</button>${l.owner || ONE ? '' : `<small>${seatName(SEATS[i])}</small>`}</div>`).join('')}</div>
  ${done ? `<p class="say good">Open.${l.owner && !ONE ? ' What was inside lies on your desk.' : ''}</p>` : `${any ? `<button class="btn main" id="try${l.id}" data-a="try" data-l="${l.id}">Try the lock</button>` : ''}<p class="say ${last?.near ? 'near' : ''}">${last ? `${[...last.c].join(' ')}: ${esc(last.msg)}` : l.owner || ONE ? '' : 'Each of you turns one ring. Anyone may try the lock.'}</p>`}</div>`;
}
function drawLocks() {
  const st = C.stages[R.stage]; if (!st) { put('locks', C.verdict ? accuseHTML() : ''); put('hints', ''); return }
  const shared = st.locks.filter(l => !l.owner), boxes = st.locks.filter(l => l.owner);
  put('locks', shared.map(lockHTML).join('') + (boxes.length ? `<h2>${esc(st.shortName || st.name)}</h2>${st.boxNote === '' ? '' : `<p>${esc(st.boxNote || 'Each of you has a locked box. The number for it is not on your own desk.')}</p>`}<ul class="status">${boxes.map(l => `<li class="seat-${l.owner}"><b>${esc(l.name)}</b> ${seatName(l.owner)}<em>${R.solved[l.id] ? 'open' : 'locked'}</em></li>`).join('')}</ul>` : ''));
  boxes.forEach(l => put('box-' + l.id, lockHTML(l)));
  const open = st.locks.filter(l => !R.solved[l.id]), stuck = R.begun && S.now() - R.last > 8 * 60000;
  put('hints', `<h2>Hints</h2><p>${stuck ? '<b>You have been at this for a while. A hint is no disgrace.</b>' : ONE ? 'Three hints for each lock, and then the answer.' : 'Everybody sees a hint when one of you opens it.'}</p>` + st.locks.filter(l => open.includes(l) || R.hints[l.id]).map(l => {
    const n = R.hints[l.id] || 0, x = X.locks[l.id], ask = ui.confirm === l.id, label = n < 3 ? `Hint ${n + 1} of 3` : 'Solution';
    return `<div class="hint"><h3>${esc(l.name)}</h3>${x.hints.slice(0, n).map((h, i) => `<p><b>${i + 1}.</b> ${esc(h)}</p>`).join('')}${n > 3 ? `<p><b>Solution.</b> ${esc(x.solution)}</p>` : ''}${R.solved[l.id] || n > 3 ? '' : `<button class="btn" id="h${l.id}" data-a="hint" data-l="${l.id}">${ask ? `Yes, show ${n < 3 ? 'it' : 'the solution'} to everyone` : label}</button>`}</div>`;
  }).join(''));
}
function drawFile() {
  const facts = C.stages.slice(0, R.stage).map((_, i) => X.stages?.[C.stages[i + 1]?.id || 'end']?.fact).filter(Boolean)
    .concat(C.stages.flatMap(st => st.locks).filter(l => R.solved[l.id]).sort((a, b) => R.solved[a.id].at - R.solved[b.id].at).map(l => X.locks[l.id]?.fact).filter(Boolean));
  put('file', C.verdict ? `<h2>Case file</h2>${facts.length ? `<ul>${facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : '<p>Nothing is certain yet.</p>'}` : '');
  put('notes', R.notes.map(n => `<li class="seat-${n.s}"><span>${esc(n.text)}</span><button data-a="unnote" data-i="${n.i}" aria-label="Remove this note">×</button></li>`).join(''));
}

/* ---------- the dial on the table ---------- */
const where = w => +(S.live['w_' + w.replace(' ', '')] || 0), WISH = Object.values(GAME.wishes || {}).flat(), owns = (s, w) => GAME.wishes?.[s]?.includes(w);
function drawTable() {
  const st = C.stages[R.stage], sh = shown().map(anyItem).filter(Boolean);
  put('onthetable', !sh.length ? '' : `<section class="tabletop"><h2>On the table<small>All three of you see these</small></h2><div class="sheets">${sh.map(i => sheet(i, true)).join('')}</div></section>`);
  if (st?.table?.kind === 'strips') return drawStrips(st.table);
  if (st?.table?.kind === 'overlay') return drawOverlay(st.table);
  if (!st?.dial) return put('table', '');
  const num = seat === 'B', mine = num ? [] : GAME.wishes[seat];
  put('table', `<section class="tabletop"><h2>The dial, on the table<small>Everyone sees it</small></h2><p>${num ? 'You see the numbers. The other two do not. They can lay the words, you cannot. Guide them.' : 'Lay your four words: choose one, then choose a place. Your colleague lays the other four. Only the bell room sees the numbers.'}</p><div class="dialbox"><div class="dial">
  ${Array.from({ length: 8 }, (_, k) => { const p = k + 1, a = k * Math.PI / 4, w = WISH.find(x => where(x) === p), own = w && !num && owns(seat, w); return `<button id="p${p}" data-a="place" data-p="${p}" class="slot ${w ? 'seat-' + (owns('F', w) ? 'F' : 'T') : ''}" style="left:${(50 + 39 * Math.sin(a)).toFixed(1)}%;top:${(50 - 39 * Math.cos(a)).toFixed(1)}%" ${num || (w && !own && !ui.pick) ? 'disabled' : ''} aria-label="Place${num ? ' ' + p : ''}: ${w || 'empty'}">${num ? `<i>${p}</i>` : ''}${w || (num ? '' : '·')}</button>` }).join('')}<span class="hub">clockwise ↻</span></div>
  ${num ? '' : `<div class="chips">${mine.map(w => `<button id="w${w.replace(' ', '')}" data-a="pick" data-w="${w}" aria-pressed="${ui.pick === w}">${w}${where(w) ? '<small>laid</small>' : ''}</button>`).join('')}<button class="btn" id="spin" data-a="spin">Turn the whole plate one place ↻</button></div>`}</div></section>`);
}

function drawStrips(t) {
  const at = i => +(S.live['pc_' + i] || 0), tray = t.pieces.map((p, i) => i).filter(i => !at(i));
  const slot = k => { const i = t.pieces.findIndex((p, j) => at(j) === k); return `<button class="slot2 ${i < 0 ? 'empty' : ''}" id="sl${k}" data-a="slot" data-k="${k}" aria-label="Place ${k}${i < 0 ? ', empty' : ', filled'}">${i < 0 ? `<i>${k}</i>` : ART.piece(t, i)}</button>` };
  put('table', `<section class="tabletop"><h2>The sack from the waste baskets<small>${ONE ? 'On the table' : 'All three of you see this'}</small></h2><p>${esc(t.note)}</p>
  <div class="slots">${Array.from({ length: t.slots }, (_, k) => slot(k + 1)).join('')}</div>
  <h3>Still in the sack</h3><div class="slots tray">${tray.length ? tray.map(i => `<button class="slot2" id="pc${i}" data-a="piece" data-i="${i}" aria-pressed="${ui.piece === i}">${ART.piece(t, i)}</button>`).join('') : '<p>Nothing left in it.</p>'}</div></section>`);
}

const bare = kind => ART.draw({ kind, data: {} }).replace(/^<p>[\s\S]*?<\/p>/, '');
function drawOverlay(t) {
  const sc = +(S.live.ovs ?? 0), dx = +(S.live.ovx || 0), dy = +(S.live.ovy || 0);
  const arrow = [['x', -1, '←', 'left'], ['x', 1, '→', 'right'], ['y', -1, '↑', 'up'], ['y', 1, '↓', 'down']];
  put('table', `<section class="tabletop"><h2>${esc(t.title)}<small>${ONE ? 'On the table' : 'All three of you see this'}</small></h2><p>${esc(t.note)}</p>
  <div class="ovbox"><div class="ovinner">${bare(t.under)}<div class="ovtop" style="transform:translate(${dx}%,${dy}%) scale(${t.scales[sc]})">${bare(t.over)}</div></div></div>
  <div class="ovctl">${arrow.map(([k, d, l, w]) => `<button id="ov${k}${d > 0 ? 'p' : 'm'}" data-a="ov" data-k="${k}" data-d="${d}" aria-label="Move the chart ${w}">${l}</button>`).join('')}
  <button id="ovz" data-a="ov" data-k="z" data-d="0" aria-label="Put the chart back where it was">Back to the corner</button>
  <span>Scale:</span>${t.scales.map((v, i) => `<button id="ovs${i}" data-a="ovs" data-i="${i}" aria-pressed="${i === sc}" aria-label="Scale ${i + 1} of ${t.scales.length}">${i + 1}</button>`).join('')}
  <span class="soft">chart at ${dx}% across, ${dy}% down, scale ${sc + 1}</span></div></section>`);
}

/* ---------- verdict ---------- */
const V = () => C.verdict, suspect = id => V().suspects.find(s => s.id === id);
const ANS = () => X.verdict.answers || [{ who: X.verdict.who, proofs: X.verdict.proofs, right: X.verdict.right, wrong: X.verdict.wrong }];
function drawVerdict() {
  if (R.verdict) return drawEnd();
  ui.tab ??= 'F';
  put('desk', `<h2>${V().name}<small>All papers are on the table now</small></h2><p class="lead">${V().ask}</p><div class="people">${V().suspects.map(s => `<article><h3>${s.name}</h3><p class="soft">${V().roomWord || 'Room'} ${s.room}, ${s.job}</p><p>“${s.says}”</p></article>`).join('')}</div><p>${V().note}</p>
  ${ONE ? '' : `<div class="tabs" role="tablist">${SEATS.map(s => `<button role="tab" id="tab${s}" data-a="tab" data-s="${s}" aria-selected="${s === ui.tab}">${seatName(s)}</button>`).join('')}</div>`}<div class="sheets">${itemsAt(ui.tab, C.stages.length - 1).filter(i => i.kind !== 'lock' && !['tariff', 'rack', 'plate', 'bells', 'hofer', 'code', 'alphabet'].includes(i.id)).map(i => sheet(i, true)).join('')}</div>`);
}
const QS = () => V().q || [{ k: '', legend: 'Who took the star?', proof: 'Which paper proves that this person lied?' }];
const full = v => QS().every(q => v?.['who' + q.k] && v?.['proof' + q.k]);
const form = (id, v) => QS().map(q => `<fieldset><legend>${esc(q.legend)}</legend>${V().suspects.map(s => `<label class="opt"><input type="radio" name="${id + q.k}" id="${id}${q.k}${s.id}" value="${s.id}" ${v['who' + q.k] === s.id ? 'checked' : ''}> ${s.name}</label>`).join('')}</fieldset><label for="${id}p${q.k}">${esc(q.proof)}</label><select id="${id}p${q.k}"><option value="">Choose a paper</option>${Object.entries(V().proofs).map(([k, n]) => `<option value="${k}" ${v['proof' + q.k] === k ? 'selected' : ''}>${n}</option>`).join('')}</select>`).join('');
const joint = s => { const v = {}; (S.live['j_' + s] || '').split('~').forEach((part, i) => { const q = QS()[i]; if (!q) return; const [who, proof] = part.split('|'); v['who' + q.k] = who || ''; v['proof' + q.k] = proof || '' }); return v };
const jointText = v => QS().map(q => (v['who' + q.k] || '') + '|' + (v['proof' + q.k] || '')).join('~');
const names = v => QS().map(q => v['who' + q.k] ? suspect(v['who' + q.k]).name : 'undecided').join(' and ');
function accuseHTML() {
  if (R.verdict) return '';
  const voters = solo ? [seat0()] : SEATS, me = solo ? seat0() : seat, sealed = voters.filter(s => R.seals[s]);
  if (ONE) return `<h2>Your answer</h2><p>One name, and the paper that catches whoever it is. You have one go at it.</p>${form('mine', ui.mine || {})}<button class="btn main" id="final" data-a="final" ${full(ui.mine) ? '' : 'disabled'}>This is my answer</button>`;
  if (!R.seals[me]) return `<h2>Your own accusation</h2><p>First decide alone, without telling the others. It stays sealed until the end.</p>${form('mine', ui.mine || {})}<button class="btn main" id="sealit" data-a="seal" ${full(ui.mine) ? '' : 'disabled'}>Seal it</button>`;
  if (sealed.length < voters.length) return `<h2>Sealed</h2><p>Waiting for ${voters.filter(s => !R.seals[s]).map(s => seatName(s).toLowerCase()).join(' and ')}.</p>`;
  const all = voters.map(joint), same = all.every(j => full(j) && jointText(j) === jointText(all[0]));
  return `<h2>Your joint answer</h2><p>${solo ? 'Now give Madame Carrel your answer. You have one chance.' : 'Now talk. Madame Carrel accepts one name, and only if all three of you agree. You have one chance.'}</p>${form('ours', joint(me))}<ul class="status">${voters.map(s => { const j = joint(s); return `<li class="seat-${s}"><b>${seatName(s)}</b> ${esc(names(j))}<em>${QS().map(q => j['proof' + q.k] ? V().proofs[j['proof' + q.k]] : '').filter(Boolean).join(', ')}</em></li>` }).join('')}</ul><button class="btn main" id="final" data-a="final" ${same ? '' : 'disabled'}>${same ? 'This is our answer' : solo ? 'Choose a name and a paper' : 'You do not agree yet'}</button>`;
}
const seat0 = () => SEATS[0];
function report() {
  const v = X.verdict, hints = Object.entries(R.hints), L = [`Test report: ${C.title}`, `Total time: ${dur((R.verdict?.at || S.now()) - R.begun)}`];
  C.stages.forEach((st, i) => { L.push(`${st.name}: ${dur((R.stageAt[i + 1] || S.now()) - R.stageAt[i])}`); st.locks.forEach(l => L.push(`  ${l.name}: wrong tries ${R.tries.filter(t => t.l === l.id && !t.ok).length}, hints ${R.hints[l.id] || 0}`)) });
  L.push(`Verdict: ${dur(R.verdict.at - R.stageAt.at(-1))}, ` + ANS().map((a, i) => `${R.verdict['who' + QS()[i].k] === a.who ? 'right' : 'wrong'} person, ${a.proofs.includes(R.verdict['proof' + QS()[i].k]) ? 'right' : 'wrong'} proof`).join('; '), `Sealed alone and right: ${Object.values(R.seals).filter(s => s.who === ANS()[0].who).length} of ${Object.keys(R.seals).length}`);
  Object.values(R.surveys).forEach(s => L.push(`${seatName(s.s)}: difficulty ${s.hard}/5, waiting ${s.wait}, best ${s.best}, weakest ${s.worst}${s.text ? `, says: ${s.text}` : ''}`)); return L.join('\n');
}
function drawEnd() {
  const v = X.verdict, A = ANS(), ok = A.map((a, i) => R.verdict['who' + QS()[i].k] === a.who), proofs = A.every((a, i) => a.proofs.includes(R.verdict['proof' + QS()[i].k]));
  const right = ok[0], hints = Object.values(R.hints).reduce((a, b) => a + b, 0);
  const stars = (right ? 3 : 0) + ok.slice(1).filter(Boolean).length + (right && proofs ? 1 : 0) + (A.length === 1 && right && hints <= 3 ? 1 : 0);
  const parts = C.stages.map(s => s.name).concat('The verdict'), sel = (id, lab, o) => `<label for="${id}">${lab}</label><select id="${id}">${o.map(([a, b]) => `<option value="${a}">${b}</option>`).join('')}</select>`;
  put('desk', `<section class="end">${A.map((a, i) => `<h2>${esc(ok[i] ? a.right : a.wrong)}</h2>`).join('')}<p class="stars" aria-label="${stars} of 5 stars">${'★'.repeat(stars)}<span>${'★'.repeat(5 - stars)}</span></p>${v.story.map(p => `<p>${esc(p)}</p>`).join('')}
  <h3>And the other five?</h3><ul>${v.others.map(([n, t]) => `<li><b>${n}</b> ${esc(t)}</li>`).join('')}</ul>
  ${Object.keys(R.seals).length ? `<h3>Your sealed accusations</h3><ul>${Object.values(R.seals).map(s => `<li><b>${esc(solo ? 'You' : S.seats[s.s]?.name || seatName(s.s))}</b> named ${esc(names(s))}${s.who === A[0].who ? (solo ? ', and were right.' : ', and was right.') : '.'}</li>`).join('')}</ul>` : ''}
  <p>${dur(R.verdict.at - R.begun)}, ${hints} ${hints === 1 ? 'hint' : 'hints'}, ${(n => n + (n === 1 ? ' wrong try' : ' wrong tries'))(R.tries.filter(t => !t.ok).length)}.</p><p class="lead">${esc(v.teaser)}</p></section>`);
  put('locks', ''); $('#main').className = 'ended';
  if (!$('#survey')) put('table', `<section class="survey"><h2>How was it?</h2>${R.surveys[seat] ? '<p>Thank you. Your answers are in the report.</p>' : `<form id="survey">${sel('sv-hard', 'How difficult was it?', [[1, '1, far too easy'], [2, '2, a little easy'], [3, '3, just right'], [4, '4, a little hard'], [5, '5, far too hard']])}${sel('sv-wait', 'How often did you sit and wait?', [['never', 'Never'], ['sometimes', 'Sometimes'], ['often', 'Often']])}${sel('sv-best', 'Best part', parts.map(p => [p, p]))}${sel('sv-worst', 'Weakest part', parts.map(p => [p, p]))}<label for="sv-text">Anything else?</label><textarea id="sv-text" rows="3" maxlength="600"></textarea><button class="btn main">Send my answers</button></form>`}</section>`);
  else if (R.surveys[seat]) put('table', '<section class="survey"><h2>How was it?</h2><p>Thank you. Your answers are in the report.</p></section>');
  put('hints', `<h2>Test report</h2><p>${ONE ? 'Your times, tries and answers, to make the next one better.' : 'Times, tries and answers from all of you, to improve the real case.'}</p><button class="btn" data-a="report" id="rep">Copy the report</button><textarea id="reptext" readonly rows="6" aria-label="Report text">${esc(report())}</textarea>`);
  const f = $('#survey'); if (f) f.onsubmit = e => { e.preventDefault(); send({ t: 'survey', s: seat, hard: +$('#sv-hard').value, wait: $('#sv-wait').value, best: $('#sv-best').value, worst: $('#sv-worst').value, text: $('#sv-text').value.trim() }) };
}
const copy = async (t, el) => { try { await navigator.clipboard.writeText(t); toast('Copied.') } catch { el?.focus(); el?.select?.(); toast('Press Ctrl+C or Cmd+C to copy.') } };

/* ---------- refresh ---------- */
function update() {
  if (!S) return; R = reduce();
  if (ui.view === 'seats') { if (R.begun && seat) return play(); return drawSeats() }
  if (ui.view !== 'play') return;
  const end = R.stage >= C.stages.length;
  put('line', S.connected && !S.error ? '' : `<p class="lost">${S.error ? 'The game server refused the connection: ' + esc(S.error) : 'Connection lost. Trying again. Nothing is lost.'}</p>`);
  const st0 = C.stages[R.stage], open0 = st0 && st0.locks.filter(l => !R.solved[l.id]).length;
  put('where', end ? (R.verdict ? 'The end' : C.verdict ? 'The verdict' : 'Done') : st0.locks.length > 2 ? `${st0.name} — ${st0.locks.length - open0} of ${st0.locks.length} open` : `${st0.name}, part ${R.stage + 1} of ${C.stages.length + (C.verdict ? 1 : 0)}`);
  put('who', ONE ? '' : SEATS.map(s => solo ? `<button id="sw${s}" data-a="seat" data-s="${s}" class="seat-${s}" aria-pressed="${s === seat}">${seatName(s)}</button>` : `<span class="seat-${s} ${S.seats[s]?.on ? 'on' : ''}"><b>${esc(S.seats[s]?.name || '')}</b> ${seatName(s)}${S.seats[s]?.on ? '' : ', away'}</span>`).join(''));
  put('clock', `${mins((R.verdict?.at || S.now()) - R.begun)} min`);
  drawDesk(); drawTable2(end); drawLocks2(end); drawFile(); turnPlate();
  R.tries.slice(ui.said).forEach(t => { if (t.ok) { strike(660, 1.2, 0, .18); strike(990, 1.4, .16, .18) } if (t.s !== seat) toast(`${seatName(t.s)} tried ${[...t.c].join(' ')}: ${t.msg}`) }); ui.said = R.tries.length;
  story(end);
}
function drawTable2(end) { if (!end) drawTable(); else if (!R.verdict) { put('table', ''); put('onthetable', '') } }
function drawLocks2(end) { if (!(end && R.verdict)) drawLocks() }
function story(end) {
  const seen = store.get(seenKey()); if (seen === null || $('#card').open || +seen >= R.stage) return;
  const n = R.stage, done = () => { store.set(seenKey(), String(n)); update() };
  if (end && !C.verdict) return card('The safe opens', X.after.map(esc), 'Back to the start', () => { done(); location.href = location.pathname });
  const s = X.stages[end ? (X.stages.end ? 'end' : 's5') : C.stages[n].id], fresh = end ? [] : (C.stages[n].items[seat] || []).filter(i => !i.after && i.kind !== 'lock').map(i => i.name);
  if (!s) return done();
  scrollTo(0, 0); card(s.title, s.text.map(esc).concat(fresh.length ? [`<b>New on your desk:</b> ${fresh.join(', ')}.`] : []), 'Go on', done);
}
const turnPlate = () => { const p = $('#plate'), k = $('#sketch'); if (p) p.style.transform = `rotate(${(ui.turn || 0) * 90}deg)`; if (k) k.style.transform = `rotate(${(ui.sketch || 0) * 90}deg)` };
let ringing = 0;
function ringBells(slow) {
  const my = ++ringing, a = audio(); let t = 150; const at = (ms, f) => setTimeout(() => my === ringing && $('#bells') && f(), ms);
  GAME.bellCode.split(' ').forEach((g, i) => { at(t, () => $('#group').textContent = ['First', 'Second', 'Third'][i] + ' group'); t += 500; for (const c of g) { const b = c === '.' ? 0 : 1; at(t, () => { strike(b ? 330 : 1175, b ? 1.1 : .7); const el = $('#bell' + b); el.classList.remove('hit'); void el.getBoundingClientRect(); el.classList.add('hit') }); t += 620 * slow } t += 900 * slow });
  at(t, () => $('#group').textContent = 'That was all.');
}

/* ---------- clicks ---------- */
const ACT = {
  seat: d => { seat = d.s; ui.pick = null; update() }, tab: d => { ui.tab = d.s; update() },
  'ring+': d => turn(d, 1), 'ring-': d => turn(d, 9),
  try: d => send({ t: 'try', l: d.l, c: [0, 1, 2].map(i => S.live[`r_${d.l}_${i}`] ?? 0).join(''), s: seat }),
  hint: d => { if (ui.confirm !== d.l) { ui.confirm = d.l; return update() } ui.confirm = null; send({ t: 'hint', l: d.l, n: (R.hints[d.l] || 0) + 1, s: seat }) },
  unnote: d => send({ t: 'unnote', i: +d.i }), turn: () => { ui.turn = (ui.turn || 0) + 1; turnPlate() }, quarter: () => { ui.sketch = (ui.sketch || 0) + 1; turnPlate() }, ring: d => ringBells(+d.v),
  pick: d => { ui.pick = ui.pick === d.w ? null : d.w; update() },
  ov: d => { if (d.k === 'z') { S.set('ovx', 0); return S.set('ovy', 0) } const k = 'ov' + d.k; S.set(k, Math.max(-20, Math.min(40, +(S.live[k] || 0) + +d.d))) },
  ovs: d => S.set('ovs', +d.i),
  piece: d => { ui.piece = ui.piece === +d.i ? null : +d.i; update() },
  slot: d => { const t = C.stages[R.stage].table, k = +d.k, held = t.pieces.findIndex((p, j) => +(S.live['pc_' + j] || 0) === k);
    if (ui.piece == null) { if (held >= 0) S.set('pc_' + held, 0); return } if (held >= 0) S.set('pc_' + held, 0); const i = ui.piece; ui.piece = null; S.set('pc_' + i, k) },
  show: d => { const l = shown(), i = l.indexOf(d.id); i < 0 ? l.push(d.id) : l.splice(i, 1); S.set('show', l.join(',')) },
  place: d => { const p = +d.p, w = WISH.find(x => where(x) === p), key = x => 'w_' + x.replace(' ', '');
    if (!ui.pick) { if (w && owns(seat, w)) S.set(key(w), 0); return } if (w && !owns(seat, w)) return toast('Your colleague’s word lies there. Ask them to move it.');
    const from = where(ui.pick), x = ui.pick; ui.pick = null; if (w && w !== x) S.set(key(w), from); S.set(key(x), p) },
  spin: () => WISH.forEach(w => where(w) && S.set('w_' + w.replace(' ', ''), where(w) % 8 + 1)),
  seal: () => send({ t: 'seal', s: solo ? seat0() : seat, ...ui.mine }), final: () => send({ t: 'verdict', ...(ONE ? ui.mine : joint(solo ? seat0() : seat)), s: seat }),
  play: (d, b) => { const S2 = globalThis.SOUND; if (!S2) return; b.classList.contains('playing') ? S2.stop() : S2.play(d.s, b) },
  report: () => copy($('#reptext').value, $('#reptext'))
};
const turn = (d, by) => S.set(`r_${d.l}_${d.i}`, (+(S.live[`r_${d.l}_${d.i}`] ?? 0) + by) % 10);
addEventListener('click', e => { const b = e.target.closest?.('[data-a]'); if (b && !b.disabled && S) { if (b.dataset.a !== 'hint') ui.confirm = null; ACT[b.dataset.a]?.(b.dataset, b) } });
addEventListener('change', e => { const m = e.target.id?.match(/^(mine|ours)/)?.[1]; if (!m) return; const v = {}; QS().forEach(q => { v['who' + q.k] = $(`input[name=${m + q.k}]:checked`)?.value || ''; v['proof' + q.k] = $(`#${m}p${q.k}`).value }); if (m === 'mine') { ui.mine = v; update() } else S.set('j_' + (solo ? seat0() : seat), jointText(v)) });
setInterval(() => S && ui.view === 'play' && !R.verdict && update(), 20000);

const room = q.get('room'); room ? enter(q.get('mode') === 'online' ? 'online' : 'local', room.replace(/[^a-z0-9-]/g, ''), q.get('case')) : lobby();
}
