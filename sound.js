// Les sons de l'île, fabriqués en direct (aucun enregistrement) : un fond par milieu (pluie et oiseaux à l'Est, vent
// sur les Tsingy et le Sud, cigales dans l'Allée), des grillons et des grenouilles la nuit, le chant de l'indri et un
// petit carillon pour chaque découverte. Discret par principe : tout reste sous les bruits de papier.
import { scheduleHarpPluck } from 'papercraft/lib/paper-music.js';

const R = Math.random;
const pick = (a) => a[Math.floor(R() * a.length)];

export class Ambience {
  constructor() { this.ctx = null; this.muted = false; this.mix = { region: null, night: false, overview: true }; this.timer = 0; this.nextIndri = 0; this.nextWhale = 0; }

  /** À appeler dans un geste (clic, touche) : les navigateurs ne jouent du son qu'après une action. */
  start() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      const c = this.ctx;
      this.master = c.createGain(); this.master.gain.value = this.muted ? 0 : 0.9;
      const comp = c.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4;
      this.master.connect(comp); comp.connect(c.destination);
      // un écho de forêt : retard filtré, un peu de rebond
      this.echo = c.createDelay(1.5); this.echo.delayTime.value = 0.42;
      const fb = c.createGain(); fb.gain.value = 0.32; const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800;
      this.echo.connect(lp); lp.connect(fb); fb.connect(this.echo); lp.connect(this.master);
      this.fx = c.createGain(); this.fx.connect(this.master); this.fx.connect(this.echo);
      this._beds();
      this.timer = setInterval(() => this._tick(), 220);
      this.nextIndri = c.currentTime + 12;
      this.set(this.mix);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  setMuted(m) {
    this.muted = m;
    if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.9, this.ctx.currentTime, 0.2);
  }

  /** region : 'est' | 'hautes' | 'tsingy' | 'baobabs' | 'sud' | 'lagon' | null (vue d'ensemble) ; night : booléen. */
  set(mix) {
    Object.assign(this.mix, mix);
    if (!this.ctx) return;
    const { region, night } = this.mix, far = !region, t = this.ctx.currentTime, k = far ? 0.45 : 1;
    const to = (g, v) => g.gain.setTargetAtTime(v * k, t, 1.2);
    to(this.rain, region === 'est' ? (night ? 0.09 : 0.12) : far ? 0.03 : 0);
    to(this.wind, region === 'est' ? 0.02 : region === 'lagon' ? 0.05 : region ? 0.11 : 0.07);
    to(this.surf, region === 'lagon' ? 0.16 : far ? 0.02 : 0);
    to(this.cicada, !night && (region === 'baobabs' || region === 'sud') ? 0.012 : !night && far ? 0.004 : 0);
    to(this.cricket, night ? 0.01 : 0);
  }

  // ---- les fonds continus ------------------------------------------------------------------------------------------
  _noise(sec = 4) {
    const c = this.ctx, b = c.createBuffer(1, c.sampleRate * sec, c.sampleRate), d = b.getChannelData(0);
    let p = 0; for (let i = 0; i < d.length; i++) { p = p * 0.82 + (R() * 2 - 1) * 0.18; d[i] = p * 3; }   // bruit adouci (rose-brun)
    const s = c.createBufferSource(); s.buffer = b; s.loop = true; s.start(); return s;
  }
  _beds() {
    const c = this.ctx;
    // pluie fine et feuillage : bruit passe-bande, avec un léger crépitement
    this.rain = c.createGain(); this.rain.gain.value = 0;
    const rb = c.createBiquadFilter(); rb.type = 'bandpass'; rb.frequency.value = 2400; rb.Q.value = 0.5;
    this._noise(5).connect(rb); rb.connect(this.rain); this.rain.connect(this.master);
    // vent : grave, qui souffle par rafales lentes
    this.wind = c.createGain(); this.wind.gain.value = 0;
    const wl = c.createBiquadFilter(); wl.type = 'lowpass'; wl.frequency.value = 420; wl.Q.value = 0.9;
    const gust = c.createGain(); gust.gain.value = 0.6;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.09; const lfoG = c.createGain(); lfoG.gain.value = 0.4; lfo.connect(lfoG); lfoG.connect(gust.gain); lfo.start();
    const wf = c.createOscillator(); wf.frequency.value = 0.05; const wfG = c.createGain(); wfG.gain.value = 160; wf.connect(wfG); wfG.connect(wl.frequency); wf.start();
    this._noise(6).connect(wl); wl.connect(gust); gust.connect(this.wind); this.wind.connect(this.master);
    // cigales : une note aiguë hachée très vite, qui ondule lentement
    this.cicada = c.createGain(); this.cicada.gain.value = 0;
    const co = c.createOscillator(); co.type = 'sawtooth'; co.frequency.value = 4700;
    const cf = c.createBiquadFilter(); cf.type = 'bandpass'; cf.frequency.value = 4900; cf.Q.value = 6;
    const am = c.createGain(); am.gain.value = 0;
    const chop = c.createOscillator(); chop.type = 'square'; chop.frequency.value = 38; const chopG = c.createGain(); chopG.gain.value = 0.5; chop.connect(chopG); chopG.connect(am.gain);
    const swell = c.createOscillator(); swell.frequency.value = 0.13; const swG = c.createGain(); swG.gain.value = 0.5; swell.connect(swG); swG.connect(am.gain);
    co.connect(cf); cf.connect(am); am.connect(this.cicada); this.cicada.connect(this.master); co.start(); chop.start(); swell.start();
    // grillons : un fond régulier de stridulations (le reste vient en notes ponctuelles)
    this.cricket = c.createGain(); this.cricket.gain.value = 0;
    const ko = c.createOscillator(); ko.frequency.value = 4300; const kam = c.createGain(); kam.gain.value = 0;
    const kp = c.createOscillator(); kp.type = 'square'; kp.frequency.value = 3.2; const kpG = c.createGain(); kpG.gain.value = 0.5; kp.connect(kpG); kpG.connect(kam.gain);
    ko.connect(kam); kam.connect(this.cricket); this.cricket.connect(this.master); ko.start(); kp.start();
    // ressac : bruit grave qui enfle et se retire au rythme lent des vagues
    this.surf = c.createGain(); this.surf.gain.value = 0;
    const sl = c.createBiquadFilter(); sl.type = 'lowpass'; sl.frequency.value = 900; sl.Q.value = 0.4;
    const swellG = c.createGain(); swellG.gain.value = 0.55;
    const sw = c.createOscillator(); sw.frequency.value = 0.11; const swA = c.createGain(); swA.gain.value = 0.45; sw.connect(swA); swA.connect(swellG.gain); sw.start();
    const swf = c.createGain(); swf.gain.value = 500; sw.connect(swf); swf.connect(sl.frequency);
    this._noise(7).connect(sl); sl.connect(swellG); swellG.connect(this.surf); this.surf.connect(this.master);
  }

  // ---- les événements ponctuels ------------------------------------------------------------------------------------
  _tick() {
    const c = this.ctx; if (!c || this.muted || c.state !== 'running') return;
    const { region, night } = this.mix, t = c.currentTime, far = !region;
    if (night) {
      if (R() < (far ? 0.05 : 0.12)) this._cricket(t + R() * 0.2, far ? 0.3 : 0.6);
      if ((region === 'est' || region === 'hautes' || (far && R() < 0.3)) && R() < 0.1) this._frog(t + R() * 0.2, far ? 0.3 : 0.7);
      if ((region === 'baobabs' || region === 'tsingy') && R() < 0.012) this._owl(t + 0.1);
    } else {
      if (region === 'est' && R() < 0.07) this._bird(t + R() * 0.2, 0.6);
      else if ((region === 'baobabs' || region === 'sud' || region === 'tsingy' || region === 'hautes') && R() < 0.035) this._bird(t + R() * 0.2, 0.4, true);
      else if (far && R() < 0.025) this._bird(t, 0.25);
      if (region === 'est' && t > this.nextIndri) { this.indri(0.45); this.nextIndri = t + 45 + R() * 40; }
      if (region === 'lagon' && R() < 0.02) this._gull(t + R() * 0.2);
    }
    if (region === 'lagon' && t > this.nextWhale) { if (this.nextWhale) this.whale(0.6); this.nextWhale = t + 25 + R() * 30; }
  }
  _env(g, t, a, peak, d) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  _voice(t, { f0, f1, dur, type = 'sine', vol = 0.05, pan = (R() - 0.5) * 1.2, echo = 0.4, attack = 0.01 }) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(), p = c.createStereoPanner();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    p.pan.value = Math.max(-1, Math.min(1, pan));
    this._env(g, t, attack, vol, dur);
    o.connect(g); g.connect(p); p.connect(this.master);
    if (echo) { const e = c.createGain(); e.gain.value = echo; p.connect(e); e.connect(this.echo); }
    o.start(t); o.stop(t + attack + dur + 0.05);
  }
  _bird(t, k, dry = false) {
    const n = 2 + Math.floor(R() * 4), base = dry ? 2200 + R() * 900 : 2600 + R() * 1800, pan = (R() - 0.5) * 1.6;
    for (let i = 0; i < n; i++) { const f = base * (1 + (R() - 0.5) * 0.25); this._voice(t + i * (0.11 + R() * 0.05), { f0: f, f1: f * (R() < 0.5 ? 1.35 : 0.72), dur: 0.07 + R() * 0.05, vol: 0.022 * k, pan }); }
  }
  _cricket(t, k) {
    const f = 3900 + R() * 900, pan = (R() - 0.5) * 1.6;
    for (let i = 0; i < 3; i++) this._voice(t + i * 0.055, { f0: f, f1: f * 0.98, dur: 0.035, vol: 0.016 * k, pan, echo: 0 });
  }
  _frog(t, k) {   // petit « plic » de rainette
    const f = 700 + R() * 500, pan = (R() - 0.5) * 1.6, n = 1 + Math.floor(R() * 3);
    for (let i = 0; i < n; i++) this._voice(t + i * 0.16, { f0: f * 1.25, f1: f, dur: 0.06, vol: 0.05 * k, pan, type: 'triangle', echo: 0.2 });
  }
  _gull(t) {      // mouette au loin : deux cris rauques qui retombent
    const pan = (R() - 0.5) * 1.6;
    for (let i = 0; i < 2; i++) this._voice(t + i * 0.32, { f0: 1500, f1: 900, dur: 0.22, vol: 0.018, pan, type: 'sawtooth', echo: 0.2, attack: 0.03 });
  }
  /** Le chant de la baleine à bosse : longues plaintes graves qui glissent, sous l'eau (très filtrées). */
  whale(level = 1) {
    const c = this.ctx; if (!c || this.muted) return;
    let t = c.currentTime + 0.2;
    for (let i = 0; i < 3; i++) {
      const f0 = 180 + R() * 220, f1 = f0 * (R() < 0.5 ? 1.8 : 0.5), dur = 1.4 + R() * 1.2;
      const o = c.createOscillator(), g = c.createGain(), lp = c.createBiquadFilter(), p = c.createStereoPanner();
      lp.type = 'lowpass'; lp.frequency.value = 700; o.type = 'sine'; p.pan.value = (R() - 0.5) * 0.8;
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.7); o.frequency.exponentialRampToValueAtTime(f0 * 0.9, t + dur);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.06 * level, t + 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(lp); lp.connect(p); p.connect(this.fx); o.start(t); o.stop(t + dur + 0.05);
      t += dur + 0.3 + R() * 0.6;
    }
  }
  _owl(t) {
    for (let i = 0; i < 2; i++) this._voice(t + i * 0.55, { f0: 420, f1: 360, dur: 0.38, vol: 0.035, pan: -0.4, type: 'sine', attack: 0.06, echo: 0.5 });
  }

  /**
   * Le chant de l'indri : de longs cris plaintifs qui montent puis glissent vers le grave, en phrases qui descendent,
   * à deux voix décalées (le couple chante ensemble), avec l'écho de la forêt.
   */
  indri(level = 1) {
    const c = this.ctx; if (!c || this.muted) return;
    const t0 = c.currentTime + 0.15;
    const voice = (start, pitch, pan, vol) => {
      let t = start;
      const notes = 7 + Math.floor(R() * 3);
      for (let i = 0; i < notes; i++) {
        const top = pitch * (1 - i * 0.055) * (1 + (R() - 0.5) * 0.04), dur = 0.75 + R() * 0.5;
        const o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), g2 = c.createGain(), p = c.createStereoPanner();
        const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
        const vib = c.createOscillator(), vg = c.createGain(); vib.frequency.value = 5.5 + R(); vg.gain.value = top * 0.012; vib.connect(vg); vg.connect(o.frequency); vg.connect(o2.frequency);
        o.type = 'sine'; o2.type = 'triangle';
        for (const [osc, m] of [[o, 1], [o2, 2]]) {
          osc.frequency.setValueAtTime(top * 0.72 * m, t);
          osc.frequency.linearRampToValueAtTime(top * m, t + dur * 0.28);          // le cri monte…
          osc.frequency.exponentialRampToValueAtTime(top * 0.45 * m, t + dur);      // …puis glisse vers le grave
        }
        g2.gain.value = 0.22;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.12); g.gain.setValueAtTime(vol, t + dur * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        p.pan.value = pan;
        o.connect(g); o2.connect(g2); g2.connect(g); g.connect(lp); lp.connect(p); p.connect(this.fx);
        for (const osc of [o, o2, vib]) { osc.start(t); osc.stop(t + dur + 0.05); }
        t += dur + 0.12 + R() * 0.15;
      }
    };
    voice(t0, 1150, -0.35, 0.07 * level);
    voice(t0 + 1.3 + R() * 0.5, 1020, 0.4, 0.05 * level);
  }

  /** Un petit carillon de harpe pour une découverte (plus riche pour une espèce cachée). */
  chime(rare = false) {
    const c = this.ctx; if (!c || this.muted) return;
    const t = c.currentTime + 0.05, notes = rare ? [72, 76, 79, 84, 88] : pick([[76, 79, 84], [74, 79, 83], [72, 76, 81]]);
    notes.forEach((m, i) => scheduleHarpPluck(c, this.master, m, t + i * (rare ? 0.11 : 0.13), { vel: 0.1, pan: (i / notes.length - 0.5) * 0.6 }));
  }
}
