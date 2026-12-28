// Alle Klänge werden live synthetisiert (keine Audiodateien, läuft offline)
import { rumble } from "../../../../public/games/turbo-kartel/pad-sound.js";
const SCALES = [[0, 3, 5, 7, 10], [0, 2, 3, 7, 8], [0, 2, 4, 7, 9]];
const ROOTS = [[45, 41, 48, 43], [40, 43, 38, 36], [43, 47, 40, 45]];
/** Fahrgeräusch wie im Auto: hauptsächlich tiefes Rollen, der Motor brummt nur weich darunter.
 *  base/step = Grundton im Stand und Anstieg in Hz, hum = Anteil Motor, roll = Anteil Rollen, tone = Helligkeit, knock = Tuckern */
const MOTORS = {
  sled: { base: 50, step: 26, hum: 0.07, roll: 0.75, tone: 210, knock: 0.05 },
  car: { base: 44, step: 34, hum: 0.09, roll: 1, tone: 190, knock: 0.12 },
  tractor: { base: 34, step: 18, hum: 0.14, roll: 0.9, tone: 170, knock: 0.5 },
};
/** Funken: warme Töne einer Fünftonleiter, einer je gesammeltem Funken */
const SPARK = [262, 294, 330, 392, 440];
const hz = (n) => 440 * 2 ** ((n - 69) / 12);

export class Sound {
  constructor() { this.muted = false; this.engines = new Map(); this.step = 0; this.mode = 0; this.intense = false; }

  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC());
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.5;
    const comp = ctx.createDynamicsCompressor();
    this.master.connect(comp).connect(ctx.destination);
    this.music = ctx.createGain();
    this.music.gain.value = 0.32;
    this.music.connect(this.master);
    const buf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.noise = buf;
    this.nextAt = ctx.currentTime + 0.1;
    setInterval(() => this.sequence(), 60);
  }

  toggle() {
    this.muted = !this.muted;
    this.start();
    if (this.master) this.master.gain.value = this.muted ? 0 : 0.5;
    return this.muted;
  }

  tone(freq, to, len, type = "square", vol = 0.2, at = this.ctx?.currentTime, out = this.master) {
    if (!this.ctx) return;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, at);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + len);
    g.gain.setValueAtTime(vol, at);
    g.gain.exponentialRampToValueAtTime(0.0008, at + len);
    o.connect(g).connect(out);
    o.start(at);
    o.stop(at + len + 0.02);
  }

  hiss(freq, len, vol, at = this.ctx?.currentTime, type = "bandpass", out = this.master) {
    if (!this.ctx) return;
    const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    s.buffer = this.noise;
    f.type = type;
    f.frequency.value = freq;
    g.gain.setValueAtTime(vol, at);
    g.gain.exponentialRampToValueAtTime(0.0008, at + len);
    s.connect(f).connect(g).connect(out);
    s.start(at, Math.random() * 0.5, len + 0.02);
  }

  /** Muhen: Sägezahn durch zwei Formanten, Tonhöhe steigt und fällt */
  moo(vol = 0.5) {
    const c = this.ctx, t = c.currentTime, len = 1.1 + Math.random() * 0.7, f0 = 95 + Math.random() * 45;
    const o = c.createOscillator(), g = c.createGain();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(f0 * 0.85, t);
    o.frequency.linearRampToValueAtTime(f0 * 1.2, t + len * 0.35);
    o.frequency.linearRampToValueAtTime(f0 * 0.8, t + len);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.2);
    g.gain.setValueAtTime(vol, t + len * 0.6);
    g.gain.linearRampToValueAtTime(0.001, t + len);
    for (const [from, to, q] of [[260, 620, 4], [700, 1050, 7]]) {
      const f = c.createBiquadFilter();
      f.type = "bandpass";
      f.Q.value = q;
      f.frequency.setValueAtTime(from, t);
      f.frequency.linearRampToValueAtTime(to, t + len * 0.5);
      o.connect(f).connect(g);
    }
    g.connect(this.master);
    o.start(t);
    o.stop(t + len + 0.02);
  }

  sequence() {
    const c = this.ctx;
    if (c.state !== "running") { this.nextAt = c.currentTime + 0.1; return; }
    if (this.farm && !this.muted && c.currentTime > (this.mooAt ??= c.currentTime + 2)) { this.moo(0.35 + Math.random() * 0.3); this.mooAt = c.currentTime + 4 + Math.random() * 8; }
    const len = 60 / (this.intense ? 138 : 104) / 4;
    while (this.nextAt < c.currentTime + 0.2) {
      const i = this.step++, at = this.nextAt, bar = Math.floor(i / 16), out = this.music;
      const root = ROOTS[this.mode][bar % 4], sc = SCALES[this.mode];
      if (i % 4 === 0) this.tone(150, 42, 0.16, "sine", this.intense ? 0.9 : 0.4, at, out);
      if (i % 8 === 4 && this.intense) this.hiss(1800, 0.14, 0.4, at, "bandpass", out);
      if (i % 2) this.hiss(8000, 0.04, 0.14, at, "highpass", out);
      if ([0, 3, 6, 8, 11, 14].includes(i % 16)) this.tone(hz(root - 12), hz(root - 12), len * 1.7, "sawtooth", 0.24, at, out);
      const walk = [0, 2, 4, 1, 3, 5, 2, 4][(i + bar * 3) % 8];
      if (i % 16 < 12 || bar % 2) this.tone(hz(root + 12 + sc[walk % 5] + (walk > 4 ? 12 : 0)), hz(root + 12 + sc[walk % 5]), len * 1.4, "triangle", 0.28, at, out);
      this.nextAt += len;
    }
  }

  get running() { return this.ctx?.state === "running"; }

  /** Fahrgeräusch je Mensch; etwa zehnmal pro Sekunde aufrufen */
  engine(id, speed, { boost, air, kind, active, count }) {
    if (!this.running) return;
    const c = this.ctx, { base, step, hum, roll, tone, knock } = MOTORS[kind];
    let e = this.engines.get(id);
    if (e && e.kind !== kind) { this.stopEngine(id); e = null; }
    if (!e) {
      if (!active) return;
      const main = c.createOscillator(), over = c.createOscillator(), beat = c.createOscillator(), road = c.createBufferSource();
      const depth = c.createGain(), pulse = c.createGain(), soft = c.createGain(), g = c.createGain(), f = c.createBiquadFilter(), rg = c.createGain();
      main.type = "triangle"; over.type = beat.type = "sine"; soft.gain.value = 0.5;
      depth.gain.value = knock * 0.5; pulse.gain.value = 1 - knock * 0.5; g.gain.value = rg.gain.value = 0;
      main.detune.value = (this.engines.size % 5) * 14; // mehrere Fahrer klingen leicht verschieden
      main.connect(pulse); over.connect(soft).connect(pulse); pulse.connect(g).connect(this.master);
      beat.connect(depth).connect(pulse.gain);
      road.buffer = (this.rumble ??= rumble(c)); road.loop = true; road.playbackRate.value = 0.94 + (this.engines.size % 4) * 0.04;
      f.type = "lowpass"; f.Q.value = 0.3;
      road.connect(f).connect(rg).connect(this.master);
      const all = [main, over, beat, road];
      for (const n of all) n.start();
      e = { kind, all, main, over, beat, g, f, rg };
      this.engines.set(id, e);
    }
    const t = c.currentTime, load = Math.min(1.4, speed / 38), share = 1 / Math.sqrt(count);
    const p = base + load * step + (boost ? 7 : 0);
    // lange Übergänge: nichts springt, alles schwillt
    e.main.frequency.setTargetAtTime(p, t, 0.3);
    e.over.frequency.setTargetAtTime(p * 2, t, 0.3);
    e.beat.frequency.setTargetAtTime(p / 6, t, 0.3);
    e.g.gain.setTargetAtTime(active ? hum * (0.8 + load * 0.4) * share : 0, t, 0.3);
    e.f.frequency.setTargetAtTime(tone * (0.7 + load * 1.1) * (boost ? 1.6 : 1), t, 0.3);
    // in der Luft rollt nichts
    e.rg.gain.setTargetAtTime(active ? roll * (0.18 + load * 0.5) * (air ? 0.35 : 1) * share : 0, t, air ? 0.08 : 0.25);
  }

  stopEngine(id) {
    const e = this.engines.get(id);
    if (!e) return;
    for (const n of e.all) n.stop();
    e.g.disconnect();
    e.rg.disconnect();
    this.engines.delete(id);
  }

  event(e) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    switch (e.t) {
      case "spark": { const f = SPARK[e.v - 1] ?? 440; this.tone(f, f, 0.22, "sine", 0.24); this.tone(f * 1.5, f * 1.5, 0.12, "sine", 0.07); break; }
      case "boost": this.hiss(900, 0.7, 0.35); this.tone(180, 720, 0.45, "sawtooth", 0.12); break;
      case "item": [0, 4, 9].forEach((n, i) => this.tone(hz(72 + n), hz(74 + n), 0.12, "square", 0.1, t + i * 0.05)); break;
      case "hit": this.hiss(400, 0.5, 0.6); this.tone(500, 60, 0.6, "square", 0.18); break;
      case "block": this.tone(1300, 500, 0.3, "sine", 0.3); break;
      case "wave": this.tone(90, 420, 0.5, "sine", 0.5); this.hiss(600, 0.5, 0.4); break;
      case "hook": this.tone(1500, 260, 0.3, "sawtooth", 0.14); break;
      case "fall": this.tone(620, 70, 1.1, "triangle", 0.28); break;
      case "land": this.tone(130, 45, 0.18, "sine", 0.5); break;
      case "trick": this.tone(500, 1500, 0.25, "triangle", 0.22); break;
      case "bump": this.hiss(260, 0.13, 0.4); break;
      case "shot": this.tone(1000, 130, 0.22, "square", 0.13); this.hiss(1800, 0.2, 0.35); break;
      case "oil": this.tone(360, 80, 0.3, "sine", 0.35); this.tone(260, 60, 0.3, "sine", 0.3, t + 0.13); break;
      case "trap": this.tone(320, 160, 0.2, "square", 0.12); break;
      case "lap": [0, 7, 12].forEach((n, i) => this.tone(hz(69 + n), hz(69 + n), 0.2, "triangle", 0.25, t + i * 0.1)); break;
      case "finish": [0, 4, 7, 12, 16].forEach((n, i) => this.tone(hz(64 + n), hz(64 + n), 0.35, "square", 0.13, t + i * 0.11)); break;
      case "count": this.tone(e.v ? 440 : 880, e.v ? 440 : 880, e.v ? 0.2 : 0.6, "square", 0.2); break;
    }
  }
}
