// Fahrgeräusche für Rennwagen und Traktor, auf Fernseher und Handy gleich. Alles gerechnet, keine Tondateien.
// Jeder Motor ist eine kurze Schleife aus einzelnen Zündungen, deren Abspieltempo der Drehzahl folgt:
// Der Rennwagen schnurrt mit sechs Zylindern und schaltet, der Traktor tuckert mit zwei.

const random = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 1073741823 - 1; // -1 bis 1, immer gleich

/** Schleife bauen: add(Zeit, Dauer, fn) legt einen Klang hinein, was hinten übersteht, kommt vorn wieder herein */
function loop(ctx, seconds, fill) {
  const rate = ctx.sampleRate, n = Math.round(seconds * rate), buf = ctx.createBuffer(1, n, rate), d = buf.getChannelData(0);
  fill((at, len, fn) => { for (let i = 0, o = Math.round(at * rate); i < len * rate; i++, o++) d[o % n] += fn(i / rate); });
  let sum = 0;
  for (const v of d) sum += v * v;
  const level = 0.2 / Math.sqrt(sum / n);
  for (let i = 0; i < n; i++) d[i] = Math.tanh(d[i] * level * 1.4) / 1.4; // gleiche Lautheit, Spitzen weich
  return buf;
}
const ring = (t, hz, fade) => Math.sin(6.2832 * hz * t) * Math.exp(-t / fade);

/** Tiefes, weiches Rollgeräusch (braunes Rauschen) als Endlosschleife ohne hörbare Naht */
function rolling(ctx) {
  const rate = ctx.sampleRate, n = rate * 5, fade = rate, raw = new Float32Array(n + fade), rnd = random(99);
  let low = 0, peak = 0;
  for (let i = 0; i < raw.length; i++) { low = low * 0.985 + rnd() * 0.1; raw[i] = low; }
  const buf = ctx.createBuffer(1, n, rate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) {
    const u = i / fade; // Anfang mit dem überstehenden Ende überblenden
    d[i] = u < 1 ? raw[i] * Math.sqrt(u) + raw[n + i] * Math.sqrt(1 - u) : raw[i];
    peak = Math.max(peak, Math.abs(d[i]));
  }
  for (let i = 0; i < n; i++) d[i] /= peak;
  return buf;
}

const BUILD = {
  /** Sechszylinder: 100 Zündungen je Sekunde, zwei Bänke mit eigenem Auspuffklang, jeder Zylinder etwas anders */
  car: (ctx) => loop(ctx, 1.44, (add) => {
    const rnd = random(7), power = [1, 0.9, 1.08, 0.94, 1.03, 0.86];
    for (let i = 0; i < 144; i++) {
      const p = power[i % 6] * (1 + rnd() * 0.05), bank = i % 2;
      add(i / 100 + rnd() * 0.00012, 0.05, (t) => p * Math.min(1, t * 900) * (0.6 * ring(t, bank ? 98 : 104, 0.012) + 0.85 * ring(t, bank ? 215 : 188, 0.008) + 0.7 * ring(t, bank ? 440 : 385, 0.0045) + 0.22 * ring(t, 910, 0.0025) + 0.1 * rnd() * Math.exp(-t / 0.004)));
    }
  }),
  /** Zweizylinder-Diesel: 9 dumpfe Schläge je Sekunde, dazu der Stoß aus dem Rohr und klappernde Ventile */
  tractor: (ctx) => loop(ctx, 16 / 9, (add) => {
    const rnd = random(21);
    for (let i = 0; i < 16; i++) {
      const p = (i % 2 ? 0.74 : 1) * (1 + rnd() * 0.07), at = i / 9 + (i % 2 ? 0.006 : 0);
      let puff = 0;
      add(at, 0.24, (t) => p * Math.min(1, t * 500) * (0.8 * Math.sin(6.2832 * (56 * t + 0.9 * (1 - Math.exp(-t / 0.018)))) * Math.exp(-t / 0.045) + 0.6 * ring(t, 138, 0.03) + 0.3 * ring(t, 265, 0.016)));
      add(at + 0.004, 0.16, (t) => { puff += (rnd() - puff) * 0.12; return p * 2.6 * puff * Math.min(1, t * 160) * Math.exp(-t / 0.036); });
      for (const [k, v] of [[0.034, 0.1], [0.075, 0.06]]) add(at + k + rnd() * 0.001, 0.02, (t) => v * (ring(t, 1450, 0.003) + 0.7 * ring(t, 2300, 0.002)));
    }
  }),
};
const SLIDE = {
  /** Reifen singen leise beim Querfahren */
  car: (ctx) => loop(ctx, 2, (add) => {
    const rnd = random(5);
    let a = 0, b = 0, c = 0, e = 0;
    // zwei schmale Bänder aus Rauschen um 640 und 890 Hz
    const band = (hz) => { const w = 6.2832 * hz / ctx.sampleRate, r = 0.9965; return [2 * r * Math.cos(w), -r * r]; };
    const [p, q] = band(640), [s, u] = band(890);
    add(0, 2, (t) => { const x = rnd(), y = p * a + q * b + x, z = s * c + u * e + x; b = a; a = y; e = c; c = z; return (y + 0.6 * z) * (0.75 + 0.25 * Math.sin(t * 6.2832 * 3)) * Math.min(1, t * 12, (2 - t) * 12); });
  }),
  /** Grobe Stollen scharren über den Boden */
  tractor: (ctx) => loop(ctx, 2, (add) => {
    const rnd = random(6);
    let low = 0;
    add(0, 2, (t) => { low += (rnd() - low) * 0.07; return low * (0.55 + 0.45 * Math.max(0, Math.sin(t * 6.2832 * 11))) * Math.min(1, t * 12, (2 - t) * 12); });
  }),
};

/** Höchsttempo je Gang in m/s. Im letzten Gang liegt das normale Renntempo bei ruhiger Drehzahl. */
const GEARS = [10, 18, 27, 36, 53];
// motor, roll, slide: Lautstärken; tone: Helligkeit des Motors, road: des Rollens; lag: Trägheit der Drehzahl in Sekunden
const KINDS = {
  car: { motor: 0.52, roll: 0.6, slide: 0.13, tone: 620, road: 190, lag: 0.13 },
  tractor: { motor: 0.72, roll: 0.5, slide: 0.36, tone: 900, road: 150, lag: 0.4 },
};
const shared = new WeakMap(); // Schleifen je AudioContext nur einmal rechnen
function buffer(ctx, name, make) {
  if (!shared.has(ctx)) shared.set(ctx, {});
  return (shared.get(ctx)[name] ??= make(ctx));
}

export class Motor {
  /** bright: Handylautsprecher geben Tiefes nicht wieder: über 1 bleibt es draußen, dafür kommen mehr Höhen durch */
  constructor(ctx, out, kind, { bright = 1, detune = 0 } = {}) {
    Object.assign(this, { ctx, kind, bright, detune, gear: 0, set: KINDS[kind] });
    const voice = (buf, cut) => {
      const s = ctx.createBufferSource(), g = ctx.createGain();
      let end = out;
      if (bright > 1) { end = ctx.createBiquadFilter(); end.type = "highpass"; end.frequency.value = 170; end.connect(out); }
      s.buffer = buf; s.loop = true; g.gain.value = 0;
      let last = s, f = null;
      if (cut) { f = ctx.createBiquadFilter(); f.type = "lowpass"; f.Q.value = 0.4; f.frequency.value = cut; s.connect(f); last = f; }
      last.connect(g).connect(end);
      s.start(0, Math.random() * buf.duration);
      return { s, f, g };
    };
    this.motor = voice(buffer(ctx, kind, BUILD[kind]), this.set.tone * bright);
    this.road = voice(buffer(ctx, "road", rolling), this.set.road * bright);
    this.slide = voice(buffer(ctx, kind + "slide", SLIDE[kind]));
    this.road.s.playbackRate.value = 1 + detune;
  }

  /** Etwa zehnmal pro Sekunde aufrufen. volume 0 lässt alles ausklingen. */
  drive(speed, { boost = false, air = false, drift = false, volume = 1 } = {}) {
    const { ctx, set, motor, road, slide, bright } = this, t = ctx.currentTime, load = Math.min(1.35, speed / 38), to = (p, v, lag) => p.setTargetAtTime(v, t, lag);
    let turns, push = 0.72 + load * 0.28;
    if (this.kind === "car") {
      const before = this.gear;
      while (this.gear < GEARS.length - 1 && speed > GEARS[this.gear] * 0.98) this.gear++;
      while (this.gear && speed < GEARS[this.gear - 1] * 0.8) this.gear--;
      turns = 0.56 + 0.92 * Math.min(1, speed / GEARS[this.gear]);
      if (this.gear > before && volume) { // beim Hochschalten kurz vom Gas
        motor.g.gain.cancelScheduledValues(t);
        motor.g.gain.setTargetAtTime(set.motor * volume * 0.3, t, 0.025);
        this.hold = t + 0.11;
      }
    } else turns = 0.78 + load * 0.62;
    turns += (boost ? 0.16 : 0) + (air ? 0.14 : 0);
    if (boost) push *= 1.25;
    to(motor.s.playbackRate, turns * (1 + this.detune), set.lag);
    to(motor.f.frequency, set.tone * bright * (0.8 + load * 1.1) * (boost ? 1.5 : 1), 0.15);
    if (!(this.hold > t)) to(motor.g.gain, set.motor * push * volume, volume ? 0.09 : 0.25);
    to(road.f.frequency, set.road * bright * (0.7 + load * 1.1) * (boost ? 1.5 : 1), 0.3);
    to(road.g.gain, set.roll * (0.12 + load * 0.55) * (air ? 0.3 : 1) * volume, air ? 0.08 : 0.25); // in der Luft rollt nichts
    to(slide.g.gain, drift && !air ? set.slide * volume * Math.min(1, load) : 0, drift ? 0.12 : 0.07);
  }

  stop() {
    this.drive(0, { volume: 0 });
    for (const v of [this.motor, this.road, this.slide]) v.s.stop(this.ctx.currentTime + 0.9);
  }
}

/** Ereignisse, die je Fahrzeug anders klingen. tone(von, bis, Dauer, Form, Stärke, warten), hiss(von, bis, Dauer, Stärke, warten).
 *  false = hier nicht zuständig */
export function rideSound(kind, name, tone, hiss) {
  const heavy = kind === "tractor";
  switch (name) {
    case "boost":
      if (heavy) { // schwerer Gasstoß: tiefes Grollen und Rauchstöße aus dem Rohr
        tone(58, 104, 0.7, "sawtooth", 0.16);
        tone(116, 208, 0.6, "triangle", 0.14);
        for (let i = 0; i < 5; i++) hiss(420, 200, 0.1, 0.5 - i * 0.06, i * 0.075);
      } else { // Lader pfeift hoch, zum Schluss knallt der Auspuff zweimal
        hiss(500, 2600, 0.5, 0.36);
        tone(420, 1250, 0.45, "sine", 0.07);
        tone(110, 260, 0.4, "sawtooth", 0.1);
        for (const w of [0.5, 0.6]) { hiss(900, 240, 0.07, 0.5, w); tone(170, 70, 0.07, "triangle", 0.25, w); }
      }
      return true;
    case "bump":
      if (heavy) { tone(105, 48, 0.2, "sine", 0.55); hiss(300, 140, 0.16, 0.45); tone(640, 560, 0.09, "triangle", 0.07, 0.02); } // Blech und Gewicht
      else { hiss(700, 260, 0.1, 0.4); tone(210, 95, 0.09, "sine", 0.3); }
      return true;
    case "land":
      if (heavy) { tone(92, 36, 0.28, "sine", 0.6); tone(80, 38, 0.2, "sine", 0.3, 0.16); hiss(1500, 700, 0.12, 0.1, 0.03); } // federt nach und klappert
      else { tone(150, 55, 0.15, "sine", 0.45); hiss(1100, 500, 0.08, 0.16); }
      return true;
  }
  return false;
}
