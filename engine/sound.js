/* Sound for the games. Everything is synthesised here and nothing is fetched:
   a source, a filter, two ears. The whole bus runs through a telephone band,
   because in 1898 that is what a wire did to a voice. */
globalThis.SOUND = (() => {
  let AC = null, live = [], onend = null;
  const ctx = () => { try { AC ??= new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); return AC } catch { return null } };

  /* a telephone line: 300 to 3400 cycles, and the hiss of carbon */
  function wire(a, dest) {
    const hp = a.createBiquadFilter(), lp = a.createBiquadFilter(), g = a.createGain();
    hp.type = 'highpass'; hp.frequency.value = 300; lp.type = 'lowpass'; lp.frequency.value = 3400; g.gain.value = .9;
    hp.connect(lp).connect(g).connect(dest); return hp;
  }
  function noise(a, len) {
    const b = a.createBuffer(1, Math.ceil(a.sampleRate * len), a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = a.createBufferSource(); s.buffer = b; return s;
  }
  const panner = (a, p) => { const n = a.createStereoPanner(); n.pan.value = Math.max(-1, Math.min(1, p || 0)); return n };
  const env = (a, t, att, hold, rel, v) => { const g = a.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + att);
    g.gain.setValueAtTime(v, t + att + hold); g.gain.exponentialRampToValueAtTime(.0001, t + att + hold + rel); return g };

  /* a sung vowel: a reed, three formants, and a singer's own vibrato.
     The two singers of this house differ in their formants, which is why one ear can tell them apart. */
  const THROAT = { dark: { f: [420, 1080, 2500], q: 9, vib: 5.1, dep: .012, saw: 'sawtooth' },
                   bright: { f: [540, 1620, 2900], q: 12, vib: 6.9, dep: .022, saw: 'sawtooth' } };
  const KIND = {
    voice(a, out, e, t) {
      const th = THROAT[e.who] || THROAT.dark, o = a.createOscillator(), lfo = a.createOscillator(), dep = a.createGain();
      o.type = th.saw; o.frequency.value = e.f; lfo.frequency.value = th.vib; dep.gain.value = e.f * th.dep;
      lfo.connect(dep).connect(o.frequency);
      const g = env(a, t, .06, Math.max(0, e.d - .22), .18, (e.v ?? .5) * .5), p = panner(a, e.pan);
      th.f.forEach((f, i) => { const bp = a.createBiquadFilter(), fg = a.createGain();
        bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = th.q; fg.gain.value = [1, .55, .3][i];
        o.connect(bp).connect(fg).connect(g) });
      g.connect(p).connect(out); o.start(t); lfo.start(t); o.stop(t + e.d + .4); lfo.stop(t + e.d + .4);
    },
    orch(a, out, e, t) { const g = env(a, t, .25, Math.max(0, e.d - .6), .4, (e.v ?? .3) * .22), p = panner(a, e.pan);
      (e.ch || [196, 247, 294]).forEach((f, i) => { const o = a.createOscillator(); o.type = i % 2 ? 'triangle' : 'sawtooth';
        o.frequency.value = f; o.detune.value = (i - 1) * 6; o.connect(g); o.start(t); o.stop(t + e.d + .5) });
      g.connect(p).connect(out) },
    bell(a, out, e, t) { const p = panner(a, e.pan);
      [1, 2.76, 5.4].forEach((m, i) => { const o = a.createOscillator(), g = a.createGain();
        o.frequency.value = (e.f || 880) * m; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime((e.v ?? .4) / (i * 2 + 1), t + .004);
        g.gain.exponentialRampToValueAtTime(.0001, t + (e.d || 1.2) / (i + 1)); o.connect(g).connect(p); o.start(t); o.stop(t + (e.d || 1.2) + .2) });
      p.connect(out) },
    crowd(a, out, e, t) { const d = e.d || 3, s = noise(a, d), bp = a.createBiquadFilter(), g = a.createGain(), p = panner(a, e.pan);
      bp.type = 'bandpass'; bp.frequency.value = 1500; bp.Q.value = .6;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime((e.v ?? .3) * .5, t + .5);
      for (let k = 1; k < d * 6; k++) g.gain.linearRampToValueAtTime((e.v ?? .3) * (.3 + Math.random() * .3), t + k / 6);
      g.gain.exponentialRampToValueAtTime(.0001, t + d);
      s.connect(bp).connect(g).connect(p).connect(out); s.start(t); s.stop(t + d) },
    door(a, out, e, t) { const s = noise(a, .5), lp = a.createBiquadFilter(), g = env(a, t, .004, .02, .3, (e.v ?? .5) * .6), p = panner(a, e.pan);
      lp.type = 'lowpass'; lp.frequency.value = 900; s.connect(lp).connect(g).connect(p).connect(out); s.start(t); s.stop(t + .6) },
    clash(a, out, e, t) { const p = panner(a, e.pan);
      [2100, 3050].forEach((f, i) => { const s = noise(a, .4), bp = a.createBiquadFilter(), g = env(a, t + i * .14, .002, .01, .25, (e.v ?? .4) * .5);
        bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 7; s.connect(bp).connect(g).connect(p); s.start(t + i * .14); s.stop(t + i * .14 + .5) });
      p.connect(out) },
    steps(a, out, e, t) { const p = panner(a, e.pan);
      for (let k = 0; k < (e.n || 4); k++) { const s = noise(a, .2), lp = a.createBiquadFilter(), g = env(a, t + k * .42, .003, .01, .12, (e.v ?? .3) * .4);
        lp.type = 'lowpass'; lp.frequency.value = 1400; s.connect(lp).connect(g).connect(p); s.start(t + k * .42); s.stop(t + k * .42 + .3) }
      p.connect(out) },
    hiss(a, out, e, t) { const d = e.d || 2, s = noise(a, d), bp = a.createBiquadFilter(), g = env(a, t, .2, d - .5, .3, (e.v ?? .08));
      bp.type = 'bandpass'; bp.frequency.value = 1800; bp.Q.value = .4; s.connect(bp).connect(g).connect(panner(a, e.pan)).connect(out); s.start(t); s.stop(t + d + .1) }
  };

  /* build a score on any context: the live one to listen, an offline one to measure */
  function build(a, dest, score, t0) {
    const out = wire(a, dest);
    (score.events || []).forEach(e => { const f = KIND[e.k]; if (f) f(a, out, e, t0 + (e.t || 0)) });
    return out;
  }
  return {
    build,
    has: id => !!(globalThis.GAME?.sounds || {})[id],
    stop() { live.forEach(n => { try { n.disconnect() } catch {} }); live = []; if (onend) { clearTimeout(onend); onend = null }
      document.querySelectorAll('[data-a="play"].playing').forEach(b => { b.classList.remove('playing'); b.textContent = b.dataset.lab || 'Listen' }) },
    play(id, btn) {
      const score = (globalThis.GAME?.sounds || {})[id]; if (!score) return;
      const a = ctx(); if (!a) return; this.stop();
      const g = a.createGain(); g.gain.value = 1; g.connect(a.destination); live = [g];
      build(a, g, score, a.currentTime + .08);
      if (btn) { btn.dataset.lab = btn.dataset.lab || btn.textContent; btn.classList.add('playing'); btn.textContent = 'Stop' }
      onend = setTimeout(() => SOUND.stop(), (score.len || 10) * 1000 + 600);
    }
  };
})();
