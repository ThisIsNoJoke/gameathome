// src/games/asphaltfieber/client/audio.ts — Motor, Reifen, Wind und Schläge, alles im Browser erzeugt
const store = { get: () => { try { return localStorage.getItem("af-ton"); } catch { return null; } }, set: (v: string) => { try { localStorage.setItem("af-ton", v); } catch { /* privat */ } } };
type Voice = { a: OscillatorNode; b: OscillatorNode; c: OscillatorNode; low: BiquadFilterNode; out: GainNode; pan: StereoPannerNode | null };
export class Sound {
  on = store.get() !== "aus";
  private ctx: AudioContext | null = null; private main!: GainNode; private me!: Voice; private other!: Voice; private noise!: AudioBuffer; private wind!: { f: BiquadFilterNode; g: GainNode }; private tyre!: { f: BiquadFilterNode; g: GainNode }; private dirt!: { f: BiquadFilterNode; g: GainNode }; private rpm = 0.2;
  unlock(): void {
    if (!this.ctx) {
      try { this.ctx = new AudioContext(); } catch { return; }
      const c = this.ctx, comp = c.createDynamicsCompressor(); comp.connect(c.destination); this.main = c.createGain(); this.main.gain.value = 0; this.main.connect(comp);
      this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = this.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const band = (type: BiquadFilterType, freq: number, q: number) => { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0; s.connect(f).connect(g).connect(this.main); s.start(); return { f, g }; };
      this.wind = band("bandpass", 700, 0.6); this.tyre = band("bandpass", 1150, 5); this.dirt = band("lowpass", 260, 0.8); this.me = this.voice(); this.other = this.voice();
    }
    if (this.ctx.state !== "running") void this.ctx.resume();
  }
  private voice(): Voice {
    const c = this.ctx!, mix = c.createGain(), shape = c.createWaveShaper(), low = c.createBiquadFilter(), out = c.createGain(), pan = "createStereoPanner" in c ? c.createStereoPanner() : null;
    // Zündfolge: Grundton, halbe Ordnung für das Bollern, leicht verstimmte Oberstimme
    const re = new Float32Array([0, 0.7, 1, 0.55, 0.62, 0.3, 0.34, 0.16, 0.2, 0.1, 0.1, 0.05, 0.07]), wave = c.createPeriodicWave(re, new Float32Array(re.length)), o = (g: number, custom: boolean) => { const q = c.createOscillator(), k = c.createGain(); custom ? q.setPeriodicWave(wave) : (q.type = "sawtooth"); k.gain.value = g; q.connect(k).connect(mix); q.start(); return q; };
    const a = o(0.5, true), b = o(0.34, false), d = o(0.16, false), curve = new Float32Array(257); for (let i = 0; i < 257; i++) { const x = i / 128 - 1; curve[i] = Math.tanh(x * 2.6 + 0.25) - 0.24; } shape.curve = curve;
    low.type = "lowpass"; low.Q.value = 0.9; out.gain.value = 0; mix.connect(shape).connect(low).connect(out); if (pan) out.connect(pan).connect(this.main); else out.connect(this.main);
    return { a, b, c: d, low, out, pan };
  }
  set(on: boolean): void { this.on = on; store.set(on ? "an" : "aus"); if (!on) this.quiet(); }
  quiet(): void { if (this.ctx) this.main.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08); }
  private rev(v: Voice, rpm: number, load: number, vol: number, k = 1): void {
    const t = this.ctx!.currentTime, f = (1100 + rpm * 6900) / 60 * 3 * k, s = (p: AudioParam, x: number, d = 0.03) => p.setTargetAtTime(x, t, d);
    s(v.a.frequency, f / 2); s(v.b.frequency, f); s(v.c.frequency, f * 1.503); s(v.low.frequency, 260 + rpm * 1500 + load * 2300); s(v.out.gain, vol * (0.35 + 0.4 * load + 0.25 * rpm), 0.04);
  }
  update(o: { rpm: number; load: number; speed: number; slip: number; off: boolean; near: { dist: number; pan: number; rpm: number; closing: number } | null }): void {
    if (!this.ctx || !this.on || this.ctx.state !== "running") return;
    const t = this.ctx.currentTime; this.main.gain.setTargetAtTime(0.75, t, 0.1); this.rpm += (o.rpm - this.rpm) * 0.35;
    this.rev(this.me, this.rpm, o.load, 0.2);
    const n = o.near; this.rev(this.other, n?.rpm ?? 0.3, 0.8, n ? 0.16 / (1 + (n.dist / 9) ** 2) : 0, 0.94 * (1 + (n?.closing ?? 0) / 340)); if (n && this.other.pan) this.other.pan.pan.setTargetAtTime(n.pan, t, 0.05);
    const k = o.speed / 80; this.wind.g.gain.setTargetAtTime(k * k * 0.22, t, 0.1); this.wind.f.frequency.setTargetAtTime(400 + k * 900, t, 0.1);
    this.tyre.g.gain.setTargetAtTime(o.off ? 0 : Math.max(0, o.slip - 0.15) * 0.42, t, 0.05); this.tyre.f.frequency.setTargetAtTime(950 + o.slip * 420, t, 0.05); this.dirt.g.gain.setTargetAtTime(o.off ? Math.min(0.7, o.speed / 30) : 0, t, 0.05);
  }
  beep(f: number, s: number, vol = 0.16): void { this.hitTone("square", f, f, s, vol); }
  bump(k: number): void { this.hitTone("triangle", 130, 38, 0.22, Math.min(0.7, 0.12 + k * 0.05)); if (!this.ctx || !this.on) return; const c = this.ctx, s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(); s.buffer = this.noise; f.type = "bandpass"; f.frequency.value = 1800; g.gain.setValueAtTime(Math.min(0.5, k * 0.05), c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.3); s.connect(f).connect(g).connect(this.main); s.start(c.currentTime, Math.random()); s.stop(c.currentTime + 0.3); }
  private hitTone(type: OscillatorType, a: number, b: number, s: number, vol: number): void { if (!this.ctx || !this.on || this.ctx.state !== "running") return; const c = this.ctx, o = c.createOscillator(), g = c.createGain(), t = c.currentTime; this.main.gain.setTargetAtTime(0.75, t, 0.02); o.type = type; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + s); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + s); o.connect(g).connect(this.main); o.start(t); o.stop(t + s); }
}
