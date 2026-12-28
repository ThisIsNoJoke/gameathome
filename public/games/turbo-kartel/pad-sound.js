// Klänge auf dem Handy-Controller: nur was einen selbst betrifft. Alles live erzeugt, keine Tondateien.

/** Tiefes, weiches Rollgeräusch (braunes Rauschen) als Endlosschleife ohne hörbare Naht; auch vom Fernseher benutzt */
export function rumble(ctx) {
  const rate = ctx.sampleRate, n = rate * 5, fade = rate, raw = new Float32Array(n + fade);
  let low = 0, peak = 0;
  for (let i = 0; i < raw.length; i++) { low = low * 0.985 + (Math.random() * 2 - 1) * 0.1; raw[i] = low; }
  const buf = ctx.createBuffer(1, n, rate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) {
    const u = i / fade; // Anfang mit dem überstehenden Ende überblenden
    d[i] = u < 1 ? raw[i] * Math.sqrt(u) + raw[n + i] * Math.sqrt(1 - u) : raw[i];
    peak = Math.max(peak, Math.abs(d[i]));
  }
  for (let i = 0; i < n; i++) d[i] /= peak;
  return buf;
}

export class PadSound {
  /** level: 0 = aus, 1 = Effekte, 2 = Effekte und Motor */
  constructor(level) { this.level = level; this.last = {}; }

  /** Nach einer Berührung aufrufen, vorher bleibt der Browser stumm */
  unlock() {
    if (!this.level) return;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const c = (this.ctx = new AC());
      this.out = c.createGain();
      this.out.gain.value = 0.6;
      this.out.connect(c.createDynamicsCompressor()).connect(c.destination);
      this.noise = c.createBuffer(1, c.sampleRate, c.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state !== "running") this.ctx.resume().catch(() => {});
  }

  tone(from, to, len, type = "square", vol = 0.2, wait = 0) {
    const c = this.ctx, at = c.currentTime + wait, o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(from, at);
    o.frequency.exponentialRampToValueAtTime(to, at + len);
    g.gain.setValueAtTime(vol, at);
    g.gain.exponentialRampToValueAtTime(0.0008, at + len);
    o.connect(g).connect(this.out);
    o.start(at);
    o.stop(at + len + 0.02);
  }

  hiss(from, to, len, vol, wait = 0) {
    const c = this.ctx, at = c.currentTime + wait, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise;
    f.type = "bandpass";
    f.frequency.setValueAtTime(from, at);
    f.frequency.exponentialRampToValueAtTime(to, at + len);
    g.gain.setValueAtTime(vol, at);
    g.gain.exponentialRampToValueAtTime(0.0008, at + len);
    s.connect(f).connect(g).connect(this.out);
    s.start(at, Math.random() * 0.3, len + 0.02);
  }

  /** Fahrgeräusch wie im Auto; heller als am Fernseher, weil Handylautsprecher Tiefes verschlucken. null = aus */
  motor(speed, boost) {
    if (this.level < 2 || speed === null) {
      if (this.road) { const { s, g } = this.road; g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15); s.stop(this.ctx.currentTime + 0.8); this.road = null; }
      return;
    }
    if (this.ctx?.state !== "running") return;
    const c = this.ctx, t = c.currentTime;
    if (!this.road) {
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = (this.loop ??= rumble(c)); s.loop = true; f.type = "lowpass"; f.Q.value = 0.3; g.gain.value = 0;
      s.connect(f).connect(g).connect(this.out);
      s.start();
      this.road = { s, f, g };
    }
    const load = Math.min(1.4, speed / 38);
    this.road.f.frequency.setTargetAtTime((350 + load * 450) * (boost ? 1.5 : 1), t, 0.3);
    this.road.g.gain.setTargetAtTime(0.2 + load * 0.45, t, 0.25);
  }

  play(name, value) {
    if (!this.level || this.ctx?.state !== "running") return;
    const now = this.ctx.currentTime;
    if (now - (this.last[name] ?? -1) < 0.08) return; // Schleifen an der Wand rattert sonst
    this.last[name] = now;
    switch (name) {
      case "hit": this.hiss(1800, 160, 0.55, 0.9); this.tone(620, 55, 0.7, "sawtooth", 0.3); this.tone(300, 90, 0.25, "square", 0.18, 0.12); break; // selbst erwischt
      case "strike": this.tone(1500, 240, 0.13, "square", 0.22); [660, 880, 1320].forEach((f, i) => this.tone(f, f, 0.16, "triangle", 0.4, 0.13 + i * 0.075)); break; // Gegner erwischt
      case "block": this.tone(1900, 900, 0.35, "sine", 0.4); this.tone(2500, 1300, 0.3, "triangle", 0.2, 0.04); break;
      case "hook": this.hiss(700, 3200, 0.22, 0.4); this.tone(320, 1500, 0.22, "sawtooth", 0.16); break;
      case "hooked": for (const w of [0, 0.16, 0.32]) this.tone(980, 740, 0.12, "square", 0.24, w); break; // Warnung
      case "wave": this.tone(75, 380, 0.5, "sine", 0.7); this.hiss(400, 2200, 0.45, 0.35); break;
      case "shot": for (let i = 0; i < Math.min(3, value || 1); i++) this.tone(1300 + i * 160, 170, 0.2, "square", 0.24, i * 0.05); this.hiss(2600, 500, 0.2, 0.55); break;
      case "oil": this.tone(420, 95, 0.28, "sine", 0.55); this.tone(300, 70, 0.3, "sine", 0.45, 0.14); this.hiss(700, 220, 0.35, 0.35, 0.05); break;
      case "trap": this.tone(520, 180, 0.16, "square", 0.2); this.tone(1200, 1200, 0.05, "square", 0.15, 0.18); break;
      case "boost": this.hiss(500, 3000, 0.45, 0.45); this.tone(180, 720, 0.4, "sawtooth", 0.14); break;
      case "spark": { const f = [262, 294, 330, 392, 440][value - 1] ?? 440; this.tone(f, f, 0.2, "sine", 0.4); this.tone(f * 1.5, f * 1.5, 0.12, "sine", 0.12); break; }
      case "trick": this.tone(500, 1500, 0.22, "triangle", 0.3); break;
      case "fall": this.tone(700, 90, 1, "triangle", 0.35); break;
      case "bump": this.hiss(420, 160, 0.12, 0.45); break;
      case "land": this.tone(190, 70, 0.14, "sine", 0.5); break;
      case "lap": [523, 784].forEach((f, i) => this.tone(f, f, 0.18, "triangle", 0.35, i * 0.11)); break;
      case "finish": [523, 659, 784, 1047].forEach((f, i) => this.tone(f, f, 0.32, "square", 0.16, i * 0.12)); break;
    }
  }
}
