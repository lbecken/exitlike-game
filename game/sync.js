/* Keeps the three screens in step. Two versions with the same interface:
   local  = several windows on one computer (or one window, reviewing alone)
   online = Firebase Realtime Database, set up in config.js
   The game is an ordered list of events plus a few live values, so a reopened tab simply reads everything again. */
{
const store = {
  m: {},
  get(k) { try { return localStorage.getItem(k) } catch { return this.m[k] ?? null } },
  set(k, v) { try { localStorage.setItem(k, v) } catch { this.m[k] = v } },
  del(k) { try { localStorage.removeItem(k) } catch { delete this.m[k] } },
  keys(start) { let k; try { k = Object.keys(localStorage) } catch { k = Object.keys(this.m) } return k.filter(x => x.startsWith(start)).sort() }
};
const uid = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');
let me = store.get('altenfels-me'); if (!me) store.set('altenfels-me', me = uid(12));

/* Every event, ring and seat has its own entry, so three windows can write at the same moment without losing anything. */
function local(room) {
  const key = 'altenfels-room-' + room + '/', tab = uid(8), subs = []; let bc = null, n = 0;
  try { bc = new BroadcastChannel(key) } catch {}
  const all = kind => store.keys(key + kind + '/').map(k => [k.slice((key + kind).length + 1), JSON.parse(store.get(k) || 'null')]).filter(x => x[1] !== null);
  const write = (k, v) => { store.set(key + k, JSON.stringify(v)); bc?.postMessage(1); S.sync() };
  const S = {
    mode: 'local', room, log: [], live: {}, seats: {}, connected: true, now: () => Date.now(),
    sync() { S.log = all('log').map(x => x[1]); S.live = Object.fromEntries(all('live')); S.seats = Object.fromEntries(all('seat').map(([k, v]) => [k, { name: v.name, client: v.client, on: Date.now() - v.t < 75000 }])); subs.forEach(f => f()) },
    onChange: f => subs.push(f), push: async e => write(`log/${String(Date.now()).padStart(15, '0')}-${String(n++).padStart(5, '0')}-${tab}`, e), set: async (k, v) => write('live/' + k, v),
    async claim(seat, name) { const s = S.seats[seat]; if (s?.on && s.client !== tab) return false; S.seat = seat; S.name = name; here(); return true },
    client: tab
  };
  const here = (t = Date.now()) => write('seat/' + S.seat, { name: S.name, client: tab, t });
  if (bc) bc.onmessage = () => S.sync();
  addEventListener('storage', e => e.key?.startsWith(key) && S.sync());
  setInterval(() => S.seat ? here() : S.sync(), 3000);
  addEventListener('pagehide', () => S.seat && S.seats[S.seat]?.client === tab && here(0));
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
