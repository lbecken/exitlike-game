/* Keeps the three screens in step. Two versions with the same interface:
   local  = several windows on one computer (or one window, reviewing alone)
   online = Firebase Realtime Database, set up in config.js
   The game is an ordered list of events plus a few live values, so a reopened tab simply reads everything again. */
{
const store = { get(k) { try { return localStorage.getItem(k) } catch { return this.m?.[k] ?? null } }, set(k, v) { try { localStorage.setItem(k, v) } catch { (this.m ??= {})[k] = v } } };
const uid = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');
let me = store.get('altenfels-me'); if (!me) store.set('altenfels-me', me = uid(12));

function local(room) {
  const key = 'altenfels-room-' + room, tab = uid(8), subs = []; let bc = null;
  try { bc = new BroadcastChannel(key) } catch {}
  let mem = { log: [], live: {}, seats: {} };
  const read = () => { const s = store.get(key); if (s) mem = JSON.parse(s); return mem };
  const write = f => { read(); f(mem); store.set(key, JSON.stringify(mem)); bc?.postMessage(1); S.sync() };
  const S = {
    mode: 'local', room, log: [], live: {}, seats: {}, connected: true, now: () => Date.now(),
    sync() { read(); S.log = mem.log; S.live = mem.live; S.seats = Object.fromEntries(Object.entries(mem.seats).map(([k, v]) => [k, { name: v.name, client: v.client, on: Date.now() - v.t < 75000 }])); subs.forEach(f => f()) },
    onChange: f => subs.push(f), push: async e => write(m => m.log.push(e)), set: async (k, v) => write(m => { m.live[k] = v }),
    async claim(seat, name) { let ok = false; write(m => { const s = m.seats[seat]; if (!s || s.client === tab || Date.now() - s.t > 75000) { m.seats[seat] = { name, client: tab, t: Date.now() }; ok = true } }); if (ok) { S.seat = seat; S.name = name } return ok },
    client: tab
  };
  if (bc) bc.onmessage = () => S.sync();
  addEventListener('storage', e => e.key === key && S.sync());
  setInterval(() => S.seat ? write(m => { m.seats[S.seat] = { name: S.name, client: tab, t: Date.now() } }) : S.sync(), 3000);
  addEventListener('pagehide', () => S.seat && write(m => { if (m.seats[S.seat]?.client === tab) m.seats[S.seat].t = 0 }));
  S.sync(); return S;
}

const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('Could not load ' + src)); document.head.append(s) });
async function online(room) {
  if (!globalThis.firebase) { await load('game/vendor/firebase-app-compat.js'); await load('game/vendor/firebase-database-compat.js') }
  if (!firebase.apps.length) { firebase.initializeApp(FIREBASE_CONFIG); if (globalThis.FIREBASE_EMULATOR) firebase.database().useEmulator('127.0.0.1', FIREBASE_EMULATOR) }
  const db = firebase.database(), ref = db.ref('rooms/' + room), subs = []; let offset = 0, first;
  const ready = new Promise((ok, no) => { first = ok; setTimeout(() => no(new Error('No answer from the game server. Check your connection and reload.')), 15000) });
  const S = {
    mode: 'online', room, client: me, log: [], live: {}, seats: {}, connected: false, now: () => Date.now() + offset,
    onChange: f => subs.push(f), push: e => ref.child('log').push(JSON.stringify(e)), set: (k, v) => ref.child('live/' + k).set(v),
    async claim(seat, name) {
      const r = await ref.child('seats/' + seat).transaction(s => !s || !s.on || s.client === me ? { name, client: me, on: true } : undefined);
      if (r.committed) { S.seat = seat; S.name = name; hold() } return r.committed;
    }
  };
  const hold = () => { const s = ref.child('seats/' + S.seat); s.onDisconnect().update({ on: false }).then(() => s.set({ name: S.name, client: me, on: true })) };
  const tell = () => subs.forEach(f => f());
  db.ref('.info/serverTimeOffset').on('value', s => offset = s.val() || 0);
  db.ref('.info/connected').on('value', s => { S.connected = !!s.val(); if (S.connected && S.seat) hold(); tell() });
  ref.on('value', s => { const v = s.val() || {}; S.log = Object.keys(v.log || {}).sort().map(k => JSON.parse(v.log[k])); S.live = v.live || {}; S.seats = v.seats || {}; first(); tell() }, e => { S.error = e.message; tell() });
  await ready; return S;
}
globalThis.SYNC = { store, newRoom: () => uid(24), canPlayOnline: () => !!globalThis.FIREBASE_CONFIG, open: (mode, room) => mode === 'online' ? online(room) : Promise.resolve(local(room)) };
}
